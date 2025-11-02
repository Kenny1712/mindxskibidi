const params = new URLSearchParams(window.location.search) // lấy các tham số từ URL
const id = params.get("id"); // lấy giá trị của tham số id từ URL
console.log ("ID phim cần lấy thông tin: "+ id); // test xem lấy đúng id chưa

async function getFilmDetail(id) {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYjJiZDkxMzE1ZjVhNDFhMDFhZTI5M2JlNjNiZWVmOCIsIm5iZiI6MTc2MDc1MTE0OC40NDYsInN1YiI6IjY4ZjJlZTJjOWIyYWJlODdiZTA4NmVlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.e0ID23IifCyA7PQObIOHrhExVA0TFn1oMbigQf6ms3s",
    },
  };

  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
  const data = await res.json();

  return data;
}

const data = await getFilmDetail(id);

const main = document.getElementById("main");

main.innerHTML = `
  <div class="film-detail">
    <div class="poster">
      <img src="https://image.tmdb.org/t/p/w500${data.poster_path}" alt="${data.title}">
    </div>

    <div class="film-info">
      <h2 class="film-title">${data.title}</h2>
      <h3>${data.tagline}</h3>
      <p><strong>Giới thiệu:</strong> ${data.overview}</p>
      <p><strong>Trạng thái:</strong> ${data.status}</p>
      <p><strong>Thời lượng:</strong> ${data.runtime} phút</p>
      <p><strong>Ngôn ngữ gốc:</strong> ${data.original_language.toUpperCase()}</p>
      <p><strong>Xếp hạng:</strong> ${data.vote_average} ⭐ (${data.vote_count} lượt)</p>
      <p><strong>Thể loại:</strong> ${data.genres.map(g => g.name).join(', ')}</p>
    </div>
  </div>
`;
