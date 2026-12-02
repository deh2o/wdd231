
import { getResources } from "./resources.js";

import {
    saveResource,
    isResourceSaved,
    removeSavedResource
} from "./storage.js";

const resourceDialog = document.querySelector("#resource-dialog");
const closeDialog = document.querySelector("#close-dialog");
const saveButton = document.querySelector("#save-resource");

const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const saveMessage = document.querySelector("#save-message");

let selectedResource = null;

// Open the dialog when a visitor clicks View Details.
async function openResourceDialog(resourceId) {
    const resources = await getResources();

    selectedResource = resources.find((resource) => {
        return resource.id === Number(resourceId);
    });

    if (!selectedResource) {
        return;
    }

    dialogCategory.textContent = selectedResource.category;
    dialogTitle.textContent = selectedResource.title;
    dialogDescription.textContent = selectedResource.description;

    if (saveButton) {
        saveButton.textContent = isResourceSaved(selectedResource.id)
            ? "Remove Saved Resource"
            : "Save Resource";
    }

    if (saveMessage) {
        saveMessage.textContent = "";
    }

    resourceDialog.showModal();
}

// Listen for clicks on the resource buttons.
document.addEventListener("click", (event) => {
    const detailsButton = event.target.closest(".details-button");

    if (detailsButton) {
        openResourceDialog(detailsButton.dataset.resourceId);
    }
});

// Save or remove the selected resource.
if (saveButton) {
    saveButton.addEventListener("click", () => {
        if (!selectedResource) {
            return;
        }

        if (isResourceSaved(selectedResource.id)) {
            removeSavedResource(selectedResource.id);
            saveButton.textContent = "Save Resource";

            if (saveMessage) {
                saveMessage.textContent = "Resource removed from your saved list.";
            }
        } else {
            saveResource(selectedResource);
            saveButton.textContent = "Remove Saved Resource";

            if (saveMessage) {
                saveMessage.textContent = "Resource saved successfully.";
            }
        }
    });
}

// Close the dialog using the close button.
if (closeDialog && resourceDialog) {
    closeDialog.addEventListener("click", () => {
        resourceDialog.close();
    });
}

// Close the dialog when the visitor clicks outside its content.
if (resourceDialog) {
    resourceDialog.addEventListener("click", (event) => {
        if (event.target === resourceDialog) {
            resourceDialog.close();
        }
    });
}
