export function makePost(data) {
    const parent = document.querySelector("#post-list");

    const article = document.createElement("article");
    article.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const profileImg = document.createElement("img");
    profileImg.className = "profile";
    profileImg.src = data.profileImage;

    const userName = document.createElement("div");
    userName.className = "username";
    userName.textContent = data.user;

    header.append(profileImg, userName);
    article.append(header);

    const postImg = document.createElement("img");
    postImg.className = "post-image";
    postImg.src = data.postImage;
    postImg.loading = "lazy";
    postImg.onerror = () => {
        postImg.onerror = null;
        postImg.src = "images/post1.jpg";
    };
    article.append(postImg);

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeBtn = document.createElement("button");
    likeBtn.className = "like-button";
    likeBtn.innerHTML = "❤️";
    likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");
    });

    const shareBtn = document.createElement("button");
    shareBtn.innerHTML = "✉️";

    actions.append(likeBtn, shareBtn);
    article.append(actions);

    const likesEl = document.createElement("div");
    likesEl.className = "likes";
    likesEl.textContent = `${data.likes} likes`;
    article.append(likesEl);

    const caption = document.createElement("p");
    caption.className = "caption";
    caption.innerHTML = `<span class="username">${data.user}</span> ${data.text}`;
    article.append(caption);

    const timeEl = document.createElement("time");
    timeEl.className = "post-time";
    timeEl.dateTime = data.date;
    timeEl.textContent = new Date(data.date).toLocaleDateString();
    article.append(timeEl);

    parent.append(article);
}
