// Variables Declaration Section

var addContactModal = document.getElementById("addContactModal");
var addContactBtnSM = document.getElementById("addContactBtnSm");
var addContactBtnXl = document.getElementById("addContactBtnXl");
var AddContactCloseBtn = document.getElementById("AddContactCloseBtn");
var homePage = document.getElementById("homePage");
var contactImageInput = document.getElementById("contactImageInput");
var contactNameInput = document.getElementById("contactNameInput");
var contactPhoneInput = document.getElementById("contactPhoneInput");
var contactEmailInput = document.getElementById("contactEmailInput");
var contactAddressInput = document.getElementById("contactAddressInput");
var contactGroupInput = document.getElementById("contactGroupInput");
var contactNotesInput = document.getElementById("contactNotesInput");
var contactFavoriteInput = document.getElementById("contactFavoriteInput");
var contactEmergencyInput = document.getElementById("contactEmergencyInput");
var cancelBtn = document.getElementById("cancelBtn");
var addContactBtn = document.getElementById("addContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var homePagePosition = 0;
var addContactModalPosition = 0;
var contactList = JSON.parse(localStorage.getItem("contactList")) || [];
var favoritesList = JSON.parse(localStorage.getItem("favoritesList")) || [];
var emergencyList = JSON.parse(localStorage.getItem("emergencyList")) || [];
var contactWrapper = document.getElementById("contactWrapper");
var noContactFound = document.getElementById("noContactFound");
var mainBody = document.querySelector("body");
var contactCounter = document.getElementById("contactCounter");
var favoriteCounter = document.getElementById("favoriteCounter");
var emergencyCounter = document.getElementById("emergencyCounter");
var favoritesWrapper = document.getElementById("favoritesWrapper");
var emergencyWrapper = document.getElementById("emergencyWrapper");
var modalContainer = document.getElementById("modalContainer");
var totalContacts = document.getElementById("totalContacts");
var searchBar = document.getElementById("searchBar");
var searchResult;
var modalConfirmBtnWrapper = document.getElementById("modalConfirmBtnWrapper");
var avatarWrapper = document.getElementById("avatarWrapper");
var removeAvatarBtn = document.getElementById("removeAvatarBtn");
var removeAvatarRequest;
var regex = {
  name: /^[A-Za-z\s]{2,50}$/,
  phone: /^(002|\+2)?01[1205][\d]{8}$/,
  email: /^[\w-]+@[\w]+\.[\w]{2,}$/,
  image: /^.+\.(png|jpg|jpeg)$/i,
};
var nameValidationIndicator = document.getElementById("nameValidationIndicator");
var phoneValidationIndicator = document.getElementById("phoneValidationIndicator");
var emailValidationIndicator = document.getElementById("emailValidationIndicator");

//initialization
updateLists();
refreshData();

//Main Functions

function updateLists() {
  favoritesList = contactList.filter(function (contact) {
    return contact.isFavorite === "favorite";
  });
  emergencyList = contactList.filter(function (contact) {
    return contact.isEmergency === "emergency";
  });
  localStorage.setItem("favoritesList", JSON.stringify(favoritesList));
  localStorage.setItem("emergencyList", JSON.stringify(emergencyList));
}

function refreshData() {
  contactCounter.innerText = contactList.length;
  favoriteCounter.innerText = favoritesList.length;
  emergencyCounter.innerText = emergencyList.length;
  totalContacts.innerText = contactList.length;
  if (contactList.length === 0) {
    var htmlMarkUp = `<div id="noContactFound" class="d-flex flex-column align-items-center gap-4 my-10">
                      <div class="ih-square ih-w-h-8 d-flex justify-content-center align-items-center ih-bg-gray-100 ih-text-gray-400 rounded ih-b-r-2"><i class="fa-solid fa-contact-book fs-2xl"></i></div>
                      <h4 class="mb-0 ih-text-gray-500 fs-lg">No contacts found</h4>
                      <p class="ih-text-gray-400 fs-sm fw-medium">Click "Add Contact" to get started</p>
                    </div>`;

    contactWrapper.innerHTML = htmlMarkUp;
  } else {
    if (searchBar.value) {
      displayContacts(searchResult);
    } else {
      displayContacts(contactList);
    }
  }
  if (favoritesList.length === 0) {
    var htmlMarkUp = `<p class="ih-text-gray-400 fs-sm">No favorites yet</p>`;
    favoritesWrapper.innerHTML = htmlMarkUp;
    favoritesWrapper.classList.add("align-items-center");
    favoritesWrapper.classList.add("justify-content-center");
    favoritesWrapper.classList.add("ih-min-vh-15");
  } else {
    favoritesWrapper.classList.remove("align-items-center");
    favoritesWrapper.classList.remove("justify-content-center");
    favoritesWrapper.classList.remove("ih-min-vh-15");
    displayFavorites();
  }
  if (emergencyList.length === 0) {
    var htmlMarkUp = `<p class="ih-text-gray-400 fs-sm">No emergency contacts</p>`;
    emergencyWrapper.innerHTML = htmlMarkUp;
    emergencyWrapper.classList.add("align-items-center");
    emergencyWrapper.classList.add("justify-content-center");
    emergencyWrapper.classList.add("ih-min-vh-15");
  } else {
    emergencyWrapper.classList.remove("align-items-center");
    emergencyWrapper.classList.remove("justify-content-center");
    emergencyWrapper.classList.remove("ih-min-vh-15");
    displayEmergency();
  }
  console.log(contactList);
  console.log(favoritesList);
  console.log(emergencyList);
  localStorage.setItem("contactList", JSON.stringify(contactList));
  localStorage.setItem("favoritesList", JSON.stringify(favoritesList));
  localStorage.setItem("emergencyList", JSON.stringify(emergencyList));
}

function idGenerator() {
  return `contact_${new Date().getTime()}_${Math.floor(Math.random() * 1e3)}`;
}

function initialsGenerator(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function avatarGenerator(contactName) {
  if (contactImageInput.files.length > 0) {
    var htmlMarkUp = `<img class="w-100 ih-b-r-2 rounded" src="./images/${contactImageInput.files[0].name}" alt="${contactName}" />
    `;
    avatarWrapper.innerHTML = htmlMarkUp;
    return htmlMarkUp;
  } else {
    var ms = new Date().getTime();
    var colorInt = ms % 16777215;
    var hexColor = colorInt.toString(16).padStart(6, "0");
    return `<p class="w-100 h-100 m-0 ih-b-r-2 d-flex justify-content-center align-items-center rounded ih-text-white fw-bold fst-italic fs-lg" style="background-color: #${hexColor};">${initialsGenerator(contactName)}</p>
    `;
  }
}

window.addFavorite = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  if (favoritesList.includes(contact)) {
    return;
  }
  contact.isFavorite = "favorite";
  favoritesList.push(contact);
  refreshData();
  console.log("add Favorite", favoritesList);
};

window.removeFavorite = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  contact.isFavorite = "notFavorite";
  var contactIdx = favoritesList.indexOf(contact);
  favoritesList.splice(contactIdx, 1);
  refreshData();
  console.log("remove favorite", favoritesList);
};

