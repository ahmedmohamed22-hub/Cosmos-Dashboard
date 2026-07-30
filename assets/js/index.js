const mainImage = document.getElementById('apod-image');
const apodImageContainer = document.getElementById('apod-image-container');
const loading = document.getElementById('apod-loading');
const date = document.getElementById('apod-date');
const title = document.getElementById('apod-title');
const sideDate = document.getElementById('apod-date-detail');
const dateInfo = document.getElementById('apod-date-info');
const explanation = document.getElementById('apod-explanation');
const copyRights = document.getElementById('apod-copyright');
const dateInput = document.getElementById('apod-date-input');
const dateInputSpan = document.querySelector('#apod-date-input + span');
const mediaType = document.getElementById('apod-media-type');

const launchSection = document.getElementById('launches');
const todyInSpaceSection = document.getElementById('today-in-space');
const planetsSection = document.getElementById('planets');
const navLinks = document.querySelectorAll('.nav-link');
const launchBtn = document.querySelector('[data-section="launches"]');
const planetsBtn = document.querySelector('[data-section="planets"]');
const todyInSpaceBtn = document.querySelector(
  '[data-section="today-in-space"]',
);

const apiKey = 'PL5kt1M0NtxMDey2yNfpbCgQWegGwXNdVKdqn5pd';

// Navbar

function setActiveSection(sectionName) {
  // Hide all sections
  launchSection.classList.add('hidden');
  planetsSection.classList.add('hidden');
  todyInSpaceSection.classList.add('hidden');

  // Show selected section
  if (sectionName === 'launches') {
    launchSection.classList.remove('hidden');
  } else if (sectionName === 'planets') {
    planetsSection.classList.remove('hidden');
  } else if (sectionName === 'today-in-space') {
    todyInSpaceSection.classList.remove('hidden');
  }

  // Update nav link active classes
  navLinks.forEach((link) => {
    if (link.dataset.section === sectionName) {
      link.classList.add('bg-blue-500/10', 'text-blue-400');
      link.classList.remove('text-slate-300', 'hover:bg-slate-800');
    } else {
      link.classList.remove('bg-blue-500/10', 'text-blue-400');
      link.classList.add('text-slate-300', 'hover:bg-slate-800');
    }
  });
}

// Event Listeners for Nav buttons
launchBtn.addEventListener('click', (e) => {
  e.preventDefault();
  setActiveSection('launches');
});

planetsBtn.addEventListener('click', (e) => {
  e.preventDefault();
  setActiveSection('planets');
});

todyInSpaceBtn.addEventListener('click', (e) => {
  e.preventDefault();
  setActiveSection('today-in-space');
});

// Mobile Sidebar Toggle
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');

if (sidebarToggle && sidebar) {
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay hidden opacity-0';
  document.body.appendChild(overlay);

  const toggleSidebar = () => {
    const isOpen = sidebar.classList.contains('sidebar-open');
    if (isOpen) {
      sidebar.classList.remove('sidebar-open');
      overlay.classList.add('hidden', 'opacity-0');
      overlay.classList.remove('opacity-100');
    } else {
      sidebar.classList.add('sidebar-open');
      overlay.classList.remove('hidden');
      overlay.offsetHeight;
      overlay.classList.add('opacity-100');
      overlay.classList.remove('opacity-0');
    }
  };

  sidebarToggle.addEventListener('click', toggleSidebar);
  overlay.addEventListener('click', toggleSidebar);

  // Close sidebar when clicking links on mobile
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        sidebar.classList.remove('sidebar-open');
        overlay.classList.add('hidden', 'opacity-0');
        overlay.classList.remove('opacity-100');
      }
    });
  });
}

// Pic of the day section

