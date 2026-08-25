let initialPosts = [];

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('postForm');

    loadInitialPosts();

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const title = document.getElementById('title').value;
        const body = document.getElementById('body').value;
        const post = { title, body };

        esconderErro();
        mostrarLoading();
        try {
            const response = await axios.post('https://jsonplaceholder.typicode.com/posts', post);
            const createdPost = response.data;

            initialPosts.unshift(createdPost);

            const postsContainer = document.getElementById('posts');
            const postElement = document.createElement('div');
            postElement.classList.add('post');
            postElement.id = createdPost.id;
            postElement.innerHTML = `
                <h2 class="post-title">${createdPost.title}</h2>
                <p class="post-body">${createdPost.body}</p>
            `;
            postsContainer.prepend(postElement);

            form.reset();
        } catch (error) {
            console.error(error);
            mostrarErro('Não foi possível criar o post. Tente novamente em instantes.');
        } finally {
            ocultarLoading();
        }
    });

    document.getElementById('recarregarPosts').addEventListener('click', loadInitialPosts);
});

async function loadInitialPosts() {
    const postsContainer = document.getElementById('posts');
    esconderErro();
    mostrarLoading();

    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=5');
        initialPosts = response.data;

        postsContainer.innerHTML = '';

        initialPosts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.classList.add('post');
            postElement.id = post.id;

            postElement.innerHTML = `
                <h2 class="post-title">${post.title}</h2>
                <p class="post-body">${post.body}</p>
            `;

            postsContainer.appendChild(postElement);
        });
    } catch (error) {
        console.error('Erro ao obter os posts:', error);
        mostrarErro('Não foi possível carregar os posts. Verifique sua conexão e tente novamente.');
    } finally {
        ocultarLoading();
    }
}

function mostrarLoading() {
    const loading = document.getElementById('loading');
    if (loading) loading.style.display = 'block';
}

function ocultarLoading() {
    const loading = document.getElementById('loading');
    if (loading) loading.style.display = 'none';
}

function mostrarErro(mensagem) {
    const errorMsg = document.getElementById('errorMsg');
    if (errorMsg) {
        errorMsg.textContent = mensagem;
        errorMsg.style.display = 'block';
    }
}

function esconderErro() {
    const errorMsg = document.getElementById('errorMsg');
    if (errorMsg) errorMsg.style.display = 'none';
}