function displayFavorites() {
  // favoritesList.map(function (contact) {
  //   var avatarFavorite = document.getElementById(`avatarFavorite_${contact.id}`);
  //   avatarFavorite.classList.toggle("d-none");
  // });
  var htmlMarkUp = favoritesList.map(function (contact) {
    return `<div class="d-flex align-items-center ih-bg-gray-50 ih-hover-amber-50 px-4 py-3 rounded ih-b-r-2">
                        <div class="ih-square ih-b-r-2 ih-w-h-5 me-3 rounded overflow-hidden">
                          ${contact.avatar}
                        </div>
                        <div>
                          <h5 class="mb-0 fs-md fw-semibold ih-text-gray-900 text-capitalize">${contact.name}</h5>
                          <p class="mb-0 fs-xs ih-text-gray-500">${contact.phone}</p>
                        </div>
                        <a class="ms-auto ih-square ih-w-h-4 d-flex align-items-center justify-content-center rounded ih-bg-emerald-100 ih-hover-emerald-600 ih-text-emerald-600 ih-hover-text-white ih-transition-200 ih-hover-pointer text-decoration-none" href="tel:${contact.phone}">
                          <i class="fa-solid fa-phone"></i>
                        </a>
                      </div>`;
  });
  favoritesWrapper.innerHTML = htmlMarkUp.join("");
}

window.addEmergency = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  if (emergencyList.includes(contact)) {
    return;
  }
  contact.isEmergency = "emergency";
  emergencyList.push(contact);
  refreshData();
  console.log("add emergency", emergencyList);
};

