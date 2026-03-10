const apiKey = "fb7b986c";

const searchBtn = document.getElementById("searchBtn");
const moviesDiv = document.getElementById("movies");

searchBtn.addEventListener("click", searchMovies);

function searchMovies(){

    const query = document.getElementById("searchInput").value;

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
        .then(res => res.json())
        .then(data => {

            moviesDiv.innerHTML="";

            if(data.Response === "False"){
                moviesDiv.innerHTML = "<p>No movies found</p>";
                return;
            }

            data.Search.forEach(movie => {

                const movieCard = document.createElement("div");
                movieCard.classList.add("movie");

                movieCard.innerHTML = `
<img src="${movie.Poster}">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
`;

                movieCard.addEventListener("click", () => openMovie(movie.imdbID));

                moviesDiv.appendChild(movieCard);

            });

        });

}

function openMovie(id){

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`)
        .then(res => res.json())
        .then(movie => {

            const modal = document.getElementById("movieModal");
            const modalBody = document.getElementById("modalBody");

            modalBody.innerHTML = `
<h2>${movie.Title}</h2>
<img src="${movie.Poster}" width="200">
<p><b>Year:</b> ${movie.Year}</p>
<p><b>Genre:</b> ${movie.Genre}</p>
<p><b>Plot:</b> ${movie.Plot}</p>
<p><b>IMDB Rating:</b> ${movie.imdbRating}</p>
`;

            modal.classList.remove("hidden");

        });

}

document.getElementById("closeModal").onclick = function(){
    document.getElementById("movieModal").classList.add("hidden");
}