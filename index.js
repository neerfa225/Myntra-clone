let bagItems = [];

onLoad();

function onLoad() {
  displayItemsOnHomepage();
  let bagItemsStr = localStorage.getItem("bagItems");
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
  bagcountDisplay();
}

function addToBag(itemId) {
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));

  bagcountDisplay();
}

function bagcountDisplay() {
  let bagcountElement = document.querySelector(".bag-count");

  if (bagItems.length > 0) {
    bagcountElement.style.visibility = "visible";
    bagcountElement.innerText = bagItems.length;
  } else {
    bagcountElement.style.visibility = "hidden";
  }
}

function displayItemsOnHomepage() {
  let itemsContainerElement = document.querySelector(".items-container");
  if (!itemsContainerElement) {
    return;
  }

  let innerHTML = "";
  items.forEach((items) => {
    innerHTML += `
<div class="item-container">
                <img class="item-image" src=${items.image} alt="">
                <div class="rating"> ${items.rating.stars}⭐| ${items.rating.count}</div>
            
            <div class="companyname">${items.company}</div>
            <div class="itemname">${items.item_name}</div>
            <div class="price">
                <span class="current-price">Rs.${items.current_price}</span>
                <span class="orginal-price">Rs.${items.original_price}</span>
                <span class="discount">(${items.discount_percentage}% OFF)</span>
            </div>
             <button class="btn-add-bag " onclick="addToBag(${items.id})">Add to Bag</button></div>
             `;
  });

  itemsContainerElement.innerHTML = innerHTML;
}
