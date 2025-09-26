script.js

// --------- User Registration ---------
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.find((u) => u.email === email)) {
        alert("User already exists with this email!");
        return;
      }

      users.push({ fullName, email, phone, password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful! Please login.");
      window.location.href = "index.html";
    });
  }

  // --------- User Login ---------
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("loggedInUser", user.fullName);
        window.location.href = "home.html";
      } else {
        alert("Invalid email or password!");
      }
    });
  }

  // --------- Your 26 Beaches Data ---------
  const beaches = [
    // Andhra Pradesh
    { 
      state: "Andhra Pradesh", 
      name: "Rama Krishna Beach", 
      safety: "High", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Andhra Pradesh", 
      name: "Uppada Beach", 
      safety: "Medium", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Andhra Pradesh", 
      name: "Suryalanka Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1516815231560-8f41ec531527?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Andhra Pradesh", 
      name: "Baruva Beach", 
      safety: "Medium", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1573160813333-9d35bc4c8de4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Andhra Pradesh", 
      name: "Krishnapatnam Beach", 
      safety: "Medium", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },

    // Tamil Nadu
    { 
      state: "Tamil Nadu", 
      name: "Marina Beach", 
      safety: "Medium", 
      crowd: "Very High",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Tamil Nadu", 
      name: "Elliots Beach", 
      safety: "High", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Tamil Nadu", 
      name: "Golden Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Tamil Nadu", 
      name: "Thiruvanmiyur Beach", 
      safety: "Medium", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1573160813333-9d35bc4c8de4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Tamil Nadu", 
      name: "Covelong Beach", 
      safety: "High", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1516815231560-8f41ec531527?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },

    // Kerala
    { 
      state: "Kerala", 
      name: "Kovalam Beach", 
      safety: "High", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Kerala", 
      name: "Varkala Beach", 
      safety: "High", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Kerala", 
      name: "Bekal Beach", 
      safety: "Medium", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Kerala", 
      name: "Alappuzha Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Kerala", 
      name: "Cherai Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Kerala", 
      name: "Marari Beach", 
      safety: "High", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1573160813333-9d35bc4c8de4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },

    // Goa
    { 
      state: "Goa", 
      name: "Baga Beach", 
      safety: "High", 
      crowd: "Very High",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Goa", 
      name: "Calangute Beach", 
      safety: "High", 
      crowd: "Very High",
      img: "https://images.unsplash.com/photo-1516815231560-8f41ec531527?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Goa", 
      name: "Anjuna Beach", 
      safety: "Medium", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Goa", 
      name: "Vagator Beach", 
      safety: "Medium", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Goa", 
      name: "Candolim Beach", 
      safety: "High", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },

    // Maharashtra
    { 
      state: "Maharashtra", 
      name: "Alibaug Beach", 
      safety: "Medium", 
      crowd: "High",
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Maharashtra", 
      name: "Juhu Beach", 
      safety: "Medium", 
      crowd: "Very High",
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Maharashtra", 
      name: "Ganapatipule Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1573160813333-9d35bc4c8de4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Maharashtra", 
      name: "Kashid Beach", 
      safety: "High", 
      crowd: "Medium",
      img: "https://images.unsplash.com/photo-1516815231560-8f41ec531527?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    { 
      state: "Maharashtra", 
      name: "Harihareshwar Beach", 
      safety: "Medium", 
      crowd: "Low",
      img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  // --------- Show Beaches on Home Page ---------
  if (document.getElementById("beachGallery")) {
    const currentUser = localStorage.getItem("loggedInUser");
    if (!currentUser) {
      window.location.href = "index.html";
    } else {
      document.getElementById("welcomeMessage").innerText =
        "Welcome, " + currentUser + " 🎉";
    }

    let currentFilter = {
      search: "",
      state: ""
    };

    function getSafetyColor(safety) {
      switch (safety.toLowerCase()) {
        case 'high': return 'safety-high';
        case 'medium': return 'safety-medium';
        case 'low': return 'safety-low';
        default: return 'safety-medium';
      }
    }

    function getCrowdColor(crowd) {
      switch (crowd.toLowerCase()) {
        case 'low': return 'crowd-low';
        case 'medium': return 'crowd-medium';
        case 'high': return 'crowd-high';
        case 'very high': return 'crowd-very-high';
        default: return 'crowd-medium';
      }
    }

    function displayBeaches(filterSearch = "", filterState = "") {
      const gallery = document.getElementById("beachGallery");
      const resultsInfo = document.getElementById("resultsInfo");
      const filteredCount = document.getElementById("filteredCount");
      
      gallery.innerHTML = "";

      let filteredBeaches = beaches.filter((b) => {
        const matchesSearch = b.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
                             b.state.toLowerCase().includes(filterSearch.toLowerCase());
        const matchesState = !filterState || b.state === filterState;
        return matchesSearch && matchesState;
      });

      // Update results info
      let infoText = `Showing ${filteredBeaches.length} beaches`;
      if (filterState) {
        infoText += ` in ${filterState}`;
      }
      if (filterSearch) {
        infoText += ` matching "${filterSearch}"`;
      }
      resultsInfo.innerText = infoText;
      filteredCount.innerText = filteredBeaches.length;

      if (filteredBeaches.length === 0) {
        gallery.innerHTML = `
          <div class="no-results">
            <h3>🌊 No beaches found</h3>
            <p>Try adjusting your search terms or selecting a different state.</p>
            <button onclick="clearFilters()" class="clear-btn">Clear Filters</button>
          </div>
        `;
        return;
      }

      // Group beaches by state
      const groupedBeaches = filteredBeaches.reduce((acc, beach) => {
        if (!acc[beach.state]) {
          acc[beach.state] = [];
        }
        acc[beach.state].push(beach);
        return acc;
      }, {});

      // Display beaches grouped by state
      Object.keys(groupedBeaches).forEach(stateName => {
        const stateSection = document.createElement("div");
        stateSection.classList.add("state-section");
        
        const stateHeader = document.createElement("div");
        stateHeader.classList.add("state-header");
        stateHeader.innerHTML = `
          <h3>📍 ${stateName}</h3>
          <span class="beach-count">${groupedBeaches[stateName].length} beaches</span>
        `;
        stateSection.appendChild(stateHeader);

        const stateGrid = document.createElement("div");
        stateGrid.classList.add("state-grid");

        groupedBeaches[stateName].forEach((b) => {
          const card = document.createElement("div");
          card.classList.add("card");
          card.innerHTML = `
            <img src="${b.img}" alt="${b.name}" loading="lazy">
            <div class="card-content">
              <h4>${b.name}</h4>
              <div class="beach-info">
                <div class="info-row">
                  <span class="info-label">Safety:</span>
                  <span class="badge ${getSafetyColor(b.safety)}">${b.safety}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Crowd:</span>
                  <span class="badge ${getCrowdColor(b.crowd)}">${b.crowd}</span>
                </div>
              </div>
              <button class="details-btn" onclick="showBeachDetails('${b.name}', '${b.state}')">
                View Safety Details
              </button>
            </div>
          `;
          stateGrid.appendChild(card);
        });

        stateSection.appendChild(stateGrid);
        gallery.appendChild(stateSection);
      });
    }

    // Initial display
    displayBeaches();

    // Search functionality
    document.getElementById("searchInput").addEventListener("input", (e) => {
      currentFilter.search = e.target.value;
      displayBeaches(currentFilter.search, currentFilter.state);
    });

    // State filter functionality
    document.getElementById("stateFilter").addEventListener("change", (e) => {
      currentFilter.state = e.target.value;
      displayBeaches(currentFilter.search, currentFilter.state);
    });

    // Global function to clear filters
    window.clearFilters = function() {
      currentFilter = { search: "", state: "" };
      document.getElementById("searchInput").value = "";
      document.getElementById("stateFilter").value = "";
      displayBeaches();
    };

    // Global function to show beach details
    window.showBeachDetails = function(beachName, stateName) {
      const beach = beaches.find(b => b.name === beachName && b.state === stateName);
      if (beach) {
        alert(`🏖️ ${beach.name} (${beach.state})

Safety Level: ${beach.safety}
Crowd Level: ${beach.crowd}

Safety Tips:
• Always swim in designated areas
• Follow lifeguard instructions
• Check weather conditions before visiting
• Stay hydrated and use sunscreen
• Be aware of tide timings

Emergency Contact: 108 (National Emergency Number)`);
      }
    };
  }
});

// --------- Logout ---------
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

document.getElementById('searchButton').addEventListener('click', function() {
  // Get the selected state and search input
  var selectedState = document.getElementById('stateFilter').value;
  var searchInput = document.getElementById('searchInput').value.toLowerCase();

  // Filter the beaches based on the selected state and search input
  var beaches = document.querySelectorAll('.beach-card'); // assuming each beach has a class 'beach-card'
  beaches.forEach(function(beach) {
    var beachState = beach.querySelector('.beach-state').textContent; // assuming each beach has a element with class 'beach-state'
    var beachName = beach.querySelector('.beach-name').textContent.toLowerCase(); // assuming each beach has a element with class 'beach-name'

    if ((selectedState === '' || beachState === selectedState) && (searchInput === '' || beachName.includes(searchInput))) {
      beach.style.display = 'block';
    } else {
      beach.style.display = 'none';
    }
  });

  // Update the results info and filtered count
  var filteredCount = document.querySelectorAll('.beach-card:not([style*="display: none"])').length;
  document.getElementById('filteredCount').textContent = filteredCount;
  document.getElementById('resultsInfo').textContent = 'Showing ' + filteredCount + ' beaches';
});