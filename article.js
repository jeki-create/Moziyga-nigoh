const id = new URLSearchParams(location.search).get('id');
fetch('data/articles.json')
  .then(r => r.json())
  .then(list => {
    const a = list.find(x => String(x.id) === String(id));
    const root = document.getElementById('article');
    if(!a){ root.innerHTML = '<p>Maqola topilmadi.</p>'; return; }
    root.innerHTML = `
      <h2>${a.title}</h2>
      <div class="meta">${a.date}</div>
      <div>${a.content}</div>
    `;
  });
