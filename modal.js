const recipeModalElement = document.getElementById('recipeModal');
const closeModalButtonElement = document.getElementById('closeModalButton');
const modalEmojiElement = document.getElementById('modalEmoji');
const modalTitleElement = document.getElementById('modalTitle');
const modalMetaElement = document.getElementById('modalMeta');
const modalIngredientsElement = document.getElementById('modalIngredients');
const modalStepsElement = document.getElementById('modalSteps');

function openRecipeModal(recipeData) {
    // Картинка или эмодзи в шапке модалки
    modalEmojiElement.innerHTML = '';
    modalEmojiElement.classList.remove('recipe-image--emoji');

    if (recipeData.image) {
        const modalImage = document.createElement('img');
        modalImage.className = 'modal-photo';
        modalImage.src = recipeData.image;
        modalImage.alt = recipeData.name;
        modalImage.onerror = () => {
            modalEmojiElement.textContent = recipeData.emoji;
            modalEmojiElement.classList.add('recipe-image--emoji');
        };
        modalEmojiElement.appendChild(modalImage);
    } else {
        modalEmojiElement.textContent = recipeData.emoji;
        modalEmojiElement.classList.add('recipe-image--emoji');
    }

    modalTitleElement.textContent = recipeData.name;
    modalMetaElement.textContent = `⏱ ${recipeData.time}  •  🍽 ${recipeData.servings} порц.`;

    modalIngredientsElement.innerHTML = '';
    recipeData.ingredients.forEach(ingredientText => {
        const ingredientItem = document.createElement('li');
        ingredientItem.textContent = ingredientText;
        modalIngredientsElement.appendChild(ingredientItem);
    });

    modalStepsElement.innerHTML = '';
    recipeData.steps.forEach(stepText => {
        const stepItem = document.createElement('li');
        stepItem.textContent = stepText;
        modalStepsElement.appendChild(stepItem);
    });

    recipeModalElement.classList.add('visible');
    document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
    recipeModalElement.classList.remove('visible');
    document.body.style.overflow = '';
}

function handleCloseModalClick() {
    closeRecipeModal();
}

function handleOverlayClick(event) {
    if (event.target === recipeModalElement) {
        closeRecipeModal();
    }
}

function handleEscapeKeydown(event) {
    if (event.key === 'Escape' && recipeModalElement.classList.contains('visible')) {
        closeRecipeModal();
    }
}

function initModal() {
    closeModalButtonElement.addEventListener('click', handleCloseModalClick);
    recipeModalElement.addEventListener('click', handleOverlayClick);
    document.addEventListener('keydown', handleEscapeKeydown);
}