window.removeEmergency = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  contact.isEmergency = "notEmergency";
  var contactIdx = emergencyList.indexOf(contact);
  emergencyList.splice(contactIdx, 1);
  refreshData();
  console.log("remove emergency", emergencyList);
};

function displayEmergency() {
  // emergencyList.map(function (contact) {
  //   var avatarEmergency = document.getElementById(`avatarEmergency_${contact.id}`);
  //   var emergencyIndicator = document.getElementById(`emergencyIndicator_${contact.id}`);
  //   avatarEmergency.classList.toggle("d-none");
  //   emergencyIndicator.classList.toggle("d-none");
  // });
  var htmlMarkUp = emergencyList.map(function (contact) {
    return `<div class="d-flex align-items-center ih-bg-gray-50 ih-hover-rose-50 px-4 py-3 rounded ih-b-r-2">
                        <div class="ih-square ih-b-r-2 ih-w-h-5 me-3 rounded overflow-hidden">
                          ${contact.avatar}
                        </div>
                        <div>
                          <h5 class="mb-0 fs-md fw-semibold ih-text-gray-900 text-capitalize">${contact.name}</h5>
                          <p class="mb-0 fs-xs ih-text-gray-500">${contact.phone}</p>
                        </div>
                        <a class="ms-auto ih-square ih-w-h-4 d-flex align-items-center justify-content-center rounded ih-bg-rose-100 ih-hover-rose-600 ih-text-ros-600 ih-hover-text-white ih-text-rose-500 ih-transition-200 ih-hover-pointer text-decoration-none" href="tel:${contact.phone}">
                          <i class="fa-solid fa-phone"></i>
                        </a>
                      </div>`;
  });
  emergencyWrapper.innerHTML = htmlMarkUp.join("");
}

window.addContact = function () {
  if (validateNameOnSubmit()) {
    return;
  }

  if (validatePhoneOnSubmit()) {
    return;
  }

  if (contactEmailInput.value != "") {
    if (validateEmailOnSubmit()) {
      return;
    }
  }

  if (contactFavoriteInput.checked) {
    contactFavoriteInput.value = "favorite";
  } else {
    contactFavoriteInput.value = "notFavorite";
  }
  if (contactEmergencyInput.checked) {
    contactEmergencyInput.value = "emergency";
  } else {
    contactEmergencyInput.value = "notEmergency";
  }

  var newContact = {
    id: idGenerator(),
    avatarFileName: contactImageInput.files[0]?.name,
    avatar: avatarGenerator(contactNameInput.value),
    name: contactNameInput.value.toLowerCase(),
    phone: contactPhoneInput.value.toLowerCase(),
    email: contactEmailInput.value.toLowerCase(),
    address: contactAddressInput.value.toLowerCase(),
    group: contactGroupInput.value,
    notes: contactNotesInput.value.toLowerCase(),
    isFavorite: contactFavoriteInput.value,
    isEmergency: contactEmergencyInput.value,
  };

  contactList.push(newContact);
  if (newContact.isEmergency === "emergency") {
    emergencyList.push(newContact);
  }
  if (newContact.isFavorite === "favorite") {
    favoritesList.push(newContact);
  }
  console.log("contact list = ", contactList);
  console.log("favorites list = ", favoritesList);
  console.log("emergency list = ", emergencyList);
  refreshData();
  clearInput();
  AddContactToggle();
  continueScroll();
  hideModalBtns();
  var timerInterval;
  Swal.fire({
    title: "Contact Added!",
    html: "Contact Has Been Added Successfully!",
    icon: "success",
    timer: 1000,
    showConfirmButton: false,
    willClose: () => {
      clearInterval(timerInterval);
    },
  });
};

