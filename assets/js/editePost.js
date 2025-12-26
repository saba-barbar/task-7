const search = window.location.search
const params = new URLSearchParams(search)
const postId = params.get("id")

const userSelect = document.querySelector("#editPost #userId")
const editPostForm = document.querySelector("#editPost")
const title = document.querySelector("#editPost #title")
const body = document.querySelector("#editPost #body")
const tags = document.querySelector("#editPost #tags")

async function getUsers() {
    const res = await fetch("https://dummyjson.com/users?limit=208")
    const data = await res.json()
    return data.users
}

async function getPost(id) {
    const res = await fetch(`https://dummyjson.com/posts/${id}`)
    const data = await res.json()
    return data
}

async function fillUserSelect() {
    const users = await getUsers()
    users.forEach(user => {
        userSelect.innerHTML += `<option value="${user.id}">${user.id}</option>`
    })
}

async function fillEditForm() {
    const post = await getPost(postId)
    title.value = post.title
    body.value = post.body
    tags.value = post.tags
    userSelect.value = post.userId
}

editPostForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    const updatedPost = {
        title: title.value,
        body: body.value,
        reactions: tags.value,
        userId: userSelect.value
    }

    const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPost)
    })
    .then(res => res.json())
    .then(res =>{
    console.log(res)
    window.location.href = `post.html?id=${postId}`
    })
    .catch(err =>console.log(err))
})

fillUserSelect()
fillEditForm()
