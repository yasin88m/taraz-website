const CLUSTER_NODES = {
  transactions: {
    screen: 'assets/screen-transactions.png',
    alt: 'نمای صفحه مدیریت تراکنش‌ها و استخراج پیامک در تراز',
    badge: 'مدیریت تراکنش و پیامک',
    title: 'جستجوی پیشرفته، پیوست رسید و استخراج پیامک',
    description:
      'تمامی تراکنش‌های ثبت‌شده را بر اساس کارت، نوع (درآمد/هزینه) یا عبارت دلخواه جستجو کنید، رسید خرید را پیوست نمایید و مستقیماً از متن پیامک‌های بانکی تراکنش استخراج کنید.',
    points: [
      'فیلتر فوری بر اساس کارت بانکی، بررسی‌نشده‌ها، هزینه و درآمد',
      'دکمه اختصاصی استخراج هوشمند تراکنش از متن پیامک بانکی',
      'امکان پیوست رسید، ویرایش و حذف با کنترل کامل کاربر'
    ]
  },
  cards: {
    screen: 'assets/screen-cards.png',
    alt: 'نمای صفحه مدیریت کارت‌ها و انتقال بین کارت‌ها در تراز',
    badge: 'کارت‌های بانکی و کیف پول',
    title: 'مدیریت کارت‌ها، کیف پول نقدی و انتقال بین کارت‌ها',
    description:
      'موجودی کل کارت‌های فعال و آخرین مانده پیامکی هر کارت را یک‌جا ببینید، کارت‌های خود را با رنگ و نام دلخواه دسته‌بندی کنید و انتقال بین کارت‌ها را بدون مخدوش شدن آمار ثبت نمایید.',
    points: [
      'نمایش تفکیکی کارت‌های ملت، ملی، پاسارگاد، کشاورزی و کیف پول نقدی',
      'انتقال بین کارت‌های خودتان با ثبت خودکار دوطرفه و کارمزد',
      'نگهداری امن فقط ۴ رقم آخر کارت بدون ذخیره رمز و اطلاعات حساس'
    ]
  },
  market: {
    screen: 'assets/screen-market.png',
    alt: 'نمای صفحه نرخ لحظه‌ای ارز، طلا و مبدل در تراز',
    badge: 'بازار و دارایی‌های ارزی',
    title: 'نرخ لحظه‌ای ارز، طلای ۱۸ عیار و مبدل هوشمند',
    description:
      'ارزش دارایی‌های ارزی و طلای خود را به تومان محاسبه کنید، نرخ لحظه‌ای دلار، یورو، پوند، درهم، لیر، تتر و طلای ۱۸ عیار را ببینید و با مبدل داخلی تبدیل کنید.',
    points: [
      'پشتیبانی از دلار، یورو، پوند، درهم، لیر ترکیه، تتر و طلای ۱۸ عیار',
      'امکان تنظیم نرخ دستی یا پیگیری تغییرات درصدی لحظه‌ای',
      'محاسبه سود و زیان کل دارایی‌های ارزی در صفحه اصلی'
    ]
  },
  family: {
    screen: 'assets/screen-home.png',
    alt: 'نمای کنترل مالی خانواده و چشم والد در تراز',
    badge: 'خانواده و چشم والد',
    title: 'ایجاد خانواده و کنترل وضعیت مالی فرزندان (چشم والد)',
    description:
      'در بخش چشم والد، گروه خانوادگی خود را با کد دعوت اختصاصی بسازید و فرزندان را به آن اضافه کنید. والدین می‌توانند وضعیت مالی، مخارج و انتقال‌های ارسالی به فرزندان را به‌صورت شفاف رصد کنند.',
    points: [
      'ساخت گروه خانوادگی با کد دعوت اختصاصی و امن',
      'افزودن فرزندان و مشاهده یکپارچه مخارج و مانده حساب',
      'ثبت و رصد انتقال‌های مالی ارسالی والدین به فرزندان'
    ]
  },
  reports: {
    screen: 'assets/screen-reports.png',
    alt: 'نمای صفحه گزارش‌ها و نمودار دایره‌ای در تراز',
    badge: 'تحلیل و شفافیت مالی',
    title: 'گزارش‌های دایره‌ای، میله‌ای و خروجی استاندارد اکسل',
    description:
      'سهم هر دسته‌بندی از هزینه‌ها و درآمدها را با نمودارهای دایره‌ای، میله‌ای و مقایسه‌ای بررسی کنید و در صورت نیاز خروجی استاندارد CSV بگیرید.',
    points: [
      'تفکیک دقیق هزینه و درآمد ماهانه با درصد هر دسته‌بندی',
      'نمودار دایره‌ای و میله‌ای ۶ ماهه با رنگ‌بندی شفاف',
      'خروجی استاندارد CSV با کدگذاری UTF-8 برای اکسل'
    ]
  },
  assistant: {
    screen: 'assets/screen-chatbot.png',
    alt: 'نمای صفحه دستیار شخصی هوشمند تراز',
    badge: 'دستیار شخصی هوشمند',
    title: 'دستیار شخصی هوشمند و پاسخ‌گویی فوری مالی',
    description:
      'بدون نیاز به اینترنت با دستیار متنی تراز گفت‌وگو کنید؛ بپرسید «من ۴ آذر چیا خریدم؟» یا «این ماه چقدر خرج کردم؟» تا پاسخ دقیق همراه با کارت تراکنش و جمع مبلغ را دریافت کنید.',
    points: [
      'پاسخ‌گویی فوری و آفلاین بر پایه داده‌های واقعی شما',
      'جست‌وجوی هوشمند تراکنش‌ها بر اساس تاریخ شمسی و دسته‌بندی',
      'دکمه‌های پرسش پیشنهادی برای بررسی سریع مخارج و اقساط'
    ]
  },
  theme: {
    screen: 'assets/screen-dark.png',
    alt: 'نمای تم تیره و شخصی‌سازی ظاهری تراز',
    badge: 'شخصی‌سازی ظاهری',
    title: '۲۰ پالت رنگی اختصاصی و تم تیره چشم‌نواز',
    description:
      'ظاهر اپلیکیشن را دقیقاً مطابق سلیقه خودتان شخصی‌سازی کنید؛ از تم سرمه‌ای کلاسیک و حالت تیره (Dark Mode) گرفته تا ۲۰ ترکیب رنگی و کارت‌های متنوع.',
    points: [
      '۲۰ پالت رنگی استاندارد با تم روشن، تیره و هماهنگ با سیستم',
      'طراحی مدرن Material 3 با کنتراست بالا و فونت خوانای فارسی',
      'امکان پنهان‌سازی موجودی کارت‌ها با یک لمس در هر صفحه'
    ]
  },
  settings: {
    screen: 'assets/screen-settings.png',
    alt: 'نمای صفحه تنظیمات و حساب ابری تراز',
    badge: 'امنیت، کلود و تنظیمات',
    title: 'تنظیمات کامل، حساب ابری و بکاپ رمزدار',
    description:
      'حساب ابری تراز را مدیریت کنید، از اطلاعات مالی خود خروجی رمزدار بگیرید، واحد نمایش پول (تومان/ریال) و زبان برنامه را تغییر دهید و امنیت داده‌ها را کنترل کنید.',
    points: [
      'پشتیبان‌گیری رمزدار و بازیابی امن فایل بکاپ در گوشی جدید',
      'تغییر فوری واحد نمایش پول (تومان / ریال) و زبان برنامه',
      'مدیریت یکپارچه حساب ابری، اقساط و دستیار هوشمند'
    ]
  }
};

