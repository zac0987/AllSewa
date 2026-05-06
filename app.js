const app = {
    state: {
        currentUser: null, // null, 'user', or 'admin'
        currentView: 'home', // 'home' or 'service-details'
        currentServiceId: null,
        services: [
            {
                id: 's1',
                name: 'Electrician',
                desc: 'Expert electrical repairs and installations',
                icon: 'lightning',
                imageUrl: 'https://gacservices.com/wp-content/uploads/2018/01/electrician-working-on-electrical-panel-circuit-breaker-box.jpg',
                subServices: [
                    { name: 'Insert Light', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2022/8/PB/ZJ/YF/47152336/red-led-strip-light-500x500.jpg' },
                    { name: 'Fan Installation', imageUrl: 'https://i.pinimg.com/736x/b9/11/44/b911449fa17bf13be4224b9002f3ec41.jpg' },
                    { name: 'TV Mounting', imageUrl: 'https://www.lg.com/lk/images/microsite/tv-buying-guide/microsite-buying-guide-2025-ai-tv-01-feature-kv-m.jpg' }
                ]
            },
            {
                id: 's2',
                name: 'Plumbing',
                desc: 'Fix leaks, install pipes and fixtures',
                icon: 'drop',
                imageUrl: 'https://gsmplumbing.com.au/wp-content/uploads/bb-plugin/cache/Depositphotos_207274982_l-2015-1024x682-landscape-1cae64cc572dc89f45767a286027047c-601cdb3faee63.jpg',
                subServices: [
                    { name: 'Toilet Maintenance', imageUrl: 'https://www.contemporaryplumbing.com.au/wp-content/uploads/2024/08/plumber-doing-toilet-replacement_MED.jpg' },
                    { name: 'Pipe Change', imageUrl: 'https://emergencyplumbernearme.co.uk/wp-content/uploads/2021/10/fix-burst-pipe.jpg' },
                    { name: 'Leak Fixing', imageUrl: 'https://goldcoastplumbingexperts.com.au/wp-content/uploads/2023/09/water-bursting-from-main-1080x675-optimized.jpg' }
                ]
            },
            {
                id: 's3',
                name: 'Cleaning',
                desc: 'Deep home cleaning and sanitation',
                icon: 'sparkle',
                imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=150&h=150&fit=crop',
                subServices: [
                    { name: 'Room Clean', imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=150&h=150&fit=crop' },
                    { name: 'Wash Dishes', imageUrl: 'https://i.ytimg.com/vi/fRS3v2DId4w/maxresdefault.jpg' },
                    { name: 'Bathroom Clean', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=150&h=150&fit=crop' }
                ]
            }
        ],
        members: {
            's1': [
                { id: 'm1', name: 'James Smith', phone: '+1 555-0100', exp: 8, rating: 4.8 },
                { id: 'm2', name: 'Michael Brown', phone: '+1 555-0101', exp: 5, rating: 4.6 }
            ],
            's2': [
                { id: 'm3', name: 'Robert Johnson', phone: '+1 555-0200', exp: 12, rating: 4.9 }
            ],
            's3': []
        }
    },

    init() {
        this.renderNavbar();
        this.renderView();
    },

    // Navigation & Routing
    navigate(view, serviceId = null) {
        this.state.currentView = view;
        this.state.currentServiceId = serviceId;
        this.renderView();
        window.scrollTo(0, 0);
    },

    renderView() {
        const appContent = document.getElementById('app-content');
        appContent.innerHTML = '';

        if (this.state.currentView === 'home') {
            const template = document.getElementById('home-template');
            appContent.appendChild(template.content.cloneNode(true));
            this.renderServices();
        } else if (this.state.currentView === 'service-details') {
            const template = document.getElementById('service-details-template');
            appContent.appendChild(template.content.cloneNode(true));
            this.renderServiceDetails();
        }

        this.applyPermissions();
    },

    // Auth & Permissions
    login(role) {
        this.state.currentUser = role;
        this.renderNavbar();
        this.applyPermissions();
        this.renderView(); // Re-render to update member contacts
    },

    logout() {
        this.state.currentUser = null;
        this.renderNavbar();
        this.applyPermissions();
        this.renderView();
    },

    renderNavbar() {
        const userProfile = document.getElementById('user-profile');
        const loginButtons = document.getElementById('login-buttons');
        const greeting = document.getElementById('user-greeting');

        if (this.state.currentUser) {
            userProfile.classList.remove('hidden');
            loginButtons.classList.add('hidden');
            greeting.textContent = `Hi, ${this.state.currentUser === 'admin' ? 'Admin' : 'User'}`;
        } else {
            userProfile.classList.add('hidden');
            loginButtons.classList.remove('hidden');
        }
    },

    applyPermissions() {
        const adminElements = document.querySelectorAll('.admin-only');
        adminElements.forEach(el => {
            if (this.state.currentUser === 'admin') {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
    },

    // Services Rendering
    renderServices() {
        const grid = document.getElementById('services-grid');
        if (!grid) return;

        grid.innerHTML = '';
        this.state.services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.onclick = () => this.navigate('service-details', service.id);
            card.innerHTML = `
                <div class="service-icon">
                    ${service.imageUrl ? `<img src="${service.imageUrl}" alt="${service.name}" class="service-image-logo">` : `<i class="ph ph-${service.icon}"></i>`}
                </div>
                <h3>${service.name}</h3>
                <p>${service.desc}</p>
            `;
            grid.appendChild(card);
        });
    },

    renderServiceDetails() {
        const service = this.state.services.find(s => s.id === this.state.currentServiceId);
        if (!service) {
            this.navigate('home');
            return;
        }

        document.getElementById('detail-service-name').textContent = service.name;
        document.getElementById('detail-service-desc').textContent = service.desc;
        const iconContainer = document.querySelector('.service-icon-large');
        if (service.imageUrl) {
            iconContainer.innerHTML = `<img src="${service.imageUrl}" alt="${service.name}" class="service-image-logo-large">`;
        } else {
            iconContainer.innerHTML = `<i class="ph ph-${service.icon}"></i>`;
        }

        const subServicesList = document.getElementById('sub-services-list');
        if (subServicesList) {
            subServicesList.innerHTML = '';
            const subServices = service.subServices || [];
            if (subServices.length === 0) {
                subServicesList.innerHTML = '<p class="text-muted" style="color: var(--text-muted)">No specific tasks listed yet.</p>';
            } else {
                subServices.forEach(sub => {
                    const pill = document.createElement('div');
                    pill.className = 'sub-service-pill';
                    if (typeof sub === 'string') {
                        pill.innerHTML = `<i class="ph ph-check-circle"></i> <span>${sub}</span>`;
                    } else {
                        pill.innerHTML = `
                            <div class="sub-img-container">
                                <img src="${sub.imageUrl}" alt="${sub.name}" class="sub-service-img">
                            </div>
                            <span>${sub.name}</span>
                        `;
                    }
                    subServicesList.appendChild(pill);
                });
            }
        }

        const membersList = document.getElementById('members-list');
        membersList.innerHTML = '';

        const members = this.state.members[service.id] || [];

        if (members.length === 0) {
            membersList.innerHTML = '<p class="text-muted" style="color: var(--text-muted)">No professionals available for this service yet.</p>';
            return;
        }

        members.forEach(member => {
            const card = document.createElement('div');
            card.className = 'member-card';

            // Determine contact visibility
            let contactHtml = '';
            if (this.state.currentUser === 'admin') {
                contactHtml = `
                    <div class="member-contact">
                        <i class="ph-fill ph-phone"></i> ${member.phone}
                    </div>
                `;
            } else {
                contactHtml = `
                    <div class="hidden-contact">
                        <i class="ph ph-lock-key"></i> Contact hidden (Admin only)
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="member-header">
                    <div class="member-avatar">
                        <i class="ph-fill ph-user"></i>
                    </div>
                    <div class="member-info">
                        <h4>${member.name}</h4>
                        <div class="member-rating">
                            <i class="ph-fill ph-star"></i> ${member.rating} <span>(120+ jobs)</span>
                        </div>
                    </div>
                </div>
                <div class="member-stats">
                    <div class="stat">
                        <span class="stat-label">Experience</span>
                        <span class="stat-value">${member.exp} yrs</span>
                    </div>
                </div>
                ${contactHtml}
            `;
            membersList.appendChild(card);
        });
    },

    // Modals & Actions
    showAddServiceModal() {
        if (this.state.currentUser !== 'admin') return;
        document.getElementById('new-service-name').value = '';
        document.getElementById('new-service-desc').value = '';
        document.getElementById('new-service-icon').value = '';
        document.getElementById('add-service-modal').classList.remove('hidden');
    },

    showAddMemberModal() {
        if (this.state.currentUser !== 'admin') return;
        document.getElementById('new-member-name').value = '';
        document.getElementById('new-member-phone').value = '';
        document.getElementById('new-member-exp').value = '';
        document.getElementById('new-member-rating').value = '';
        document.getElementById('add-member-modal').classList.remove('hidden');
    },

    closeModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
    },

    addService() {
        const name = document.getElementById('new-service-name').value.trim();
        const desc = document.getElementById('new-service-desc').value.trim();
        let icon = document.getElementById('new-service-icon').value.trim();

        if (!name || !desc) {
            alert('Please fill in all fields');
            return;
        }

        if (!icon) icon = 'wrench';

        const newId = 's' + (this.state.services.length + 1);
        this.state.services.push({ id: newId, name, desc, icon, imageUrl: '', subServices: [] });
        this.state.members[newId] = [];

        this.closeModal('add-service-modal');
        this.renderServices();
    },

    addMember() {
        const name = document.getElementById('new-member-name').value.trim();
        const phone = document.getElementById('new-member-phone').value.trim();
        const exp = document.getElementById('new-member-exp').value.trim();
        const rating = document.getElementById('new-member-rating').value.trim();

        if (!name || !phone) {
            alert('Name and Phone are required');
            return;
        }

        const member = {
            id: 'm' + Date.now(),
            name,
            phone,
            exp: parseInt(exp) || 0,
            rating: parseFloat(rating) || 5.0
        };

        this.state.members[this.state.currentServiceId].push(member);

        this.closeModal('add-member-modal');
        this.renderServiceDetails();
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
