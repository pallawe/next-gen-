(function () {

    const translations = {
        en: {
            title: "Crop Protection Marketplace",
            desc: "Consult an agricultural expert before purchasing treatment.",
            shop: "Explore BigHaat",
            demo: "Demo result. Verify diagnosis before purchasing."
        },

        hi: {
            title: "फसल सुरक्षा बाज़ार",
            desc: "दवा खरीदने से पहले कृषि विशेषज्ञ से सलाह लें।",
            shop: "BigHaat पर जाएँ",
            demo: "यह नमूना परिणाम है। खरीदने से पहले पुष्टि करें।"
        },

        kn: {
            title: "ಬೆಳೆ ರಕ್ಷಣಾ ಮಾರುಕಟ್ಟೆ",
            desc: "ಔಷಧಿ ಖರೀದಿಸುವ ಮೊದಲು ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
            shop: "BigHaat ಗೆ ಭೇಟಿ ನೀಡಿ",
            demo: "ಇದು ಮಾದರಿ ಫಲಿತಾಂಶ. ಖರೀದಿಸುವ ಮೊದಲು ದೃಢೀಕರಿಸಿ."
        }
    };

    window.renderMarketplace = function (
        disease,
        confidence,
        language,
        simulated = true
    ) {

        // Show only for early blight with sufficient confidence
        if (disease !== "blight" || confidence < 50) {
            return "";
        }

        const text = translations[language] || translations.en;

        return `
            <div class="card" style="
                margin-top: 14px;
                border: 2px solid #2E7D32;
            ">

                <h2 style="font-size:18px;">
                    🛒 ${text.title}
                </h2>

                <p style="margin:10px 0;">
                    ${text.desc}
                </p>

                ${simulated ? `
                    <p style="color:#B45309;">
                        ${text.demo}
                    </p>
                    <button class="btn sec" disabled>
                        ${text.shop}
                    </button>
                ` : `
                    <a href="https://www.bighaat.com/"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="btn pri"
                       style="text-decoration:none;">
                        🛒 ${text.shop} ↗
                    </a>
                `}

            </div>
        `;
    };

})();