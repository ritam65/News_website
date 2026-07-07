(function() {
  // ---------- DATA: 35 sample articles ----------
  const categories = ['World', 'Politics', 'Business', 'Technology', 'Sports', 'Entertainment', 'Health', 'Science'];
  const authors = ['Elena Ross', 'Mark Taylor', 'Sarah Chen', 'James Okafor', 'Laura Meyer', 'David Kim', 'Anna Smith', 'Carlos Ruiz'];
  const headlines = [
    'Global summit focuses on climate action', 'Election results shock analysts', 'Tech giants merge in record deal',
    'AI breakthrough in medical imaging', 'Champions League final preview', 'New streaming service launches',
    'Breakthrough vaccine for malaria', 'SpaceX starship reaches orbit', 'Inflation hits 3-year low',
    'Cyber attack targets major banks', 'Olympic committee announces new events', 'Quantum computing leap forward',
    'UN adopts new human rights resolution', 'Auto industry shifts to electric', 'Hollywood strikes deal with writers',
    'New cancer treatment shows promise', 'Mars rover discovers organic compounds', 'Stock market hits record high',
    'World leaders gather for G20', '5G expansion reaches rural areas', 'E-sports joins Olympic program',
    'FDA approves new Alzheimer\'s drug', 'Rare solar eclipse draws crowds', 'Bitcoin surpasses $100,000',
    'Fusion energy breakthrough', 'Amazon launches drone delivery', 'WHO declares new pandemic phase',
    'Netflix subscriber growth surges', 'Volcano eruption in Iceland', 'International space station upgrade'
  ];

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomDate() {
    const d = new Date();
    d.setDate(d.getDate() - Math.floor(Math.random() * 30));
    return d.toDateString();
  }

  function randomReadTime() {
    return Math.floor(Math.random() * 5) + 1 + ' min read';
  }

  // Generate articles
  const articles = [];
  for (let i = 0; i < 35; i++) {
    articles.push({
      id: i,
      title: headlines[i % headlines.length] + (i >= headlines.length ? ' ' + (i + 1) : ''),
      category: randomItem(categories),
      author: randomItem(authors),
      date: randomDate(),
      readTime: randomReadTime(),
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      img: `https://picsum.photos/600/400?random=${i + 10}`,
      views: Math.floor(Math.random() * 5000) + 200,
      liked: false,
    });
  }

  // ---------- HELPER FUNCTIONS ----------
  function renderCard(article, container) {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.setAttribute('data-id', article.id);
    card.innerHTML = `
      <img src="${article.img}" alt="${article.title}" loading="lazy" />
      <div class="card-body">
        <span class="cat-badge">${article.category}</span>
        <h3>${article.title}</h3>
        <p>${article.desc}</p>
        <div class="meta">
          <i class="fas fa-user"></i> ${article.author} 
          <i class="fas fa-calendar"></i> ${article.date} 
          <i class="fas fa-clock"></i> ${article.readTime} 
          <i class="fas fa-eye"></i> ${article.views}
        </div>
        <div class="card-actions">
          <span>
            <i class="fas fa-bookmark" data-bookmark="${article.id}"></i> 
            <i class="fas fa-heart" data-like="${article.id}"></i> 
            <span class="like-count" data-id="${article.id}">0</span>
          </span>
          <button class="btn read-more" data-id="${article.id}">Read More</button>
        </div>
      </div>
    `;
    container.appendChild(card);

    // Read More button
    card.querySelector('.read-more').addEventListener('click', function(e) {
      e.stopPropagation();
      openSingle(article.id);
    });

    // Like button
    const heart = card.querySelector('[data-like]');
    heart.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = parseInt(this.dataset.like);
      const art = articles.find(a => a.id === id);
      if (art) {
        art.liked = !art.liked;
        updateLikeUI(id);
      }
    });

    // Bookmark button
    const bookmark = card.querySelector('[data-bookmark]');
    bookmark.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = parseInt(this.dataset.bookmark);
      const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
      const idx = bookmarks.indexOf(id);
      if (idx > -1) {
        bookmarks.splice(idx, 1);
      } else {
        bookmarks.push(id);
      }
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      this.style.color = bookmarks.includes(id) ? 'var(--primary)' : '';
    });

    // Restore bookmark state
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    if (bookmarks.includes(article.id)) {
      card.querySelector('[data-bookmark]').style.color = 'var(--primary)';
    }
  }

  function updateLikeUI(id) {
    const art = articles.find(a => a.id === id);
    if (!art) return;
    const spans = document.querySelectorAll(`.like-count[data-id="${id}"]`);
    spans.forEach(s => s.textContent = art.liked ? 1 : 0);
    const hearts = document.querySelectorAll(`[data-like="${id}"]`);
    hearts.forEach(h => h.classList.toggle('liked', art.liked));
  }

  // ---------- SINGLE NEWS VIEW ----------
  function openSingle(id) {
    const art = articles.find(a => a.id === id);
    if (!art) return;

    document.getElementById('page-home').style.display = 'none';
    document.getElementById('singleNews').classList.add('active');

    document.getElementById('singleImg').src = art.img;
    document.getElementById('singleTitle').textContent = art.title;
    document.getElementById('singleAuthor').textContent = art.author;
    document.getElementById('singleDate').textContent = art.date;
    document.getElementById('singleReadTime').textContent = art.readTime;
    document.getElementById('singleContent').innerHTML = `
      <p>${art.desc}</p>
      <p style="margin-top: 16px;">Full article content goes here. This is a detailed view of the news article with all the rich information.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    `;

    // Like button in single view
    const likeBtn = document.getElementById('likeBtn');
    likeBtn.classList.toggle('liked', art.liked);
    document.getElementById('likeCount').textContent = art.liked ? 1 : 0;
    likeBtn.onclick = function() {
      art.liked = !art.liked;
      updateLikeUI(art.id);
      document.getElementById('likeCount').textContent = art.liked ? 1 : 0;
      this.classList.toggle('liked', art.liked);
    };

    // Bookmark in single view
    const bm = document.getElementById('bookmarkBtn');
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    bm.style.color = bookmarks.includes(id) ? 'var(--primary)' : '';
    bm.onclick = function() {
      const idx = bookmarks.indexOf(id);
      if (idx > -1) {
        bookmarks.splice(idx, 1);
      } else {
        bookmarks.push(id);
      }
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      this.style.color = bookmarks.includes(id) ? 'var(--primary)' : '';
    };

    // Back button
    document.getElementById('backHomeBtn').onclick = function() {
      document.getElementById('page-home').style.display = 'block';
      document.getElementById('singleNews').classList.remove('active');
    };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- RENDER HOME PAGE ----------
  function renderHome() {
    // Hero side
    const heroSide = document.getElementById('heroSide');
    heroSide.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const a = articles[i + 2] || articles[0];
      const div = document.createElement('div');
      div.className = 'card-sm';
      div.innerHTML = `
        <img src="${a.img}" alt="${a.title}" />
        <div>
          <strong>${a.title.slice(0, 30)}...</strong>
          <br />
          <small>${a.category}</small>
        </div>
      `;
      // Click on hero side card opens the article
      div.style.cursor = 'pointer';
      div.addEventListener('click', function() {
        openSingle(a.id);
      });
      heroSide.appendChild(div);
    }

    // Sections
    const sections = [
      { id: 'topHeadlines', list: articles.slice(0, 6) },
      { id: 'latestNews', list: articles.slice(6, 12) },
      { id: 'editorsPicks', list: articles.slice(12, 18) },
      { id: 'popularArticles', list: articles.slice(18, 24) },
      { id: 'worldSection', list: articles.filter(a => a.category === 'World').slice(0, 3) },
      { id: 'businessSection', list: articles.filter(a => a.category === 'Business').slice(0, 3) },
    ];

    sections.forEach(s => {
      const container = document.getElementById(s.id);
      if (!container) return;
      container.innerHTML = '';
      s.list.forEach(a => renderCard(a, container));
    });
  }

  // ---------- INITIALIZE ----------
  renderHome();

  // Initialize like counts
  articles.forEach(a => updateLikeUI(a.id));

  // ---------- DARK MODE ----------
  const darkToggle = document.getElementById('darkToggle');
  darkToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark');
    this.classList.toggle('fa-moon');
    this.classList.toggle('fa-sun');
  });

  // ---------- MOBILE MENU ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
    });
  });

  // ---------- BACK TO TOP ----------
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }

    // Reading progress
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
  });

  backTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- NEWSLETTER ----------
  document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const msg = document.getElementById('newsletterMsg');
    if (email && email.includes('@')) {
      msg.textContent = '✅ Subscribed successfully!';
      msg.style.color = '#fff';
      this.querySelector('input').value = '';
    } else {
      msg.textContent = '❌ Please enter a valid email address.';
      msg.style.color = '#ffcccc';
    }
  });

  // ---------- SEARCH ----------
  document.getElementById('searchIcon').addEventListener('click', function() {
    const query = prompt('Search NewsSphere:');
    if (query && query.trim()) {
      const results = articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.category.toLowerCase().includes(query.toLowerCase()) ||
        a.author.toLowerCase().includes(query.toLowerCase())
      );
      if (results.length > 0) {
        // Display results in latest news section
        const container = document.getElementById('latestNews');
        container.innerHTML = '';
        results.slice(0, 9).forEach(a => renderCard(a, container));
        
        // Update section title
        const title = document.querySelector('.section-title');
        if (title) {
          title.textContent = `🔍 Search Results: "${query}" (${results.length})`;
        }
        
        // Scroll to results
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        alert(`No articles found for "${query}"`);
      }
    }
  });

  // ---------- NAVIGATION CATEGORY FILTER ----------
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      
      // Close mobile menu
      navLinks.classList.remove('open');
      
      // Show home page and hide single view
      document.getElementById('page-home').style.display = 'block';
      document.getElementById('singleNews').classList.remove('active');
      
      if (page === 'home') {
        renderHome();
        // Reset section title
        const title = document.querySelector('.section-title');
        if (title) {
          title.textContent = '📰 Latest News';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      
      // Map page to category
      const catMap = {
        'latest': '',
        'world': 'World',
        'politics': 'Politics',
        'business': 'Business',
        'tech': 'Technology',
        'sports': 'Sports',
        'entertainment': 'Entertainment',
        'health': 'Health',
        'science': 'Science'
      };
      
      const cat = catMap[page] || '';
      let filtered = cat ? articles.filter(a => a.category === cat) : articles;
      
      // For "Latest" show all articles sorted by id (newest first)
      if (page === 'latest') {
        filtered = [...articles].reverse();
      }
      
      // For "About" and "Contact" pages
      if (page === 'about') {
        alert('About NewsSphere: We deliver trusted news from around the world 24/7.');
        return;
      }
      if (page === 'contact') {
        alert('Contact us at: news@newssphere.com or call +1 234 567 890');
        return;
      }
      
      // Display filtered results
      const container = document.getElementById('latestNews');
      container.innerHTML = '';
      filtered.slice(0, 9).forEach(a => renderCard(a, container));
      
      // Update section title
      const title = document.querySelector('.section-title');
      if (title) {
        title.textContent = cat ? `📌 ${cat} News` : '📰 Latest News';
      }
      
      // Scroll to news section
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ---------- SMOOTH SCROLL FOR ANCHOR LINKS ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ---------- COMMENT SECTION (Basic) ----------
  document.querySelector('.comment-box button')?.addEventListener('click', function() {
    const textarea = this.previousElementSibling;
    if (textarea && textarea.value.trim()) {
      alert('Comment posted successfully! (Demo)');
      textarea.value = '';
    } else {
      alert('Please write a comment before posting.');
    }
  });

  // ---------- KEYBOARD SHORTCUTS ----------
  document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
    
    // Ctrl+K opens search
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      document.getElementById('searchIcon').click();
    }
  });

  console.log('🚀 NewsSphere loaded successfully!');
  console.log(`📰 ${articles.length} articles available.`);
})();