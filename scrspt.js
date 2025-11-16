const galleryItems = [
  {
    preview:
      "https://cdn.pixabay.com/photo/2010/12/13/10/13/tulips-2546__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2010/12/13/10/13/tulips-2546_1280.jpg",
    description: "Tulips",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2012/03/01/00/55/flower-20444__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2012/03/01/00/55/flower-20444_1280.jpg",
    description: "Flower",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2016/04/01/11/21/rose-1300637__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2016/04/01/11/21/rose-1300637_1280.jpg",
    description: "Rose",
  },
];

// -----------------------------
// Створення розмітки
// -----------------------------
const galleryList = document.querySelector(".js-gallery");

const galleryMarkup = galleryItems
  .map(
    ({ preview, original, description }) => `
<li class="gallery__item">
  <a class="gallery__link" href="${original}">
    <img
      class="gallery__image"
      src="${preview}"
      data-source="${original}"
      alt="${description}"
    />
  </a>
</li>`
  )
  .join("");

galleryList.insertAdjacentHTML("beforeend", galleryMarkup);

// -----------------------------
// Робота модалки
// -----------------------------
const lightbox = document.querySelector(".js-lightbox");
const lightboxImg = document.querySelector(".lightbox__image");
const closeBtn = document.querySelector('[data-action="close-lightbox"]');
const overlay = document.querySelector(".lightbox__overlay");

let currentIndex = null;

// Відкриття модалки
galleryList.addEventListener("click", onOpenModal);

function onOpenModal(e) {
  e.preventDefault();

  if (e.target.nodeName !== "IMG") return;

  const url = e.target.dataset.source;
  lightbox.classList.add("is-open");
  lightboxImg.src = url;
  lightboxImg.alt = e.target.alt;

  currentIndex = [...galleryList.querySelectorAll("img")].indexOf(e.target);

  window.addEventListener("keydown", onKeyPress);
}

// Закриття модалки
closeBtn.addEventListener("click", onCloseModal);
overlay.addEventListener("click", onCloseModal);

function onCloseModal() {
  lightbox.classList.remove("is-open");
  lightboxImg.src = "";
  lightboxImg.alt = "";

  window.removeEventListener("keydown", onKeyPress);
}

// Клавіші ESC, ←, →
function onKeyPress(e) {
  if (e.code === "Escape") {
    onCloseModal();
  }

  if (e.code === "ArrowRight") {
    showNext();
  }

  if (e.code === "ArrowLeft") {
    showPrev();
  }
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  updateImage();
}

function showPrev() {
  currentIndex =
    currentIndex - 1 < 0 ? galleryItems.length - 1 : currentIndex - 1;
  updateImage();
}

function updateImage() {
  lightboxImg.src = galleryItems[currentIndex].original;
  lightboxImg.alt = galleryItems[currentIndex].description;
}
