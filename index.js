//logique pour la page de recherche(index.html)
if (document.title === 'Index'){
    const userInput = document.getElementById('movie-search')
    const searchBtn = document.getElementById('search-btn')
    const placeHolderImg = document.getElementById('start-exploring-img')
    const filmSection = document.getElementById('films-section')

    searchBtn.addEventListener('click', function(){
        filmSection.innerHTML = ""
        fetch (`https://www.omdbapi.com/?apikey=7379517&s=${userInput.value}`) //Récupération de la liste des films correspondant a la recherche de l'utilisateur
        .then (response=>response.json())
        .then (data=>{
            if (data.Search){ //Si un resultat est retourné, on va prendre chaque film du tableau
                data.Search.forEach(film=>{ 
                fetch (`https://www.omdbapi.com/?apikey=7379517&i=${film.imdbID}`)//recherche des films par id
                .then(response=>response.json())
                .then(details=>{
                    const filmDiv = document.createElement('div')
                    filmDiv.classList.add('film-card')
                    filmDiv.dataset.imdbID = details.imdbID
                    filmDiv.innerHTML = `
                        <img class= "image-film" src="${details.Poster}">
                            <div class= "film-details" data-imdb-id="${details.imdbID}">
                            <p class="film-title">${details.Title} <span id="rest"><i class="fa-solid fa-star"></i>${details.imdbRating}</span></p>
                            <p>${details.Runtime}<span id="movie-genre">${details.Genre}</span><span class="add-film-link" id="add-film-link"><i class="fa-solid fa-circle-plus"></i>Watchlist</span>  </p>
                            <p class ="film-plot">${details.Plot}</p>
                            </div>
                        `
                        filmSection.appendChild(filmDiv)
                })
                })
                        placeHolderImg.remove()
            } else {
                    filmSection.innerHTML = '<p>Aucun film trouvé!</p>'
            }
        })
    })
    //ecoute les clics sur filmSection plutôt que sur chaque bouton individuellement
    filmSection.addEventListener('click', (e)=>{
        const link = e.target.closest('.add-film-link')
        if (link){
            const filmDiv = e.target.closest('.film-card')
            const imdbID = filmDiv.dataset.imdbID
            
            fetch (`https://www.omdbapi.com/?apikey=7379517&i=${imdbID}`)
            .then (response => response.json())
            .then(data=>{
                // toujours relire la watchlist depuis le localStorage
                let currentList = JSON.parse(localStorage.getItem('watchlist')) || []
    
                // Vérifie si le film existe deja dans la watchlist
                if (currentList.some(film => film.imdbID === imdbID)){
                    alert('This movie is already in your watchList!')
                    link.style.color = 'grey'
                } else {
                    link.style.color = 'grey'
                    currentList.push(data) // on ajoute à la liste actuelle
                    localStorage.setItem('watchlist', JSON.stringify(currentList)) // on sauvegarde
                    alert('Movie added to the watchlist')
                }
            })
        }
    })

}

//logique pour la page de la watchlist (watchlist.html)

if (document.title === 'WatchList'){
        const filmSection = document.getElementById('films-section')
    
    //afficher la watchlist
    function displayWatchList(){
        let filmsAdded = JSON.parse(localStorage.getItem('watchlist')) || []
            filmSection.innerHTML = ''
            if (filmsAdded.length > 0){
                filmsAdded.forEach(film =>{
                    const filmDiv = document.createElement('div')
                    filmDiv.classList.add('film-card')
                    filmDiv.dataset.imdbID = film.imdbID
                    filmDiv.innerHTML = `
                            <img class= "image-film" src="${film.Poster}">
                                <div class= "film-details" data-imdb-id="${film.imdbID}">
                                <p class="film-title">${film.Title} <span id="rest"><i class="fa-solid fa-star"></i>${film.imdbRating}</span></p>
                                <p>${film.Runtime}<span id="movie-genre">${film.Genre}</span><span class="remove-film-link" id="remove-film-link"><i class="fa-solid fa-trash"></i>Remove</span></p>
                                <p class ="film-plot">${film.Plot}</p>
                                </div>
                            `
                    filmSection.appendChild(filmDiv)
                })
            }
    }

    //fonction pour retirer un film de la watchlist
    filmSection.addEventListener('click', (e)=>{
        const removeLink = e.target.closest('.remove-film-link')
        if (removeLink){
            let filmsAdded = JSON.parse(localStorage.getItem('watchlist')) || []
            const filmDiv = e.target.closest('.film-card')
            const imdbID = filmDiv.dataset.imdbID
            //Crée un nouveau tableau sans le film à supprimer
            filmsAdded = filmsAdded.filter(film=> film.imdbID !== imdbID)
            localStorage.setItem('watchlist', JSON.stringify(filmsAdded))

            displayWatchList()
        }
    })
    displayWatchList()
}








           
           
            

