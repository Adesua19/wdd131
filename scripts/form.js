const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

const REVIEW_COUNT_KEY = "reviewCount";

function populateProducts(productList) {
    const productSelect = document.querySelector("#product-name");
    if (!productSelect) {
        return;
    }

    productList.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    });
}

function updateReviewCounter() {
    const countDisplay = document.querySelector("#review-count-msg");
    if (!countDisplay) {
        return;
    }

    const updatedCount = (Number(localStorage.getItem(REVIEW_COUNT_KEY)) || 0) + 1;
    localStorage.setItem(REVIEW_COUNT_KEY, updatedCount);
    countDisplay.textContent = `Total reviews completed on this browser: ${updatedCount}`;
}

function renderSubmittedSummary() {
    const summaryList = document.querySelector("#submitted-details");
    if (!summaryList) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const productVal = params.get("productName") || "Not provided";
    const ratingVal = params.get("rating") || "Not provided";
    const dateVal = params.get("installDate") || "Not provided";
    const featuresList = params.getAll("features");
    const reviewText = params.get("writtenReview");
    const userName = params.get("userName");

    const featuresDisplay = featuresList.length > 0 ? featuresList.join(", ") : "None selected";
    const reviewDisplay = reviewText && reviewText.trim() !== "" ? reviewText.trim() : "None written";
    const nameDisplay = userName && userName.trim() !== "" ? userName.trim() : "Anonymous";

    summaryList.innerHTML = `
    <div><dt>Product ID</dt><dd>${productVal}</dd></div>
    <div><dt>Rating</dt><dd>${ratingVal} / 5</dd></div>
    <div><dt>Installation Date</dt><dd>${dateVal}</dd></div>
    <div><dt>Useful Features</dt><dd>${featuresDisplay}</dd></div>
    <div><dt>Written Review</dt><dd>${reviewDisplay}</dd></div>
    <div><dt>Reviewer Name</dt><dd>${nameDisplay}</dd></div>
  `;
}

function setFooterDates() {
    const yearSpan = document.querySelector("#currentyear");
    const lastModPara = document.querySelector("#lastModified");

    if (yearSpan) {
        yearSpan.textContent = `${new Date().getFullYear()}`;
    }
    if (lastModPara) {
        lastModPara.textContent = `Last Modified: ${document.lastModified}`;
    }
}

populateProducts(products);
updateReviewCounter();
renderSubmittedSummary();
setFooterDates();