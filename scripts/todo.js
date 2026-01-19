const productsCount = document.getElementById("product-count");
const productsList = document.getElementById("product-list");
const btnAddProduct = document.getElementById("add-product");
const btnDeleteProducts = document.getElementById("delete-products");

const sliderContent = document.getElementById("slider-content");
const sliderNext = document.getElementById("slider-next");
const sliderPrev = document.getElementById("slider-prev");
const sliderPlay = document.getElementById("slider-play");
const sliderStop = document.getElementById("slider-stop");
const sliderRandom = document.getElementById("slider-random");

let productsListArr = ["pommes", "poires", "peches", "abricots"];

const sliderManager = {
  playing: false,
  currentIndex: 0,
  randomMode: false,
  playingID: 0,

  init: function () {
    this.currentIndex = 0;
    this.showItem();
  },

  showItem: function () {
    sliderContent.textContent = productsListArr[this.currentIndex];
  },

  play: function () {
    if (this.playingID > 0) return; // On quitte si on play deja

    sliderPlay.classList.add("inactive");
    sliderStop.classList.remove("inactive");
    this.playingID = setInterval(() => {
      this.next(false);
    }, 1000);
  },

  stop: function () {
    if (this.playingID == 0) return; // On quitte si on est deja a l'arret.

    sliderPlay.classList.remove("inactive");
    sliderStop.classList.add("inactive");
    clearInterval(this.playingID);
    this.playingID = 0;
  },

  random: function () {
    sliderRandom.classList.toggle("inactive");
    this.randomMode = !this.randomMode;

    if (this.randomMode && this.playingID == 0) {
      this.currentIndex = this.getNextRandomIndex(this.currentIndex);
      this.showItem();
    }
  },

  getNextRandomIndex: function (currentIndex) {
    let nextIndex = 0;
    do {
      nextIndex = Math.trunc(Math.random() * productsListArr.length + 1) - 1;
    } while (nextIndex == currentIndex);
    return nextIndex;
  },

  next: function (stop = true) {
    if (stop) this.stop();

    let useRandom = this.playingID > 0 && this.randomMode;
    if (useRandom) {
      this.currentIndex = this.getNextRandomIndex(this.currentIndex);
    } else {
      this.currentIndex =
        this.currentIndex + 1 >= productsListArr.length
          ? 0
          : this.currentIndex + 1;
    }

    this.showItem();
  },

  prev: function (stop = true) {
    if (stop) this.stop();
    this.currentIndex =
      this.currentIndex - 1 < 0
        ? productsListArr.length - 1
        : this.currentIndex - 1;
    this.showItem();
  },

  getRandomIndex: function () {},
};

// Debut du script
refreshProductsList();

function refreshProductsList() {
  productsList.innerHTML = "";
  for (item of productsListArr) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    const p = document.createElement("p");
    let currentItem = item;

    li.classList.add("product-item");

    button.classList.add("button-delete");
    button.textContent = "X";

    button.addEventListener("click", () => {
      let n = productsListArr.indexOf(currentItem);
      if (n > -1) {
        productsListArr.splice(n, 1);
        refreshProductsList();
      }
    });

    p.textContent = item.toUpperCase();

    li.append(button, p);
    productsList.append(li);
  }

  refreshProductsCount();
  sliderManager.init();
}

function refreshProductsCount() {
  let n = productsListArr.length;
  productsCount.textContent =
    n > 0
      ? `Ma liste contient ${n} produit${n > 1 ? "s" : ""}`
      : `Ma liste est vide !`;
}

function deleteAllProducts() {
  if (
    productsListArr.length > 0 &&
    confirm("Vider entièrement la liste de course ?")
  ) {
    productsListArr = [];
    refreshProductsList();
  }
}

function addNewProduct() {
  let productName = prompt("Quel produit voulez-vous ajouter ?")
    .trim()
    .toLocaleLowerCase();
  if (productName == "") {
    alert("Vous devez saisir un nom de produit");
    return;
  }
  if (productsListArr.indexOf(productName) > -1) {
    alert("Ce produit est déja dans la liste");
    return;
  }

  productsListArr.push(productName);
  refreshProductsList();
}

btnDeleteProducts.addEventListener("click", deleteAllProducts);
btnAddProduct.addEventListener("click", addNewProduct);
sliderNext.addEventListener("click", () => sliderManager.next());
sliderPrev.addEventListener("click", () => sliderManager.prev());
sliderPlay.addEventListener("click", () => {
  sliderManager.play();
});

sliderStop.addEventListener("click", () => {
  sliderManager.stop();
});

sliderRandom.addEventListener("click", () => {
  sliderManager.random();
});