function displayContacts(list) {
  var htmlMarkUp = list.map(function (contact) {
    if (contact.isFavorite === "favorite") {
      var favoriteBtn = `<button class="border-0 ih-square ih-w-h-4   rounded ih-b-r-2 d-flex align-items-center  justify-content-center ih-text-gray-400 ih-bg-yellow-50     ih-hover-yellow-100 ih-hover-text-amber-400 ih-transition-200   me-1" onclick="removeFavorite('${contact.id}')">
                              <i class="fa-solid fa-star ih-text-yellow-400 fs-md"></i>
                            </button>`;
      var favoriteBadge = `<div class="position-absolute ih-bg-yellow-400 rounded-circle border border-2 ih-border-white d-flex align-items-center justify-content-center avatarFavorite  text-capitalize">
                                <i class="fa-solid fa-star ih-text-white"></i>
                              </div>`;
    } else {
      var favoriteBtn = `<button class="border-0 ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center justify-content-center ih-text-gray-400 ih-bg-gray-50 ih-hover-gray-100 ih-hover-text-amber-400 ih-transition-200 me-1" onclick="addFavorite('${contact.id}')">
                              <i class="fa-regular fa-star fs-md"></i>
                            </button>`;
      var favoriteBadge = ``;
    }
    if (contact.isEmergency === "emergency") {
      var emergencyBtn = `<button class="border-0 ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center justify-content-center ih-text-gray-400 ih-bg-rose-50 ih-hover-rose-100 ih-hover-text-rose-500 ih-transition-200 me-1" onclick="removeEmergency('${contact.id}')">
                              <i class="fa-solid fa-heart-pulse ih-text-rose-500 fs-md"></i>
                            </button>`;
      var emergencyBadge = `<div class="position-absolute ih-bg-red-500 rounded-circle border border-2 ih-border-white d-flex align-items-center justify-content-center avatarEmergency">
                                <i class="fa-solid fa-heart-pulse ih-text-white"></i>
                              </div>`;
      var emergencyIndicator = `<div class="px-4 py-1 rounded ih-b-r-1 ih-bg-rose-50 ih-text-rose-600 fs-xs fw-semibold me-3">
                                <i class="fa-solid fa-heart-pulse"></i>
                                Emergency
                              </div>`;
    } else {
      var emergencyBtn = `<button class="border-0 ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center justify-content-center ih-text-gray-400 ih-bg-gray-50 ih-hover-gray-100 ih-hover-text-rose-500 ih-transition-200 me-1" onclick="addEmergency('${contact.id}')">
                              <i class="fa-regular fa-heart fs-md"></i>
                            </button>`;
      var emergencyBadge = ``;
      var emergencyIndicator = ``;
    }
    if (contact.email) {
      var contactEmailMarkUp = `
       <div class="d-flex align-items-center mb-4">
       <div class="me-3 ih-square ih-w-h-2 ih-bg-violet-100 d-flex align-items-center justify-content-center rounded ih-b-r-1 ih-text-violet-600">
                                <i class="fa-solid fa-envelope fs-xs"></i>
                              </div>
                              <p class="ih-text-gray-500 fs-sm fw-medium m-0 text-lowercase">${contact.email}</p>                     
       </div>`;
    } else {
      contactEmailMarkUp = ``;
    }
    if (contact.address) {
      var contactAddressMarkUp = `
       <div class="d-flex align-items-center mb-4">
                              <div class="me-3 ih-square ih-w-h-2 ih-bg-emerald-100 d-flex align-items-center justify-content-center rounded ih-b-r-1">
                                <i class="fa-solid fa-location-dot fs-xs ih-text-emerald-500"></i>
                              </div>
                              <p class="ih-text-gray-500 fs-sm fw-medium m-0 text-lowercase">${contact.address}</p>
                            </div>`;
    } else {
      contactAddressMarkUp = ``;
    }
    if (contact.group) {
      var contactGroupMarkUp = `
       <div class="px-4 py-1 rounded ih-b-r-1 ih-bg-yellow-100 fs-xs fw-semibold me-3 ${contact.group.toLowerCase()}-group">${contact.group}</div>`;
    } else {
      contactGroupMarkUp = ``;
    }
    return `
    <div class="p-5 col-12 me-auto md:col-6">
                      <div class="shadow-full-gray-300 hover-shadow-down-gray-400 ih-transition-200 rounded ih-b-r-3 mt-4 ih-bg-white overflow-hidden">
                        <div class="row p-5">
                          <div class="col-12 d-flex mb-4">
                            <div class="ih-square ih-w-h-6 ih-b-r-2 d-flex justify-content-center align-items-center rounded me-4 position-relative">
                              ${contact.avatar}
                              ${favoriteBadge}
                              ${emergencyBadge}
                            </div>
                            <div class="d-flex flex-column">
                              <h4 class="mb-1 fs-lg fw-semibold text-capitalize">${contact.name}</h4>
                              <div class="d-flex align-items-center">
                                <div class="me-2 ih-square ih-w-h-2 ih-bg-blue-100 d-flex align-items-center justify-content-center rounded ih-b-r-1">
                                  <i class="fa-solid fa-phone fs-xs ih-text-blue-600"></i>
                                </div>
                                <p class="ih-text-gray-500 fs-sm fw-medium m-0">${contact.phone}</p>
                              </div>
                            </div>
                          </div>
                          <div class="col-12 d-flex flex-column">
                           <div>${contactEmailMarkUp}</div>
                           <div>${contactAddressMarkUp}</div>
                           <div class="d-flex">
                              <div>${contactGroupMarkUp}</div>
                              <div>${emergencyIndicator}</div>
                            </div>
                          </div>
                        </div>
                        <div class="col-12 d-flex align-items-center justify-content-between ih-bg-gray-50 border-top ih-border-gray-100 px-5 py-3">
                          <div class="d-flex gap-2">
                            <a class="ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center justify-content-center ih-bg-green-100 ih-text-green-600 ih-hover-green-200 ih-hover-pointer border-0 text-decoration-none" href="tel:${contact.phone}">
                              <i class="fa-solid fa-phone fs-md"></i>
                            </a>
                            <a class="ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center justify-content-center ih-bg-violet-100 ih-text-violet-600 ih-hover-violet-200 ih-hover-pointer ih-hover-text-amber-400 border-0 text-decoration-none" href="mailto:${contact.email}">
                              <i class="fa-solid fa-envelope fs-md"></i>
                            </a>
                          </div>
                          <div class="d-flex">
                            <div>${favoriteBtn}</div>
                            <div>${emergencyBtn}</div>
                            <button class="border-0 ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center ih-bg-gray-50 ih-text-gray-500 ih-hover-indigo-50 ih-hover-text-indigo-600 justify-content-center ih-transition-200 me-1" onclick="editContact('${contact.id}')">
                              <i class="fa-solid fa-pencil fs-md"></i>
                            </button>
                            <button class="border-0 ih-square ih-w-h-4 rounded ih-b-r-2 d-flex align-items-center ih-bg-gray-50 ih-text-gray-500 ih-hover-rose-50 ih-hover-text-rose-600 justify-content-center ih-transition-200" onclick="removeContactConfirmation('${contact.id}')">
                              <i class="fa-solid fa-trash fs-md"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
    `;
  });
  contactWrapper.innerHTML = htmlMarkUp.join("");
}

