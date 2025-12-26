const titleEl = document.querySelector("#title")
const bodyEl = document.querySelector("#body")
const likesEl = document.querySelector("#likes")
const authorEl = document.querySelector("#author")
const tagsEl = document.querySelector("#tags")
const commentsEl = document.querySelector("#comments")
const editBtn = document.querySelector("#editBtn")
const deleteBtn = document.querySelector("#deleteBtn")

const params = new URLSearchParams(window.location.search)
const postId = params.get("id")

async function getUsers() {
    let res = await fetch("https://dummyjson.com/users?limit=208")
    let users = await res.json()
    return users.users
}

async function getPost() {
    let res = await fetch(`https://dummyjson.com/posts/${postId}`)
    let post = await res.json()
    return post
}

async function getComments() {
    let res = await fetch(`https://dummyjson.com/posts/${postId}/comments`)
    let data = await res.json()
    return data.comments
}

async function readPost() {
    let users = await getUsers()
    let post = await getPost()
    let comments = await getComments()

    titleEl.innerHTML = post.title
    bodyEl.innerHTML = post.body
    likesEl.innerHTML = post.reactions.likes

    let author = users.find(user => user.id == post.userId)
    authorEl.innerHTML = author.username

    tagsEl.innerHTML = post.tags.join(", ")
    commentsEl.innerHTML = ""
    comments.forEach(comment => {
        commentsEl.innerHTML += comment.user.username + ": " + comment.body + "<br>"
    })
    setupButtons(post.id)
}
function setupButtons(id) {
    editBtn.onclick = () => {
        window.location.href = `edit-post.html?id=${id}`
    }
    deleteBtn.onclick = () => {
        fetch(`https://dummyjson.com/posts/${id}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(res => {
            console.log(res)
            window.location.href = "posts.html"
            })
        .catch(err => console.log(err))
    }
}
readPost()
