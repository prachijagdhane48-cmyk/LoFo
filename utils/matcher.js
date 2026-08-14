function normalize(text) {
    return String(text || "")
        .toLowerCase()
        .trim();
}

function calculateMatchScore(lostItem, foundItem) {
    let score = 0;
    const reasons = [];

    // Category
    if (
        normalize(lostItem.category) ===
        normalize(foundItem.category)
    ) {
        score += 30;
        reasons.push("Same category");
    }

    // Color
    if (
        lostItem.color &&
        foundItem.color &&
        normalize(lostItem.color) === normalize(foundItem.color)
    ) {
        score += 20;
        reasons.push("Same color");
    }

    // Location
    if (
        normalize(lostItem.location).includes(
            normalize(foundItem.location)
        ) ||
        normalize(foundItem.location).includes(
            normalize(lostItem.location)
        )
    ) {
        score += 25;
        reasons.push("Similar location");
    }

    // Description keywords
    const lostWords = normalize(lostItem.description)
        .split(/\s+/)
        .filter(word => word.length > 3);

    const foundText = normalize(
        foundItem.description + " " + foundItem.title
    );

    let keywordMatches = 0;

    lostWords.forEach(word => {
        if (foundText.includes(word)) {
            keywordMatches++;
        }
    });

    if (keywordMatches > 0) {
        const keywordScore = Math.min(keywordMatches * 5, 25);
        score += keywordScore;
        reasons.push(`${keywordMatches} matching description keyword(s)`);
    }

    return {
        score: Math.min(score, 100),
        reasons
    };
}

module.exports = {
    calculateMatchScore
};