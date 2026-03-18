// ========================================
// STREAMFLIX — Main Application Logic
// ========================================

class StreamflixApp {
  constructor() {
    this.currentScreen = 'home';
    this.myList = JSON.parse(localStorage.getItem('streamflix_mylist') || '[]');
    this.watchHistory = JSON.parse(localStorage.getItem('streamflix_history') || '[]');
    this.searchText = '';
    this.selectedGenre = null;
    this.selectedType = null;
    this.playerInterval = null;
    this.controlsTimeout = null;
    this.playerTime = 0;
    this.playerDuration = 120;
    this.isPlaying = false;
    this.init();
  }

  init() {
    // Splash screen
    setTimeout(() => {
      const splash = document.getElementById('splash');
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 600);
    }, 2500);

    this.renderHome();
    this.setupNavigation();
    this.setupScrollDetection();
  }

  // === Navigation ===
  setupNavigation() {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const screen = item.dataset.screen;
        this.navigateTo(screen);
      });
    });
  }

  navigateTo(screen) {
    this.currentScreen = screen;
    document.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.remove('active'));
    document.querySelector(`[data-screen="${screen}"]`)?.classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    const el = document.getElementById(`screen-${screen}`);
    if (el) {
      el.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (screen === 'search') this.renderSearch();
    if (screen === 'mylist') this.renderMyList();
    if (screen === 'profile') this.renderProfile();
    if (screen === 'home') this.renderHome();
  }

  setupScrollDetection() {
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('topNav');
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }

  // === Helpers ===
  generateGradientStyle(colors) {
    return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
  }

  ratingStars(rating) {
    const stars = Math.round(rating / 2);
    let html = '';
    for (let i = 0; i < 5; i++) {
      html += `<i class="fas fa-star" style="opacity:${i < stars ? 1 : 0.3}"></i>`;
    }
    return html;
  }

  isInMyList(id) {
    return this.myList.includes(id);
  }

  toggleMyList(id) {
    if (this.myList.includes(id)) {
      this.myList = this.myList.filter(i => i !== id);
    } else {
      this.myList.unshift(id);
    }
    localStorage.setItem('streamflix_mylist', JSON.stringify(this.myList));
  }

  findContent(id) {
    if (SampleData.featured.id === id) return SampleData.featured;
    return SampleData.allContent.find(c => c.id === id);
  }

  // === HOME SCREEN ===
  renderHome() {
    const container = document.getElementById('screen-home');
    const featured = SampleData.featured;
    const rows = SampleData.getContentRows();
    const cw = SampleData.getContinueWatching();

    container.innerHTML = `
      <!-- Hero Banner -->
      <div class="hero">
        <div class="hero-backdrop">
          <div class="hero-gradient" style="background:${this.generateGradientStyle(featured.gradientColors)}">
            <i class="${featured.posterIcon} hero-icon"></i>
          </div>
          <div class="hero-overlay"></div>
        </div>
        <div class="hero-content">
          ${featured.isTrending ? `
            <div class="hero-trending">
              <i class="fas fa-chart-line"></i> TRENDING #1
            </div>
          ` : ''}
          <h1 class="hero-title">${featured.title}</h1>
          <p class="hero-subtitle">${featured.subtitle}</p>
          <div class="hero-meta">
            <span class="hero-rating"><i class="fas fa-star"></i> ${featured.rating.toFixed(1)}</span>
            <span class="meta-dot"></span>
            <span>${featured.year}</span>
            <span class="meta-dot"></span>
            <span>${featured.duration}</span>
            <span class="meta-dot"></span>
            <span class="maturity-badge">${featured.maturityRating}</span>
          </div>
          <p class="hero-genres">${featured.genres.join(' • ')}</p>
          <div class="hero-actions">
            <button class="btn-primary" onclick="app.openPlayer('${featured.id}')">
              <i class="fas fa-play"></i> Play
            </button>
            <button class="btn-secondary" onclick="app.showDetail('${featured.id}')">
              <i class="fas fa-info-circle"></i> More Info
            </button>
          </div>
        </div>
      </div>

      <!-- Continue Watching -->
      <div class="content-row" style="margin-top:var(--sp-xxxl)">
        <div class="section-header">
          <h2 class="section-title"><i class="fas fa-play-circle"></i> Continue Watching</h2>
          <span class="section-see-all">See All <i class="fas fa-chevron-right"></i></span>
        </div>
        <div class="content-scroll">
          ${cw.map(item => this.renderContinueWatchingCard(item)).join('')}
        </div>
      </div>

      <!-- Content Rows -->
      ${rows.map(row => `
        <div class="content-row">
          <div class="section-header">
            <h2 class="section-title"><i class="${row.icon}"></i> ${row.title}</h2>
            <span class="section-see-all">See All <i class="fas fa-chevron-right"></i></span>
          </div>
          <div class="content-scroll">
            ${row.items.map(item => this.renderContentCard(item)).join('')}
          </div>
        </div>
      `).join('')}

      <!-- Editor's Picks -->
      <div class="content-row">
        <div class="section-header">
          <h2 class="section-title"><i class="fas fa-star-half-stroke"></i> Editor's Picks</h2>
          <span class="section-see-all">See All <i class="fas fa-chevron-right"></i></span>
        </div>
        <div class="content-scroll">
          ${[...SampleData.allContent].sort((a, b) => b.rating - a.rating).slice(0, 5).map(item => this.renderFeaturedCard(item)).join('')}
        </div>
      </div>

      <div style="height:40px"></div>
    `;
  }

  renderContentCard(content) {
    return `
      <div class="content-card" onclick="app.showDetail('${content.id}')">
        <div class="card-poster">
          <div class="card-poster-bg" style="background:${this.generateGradientStyle(content.gradientColors)}">
            <i class="${content.posterIcon} card-poster-icon"></i>
          </div>
          <div class="card-poster-overlay"></div>
          <div class="card-badges">
            ${content.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
            ${content.is4K ? '<span class="badge badge-4k">4K</span>' : ''}
          </div>
        </div>
        <div class="card-info">
          <div class="card-title">${content.title}</div>
          <div class="card-rating">
            <span class="card-rating-stars">${this.ratingStars(content.rating)}</span>
            <span class="card-rating-value">${content.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    `;
  }

  renderContinueWatchingCard(item) {
    const c = item.content;
    return `
      <div class="cw-card" onclick="app.showDetail('${c.id}')">
        <div class="cw-poster" style="background:${this.generateGradientStyle(c.gradientColors)}">
          <i class="${c.posterIcon} cw-poster-icon"></i>
          <div class="cw-play-btn"><i class="fas fa-play"></i></div>
          ${item.episode ? `<span class="cw-episode">S1:E${item.episode}</span>` : ''}
        </div>
        <div class="cw-progress">
          <div class="cw-progress-bar" style="width:${item.progress * 100}%"></div>
        </div>
        <div class="cw-title">${c.title}</div>
        <div class="cw-watched">${Math.round(item.progress * 100)}% watched</div>
      </div>
    `;
  }

  renderFeaturedCard(content) {
    return `
      <div class="featured-card" onclick="app.showDetail('${content.id}')">
        <div class="featured-card-bg" style="background:${this.generateGradientStyle(content.gradientColors)}">
          <i class="${content.posterIcon} featured-card-icon"></i>
          <div class="featured-card-overlay"></div>
        </div>
        <div class="featured-card-content">
          <div class="featured-card-badges">
            ${content.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
            ${content.is4K ? '<span class="badge badge-4k">4K</span>' : ''}
            <span class="badge badge-type">${content.contentType.toUpperCase()}</span>
          </div>
          <div class="featured-card-title">${content.title}</div>
          <div class="featured-card-meta">
            <i class="fas fa-star" style="color:var(--accent-gold)"></i>
            <span style="color:var(--accent-gold);font-weight:600">${content.rating.toFixed(1)}</span>
            <span>•</span>
            <span>${content.genres.join(' • ')}</span>
          </div>
        </div>
      </div>
    `;
  }

  // === SEARCH SCREEN ===
  renderSearch() {
    const container = document.getElementById('screen-search');
    const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Animation', 'Documentary', 'Crime'];
    const types = ['Movie', 'Series', 'Documentary', 'Anime'];

    container.innerHTML = `
      <div class="search-screen">
        <h1 style="font-size:28px;font-weight:800;padding:var(--sp-xl);padding-bottom:0">Search</h1>
        <div class="search-bar-container">
          <div class="search-bar">
            <i class="fas fa-search"></i>
            <input type="text" id="searchInput" placeholder="Search titles, genres, actors..." value="${this.searchText}" oninput="app.onSearchInput(this.value)">
            <i class="fas fa-times-circle search-clear ${this.searchText ? 'visible' : ''}" onclick="app.clearSearch()"></i>
          </div>
        </div>
        <div class="filter-scroll" id="typeFilters">
          <button class="filter-chip ${!this.selectedType ? 'active' : ''}" onclick="app.setTypeFilter(null)">
            <i class="fas fa-th-large"></i> All
          </button>
          ${types.map(t => `
            <button class="filter-chip ${this.selectedType === t ? 'active' : ''}" onclick="app.setTypeFilter('${t}')">
              ${t}
            </button>
          `).join('')}
        </div>
        <div class="filter-scroll" id="genreFilters">
          ${genres.map(g => `
            <button class="genre-chip ${this.selectedGenre === g ? 'active' : ''}" onclick="app.setGenreFilter('${g}')">
              ${g}
            </button>
          `).join('')}
        </div>
        <div id="searchResults"></div>
      </div>
    `;
    this.updateSearchResults();
  }

  onSearchInput(val) {
    this.searchText = val;
    document.querySelector('.search-clear').classList.toggle('visible', val.length > 0);
    this.updateSearchResults();
  }

  clearSearch() {
    this.searchText = '';
    document.getElementById('searchInput').value = '';
    document.querySelector('.search-clear').classList.remove('visible');
    this.updateSearchResults();
  }

  setTypeFilter(type) {
    this.selectedType = this.selectedType === type ? null : type;
    this.renderSearch();
  }

  setGenreFilter(genre) {
    this.selectedGenre = this.selectedGenre === genre ? null : genre;
    this.renderSearch();
  }

  updateSearchResults() {
    let results = [...SampleData.allContent];
    if (this.searchText) {
      const q = this.searchText.toLowerCase();
      results = results.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.genres.some(g => g.toLowerCase().includes(q)) ||
        c.cast.some(m => m.name.toLowerCase().includes(q))
      );
    }
    if (this.selectedGenre) results = results.filter(c => c.genres.includes(this.selectedGenre));
    if (this.selectedType) results = results.filter(c => c.contentType === this.selectedType);

    const container = document.getElementById('searchResults');
    if (!container) return;

    if (results.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i class="fas fa-search"></i></div>
          <h3 class="empty-state-title">No Results</h3>
          <p class="empty-state-subtitle">Try adjusting your search or filters</p>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="search-grid">
        ${results.map(c => `
          <div class="search-result-card" onclick="app.showDetail('${c.id}')">
            <div class="search-result-poster" style="background:${this.generateGradientStyle(c.gradientColors)}">
              <i class="${c.posterIcon} search-result-poster-icon"></i>
              <div class="search-result-poster-overlay"></div>
              <div class="card-badges" style="flex-direction:row;top:auto;bottom:8px;left:8px;right:auto">
                ${c.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
                ${c.is4K ? '<span class="badge badge-4k">4K</span>' : ''}
              </div>
            </div>
            <div class="search-result-info">
              <div class="search-result-title">${c.title}</div>
              <div class="search-result-meta">
                <i class="fas fa-star"></i>
                <span class="rating-val">${c.rating.toFixed(1)}</span>
                <span>•</span>
                <span>${c.contentType}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>`;
  }

  // === DETAIL SCREEN ===
  showDetail(id) {
    const content = this.findContent(id);
    if (!content) return;

    const container = document.getElementById('screen-detail');
    const inList = this.isInMyList(id);

    container.innerHTML = `
      <div class="detail-screen">
        <div class="back-btn" onclick="app.closeDetail()" style="position:absolute;top:60px;z-index:10">
          <i class="fas fa-arrow-left"></i> Back
        </div>
        <div class="detail-hero">
          <div class="detail-hero-bg" style="background:${this.generateGradientStyle(content.gradientColors)}">
            <i class="${content.posterIcon} detail-hero-icon"></i>
          </div>
          <div class="detail-hero-overlay"></div>
          <div class="detail-hero-content">
            <div class="detail-badges">
              ${content.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
              ${content.is4K ? '<span class="badge badge-4k">4K HDR</span>' : ''}
              <span class="badge" style="background:var(--bg-elevated)">${content.maturityRating}</span>
            </div>
            <h1 class="detail-title">${content.title}</h1>
            <p class="detail-subtitle">${content.subtitle}</p>
            <div class="detail-meta">
              <span class="hero-rating"><i class="fas fa-star"></i> ${content.rating.toFixed(1)}</span>
              <span class="meta-dot"></span>
              <span>${content.year}</span>
              <span class="meta-dot"></span>
              <span>${content.duration}</span>
              <span class="meta-dot"></span>
              <span>${content.contentType}</span>
            </div>
            <div class="detail-genres">
              ${content.genres.map(g => `<span class="detail-genre-chip">${g}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="detail-body">
          <button class="detail-play-btn" onclick="app.openPlayer('${content.id}')">
            <i class="fas fa-play"></i> Play
          </button>

          <div class="detail-actions">
            <div class="detail-action-btn ${inList ? 'active' : ''}" onclick="app.toggleMyListFromDetail('${id}')">
              <i class="fas ${inList ? 'fa-heart' : 'fa-heart'}"></i>
              <span>${inList ? 'In My List' : 'My List'}</span>
            </div>
            <div class="detail-action-btn"><i class="fas fa-share-from-square"></i><span>Share</span></div>
            <div class="detail-action-btn"><i class="fas fa-download"></i><span>Download</span></div>
            <div class="detail-action-btn"><i class="fas fa-thumbs-up"></i><span>Rate</span></div>
          </div>

          <p class="detail-description collapsed" id="detailDesc">${content.description}</p>
          <div class="detail-read-more" onclick="app.toggleDescription()">Read More</div>

          <!-- Cast -->
          <div style="margin-bottom:var(--sp-xxl)">
            <div class="section-header" style="padding:0;margin-bottom:var(--sp-md)">
              <h2 class="section-title"><i class="fas fa-users"></i> Cast & Crew</h2>
            </div>
            <div class="cast-scroll" style="padding:0">
              ${content.cast.map(m => `
                <div class="cast-member">
                  <div class="cast-avatar"><i class="fas fa-user"></i></div>
                  <div class="cast-name">${m.name.split(' ')[0]}</div>
                  <div class="cast-role">${m.role}</div>
                </div>
              `).join('')}
            </div>
          </div>

          ${content.episodes ? `
            <div style="margin-bottom:var(--sp-xxl)">
              <div class="section-header" style="padding:0;margin-bottom:var(--sp-md)">
                <h2 class="section-title"><i class="fas fa-list"></i> Episodes</h2>
              </div>
              ${content.episodes.map(ep => `
                <div class="episode-row" onclick="app.openPlayer('${content.id}')">
                  <div class="episode-thumb" style="background:${this.generateGradientStyle(content.gradientColors.map(c => c + '80'))}">
                    <div class="episode-thumb-play"><i class="fas fa-play"></i></div>
                  </div>
                  <div class="episode-info">
                    <div class="episode-header">
                      <span class="episode-number">E${ep.number}</span>
                      <span class="episode-title">${ep.title}</span>
                    </div>
                    <div class="episode-desc">${ep.description}</div>
                    <div class="episode-duration">${ep.duration}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <!-- Similar -->
          <div class="content-row" style="margin:0 calc(-1 * var(--sp-xl))">
            <div class="section-header">
              <h2 class="section-title"><i class="fas fa-wand-magic-sparkles"></i> More Like This</h2>
            </div>
            <div class="content-scroll">
              ${SampleData.allContent.filter(c => c.id !== id).sort(() => Math.random() - 0.5).slice(0, 6).map(c => this.renderContentCard(c)).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Show detail screen
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    container.classList.add('active');
    window.scrollTo({ top: 0 });
  }

  closeDetail() {
    document.getElementById('screen-detail').classList.remove('active');
    document.getElementById(`screen-${this.currentScreen}`).classList.add('active');
  }

  toggleMyListFromDetail(id) {
    this.toggleMyList(id);
    this.showDetail(id);
  }

  toggleDescription() {
    const desc = document.getElementById('detailDesc');
    const btn = document.querySelector('.detail-read-more');
    desc.classList.toggle('collapsed');
    btn.textContent = desc.classList.contains('collapsed') ? 'Read More' : 'Show Less';
  }

  // === VIDEO PLAYER ===
  openPlayer(id) {
    const content = this.findContent(id);
    if (!content) return;

    const player = document.getElementById('playerScreen');
    player.dataset.contentId = id;

    document.getElementById('playerBg').style.background = this.generateGradientStyle(content.gradientColors);
    document.getElementById('playerIcon').className = content.posterIcon + ' player-video-icon';
    document.getElementById('playerTitle').textContent = content.title;
    document.getElementById('playerEpisodeInfo').textContent = content.episodes ? `S1:E1 - ${content.episodes[0].title}` : '';

    this.playerTime = 0;
    this.playerDuration = 120;
    this.isPlaying = false;

    player.classList.add('active');
    this.updatePlayerUI();

    // Simulate buffering
    document.getElementById('playerBuffering').classList.add('visible');
    setTimeout(() => {
      document.getElementById('playerBuffering').classList.remove('visible');
      this.togglePlayPause();
    }, 1500);

    this.resetControlsTimer();
  }

  closePlayer() {
    const player = document.getElementById('playerScreen');
    player.classList.remove('active');
    this.isPlaying = false;
    clearInterval(this.playerInterval);
    clearTimeout(this.controlsTimeout);
  }

  togglePlayPause() {
    this.isPlaying = !this.isPlaying;
    document.getElementById('playPauseIcon').className = this.isPlaying ? 'fas fa-pause' : 'fas fa-play';

    if (this.isPlaying) {
      this.playerInterval = setInterval(() => {
        if (this.playerTime < this.playerDuration) {
          this.playerTime++;
          this.updatePlayerUI();
        } else {
          this.isPlaying = false;
          clearInterval(this.playerInterval);
          document.getElementById('playPauseIcon').className = 'fas fa-play';
        }
      }, 1000);
    } else {
      clearInterval(this.playerInterval);
    }
  }

  seekForward() { this.playerTime = Math.min(this.playerTime + 10, this.playerDuration); this.updatePlayerUI(); }
  seekBackward() { this.playerTime = Math.max(this.playerTime - 10, 0); this.updatePlayerUI(); }

  updatePlayerUI() {
    const progress = this.playerDuration > 0 ? this.playerTime / this.playerDuration : 0;
    const buffer = Math.min(progress + 0.15, 1);

    document.getElementById('seekProgress').style.width = (progress * 100) + '%';
    document.getElementById('seekBuffer').style.width = (buffer * 100) + '%';
    document.getElementById('seekThumb').style.left = (progress * 100) + '%';
    document.getElementById('currentTime').textContent = this.formatTime(this.playerTime);
    document.getElementById('remainingTime').textContent = '-' + this.formatTime(this.playerDuration - this.playerTime);
  }

  onSeekBarClick(e) {
    const bar = document.getElementById('seekBar');
    const rect = bar.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    this.playerTime = Math.floor(progress * this.playerDuration);
    this.updatePlayerUI();
  }

  togglePlayerControls() {
    const controls = document.getElementById('playerControls');
    controls.classList.toggle('hidden');
    if (!controls.classList.contains('hidden')) this.resetControlsTimer();
  }

  resetControlsTimer() {
    clearTimeout(this.controlsTimeout);
    const controls = document.getElementById('playerControls');
    controls.classList.remove('hidden');
    this.controlsTimeout = setTimeout(() => {
      if (this.isPlaying) controls.classList.add('hidden');
    }, 4000);
  }

  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  // === MY LIST SCREEN ===
  renderMyList() {
    const container = document.getElementById('screen-mylist');
    const items = this.myList.map(id => this.findContent(id)).filter(Boolean);

    if (items.length === 0) {
      container.innerHTML = `
        <div class="mylist-screen">
          <h1 class="mylist-screen-title">My List</h1>
          <div class="empty-state" style="padding-top:80px">
            <div style="width:120px;height:120px;border-radius:50%;background:var(--bg-surface);display:flex;align-items:center;justify-content:center;margin:0 auto var(--sp-lg)">
              <i class="fas fa-heart-crack" style="font-size:44px;color:var(--text-tertiary);opacity:0.5"></i>
            </div>
            <h3 class="empty-state-title">Your List is Empty</h3>
            <p class="empty-state-subtitle">Tap ♥ on any title to add it here</p>
            <button class="btn-primary" style="margin-top:var(--sp-xxl)" onclick="app.navigateTo('search')">
              <i class="fas fa-search"></i> Browse Content
            </button>
          </div>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="mylist-screen">
        <h1 class="mylist-screen-title">My List</h1>
        <div style="padding:0 var(--sp-xl);margin-bottom:var(--sp-md)">
          <span style="font-size:13px;color:var(--text-tertiary)">${items.length} titles</span>
        </div>
        ${items.map(c => `
          <div class="mylist-item" onclick="app.showDetail('${c.id}')">
            <div class="mylist-thumb" style="background:${this.generateGradientStyle(c.gradientColors)}">
              <i class="${c.posterIcon} mylist-thumb-icon"></i>
            </div>
            <div class="mylist-info">
              <div class="mylist-title">${c.title}</div>
              <div class="mylist-meta">
                <i class="fas fa-star"></i>
                <span class="rating-val">${c.rating.toFixed(1)}</span>
                <span>•</span>
                <span>${c.duration}</span>
              </div>
            </div>
            <div class="mylist-remove-btn" onclick="event.stopPropagation();app.removeFromList('${c.id}')">
              <i class="fas fa-heart"></i>
            </div>
          </div>
        `).join('')}
        <div style="height:80px"></div>
      </div>`;
  }

  removeFromList(id) {
    this.toggleMyList(id);
    this.renderMyList();
  }

  // === PROFILE SCREEN ===
  renderProfile() {
    const container = document.getElementById('screen-profile');
    container.innerHTML = `
      <div class="profile-screen">
        <h1 class="profile-screen-title">Profile</h1>
        <div class="profile-header">
          <div class="profile-avatar"><i class="fas fa-user"></i></div>
          <div class="profile-name">Clinton</div>
          <div class="profile-tier">Premium Member</div>
          <div class="profile-since">Member since 2026</div>
        </div>

        <div class="profile-stats">
          <div class="profile-stat">
            <i class="fas fa-eye"></i>
            <span class="profile-stat-value">${this.watchHistory.length}</span>
            <span class="profile-stat-label">Watched</span>
          </div>
          <div class="profile-stat">
            <i class="fas fa-heart"></i>
            <span class="profile-stat-value">${this.myList.length}</span>
            <span class="profile-stat-label">My List</span>
          </div>
          <div class="profile-stat">
            <i class="fas fa-clock"></i>
            <span class="profile-stat-value">${this.watchHistory.length * 2}h</span>
            <span class="profile-stat-label">Watch Time</span>
          </div>
        </div>

        <div class="settings-section">
          <div class="section-header" style="padding:0;margin-bottom:var(--sp-md)">
            <h2 class="section-title"><i class="fas fa-gear"></i> Settings</h2>
          </div>
          <div class="settings-group">
            ${this.settingsRow('fas fa-user-circle', 'Edit Profile', null, 'var(--info)', false)}
            ${this.settingsRow('fas fa-bell', 'Notifications', null, 'var(--accent-gold)', true, true)}
            ${this.settingsRow('fas fa-closed-captioning', 'Subtitles', null, 'var(--success)', true, false)}
            ${this.settingsRow('fas fa-play-circle', 'Autoplay', null, 'var(--primary-red)', true, true)}
            ${this.settingsRow('fas fa-wifi', 'Download Over Wi-Fi Only', null, 'var(--info)', true, true)}
            ${this.settingsRow('fas fa-tv', 'Video Quality', 'Auto', 'var(--accent-gold)', false)}
          </div>
        </div>

        <div class="settings-section">
          <div class="section-header" style="padding:0;margin-bottom:var(--sp-md)">
            <h2 class="section-title"><i class="fas fa-info-circle"></i> About</h2>
          </div>
          <div class="settings-group">
            ${this.settingsRow('fas fa-file-lines', 'Terms of Service', null, 'var(--text-secondary)', false)}
            ${this.settingsRow('fas fa-hand', 'Privacy Policy', null, 'var(--text-secondary)', false)}
            ${this.settingsRow('fas fa-circle-question', 'Help Center', null, 'var(--text-secondary)', false)}
            <div class="profile-footer">
              Streamflix v1.0.0<br>Made with ♥ using SwiftUI & Web
            </div>
          </div>
        </div>
        <div style="height:80px"></div>
      </div>`;
  }

  settingsRow(icon, title, subtitle, color, isToggle, isOn) {
    return `
      <div class="settings-row">
        <span class="settings-row-icon" style="color:${color}"><i class="${icon}"></i></span>
        <div class="settings-row-text">
          <div class="settings-row-title">${title}</div>
          ${subtitle ? `<div class="settings-row-subtitle">${subtitle}</div>` : ''}
        </div>
        ${isToggle
        ? `<div class="settings-toggle ${isOn ? 'on' : 'off'}"></div>`
        : '<span class="settings-row-indicator"><i class="fas fa-chevron-right"></i></span>'
      }
      </div>`;
  }
}

// Initialize app
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new StreamflixApp();
});
