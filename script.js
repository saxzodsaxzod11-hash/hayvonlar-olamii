/* =========================================================
   PET PARADISE — FULL-STACK READY FRONTEND ENGINE
   - Firebase integratsiyasi uchun tayyor struktura (config pastda)
   - LocalStorage: theme, cart, wishlist, orders, users, customProducts, discountRate
   ========================================================= */

const FIREBASE_CONFIG_READY = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "pet-paradise.firebaseapp.com",
  projectId: "pet-paradise",
  storageBucket: "pet-paradise.appspot.com"
};

const STORAGE_KEYS = {
  theme: "pp_theme",
  cart: "pp_cart",
  wishlist: "pp_wishlist",
  orders: "pp_orders",
  users: "pp_users",
  currentUser: "pp_current_user",
  customProducts: "pp_custom_products",
  discountRate: "pp_discount_rate"
};

// State
let discountRate = Number(localStorage.getItem(STORAGE_KEYS.discountRate)) || 30;
let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || "[]");
let wishlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.wishlist) || "[]");
let orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || "[]");
let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]");
let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.currentUser) || "null");

let activePetCategory = "Barchasi";
let showAllPets = false;
let activeProductCategory = "Barchasi";
let visibleProductsCount = 16;
let snowEnabled = true;

// Fallback SVG images (never broken)
const FALLBACK_IMAGES = {
  dog: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
  cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80",
  bird: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80",
  fish: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=700&q=80",
  rabbit: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80",
  hamster: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=700&q=80",
  guineaPig: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/22-6-20_Guinea_pig_in_garden_Laura_Pernigoni.jpg/960px-22-6-20_Guinea_pig_in_garden_Laura_Pernigoni.jpg",
  turtle: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=700&q=80",
  product: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80"
};

const PHOTO_POOLS = {
  dog: [
    "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=700&q=80"
  ],
  cat: [
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80"
  ],
  bird: [
    "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1506220926022-cc5c12acdb35?auto=format&fit=crop&w=700&q=80"
  ],
  fish: [
    "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=700&q=80"
  ],
  rabbit: [
    "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1535241749838-299277b6305f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1518796745738-41048802f99a?auto=format&fit=crop&w=700&q=80"
  ],
  hamster: [
    "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=700&q=80"
  ],
  guineaPig: [
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/22-6-20_Guinea_pig_in_garden_Laura_Pernigoni.jpg/960px-22-6-20_Guinea_pig_in_garden_Laura_Pernigoni.jpg"
  ],
  turtle: [
    "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1508455858334-95337ba25607?auto=format&fit=crop&w=700&q=80"
  ],
  product: [
    "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=700&q=80"
  ]
};

function pickImg(poolKey, idx) {
  const arr = PHOTO_POOLS[poolKey] || PHOTO_POOLS.product;
  return arr[idx % arr.length];
}

const PET_WIKIPEDIA_TITLES = {
  "Golden Retriever": "Golden Retriever",
  "Labrador Retriever": "Labrador Retriever",
  "Sibir Xaskisi": "Siberian Husky",
  "Nemis Ovcharkasi": "German Shepherd",
  "Pomeranian Shpits": "Pomeranian dog",
  "Fransuz Buldogi": "French Bulldog",
  Chihuahua: "Chihuahua (dog)",
  "Yorkshir Teryeri": "Yorkshire Terrier",
  Beagle: "Beagle",
  "Corgi Pembroke": "Pembroke Welsh Corgi",
  "Pudel Toy": "Poodle",
  Rottweiler: "Rottweiler",
  Doberman: "Dobermann",
  "Akita Inu": "Akita (dog)",
  "Alabay (O‘rta Osiyo)": "Central Asian Shepherd Dog",
  "Britan Qisqa Junli": "British Shorthair",
  "Shotland Fold": "Scottish Fold",
  "Shotland Straight": "Scottish Straight",
  "Meyn-Kun": "Maine Coon",
  "Bengal Mushugi": "Bengal cat",
  "Sfinks (Kanada)": "Sphynx cat",
  "Fors Mushugi": "Persian cat",
  "Siam Mushugi": "Siamese cat",
  Ragdoll: "Ragdoll",
  "Abissin Mushugi": "Abyssinian cat",
  Manchkin: "Munchkin cat",
  "Burma Mushugi": "Burmese cat",
  "Norvegiya O‘rmon": "Norwegian Forest cat",
  "Moviy Rus": "Russian Blue",
  "Angora Mushugi": "Turkish Angora",
  "To‘lqinli To‘tiqush": "Budgerigar",
  "Korella (Nimfa)": "Cockatiel",
  "Agapornis (Sevishganlar)": "Lovebird",
  "Jako (Kulrang)": "Grey parrot",
  "Ara (Moviy-sariq)": "Blue-and-yellow macaw",
  Kakadu: "Cockatoo",
  "Aleksandr To‘tiqushi": "Alexandrine parakeet",
  Rozella: "Rosella (bird)",
  Lori: "Lory",
  Kakariki: "Kakariki",
  "Sariq Kanareyka": "Domestic canary",
  "Qizil Faktor": "Red factor canary",
  Gloster: "Gloster canary",
  "Oq Nemis": "German Roller",
  "Sayroqi Timbrado": "Spanish Timbrado",
  Guppi: "Guppy",
  "Neon Tetra": "Neon tetra",
  "Oltin Baliq": "Goldfish",
  "Betta (Xo‘rozbaliq)": "Siamese fighting fish",
  Skalyariya: "Freshwater angelfish",
  Diskus: "Discus (fish)",
  Mollineziya: "Molly (fish)",
  "Pechenye (Plati)": "Platy (fish)",
  Barbus: "Barb (fish)",
  Gurami: "Gourami",
  Astronotus: "Oscar (fish)",
  "Koi Karpi": "Koi",
  "Som Koridoras": "Corydoras",
  Tsixlida: "Cichlid",
  "Danio Rerio": "Zebrafish",
  "Gollandiyalik Lop": "Holland Lop",
  "Sheryol Quyon": "Lionhead rabbit",
  "Angora Quyoni": "Angora rabbit",
  "Flemish Giant": "Flemish Giant rabbit",
  Rekslar: "Rex rabbit",
  "Karlik Hotot": "Dwarf Hotot",
  "Yapon Quyoni": "Japanese White rabbit",
  "Kaliforniya Quyoni": "Californian rabbit",
  "Suriya Hamsteri": "Golden hamster",
  Jungarik: "Djungarian hamster",
  Roborovski: "Roborovski hamster",
  Kempbell: "Campbell's dwarf hamster",
  "Xitoy Hamsteri": "Chinese hamster",
  "Teddy Bear": "Syrian hamster",
  "Oq Jungarik": "Djungarian hamster",
  "Oltin Suriya": "Golden hamster",
  Amerika: "American guinea pig",
  "Abissin": "Abyssinian guinea pig",
  "Peru (Uzun junli)": "Peruvian guinea pig",
  Tekstil: "Texel guinea pig",
  "Skinni (Junsiz)": "Skinny pig",
  "Qizilquloq Suv": "Red-eared slider",
  "O‘rta Osiyo Quruqlik": "Russian tortoise",
  "Yunon Toshbaqasi": "Greek tortoise",
  Trioniks: "Softshell turtle",
  "Misk Toshbaqasi": "Musk turtle",
  "Amadina (Zebra)": "Zebra finch",
  "Guld Amadina": "Gouldian finch",
  "Yapon Amadinasi": "Society finch",
  Chij: "Eurasian siskin",
  Shchigol: "European goldfinch"
};

