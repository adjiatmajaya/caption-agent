//BAGIAN 1

// ============================================
// 1. AKTIFKAN IKON LUCIDE
// ============================================
// Mengubah semua tag <i data-lucide="..."> menjadi ikon SVG asli
lucide.createIcons();

// ============================================
// 2. POP-UP MODAL PANDUAN PENGGUNAAN
// ============================================
const btnPanduan = document.getElementById('btn-panduan');
const btnClosePanduan = document.getElementById('btn-close-panduan');
const panduanModal = document.getElementById('panduan-modal');

function bukaPanduan() {
  panduanModal.hidden = false;
  btnPanduan.setAttribute('aria-expanded', 'true');
}

function tutupPanduan() {
  panduanModal.hidden = true;
  btnPanduan.setAttribute('aria-expanded', 'false');
}

btnPanduan.addEventListener('click', bukaPanduan);
btnClosePanduan.addEventListener('click', tutupPanduan);

// Tutup modal kalau user klik area gelap di luar kotak
panduanModal.addEventListener('click', (event) => {
  if (event.target === panduanModal) {
    tutupPanduan();
  }
});

// Tutup modal kalau user tekan tombol Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !panduanModal.hidden) {
    tutupPanduan();
  }
});

// ============================================
// 3. NOTIFIKASI SINGKAT (TOAST)
// ============================================
const toast = document.getElementById('toast');
let toastTimer;

function showToast(pesan) {
  toast.textContent = pesan;
  toast.hidden = false;

  // Reset timer kalau user klik "Salin" berkali-kali dengan cepat
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

// ============================================
// 4. TOMBOL SALIN (CLIPBOARD)
// ============================================
// Fungsi anti-spam: kunci tombol sementara & tampilkan hitung mundur
function aktifkanCooldown(button, detik = 3) {
  const teksAsli = button.innerHTML;
  let sisa = detik;
  button.disabled = true;
  button.textContent = `Tunggu ${sisa}d...`;

  const timer = setInterval(() => {
    sisa -= 1;
    if (sisa <= 0) {
      clearInterval(timer);
      button.disabled = false;
      button.innerHTML = teksAsli;
    } else {
      button.textContent = `Tunggu ${sisa}d...`;
    }
  }, 1000);
}

// Hanya pilih tombol .btn-copy yang benar-benar punya atribut data-copy-target
const copyButtons = document.querySelectorAll('.btn-copy[data-copy-target]');

copyButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const targetId = button.dataset.copyTarget;
    const targetTextarea = document.getElementById(targetId);

    // Cegah salin kalau kotak hasil masih kosong
    if (!targetTextarea || !targetTextarea.value.trim()) {
      showToast('Belum ada teks untuk disalin.');
      return;
    }

    try {
      await navigator.clipboard.writeText(targetTextarea.value);
      showToast('Teks berhasil disalin!');
    } catch (error) {
      // Cadangan jika browser memblokir clipboard API saat dibuka lewat file://
      targetTextarea.select();
      document.execCommand('copy');
      showToast('Teks berhasil disalin!');
    }
  });
});

//BAGIAN 2

// ============================================
// 5. DATA PENDUKUNG (HASHTAG & GAYA CTA)
// ============================================
const NICHE_TAGS = {
  'Edukasi/Motivasi': '#edukasi #motivasi #belajardigital #pengembangandiri',
  'Podcast/Klip': '#podcastindonesia #klippodcast #ngobrolsantai #insight',
  'Tutorial/Tips': '#tutorial #tipspraktis #lifehack #caramudah',
  'Vlog/Lifestyle': '#vlogindonesia #dailylife #lifestyle #adayinmylife',
  'Review/Jualan': '#reviewjujur #rekomendasi #produkpilihan #unboxing',
  'Hiburan/Komedi': '#hiburan #komedi #receh #relatable',
   'Gaming': '#gaming #gamingindonesia #gameplay #gamer',
};

const TONE_STYLE = {
  'Santai & Akrab': {
    intro: 'Pernah kepikiran nggak sih?',
    cta: 'Menurut kamu gimana? Tulis di komentar ya!',
  },
  'Profesional & Informatif': {
    intro: 'Berikut poin penting yang perlu kamu ketahui:',
    cta: 'Simpan postingan ini untuk referensi, dan bagikan ke yang membutuhkan.',
  },
  'Singkat & To The Point': {
    intro: 'Langsung intinya:',
    cta: 'Save & follow buat konten singkat lainnya.',
  },
};

