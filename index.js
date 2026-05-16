getRandomRecipe();

async function getRandomRecipe() {
    const response = await fetch('https://week11-i9hy.onrender.com/random');
    const recipe = await response.json();
    console.log(recipe);
    console.log(recipe.recipe);

    const recipeName = recipe.recipe.recipename;
    const imageUrl = recipe.recipe.imageurl;
    const recipeInstructions = recipe.recipe.instructions.replace(/(\d+)[oø]([CF])/g, '$1°$2');
    const ingredientsArray = recipe.ingredients;
    

    const recipeNameTitle = document.createElement('h2');
    const recipeImage = document.createElement('img');
    const instructionsBlock = document.createElement('p');
    const ingredientsList = document.createElement('ul');

    ingredientsArray.forEach(ingredient => {
        const ingredientLIElement = document.createElement('li');
        ingredientLIElement.innerHTML = ingredient;
        ingredientsList.appendChild(ingredientLIElement);
    });

    recipeNameTitle.innerHTML = recipeName;
    recipeImage.src = imageUrl;
    instructionsBlock.innerHTML = recipeInstructions;

    const containerElement = document.querySelector('.container');

    const footer = document.createElement('footer');
    footer.innerHTML = '&#169; 2026 All Rights Reserved by Me';

    containerElement.appendChild(recipeNameTitle);
    containerElement.appendChild(recipeImage);
    containerElement.appendChild(ingredientsList);
    containerElement.appendChild(instructionsBlock);
    containerElement.appendChild(footer);
    
    console.log(recipeName);
    console.log(imageUrl);
}