function getPictureOfTheDay(selectedDate = '') {
  if (loading) loading.classList.remove('hidden');

  let url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
  if (selectedDate) {
    url += `&date=${selectedDate}`;
  }

  // Clear any existing video iframe
  const existingVideo = document.getElementById('apod-video');
  if (existingVideo) {
    existingVideo.remove();
  }

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (loading) loading.classList.add('hidden');
      if (data.media_type === 'video') {
        if (mainImage) mainImage.style.display = 'none';

        const video = document.createElement('iframe');
        video.src = data.url;
        video.id = 'apod-video';
        video.className = 'w-full h-full object-cover';
        video.setAttribute('frameborder', '0');
        video.allowFullscreen = true;

        if (apodImageContainer) {
          apodImageContainer.appendChild(video);
        }
      } else {
        if (mainImage) {
          mainImage.style.display = 'block';
          mainImage.src = data.hdurl || data.url;
          mainImage.alt = data.title || 'Astronomy Picture of the Day';
        }
      }

      if (mediaType) mediaType.innerHTML = data.media_type;
      copyRights.innerHTML = data.copyright;
      if (explanation) explanation.innerHTML = data.explanation;
      date.innerHTML = `Astronomy Picture of the Day - ${data.date}`;

      if (dateInput) {
        dateInput.value = data.date;
        if (dateInputSpan) dateInputSpan.innerHTML = data.date;
      }
      if (dateInfo) dateInfo.innerHTML = data.date;
      if (sideDate)
        sideDate.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
      if (title) title.innerHTML = data.title;
    })
    .catch((error) => {
      if (loading) loading.classList.add('hidden');
      console.error('Error fetching APOD:', error);
    });
}

const loadDateBtn = document.getElementById('load-date-btn');
const todayApodBtn = document.getElementById('today-apod-btn');

if (dateInput) {
  const todayStr = new Date().toISOString().split('T')[0];
  dateInput.max = todayStr;

  dateInput.addEventListener('change', () => {
    if (dateInputSpan) dateInputSpan.innerHTML = dateInput.value;
  });
}

if (loadDateBtn) {
  loadDateBtn.addEventListener('click', () => {
    if (dateInput && dateInput.value) {
      getPictureOfTheDay(dateInput.value);
    }
  });
}

if (todayApodBtn) {
  todayApodBtn.addEventListener('click', () => {
    const todayStr = new Date().toISOString().split('T')[0];
    getPictureOfTheDay(todayStr);
  });
}

getPictureOfTheDay();

// Section 2 upcoming