// ============================================
// 6. FUNGSI PEMBUAT CAPTION & PROMPT AI
// ============================================
function generateCaptions(item) {
  const tags = NICHE_TAGS[item.niche] || '#kontenkreator #viral';
  const style = TONE_STYLE[item.tone] || TONE_STYLE['Santai & Akrab'];

  // Info sumber hanya ditambahkan kalau Link YouTube / Timestamp diisi
  let sumber = '';
  if (item.youtubeUrl || item.timestamp) {
    const bagian = [];
    if (item.timestamp) bagian.push(`Timestamp: ${item.timestamp}`);
    if (item.youtubeUrl) bagian.push(`Full video: ${item.youtubeUrl}`);
    sumber = `\n\n${bagian.join('\n')}`;
  }

  const youtube =
    `${item.topic}\n\n` +
    `${item.hook}\n` +
    `${style.intro} ${style.cta}` +
    `${sumber}\n\n` +
    `#shorts #youtubeshorts ${tags}`;

  const instagram =
    `${item.hook}\n\n` +
    `Topik: ${item.topic}\n` +
    `Kategori: ${item.niche}\n\n` +
    `${style.cta}` +
    `${sumber}\n\n` +
    `#reels #instagramreels ${tags}`;

  const tiktok =
    `${item.hook} — ${item.topic}\n` +
    `${style.cta}` +
    `${sumber}\n\n` +
    `#fyp #tiktokindonesia ${tags}`;

  const prompt =
    `Buatkan 5 ide kalimat pembuka (hook) 3 detik pertama untuk video pendek.\n` +
    `- Kategori/Niche: ${item.niche}\n` +
    `- Gaya Bahasa: ${item.tone}\n` +
    `- Topik: ${item.topic}\n` +
    `- Hook saat ini: "${item.hook}"\n` +
    `Buat setiap hook terasa natural, bikin penasaran, dan mudah diucapkan.`;

  return { youtube, instagram, tiktok, prompt };
}

function fillOutputBoxes(captions) {
  document.getElementById('out-youtube').value = captions.youtube;
  document.getElementById('out-instagram').value = captions.instagram;
  document.getElementById('out-tiktok').value = captions.tiktok;
  document.getElementById('out-prompt').value = captions.prompt;
}

// ============================================
// 7. SAAT FORM DIKIRIM (SUBMIT)
// ============================================
const contentForm = document.getElementById('content-form');
// Alamat backend Cloudflare Worker milikmu (JANGAN taruh API Key di sini!)
const WORKER_URL = 'https://caption-generator-api.majiatmajaya.workers.dev';

// Kumpulan pola Judul & Hook cadangan saat AI backend belum tersambung
function buatJudulOtomatis(topic) {
  const polaJudul = [
    `Jangan Salah Lagi! Begini ${topic}`,
    `Rahasia Simpel: ${topic}`,
    `3 Hal Penting Tentang ${topic}`,
    `Yang Sering Terlewat Saat ${topic}`,
  ];
  return polaJudul[Math.floor(Math.random() * polaJudul.length)];
}

function buatHookOtomatis(topic) {
  const polaHook = [
    `Serius, masih banyak yang salah soal ${topic}...`,
    `Kalau tahu trik ${topic} ini dari dulu, pasti jauh lebih gampang.`,
    `Tunggu dulu! Sebelum bahas ${topic}, kamu wajib tahu 1 hal ini.`,
    `Jujur, ternyata ${topic} nggak seribet yang orang bilang.`,
  ];
  return polaHook[Math.floor(Math.random() * polaHook.length)];
}

// Tombol "Acak Judul" & "Acak Hook"
document.getElementById('btn-idea-title').addEventListener('click', () => {
  const topic = document.getElementById('topic').value.trim();
  if (!topic) {
    showToast('Isi Topik / Inti Video dulu ya!');
    return;
  }
  document.getElementById('title').value = buatJudulOtomatis(topic);
  showToast('Judul baru dibuat!');
  aktifkanCooldown(document.getElementById('btn-idea-title'), 3);
});

document.getElementById('btn-idea-hook').addEventListener('click', () => {
  const topic = document.getElementById('topic').value.trim();
  if (!topic) {
    showToast('Isi Topik / Inti Video dulu ya!');
    return;
  }
  document.getElementById('hook').value = buatHookOtomatis(topic);
  showToast('Hook baru dibuat!');
  aktifkanCooldown(document.getElementById('btn-idea-hook'), 3);
});

