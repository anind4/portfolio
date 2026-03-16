// Dark Light Mode

function toggleTheme(){

document.body.classList.toggle("light")

}

// Contact Form

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault()

alert("Message Sent Successfully!")

})

// GitHub Project Loader

const username = "anind4"

fetch(`https://api.github.com/users/${username}/repos`)
.then(res => res.json())
.then(data => {

const container = document.getElementById("github-projects")

const repos = data.slice(0,6)

repos.forEach(repo => {

const card = document.createElement("div")

card.className = "card"

card.innerHTML = `
<h3>${repo.name}</h3>
<p>${repo.description || "GitHub Project"}</p>
<a href="${repo.html_url}" target="_blank" class="btn">View Code</a>
`

container.appendChild(card)

})

})