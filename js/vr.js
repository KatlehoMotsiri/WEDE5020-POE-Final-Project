// CAMERA POSITIONS FOR EACH ZONE
const teleportPoints = {
    'Entrance': { x: 0, y: 1.6, z: 1 },
    'Makeup and Lash zone': { x: -2, y: 1.6, z: 0 },
    'Manicure zone': { x: -4, y: 1.6, z: -2 },
    'Pedi zone': { x: -6, y: 1.6, z: -2 },
    'Massage zone': { x: 2, y: 1.6, z: -3 }
};

const serviceDetails = {
    'Entrance': { title: 'Welcome Desk', description: 'Check-in and consultation area.' },
    'Wall': { title: 'Service Menu Wall', description: 'Tap to view service info on the Wall.' },
    'Makeup and Lash zone': { title: 'Lash & Makeup Zone', description: 'Lash extensions, tints, and professional makeup services.' },
    'Manicure zone': { title: 'Manicure Area', description: 'Perfect place for hand and nail care.' },
    'Pedi zone': { title: 'Pedicure Station', description: 'Relaxing foot and nail treatments.' },
    'Massage zone': { title: 'Massage Room', description: 'Deep tissue and relaxation massage therapy.' }
};

// --- Menu Functions ---

function openMenu(zoneName) {
    const menuEl = document.getElementById('vrMenu');
    const titleEl = document.getElementById('zone-title');
    const descEl = document.getElementById('zone-description');
    
    const details = serviceDetails[zoneName] || { title: zoneName, description: 'Details are coming soon.' };

    titleEl.textContent = details.title;
    descEl.textContent = details.description;
    
    menuEl.classList.remove('hidden');
}

window.closeMenu = function() { // Added to window scope so onclick works
    document.getElementById('vrMenu').classList.add('hidden');
};

// --- Teleport Function ---
// Uses A-Frame's animation component for smooth movement
window.goTo = function(zone) { // Added to window scope so onclick works
    const playerEl = document.querySelector("#player");
    const pos = teleportPoints[zone];

    if (!pos) {
        console.error(`Teleport point for zone '${zone}' not found.`);
        return;
    }

    // Add/Update animation component to smoothly move the player
    playerEl.setAttribute('animation', {
        property: 'position',
        to: `${pos.x} ${pos.y} ${pos.z}`,
        dur: 800, // 0.8 seconds
        easing: 'easeInOutQuad'
    });

    // Optional: Hide menu after moving
    closeMenu();
};


// --- A-Frame Component for GLTF Model Interaction ---
AFRAME.registerComponent('salon-controls', {
    init: function () {
        const scene = this.el.object3D;
        const interactiveZones = Object.keys(serviceDetails);

        // Wait for the model to load before attempting to traverse it
        this.el.addEventListener('model-loaded', () => {
            console.log("GLTF Model loaded. Attaching event listeners to meshes.");
            
            scene.traverse(obj => {
                // Check if the object's name is one of the designated interactive zones
                if (interactiveZones.includes(obj.name)) {
                    
                    obj.el = this.el; // Store reference to A-Frame entity
                    
                    // Attach click listener to the A-Frame element
                    this.el.addEventListener('click', (evt) => {
                        
                        if (evt.detail.intersectedEl && evt.detail.intersectedEl.object3D.name === obj.name) {
                            console.log(`Model Clicked: ${obj.name}`);
                            
                            // For the 'Wall', open the information menu
                            if (obj.name === 'Wall' || obj.name === 'Wall 2') {
                                openMenu(obj.name);
                            }
                            // For other zones, initiate teleport (if they are designated as teleport targets)
                            else if (teleportPoints[obj.name]) {
                                goTo(obj.name);
                            }
                        }
                    });
                }
            });

            // Make the entire model clickable so raycasting works on the geometry
            this.el.classList.add('clickable');
        });

        this.el.addEventListener('model-error', (e) => {
            console.error('Salon Model Error:', e);
            // Display message to user if model fails to load
            const loadingEl = document.getElementById('loading');
            if (loadingEl) {
                loadingEl.textContent = 'Error: Failed to load 3D model. Check console for details (CORS or 404).';
                loadingEl.classList.remove('hidden');
            }
        });
    }
});