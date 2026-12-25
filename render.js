/* Dựng danh sách và trang chi tiết từ data.js. Chạy trước app.js. */
(() => {
  const src = (name, width = 1200) => IMAGES[name]
    ? `https://images.unsplash.com/photo-${IMAGES[name]}?auto=format&fit=crop&w=${width}&q=80`
    : name;
  const esc = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const or = value => esc(value || 'Đang cập nhật');
  const link = (type, id) => `chi-tiet-${type}.html?id=${encodeURIComponent(id)}`;
  const hero = (image, title, text, extra = '') => `
    <section class="page-hero">
      <img src="${src(image, 2000)}" alt="">
      <div class="hero-inner">
        ${extra}
        <h1>${esc(title)}</h1>
        <p>${esc(text)}</p>
      </div>
    </section>`;
  const crumbs = (href, label, current) => `<nav class="crumbs" aria-label="Đường dẫn"><a href="index.html">Trang chủ</a><a href="${href}">${label}</a><span aria-current="page">${esc(current)}</span></nav>`;

  /* ---------- Thẻ trong danh sách ---------- */
  const projectCard = p => `
    <a class="project${p.wide ? ' wide' : ''}" data-cat="${p.cat}" href="${link('du-an', p.id)}">
      <img src="${src(p.image, p.wide ? 1200 : 800)}" alt="${esc(p.name)}" loading="lazy">
      <span class="project-label"><small>${esc(p.label)}</small><h3>${esc(p.name)}</h3></span>
    </a>`;
  const postCard = (p, featured) => `
    <article class="post reveal${featured ? ' featured' : ''}">
      <a class="post-img" href="${link('tin', p.id)}" tabindex="-1" aria-hidden="true"><img src="${src(p.image, featured ? 1400 : 800)}" alt="" loading="lazy"></a>
      <div><small>${esc(p.kind)}</small><h3><a href="${link('tin', p.id)}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p><a class="link" href="${link('tin', p.id)}">Đọc bài viết</a></div>
    </article>`;
  const jobRow = j => `
    <article class="job">
      <div><h3><a href="${link('tuyen-dung', j.id)}">${esc(j.name)}</a></h3><small>${esc(j.team)}, ${esc(j.type.toLowerCase())}</small></div>
      <p>${esc(j.summary)}</p>
      <a class="btn" href="${link('tuyen-dung', j.id)}">Xem chi tiết</a>
    </article>`;

  const lists = {
    'home-projects': () => PROJECTS.filter(p => p.home).map((p, i) => projectCard({ ...p, wide: i === 0 || i === 3 })).join(''),
    projects: () => PROJECTS.map(projectCard).join(''),
    // Tin và vị trí mới nhất: những khối đứng đầu trong data.js
    'home-posts': () => `${postCard(POSTS[0]).replace('post reveal', 'lead post')}
      <div class="briefs">${POSTS.slice(1, 4).map(p => `
        <a class="brief" href="${link('tin', p.id)}">
          <img src="${src(p.image, 400)}" alt="" loading="lazy">
          <span><small>${esc(p.kind)}${p.date ? ', ' + esc(p.date) : ''}</small><h3>${esc(p.title)}</h3></span>
        </a>`).join('')}
      </div>`,
    'home-jobs': () => JOBS.slice(0, 3).map(j => `
      <a class="opening" href="${link('tuyen-dung', j.id)}">
        <span><h3>${esc(j.name)}</h3><small>${esc(j.team)}, ${esc(j.type.toLowerCase())}</small></span>
        <em>Xem chi tiết</em>
      </a>`).join(''),
    posts: () => POSTS.map((p, i) => postCard(p, i === 0)).join(''),
    jobs: () => JOBS.map(jobRow).join('')
  };
  document.querySelectorAll('[data-list]').forEach(box => { box.innerHTML = lists[box.dataset.list](); });

  /* ---------- Trang chi tiết ---------- */
  const details = {
    project(p) {
      const related = [...PROJECTS.filter(x => x.id !== p.id && x.cat === p.cat), ...PROJECTS.filter(x => x.cat !== p.cat)].slice(0, 3);
      return `
        ${hero(p.image, p.name, p.summary, crumbs('du-an.html', 'Dự án', p.name))}
        <section class="section">
          <div class="detail">
            <div class="prose">
              <h2>Bài toán của công trình</h2>
              <p>${esc(p.challenge)}</p>
              <h2>Trọng tâm thiết kế</h2>
              <dl class="focus">${p.focus.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
            </div>
            <aside class="aside">
              <h3>Thông tin dự án</h3>
              <dl class="facts">
                <dt>Nhóm công trình</dt><dd>${CATEGORIES[p.cat]}</dd>
                <dt>Địa điểm</dt><dd>${or(p.location)}</dd>
                <dt>Quy mô</dt><dd>${or(p.scale)}</dd>
                <dt>Năm thực hiện</dt><dd>${or(p.year)}</dd>
              </dl>
              <a class="btn" href="lien-he.html">Trao đổi về công trình này</a>
            </aside>
          </div>
        </section>
        <section class="section alt">
          <div class="head"><h2>Hình ảnh</h2><p>Bấm vào ảnh để xem lớn. Đây là ảnh minh họa, chưa phải ảnh công trình thực tế.</p></div>
          <div class="gallery">${[p.image, ...p.gallery].map((name, i) => `<button class="shot" type="button" aria-label="Xem ảnh ${i + 1}"><img src="${src(name, 900)}" alt="${esc(p.name)}, ảnh minh họa ${i + 1}"></button>`).join('')}</div>
        </section>
        <section class="section">
          <div class="head"><h2>Công trình liên quan</h2></div>
          <div class="projects">${related.map(x => projectCard({ ...x, wide: false })).join('')}</div>
        </section>`;
    },
    post(p) {
      const others = POSTS.filter(x => x.id !== p.id).slice(0, 3);
      return `
        ${hero(p.image, p.title, p.summary, crumbs('tin-tuc.html', 'Tin tức', p.kind))}
        <section class="section">
          <div class="detail">
            <article class="prose">
              <p class="meta">${esc(p.kind)}${p.date ? ', ' + esc(p.date) : ''}</p>
              ${p.body.map(([title, texts], i) => `<h2 id="muc-${i + 1}">${esc(title)}</h2>${texts.map(t => `<p>${esc(t)}</p>`).join('')}`).join('')}
              <a class="link" href="tin-tuc.html">Xem tất cả bài viết</a>
            </article>
            <aside class="aside">
              <h3>Trong bài này</h3>
              <ul class="toc">${p.body.map(([title], i) => `<li><a href="#muc-${i + 1}">${esc(title)}</a></li>`).join('')}</ul>
              <a class="btn" href="lien-he.html">Trao đổi với APEX</a>
            </aside>
          </div>
        </section>
        <section class="section alt">
          <div class="head"><h2>Bài viết khác</h2></div>
          <div class="news">${others.map(x => postCard(x).replace('class="post reveal"', 'class="post post-small reveal"')).join('')}</div>
        </section>`;
    },
    job(j) {
      const list = items => `<ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
      return `
        ${hero('team', j.name, j.summary, crumbs('tuyen-dung.html', 'Tuyển dụng', j.name))}
        <section class="section">
          <div class="detail">
            <div class="prose">
              <h2>Mô tả công việc</h2>${list(j.duties)}
              <h2>Yêu cầu</h2>${list(j.requirements)}
              <h2>Cách ứng tuyển</h2>
              <p>Gửi thông tin qua biểu mẫu ứng tuyển, hoặc gửi hồ sơ đến <a href="mailto:info@apsconsultant.vn">info@apsconsultant.vn</a> với tiêu đề “Ứng tuyển ${esc(j.name)}”.</p>
            </div>
            <aside class="aside">
              <h3>Thông tin tuyển dụng</h3>
              <dl class="facts">
                <dt>Bộ phận</dt><dd>${esc(j.team)}</dd>
                <dt>Hình thức</dt><dd>${esc(j.type)}</dd>
                <dt>Số lượng</dt><dd>${or(j.quantity)}</dd>
                <dt>Mức lương</dt><dd>${or(j.salary)}</dd>
                <dt>Hạn nộp hồ sơ</dt><dd>${or(j.deadline)}</dd>
                <dt>Nơi làm việc</dt><dd>TP. Hồ Chí Minh</dd>
              </dl>
              <a class="btn" href="lien-he.html?ung-tuyen=${j.id}">Ứng tuyển vị trí này</a>
            </aside>
          </div>
        </section>
        <section class="section alt">
          <div class="head"><h2>Vị trí khác</h2></div>
          <div class="jobs">${JOBS.filter(x => x.id !== j.id).map(jobRow).join('')}</div>
        </section>`;
    }
  };

  const box = document.querySelector('[data-detail]');
  if (!box) return;
  const type = box.dataset.detail;
  const [items, back, label] = {
    project: [PROJECTS, 'du-an.html', 'Xem tất cả dự án'],
    post: [POSTS, 'tin-tuc.html', 'Xem tất cả bài viết'],
    job: [JOBS, 'tuyen-dung.html', 'Xem các vị trí đang tuyển']
  }[type];
  const item = items.find(x => x.id === new URLSearchParams(location.search).get('id'));
  if (item) {
    box.innerHTML = details[type](item);
    document.title = `${item.name || item.title} | APEX`;
  } else {
    box.innerHTML = `<section class="section empty"><h1>Không tìm thấy nội dung</h1><p>Đường dẫn này không còn đúng hoặc nội dung đã được gỡ.</p><a class="btn" href="${back}">${label}</a></section>`;
  }
})();
