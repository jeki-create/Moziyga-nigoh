fetch('data/articles.json')
  .then(r => r.json())
  .then(list => {
    const root = document.getElementById('articles');
    root.innerHTML = list.map(a => `
      <div class="card">
        <h3>${a.title}</h3>
        <div class="meta">${a.date}</div>
        <p>${a.excerpt}</p>
        <a href="article.html?id=${a.id}">O‘qish →</a>
      </div>
    `).join('');
  });