window.removeContactConfirmation = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contact.name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      var timerInterval;
      Swal.fire({
        title: "Deleted!",
        html: "Contact Has Been Deleted!",
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
        willClose: () => {
          clearInterval(timerInterval);
        },
      });
      removeContact(contactId);
    }
  });
};

function removeContact(contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  var contactIdx = contactList.indexOf(contact);
  console.log(contactIdx);
  var favoriteIdx = favoritesList.indexOf(contact);
  console.log(favoriteIdx);
  var emergencyIdx = emergencyList.indexOf(contact);
  console.log(emergencyIdx);
  contactList.splice(contactIdx, 1);
  if (favoriteIdx >= 0) {
    favoritesList.splice(favoriteIdx, 1);
  }
  if (emergencyIdx >= 0) {
    emergencyList.splice(emergencyIdx, 1);
  }
  refreshData();
}

function clearInput() {
  contactImageInput.value = "";
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;
}

function searchContacts() {
  var searchTerm = searchBar.value.toLowerCase();
  searchResult = contactList.filter(function (contact) {
    return contact.name.includes(searchTerm) || contact.phone.includes(searchTerm) || contact.email.includes(searchTerm);
  });
  if (searchResult.length > 0) {
    displayContacts(searchResult);
  } else {
    var htmlMarkUp = `<div id="noContactFound" class="d-flex flex-column align-items-center gap-4 my-10">
                      <div class="ih-square ih-w-h-8 d-flex justify-content-center align-items-center ih-bg-gray-100 ih-text-gray-400 rounded ih-b-r-2"><i class="fa-solid fa-contact-book fs-2xl"></i></div>
                      <h4 class="mb-0 ih-text-gray-500 fs-lg">No contacts found</h4>
                    </div>`;

    contactWrapper.innerHTML = htmlMarkUp;
  }
  console.log(searchResult);
}

