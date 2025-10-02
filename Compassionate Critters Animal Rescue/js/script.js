function submitForm() {

    // Step 2: Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Step 3: Validate form data
    if (name === '' || email === '' || message === '') {
    alert('Please fill in all fields');
    return;
    }
    
    // Step 4: Create an object with the form data
    const formData = {
    name: name,
    email: email,
    message: message
    };
    
    // Step 5: Log the form data to the console (you can replace this with your backend logic)
    console.log(formData);
    
    // Optional: Step 6 - Clear form fields after submission
    document.getElementById('contactForm').reset();
    }
    
    // Step 1: Define a function to show the pop-up
    function showPopup(title, description) {
    
        // Step 2: Create the pop-up content
        const popupContent = `
            <div class="popup">
                <h2>${title}</h2>
                <p>${description}</p>
                <button onclick="closePopup()">Close</button>
            </div>
        `;
    
        // Step 3: Append the pop-up content to the body
        document.body.insertAdjacentHTML('beforeend', popupContent);
    }
    
    // Step 4: Define a function to close the pop-up
    function closePopup() {
    
        // Step 5: Remove the pop-up from the DOM
        const popup = document.querySelector('.popup');
        if (popup) {
            popup.remove();
        }
    }
    
    document.addEventListener("DOMContentLoaded", function () {
        const products = [
            { id: 1, name: "animal", visualName:"Barkley", category: "Dog"},
            { id: 2, name: "animal", visualName:"Bella", category: "Dog"},
            { id: 3, name: "animal", visualName:"Max", category: "Dog"},
            { id: 4, name: "animal", visualName:"Kitkat", category: "Cat"},
            { id: 5, name: "animal", visualName:"Snowball", category: "Cat"},
            { id: 6, name: "animal", visualName:"Whiskers", category: "Cat"},
            { id: 7, name: "animal", visualName:"Peter", category: "Rabbit"},
            { id: 8, name: "animal", visualName:"Cookie", category: "Rabbit"},
            { id: 9, name: "animal", visualName:"Flopsy", category: "Rabbit"},
            { id: 10, name: "animal", visualName:"Peanut", category: "Mouse"},
            { id: 11, name: "animal", visualName:"Honey", category: "Mouse"},
            { id: 12, name: "animal", visualName:"Nibbles", category: "Mouse"},
        ];
    
        const galleryContainer = document.getElementById("productGallery");
    
        // Function to generate product cards
        function createProductCard(product) {
            const card = document.createElement("div");
            card.className = "col-md-4 mb-4";
            
            card.innerHTML = `
                <div class="card">
                <img src="img/animal${product.id}.jpg" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.visualName}</h5>
                    <p class="card-text">${product.category}</p>
                </div>
            </div>
        `;
    
        return card;
        }
    
        // Populate the gallery with product cards
        products.forEach(product => {
            galleryContainer.appendChild(createProductCard(product));
    
        });
    
    const categoryFilter = document.getElementById("categoryFilter");
    
        // Function to populate filter options
        function populateFilterOptions() {
            const categories = [...new Set(products.map(product => product.category))];
            categories.unshift("all"); // Add "All Categories" option
    
            categories.forEach(category => {
                const option = document.createElement("option");
                option.value = category;
                option.textContent = category;
                categoryFilter.appendChild(option);
            });
        }
    
        // Function to filter products based on category
        function filterProducts(category) {
            const filteredProducts = category === "all" ? products : products.filter(product => product.category === category);
    
            // Clear the gallery
            galleryContainer.innerHTML = "";
    
            // Populate the gallery with filtered product cards
            filteredProducts.forEach(product => {
                galleryContainer.appendChild(createProductCard(product));
            });
        }
    
        // Event listener for filter change
        categoryFilter.addEventListener("change", function () {
            const selectedCategory = categoryFilter.value;
            filterProducts(selectedCategory);
        });
    
        // Populate filter options and initial gallery
        populateFilterOptions();
        
    });
    
    function validateForm() {
        // Check if all required fields are filled
        const animalName = document.getElementById('animalName').value;
        const animalType = document.getElementById('animalType').value;
        const applicantName = document.getElementById('applicantName').value;
        const phoneNumber = document.getElementById('phoneNumber').value;
        const applicantEmail = document.getElementById('applicantEmail').value;
        const adoptionReason = document.getElementById('adoptionReason').value;
        const termsAgreement = document.getElementById('termsAgreement').checked;
    
        if (!animalName || !animalType || !applicantName || !phoneNumber || !applicantEmail || !adoptionReason || !termsAgreement) {
            alert('Please fill in all required fields before submitting the form.');
            return false;
        }
    
        return true; // Allow form submission if all checks pass
    }
    
    function validateForm() {
        if (allFieldsValid) {
            // Show success message
            document.getElementById('successMessage').style.display = 'block';
    
            // Prevent default form submission
            return false;
        } else {
            // Prevent form submission if validation fails
            return false;
        }
    }