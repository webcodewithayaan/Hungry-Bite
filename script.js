/**
 * ==========================================================================
 * HUNGRY BITE - PREMIUM CORE APPLICATION JAVASCRIPT CONTROLLER ENGINE
 * Architecture Type: Pure Vanilla WebGL + DOM Micro-State Engine
 * Production Version: 2026.1.0
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Core Global Mock Data Array Architecture for the Dynamic Restaurant Menu System
    const MENU_DATABASE = [
        {
            id: "b1",
            title: "Truffle Gold Burger",
            category: "burgers",
            price: 18.99,
            desc: "Aged Wagyu patty infused with white truffle oil layers, topped with melted Gruyère cheese and genuine 24k edible gold leaf sheets.",
            img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "b2",
            title: "Smoked Charcoal Stack",
            category: "burgers",
            price: 15.49,
            desc: "Double flame-grilled Angus beef steak, charcoal brioche buns, house-secret smoked chipotle glaze, and crispy artisanal onion rings.",
            img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "p1",
            title: "Burrata Pesto Pizza",
            category: "pizza",
            price: 22.00,
            desc: "Slow-fermented sourdough crust base layered with rich Sicilian sun-ripened tomato extract, creamy organic burrata core, and fresh pesto lines.",
            img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "p2",
            title: "Diavola Dolce Fire",
            category: "pizza",
            price: 19.50,
            desc: "Artisanal spicy Calabrian salami crust configuration, fresh house mozzarella, hot honey drizzles, and crushed volcanic pepper flakes.",
            img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "pa1",
            title: "Salmon Caviar Fettuccine",
            category: "pasta",
            price: 26.00,
            desc: "Hand-rolled egg yolk fettuccine tossed gently in a velvet saffron white wine reductions broth, crowned with premium Baltic salmon cubes & caviar roe.",
            img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "pa2",
            title: "Truffle Mushroom Gnocchi",
            category: "pasta",
            price: 21.00,
            desc: "Pillowy wild-potato gnocchi, roasted forest chanterelles, rich parmigiano reggiano foam emulsion, and micro-shaved black summer truffles.",
            img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "d1",
            title: "Old Fashioned Smoked Gold",
            category: "drinks",
            price: 12.00,
            desc: "Barrel-aged non-alcoholic botanicals extraction mist, cold-smoked with applewood chips inside custom crystal containers, served over crystal clear ice.",
            img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "d2",
            title: "Saffron Rose Elixir",
            category: "drinks",
            price: 9.50,
            desc: "Pressed organic white grape base infused with premium Kashmiri saffron filaments, natural Bulgarian rose water distillations, and carbonated sparkle.",
            img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "de1",
            title: "Saffron Glazed Mousse Donut",
            category: "desserts",
            price: 11.00,
            desc: "Light cloud-texture pastry ring dipped in thick caramelized saffron luxury glaze, filled internally with Madagascar vanilla bean bean mousse fill.",
            img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80"
        },
        {
            id: "de2",
            title: "Lava Obsidian Fondant",
            category: "desserts",
            price: 14.00,
            desc: "Dark Belgian cocoa 85% solid structure with a molten hot core pool that flows fluidly upon spoon insertion. Served with organic sweet milk cream.",
            img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
        }
    ];

    // State Variables Controller Array
    let shoppingCartItemsCount = 0;
    let currentActiveCategoryFilter = "all";
    let activeSearchStringQuery = "";

    /* ==========================================================================
       1. STAGE PRELOADER TERMINATION LIFECYCLE
       ========================================================================== */
    const preloaderElement = document.getElementById('preloader');
    if (preloaderElement) {
        window.addEventListener('load', () => {
            gsap.to(preloaderElement, {
                opacity: 0,
                duration: 0.8,
                delay: 0.5,
                ease: "power2.out",
                onComplete: () => {
                    preloaderElement.style.display = 'none';
                    // Trigger intro animations for the hero segment elements safely via GSAP
                    animateHeroSectionArrival();
                }
            });
        });
        
        // Backup safety system trigger in case asset loading takes too long
        setTimeout(() => {
            if (preloaderElement.style.display !== 'none') {
                preloaderElement.style.display = 'none';
            }
        }, 4000);
    }

    function animateHeroSectionArrival() {
        if (typeof gsap !== 'undefined') {
            gsap.from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" });
            gsap.from('.hero-title', { opacity: 0, y: 35, duration: 0.9, delay: 0.2, ease: "power4.out" });
            gsap.from('.hero-desc', { opacity: 0, y: 25, duration: 0.8, delay: 0.4, ease: "power3.out" });
            gsap.from('.hero-buttons', { opacity: 0, y: 15, duration: 0.6, delay: 0.6, ease: "power2.out" });
            gsap.from('header', { opacity: 0, y: -20, duration: 0.8, delay: 0.2, ease: "power3.out" });
        }
    }


    /* ==========================================================================
       2. THREE.JS 3D WEBGL GRAPHICS BACKGROUND SYSTEM CORE
       ========================================================================== */
    const initializeWebGLBackgroundEngine = () => {
        const webglCanvasElement = document.getElementById('webgl-canvas');
        if (!webglCanvasElement || typeof THREE === 'undefined') return;

        // 3D Scene Setup Configuration
        const scene3DInstance = new THREE.Scene();
        
        // Perspective Camera Setup Matrix
        const camera3DInstance = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera3DInstance.position.z = 5;

        // WebGL Core Vector Renderer Configuration
        const webglRendererInstance = new THREE.WebGLRenderer({
            canvas: webglCanvasElement,
            antialias: true,
            alpha: true // Retains transparent alpha pipeline tracking for target CSS dark background overlays
        });
        webglRendererInstance.setSize(window.innerWidth, window.innerHeight);
        webglRendererInstance.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Creating Luxurious Floating Geometric Floating Particles Matrix
        const particleGeometryConfiguration = new THREE.BufferGeometry();
        const particlesCountTarget = 180;
        const particleCoordinatesArray = new Float32Array(particlesCountTarget * 3);

        for (let i = 0; i < particlesCountTarget * 3; i++) {
            // Distribute points calculated symmetrically around viewport space bounds
            particleCoordinatesArray[i] = (Math.random() - 0.5) * 12;
        }

        particleGeometryConfiguration.setAttribute('position', new THREE.BufferAttribute(particleCoordinatesArray, 3));

        // Stylizing Floating Dust Layers using Gold/Orange Hybrid Properties
        const particleMaterialConfiguration = new THREE.PointsMaterial({
            size: 0.035,
            color: new THREE.Color('#faa307'), // Accent Luxury Metallic Gold
            transparent: true,
            opacity: 0.45,
            blending: THREE.AdditiveBlending
        });

        const particlesCloudMesh = new THREE.Points(particleGeometryConfiguration, particleMaterialConfiguration);
        scene3DInstance.add(particlesCloudMesh);

        // Add an elegant ambient secondary ring geometry structure to simulate high-end depth vectors
        const backgroundRingGeometry = new THREE.RingGeometry(2, 2.05, 32);
        const backgroundRingMaterial = new THREE.MeshBasicMaterial({
            color: new THREE.Color('#e85d04'), // Rich Fire Orange Accent
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.03
        });
        const premiumRingMesh = new THREE.Mesh(backgroundRingGeometry, backgroundRingMaterial);
        premiumRingMesh.position.set(2, 0, -2);
        scene3DInstance.add(premiumRingMesh);

        // Responsive Resizing Viewport Vector Listener Handler
        window.addEventListener('resize', () => {
            camera3DInstance.aspect = window.innerWidth / window.innerHeight;
            camera3DInstance.updateProjectionMatrix();
            webglRendererInstance.setSize(window.innerWidth, window.innerHeight);
            webglRendererInstance.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });

        // Interactive Mouse Movement Parallax Position Shift Core Engine
        let mouseTrackerX = 0;
        let mouseTrackerY = 0;
        
        window.addEventListener('mousemove', (event) => {
            mouseTrackerX = (event.clientX / window.innerWidth) - 0.5;
            mouseTrackerY = (event.clientY / window.innerHeight) - 0.5;
        });

        // Animation Execution Frame Fluid Loop
        const systemClockTracker = new THREE.Clock();

        const animateWebGLFrame = () => {
            const calculatedElapsedTime = systemClockTracker.getElapsedTime();

            // Controlled Rotational Shifts over time
            particlesCloudMesh.rotation.y = calculatedElapsedTime * 0.025;
            particlesCloudMesh.rotation.x = calculatedElapsedTime * 0.012;
            
            premiumRingMesh.rotation.z = calculatedElapsedTime * 0.04;
            premiumRingMesh.position.y = Math.sin(calculatedElapsedTime * 0.5) * 0.15;

            // Soft Parallax Inertia Track Interpolate Calculations (Lerping mouse response)
            particlesCloudMesh.position.x += (mouseTrackerX * 0.6 - particlesCloudMesh.position.x) * 0.05;
            particlesCloudMesh.position.y += (-mouseTrackerY * 0.6 - particlesCloudMesh.position.y) * 0.05;

            webglRendererInstance.render(scene3DInstance, camera3DInstance);
            window.requestAnimationFrame(animateWebGLFrame);
        };

        animateWebGLFrame();
    };
    
    // Execute rendering systems safely
    initializeWebGLBackgroundEngine();


    /* ==========================================================================
       3. RESPONSIVE NAVIGATION MOBILE DRAWER COMPONENT INTERACTION
       ========================================================================= */
    const mobileHamburgerButtonTrigger = document.getElementById('hamburger-menu');
    const mainNavigationLinksContainer = document.querySelector('.nav-links');
    const navigationLinksIndividualList = document.querySelectorAll('.nav-links a');

    if (mobileHamburgerButtonTrigger && mainNavigationLinksContainer) {
        
        const toggleMobileMenuState = () => {
            const completeToggleState = mainNavigationLinksContainer.classList.toggle('active');
            mobileHamburgerButtonTrigger.classList.toggle('active');
            mobileHamburgerButtonTrigger.setAttribute('aria-expanded', completeToggleState);
        };

        mobileHamburgerButtonTrigger.addEventListener('click', toggleMobileMenuState);

        // Close navigation automatically upon executing selection paths on smaller layouts
        navigationLinksIndividualList.forEach(linkElementItem => {
            linkElementItem.addEventListener('click', () => {
                if (mainNavigationLinksContainer.classList.contains('active')) {
                    toggleMobileMenuState();
                }
                
                // Set explicitly active item states UI mapping structures manually on fallback links
                navigationLinksIndividualList.forEach(el => el.classList.remove('active'));
                linkElementItem.classList.add('active');
            });
        });
    }


    /* ==========================================================================
       4. FILTERABLE AND SEARCHABLE MENU ENGINE INTEGRATION RENDER LAYER
       ========================================================================== */
    const coreMenuDisplayGridContainer = document.getElementById('menu-container');
    const categorySelectorButtonsArray = document.querySelectorAll('.filter-btn');
    const searchBarInputElement = document.getElementById('menu-search');

    function renderRestaurantMenuInterfaceCardsGrid(itemsDatasetArray) {
        if (!coreMenuDisplayGridContainer) return;

        // Clear contents safely out of standard render layer context allocations
        coreMenuDisplayGridContainer.innerHTML = "";

        if (itemsDatasetArray.length === 0) {
            coreMenuDisplayGridContainer.innerHTML = `
                <div class="empty-search-alert premium-glass" style="grid-column: 1/-1; text-align: center; padding: 40px; border-style: dashed;">
                    <i class="fas fa-utensils-slash" style="font-size: 2.5rem; color: var(--primary-orange); margin-bottom: 15px; display: block;"></i>
                    <h4>No Premium Specialties Found</h4>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 5px;">Refine your search criteria keywords or toggle selection channels.</p>
                </div>
            `;
            return;
        }

        // Loop array execution sets
        itemsDatasetArray.forEach((itemObj) => {
            const processedHTMLCardMarkupStructure = `
                <article class="food-card" data-id="${itemObj.id}">
                    <div class="food-card-inner premium-glass">
                        <div class="food-img-holder">
                            <img src="${itemObj.img}" alt="${itemObj.title}" loading="lazy">
                        </div>
                        <h4>${itemObj.title}</h4>
                        <p class="food-desc">${itemObj.desc}</p>
                        <div class="food-meta">
                            <span class="food-price">$${itemObj.price.toFixed(2)}</span>
                            <button class="add-cart-btn" aria-label="Add ${itemObj.title} to purchase container cart pipeline" data-action="add-to-cart">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </article>
            `;
            coreMenuDisplayGridContainer.insertAdjacentHTML('beforeend', processedHTMLCardMarkupStructure);
        });

        // Re-bind click listeners across newly rendered cart elements smoothly
        attachCartAdditionActionListeners();
    }

    function filterAndExecuteMenuSearchPipelineProcessing() {
        const structuralFilteredOutputResultArray = MENU_DATABASE.filter(item => {
            const matchesCategoryCriteria = (currentActiveCategoryFilter === "all" || item.category === currentActiveCategoryFilter);
            const matchesTextSearchQueries = item.title.toLowerCase().includes(activeSearchStringQuery.toLowerCase()) || 
                                              item.desc.toLowerCase().includes(activeSearchStringQuery.toLowerCase());
            return matchesCategoryCriteria && matchesTextSearchQueries;
        });
        
        renderRestaurantMenuInterfaceCardsGrid(structuralFilteredOutputResultArray);
    }

    // Bind Filter Category Selection Switch Controls
    categorySelectorButtonsArray.forEach(btnElementTrigger => {
        btnElementTrigger.addEventListener('click', (event) => {
            categorySelectorButtonsArray.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            currentActiveCategoryFilter = event.target.getAttribute('data-category');
            filterAndExecuteMenuSearchPipelineProcessing();
        });
    });

    // Search Keydown Processing Listener Event
    if (searchBarInputElement) {
        searchBarInputElement.addEventListener('input', (event) => {
            activeSearchStringQuery = event.target.value.trim();
            filterAndExecuteMenuSearchPipelineProcessing();
        });
    }

    // Initial Database Matrix Mounting Sequence
    renderRestaurantMenuInterfaceCardsGrid(MENU_DATABASE);


    /* ==========================================================================
       5. DYNAMIC CASHOUT SHOPPING CART NOTIFICATION VALUE SYSTEM MOCKUP
       ========================================================================== */
    function attachCartAdditionActionListeners() {
        const cartSelectionAdditionTriggers = document.querySelectorAll('[data-action="add-to-cart"]');
        const cartDisplayCountBadgeElement = document.getElementById('cart-count');

        cartSelectionAdditionTriggers.forEach(btn => {
            // Remove older references completely to isolate memory leaks
            btn.removeEventListener('click', handleCartClickEventProcess);
            btn.addEventListener('click', handleCartClickEventProcess);
        });

        function handleCartClickEventProcess(event) {
            shoppingCartItemsCount++;
            if (cartDisplayCountBadgeElement) {
                cartDisplayCountBadgeElement.innerText = shoppingCartItemsCount;
                
                // Add tiny scale pop-up highlight effect utilizing micro GSAP transformations
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(cartDisplayCountBadgeElement, 
                        { scale: 0.6 }, 
                        { scale: 1, duration: 0.3, ease: "back.out(2.5)" }
                    );
                }
            }
            
            // Premium Feedback Alert
            const targetedCardHeadingNode = event.target.closest('.food-card-inner').querySelector('h4');
            if (targetedCardHeadingNode) {
                console.log(`System Log: Added [${targetedCardHeadingNode.innerText}] successfully to transaction processing cache.`);
            }
        }
    }


    /* ==========================================================================
       6. 3D PLATTER HORIZONTAL DRAG SHOWCASE INTERACTIVE CAROUSEL MOTOR LOGIC
       ========================================================================== */
    const horizontalCarouselTrackElement = document.getElementById('carousel-track');
    const slideDirectionNavigationNextBtn = document.querySelector('.next-btn');
    const slideDirectionNavigationPrevBtn = document.querySelector('.prev-btn');

    if (horizontalCarouselTrackElement) {
        let isTrackCurrentlyBeingDraggedPointer = false;
        let originalStartingDragCoordinatesX = 0;
        let cumulativeCalculatedScrollLeftOffset = 0;
        let targetVelocityTranslateShiftX = 0;
        
        // Track Slider Limits Configuration variables
        const maxScrollTrackExpansionThreshold = () => horizontalCarouselTrackElement.scrollWidth - horizontalCarouselTrackElement.parentElement.offsetWidth;

        // Standard Navigation Ring Click Core Translators
        if (slideDirectionNavigationNextBtn && slideDirectionNavigationPrevBtn) {
            slideDirectionNavigationNextBtn.addEventListener('click', () => {
                targetVelocityTranslateShiftX -= 320; // Proportional width mapping to elements array bounds
                if (targetVelocityTranslateShiftX < -maxScrollTrackExpansionThreshold()) targetVelocityTranslateShiftX = -maxScrollTrackExpansionThreshold();
                applyHorizontalTrackTransformPositionMatrix();
            });

            slideDirectionNavigationPrevBtn.addEventListener('click', () => {
                targetVelocityTranslateShiftX += 320;
                if (targetVelocityTranslateShiftX > 0) targetVelocityTranslateShiftX = 0;
                applyHorizontalTrackTransformPositionMatrix();
            });
        }

        function applyHorizontalTrackTransformPositionMatrix() {
            horizontalCarouselTrackElement.style.transform = `translateX(${targetVelocityTranslateShiftX}px)`;
        }

        // Pointer Drag Events Setup
        horizontalCarouselTrackElement.addEventListener('mousedown', (e) => {
            isTrackCurrentlyBeingDraggedPointer = true;
            horizontalCarouselTrackElement.style.transition = 'none'; // Lock default easing profiles while active vector manipulation takes focus
            originalStartingDragCoordinatesX = e.pageX - horizontalCarouselTrackElement.offsetLeft;
            cumulativeCalculatedScrollLeftOffset = targetVelocityTranslateShiftX;
        });

        window.addEventListener('mouseup', () => {
            if (!isTrackCurrentlyBeingDraggedPointer) return;
            isTrackCurrentlyBeingDraggedPointer = false;
            horizontalCarouselTrackElement.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            
            // Constrain positions to viewport layout borders cleanly on let-go operations
            if (targetVelocityTranslateShiftX > 0) targetVelocityTranslateShiftX = 0;
            const absoluteEdgeBound = -maxScrollTrackExpansionThreshold();
            if (targetVelocityTranslateShiftX < absoluteEdgeBound) targetVelocityTranslateShiftX = absoluteEdgeBound;
            applyHorizontalTrackTransformPositionMatrix();
        });

        horizontalCarouselTrackElement.addEventListener('mousemove', (e) => {
            if (!isTrackCurrentlyBeingDraggedPointer) return;
            e.preventDefault();
            const pointerCurrentX = e.pageX - horizontalCarouselTrackElement.offsetLeft;
            const localizedDeltaShiftWalkX = (pointerCurrentX - originalStartingDragCoordinatesX) * 1.2; // Speed scaler multiplier
            targetVelocityTranslateShiftX = cumulativeCalculatedScrollLeftOffset + localizedDeltaShiftWalkX;
            horizontalCarouselTrackElement.style.transform = `translateX(${targetVelocityTranslateShiftX}px)`;
        });
    }


    /* ==========================================================================
       7. HIGH-END TESTIMONIAL COMPONENT MOTOR ENGINE CONSOLE SLIDER
       ========================================================================== */
    const testimonialSlidesCollection = document.querySelectorAll('.review-slide');
    const systemSliderControlDotsContainer = document.getElementById('slider-dots');
    let currentActiveReviewIndexPointer = 0;
    let autoPlayReviewIntervalSchedulerTimer = null;

    if (testimonialSlidesCollection.length > 0 && systemSliderControlDotsContainer) {
        
        // Populate navigation bullets dynamically matching elements structure count metrics
        testimonialSlidesCollection.forEach((_, indicesMapIndex) => {
            const structuralBulletDotElement = document.createElement('div');
            structuralBulletDotElement.classList.add('dot');
            if (indicesMapIndex === 0) structuralBulletDotElement.classList.add('active');
            structuralBulletDotElement.setAttribute('data-target-slide', indicesMapIndex);
            systemSliderControlDotsContainer.appendChild(structuralBulletDotElement);
        });

        const activeSelectionBulletsCollection = document.querySelectorAll('.slider-dots .dot');

        function synchronizeReviewSliderDisplayFrames(targetDestinationIndex) {
            testimonialSlidesCollection.forEach(slideNode => slideNode.classList.remove('active'));
            activeSelectionBulletsCollection.forEach(dotNode => dotNode.classList.remove('active'));

            testimonialSlidesCollection[targetDestinationIndex].classList.add('active');
            activeSelectionBulletsCollection[targetDestinationIndex].classList.add('active');
            currentActiveReviewIndexPointer = targetDestinationIndex;
        }

        activeSelectionBulletsCollection.forEach(dotButtonTrigger => {
            dotButtonTrigger.addEventListener('click', (e) => {
                const requestedTargetIndex = parseInt(e.target.getAttribute('data-target-slide'), 10);
                synchronizeReviewSliderDisplayFrames(requestedTargetIndex);
                resetReviewAutoPlayEngineLifecycle(); // Restart schedule timer lifecycle on physical configuration adjustments
            });
        });

        function launchReviewAutoPlayScheduleEngine() {
            autoPlayReviewIntervalSchedulerTimer = setInterval(() => {
                let forecastedNextIndex = currentActiveReviewIndexPointer + 1;
                if (forecastedNextIndex >= testimonialSlidesCollection.length) forecastedNextIndex = 0;
                synchronizeReviewSliderDisplayFrames(forecastedNextIndex);
            }, 6000); // 6-Second slide display persistence thresholds
        }

        function resetReviewAutoPlayEngineLifecycle() {
            if (autoPlayReviewIntervalSchedulerTimer) clearInterval(autoPlayReviewIntervalSchedulerTimer);
            launchReviewAutoPlayScheduleEngine();
        }

        // Initialize Slider Threading Loops
        launchReviewAutoPlayScheduleEngine();
    }


    /* ==========================================================================
       8. ANIMATED COUNTERS STATISTICS RUNNER ENGINE METHOD
       ========================================================================== */
    const statsCounterElementsCollection = document.querySelectorAll('.stat-number');
    
    const triggerNumericalCounterIncrementRoll = (elementTargetNode) => {
        const configurationTargetValue = parseInt(elementTargetNode.getAttribute('data-target'), 10);
        let currentIteratedCounterStartValue = 0;
        const totalDurationSettleWindow = 2000; // 2 Seconds absolute frame limit targets
        const frameRefreshRateStepInterval = Math.ceil(configurationTargetValue / (totalDurationSettleWindow / 30));

        const incrementationExecutionTimer = setInterval(() => {
            currentIteratedCounterStartValue += frameRefreshRateStepInterval;
            if (currentIteratedCounterStartValue >= configurationTargetValue) {
                elementTargetNode.innerText = configurationTargetValue.toLocaleString() + "+";
                clearInterval(incrementationExecutionTimer);
            } else {
                elementTargetNode.innerText = currentIteratedCounterStartValue.toLocaleString() + "+";
            }
        }, 30);
    };

    // Utilizing classic simple Intersection Observer API layers for premium scrolling execution detection benchmarks
    if ('IntersectionObserver' in window && statsCounterElementsCollection.length > 0) {
        const structuralCounterObserverMatrix = new IntersectionObserver((observedEntriesList, observerHandle) => {
            observedEntriesList.forEach(entryItem => {
                if (entryItem.isIntersecting) {
                    triggerNumericalCounterIncrementRoll(entryItem.target);
                    observerHandle.unobserve(entryItem.target); // Kill reference checks after success fires once
                }
            });
        }, { threshold: 0.6 });

        statsCounterElementsCollection.forEach(statNodeItem => structuralCounterObserverMatrix.observe(statNodeItem));
    } else {
        // Fallback executing instantly if layout context environments lack support tracking profiles
        statsCounterElementsCollection.forEach(node => triggerNumericalCounterIncrementRoll(node));
    }


    /* ==========================================================================
       9. FORM VALIDATION RUNTIME CONSOLE CONTROLLER ENGINE
       ========================================================================== */
    const hostDeskReservationFormElement = document.getElementById('restaurant-contact-form');

    if (hostDeskReservationFormElement) {
        hostDeskReservationFormElement.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop standard un-sanitized browser dispatch loops
            
            let isFormPayloadCleanlyValidated = true;
            const clientInputElementFullName = document.getElementById('form-name');
            const clientInputElementEmail = document.getElementById('form-email');
            const clientSelectElementGuests = document.getElementById('form-guests');

            // 1. Validation Logic: Full Name Checking
            if (!clientInputElementFullName.value.trim()) {
                markInputFieldValidationStateInvalid(clientInputElementFullName);
                isFormPayloadCleanlyValidated = false;
            } else {
                clearInputFieldValidationStateInvalid(clientInputElementFullName);
            }

            // 2. Validation Logic: Email Matrix Assessment Structure
            const standardizedEmailVerificationRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!standardizedEmailVerificationRegexPattern.test(clientInputElementEmail.value.trim())) {
                markInputFieldValidationStateInvalid(clientInputElementEmail);
                isFormPayloadCleanlyValidated = false;
            } else {
                clearInputFieldValidationStateInvalid(clientInputElementEmail);
            }

            // 3. Validation Logic: Configuration Profile Setup Matching Options
            if (!clientSelectElementGuests.value) {
                markInputFieldValidationStateInvalid(clientSelectElementGuests);
                isFormPayloadCleanlyValidated = false;
            } else {
                clearInputFieldValidationStateInvalid(clientSelectElementGuests);
            }

            // Processing successful form payload deliveries securely
            if (isFormPayloadCleanlyValidated) {
                const submissionTriggerBtn = hostDeskReservationFormElement.querySelector('.submission-trigger');
                if (submissionTriggerBtn) {
                    submissionTriggerBtn.disabled = true;
                    submissionTriggerBtn.innerHTML = `<span><i class="fas fa-spinner fa-spin"></i> Registering Space...</span>`;
                }

                // Simulate secure asynchronous networking pipeline wait states
                setTimeout(() => {
                    alert(`Privilege Confirmed! Your Luxury Table Allocation Request has been compiled successfully. Our Host Concierge will dispatch a digital confirmation voucher to [${clientInputElementEmail.value.toLowerCase().trim()}] shortly.`);
                    hostDeskReservationFormElement.reset();
                    if (submissionTriggerBtn) {
                        submissionTriggerBtn.disabled = false;
                        submissionTriggerBtn.innerHTML = `<span>Send Reservation Request</span>`;
                    }
                }, 1800);
            }
        });

        function markInputFieldValidationStateInvalid(targetInputNodeDOM) {
            targetInputNodeDOM.closest('.form-group').classList.add('invalid');
        }

        function clearInputFieldValidationStateInvalid(targetInputNodeDOM) {
            targetInputNodeDOM.closest('.form-group').classList.remove('invalid');
        }
    }

});