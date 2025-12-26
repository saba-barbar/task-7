
const div = document.querySelector("#container")
const titleInput = document.querySelector("#title")
const addPostForm = document.querySelector("#info")
const bodyInput = document.querySelector("#body-post")
const userSelect = document.querySelector("#id-user")
const submitBtn = document.querySelector("#submit")
console.log(div)

async function getUsers() {
    let res = await fetch("https://dummyjson.com/users?limit=208")
    let data = await res.json()
    return data.users
}
async function getPosts() {
    let res = await fetch("https://dummyjson.com/posts")
    let data = await res.json()
    return data.posts
}
async function show() {
    if (!div) return

    let users = await getUsers()
    let posts = await getPosts()
    posts.forEach(post => {
        let user = users.find(user => user.id == post.userId)
        div.innerHTML += `                
        <div class="card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
            <h4>Likes: ${post.reactions.likes}</h4>
            <h4>Author: ${user.username}</h4>
            <button >
                <a href="post.html?id=${post.id}">Show Details</a>
            </button>
        </div>
        `
    });
}
async function populateUsers() {
    if (!userSelect) return
    let users = await getUsers()
    users.forEach(user => {
        userSelect.innerHTML +=
            `<option value="${user.id}">${user.id}</option>`
    })
}
if (addPostForm) {
    addPostForm.addEventListener("submit", (event) => {
        event.preventDefault()
        let newPost = {
            title: titleInput.value,
            body: bodyInput.value,
            userId: Number(userSelect.value)
        }
        fetch("https://dummyjson.com/posts/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        })
            .then(res => res.json())
            .then(res => {
                console.log("Post Added:", res)
                titleInput.value = ""
                bodyInput.value = ""
                userSelect.value = "Select ID"
                window.location.href = "posts.html";
            })
            .catch(error => console.log(error))
    })
}
populateUsers()
show()