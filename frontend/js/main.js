
// Get the HTML container where items will appear
const itemsContainer = document.getElementById("items-container");


// Retrieve available items from the backend
async function loadItems() {

    try {

        const response = await fetch(`${API_URL}/items`);

        if (!response.ok) {
            throw new Error("Failed to retrieve items");
        }

        const data = await response.json();

        // Remove the loading message
        itemsContainer.replaceChildren();

        // Display only available items
        const availableItems = data.items.filter(
            item => item.status === "available"
        );

        if (availableItems.length === 0) {

            const message = document.createElement("p");
            message.className = "empty-message";
            message.textContent = "No available items at the moment.";

            itemsContainer.appendChild(message);
            return;
        }

        // Display each available item
        availableItems.forEach(item => {

            const card = document.createElement("article");
            card.className = "item-card";

            const category = document.createElement("span");
            category.className = "item-category";
            category.textContent = item.category;

            const name = document.createElement("h3");
            name.textContent = item.name;

            const description = document.createElement("p");
            description.className = "item-description";
            description.textContent = item.description;

            const condition = document.createElement("p");
            condition.className = "item-condition";
            condition.textContent = `Condition: ${item.condition}`;

            const owner = document.createElement("p");
            owner.className = "item-owner";

            const username = item.owner?.username || "Unknown owner";
            owner.textContent = `Shared by: ${username}`;

            card.append(
                category,
                name,
                description,
                condition,
                owner
            );

            itemsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading items:", error);

        itemsContainer.replaceChildren();

        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Unable to load items. Please try again later.";

        itemsContainer.appendChild(message);
    }
}


// Load items when the page opens
loadItems();