const COMMONS_IMAGE_CATEGORIES = {
  dog: "Dogs",
  cat: "Cats",
  bird: "Pet birds",
  fish: "Aquarium fish",
  rabbit: "Rabbits",
  hamster: "Hamsters",
  guineaPig: "Guinea pigs",
  turtle: "Turtles"
};

const PRODUCT_IMAGE_TOPICS = [
  [/royal canin|whiskas|purina|felix|quruq yem|nam yem|konserv|yem|flakes|oziqa|pichan/i, (category) => category.includes("Mushuk") ? "Cat food" : category.includes("Itlar") ? "Dog food" : "Animal food", (category) => category.includes("Mushuk") ? "Cat food" : category.includes("Itlar") ? "Dog food" : "Animal food"],
  [/avtomatik tasma|yoritgichli tasma/i, () => "Dog leash", "Dog collars"],
  [/shampun|furminator|furminator taroq|jun tarash|cho‘tk|brush|valik/i, () => "Pet grooming", "Pet grooming"],
  [/bo‘yinbog‘|tasma|leash|yoqilg‘ichli tasma/i, () => "Dog collar", "Dog collars"],
  [/oyoq kiyim|kombinezon|kurtka|sviteri|raincoat|clothing/i, () => "Dog clothing", "Dog clothing"],
  [/qafas|konteyner|tashish|sumka|ryukzak|carrier/i, (category) => category.includes("Qush") ? "Birdcage" : "Pet carrier", (category) => category.includes("Qush") ? "Pet birds" : "Pet carriers"],
  [/akvarium|filtr|nasos|kompressor|marjon|aqua|xlor|suv tozalagich|isitgich|termometr|sifon|sachok|lamp|koryaga/i, () => "Aquarium", "Aquariums"],
  [/qum|lotok|hojatxona/i, () => "Cat litter", "Cat litter"],
  [/tirnoq charxlagich|uycha|yotoq|bed|uyacha/i, (category) => category.includes("Mushuk") ? "Cat furniture" : "Doghouse", "Pet houses"],
  [/o‘yinchoq|qo‘ng‘iroq|g‘ildirak|tunnel|tayoqcha|qo‘ndoq/i, (category) => category.includes("Mushuk") ? "Cat toy" : "Pet toy", "Pet toys"],
  [/idish|kosasi|suv idishi|favvora|suv beruvchi|oziqa idishi/i, () => "Pet bowl", "Animal food"],
  [/vitamin|mineral|kaltsiy|aptechka|dori|loson|dezinfeksiya/i, () => "Pet health", "Pet grooming"],
  [/tish|tish cho‘tk/i, () => "Pet dental care", "Pet grooming"],
  [/to‘shama|granula/i, () => "Animal bedding", "Hamsters"],
  [/GPS|treker/i, () => "GPS tracking", "Dog collars"],
  [/elektron termometr|termometr/i, () => "Thermometer", "Pet grooming"],
  [/tirnoq qaychi|tirnoq kesgich/i, () => "Nail clipper", "Pet grooming"],
  [/automatic|avtomatik|smart|yem beruvchi/i, () => "Automatic pet feeder", "Animal food"],
  [/suv favvorasi filtri|filtr/i, () => "Water filter", "Aquariums"],
  [/hid ketkazuvchi|sprey/i, () => "Pet odor control", "Pet grooming"],
  [/quloq tozalovchi/i, () => "Ear cleaning", "Pet grooming"],
  [/sayohat suv idishi/i, () => "Water bottle", "Pet carriers"],
  [/tish cho‘tkasi/i, () => "Toothbrush", "Pet grooming"],
  [/sayohat qutisi/i, () => "Pet carrier", "Pet carriers"],
  [/aptechkasi/i, () => "First aid kit", "Pet grooming"]
];

