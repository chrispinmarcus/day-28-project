const APIURL = 'https://api.github.com/users/';

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// Fetch user data
async function getUser(username) {
  try {
    const { data } = await axios(APIURL + username);
    createUserCard(data);
    getRepos(username);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      createErrorCard('❌ No profile found with this username.');
    } else {
      createErrorCard('⚠️ Something went wrong fetching the user.');
    }
  }
}

// Fetch user repos
async function getRepos(username) {
  try {
    const { data } = await axios(APIURL + username + '/repos?sort=created');
    addReposToCard(data);
  } catch (err) {
    createErrorCard('⚠️ Problem fetching repositories.');
  }
}

// Create user profile card
function createUserCard(user) {
  const cardHTML = `
    <div class="card">
      <div>
        <img src="${user.avatar_url}" alt="${user.name}" class="avatar">
      </div>
      <div class="user-info">
        <h2>${user.name || user.login}</h2>
        <p>${user.bio ? user.bio : 'No bio available.'}</p>
        <ul>
          <li>${user.followers} <strong>Followers</strong></li>
          <li>${user.following} <strong>Following</strong></li>
          <li>${user.public_repos} <strong>Repos</strong></li>
        </ul>
        <div id="repos"></div>
      </div>
    </div>
  `;
  main.innerHTML = cardHTML;
}

// Create error card
function createErrorCard(msg) {
  const cardHTML = `
    <div class="card error">
      <h1>${msg}</h1>
    </div>
  `;
  main.innerHTML = cardHTML;
}

// Add repo links
function addReposToCard(repos) {
  const reposEl = document.getElementById('repos');

  repos
    .slice(0, 10)
    .forEach(repo => {
      const repoEl = document.createElement('a');
      repoEl.classList.add('repo');
      repoEl.href = repo.html_url;
      repoEl.target = '_blank'; 
      repoEl.innerText = repo.name;

      reposEl.appendChild(repoEl); 
    });
}

// Handle form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const user = search.value.trim();
  if (user) {
    getUser(user);
    search.value = '';
  }
});