window.editContact = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  AddContactToggle();
  stopScroll();
  updateContactBtn.classList.remove("d-none");
  updateContactBtn.setAttribute("onclick", `updateContact('${contact.id}')`);
  removeAvatarBtn.classList.remove("d-none");
  removeAvatarBtn.setAttribute("onclick", `removeAvatar('${contact.id}')`);
  avatarWrapper.innerHTML = contact.avatar;
  contactNameInput.value = contact.name;
  contactPhoneInput.value = contact.phone;
  contactEmailInput.value = contact.email;
  contactAddressInput.value = contact.address;
  contactGroupInput.value = contact.group;
  contactNotesInput.value = contact.notes;
  contactFavoriteInput.checked = contact.isFavorite === "favorite";
  contactEmergencyInput.checked = contact.isEmergency === "emergency";
  console.log("contact to be updated", contact);
};

window.updateContact = function (contactId) {
  if (validateNameOnSubmit()) {
    return;
  }

  if (validatePhoneOnUpdate()) {
    return;
  }

  if (contactEmailInput.value != "") {
    if (validateEmailOnSubmit()) {
      return;
    }
  }
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  var contactIdx = contactList.indexOf(contact);
  // console.log(contactIdx);
  if (contactImageInput.files.length > 0 || removeAvatarRequest === "remove") {
    contact.avatar = avatarGenerator(contactNameInput.value);
  }
  contact.name = contactNameInput.value.toLowerCase();
  contact.phone = contactPhoneInput.value.toLowerCase();
  contact.email = contactEmailInput.value.toLowerCase();
  contact.address = contactAddressInput.value.toLowerCase();
  contact.group = contactGroupInput.value;
  contact.notes = contactNotesInput.value.toLowerCase();
  if (contactFavoriteInput.checked) {
    contactFavoriteInput.value = "favorite";
  } else {
    contactFavoriteInput.value = "notFavorite";
  }
  if (contactEmergencyInput.checked) {
    contactEmergencyInput.value = "emergency";
  } else {
    contactEmergencyInput.value = "notEmergency";
  }
  contact.isFavorite = contactFavoriteInput.value;
  contact.isEmergency = contactEmergencyInput.value;
  console.log("updated contact", contact);
  contactList.splice(contactIdx, 1, contact);
  var timerInterval;
  Swal.fire({
    title: "Contact updated!",
    html: "Contact Has Been Added Updated!",
    icon: "success",
    timer: 1000,
    showConfirmButton: false,
    willClose: () => {
      clearInterval(timerInterval);
    },
  });
  updateLists();
  searchContacts();
  clearInput();
  AddContactToggle();
  continueScroll();
  refreshData();
  hideModalBtns();
  removeAvatarRequest = "";
};

//Validation Functions

//Validation On Update

function validatePhoneOnUpdate() {
  var contactPhone = contactPhoneInput.value;
  console.log(contactPhone);
  if (!contactPhone) {
    Swal.fire({
      icon: "error",
      title: "Missing Phone Number",
      text: "Please Enter a Valid Phone Number!",
    });
    console.log("missing phone number");
    return true;
  }
  if (!regex.phone.test(contactPhoneInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    return true;
  }
  return false;
}

//Validation On Submit

function validateNameOnSubmit() {
  var contactName = contactNameInput.value.toLowerCase();
  if (!contactName) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please Enter a Valid Name!",
    });
    console.log("missing name");
    return true;
  }
  if (!regex.name.test(contactNameInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return true;
  }
  return false;
}

