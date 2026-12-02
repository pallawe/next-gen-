
async function waitForOpenCV() {
  if (typeof cv === "undefined") {
    throw new Error("OpenCV.js has not loaded.");
  }

  if (cv.Mat) return;

  await new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("OpenCV initialization timed out.")),
      20000
    );

    cv.onRuntimeInitialized = () => {
      clearTimeout(timeout);
      resolve();
    };
  });
}

async function estimateCornRustSeverity(imageElement) {
  await waitForOpenCV();

  let source, hsv, greenMask, rustMask, leafMask;
  let kernel, cleanedMask, rustPixels, leafPixels;

  try {
    // Read the uploaded image
    source = cv.imread(imageElement);

    // Convert image to HSV colour format
    hsv = new cv.Mat();
    cv.cvtColor(source, hsv, cv.COLOR_RGBA2HSV);

    // Detect green parts of the leaf
    greenMask = new cv.Mat();

    const greenLower = new cv.Mat(
      hsv.rows,
      hsv.cols,
      hsv.type(),
      [25, 35, 30, 0]
    );

    const greenUpper = new cv.Mat(
      hsv.rows,
      hsv.cols,
      hsv.type(),
      [95, 255, 255, 255]
    );

    cv.inRange(hsv, greenLower, greenUpper, greenMask);

    // Detect possible orange/brown rust spots
    rustMask = new cv.Mat();

    const rustLower = new cv.Mat(
      hsv.rows,
      hsv.cols,
      hsv.type(),
      [5, 45, 30, 0]
    );

    const rustUpper = new cv.Mat(
      hsv.rows,
      hsv.cols,
      hsv.type(),
      [25, 255, 230, 255]
    );

    cv.inRange(hsv, rustLower, rustUpper, rustMask);

    // Combine green and rust-coloured pixels
    leafMask = new cv.Mat();
    cv.bitwise_or(greenMask, rustMask, leafMask);

    // Remove small isolated noise
    kernel = cv.Mat.ones(3, 3, cv.CV_8U);

    cleanedMask = new cv.Mat();

    cv.morphologyEx(
      leafMask,
      cleanedMask,
      cv.MORPH_OPEN,
      kernel
    );

    // Count pixels
    leafPixels = cv.countNonZero(cleanedMask);
    rustPixels = cv.countNonZero(rustMask);

    if (leafPixels < 100) {
      throw new Error(
        "Leaf not detected clearly. Upload a closer leaf image."
      );
    }

    // Calculate approximate affected area
    const percentage = Math.min(
      100,
      (rustPixels / leafPixels) * 100
    );

    // Get severity from database
    const data = severityDatabase["Corn Rust"];

    let severity;

    if (percentage <= data.low) {
      severity = "Low";
    } else if (percentage <= data.medium) {
      severity = "Medium";
    } else {
      severity = "High";
    }

    return {
      disease: "Corn Rust",
      affectedPercentage: Number(percentage.toFixed(2)),
      severity,
      advisory: data.recommendations[severity]
    };

  } finally {
    // Release OpenCV memory
    [
      source, hsv, greenMask, rustMask, leafMask,
      kernel, cleanedMask
    ].forEach(mat => {
      if (mat && !mat.isDeleted()) mat.delete();
    });
  }
}
