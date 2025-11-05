const divCardContainer = document.getElementById("cardContainer"); // elemento dove appenderò le card
const booksArrayURL = "https://striveschool-api.herokuapp.com/books"; // URL da Fetchare

const getBooks = function () {
  fetch(booksArrayURL)
    .then((response) => {
      console.log(response);
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore");
      }
    })
    .then((data) => {
      console.log(data);
      data.forEach((book) => {
        const img = book.img;
        const title = book.title;
        const category = book.category;
        const price = book.price;
        const asin = book.asin;
        const newDiv = document.createElement("div");
        newDiv.classList.add("col");
        newDiv.innerHTML = `
            <div class="card">
              <img src="${img}" class="card-img-top img-fluid" alt="immagine-libro" />
              <div class="card-body">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">Categoria: ${category}</p>
                <p class="card-text">Prezzo: ${price} €</p>
                <p class="card-text">ASIN: ${asin}</p>
                <button onclick="deleteCard(event)" class="btn btn-warning scarta">Scarta</button>
                <button onclick="buyBook()"class="btn btn-info compra">Compra ora</button>
              </div>
            </div>
          </div>
        `;
        divCardContainer.appendChild(newDiv);
      });
    })
    .catch((error) => {
      console.log("Errore:", error);
    });
};

getBooks();

// const allTheCards = document.getElementsByClassName("card");
// const allTheBtnScarta = document.getElementsByClassName("scarta");
// const allTheBtnCompra = document.getElementsByClassName("compra");

const deleteCard = function (e) {
  console.log("cliccato bottone", e);
  const cardToDelete = e.target.closest(".col");
  cardToDelete.innerHTML = "";
};

// for (let i = 0; i < allTheCards.length; i++) {
//   allTheBtnScarta[i].addEventListener("click", deleteCard());
// }
const buyBook = function () {};
