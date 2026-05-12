$(document).ready(()=> {
    getMovies('Avengers');
$('#searchForm').on('submit', (e) =>{
    let searchText =$('#searchText').val();
    getMovies(searchText);
    e.preventDefault();
});

});


function getMovies(searchText){

    axios.get('https://www.omdbapi.com/?s='+searchText+'&apikey=38b30014')
    .then((response)=>{
        console.log(response);
        let movies= response.data.Search;
        let output = '';
        $.each(movies, (index, movie)=>{
            output += `
            <div class ="movie-column mb-4">   
            <div class ="card movie-card h-100 shadow">

            <img src="${movie.Poster !== 'N/A'? movie.Poster:'4.png'}"
    class="card-img-top movie-img" onerror="this.src='4.png'">




             <div class="card-body d-flex flex-column">
            <h5 class="card-title">${movie.Title}</h5>

            <a onclick ="movieSelected('${movie.imdbID}')"
            class="btn btn-danger mt-auto" href="#">Movie Details </a>
            </div>
            </div>
            </div>`;
        });

        
        $('#movies').html(output);



    })
    .catch((err)=>{
        console.log(err)
    });

}



function movieSelected(id){
    sessionStorage.setItem('movieId', id);
    window.location ='movie.html';
    return false;
}


function getMovie(){
    let movieId= sessionStorage.getItem('movieId');
     axios.get('https://www.omdbapi.com/?i='+movieId+'&apikey=38b30014')
    .then((response)=>{
        console.log(response);
       let movie = response.data;

        let output = `
        <div class ="row">
        <div class=" col-md-4">
        <img src="${movie.Poster}" class="thumbnail">
        </div>
        <div class ="col-md-8">
        <h2 class="mt-4 mb-4">${movie.Title}</h2>
        <ul class ="list-group">
        <li class ="list-group-item"> <strong> Genre:</strong> ${movie.Genre} </li>
        <li class ="list-group-item"> <strong> Released:</strong> ${movie.Released} </li>
        <li class ="list-group-item"> <strong> Rated:</strong> ${movie.Rated} </li>
        <li class ="list-group-item"> <strong> IMDB Rating:</strong> ${movie.imdbRating} </li>
        <li class ="list-group-item"> <strong> Director:</strong> ${movie.Director} </li>
        <li class ="list-group-item"> <strong> Writer:</strong> ${movie.Writer} </li>
        <li class ="list-group-item"> <strong> Actors:</strong> ${movie.Actors} </li>
        <li class ="list-group-item"> <strong> Genre:</strong> ${movie.Genre} </li>
        </ul>
        </div>
        </div>
            <div class="row">
            <div class="card plot-card p-4 text-white mt-4 mb-4">
            <h3> Plot</h3>
            ${movie.Plot}
            <hr>
            <a href="http://imdb.com/title/${movie.imdbID}" target ="_blank" class=" m-2 btn btn-danger">

            View IMDB
            </a>
            <a href="index.html" class=" m-2 btn btn-dark"> Go Back To Search</a>
            </div>
            </div>

        `;



        $('#movie').html(output);
    })
    .catch((err)=>{
        console.log(err)
    });
}



// 38b30014