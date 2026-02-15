// let movies;

// async function renderMovies(filter) {
//     const moviesWrapper = document.querySelector('.movies__container')
//     const response = await fetch(
//         `https://www.omdbapi.com/?apikey=e45154c6&s=${encodeURIComponent(
//             searchValue
//         )}`
//     );
//     const data = await response.json();
//     const movieData = data.Search;
//     if (!movies) {
//         movies = movieData
//     }
//     if (filter === 'NEW_TO_OLD') {
//         movies.sort((a, b) => (b.Year || a.Year) - (a.Year || b.Year))
//     } else if (filter === 'OLD_TO_NEW') {
//         movies.sort((a, b) => (a.Year || b.Year) - (b.Year || a.Year))
//     }
//     console.log(movies)
//     const moviesHtml = movies.map(
//         (movie) => {
//             return `
//         <li class="movie" onclick="rerouteToMovieDetails('${movie.imdbID}')">
//     <p class="movie__title">${movie.Title}</p>
//     <img src="${movie.Poster}" alt="${movie.Title} Poster" class="movie__poster"/>
//     <p class="movie__year">${movie.Year}</p>`
//         }).join('')

//     moviesWrapper.innerHTML = moviesHtml;
// }

// renderMovies()

// let searchValue = "";

// function setSearchValue(event) {
//     searchValue = event.target.value;
// }

// function filterMovies(event) {
//     renderMovies(event.target.value);
// }

// setTimeout(() => {
//     renderMovies();
// });

// async function fetchMovies() {
//     const response = await fetch(
//         `https://www.omdbapi.com/?apikey=e45154c6&s=${encodeURIComponent(searchValue)}`
//     );
//     const data = await response.json();
//     movies = data.Search;  // update the global movies variable

//     //   get current filter value and render with it
//     const currentFilter = document.getElementById('filter').value;
//     renderMovies(currentFilter);
//     console.log(movies)
// }

// fetchMovies()

let movies;

async function renderMovies(filter) {
    const moviesWrapper = document.querySelector('.movies__container')

    document.body.classList += ' movies__loading'
    const response = await fetch(
        `https://www.omdbapi.com/?apikey=e45154c6&s=${encodeURIComponent(
            searchValue
        )}`
    );
    document.body.classList.remove('movies__loading')
    const data = await response.json();
    const movieData = data.Search;
    if (!movies) {
        movies = movieData
    }
    if (filter === 'NEW_TO_OLD') {
        movies.sort((a, b) => (b.Year || a.Year) - (a.Year || b.Year))
    } else if (filter === 'OLD_TO_NEW') {
        movies.sort((a, b) => (a.Year || b.Year) - (b.Year || a.Year))
    }
    console.log(movies)
    const moviesHtml = movies.map(
        (movie) => {
            return `
        <li class="movie" onclick="rerouteToMovieDetails('${movie.imdbID}')">
    <p class="movie__title">${movie.Title} (${movie.Year})</p>
    <img src="${movie.Poster}" alt="${movie.Title} Poster" class="movie__poster"/>`
        }).join('')

    moviesWrapper.innerHTML = moviesHtml;
}

renderMovies()

let searchValue = "";

function setSearchValue(event) {
    searchValue = event.target.value;
}

function filterMovies(event) {
    renderMovies(event.target.value);
}

setTimeout(() => {
    renderMovies();
});

async function fetchMovies() {
    const response = await fetch(
        `https://www.omdbapi.com/?apikey=e45154c6&s=${encodeURIComponent(searchValue)}`
    );
    const data = await response.json();
    movies = data.Search;  // update the global movies variable

    //   get current filter value and render with it
    const currentFilter = document.getElementById('filter').value;
    renderMovies(currentFilter);
    console.log(movies)
}

fetchMovies()