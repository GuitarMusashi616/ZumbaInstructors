// Instructor data compiled from Zumba.com official listings
const instructorsData = [
    {
        name: "Nami Williams",
        rating: 4.9,
        reviews: 21,
        experience: "5+ years",
        location: "YMCA of Alaska",
        address: "5353 Lake Otis Pkwy, Anchorage, AK 99507",
        specialties: ["Zumba", "Zumba Gold"],
        priceRange: "$15",
        intensity: ["Medium", "High", "Low"],
        description: "Highly rated instructor with extensive experience in both regular Zumba and Zumba Gold for active older adults. Known for her energetic classes and welcoming atmosphere.",
        schedule: ["Friday 10:30 AM", "Sunday 12:00 PM", "Monday 12:30 PM", "Wednesday 10:30 AM", "Wednesday 6:45 PM"],
        socialMedia: {
            zumba: "https://namiw.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "ymca",
        features: ["Pool Access", "Membership Required", "Multiple Class Types"]
    },
    {
        name: "Peg Walsh Bernert",
        rating: 4.8,
        reviews: 53,
        experience: "8+ years",
        location: "Cathedral of Our Lady of Guadalupe",
        address: "3900 Wisconsin St, Anchorage, AK 99517",
        specialties: ["Zumba Toning"],
        priceRange: "$5",
        intensity: ["Medium"],
        description: "Most experienced instructor in Anchorage with the highest number of reviews. Specializes in Zumba Toning, combining dance with light weights for a complete workout.",
        schedule: ["Wednesday 10:00 AM", "Thursday 10:00 AM"],
        socialMedia: {
            zumba: "https://pegwalshbernert.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Affordable", "Community Focus", "Toning Specialist"]
    },
    {
        name: "Angela Manderfeld",
        rating: 5.0,
        reviews: 1,
        experience: "3+ years",
        location: "The Alaska Club South",
        address: "10931 O'Malley Centre Dr, Anchorage, AK 99515",
        specialties: ["Zumba"],
        priceRange: "Membership",
        intensity: ["High"],
        description: "Perfect 5-star rating instructor offering high-intensity Zumba classes. Great for those looking for an energetic, challenging workout.",
        schedule: ["Saturday 10:30 AM", "Wednesday 6:30 PM"],
        socialMedia: {
            zumba: "https://angelamanderfeld.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-club",
        features: ["High Intensity", "Full Gym Access", "Perfect Rating"]
    },
    {
        name: "Michelle Bautista",
        rating: 4.4,
        reviews: 18,
        experience: "4+ years",
        location: "The Alaska Club South",
        address: "10931 O'Malley Centre Dr, Anchorage, AK 99515",
        specialties: ["Zumba Step"],
        priceRange: "$15",
        intensity: ["Medium"],
        description: "Zumba Step specialist combining traditional step aerobics with Zumba's signature moves. Perfect for those wanting to add cardio intensity.",
        schedule: ["Wednesday 9:15 AM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-club",
        features: ["Step Specialist", "Cardio Focus", "Experienced"]
    },
    {
        name: "Elly Frey",
        rating: 4.5,
        reviews: 8,
        experience: "3+ years",
        location: "Eagle River Community",
        address: "11034 Buskin Cir, Eagle River, AK 99577",
        specialties: ["Zumba", "Kids Zumba"],
        priceRange: "$0.01-$2",
        intensity: ["Medium"],
        description: "Community-focused instructor offering affordable classes in Eagle River. Also teaches Kids Zumba, making fitness fun for the whole family.",
        schedule: ["Friday 8:30 AM", "Monday 8:30 AM", "Wednesday 8:30 AM", "Thursday 5:30 PM (Kids)"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Very Affordable", "Kids Classes", "Community Focus"]
    },
    {
        name: "Jessica Pisano",
        rating: 4.3,
        reviews: 12,
        experience: "4+ years",
        location: "Buckner Fitness Center",
        address: "Bldg. 690, JBER-R, Anchorage, AK 99505",
        specialties: ["Zumba", "Zumba Step"],
        priceRange: "$1",
        intensity: ["High"],
        description: "Military base instructor offering extremely affordable classes. Teaches both regular Zumba and Zumba Step with high-intensity focus.",
        schedule: ["Saturday 12:15 PM", "Wednesday 5:30 PM", "Thursday 5:30 PM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Military Base", "Very Affordable", "High Intensity"]
    },
    {
        name: "Misha Carlina",
        rating: 4.6,
        reviews: 15,
        experience: "3+ years",
        location: "The Alaska Club East",
        address: "5201 E Tudor Rd, Anchorage, AK 99507",
        specialties: ["Zumba"],
        priceRange: "$15",
        intensity: ["High"],
        description: "High-energy instructor at The Alaska Club East. Known for challenging workouts and motivating atmosphere.",
        schedule: ["Sunday 1:00 PM", "Tuesday 6:45 PM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-club",
        features: ["High Energy", "Full Gym Access", "Motivating"]
    },
    {
        name: "Anna Hudson",
        rating: 4.2,
        reviews: 9,
        experience: "2+ years",
        location: "YMCA of Alaska",
        address: "5353 Lake Otis Pkwy, Anchorage, AK 99507",
        specialties: ["Zumba Gold"],
        priceRange: "Membership",
        intensity: ["Low"],
        description: "Zumba Gold specialist focusing on low-impact classes for active older adults. Creates a welcoming environment for all fitness levels.",
        schedule: ["Tuesday 9:30 AM", "Wednesday 10:45 AM", "Thursday 9:30 AM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "ymca",
        features: ["Senior Friendly", "Low Impact", "Welcoming"]
    },
    {
        name: "Jocelyn Tomas",
        rating: 4.4,
        reviews: 11,
        experience: "3+ years",
        location: "Alaska Fitness",
        address: "2700 A St, Anchorage, AK 99503",
        specialties: ["Zumba Fitness"],
        priceRange: "Varies",
        intensity: ["Medium"],
        description: "Central Anchorage instructor offering flexible scheduling and pricing. Great for those looking for convenient downtown location.",
        schedule: ["Tuesday 5:30 PM", "Thursday 6:30 PM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-fitness",
        features: ["Central Location", "Flexible Pricing", "Convenient"]
    },
    {
        name: "Suzy Spackman",
        rating: 4.1,
        reviews: 7,
        experience: "2+ years",
        location: "The Alaska Club Eagle River",
        address: "12001 Business Blvd Suite 3A, Eagle River, AK 99577",
        specialties: ["Zumba"],
        priceRange: "Membership",
        intensity: ["Medium"],
        description: "Eagle River instructor providing consistent classes for the northern Anchorage community. Great for regular attendees.",
        schedule: ["Saturday 9:15 AM", "Monday 5:45 PM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-club",
        features: ["Eagle River", "Consistent Schedule", "Community Focus"]
    },
    {
        name: "Dairoyi Mena",
        rating: 4.3,
        reviews: 6,
        experience: "2+ years",
        location: "The Alaska Club South",
        address: "10931 O'Malley Centre Dr, Anchorage, AK 99515",
        specialties: ["Zumba"],
        priceRange: "Membership",
        intensity: ["Medium"],
        description: "Energetic instructor known as 'Bibi' offering medium-intensity classes with a focus on fun and community.",
        schedule: ["Tuesday 6:30 PM"],
        socialMedia: {
            zumba: "#",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "alaska-club",
        features: ["Fun Atmosphere", "Community Focus", "Energetic"]
    },
    {
        name: "Maritza Cardenas",
        rating: 4.0,
        reviews: 5,
        experience: "2+ years",
        location: "Anchorage",
        address: "Various Locations",
        specialties: ["Zumba"],
        priceRange: "Varies",
        intensity: ["Medium"],
        description: "Licensed instructor offering classes at various locations throughout Anchorage. Flexible scheduling available.",
        schedule: ["Contact for schedule"],
        socialMedia: {
            zumba: "https://maritza333.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Multiple Locations", "Flexible", "Licensed"]
    },
    {
        name: "Samantha McEwen",
        rating: 4.2,
        reviews: 4,
        experience: "1+ years",
        location: "Anchorage",
        address: "Various Locations",
        specialties: ["Zumba"],
        priceRange: "Varies",
        intensity: ["Medium"],
        description: "Newer instructor bringing fresh energy to the Anchorage Zumba scene. Available for private and group classes.",
        schedule: ["Contact for schedule"],
        socialMedia: {
            zumba: "https://samantha999.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Fresh Energy", "Private Classes", "Group Classes"]
    },
    {
        name: "Carrie Gruhn",
        rating: 4.1,
        reviews: 3,
        experience: "1+ years",
        location: "Anchorage",
        address: "Various Locations",
        specialties: ["Zumba"],
        priceRange: "Varies",
        intensity: ["Medium"],
        description: "Enthusiastic instructor offering personalized Zumba experiences. Great for beginners and experienced dancers alike.",
        schedule: ["Contact for schedule"],
        socialMedia: {
            zumba: "https://cgruhn.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Personalized", "Beginner Friendly", "Enthusiastic"]
    },
    {
        name: "Karen Padgett",
        rating: 4.0,
        reviews: 2,
        experience: "1+ years",
        location: "Anchorage",
        address: "Various Locations",
        specialties: ["Zumba"],
        priceRange: "Varies",
        intensity: ["Medium"],
        description: "Dedicated instructor committed to making Zumba accessible to everyone. Focuses on creating inclusive, welcoming classes.",
        schedule: ["Contact for schedule"],
        socialMedia: {
            zumba: "https://karenpadgett.zumba.com",
            instagram: "#",
            facebook: "#"
        },
        locationCategory: "other",
        features: ["Inclusive", "Welcoming", "Accessible"]
    }
];

// DOM elements
const instructorsGrid = document.getElementById('instructorsGrid');
const comparisonTableBody = document.getElementById('comparisonTableBody');
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const ratingFilter = document.getElementById('ratingFilter');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    renderInstructors(instructorsData);
    renderComparisonTable(instructorsData);
    setupEventListeners();
    updateStats();
});

// Render instructor cards
function renderInstructors(instructors) {
    instructorsGrid.innerHTML = '';
    
    if (instructors.length === 0) {
        instructorsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; font-size: 1.2rem; color: #666;">No instructors found matching your criteria.</p>';
        return;
    }
    
    instructors.forEach(instructor => {
        const card = createInstructorCard(instructor);
        instructorsGrid.appendChild(card);
    });
}

// Create individual instructor card
function createInstructorCard(instructor) {
    const card = document.createElement('div');
    card.className = 'instructor-card';
    
    const initials = instructor.name.split(' ').map(n => n[0]).join('');
    const stars = generateStars(instructor.rating);
    
    card.innerHTML = `
        <div class="instructor-header">
            <div class="instructor-avatar">${initials}</div>
            <div class="instructor-info">
                <h3>${instructor.name}</h3>
                <div class="rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-text">${instructor.rating} (${instructor.reviews} reviews)</span>
                </div>
            </div>
        </div>
        
        <div class="instructor-details">
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${instructor.location}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-clock"></i>
                <span>${instructor.experience} experience</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-dollar-sign"></i>
                <span>${instructor.priceRange}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-fire"></i>
                <span>${instructor.intensity.join(', ')} Intensity</span>
            </div>
        </div>
        
        <div class="specialties">
            ${instructor.specialties.map(specialty => 
                `<span class="specialty-tag">${specialty}</span>`
            ).join('')}
        </div>
        
        <p style="margin-bottom: 15px; color: #666; line-height: 1.5;">${instructor.description}</p>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Schedule:</strong><br>
            <span style="color: #666; font-size: 0.9rem;">${instructor.schedule.join(' • ')}</span>
        </div>
        
        <div class="social-links">
            ${instructor.socialMedia.zumba !== '#' ? 
                `<a href="${instructor.socialMedia.zumba}" target="_blank" class="social-link" title="Zumba Profile">
                    <i class="fas fa-music"></i>
                </a>` : ''
            }
            <a href="${instructor.socialMedia.instagram}" class="social-link" title="Instagram">
                <i class="fab fa-instagram"></i>
            </a>
            <a href="${instructor.socialMedia.facebook}" class="social-link" title="Facebook">
                <i class="fab fa-facebook"></i>
            </a>
        </div>
    `;
    
    return card;
}

// Generate star rating display
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Render comparison table
function renderComparisonTable(instructors) {
    comparisonTableBody.innerHTML = '';
    
    instructors.forEach(instructor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="instructor-name">${instructor.name}</td>
            <td>${generateStars(instructor.rating)} ${instructor.rating}</td>
            <td>${instructor.experience}</td>
            <td>${instructor.location}</td>
            <td>${instructor.specialties.join(', ')}</td>
            <td class="price-range">${instructor.priceRange}</td>
        `;
        comparisonTableBody.appendChild(row);
    });
}

// Setup event listeners for filtering
function setupEventListeners() {
    searchInput.addEventListener('input', filterInstructors);
    locationFilter.addEventListener('change', filterInstructors);
    ratingFilter.addEventListener('change', filterInstructors);
}

// Filter instructors based on search criteria
function filterInstructors() {
    const searchTerm = searchInput.value.toLowerCase();
    const locationValue = locationFilter.value;
    const ratingValue = parseFloat(ratingFilter.value);
    
    const filteredInstructors = instructorsData.filter(instructor => {
        const matchesSearch = instructor.name.toLowerCase().includes(searchTerm) ||
                            instructor.location.toLowerCase().includes(searchTerm) ||
                            instructor.specialties.some(specialty => 
                                specialty.toLowerCase().includes(searchTerm)
                            );
        
        const matchesLocation = !locationValue || instructor.locationCategory === locationValue;
        
        const matchesRating = !ratingValue || instructor.rating >= ratingValue;
        
        return matchesSearch && matchesLocation && matchesRating;
    });
    
    renderInstructors(filteredInstructors);
    renderComparisonTable(filteredInstructors);
}

// Update statistics
function updateStats() {
    const totalInstructors = instructorsData.length;
    const averageRating = (instructorsData.reduce((sum, instructor) => sum + instructor.rating, 0) / totalInstructors).toFixed(1);
    const uniqueLocations = new Set(instructorsData.map(instructor => instructor.locationCategory)).size;
    const totalClasses = instructorsData.reduce((sum, instructor) => sum + instructor.schedule.length, 0);
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('h3').textContent = totalInstructors + '+';
        statCards[1].querySelector('h3').textContent = uniqueLocations + '+';
        statCards[2].querySelector('h3').textContent = averageRating;
        statCards[3].querySelector('h3').textContent = totalClasses + '+';
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
function showLoading() {
    instructorsGrid.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
}

// Add search highlighting
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Sort functionality
function sortInstructors(criteria) {
    let sortedData = [...instructorsData];
    
    switch (criteria) {
        case 'rating':
            sortedData.sort((a, b) => b.rating - a.rating);
            break;
        case 'reviews':
            sortedData.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'name':
            sortedData.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'experience':
            sortedData.sort((a, b) => {
                const aYears = parseInt(a.experience);
                const bYears = parseInt(b.experience);
                return bYears - aYears;
            });
            break;
    }
    
    renderInstructors(sortedData);
    renderComparisonTable(sortedData);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === '/' && e.target !== searchInput) {
        e.preventDefault();
        searchInput.focus();
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.querySelectorAll('.instructor-card, .location-card, .stat-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});

// Add click tracking for analytics (placeholder)
function trackClick(element, action) {
    console.log(`Clicked: ${element} - Action: ${action}`);
    // Add actual analytics tracking here
}

// Add social media click handlers
document.addEventListener('click', function(e) {
    if (e.target.closest('.social-link')) {
        const link = e.target.closest('.social-link');
        const platform = link.title;
        trackClick('social-link', platform);
    }
});

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        instructorsData,
        generateStars,
        filterInstructors,
        sortInstructors
    };
}
