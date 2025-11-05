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
            <div class="card text-bg-dark h-100">
              <img src="${img}" class="card-img-top img-fluid h-50" alt="immagine-libro" />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">Categoria: ${category}</p>
                <p class="card-text">Prezzo: ${price} €</p>
                <p class="card-text">ASIN: ${asin}</p>
                <button onclick="deleteCard(event)" class="btn btn-warning scarta mt-auto">Scarta</button>
                <button onclick="buyBook(event)"class="btn btn-info compra my-3">Compra ora</button>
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

const deleteCard = function (e) {
  console.log("cliccato bottone", e);
  const cardToDelete = e.target.closest(".col");
  if (cardToDelete !== null && cardToDelete !== undefined) {
    cardToDelete.remove();
  }
};
