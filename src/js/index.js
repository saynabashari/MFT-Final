import axios from "axios";

const isLocalDev =
  import.meta.env.DEV &&
  ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

const collectionsContainer = document.querySelector("#collections");
const creatorsContainer = document.querySelector("#creators");
const categoriesContainer = document.querySelector("#categories");
const nftsContainer = document.querySelector("#nfts");

const getCreatorById = function (creators, id) {
  return creators.find((creator) => creator.id === id);
};

const escapeHtml = function (value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
};

const renderCollection = function (collection, creator) {
  const name = escapeHtml(collection.name);
  const [cover, firstPreview, secondPreview] =
    collection.images.map(escapeHtml);

  const html = `
    <article class="max-md:not-first:hidden max-lg:nth-[n+3]:hidden">
      <img class="aspect-square w-full rounded-[20px] object-cover" src="${cover}" alt="${name}" />
      <div class="my-3.75 grid grid-cols-3 gap-3.75">
        <img class="aspect-square w-full rounded-[20px] object-cover" src="${firstPreview}" alt="" />
        <img class="aspect-square w-full rounded-[20px] object-cover" src="${secondPreview}" alt="" />
        <span class="space-mono grid aspect-square place-items-center rounded-[20px] bg-[#a259ff] font-bold md:text-[22px]/[35px]">${escapeHtml(collection.total_items)}+</span>
      </div>
      <h3 class="text-[22px]/[31px] font-semibold">${name}</h3>
      <p class="mt-2.5 flex items-center gap-3">
        <img class="size-6 rounded-full" src="${escapeHtml(creator.image)}" alt="" />
        ${escapeHtml(creator.name)}
      </p>
    </article>
  `;

  collectionsContainer.insertAdjacentHTML("beforeend", html);
};

const renderCreator = function (creator, rank) {
  const totalSales = creator.total_sales.toFixed(2);

  const html = `
    <article class="relative flex items-center gap-5 rounded-[20px] bg-[#3b3b3b] p-5 max-md:nth-[n+6]:hidden max-lg:nth-[n+7]:hidden lg:flex-col lg:text-center">
      <span class="space-mono absolute top-3.25 left-3 grid size-7.5 place-items-center rounded-full bg-[#2b2b2b] text-[#858584] lg:top-4.5 lg:left-5">${rank}</span>
      <img class="size-15 rounded-full lg:size-30" src="${escapeHtml(creator.image)}" alt="" />
      <div class="w-full min-w-0">
        <h3 class="text-[22px]/[31px] font-semibold">${escapeHtml(creator.name)}</h3>
        <p class="mt-1.25 flex flex-wrap justify-between gap-x-1.25 text-[#858584] lg:justify-center lg:gap-x-2.5 lg:max-[1080px]:text-sm">
          Total Sales:
          <span class="space-mono text-white">${totalSales} ${escapeHtml(creator.currency)}</span>
        </p>
      </div>
    </article>
  `;

  creatorsContainer.insertAdjacentHTML("beforeend", html);
};

const renderCategory = function (category) {
  const html = `
    <article class="overflow-hidden rounded-[20px] bg-[#3b3b3b]">
      <div class="relative h-35.5 lg:aspect-square lg:h-auto">
        <img class="absolute size-full object-cover" src="${escapeHtml(category.image)}" alt="" />
        <div class="grid size-full place-items-center bg-white/10 backdrop-blur-[7.5px]">
          <img class="size-20 lg:size-25" src="${escapeHtml(category.icon)}" alt="" />
        </div>
      </div>
      <h3 class="px-5 pt-5 pb-6.25 font-semibold max-[375px]:px-2.5 lg:px-7.5 lg:text-[22px]/[31px]">${escapeHtml(category.name)}</h3>
    </article>
  `;

  categoriesContainer.insertAdjacentHTML("beforeend", html);
};

