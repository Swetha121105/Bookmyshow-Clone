(function () {
    const signInBtn = document.querySelector(".nav_bar .right button");
  let isSignedIn = false;
  let signedInUser = null;

    const users = [
    { username: "user1", password: "pass1" },
    { username: "user2", password: "pass2" }
  ];

  signInBtn.addEventListener("click", () => {
    const username = prompt("Enter username:");
    const password = prompt("Enter password:");
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      isSignedIn = true;
      signedInUser = username;
      alert(`✅ Welcome, ${username}!`);
      signInBtn.textContent = `Hi, ${username}`;
      signInBtn.disabled = true;
    } else {
      alert("❌ Invalid username or password.");
    }
  });

  function requireSignIn() {
    if (!isSignedIn) {
      alert("⚠️ Please sign in first!");
      return false;
    }
    return true;
  }

  
  const seatArea = document.getElementById("seat-area");
  const selectedSeatsEl = document.getElementById("selected-seats");
  const seatNamesEl = document.getElementById("seat-names");
  const totalEl = document.getElementById("total");
  const toast = document.getElementById("toast");
  const confirmSnacksBtn = document.getElementById("confirm");

  let selectedSeats = [];
  let selectedSnacks = [];
  let selectedMovieTitle = "";
  let selectedDate = "";
  let selectedTime = "";

  function updateTotal() {
    const seatTotal = selectedSeats.reduce((sum, s) => sum + Number(s.price), 0);
    const snackTotal = selectedSnacks.reduce((sum, s) => sum + s.price, 0);
    const total = seatTotal + snackTotal;
    totalEl.textContent = `₹ ${total}`;
    selectedSeatsEl.textContent = selectedSeats.length;
    seatNamesEl.textContent = selectedSeats.length ? selectedSeats.map(s => s.id).join(", ") : "—";
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }

  seatArea.addEventListener("click", e => {
    if (!requireSignIn()) return;
    const seat = e.target.closest(".seat");
    if (!seat || seat.classList.contains("reserved")) return;
    const id = seat.dataset.seat;
    const price = Number(seat.dataset.price) || 0;

    if (seat.classList.contains("selected")) {
      seat.classList.remove("selected");
      selectedSeats = selectedSeats.filter(s => s.id !== id);
    } else {
      seat.classList.add("selected");
      selectedSeats.push({ id, price });
    }
    updateTotal();
  });

  confirmSnacksBtn.addEventListener("click", () => {
    if (!requireSignIn()) return;
    selectedSnacks = [];
    document.querySelectorAll("#snacks input:checked").forEach(cb => {
      const price = parseInt(cb.nextSibling.textContent.match(/\d+/)) || 0;
      selectedSnacks.push({ name: cb.value, price });
    });
    updateTotal();
    showToast(" Selected successfully!");
  });

    const movieCards = document.querySelectorAll(".movie-card");
  const modal = document.getElementById("movieModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalLikes = document.getElementById("modalLikes");
  const modalRating = document.getElementById("modalRating");
  const modalDate = document.getElementById("modalDate");
  const modalTime = document.getElementById("modalTime");
  const closeBtn = modal.querySelector(".close");
  const bookNowBtn = document.getElementById("bookNowBtn");

  movieCards.forEach(card => {
    card.addEventListener("click", () => {
      selectedMovieTitle = card.dataset.title;
      selectedDate = card.dataset.date;
      selectedTime = card.dataset.time;
      modalTitle.textContent = selectedMovieTitle;
      modalDescription.textContent = card.dataset.description;
      modalLikes.textContent = card.dataset.likes;
      modalRating.textContent = card.dataset.rating;
      modalDate.textContent = selectedDate;
      modalTime.textContent = selectedTime;
      modal.style.display = "flex";

          if (!pastBookings.includes(selectedMovieTitle)) {
        pastBookings.push(selectedMovieTitle);
      }
    });
  });

  closeBtn.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });
  bookNowBtn.addEventListener("click", () => {
    if (!requireSignIn()) return;
    modal.style.display = "none";
    document.getElementById("seat-area").scrollIntoView({ behavior: "smooth" });
  });

    const bookBtn = document.getElementById("bookBtn");
  const agreeCheckbox = document.getElementById("agreeCheckbox");
  const myList = document.getElementById("myList");
  const myListContainer = document.getElementById("myListContainer");
  const myListLink = document.getElementById("myListLink");

  bookBtn.addEventListener("click", function () {
    if (!agreeCheckbox.checked) {
      alert("⚠️ Please accept the Terms & Conditions before booking.");
      return;
    }

    const seats = document.getElementById("seat-names").textContent;
    const total = document.getElementById("total").textContent;
    const modalTitleEl = document.getElementById("modalTitle");
    const movieTitleText = modalTitleEl ? modalTitleEl.textContent : "Selected Movie";
    const totalPrice = total;

    if (seats === "—") {
      alert("⚠️ Please select at least one seat.");
      return;
    }

        const li = document.createElement("li");
    li.textContent = `${movieTitleText} | Seats: ${seats} | Total: ${totalPrice}`;
    myList.appendChild(li);

    alert("✅ Your booking is confirmed and added to My List!");
  });

   myListLink.addEventListener("click", (e) => {
    e.preventDefault();
    myListContainer.classList.toggle("visible");
  });

    const moviesLink = document.getElementById("moviesLink");
  moviesLink.addEventListener("click", e => {
    e.preventDefault();
    document.getElementById("recommended-movies").scrollIntoView({ behavior: "smooth" });
  });

  
  const recommendedSection = document.getElementById("recommended-movies");

  
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "🔎 Search movies...";
  searchInput.style.margin = "10px";
  searchInput.style.padding = "8px";
  searchInput.style.width = "250px";
  searchInput.style.borderRadius = "6px";
  recommendedSection.insertBefore(searchInput, recommendedSection.children[1]);

  const movies = Array.from(movieCards).map(card => ({
    title: card.dataset.title,
    genre: guessGenre(card.dataset.title),
    element: card
  }));

    let userPreferences = ["Action", "Drama"];
  let pastBookings = ["LEO"];

    searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    movies.forEach(movie => {
      if (
        movie.title.toLowerCase().includes(filter) ||
        movie.genre.toLowerCase().includes(filter)
      ) {
        movie.element.style.display = "inline-block";
      } else {
        movie.element.style.display = "none";
      }
    });
  });

  
  function guessGenre(title) {
    title = title.toUpperCase();
    if (["LEO", "HIT", "THUG LIFE"].includes(title)) return "Action";
    if (["SOORARAI POTRU", "VAATHI"].includes(title)) return "Drama";
    if (["COURT", "AARYAN"].includes(title)) return "Crime";
    return "General";
  }

})(); 