const elUserList = document.querySelector('.js-user-list');

let todos = [];
function handleRenderUsers(arr) {
    elUserList.innerHTML = '';
    for (const user of arr) {
        const newLi = document.createElement("li");
        const newTitleHeading = document.createElement('h3');
        newTitleHeading.textContent = user.title;

        newLi.append(newTitleHeading);
        elUserList.append(newLi);
    }
}

async function handleGetTodos() {
    try {
        const req = await fetch("https://jsonplaceholder.typicode.com/todos");
        todos = await req.json();
        handleRenderUsers(todos);
    } catch (err) {
        console.log(err);
    }
}

document.querySelector('.completed-button').addEventListener('click', () => {
    const completedTodos = todos.filter(todo => todo.completed);
    handleRenderUsers(completedTodos);
});

document.querySelector('.not-completed-button').addEventListener('click', () => {
    const notCompletedTodos = todos.filter(todo => !todo.completed);
    handleRenderUsers(notCompletedTodos);
});

document.querySelector('.all-button').addEventListener('click', () => {
    handleRenderUsers(todos);
});

handleGetTodos();


