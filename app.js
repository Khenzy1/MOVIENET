let slides = document.querySelectorAll('.slide');
let text = document.getElementById('h');
const button = document.querySelector('.bb');
const buttonb = document.querySelector('.bc');

const movieCont = document.querySelector('.movieCardCont');
const modalCont = document.querySelector('.modalCont');

const mDescripe = document.getElementById('descripe');
const mNames = document.getElementById('names');
const mSeason = document.getElementById('season');
const mEpisode = document.getElementById('episode');
const mRate = document.getElementById('rate');
const mImg = document.getElementById('imgg');
const mCancel = document.getElementById('cancel');
const mMarq = document.getElementById('marq');





slides[0].style.display = 'flex';

let currentSlide = 0;

function showSlider() {

    for (let index = 0; index < slides.length; index++) {

        slides[index].style.display = 'none';
        slides[currentSlide].style.display = 'block';

    }

    currentSlide++;
    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

}

function ss() {
    for (let index = 0; index < slides.length; index++) {


        slides[index].style.display = 'none';
        slides[currentSlide].style.display = 'block';
    }

    currentSlide--;
    if (currentSlide < 0) {

        currentSlide = slides.length - 1;

    }
}

setInterval(showSlider, 3000);

button.addEventListener('click', showSlider);

buttonb.addEventListener('click', ss);



//  c7f4ceccb96f289d776d279609e9306f

//  eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjN2Y0Y2VjY2I5NmYyODlkNzc2ZDI3OTYwOWU5MzA2ZiIsIm5iZiI6MTc4MjM5MDA2OS4xOTUwMDAyLCJzdWIiOiI2YTNkMWQzNWVmZWJiN2IxMDRiMmY3ODciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hlIJ8xxnc0W16ftAJKNz4nk4L67Sz26IGvdffW59z4U



const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjN2Y0Y2VjY2I5NmYyODlkNzc2ZDI3OTYwOWU5MzA2ZiIsIm5iZiI6MTc4MjM5MDA2OS4xOTUwMDAyLCJzdWIiOiI2YTNkMWQzNWVmZWJiN2IxMDRiMmY3ODciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hlIJ8xxnc0W16ftAJKNz4nk4L67Sz26IGvdffW59z4U'
    }
};



async function getmovie(movie) {

    const res = await fetch('https://api.themoviedb.org/3/discover/tv?with_genres=16&with_original_language=ja&sort_by=populariy.desc', options)
    const data = await res.json()


    const mappedData = data.results.map((name) => {
        return `
            <div class="movieCard"  data-id="${name.id}">
                <div class="moviePic"><img src="https://image.tmdb.org/t/p/w500${name.poster_path}" alt=""></div>

                <div class="two">
                    <p>NAME: ${name.name.toUpperCase()}</p>
                </div>
                
                <div class="two">
                    <p>RATING ⭐ ${(name.vote_average).toFixed(1)}</p>
                </div>

            </div>
      `;

    });
    // console.log(mappedData);
    movieCont.innerHTML = mappedData.join("");

};

getmovie();



async function getMid(id) {
    //https://api.themoviedb.org/3/movie/movie_id?language=en-US'

    const info = await fetch(`https://api.themoviedb.org/3/tv/${id}?language=en-US`, options);

    const infom = await info.json();

    mDescripe.textContent = infom.overview;
    mNames.textContent = infom.name.toLocaleUpperCase();
    mSeason.textContent = infom.number_of_seasons;
    mEpisode.textContent = infom.number_of_episodes;

    mImg.src = `https://image.tmdb.org/t/p/w500${infom.poster_path}`;


    const rating = infom.vote_average;
    mRate.textContent = rating.toFixed(1);

    modalCont.classList.add('show');
}








movieCont.addEventListener('click', async function (e) {


    const contMovieCard = e.target.closest('.movieCard');

    const movieId = contMovieCard.dataset.id;

    getMid(movieId);
});








mCancel.addEventListener('click', () => {
    modalCont.classList.remove('show');
})


modalCont.addEventListener('click', () => {
    modalCont.classList.remove('show');
})