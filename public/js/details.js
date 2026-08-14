const params =
    new URLSearchParams(window.location.search);

const id =
    params.get("id");

const details =
    document.getElementById("details");

const matches =
    document.getElementById("matches");


async function loadDetails() {

    if (!id) {
        details.innerHTML =
            "<p>Item not found.</p>";
        return;
    }

    try {

        const response =
            await fetch(`/api/items/${id}`);

        const data =
            await response.json();

        const item = data.item;

        const image = item.image
            ? item.image
            : "https://via.placeholder.com/700x500?text=No+Image";

        details.innerHTML = `

            <div class="details-card">

                <div class="details-image">

                    <img
                        src="${image}"
                        alt="${item.title}">

                </div>

                <div class="details-info">

                    <span class="status ${item.type}">
                        ${item.type.toUpperCase()}
                    </span>

                    <span class="category">
                        ${item.category}
                    </span>

                    <h1>${item.title}</h1>

                    <p class="details-description">
                        ${item.description}
                    </p>

                    <div class="detail-row">
                        <strong>📍 Location</strong>
                        <span>${item.location}</span>
                    </div>

                    <div class="detail-row">
                        <strong>🎨 Color</strong>
                        <span>${item.color || "Not specified"}</span>
                    </div>

                    <div class="detail-row">
                        <strong>📅 Date</strong>
                        <span>
                            ${new Date(item.date).toLocaleDateString()}
                        </span>
                    </div>

                    <div class="contact-box">

                        <h3>Contact Reporter</h3>

                        <p>
                            ${item.contactName}
                        </p>

                        <a href="mailto:${item.contactEmail}">
                            Contact via Email
                        </a>

                    </div>

                </div>

            </div>
        `;


        // Only lost items get potential matches

        if (item.type === "lost") {

            await loadMatches();

        } else {

            document.getElementById(
                "matchesSection"
            ).style.display = "none";

        }

    } catch (error) {

        details.innerHTML = `
            <div class="error-message">
                Failed to load item.
            </div>
        `;

    }
}


async function loadMatches() {

    try {

        const response =
            await fetch(`/api/items/matches/${id}`);

        const data =
            await response.json();

        if (data.matches.length === 0) {

            matches.innerHTML = `
                <div class="empty-state">
                    No strong matches found yet.
                </div>
            `;

            return;
        }

        matches.innerHTML =
            data.matches.map(match => {

                const item = match.item;

                const image = item.image
                    ? item.image
                    : "https://via.placeholder.com/500x350?text=No+Image";

                return `

                    <div class="item-card">

                        <div class="card-image">

                            <img
                                src="${image}"
                                alt="${item.title}">

                            <span class="match-score">
                                ${match.score}% match
                            </span>

                        </div>

                        <div class="card-content">

                            <span class="category">
                                ${item.category}
                            </span>

                            <h3>
                                ${item.title}
                            </h3>

                            <p>
                                ${match.reasons.join(" • ")}
                            </p>

                            <a
                                href="details.html?id=${item._id}">
                                View Found Item →
                            </a>

                        </div>

                    </div>
                `;

            }).join("");

    } catch (error) {

        matches.innerHTML =
            "<p>Unable to calculate matches.</p>";

    }
}


loadDetails();