contentForm.addEventListener('submit', async (event) => {
  // Mencegah halaman refresh otomatis saat tombol submit diklik
  event.preventDefault();

  const submitBtn = contentForm.querySelector('button[type="submit"]');
  const teksBtnAsli = submitBtn.innerHTML;

  // Kunci tombol sementara agar tidak diklik berkali-kali saat AI berpikir
  submitBtn.disabled = true;
  submitBtn.textContent = 'Meracik dengan AI...';

  const topicInput = document.getElementById('topic').value.trim();
  const rawTitle = document.getElementById('title').value.trim();
  const rawHook = document.getElementById('hook').value.trim();

  const payload = {
    niche: document.getElementById('niche').value,
    tone: document.getElementById('tone').value,
    topic: topicInput,
    title: rawTitle,
    hook: rawHook,
    youtubeUrl: document.getElementById('youtube-url').value.trim(),
    timestamp: document.getElementById('timestamp').value.trim(),
  };

  let finalTitle = rawTitle;
  let finalHook = rawHook;
  let captions;

  try {
    // Kirim pesanan ke pelayan (Cloudflare Worker)
    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
  throw new Error(data.detail || data.error || 'Gagal terhubung ke AI.');
    }

    // Jika user mengosongkan Judul/Hook, pakai hasil buatan AI
    finalTitle = rawTitle || data.title || buatJudulOtomatis(topicInput);
    finalHook = rawHook || data.hook || buatHookOtomatis(topicInput);

    captions = {
      youtube: data.youtube || '',
      instagram: data.instagram || '',
      tiktok: data.tiktok || '',
      prompt: data.prompt || '',
    };

    showToast('Caption AI berhasil dibuat!');
  } catch (error) {
    // Cadangan: kalau Worker/internet error, tetap jalan pakai template lama
    console.error('Error AI:', error);
    finalTitle = rawTitle || buatJudulOtomatis(topicInput);
    finalHook = rawHook || buatHookOtomatis(topicInput);

    captions = generateCaptions({
      ...payload,
      topic: finalTitle,
      hook: finalHook,
    });

    showToast('AI sedang gangguan, pakai template sementara.');
  } finally {
    // Aktifkan lagi tombol submit (baik sukses maupun gagal)
    submitBtn.disabled = false;
    submitBtn.innerHTML = teksBtnAsli;
    lucide.createIcons();
  }

  // Tampilkan Judul & Hook final ke kolom input
  document.getElementById('title').value = finalTitle;
  document.getElementById('hook').value = finalHook;

  const item = {
    id: Date.now(),
    niche: payload.niche,
    tone: payload.tone,
    topic: finalTitle,
    hook: finalHook,
    youtubeUrl: payload.youtubeUrl,
    timestamp: payload.timestamp,
    status: document.getElementById('status').value,
    captions, // Simpan hasil caption AI ke localStorage juga
  };

  fillOutputBoxes(captions);

  items.unshift(item);
  saveItems();
  renderList();
});

//BAGIAN 3

// ============================================
// 8. LOCALSTORAGE, DAFTAR KARTU & FILTER STATUS
// ============================================
const STORAGE_KEY = 'hook_caption_items_v1';
const contentList = document.getElementById('content-list');
const filterButtons = document.querySelectorAll('.filter-btn');

let items = loadItems();
let activeFilter = 'all';

function loadItems() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Mencegah teks berkarakter < atau > merusak tampilan HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderList() {
  const filtered =
    activeFilter === 'all'
      ? items
      : items.filter((item) => item.status === activeFilter);

  if (filtered.length === 0) {
    contentList.innerHTML =
      '<p class="empty-state">Belum ada konten pada filter ini.</p>';
    return;
  }

  contentList.innerHTML = filtered
    .map((item) => {
      const metaTambahan = item.timestamp ? ` • ${escapeHtml(item.timestamp)}` : '';
      return `
        <article class="content-card">
          <div class="content-card-top">
            <div>
              <div class="content-card-title">${escapeHtml(item.topic)}</div>
              <div class="content-card-meta">
                ${escapeHtml(item.niche)} • ${escapeHtml(item.tone)}${metaTambahan}
              </div>
            </div>
            <span class="badge">${escapeHtml(item.status)}</span>
          </div>
          <p class="content-card-hook">"${escapeHtml(item.hook)}"</p>
          <div class="card-actions">
            <button type="button" class="btn-copy" onclick="loadCaptionToOutput(${item.id})">
              Muat Caption
            </button>
            <button type="button" class="btn-danger" onclick="deleteItem(${item.id})">
              Hapus
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Muat ulang caption dari kartu ke kotak hasil di atas
function loadCaptionToOutput(id) {
  const found = items.find((item) => item.id === id);
  if (!found) return;

  fillOutputBoxes(generateCaptions(found));
  document.getElementById('output-section').scrollIntoView({ behavior: 'smooth' });
  showToast('Caption dimuat ulang ke atas.');
}

// Hapus satu kartu berdasarkan id
function deleteItem(id) {
  items = items.filter((item) => item.id !== id);
  saveItems();
  renderList();
  showToast('Konten berhasil dihapus.');
}

// Event klik tombol Filter Status
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    renderList();
  });
});

// Tampilkan data yang sudah tersimpan saat halaman pertama kali dibuka
renderList();

// ============================================
// 9. TOMBOL LONCAT KE ATAS (BACK TO TOP)
// ============================================
const btnScrollTop = document.getElementById('btn-scroll-top');

if (btnScrollTop) {
  const toggleScrollTopBtn = () => {
    if (window.scrollY > 250) {
      btnScrollTop.classList.add('show');
    } else {
      btnScrollTop.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleScrollTopBtn, { passive: true });
  toggleScrollTopBtn();

  btnScrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}