document.addEventListener('DOMContentLoaded', () => {
  fetch('songs.json')
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById('songs-container');
      data.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
          <img src="${song.cover}" alt="${song.title}" />
          <h3>${song.title}</h3>
          <p>${song.artist}</p>
          <audio controls>
            <source src="${song.url}" type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        `;
        container.appendChild(card);
      });
    })
    .catch(err => console.error("Failed to load songs:", err));
});
