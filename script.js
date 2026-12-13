const searchFormElement = document.getElementById('searchForm');
const ingredientInputElement = document.getElementById('ingredientInput');
const searchButtonElement = document.getElementById('searchButton');
const clearButtonElement = document.getElementById('clearButton');
const statusMessageElement = document.getElementById('statusMessage');
const recipesContainerElement = document.getElementById('recipesContainer');

const LOCAL_STORAGE_KEY = 'recipeFinderLastSearch';
const MAX_RECIPES_TO_SHOW = 6;
const SEARCH_DELAY_MS = 600;

function saveSearchQueryToStorage(queryText) {
    localStorage.setItem(LOCAL_STORAGE_KEY, queryText);
}

function loadSearchQueryFromStorage() {
    return localStorage.getItem(LOCAL_STORAGE_KEY);
}

function showStatusMessage(messageText, isError = false) {
    statusMessageElement.textContent = messageText;
    statusMessageElement.classList.add('visible');
    statusMessageElement.classList.toggle('error', isError);
}

function hideStatusMessage() {
    statusMessageElement.classList.remove('visible', 'error');
}

function showLoadingState() {
    searchButtonElement.disabled = true;
    searchButtonElement.textContent = 'Ищем...';
    showStatusMessage('Ищем рецепты...');
    recipesContainerElement.innerHTML = '';
}

function hideLoadingState() {
    searchButtonElement.disabled = false;
    searchButtonElement.textContent = 'Найти';
}

function searchRecipesByIngredient(ingredientName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const normalizedQuery = ingredientName.toLowerCase().trim();
            const matchedRecipes = RECIPES_DATABASE.filter(recipe => {
                const nameMatches = recipe.name.toLowerCase().includes(normalizedQuery);
                const ingredientMatches = recipe.ingredients.some(
                    ing => ing.toLowerCase().includes(normalizedQuery)
                );
                return nameMatches || ingredientMatches;
            });
            resolve(matchedRecipes);
        }, SEARCH_DELAY_MS);
    });
}

function createRecipeCardElement(recipeData) {
    const cardElement = document.createElement('div');
    cardElement.className = 'recipe-card';

    const imageBlock = document.createElement('div');
    imageBlock.className = 'recipe-image';
    imageBlock.style.backgroundColor = recipeData.color;

    if (recipeData.image) {
        const imageElement = document.createElement('img');
        imageElement.className = 'recipe-photo';
        imageElement.src = recipeData.image;
        imageElement.alt = recipeData.name;
        imageElement.onerror = () => {
            imageBlock.innerHTML = recipeData.emoji;
            imageBlock.classList.add('recipe-image--emoji');
        };
        imageBlock.appendChild(imageElement);
    } else {
        imageBlock.textContent = recipeData.emoji;
        imageBlock.classList.add('recipe-image--emoji');
    }

    const titleElement = document.createElement('div');
    titleElement.className = 'recipe-title';
    titleElement.textContent = recipeData.name;

    cardElement.appendChild(imageBlock);
    cardElement.appendChild(titleElement);

    cardElement.addEventListener('click', () => {
        openRecipeModal(recipeData);
    });

    return cardElement;
}

function renderRecipesList(recipesArray) {
    recipesContainerElement.innerHTML = '';

    if (recipesArray.length === 0) {
        showStatusMessage('Ничего не найдено. Попробуйте: курица, яйцо, творог, свёкла.');
        return;
    }

    hideStatusMessage();
    recipesArray.slice(0, MAX_RECIPES_TO_SHOW).forEach(recipe => {
        recipesContainerElement.appendChild(createRecipeCardElement(recipe));
    });
}

function handleSearchFormSubmit(event) {
    event.preventDefault();
    const ingredientValue = ingredientInputElement.value.trim();

    if (!ingredientValue) {
        showStatusMessage('Введите продукт для поиска.', true);
        return;
    }

    saveSearchQueryToStorage(ingredientValue);
    showLoadingState();

    searchRecipesByIngredient(ingredientValue)
        .then(renderRecipesList)
        .catch(() => {
            showStatusMessage('Что-то пошло не так.', true);
        })
        .finally(hideLoadingState);
}

function handleClearButtonClick() {
    ingredientInputElement.value = '';
    recipesContainerElement.innerHTML = '';
    hideStatusMessage();
    ingredientInputElement.focus();
}

function initializeApplication() {
    const lastQuery = loadSearchQueryFromStorage();
    if (lastQuery) {
        ingredientInputElement.value = lastQuery;
        showLoadingState();
        searchRecipesByIngredient(lastQuery)
            .then(renderRecipesList)
            .finally(hideLoadingState);
    }

    searchFormElement.addEventListener('submit', handleSearchFormSubmit);
    clearButtonElement.addEventListener('click', handleClearButtonClick);
    initModal();
}

document.addEventListener('DOMContentLoaded', initializeApplication);