function getProductImageData(name, category) {
  const match = PRODUCT_IMAGE_TOPICS.find(([pattern]) => pattern.test(name));
  if (!match) {
    const topic = category.includes("Mushuk") ? "Cat" : category.includes("Qush") ? "Birdcage" :
      category.includes("Baliq") ? "Aquarium" : category.includes("Quyon") ? "Rabbit" :
      category.includes("Itlar") ? "Dog" : "";
    return { wikiTitle: topic, commonsCategory: "" };
  }
  return {
    wikiTitle: match[1](category),
    commonsCategory: typeof match[2] === "function" ? match[2](category) : match[2]
  };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

const catalogPhotosInUse = new Set();
const catalogPhotosReserved = new Set();
const commonsPhotoPools = new Map();
const catalogImageRequests = new Map();
let activeImageRequests = 0;
const imageRequestQueue = [];
const MAX_IMAGE_REQUESTS = 4;

function getCommonsFileUrl(title) {
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}

function plainTextFromHTML(value) {
  const documentText = new DOMParser().parseFromString(value || "", "text/html").body.textContent || "";
  return documentText.replace(/\s+/g, " ").trim();
}

function getPhotoMetadata(imageInfo, fileTitle) {
  if (!imageInfo.thumburl) return null;
  const metadata = imageInfo.extmetadata || {};
  const artist = plainTextFromHTML(metadata.Artist?.value) || "Muallif ko‘rsatilmagan";
  const license = plainTextFromHTML(metadata.LicenseShortName?.value) || "Litsenziya ko‘rsatilmagan";
  if (license === "Litsenziya ko‘rsatilmagan") return null;
  return {
    url: imageInfo.thumburl,
    fileUrl: getCommonsFileUrl(fileTitle),
    artist,
    license
  };
}

async function fetchCommonsPhotoPool(category) {
  if (commonsPhotoPools.has(category)) return commonsPhotoPools.get(category);

  const poolPromise = (async () => {
    const params = new URLSearchParams({
      action: "query",
      generator: "categorymembers",
      gcmtitle: `Category:${category}`,
      gcmnamespace: "6",
      gcmtype: "file",
      gcmlimit: "50",
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "700",
      format: "json",
      origin: "*"
    });
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error(`Commons photo list failed (${response.status})`);
    const data = await response.json();
    return Object.values(data.query?.pages || {})
      .map((page) => getPhotoMetadata(page.imageinfo?.[0] || {}, page.title))
      .filter(Boolean);
  })();

  commonsPhotoPools.set(category, poolPromise);
  try {
    return await poolPromise;
  } catch (error) {
    commonsPhotoPools.delete(category);
    throw error;
  }
}

async function fetchWikipediaPhoto(item) {
  const title = item.wikiTitle;
  if (!title) return null;
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`
  );
  if (!response.ok) return null;
  const summary = await response.json();
  const thumbnailUrl = summary.thumbnail?.source;
  if (!thumbnailUrl) return null;

  const thumbnailPath = new URL(thumbnailUrl).pathname.split("/").pop();
  const fileName = decodeURIComponent(thumbnailPath).replace(/^\d+px-/, "");
  const fileTitle = `File:${fileName.replace(/_/g, " ")}`;
  const params = new URLSearchParams({
    action: "query",
    titles: fileTitle,
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "700",
    format: "json",
    origin: "*"
  });
  const metadataResponse = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  if (!metadataResponse.ok) return null;
  const metadata = await metadataResponse.json();
  const imageInfo = Object.values(metadata.query?.pages || {})[0]?.imageinfo?.[0];
  return imageInfo ? getPhotoMetadata(imageInfo, fileTitle) : null;
}

async function findUniqueCatalogPhoto(item) {
  const articlePhoto = await fetchWikipediaPhoto(item);
  if (articlePhoto && !catalogPhotosInUse.has(articlePhoto.fileUrl) && !catalogPhotosReserved.has(articlePhoto.fileUrl)) {
    catalogPhotosReserved.add(articlePhoto.fileUrl);
    return articlePhoto;
  }

  const categories = [item.commonsCategory || (item.type === "pet" ? COMMONS_IMAGE_CATEGORIES[item.fallback] : "")];
  for (const category of [...new Set(categories.filter(Boolean))]) {
    const categoryPhotos = await fetchCommonsPhotoPool(category);
    const unusedPhoto = categoryPhotos.find((photo) => !catalogPhotosInUse.has(photo.fileUrl) && !catalogPhotosReserved.has(photo.fileUrl));
    if (unusedPhoto) {
      catalogPhotosReserved.add(unusedPhoto.fileUrl);
      return unusedPhoto;
    }
  }

  return null;
}

function updateImageCredit(image, item) {
  const wrapper = image.closest(".card-img-wrap");
  if (!wrapper) return;
  let note = wrapper.querySelector(".image-source-note");
  if (!note) {
    note = document.createElement("span");
    note.className = "image-source-note";
    wrapper.appendChild(note);
  }
  renderImageSource(note, item);
}

function renderImageSource(container, item) {
  container.replaceChildren();
  if (item.imageSource) {
    const link = document.createElement("a");
    link.href = item.imageSource.fileUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `Rasm: ${item.imageSource.artist} · ${item.imageSource.license}`;
    link.addEventListener("click", (event) => event.stopPropagation());
    container.appendChild(link);
    container.classList.remove("image-source-error");
  } else if (item.imageLookupFailed) {
    container.textContent = "Mos rasm topilmadi";
    container.classList.add("image-source-error");
  } else {
    container.textContent = "Mos rasm qidirilmoqda…";
    container.classList.remove("image-source-error");
  }
}

function refreshCatalogItemImages(item) {
  document.querySelectorAll("img[data-image-item]").forEach((image) => {
    if (image.dataset.imageItem !== item.id) return;
    image.src = item.image;
    image.alt = item.name;
    image.classList.toggle("catalog-image-pending", !item.imageSource);
    updateImageCredit(image, item);
  });
  const detailCredit = document.getElementById("detailPhotoCredit");
  const detailPhoto = detailCredit?.closest("[data-detail-item]");
  if (detailPhoto?.dataset.detailItem === item.id) {
    const detailImage = detailCredit.parentElement.querySelector("img");
    if (detailImage) {
      detailImage.src = item.image;
      detailImage.classList.toggle("detail-image-pending", !item.imageSource);
    }
    renderImageSource(detailCredit, item);
  }
}

function handleCatalogImageError(image, fallback) {
  const item = findItemById(image.dataset.imageItem);
  image.onerror = null;
  image.src = fallback;
  if (item) {
    item.image = fallback;
    item.imageSource = null;
    item.imageLookupFailed = true;
    refreshCatalogItemImages(item);
  }
}

async function loadCatalogImage(image) {
  const item = findItemById(image.dataset.imageItem);
  if (!item || item.imageSource || item.imageLookupFailed || catalogImageRequests.has(item.id)) return;

  const request = findUniqueCatalogPhoto(item);
  catalogImageRequests.set(item.id, request);
  try {
    const photo = await request;
    if (!photo) {
      item.imageLookupFailed = true;
      updateImageCredit(image, item);
      return;
    }
    catalogPhotosReserved.delete(photo.fileUrl);
    catalogPhotosInUse.add(photo.fileUrl);
    item.image = photo.url;
    item.imageSource = photo;
    refreshCatalogItemImages(item);
  } catch (error) {
    console.error(`Rasm yuklanmadi (${item.name}):`, error);
    item.imageLookupFailed = true;
    refreshCatalogItemImages(item);
  } finally {
    catalogImageRequests.delete(item.id);
  }
}

function queueCatalogImage(image) {
  imageRequestQueue.push(image);
  processCatalogImageQueue();
}

function processCatalogImageQueue() {
  while (activeImageRequests < MAX_IMAGE_REQUESTS && imageRequestQueue.length) {
    const image = imageRequestQueue.shift();
    if (!image?.isConnected) continue;
    activeImageRequests += 1;
    loadCatalogImage(image).finally(() => {
      activeImageRequests -= 1;
      processCatalogImageQueue();
    });
  }
}

let catalogImageObserver;
function observeCatalogImages(container) {
  if (!("IntersectionObserver" in window)) {
    container.querySelectorAll("img[data-image-item]").forEach(queueCatalogImage);
    return;
  }
  if (!catalogImageObserver) {
    catalogImageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        catalogImageObserver.unobserve(entry.target);
        queueCatalogImage(entry.target);
      });
    }, { rootMargin: "200px" });
  }
  container.querySelectorAll("img[data-image-item]").forEach((image) => {
    if (!image.dataset.imageObserved) {
      image.dataset.imageObserved = "true";
      catalogImageObserver.observe(image);
    }
  });
}

// Price helpers (formula: newPrice = oldPrice * (1 - discountRate/100))
function calcDiscountPrice(oldPrice) {
  return Math.round(oldPrice * (1 - discountRate / 100));
}

function formatSum(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

/* =========================================================
   1. PETS DATA (91 items across 10 exact categories)
   ========================================================= */
function buildPets() {
  const specs = [
    {
      cat: "Itlar",
      pool: "dog",
      basePrice: 2800000,
      items: [
        "Golden Retriever", "Labrador Retriever", "Sibir Xaskisi", "Nemis Ovcharkasi",
        "Pomeranian Shpits", "Fransuz Buldogi", "Chihuahua", "Yorkshir Teryeri",
        "Beagle", "Corgi Pembroke", "Pudel Toy", "Rottweiler",
        "Doberman", "Akita Inu", "Alabay (O‘rta Osiyo)"
      ]
    },
    {
      cat: "Mushuklar",
      pool: "cat",
      basePrice: 1900000,
      items: [
        "Britan Qisqa Junli", "Shotland Fold", "Shotland Straight", "Meyn-Kun",
        "Bengal Mushugi", "Sfinks (Kanada)", "Fors Mushugi", "Siam Mushugi",
        "Ragdoll", "Abissin Mushugi", "Manchkin", "Burma Mushugi",
        "Norvegiya O‘rmon", "Moviy Rus", "Angora Mushugi"
      ]
    },
    {
      cat: "To‘tiqushlar",
      pool: "bird",
      basePrice: 220000,
      items: [
        "To‘lqinli To‘tiqush", "Korella (Nimfa)", "Agapornis (Sevishganlar)", "Jako (Kulrang)",
        "Ara (Moviy-sariq)", "Kakadu", "Aleksandr To‘tiqushi", "Rozella",
        "Lori", "Kakariki"
      ]
    },
    {
      cat: "Kanareykalar",
      pool: "bird",
      basePrice: 350000,
      items: ["Sariq Kanareyka", "Qizil Faktor", "Gloster", "Oq Nemis", "Sayroqi Timbrado"]
    },
    {
      cat: "Akvarium baliqlari",
      pool: "fish",
      basePrice: 25000,
      items: [
        "Guppi", "Neon Tetra", "Oltin Baliq", "Betta (Xo‘rozbaliq)", "Skalyariya",
        "Diskus", "Mollineziya", "Pechenye (Plati)", "Barbus", "Gurami",
        "Astronotus", "Koi Karpi", "Som Koridoras", "Tsixlida", "Danio Rerio"
      ]
    },
    {
      cat: "Quyonlar",
      pool: "rabbit",
      basePrice: 260000,
      items: [
        "Gollandiyalik Lop", "Sheryol Quyon", "Angora Quyoni", "Flemish Giant",
        "Rekslar", "Karlik Hotot", "Yapon Quyoni", "Kaliforniya Quyoni"
      ]
    },
    {
      cat: "Hamsterlar",
      pool: "hamster",
      basePrice: 65000,
      items: [
        "Suriya Hamsteri", "Jungarik", "Roborovski", "Kempbell",
        "Xitoy Hamsteri", "Teddy Bear", "Oq Jungarik", "Oltin Suriya"
      ]
    },
    {
      cat: "Dengiz cho‘chqalari",
      pool: "guineaPig",
      basePrice: 180000,
      items: ["Amerika", "Abissin", "Peru (Uzun junli)", "Tekstil", "Skinni (Junsiz)"]
    },
    {
      cat: "Toshbaqalar",
      pool: "turtle",
      basePrice: 190000,
      items: ["Qizilquloq Suv", "O‘rta Osiyo Quruqlik", "Yunon Toshbaqasi", "Trioniks", "Misk Toshbaqasi"]
    },
    {
      cat: "Dekorativ qushlar",
      pool: "bird",
      basePrice: 240000,
      items: ["Amadina (Zebra)", "Guld Amadina", "Yapon Amadinasi", "Chij", "Shchigol"]
    }
  ];

  const list = [];
  let idCounter = 1;
  const photoIndexes = {};
  specs.forEach((group) => {
    group.items.forEach((name, idx) => {
      const oldPrice = group.basePrice + idx * Math.round(group.basePrice * 0.08);
      const photoIndex = photoIndexes[group.pool] || 0;
      photoIndexes[group.pool] = photoIndex + 1;
      list.push({
        id: `pet-${idCounter++}`,
        type: "pet",
        category: group.cat,
        name: name,
        breed: name,
        age: `${2 + (idx % 6)} oy`,
        gender: idx % 2 === 0 ? "Erkak" : "Urg‘ochi",
        oldPrice,
        status: idx % 7 === 6 ? "Sotilgan" : "Mavjud",
        rating: (4.6 + (idx % 5) * 0.1).toFixed(1),
        reviews: 12 + idx * 3,
        image: pickImg(group.pool, photoIndex),
        fallback: group.pool,
        wikiTitle: PET_WIKIPEDIA_TITLES[name],
        commonsCategory: COMMONS_IMAGE_CATEGORIES[group.pool],
        popularScore: 95 - idx,
        desc: `${name} — ${group.cat.toLowerCase()} turkumidagi hayvon. Zot xususiyatlari, parvarishi va real mavjudligini xarid oldidan veterinar yoki mas’ul sotuvchidan aniqlang.`
      });
    });
  });
  return list;
}

/* =========================================================
   2. PRODUCTS DATA (100+ items across 6 main categories)
   ========================================================= */
function buildProducts() {
  const specs = [
    {
      cat: "Itlar uchun",
      brands: ["Royal Canin", "Pedigree", "Purina Pro Plan", "Brit Care", "Trixie"],
      items: [
        "Quruq yem Adult Maxi 15kg", "Quruq yem Puppy Mini 4kg", "Nam yem mol go‘shtli 12x100g",
        "Nam yem tovuqli konservalar", "Multivitamin 60 tabletka", "Gipoallergen shampun 500ml",
        "Qishki issiq kombinezon", "Yomg‘irpo‘sh kurtka", "Suv o‘tkazmaydigan oyoq kiyim",
        "Teri bo‘yinbog‘ Premium", "Avtomatik tasma 5m", "Chaynash rezina o‘yinchoq",
        "Yumshoq orthopedic yotoq", "Yog‘och uycha XL", "Zanglamas po‘lat idishlar",
        "Sayohat tashish sumkasi", "Tish tozalash tayoqchalari", "Jun tarash cho‘tkasi"
      ],
      basePrice: 85000
    },
    {
      cat: "Mushuklar uchun",
      brands: ["Royal Canin", "Whiskas", "Purina", "Felix", "Savic"],
      items: [
        "Royal Canin Fit 32 (4kg)", "Royal Canin Kitten (2kg)", "Whiskas Sterilized 1.9kg",
        "Whiskas Nam yem to‘plami", "Purina One Indoor 1.5kg", "Bentotit mushuk qumi 10L",
        "Silikagel mushuk qumi 5L", "Tirnoq charxlagich ustun", "2 qavatli mushuk uychasi",
        "Lazerli interaktiv o‘yinchoq", "Patli o‘yinchoq tayoqcha", "Metall furminator taroq",
        "Mushuk sviteri yumshoq", "Keramika ovqat idishi", "Yopiq hojatxona lotogi",
        "Mushuk shampuni 250ml", "Vitaminli pasta Malt-Soft", "Tashish konteyneri"
      ],
      basePrice: 68000
    },
    {
      cat: "Qushlar uchun",
      brands: ["Versele-Laga", "Vitakraft", "Ferplast", "Padovan", "Trixie"],
      items: [
        "To‘tiqushlar aralash yemi 1kg", "Kanareyka sayroqi yemi 500g", "Premium katta qafas Oltin",
        "Kichik sayohat qafasi", "Avtomatik suv idishi", "Yog‘och arqonli o‘yinchoq",
        "Oynali qo‘ng‘iroqcha", "Kaltsiy va vitamin toshi", "Yog‘och uyacha (in)",
        "Qafas taglik qumi 2kg", "Mineral qo‘shimcha tomchi", "Qush cho‘milish vannasi",
        "Ozuqa idishi to‘plami", "Qafas qopqog‘i (tunlik)", "Vitaminli tayoqcha asal",
        "Shoxli qo‘ndoq"
      ],
      basePrice: 45000
    },
    {
      cat: "Baliq uchun",
      brands: ["Tetra", "JBL", "Sera", "Aquael", "Eheim"],
      items: [
        "Shisha akvarium 60L LED", "Akvarium 120L Premium", "Ichki filtr Aquael Fan",
        "Tashqi kanistr filtr", "Havo nasosi (kompressor)", "TetraMin flakes yem 250ml",
        "Oltin baliq yemi 100g", "Tabiiy koryaga dekor", "Sun'iy marjon to‘plami",
        "Suv tozalagich AquaSafe", "Xlor ketkazuvchi vosita", "RGB yorug‘lik lampasi",
        "Akvarium isitgichi 100W", "Termometr raqamli", "Sifon grunt tozalagich",
        "Baliq tutqich (sachok)"
      ],
      basePrice: 55000
    },
    {
      cat: "Quyon va Hamsterlar",
      brands: ["Little One", "Versele-Laga", "Ferplast", "Triol", "Padovan"],
      items: [
        "Quyon uchun pichan va yem", "Hamster maxsus aralash yemi", "2 qavatli hamster qafasi",
        "Katta quyon qafasi 100cm", "Tabiiy yog‘och talash 60L", "Preslangan granula to‘shama",
        "Yog‘och kichik uyacha", "Shovqinsiz yugurish g‘ildiragi", "Tish charxlash yog‘ochi",
        "Tunnel labirint o‘yinchoq", "Sharli suv idishi 250ml", "Keramika yem kosasi",
        "Quyon tarash cho‘tkasi", "Tirnoq kesgich kichik", "Vitaminli mineral tosh",
        "Sayohat qutisi"
      ],
      basePrice: 42000
    },
    {
      cat: "Umumiy",
      brands: ["Xiaomi Smart", "PetKit", "Ferplast", "Trixie", "Biogance"],
      items: [
        "Veterinariya aptechkasi", "Elektron termometr", "Tirnoq qaychi Professional",
        "Ryukzak-tashish sumkasi", "Avtomatik yem beruvchi 4L", "Smart Wi-Fi yem beruvchi",
        "Smart suv favvorasi 2.5L", "Suv favvorasi filtrlari (4 dona)", "Hid ketkazuvchi sprey 500ml",
        "Jun tozalovchi valik", "Dezinfeksiya suyuqligi", "Tish cho‘tkasi to‘plami",
        "Quloq tozalovchi loson", "Sayohat suv idishi", "GPS-treker bo‘yinbog‘",
        "Yoritgichli tasma"
      ],
      basePrice: 95000
    }
  ];

  const list = [];
  let idCounter = 1;
  specs.forEach((group) => {
    group.items.forEach((name, idx) => {
      const oldPrice = group.basePrice + idx * 14000;
      const matchingBrand = group.brands.find((brand) =>
        name.toLowerCase().includes(brand.toLowerCase())
      );
      const productImageData = getProductImageData(name, group.cat);
      const productIndex = idCounter++;

      list.push({
        id: `prod-${productIndex}`,
        type: "product",
        category: group.cat,
        brand: matchingBrand || (name === "Suv tozalagich AquaSafe" ? "Tetra" : "Brend ko‘rsatilmagan"),
        name,
        oldPrice,
        stock: 5 + (idx % 24),
        rating: (4.4 + (idx % 7) * 0.1).toFixed(1),
        reviews: 8 + idx * 5,
        isNew: idx % 4 === 0,
        image: pickImg("product", productIndex),
        fallback: "product",
        ...productImageData,
        popularScore: 100 - idx,
        desc: `${name} — ${group.cat.toLowerCase()} toifasidagi namuna mahsulot. Tarkibi, o‘lchami va qo‘llash yo‘riqnomasini xarid oldidan ishlab chiqaruvchi ma’lumotidan tekshiring.`
      });
    });
  });
  return list;
}

const petsData = buildPets();
let productsData = [
  ...JSON.parse(localStorage.getItem(STORAGE_KEYS.customProducts) || "[]"),
  ...buildProducts()
];

/* =========================================================
   3. INIT & THEME
   ========================================================= */
window.addEventListener("DOMContentLoaded", () => {
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || "light");
  renderPetTabs();
  renderPets();
  renderProductTabs();
  renderProducts();
  updateBadges();
  initSnowfall();
  initCountdown();
  initReveal();
  bindEvents();

  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hide");
  }, 450);
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

/* =========================================================
   4. SNOWFALL & COUNTDOWN
   ========================================================= */
function initSnowfall() {
  const container = document.getElementById("snow-container");
  if (!container) return;
  container.innerHTML = "";
  if (!snowEnabled) return;
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 10 + Math.random() * 14 + "px";
    flake.style.animationDuration = 6 + Math.random() * 10 + "s";
    flake.style.animationDelay = Math.random() * 5 + "s";
    container.appendChild(flake);
  }
}

function initCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  function tick() {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   5. RENDER PETS
   ========================================================= */
function renderPetTabs() {
  const cats = ["Barchasi", ...new Set(petsData.map((p) => p.category))];
  const wrap = document.getElementById("petCategoryTabs");
  wrap.innerHTML = cats
    .map(
      (c) =>
        `<button class="cat-tab ${c === activePetCategory ? "active" : ""}" data-pet-cat="${c}">${c}</button>`
    )
    .join("");
}

function renderPets() {
  const sortVal = document.getElementById("petSortSelect").value;
  let filtered = petsData.filter(
    (p) => activePetCategory === "Barchasi" || p.category === activePetCategory
  );
  if (sortVal === "price_asc") filtered.sort((a, b) => a.oldPrice - b.oldPrice);
  else if (sortVal === "price_desc") filtered.sort((a, b) => b.oldPrice - a.oldPrice);
  else if (sortVal === "available") filtered = filtered.filter((p) => p.status === "Mavjud");
  else filtered.sort((a, b) => b.popularScore - a.popularScore);

  const display = showAllPets ? filtered : filtered.slice(0, 12);
  const grid = document.getElementById("petsGrid");
  grid.innerHTML = display.map((item) => createCardHTML(item)).join("");
  observeCatalogImages(grid);
  grid.querySelectorAll("img[data-image-item]").forEach((image) => {
    const item = findItemById(image.dataset.imageItem);
    if (item) updateImageCredit(image, item);
  });

  const btn = document.getElementById("toggleAllPetsBtn");
  btn.textContent = showAllPets
    ? "Kamroq ko‘rsatish"
    : `Barcha hayvonlarni ko‘rsatish (${filtered.length} ta)`;
  btn.classList.toggle("hidden", filtered.length <= 12);
}

/* =========================================================
   6. RENDER PRODUCTS
   ========================================================= */
function renderProductTabs() {
  const cats = ["Barchasi", ...new Set(productsData.map((p) => p.category))];
  const wrap = document.getElementById("productCategoryTabs");
  wrap.innerHTML = cats
    .map(
      (c) =>
        `<button class="cat-tab ${c === activeProductCategory ? "active" : ""}" data-prod-cat="${c}">${c}</button>`
    )
    .join("");
}

function renderProducts() {
  const query = document.getElementById("productFilterInput").value.trim().toLowerCase();
  const sortVal = document.getElementById("productSortSelect").value;

  let filtered = productsData.filter((p) => {
    const matchCat = activeProductCategory === "Barchasi" || p.category === activeProductCategory;
    const matchQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (sortVal === "price_asc") filtered.sort((a, b) => a.oldPrice - b.oldPrice);
  else if (sortVal === "price_desc") filtered.sort((a, b) => b.oldPrice - a.oldPrice);
  else if (sortVal === "rating") filtered.sort((a, b) => Number(b.rating) - Number(a.rating));
  else if (sortVal === "new") filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  else filtered.sort((a, b) => b.popularScore - a.popularScore);

  const display = filtered.slice(0, visibleProductsCount);
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = display.map((item) => createCardHTML(item)).join("");
  observeCatalogImages(grid);
  grid.querySelectorAll("img[data-image-item]").forEach((image) => {
    const item = findItemById(image.dataset.imageItem);
    if (item) updateImageCredit(image, item);
  });

  const btn = document.getElementById("loadMoreProductsBtn");
  btn.classList.toggle("hidden", visibleProductsCount >= filtered.length);
  btn.textContent = `Yana mahsulotlarni yuklash (${filtered.length - display.length} ta qoldi)`;
}

function createCardHTML(item) {
  const newPrice = calcDiscountPrice(item.oldPrice);
  const wished = wishlist.includes(item.id);
  const fallback = FALLBACK_IMAGES[item.fallback] || FALLBACK_IMAGES.product;
  const isSold = item.type === "pet" && item.status === "Sotilgan";

  return `
    <article class="item-card">
      <div class="card-img-wrap" data-detail="${item.id}">
        <img class="${item.imageSource ? "" : "catalog-image-pending"}" src="${item.image}" alt="${escapeHTML(item.name)}" data-image-item="${item.id}" loading="lazy" onerror="handleCatalogImageError(this,'${fallback}')" />
        <span class="badge-discount">-${discountRate}%</span>
        <span class="badge-status ${isSold ? "status-sold" : "status-available"}">
          ${item.type === "pet" ? item.status : `Omborda: ${item.stock} dona`}
        </span>
        <button class="wish-btn ${wished ? "active" : ""}" data-wish="${item.id}" title="Sevimlilarga qo‘shish">
          <i class="${wished ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${item.category}</span>
          <span>${item.type === "pet" ? `${item.age} • ${item.gender}` : item.brand}</span>
        </div>
        <h3 class="card-title" data-detail="${item.id}">${item.name}</h3>
        <div class="rating-row">
          ${"★".repeat(Math.round(Number(item.rating)))}
          <span>${item.rating} (${item.reviews} sharh)</span>
        </div>
        <div class="price-row">
          <span class="price-old">${formatSum(item.oldPrice)}</span>
          <span class="price-new">${formatSum(newPrice)}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-sm" data-add-cart="${item.id}" ${isSold ? "disabled" : ""}>
            <i class="fa-solid fa-bag-shopping"></i> ${isSold ? "Sotilgan" : "Savatchaga"}
          </button>
          <button class="btn btn-outline btn-sm" data-detail="${item.id}" title="Batafsil">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

function findItemById(id) {
  return petsData.find((p) => p.id === id) || productsData.find((p) => p.id === id);
}

/* =========================================================
   7. CART & WISHLIST
   ========================================================= */
function saveState() {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  updateBadges();
}

function updateBadges() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

function addToCart(id) {
  const item = findItemById(id);
  if (!item) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveState();
  showToast(`"${item.name}" savatchaga qo‘shildi!`);
  renderCart();
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((w) => w !== id);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    wishlist.push(id);
    showToast("Sevimlilarga qo‘shildi!");
  }
  saveState();
  renderPets();
  renderProducts();
  renderWishlist();
}

function renderCart() {
  const body = document.getElementById("cartItems");
  if (cart.length === 0) {
    body.innerHTML = `<p class="muted">Savatchangiz hozircha bo‘sh.</p>`;
  } else {
    body.innerHTML = cart
      .map((entry) => {
        const item = findItemById(entry.id);
        if (!item) return "";
        const price = calcDiscountPrice(item.oldPrice);
        return `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMAGES.product}'" />
            <div>
              <strong>${item.name}</strong>
              <div class="muted">${formatSum(price)}</div>
              <div class="qty-ctrl">
                <button data-qty-minus="${item.id}">-</button>
                <span>${entry.qty}</span>
                <button data-qty-plus="${item.id}">+</button>
              </div>
            </div>
            <button class="icon-btn" data-remove-cart="${item.id}"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        `;
      })
      .join("");
  }

  let subtotal = 0;
  let total = 0;
  cart.forEach((entry) => {
    const item = findItemById(entry.id);
    if (!item) return;
    subtotal += item.oldPrice * entry.qty;
    total += calcDiscountPrice(item.oldPrice) * entry.qty;
  });
  document.getElementById("cartSubtotal").textContent = formatSum(subtotal);
  document.getElementById("cartDiscount").textContent = "-" + formatSum(subtotal - total);
  document.getElementById("cartTotal").textContent = formatSum(total);
}

function renderWishlist() {
  const body = document.getElementById("wishlistItems");
  if (wishlist.length === 0) {
    body.innerHTML = `<p class="muted">Sevimlilar ro‘yxati bo‘sh.</p>`;
    return;
  }
  body.innerHTML = wishlist
    .map((id) => {
      const item = findItemById(id);
      if (!item) return "";
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMAGES.product}'" />
          <div>
            <strong>${item.name}</strong>
            <div class="muted">${formatSum(calcDiscountPrice(item.oldPrice))}</div>
            <button class="btn btn-primary btn-sm" style="margin-top:6px" data-add-cart="${item.id}">Savatchaga</button>
          </div>
          <button class="icon-btn" data-wish="${item.id}"><i class="fa-solid fa-xmark"></i></button>
        </div>
      `;
    })
    .join("");
}

/* =========================================================
   8. MODALS, DRAWERS & EVENTS
   ========================================================= */
function openDetailModal(id) {
  const item = findItemById(id);
  if (!item) return;
  const newPrice = calcDiscountPrice(item.oldPrice);
  const fallback = FALLBACK_IMAGES[item.fallback] || FALLBACK_IMAGES.product;

  document.getElementById("detailModalBody").innerHTML = `
    <div class="detail-grid">
      <div class="detail-photo-wrap" data-detail-item="${item.id}">
        <img class="${item.imageSource ? "" : "detail-image-pending"}" src="${item.image}" alt="${escapeHTML(item.name)}" onerror="this.onerror=null;this.src='${fallback}'" />
        <p id="detailPhotoCredit" class="photo-attribution"></p>
      </div>
      <div>
        <span class="eyebrow">${item.category}</span>
        <h2 style="margin:6px 0 10px">${item.name}</h2>
        <p class="muted" style="margin-bottom:14px">${item.desc}</p>
        ${
          item.type === "pet"
            ? `<p><b>Zoti:</b> ${item.breed} | <b>Yoshi:</b> ${item.age} | <b>Jinsi:</b> ${item.gender}</p>
               <p class="demo-warning"><i class="fa-solid fa-shield-heart"></i> Sotuvdan oldin sog‘lig‘i, yoshi va veterinariya hujjatlari tekshiriladi.</p>`
            : `<p><b>Brend:</b> ${item.brand} | <b>Omborda:</b> ${item.stock} dona</p>`
        }
        <div class="price-row" style="margin:14px 0">
          <span class="price-old">${formatSum(item.oldPrice)}</span>
          <span class="price-new" style="font-size:1.5rem">${formatSum(newPrice)}</span>
          <span class="badge-discount" style="position:static">-${discountRate}%</span>
        </div>
        <button class="btn btn-primary btn-block" data-add-cart="${item.id}">
          <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
        </button>
      </div>
    </div>
  `;
  renderImageSource(document.getElementById("detailPhotoCredit"), item);
  openModal("detailModal");
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById("backdrop").classList.add("open");
}

function closeAllOverlays() {
  document.querySelectorAll(".modal, .side-drawer").forEach((el) => el.classList.remove("open"));
  document.getElementById("backdrop").classList.remove("open");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function renderAdmin(tab = "orders") {
  const totalSales = orders.reduce((s, o) => s + (o.total || 0), 0);
  document.getElementById("adminStatsGrid").innerHTML = `
    <div class="admin-stat"><span>Umumiy savdolar</span><strong>${formatSum(totalSales)}</strong></div>
    <div class="admin-stat"><span>Buyurtmalar</span><strong>${orders.length}</strong></div>
    <div class="admin-stat"><span>Hayvonlar</span><strong>${petsData.length}</strong></div>
    <div class="admin-stat"><span>Mahsulotlar</span><strong>${productsData.length}</strong></div>
    <div class="admin-stat"><span>Mijozlar</span><strong>${users.length}</strong></div>
  `;
  document.getElementById("adminDiscountInput").value = discountRate;

  const content = document.getElementById("adminTabContent");
  if (tab === "orders") {
    if (orders.length === 0) {
      content.innerHTML = `<p class="muted">Hozircha buyurtmalar yo‘q.</p>`;
    } else {
      content.innerHTML = `<div class="table-wrap"><table class="admin-table">
        <thead><tr><th>ID</th><th>Mijoz</th><th>To‘lov</th><th>Summa</th><th>Holat</th></tr></thead>
        <tbody>${orders
          .map(
            (o, i) => `<tr>
              <td><b>${o.id}</b></td>
              <td>${o.name}<br><small>${o.phone}</small></td>
              <td>${o.payMethod}</td>
              <td>${formatSum(o.total)}</td>
              <td>
                <select class="select-input" data-order-status="${i}">
                  ${["Yangi", "Tayyorlanmoqda", "Yo‘lda", "Yetkazildi"]
                    .map((s) => `<option ${o.status === s ? "selected" : ""}>${s}</option>`)
                    .join("")}
                </select>
              </td>
            </tr>`
          )
          .join("")}</tbody></table></div>`;
    }
  } else if (tab === "inventory") {
    content.innerHTML = `<div class="table-wrap"><table class="admin-table">
      <thead><tr><th>Nomi</th><th>Kategoriya</th><th>Narx (-${discountRate}%)</th><th>Ombor</th><th>Amal</th></tr></thead>
      <tbody>${productsData
        .slice(0, 25)
        .map(
          (p) => `<tr>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${formatSum(calcDiscountPrice(p.oldPrice))}</td>
            <td>${p.stock} dona</td>
            <td><button class="btn btn-sm btn-outline" data-del-prod="${p.id}">O‘chirish</button></td>
          </tr>`
        )
        .join("")}</tbody></table></div>`;
  } else if (tab === "add") {
    content.innerHTML = `
      <form id="adminAddProdForm" class="form-row" style="grid-template-columns:1fr 1fr">
        <div class="form-group"><label>Mahsulot nomi</label><input id="admProdName" class="text-input" required></div>
        <div class="form-group"><label>Brend</label><input id="admProdBrand" class="text-input" required></div>
        <div class="form-group"><label>Kategoriya</label>
          <select id="admProdCat" class="select-input">
            <option>Itlar uchun</option><option>Mushuklar uchun</option>
            <option>Qushlar uchun</option><option>Baliq uchun</option>
            <option>Quyon va Hamsterlar</option><option>Umumiy</option>
          </select>
        </div>
        <div class="form-group"><label>Asl narxi (so‘m)</label><input id="admProdPrice" type="number" class="text-input" required></div>
        <button type="submit" class="btn btn-primary" style="grid-column:1/-1">Mahsulot qo‘shish</button>
      </form>`;
  } else if (tab === "customers") {
    content.innerHTML =
      users.length === 0
        ? `<p class="muted">Ro‘yxatdan o‘tgan mijozlar yo‘q.</p>`
        : `<div class="table-wrap"><table class="admin-table"><thead><tr><th>Ism</th><th>Telefon</th><th>Email</th></tr></thead>
           <tbody>${users.map((u) => `<tr><td>${u.first} ${u.last}</td><td>${u.phone}</td><td>${u.email}</td></tr>`).join("")}</tbody></table></div>`;
  }
}

function bindEvents() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Snow toggle
  document.getElementById("toggleSnowBtn").addEventListener("click", (e) => {
    snowEnabled = !snowEnabled;
    e.currentTarget.innerHTML = `<i class="fa-regular fa-snowflake"></i> Qor: ${snowEnabled ? "ON" : "OFF"}`;
    initSnowfall();
  });

  // Mobile menu
  document.getElementById("hamburgerBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Search drawer
  const searchDrawer = document.getElementById("searchDrawer");
  document.getElementById("openSearchBtn").addEventListener("click", () => {
    searchDrawer.classList.toggle("open");
    document.getElementById("globalSearchInput").focus();
  });
  document.getElementById("closeSearchBtn").addEventListener("click", () => {
    searchDrawer.classList.remove("open");
  });
  document.getElementById("globalSearchInput").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    const res = document.getElementById("searchResults");
    if (!q) {
      res.innerHTML = "";
      return;
    }
    const matches = [...petsData, ...productsData]
      .filter((i) => i.name.toLowerCase().includes(q) || (i.brand || "").toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
      .slice(0, 8);
    res.innerHTML = matches.length
      ? matches
          .map(
            (m) => `<div class="search-result-item" data-detail="${m.id}">
              <img src="${m.image}" alt="${m.name}" onerror="this.src='${FALLBACK_IMAGES.product}'" />
              <div><strong>${m.name}</strong><br><small class="muted">${formatSum(calcDiscountPrice(m.oldPrice))}</small></div>
            </div>`
          )
          .join("")
      : `<p class="muted">Hech narsa topilmadi.</p>`;
  });

  // Drawers
  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCart();
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  });
  document.getElementById("closeCartBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("openWishlistBtn").addEventListener("click", () => {
    renderWishlist();
    document.getElementById("wishlistDrawer").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  });
  document.getElementById("closeWishlistBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("backdrop").addEventListener("click", closeAllOverlays);

  // Modals
  document.getElementById("openAuthBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("openAdminBtn").addEventListener("click", () => {
    renderAdmin("orders");
    openModal("adminModal");
  });
  document.getElementById("openCheckoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return showToast("Savatcha bo‘sh!");
    closeAllOverlays();
    openModal("checkoutModal");
  });

  // Delegated clicks
  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close]");
    if (closeBtn) closeAllOverlays();

    const petCat = e.target.closest("[data-pet-cat]");
    if (petCat) {
      activePetCategory = petCat.dataset.petCat;
      showAllPets = false;
      renderPetTabs();
      renderPets();
    }
    const prodCat = e.target.closest("[data-prod-cat]");
    if (prodCat) {
      activeProductCategory = prodCat.dataset.prodCat;
      visibleProductsCount = 16;
      renderProductTabs();
      renderProducts();
    }
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) addToCart(addBtn.dataset.addCart);

    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) toggleWishlist(wishBtn.dataset.wish);

    const detailEl = e.target.closest("[data-detail]");
    if (detailEl && !e.target.closest("[data-wish]") && !e.target.closest("[data-add-cart]")) {
      openDetailModal(detailEl.dataset.detail);
    }

    const plus = e.target.closest("[data-qty-plus]");
    if (plus) {
      const entry = cart.find((c) => c.id === plus.dataset.qtyPlus);
      if (entry) entry.qty++;
      saveState();
      renderCart();
    }
    const minus = e.target.closest("[data-qty-minus]");
    if (minus) {
      const entry = cart.find((c) => c.id === minus.dataset.qtyMinus);
      if (entry) entry.qty = Math.max(1, entry.qty - 1);
      saveState();
      renderCart();
    }
    const rem = e.target.closest("[data-remove-cart]");
    if (rem) {
      cart = cart.filter((c) => c.id !== rem.dataset.removeCart);
      saveState();
      renderCart();
    }

    const authTab = e.target.closest("[data-auth-tab]");
    if (authTab) {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      authTab.classList.add("active");
      const mode = authTab.dataset.authTab;
      document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
      document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
    }

    const adminTab = e.target.closest("[data-admin-tab]");
    if (adminTab) {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      adminTab.classList.add("active");
      renderAdmin(adminTab.dataset.adminTab);
    }

    const delProd = e.target.closest("[data-del-prod]");
    if (delProd) {
      productsData = productsData.filter((p) => p.id !== delProd.dataset.delProd);
      renderProducts();
      renderAdmin("inventory");
      showToast("Mahsulot o‘chirildi");
    }
  });

  // Sort & filter controls
  document.getElementById("petSortSelect").addEventListener("change", renderPets);
  document.getElementById("toggleAllPetsBtn").addEventListener("click", () => {
    showAllPets = !showAllPets;
    renderPets();
  });
  document.getElementById("productSortSelect").addEventListener("change", renderProducts);
  document.getElementById("productFilterInput").addEventListener("input", renderProducts);
  document.getElementById("loadMoreProductsBtn").addEventListener("click", () => {
    visibleProductsCount += 16;
    renderProducts();
  });

  // Delivery
  document.getElementById("delRegion").addEventListener("change", (e) => {
    document.getElementById("delPricePreview").textContent = formatSum(Number(e.target.value));
  });
  document.getElementById("deliveryRequestForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const orderId = "PP-" + (1000 + orders.length + 1);
    orders.push({
      id: orderId,
      name: "Yetkazib berish so‘rovi",
      phone: document.getElementById("delPhone").value,
      address: document.getElementById("delAddress").value,
      payMethod: "Kelishilgan",
      total: Number(document.getElementById("delRegion").value),
      status: "Tayyorlanmoqda"
    });
    saveState();
    document.getElementById("delFormMsg").textContent = `So‘rov qabul qilindi! Buyurtma raqamingiz: ${orderId}`;
    e.target.reset();
  });
  document.getElementById("trackOrderBtn").addEventListener("click", () => {
    const id = document.getElementById("trackOrderId").value.trim().toUpperCase();
    const found = orders.find((o) => o.id === id);
    document.getElementById("trackResult").textContent = found
      ? `Buyurtma ${found.id}: Holati — "${found.status}"`
      : "Bunday buyurtma topilmadi.";
  });

  // Auth forms
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const p1 = document.getElementById("regPass").value;
    const p2 = document.getElementById("regPass2").value;
    if (p1 !== p2) {
      document.getElementById("authMsg").textContent = "Parollar mos kelmadi!";
      return;
    }
    const user = {
      first: document.getElementById("regFirst").value,
      last: document.getElementById("regLast").value,
      phone: document.getElementById("regPhone").value,
      email: document.getElementById("regEmail").value,
      pass: p1
    };
    users.push(user);
    currentUser = user;
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
    saveState();
    document.getElementById("authMsg").textContent = `Xush kelibsiz, ${user.first}! (Demo)`;
    showToast("Ro‘yxatdan o‘tish muvaffaqiyatli!");
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPass").value;
    const found = users.find((u) => u.email === email && u.pass === pass);
    if (found) {
      currentUser = found;
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(found));
      document.getElementById("authMsg").textContent = `Salom, ${found.first}!`;
      showToast("Tizimga kirdingiz!");
    } else {
      document.getElementById("authMsg").textContent = "Email yoki parol noto‘g‘ri (Demo: avval ro‘yxatdan o‘ting).";
    }
  });

  // Checkout
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const total = cart.reduce((s, entry) => {
      const item = findItemById(entry.id);
      return s + (item ? calcDiscountPrice(item.oldPrice) * entry.qty : 0);
    }, 0);
    const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
    const orderId = "PP-" + (1000 + orders.length + 1);
    orders.push({
      id: orderId,
      name: document.getElementById("chkName").value,
      phone: document.getElementById("chkPhone").value,
      address: document.getElementById("chkAddress").value,
      payMethod,
      total,
      status: "Yangi"
    });
    cart = [];
    saveState();
    renderCart();
    document.getElementById("checkoutMsg").textContent = `Demo buyurtma qabul qilindi! Raqam: ${orderId} (${payMethod}).`;
    showToast(`Buyurtma ${orderId} yaratildi!`);
  });

  // Admin discount & status change
  document.getElementById("applyGlobalDiscountBtn").addEventListener("click", () => {
    discountRate = Math.min(70, Math.max(0, Number(document.getElementById("adminDiscountInput").value) || 0));
    localStorage.setItem(STORAGE_KEYS.discountRate, discountRate);
    renderPets();
    renderProducts();
    renderCart();
    renderAdmin("inventory");
    showToast(`Global chegirma -${discountRate}% ga o‘zgartirildi!`);
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-order-status]")) {
      const idx = Number(e.target.dataset.orderStatus);
      orders[idx].status = e.target.value;
      saveState();
      showToast("Buyurtma holati yangilandi!");
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "adminAddProdForm") {
      e.preventDefault();
      const newProd = {
        id: "prod-custom-" + Date.now(),
        type: "product",
        category: document.getElementById("admProdCat").value,
        brand: document.getElementById("admProdBrand").value,
        name: document.getElementById("admProdName").value,
        oldPrice: Number(document.getElementById("admProdPrice").value),
        stock: 15,
        rating: "5.0",
        reviews: 1,
        isNew: true,
        image: FALLBACK_IMAGES.product,
        fallback: "product",
        popularScore: 100,
        desc: "Admin panel orqali qo‘shilgan yangi mahsulot."
      };
      productsData.unshift(newProd);
      const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.customProducts) || "[]");
      custom.unshift(newProd);
      localStorage.setItem(STORAGE_KEYS.customProducts, JSON.stringify(custom));
      renderProducts();
      renderAdmin("inventory");
      showToast("Yangi mahsulot qo‘shildi!");
    }
  });
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
