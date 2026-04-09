fetch("posts.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("posts");

    data.forEach(post => {
      const div = document.createElement("div");
      div.classList.add("post");

      div.innerHTML = `
        <img src="${post.image}" />
        <h3>${post.title}</h3>
        <p>${post.desc}</p>
      `;

      div.onclick = () => {
        window.location.href = `blog.html?id=${post.id}`;
      };

      container.appendChild(div);
    });
  });

  div.style.opacity = 0;
setTimeout(() => {
  div.style.opacity = 1;
  div.style.transition = "opacity 0.6s ease";
}, 100);