function upcomingLaunches() {
  fetch('https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10')
    .then((res) => res.json())
    .then((data) => {
      const launches = data.results;
      if (!launches || launches.length === 0) return;

      const featured = launches[0];

      const featuredHeading = document.getElementById('featured-heading');
      const provider = document.getElementById('provider');
      const rocket = document.getElementById('rocket');
      const launchDate = document.getElementById('launch-date');
      const launchTime = document.getElementById('launch-time');
      const location = document.getElementById('location');
      const country = document.getElementById('country');
      const featTitle = document.getElementById('feat-title');
      const featImage = document.getElementById('feat-image');
      const featImagePlaceholder = document.getElementById(
        'feat-image-placeholder',
      );

      featuredHeading.innerHTML = featured.name;
      provider.innerHTML =
        featured.launch_service_provider &&
        featured.launch_service_provider.name;
      if (rocket) {
        rocket.innerHTML =
          (featured.rocket &&
            featured.rocket.configuration &&
            featured.rocket.configuration.full_name) ||
          'Unknown Rocket';
      }

      // Calculate days until launch
      const featuredDate = new Date(featured.net);
      const today = new Date();
      const diffTime = featuredDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const countdownDaysEl = document.getElementById('count-days');
      console.log(countdownDaysEl);

      if (countdownDaysEl) {
        countdownDaysEl.innerText = diffDays > 0 ? diffDays : '0';
      }

      if (launchDate) {
        launchDate.innerHTML = featuredDate.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
      }
      if (launchTime) {
        launchTime.innerHTML = featuredDate.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          timeZoneName: 'short',
        });
      }
      if (location) {
        location.innerHTML =
          (featured.pad &&
            featured.pad.location &&
            featured.pad.location.name) ||
          'Unknown Location';
      }
      if (country) {
        country.innerHTML =
          (featured.pad &&
            featured.pad.country &&
            featured.pad.country.alpha_3_code) ||
          '';
      }
      if (featTitle) {
        featTitle.innerHTML =
          (featured.mission && featured.mission.description) ||
          'No description available for this mission.';
      }

      // Featured Image

      if (featured.image?.image_url) {
        featImage.src = featured.image.image_url;
        featImage.alt = featured.name;
        featImage.classList.remove('hidden');
        featImagePlaceholder.classList.add('hidden');
      } else {
        featImage.classList.add('hidden');
        featImagePlaceholder.classList.remove('hidden');
      }
      console.log('has image?', !!featured.image?.image_url, featured.image);
      console.log(featured);

      //  The rest 9 launches
      const restLaunches = launches.slice(1, 10);
      const launchGrid = document.getElementById('launches-grid');
      if (launchGrid) {
        launchGrid.innerHTML = '';

        restLaunches.forEach((launch) => {
          const launchDateTime = new Date(launch.net);
          const dateStr = launchDateTime.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          const timeStr = launchDateTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short',
          });

          const statusAbbrev = (launch.status && launch.status.abbrev) || 'TBD';
          const statusName = (launch.status && launch.status.name) || 'TBD';

          let badgeClass = 'bg-slate-500/90';
          if (statusAbbrev === 'Go') {
            badgeClass = 'bg-green-500/90';
          } else if (statusAbbrev === 'TBC') {
            badgeClass = 'bg-yellow-500/90';
          } else if (statusAbbrev === 'TBD') {
            badgeClass = 'bg-blue-500/90';
          }

          const providerName =
            (launch.launch_service_provider &&
              launch.launch_service_provider.name) ||
            'Unknown Provider';
          const rocketName =
            (launch.rocket &&
              launch.rocket.configuration &&
              launch.rocket.configuration.name) ||
            'Unknown Rocket';
          const padLocation =
            (launch.pad && launch.pad.location && launch.pad.location.name) ||
            'Unknown Pad';

          let mediaHtml = '';
          if (
            launch.image &&
            (launch.image.thumbnail_url || launch.image.image_url)
          ) {
            mediaHtml = `<img src="${launch.image.thumbnail_url || launch.image.image_url}" class="w-full h-full object-cover" alt="${launch.name}" />`;
          } else {
            mediaHtml = `<i class="fas fa-rocket text-5xl text-slate-700"></i>`;
          }

          const cardHtml = `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer flex flex-col h-full">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden shrink-0">
                ${mediaHtml}
                <div class="absolute top-3 right-3">
                  <span class="px-3 py-1 ${badgeClass} text-white backdrop-blur-sm rounded-full text-xs font-semibold" title="${statusName}">
                    ${statusAbbrev}
                  </span>
                </div>
              </div>
              <div class="p-5 flex flex-col justify-between flex-1">
                <div class="mb-3">
                  <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors" title="${launch.name}">
                    ${launch.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${providerName}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${dateStr}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${timeStr}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${rocketName}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1" title="${padLocation}">${padLocation}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-auto">
                  <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                    Details
                  </button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
          `;

          const cardWrapper = document.createElement('div');
          cardWrapper.innerHTML = cardHtml.trim();
          launchGrid.appendChild(cardWrapper.firstChild);
        });
      }
    })
    .catch((error) => console.error('Error fetching launches:', error));
}

upcomingLaunches();

// Planets Section