function updateClusterLines() {
  const mapEl = document.getElementById('clusterMap');
  const svgEl = mapEl?.querySelector('.cluster-lines');
  const hubEl = mapEl?.querySelector('.hub-phone');
  if (!mapEl || !svgEl || !hubEl) return false;

  const mapRect = mapEl.getBoundingClientRect();
  const hubRect = hubEl.getBoundingClientRect();
  if (mapRect.width === 0 || mapRect.height === 0) return false;

  svgEl.setAttribute('viewBox', `0 0 ${mapRect.width} ${mapRect.height}`);
  const hubCenterX = hubRect.left - mapRect.left + hubRect.width / 2;
  const hubCenterY = hubRect.top - mapRect.top + hubRect.height / 2;
  const isStacked = window.innerWidth <= 960;

  mapEl.querySelectorAll('.cluster-node').forEach((node) => {
    const line = svgEl.querySelector(`.c-line[data-node="${node.dataset.node}"]`);
    if (!line) return;
    const nr = node.getBoundingClientRect();
    const nxCenter = nr.left - mapRect.left + nr.width / 2;
    const nyCenter = nr.top - mapRect.top + nr.height / 2;

    if (isStacked) {
      const isAbove = nyCenter < hubCenterY;
      const startX = nxCenter;
      const startY = isAbove ? nr.bottom - mapRect.top : nr.top - mapRect.top;
      const endX = hubCenterX + (nxCenter - hubCenterX) * 0.25;
      const endY = isAbove ? hubRect.top - mapRect.top + 8 : hubRect.bottom - mapRect.top - 8;
      const midY = (startY + endY) / 2;
      line.setAttribute('d', `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    } else {
      const isRight = nxCenter > hubCenterX;
      const startX = isRight ? nr.left - mapRect.left : nr.right - mapRect.left;
      const startY = nyCenter;
      const endX = isRight ? hubRect.right - mapRect.left - 8 : hubRect.left - mapRect.left + 8;
      const endY = hubCenterY + (nyCenter - hubCenterY) * 0.28;
      const midX = (startX + endX) / 2;
      line.setAttribute('d', `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${midX.toFixed(1)} ${startY.toFixed(1)}, ${midX.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    }
  });
  return true;
}

function renderClusterDetail(nodeKey) {
  const data = CLUSTER_NODES[nodeKey];
  const drawer = document.getElementById('clusterDetailDrawer');
  const phoneImg = document.getElementById('clusterPhoneImg');
  if (!data || !drawer) return false;

  if (phoneImg) {
    phoneImg.src = data.screen;
    phoneImg.alt = data.alt;
  }

  const pointsHtml = data.points.map((pt) => `<li>${pt}</li>`).join('');
  drawer.innerHTML = `
    <div>
      <span class="drawer-badge">${data.badge}</span>
      <h3>${data.title}</h3>
      <p>${data.description}</p>
    </div>
    <ul class="drawer-points">${pointsHtml}</ul>
  `;

  document.querySelectorAll('.cluster-node').forEach((btn) => {
    const active = btn.dataset.node === nodeKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.c-line').forEach((line) => {
    line.classList.toggle('active', line.dataset.node === nodeKey);
  });

  return true;
}

const PREVIEW_DATA = {
  sms: {
    badge: 'هوشمند و امن',
    title: 'استخراج دقیق پیامک بانکی و اسکرین‌شات (OCR فارسی)',
    description:
      'پیامک یا اسکرین‌شات بانکی را به تراز بسپارید. موتور بومی تراز مبلغ، نوع تراکنش، شناسه ۹ رقمی یا ۴ رقم آخر کارت و بانک را تشخیص داده و پیش از تغییر موجودی، برای تأیید نهایی به شما نمایش می‌دهد.',
    rows: [
      ['متن ورودی:', 'واریز 10,300,000 ریال • کارت 8728* • bki.ir'],
      ['بانک و کارت:', 'بانک کشاورزی (کارت فروش مغازه *۸۷۲۸)'],
      ['مبلغ تشخیص‌داده‌شده:', '۱,۰۳۰,۰۰۰ تومان (۱۰,۳۰۰,۰۰۰ ریال)'],
      ['وضعیت:', 'در صف تأیید کاربر (بدون تغییر خودسرانه موجودی)']
    ]
  },
  checks: {
    badge: 'مدیریت تعهدات مالی',
    title: 'کنترل چک‌ها و اقساط با زنگ هشدار ۲ روز قبل',
    description:
      'تمام اقساط ماهانه و چک‌های یک‌باره با تقویم شمسی ثبت می‌شوند. تراز جمع سررسیدهای پرداخت‌نشده تا پایان ماه جاری را در صفحه اصلی نشان می‌دهد و ساعت ۹ صبح دو روز قبل از سررسید به شما هشدار می‌دهد.',
    rows: [
      ['سررسیدهای ماه جاری:', '۱ چک + ۲ قسط پرداخت‌نشده'],
      ['مجموع تعهدات تا پایان ماه:', '۸,۵۰۰,۰۰۰ تومان'],
      ['زمان زنگ هشدار:', '۲ روز قبل از سررسید • ساعت ۰۹:۰۰ صبح'],
      ['همگام‌سازی آلارم:', 'فعال (مقاوم در برابر ری‌استارت گوشی)']
    ]
  },
  voice: {
    badge: 'دستیار شخصی هوشمند',
    title: 'پرسش‌وپاسخ متنی با دستیار شخصی هوشمند تراز',
    description:
      'حتی زمانی که به اینترنت دسترسی ندارید، می‌توانید با پیام متنی از دستیار هوشمند تراز بخواهید وضعیت مخارج ماه جاری، تراکنش‌های یک تاریخ خاص یا اقساط پیش‌رو را برای شما خلاصه کند.',
    rows: [
      ['پرسش کاربر:', '«من ۴ آذر چیا خریدم؟»'],
      ['جست‌وجوی محلی تراز:', '۱ تراکنش ثبت‌شده • اجاره آپارتمان آذرماه'],
      ['پاسخ دستیار تراز:', 'جمع هزینه: ۱۴,۵۰۰,۰۰۰ تومان (اقساط و قبوض)'],
      ['نیاز به اینترنت:', 'ندارد (پردازش ۱۰۰٪ محلی روی دستگاه)']
    ]
  },
  reports: {
    badge: 'تحلیل و شفافیت',
    title: 'گزارش‌های ۶ ماهه، بودجه شمسی و خروجی اکسل',
    description:
      'روند درآمد و هزینه ۶ ماه گذشته را مقایسه کنید، سهم هر دسته‌بندی را در نمودار ببینید، برای هر دسته بودجه ماهانه تعریف کنید و در صورت نیاز خروجی CSV استاندارد بگیرید.',
    rows: [
      ['دوره گزارش:', '۶ ماه اخیر (تقویم شمسی)'],
      ['تفکیک انتقال داخلی:', 'حذف خودکار از درآمد/هزینه واقعی'],
      ['کنترل بودجه:', 'نمایش درصد مصرف هر دسته در ماه جاری'],
      ['خروجی و پشتیبان:', 'CSV استاندارد (UTF-8) + بکاپ رمزدار']
    ]
  }
};

function renderPreviewStage(stageEl, tabKey) {
  const data = PREVIEW_DATA[tabKey];
  if (!stageEl || !data) return false;

  const rowsHtml = data.rows
    .map(
      ([label, value]) => `
      <div class="stage-demo-row">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>`
    )
    .join('');

  stageEl.innerHTML = `
    <span class="stage-badge">${data.badge}</span>
    <h3>${data.title}</h3>
    <p>${data.description}</p>
    <div class="stage-demo-box">${rowsHtml}</div>
  `;
  return true;
}

function buildDownloadMessage(arch, version) {
  return `نسخه ${version} تراز (${arch}) هنوز منتشر نشده است و به‌زودی در دسترس قرار می‌گیرد.`;
}

function initTarazWebsite() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const previewStage = document.getElementById('previewStage');
  const previewTabs = document.querySelectorAll('.preview-tab');
  const downloadButtons = document.querySelectorAll('.download-trigger');
  const downloadToast = document.getElementById('downloadToast');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (previewStage && previewTabs.length > 0) {
    renderPreviewStage(previewStage, 'sms');
    previewTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        previewTabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderPreviewStage(previewStage, tab.dataset.tab);
      });
    });
  }

  const clusterNodes = document.querySelectorAll('.cluster-node');
  if (clusterNodes.length > 0) {
    renderClusterDetail('transactions');
    updateClusterLines();
    let lastResizeWidth = window.innerWidth;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastResizeWidth) return;
      lastResizeWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateClusterLines, 120);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateClusterLines);
    }
    clusterNodes.forEach((node) => {
      node.addEventListener('click', () => {
        renderClusterDetail(node.dataset.node);
        requestAnimationFrame(updateClusterLines);
      });
      node.addEventListener('mouseenter', () => {
        const line = document.querySelector(`.c-line[data-node="${node.dataset.node}"]`);
        if (line) line.classList.add('hovered');
      });
      node.addEventListener('mouseleave', () => {
        const line = document.querySelector(`.c-line[data-node="${node.dataset.node}"]`);
        if (line) line.classList.remove('hovered');
      });
    });
  }

  if (downloadButtons.length > 0 && downloadToast) {
    downloadButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const readyUrl = btn.dataset.downloadUrl;
        if (readyUrl) {
          window.open(readyUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        const { arch, version } = btn.dataset;
        downloadToast.textContent = buildDownloadMessage(arch, version);
        downloadToast.hidden = false;
      });
    });
  }

  initSupabaseWebsiteIntegration();
}

