const loadPhone = async (searchText='13', isShowAll) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phones?search=${searchText}`
  );
  const data = await res.json();
  const phones = data.data;
  //  console.log(phones);
  displayPhones(phones, isShowAll);
};

const displayPhones = (phones, isShowAll) => {
  // console.log(phones);
  const phoneContainer = document.getElementById("phone-container");
  //clear phone container cards before adding new cards
  phoneContainer.textContent = "";

  //display show all button if there are more then 12 phones
  const showAllContainer = document.getElementById("show-all-container");
  if (phones.length > 12 && !isShowAll) {
    showAllContainer.classList.remove("hidden");
  } else {
    showAllContainer.classList.add("hidden");
  }

  //display only first 10 phones if not show all
  if (!isShowAll) {
    phones = phones.slice(0, 9);
  }

  phones.forEach((phone) => {
//     console.log(phone);
    //create a div
    const phoneCard = document.createElement("div");
    phoneCard.classList = `card bg-gray-100 shadow-xl p-4 `;
    //set innerHTML
    phoneCard.innerHTML = `<figure class="px-10 pt-10">
              <img
                src="${phone.image}"
                alt="Shoes"
                class="rounded-xl"
              />
            </figure>
            <div class="card-body items-center text-center">
              <h2 class="card-title">${phone.phone_name}</h2>
              <p>
                There are many variations of passages of available, but the majority have suffered
              </p>
              <div onclick="handleShowDetail('${phone.slug}')" class="card-actions">
                <button class="btn btn-primary">Show Details</button>
              </div>
            </div>`;
    //append child
    phoneContainer.appendChild(phoneCard);
  });

  //hide loading spinner
  toggleLoadingSpinner(false);
};

//
const handleShowDetail = async (id) => {
//   console.log("click show details", id);
  //load single data
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phone/${id}`
  );
  const data = await res.json();
  const phone = data.data;
  showPhoneDetails(phone);
};

//show the modal
const showPhoneDetails = (phone) => {
      console.log(phone);
      const phoneName = document.getElementById("phone-name");
      phoneName.innerText=phone.name;

      const showDetailsContainer = document.getElementById('show-detail-container');
      showDetailsContainer.innerHTML =`
      <img src="${phone.image}" alt=""  />
      <p> <span> storage:</span>${phone?.mainFeatures?.storage}</p>
      <p><span>GPS:</span> ${phone?.others?.GPS || 'No GPS'}</p>
      `
      my_modal_3.showModal();
}



//handle search button
const handleSearch = (isShowAll) => {
  toggleLoadingSpinner(true);
  const searchField = document.getElementById("search-field");
  const searchText = searchField.value;
  console.log(searchText);
  loadPhone(searchText, isShowAll);
};

// loadPhone();

const toggleLoadingSpinner = (isLoading) => {
  const loadingSpinner = document.getElementById("loading-spinner");
  if (isLoading) {
    loadingSpinner.classList.remove("hidden");
  } else {
    loadingSpinner.classList.add("hidden");
  }
};

//handle show all
const handleShowAll = () => {
  handleSearch(true);
};

loadPhone();