const planetFactsMap = {
  mercury: [
    'Closest planet to the Sun and the smallest in our solar system',
    'Experiences extreme temperatures ranging from -173°C at night to 427°C during the day',
    'Has a very thin exosphere composed of oxygen, sodium, hydrogen, helium, and potassium',
    'No moons or rings, and a year lasts just 88 Earth days',
  ],
  venus: [
    'Hottest planet in the solar system due to a dense, runaway greenhouse effect',
    'Rotates extremely slowly and backwards (retrograde rotation) compared to most planets',
    'A day on Venus is longer than a year (243 Earth days vs 225 Earth days)',
    "Called Earth's twin due to similar size, mass, and proximity",
  ],
  earth: [
    'Only astronomical object known to harbor and support life',
    'Liquid water covers about 71% of the surface, with 29% being land',
    'Atmosphere is perfectly balanced with 78% nitrogen and 21% oxygen',
    'Strong magnetic field protects us from harmful solar radiation',
  ],
  mars: [
    'Known as the Red Planet due to iron oxide minerals (rust) covering its surface',
    'Features Olympus Mons, the largest volcano in the solar system (3x height of Everest)',
    'Has two small, potato-shaped moons: Phobos and Deimos',
    'Home to massive polar ice caps made of water and carbon dioxide',
  ],
  jupiter: [
    'Largest planet in our solar system, with a mass 2.5 times all other planets combined',
    'Great Red Spot is a persistent high-pressure storm wider than Earth, active for centuries',
    'Has a powerful magnetic field and a massive system of 79+ moons, including ocean-bearing Europa',
    'Completes a full rotation in just 10 hours, the fastest of all planets',
  ],
  saturn: [
    'Adorned with a spectacular, complex ring system made of billions of ice and rock particles',
    'Least dense planet in the solar system; it could float in water',
    'Has the most confirmed moons of any planet, with Titan being larger than Mercury',
    'Atmosphere is mostly hydrogen and helium, featuring winds up to 1,800 km/h',
  ],
  uranus: [
    'Rotates on a unique 98-degree axial tilt, essentially rolling on its side around the Sun',
    'An ice giant with a mantle of water, ammonia, and methane ices',
    'Its pale blue-green color comes from methane gas absorbing red light in the atmosphere',
    'First planet discovered in the modern era using a telescope (by William Herschel in 1781)',
  ],
  neptune: [
    'Most distant planet from the Sun in our solar system, taking 165 Earth years to orbit once',
    'Whipped by the strongest winds in the solar system, reaching speeds up to 2,100 km/h',
    'Vivid blue color is due to methane gas absorption in its atmosphere',
    'Has 14 known moons, including Triton which orbits backwards and hosts active ice geysers',
  ],
};