function getTarazSupabaseClient() {
  if (typeof window === 'undefined' || !window.supabase || !window.TARAZ_SUPABASE_CONFIG) {
    return null;
  }
  const { url, publishableKey } = window.TARAZ_SUPABASE_CONFIG;
  if (!url || !publishableKey) return null;
  if (!window.__tarazSupabaseClient) {
    window.__tarazSupabaseClient = window.supabase.createClient(url, publishableKey);
  }
  return window.__tarazSupabaseClient;
}

function translateAccountStatus(status) {
  if (status === 'BANNED') return 'مسدود شده';
  if (status === 'SUSPENDED') return 'تعلیق موقت';
  return 'فعال';
}

async function initSupabaseWebsiteIntegration() {
  const sb = getTarazSupabaseClient();

  // 1. Load live app releases from Supabase
  if (sb) {
    try {
      const { data: releases } = await sb
        .from('app_releases')
        .select('version, arch, download_url, is_ready, release_notes')
        .eq('is_current', true);

      if (Array.isArray(releases) && releases.length > 0) {
        releases.forEach((rel) => {
          const btn = document.querySelector(`.download-trigger[data-arch="${rel.arch}"]`);
          if (!btn) return;
          btn.dataset.version = rel.version;
          const card = btn.closest('.apk-option');
          const badge = card?.querySelector('.apk-badge');
          if (rel.is_ready && rel.download_url) {
            btn.dataset.downloadUrl = rel.download_url;
            btn.textContent = `دانلود مستقیم نسخه ${rel.version}`;
            if (badge) badge.textContent = `نسخه ${rel.version}`;
          } else if (badge) {
            badge.textContent = `نسخه ${rel.version} • به‌زودی`;
          }
        });
      }
    } catch {
      // Keep static fallback UI if offline
    }
  }

  // 2. Waitlist & Contact form -> public.website_waitlist
  const waitlistForm = document.getElementById('waitlistForm');
  const waitlistStatus = document.getElementById('waitlistStatus');
  const waitlistSubmitBtn = document.getElementById('waitlistSubmitBtn');
  if (waitlistForm && waitlistStatus) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) {
        waitlistStatus.textContent = 'اتصال به سرور برقرار نیست. لطفاً صفحه را رفرش کنید.';
        waitlistStatus.className = 'waitlist-status error';
        return;
      }
      const fullName = document.getElementById('waitlistName')?.value.trim() || '';
      const contact = document.getElementById('waitlistContact')?.value.trim() || '';
      const source = document.getElementById('waitlistSource')?.value || 'waitlist';
      const message = document.getElementById('waitlistMessage')?.value.trim() || '';

      if (contact.length < 4) {
        waitlistStatus.textContent = 'لطفاً ایمیل یا شماره موبایل معتبر وارد کنید.';
        waitlistStatus.className = 'waitlist-status error';
        return;
      }

      if (waitlistSubmitBtn) waitlistSubmitBtn.disabled = true;
      waitlistStatus.textContent = 'در حال ثبت اطلاعات...';
      waitlistStatus.className = 'waitlist-status';

      const { error } = await sb.from('website_waitlist').insert({
        full_name: fullName,
        contact,
        source,
        message,
      });

      if (waitlistSubmitBtn) waitlistSubmitBtn.disabled = false;
      if (error) {
        waitlistStatus.textContent = 'خطا در ثبت اطلاعات. لطفاً دوباره تلاش کنید.';
        waitlistStatus.className = 'waitlist-status error';
        return;
      }

      waitlistForm.reset();
      waitlistStatus.textContent = 'اطلاعات شما با موفقیت در سامانه تراز ثبت شد.';
      waitlistStatus.className = 'waitlist-status success';
    });
  }

  // 3. Website User Account Modal (Sign In / Sign Up / Profile View)
  const authNavBtn = document.getElementById('authNavBtn');
  const navLinks = document.getElementById('navLinks');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const authModal = document.getElementById('authModal');
  const authModalClose = document.getElementById('authModalClose');
  const authGuestView = document.getElementById('authGuestView');
  const authUserView = document.getElementById('authUserView');
  const authLoginForm = document.getElementById('authLoginForm');
  const authSignInBtn = document.getElementById('authSignInBtn');
  const authSignUpBtn = document.getElementById('authSignUpBtn');
  const authSignOutBtn = document.getElementById('authSignOutBtn');
  const authFeedback = document.getElementById('authFeedback');

  const openModal = () => {
    if (navLinks) navLinks.classList.remove('open');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    if (authModal) authModal.hidden = false;
  };
  const closeModal = () => {
    if (authModal) authModal.hidden = true;
  };

  if (authNavBtn) authNavBtn.addEventListener('click', openModal);
  if (authModalClose) authModalClose.addEventListener('click', closeModal);
  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeModal();
    });
  }

  async function syncAuthUi() {
    if (!sb) return;
    const { data: { session } } = await sb.auth.getSession();
    const user = session?.user;
    if (!user) {
      if (authNavBtn) authNavBtn.textContent = 'ورود به حساب';
      if (authGuestView) authGuestView.hidden = false;
      if (authUserView) authUserView.hidden = true;
      return;
    }

    if (authNavBtn) authNavBtn.textContent = 'حساب کاربری من';
    if (authGuestView) authGuestView.hidden = true;
    if (authUserView) authUserView.hidden = false;

    const [profileRes, cardsRes, txRes] = await Promise.all([
      sb.from('profiles').select('display_name, account_status, currency_view').eq('id', user.id).maybeSingle(),
      sb.from('cards').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
      sb.from('transactions').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    ]);

    const profile = profileRes.data;
    const displayNameEl = document.getElementById('userDisplayName');
    const emailEl = document.getElementById('userEmailText');
    const statusEl = document.getElementById('userStatusBadge');
    const currencyEl = document.getElementById('userCurrencyText');
    const cardsEl = document.getElementById('userCardsCount');
    const txEl = document.getElementById('userTxCount');
    const adminLink = document.getElementById('adminPortalLink');

    if (displayNameEl) displayNameEl.textContent = profile?.display_name || user.email || 'کاربر تراز';
    if (emailEl) emailEl.textContent = user.email || '';
    if (statusEl) statusEl.textContent = translateAccountStatus(profile?.account_status);
    if (currencyEl) currencyEl.textContent = profile?.currency_view === 'RIAL' ? 'ریال' : 'تومان';
    if (cardsEl) cardsEl.textContent = String(cardsRes.count ?? 0);
    if (txEl) txEl.textContent = String(txRes.count ?? 0);
    if (adminLink) adminLink.hidden = user.app_metadata?.role !== 'admin';
  }

  if (authLoginForm) {
    authLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) {
        if (authFeedback) authFeedback.textContent = 'اتصال به سرور برقرار نیست. لطفاً صفحه را رفرش کنید.';
        return;
      }
      const email = document.getElementById('authEmail')?.value.trim() || '';
      const password = document.getElementById('authPassword')?.value || '';
      if (authSignInBtn) authSignInBtn.disabled = true;
      if (authFeedback) authFeedback.textContent = 'در حال ورود...';
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (authSignInBtn) authSignInBtn.disabled = false;
      if (error) {
        if (authFeedback) authFeedback.textContent = 'ایمیل یا رمز عبور نادرست است یا حساب مسدود شده است.';
        return;
      }
      if (authFeedback) authFeedback.textContent = '';
      await syncAuthUi();
    });
  }

  if (authSignUpBtn) {
    authSignUpBtn.addEventListener('click', async () => {
      if (!sb) {
        if (authFeedback) authFeedback.textContent = 'اتصال به سرور برقرار نیست. لطفاً صفحه را رفرش کنید.';
        return;
      }
      const email = document.getElementById('authEmail')?.value.trim() || '';
      const password = document.getElementById('authPassword')?.value || '';
      if (!email || password.length < 6) {
        if (authFeedback) authFeedback.textContent = 'ایمیل معتبر و رمز عبور حداقل ۶ کاراکتری وارد کنید.';
        return;
      }
      authSignUpBtn.disabled = true;
      if (authFeedback) authFeedback.textContent = 'در حال ساخت حساب...';
      const { error } = await sb.auth.signUp({ email, password });
      authSignUpBtn.disabled = false;
      if (error) {
        if (authFeedback) authFeedback.textContent = error.message;
        return;
      }
      if (authFeedback) authFeedback.textContent = 'حساب ساخته شد. در صورت نیاز ایمیل تایید را بررسی کنید.';
      await syncAuthUi();
    });
  }

  if (authSignOutBtn && sb) {
    authSignOutBtn.addEventListener('click', async () => {
      await sb.auth.signOut();
      await syncAuthUi();
    });
  }

  if (sb) {
    await syncAuthUi();
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initTarazWebsite);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CLUSTER_NODES, PREVIEW_DATA, renderPreviewStage, buildDownloadMessage, updateClusterLines };
}