const renderNFT = function (nft, creator) {
  const name = escapeHtml(nft.name);
  const price = `${nft.price.amount} ${nft.price.currency}`;
  const highestBid = `${nft.highest_bid.amount} ${nft.highest_bid.currency}`;

  const html = `
    <article class="overflow-hidden rounded-[20px] bg-[#3b3b3b] md:max-lg:nth-[n+3]:hidden">
      <img class="aspect-315/262 w-full object-cover md:aspect-330/295" src="${escapeHtml(nft.image)}" alt="${name}" />
      <div class="px-5 pt-5 pb-6.25 md:px-7.5 md:pb-6.5">
        <h3 class="text-[22px]/[31px] font-semibold">${name}</h3>
        <p class="space-mono mt-1.25 flex items-center gap-3">
          <img class="size-6 rounded-full" src="${escapeHtml(creator.image)}" alt="" />
          ${escapeHtml(creator.name)}
        </p>
        <dl class="space-mono mt-6.25 flex justify-between text-[12px]/[13px]">
          <div>
            <dt class="text-[#858584]">Price</dt>
            <dd class="mt-2 md:text-base/[22px]">${escapeHtml(price)}</dd>
          </div>
          <div class="text-right">
            <dt class="text-[#858584]">Highest Bid</dt>
            <dd class="mt-2 md:text-base/[22px]">${escapeHtml(highestBid)}</dd>
          </div>
        </dl>
      </div>
    </article>
  `;

  nftsContainer.insertAdjacentHTML("beforeend", html);
};

const renderAllCollections = function (collections, creators) {
  collections.forEach((collection) => {
    const creator = getCreatorById(creators, collection.creator_id);
    renderCollection(collection, creator);
  });
};

const renderAllCreators = function (creators) {
  creators.forEach((creator, index) => renderCreator(creator, index + 1));
};

const renderAllCategories = function (categories) {
  categories.forEach(renderCategory);
};

const renderAllNFTs = function (nfts, creators) {
  nfts.forEach((nft) => {
    const creator = getCreatorById(creators, nft.creator_id);
    renderNFT(nft, creator);
  });
};

async function fetchData() {
  try {
    const response = await axios.get("/assets/data/data.json");
    const { collections, creators, categories, nfts } = response.data;
    renderAllCollections(collections, creators);
    renderAllCreators(creators);
    renderAllCategories(categories);
    renderAllNFTs(nfts, creators);
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (error) {
    document.querySelector("#data-error").textContent =
      "Could not load the marketplace. Please refresh the page.";
    console.error("Failed to fetch data:", error.message);
  }
}

const twoDigits = (number) => String(number).padStart(2, "0");

function startCountdown() {
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");
  const duration = 59 * 3600 + 59 * 60 + 59;
  const endTime = Date.now() + duration * 1000;

  function updateCountdown() {
    const secondsLeft = Math.ceil((endTime - Date.now()) / 1000);
    const remaining = Math.max(0, secondsLeft);

    hours.textContent = twoDigits(Math.floor(remaining / 3600));
    minutes.textContent = twoDigits(Math.floor(remaining / 60) % 60);
    seconds.textContent = twoDigits(remaining % 60);

    if (remaining === 0) clearInterval(timer);
  }

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown();
}

const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

function setMenuOpen(open) {
  menu.classList.toggle("hidden", !open);
  menu.classList.toggle("flex", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menu.classList.contains("hidden"));
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.querySelectorAll("[data-href]").forEach((button) => {
  button.addEventListener("click", () => {
    window.location.href = button.dataset.href;
  });
});

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {
  backToTop.classList.toggle("hidden", window.scrollY < 400);
}

updateBackToTop();
window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".newsletter").forEach((form) => {
  const input = form.querySelector("input");

  function updatePlaceholder() {
    const isHorizontal = getComputedStyle(form).flexDirection === "row";
    input.placeholder = isHorizontal
      ? "Enter your email here"
      : "Enter Your Email Address";
  }

  updatePlaceholder();
  window.addEventListener("resize", updatePlaceholder);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isLocalDev) console.log("Newsletter:", input.value);
    form.reset();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector("#collections")) {
    fetchData();
    startCountdown();
  }
});
