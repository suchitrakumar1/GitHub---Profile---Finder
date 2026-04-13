

let searchBtn = document.querySelector("#searchBtn");

let profileCard = document.querySelector("#profileCard");

searchBtn.addEventListener("click", () => {
    profileFinder();
})

// console.log(url);

profileFinder = async () => {
    let profileNode = document.querySelector("#searchInput")
    let profile = profileNode.value;
    const url = `https://api.github.com/users/${profile}`;
    const response = await fetch(url);
    let data = await response.json();
    showDetails(data);
}
const showDetails = (data) => {
    let avatarNode = document.querySelector("#avatar");
    let nameNode = document.querySelector("#name");
    let usernameNode = document.querySelector("#username");
    let bioNode = document.querySelector("#bio");
    let reposNode = document.querySelector("#repos");
    let followersNode = document.querySelector("#followers");
    let followingNode = document.querySelector("#following");
    let profileLinkNode = document.querySelector("#profileLink");

    avatarNode.src = data.avatar_url;
    nameNode.textContent = data.name;
    profileLinkNode.src = data.html_url;
    usernameNode.textContent = data.login;
    bioNode.textContent = data.bio;
    reposNode.textContent = data.public_repos;
    followersNode.textContent = data.followers;
    followingNode.textContent = data.following;
    profileLinkNode.href = data.html_url;


}