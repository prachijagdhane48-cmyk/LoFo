async function loadItems() {

    const search =
        document.getElementById("search").value;

    const type =
        document.getElementById("typeFilter").value;

    const grid =
        document.getElementById("itemsGrid");

    grid.innerHTML = `
        <div class="loading">
            Loading reports...
        </div>
    `;

    try {

        const response =
            await fetch(
                `/api/items?search=${encodeURIComponent(search)}&type=${type}`
            );

        const data =
            await response.json();

        if (data.items.length === 0) {

            grid.innerHTML = `
                <div class="empty-state">
                    <div>🔎</div>
                    <h3>No items found</h3>
                    <p>
                        Try another search or report a new item.
                    </p>
                </div>
            `;

            return;
        }

        grid.innerHTML =
            data.items.map(createItemCard).join("");

    } catch (error) {

        grid.innerHTML = `
            <div class="error-message">
                Failed to load items.
            </div>
        `;

    }
}


function createItemCard(item) {

    const image = item.image
        ? item.image
        : "https://via.placeholder.com/500x350?text=No+Image";

    return `
        <div class="item-card">

            <div class="card-image">

                <img src="${image}" alt="${item.title}">

                <span class="status ${item.type}">
                    ${item.type === "lost" ? "LOST" : "FOUND"}
                </span>

            </div>

            <div class="card-content">

                <span class="category">
                    ${item.category}
                </span>

                <h3>${item.title}</h3>

                <p>
                    ${item.description.substring(0, 100)}
                    ${item.description.length > 100 ? "..." : ""}
                </p>

                <div class="card-meta">
                    📍 ${item.location}
                </div>

                <div class="card-footer">

                    <span>
                        ${new Date(item.date).toLocaleDateString()}
                    </span>

                    <a
                        href="details.html?id=${item._id}">
                        View →
                    </a>

                </div>

            </div>

        </div>
    `;
}


loadItems();