function validatePhoneOnSubmit() {
  var duplicateContact;
  var contactPhone = contactPhoneInput.value;
  console.log(contactPhone);
  if (!contactPhone) {
    Swal.fire({
      icon: "error",
      title: "Missing Phone Number",
      text: "Please Enter a Valid Phone Number!",
    });
    console.log("missing phone number");
    return true;
  }
  if (
    contactList.some(function (contact) {
      if (contact.phone === contactPhone) {
        duplicateContact = contact;
        return contact.phone === contactPhone;
      }
    })
  ) {
    Swal.fire({
      icon: "error",
      title: "Already Existing!",
      text: `This Phone Number Already Exist for: ${duplicateContact.name.toUpperCase()}!`,
    });
    console.log("this phone number already exist");
    return true;
  }
  if (!regex.phone.test(contactPhoneInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    return true;
  }
  return false;
}

function validateEmailOnSubmit() {
  if (!regex.email.test(contactEmailInput.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return true;
  }
  return false;
}

//Validation On Input

function validateNameOnInput() {
  if (contactNameInput.value != "") {
    if (regex.name.test(contactNameInput.value)) {
      nameValidationIndicator.classList.add("d-none");
      contactNameInput.classList.remove("invalid");
      console.log("valid contact name");
    } else {
      nameValidationIndicator.classList.remove("d-none");
      contactNameInput.classList.add("invalid");
      console.log("invalid contact name");
    }
  } else {
    nameValidationIndicator.classList.add("d-none");
    contactNameInput.classList.remove("invalid");
  }
}

function validatePhoneOnInput() {
  if (contactPhoneInput.value != "") {
    if (regex.phone.test(contactPhoneInput.value)) {
      phoneValidationIndicator.classList.add("d-none");
      contactPhoneInput.classList.remove("invalid");
      console.log("valid contact phone");
    } else {
      phoneValidationIndicator.classList.remove("d-none");
      contactPhoneInput.classList.add("invalid");
      console.log("invalid contact phone");
    }
  } else {
    phoneValidationIndicator.classList.add("d-none");
    contactPhoneInput.classList.remove("invalid");
  }
}

function validateEmailOnInput() {
  if (contactEmailInput.value != "") {
    if (regex.email.test(contactEmailInput.value)) {
      emailValidationIndicator.classList.add("d-none");
      contactEmailInput.classList.remove("invalid");
      console.log("valid contact email");
    } else {
      emailValidationIndicator.classList.remove("d-none");
      contactEmailInput.classList.add("invalid");
      console.log("invalid contact email");
    }
  } else {
    emailValidationIndicator.classList.add("d-none");
    contactEmailInput.classList.remove("invalid");
  }
}

//  Add Contact Modal functions

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function AddContactToggle() {
  addContactModal.classList.toggle("d-none");
  modalContainer.scrollTop = 0;
}

function stopScroll() {
  var scrollPosition = window.scrollY;
  homePage.style.top = -scrollPosition + "px";
  homePage.style.left = "0px";
  homePage.style.right = "0px";
  mainBody.style.position = "relative";
  homePage.style.position = "fixed";
  homePagePosition = scrollPosition;
}

function continueScroll() {
  homePage.style.position = "static";
  window.scrollTo({ top: homePagePosition });
}

function hideModalBtns() {
  addContactBtn.classList.add("d-none");
  updateContactBtn.classList.add("d-none");
  removeAvatarBtn.classList.add("d-none");
}

function showAddContactBtn() {
  addContactBtn.classList.remove("d-none");
  addContactBtn.setAttribute("onclick", "addContact()");
}

function restoreAvatarWrapper() {
  var htmlMarkUp = `<i class="fa-solid fa-user"></i>`;
  avatarWrapper.innerHTML = htmlMarkUp;
}

window.removeAvatar = function (contactId) {
  var contact = contactList.find(function (contact) {
    return contact.id === contactId;
  });
  contactImageInput.value = "";
  avatarWrapper.innerHTML = `<i class="fa-solid fa-user"></i>`;
  removeAvatarRequest = "remove";
  console.log("contact to be deleted", contact);
};

//eventlistener Section

addContactBtnSM.addEventListener("click", AddContactToggle);
addContactBtnSM.addEventListener("click", stopScroll);
addContactBtnSM.addEventListener("click", showAddContactBtn);
addContactBtnXl.addEventListener("click", AddContactToggle);
addContactBtnXl.addEventListener("click", stopScroll);
addContactBtnXl.addEventListener("click", showAddContactBtn);
addContactBtnXl.addEventListener("click", restoreAvatarWrapper);
AddContactCloseBtn.addEventListener("click", AddContactToggle);
AddContactCloseBtn.addEventListener("click", continueScroll);
AddContactCloseBtn.addEventListener("click", clearInput);
AddContactCloseBtn.addEventListener("click", hideModalBtns);
AddContactCloseBtn.addEventListener("click", restoreAvatarWrapper);
cancelBtn.addEventListener("click", AddContactToggle);
cancelBtn.addEventListener("click", continueScroll);
cancelBtn.addEventListener("click", clearInput);
cancelBtn.addEventListener("click", hideModalBtns);
searchBar.addEventListener("input", searchContacts);
contactImageInput.addEventListener("change", avatarGenerator);
contactNameInput.addEventListener("input", validateNameOnInput);
contactPhoneInput.addEventListener("input", validatePhoneOnInput);
contactEmailInput.addEventListener("input", validateEmailOnInput);