function getAllPlanets() {
  const planetDetailImg = document.getElementById('planet-detail-image');
  const planetDetailName = document.getElementById('planet-detail-name');
  const planetDesc = document.getElementById('planet-detail-description');
  const planetDistance = document.getElementById('planet-distance');
  const planetRadius = document.getElementById('planet-radius');
  const planetMas = document.getElementById('planet-mass');
  const planetDensity = document.getElementById('planet-density');
  const planetOrbital = document.getElementById('planet-orbital-period');
  const planetRotation = document.getElementById('planet-rotation');
  const planetMoons = document.getElementById('planet-moons');
  const planetGravity = document.getElementById('planet-gravity');

  const planetDiscovery = document.getElementById('planet-discovery');
  const planetDiscoveryDate = document.getElementById('planet-discovery-date');
  const planetBody = document.getElementById('planet-body-type');
  const planetVolume = document.getElementById('planet-volume');
  const planetPerihelion = document.getElementById('planet-perihelion');
  const planetAphelion = document.getElementById('planet-aphelion');
  const planetEccentricity = document.getElementById('planet-eccentricity');
  const planetInclination = document.getElementById('planet-inclination');
  const planetAxial = document.getElementById('planet-axial-tilt');
  const planetTemp = document.getElementById('planet-temp');
  const planetEscape = document.getElementById('planet-escape');

  const planetIdMap = {
    mercury: 'mercure',
    venus: 'venus',
    earth: 'terre',
    mars: 'mars',
    jupiter: 'jupiter',
    saturn: 'saturne',
    uranus: 'uranus',
    neptune: 'neptune',
  };

  fetch('https://solar-system-opendata-proxy.vercel.app/api/planets')
    .then((res) => res.json())
    .then((data) => {
      const allPlanets = data.bodies;

      function fillPlanetDetails(planet) {
        if (planetDetailImg) {
          planetDetailImg.src = planet.image;
          planetDetailImg.alt = planet.englishName;
        }
        if (planetDetailName) planetDetailName.innerHTML = planet.englishName;
        if (planetDesc) planetDesc.innerHTML = planet.description;

        if (planetDistance)
          planetDistance.innerHTML = `${(planet.semimajorAxis / 1000000).toFixed(1)}M km`;
        if (planetRadius)
          planetRadius.innerHTML = `${Math.round(planet.meanRadius).toLocaleString()} km`;

        if (planetMas) {
          if (planet.mass && planet.mass.massValue !== undefined) {
            planetMas.innerHTML = `${planet.mass.massValue.toFixed(2)} &times; 10<sup>${planet.mass.massExponent}</sup> kg`;
          } else {
            planetMas.innerHTML = 'N/A';
          }
        }

        if (planetDensity)
          planetDensity.innerHTML = `${planet.density.toFixed(2)} g/cm³`;
        if (planetOrbital)
          planetOrbital.innerHTML = `${planet.sideralOrbit.toFixed(1)} days`;
        if (planetRotation)
          planetRotation.innerHTML = `${Math.abs(planet.sideralRotation).toFixed(1)} hours`;
        if (planetMoons)
          planetMoons.innerHTML = planet.moons ? planet.moons.length : 0;
        if (planetGravity)
          planetGravity.innerHTML = `${planet.gravity.toFixed(2)} m/s²`;

        if (planetDiscovery) {
          planetDiscovery.innerHTML =
            planet.discoveredBy || 'Known since antiquity';
        }
        if (planetDiscoveryDate) {
          planetDiscoveryDate.innerHTML = planet.discoveryDate || 'Ancient';
        }
        if (planetBody) planetBody.innerHTML = planet.bodyType || 'Planet';

        if (planetVolume) {
          if (planet.vol && planet.vol.volValue !== undefined) {
            planetVolume.innerHTML = `${planet.vol.volValue.toFixed(2)} &times; 10<sup>${planet.vol.volExponent}</sup> km³`;
          } else {
            planetVolume.innerHTML = 'N/A';
          }
        }

        if (planetPerihelion)
          planetPerihelion.innerHTML = `${(planet.perihelion / 1000000).toFixed(1)}M km`;
        if (planetAphelion)
          planetAphelion.innerHTML = `${(planet.aphelion / 1000000).toFixed(1)}M km`;
        if (planetEccentricity)
          planetEccentricity.innerHTML = planet.eccentricity;
        if (planetInclination)
          planetInclination.innerHTML = `${planet.inclination.toFixed(2)}&deg;`;
        if (planetAxial)
          planetAxial.innerHTML = `${planet.axialTilt.toFixed(2)}&deg;`;
        if (planetTemp)
          planetTemp.innerHTML = `${Math.round(planet.avgTemp - 273)}&deg;C`;
        if (planetEscape)
          planetEscape.innerHTML = `${(planet.escape / 1000).toFixed(1)} km/s`;

        //  Update Quick Facts
        const englishId = planet.englishName.toLowerCase();
        const facts = planetFactsMap[englishId] || [];
        const planetFactsUl = document.getElementById('planet-facts');
        if (planetFactsUl && facts.length > 0) {
          planetFactsUl.innerHTML = facts
            .map(
              (fact) => `
            <li class="flex items-start">
              <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
              <span class="text-slate-300">${fact}</span>
            </li>
          `,
            )
            .join('');
        }
      }

      document.querySelectorAll('.planet-card').forEach((card) => {
        card.addEventListener('click', () => {
          const englishId = card.dataset.planetId;
          const apiId = planetIdMap[englishId];
          const planet = allPlanets.find((p) => p.id === apiId);
          if (planet) fillPlanetDetails(planet);
        });
      });

      //  clicks on comparison table rows
      document
        .querySelectorAll('#planet-comparison-tbody tr')
        .forEach((row) => {
          row.addEventListener('click', () => {
            const nameSpan = row.querySelector('td span');
            if (nameSpan) {
              const planetName = nameSpan.textContent.trim().toLowerCase();
              const apiId = planetIdMap[planetName];
              const planet = allPlanets.find((p) => p.id === apiId);
              if (planet) {
                fillPlanetDetails(planet);

                const grid = document.getElementById('planets-grid');
                if (grid)
                  grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }
            }
          });
          row.style.cursor = 'pointer';
        });

      // Show Earth by default
      const earth = allPlanets.find((p) => p.id === 'terre');
      if (earth) fillPlanetDetails(earth);
    })
    .catch((error) => console.error('Error fetching planets:', error));
}

getAllPlanets();
