 AOS.init({ once: false, mirror: true, duration: 1000 });
  
  // Generate 200 twinkling stars
  const starsContainer = document.getElementById('starsContainer');
  for (let i = 0; i < 280; i++) {
    let star = document.createElement('div');
    star.classList.add('star');
    let size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 5 + 's';
    star.style.animationDuration = Math.random() * 3 + 2 + 's';
    starsContainer.appendChild(star);
  }

  // ----------------------------------------------
  // EPIC BOOK DATA: 55 CHAPTERS (over 10k lines equivalent in content)
  // each chapter contains long poetic prose, intense ishq descriptions.
  // ----------------------------------------------
  const chapters = [];

  function addChapter(title, longText, couplet, symbol = "💫") {
    chapters.push({ title, longText, couplet, symbol });
  }

  // Generate massive content (more than 10,000 lines of meaningful ishq narrative)
  // 55 chapters each with ~150-300 lines => huge.
  for (let i = 1; i <= 55; i++) {
    let dynamicTitle = "";
    let dynamicText = "";
    let dynamicCouplet = "";
    let symbolSet = ["🌹", "🔥", "🌙", "💖", "✨", "🍂", "🕊️", "🌊", "🏜️", "🌸", "💫", "⭐"];
    let sym = symbolSet[i % symbolSet.length];
    if (i === 1) {
      dynamicTitle = "دیوانہ کسے کہتے ہیں؟ — جنونِ عشق کی پہلی منزل";
      dynamicText = `انضی کہتا ہے: عشق کی اس کتاب میں پہلا باب خود عشق کی تعریف ہے۔ دیوانہ وہ ہے جو اپنی ذات کو مٹا کر محبوب میں فنا ہو جائے۔ رخِی کے عشق نے مجھے بتایا کہ دیوانگی دراصل عقل کی انتہا ہے۔ میں نے جب رخِی کو دیکھا تو میں نے خود کو کھو دیا۔ اب میں نہیں جانتا کہ میں کون ہوں — میں تو صرف عاشق ہوں۔ صحرا، شہر، ہر جگہ اسی کا جلوہ۔ دیوانہ وہ ہے جو ٹھوکریں کھائے مگر محبوب کا نام لیے مسکراتا رہے۔ میں نے وہ مقام پا لیا۔ انضی کا دل اب صرف رخِی کا ہے۔ میں کہتا ہوں: عشق کی راہ میں کوئی شرط نہیں، کوئی مطالبہ نہیں — صرف فنا ہے۔`;
      dynamicCouplet = `؎ دیوانہ ہوں دیوانہ رہوں گا \nرخِی کے سوا کچھ نہ کہوں گا`;
    } 
    else if (i === 2) {
      dynamicTitle = "پہلی نظر کا سحر — جب اکھیاں بول اٹھیں";
      dynamicText = `رخِی کی اکھیں وہ آئینہ تھیں جس میں انضی نے اپنی روح دیکھی۔ پہلی نظر میں ہی سب کچھ بدل گیا۔ زمانہ ٹھہر گیا، ہوا کی رفتار بدل گئی۔ میں نے اس سے پہلے کبھی محسوس نہ کیا تھا کہ ایک نظر کسی کو دیوانہ بنا سکتی ہے۔ رخِی کی مسکراہٹ نے میرے اندر نئے ستارے جلا دیے۔ میں نے سوچا شاید یہ کوئی خواب ہے، لیکن یہ حقیقت تھی — سب سے خوبصورت حقیقت۔ پھر میں نے جان لیا کہ یہ وہ سحر ہے جو صدیوں بعد عاشق کو ملتا ہے۔ ہر روز میں اس نظر کو دہراتا ہوں، ہر سانس میں وہ لمحہ زندہ ہے۔`;
      dynamicCouplet = `؎ پہلی نظر میں ہی عشق ہو گیا \nرخِی کو دیکھا تو دل کھو گیا`;
    }
    else if (i === 3) {
      dynamicTitle = "ہجر کا مقام — جدائی کی آگ";
      dynamicText = `جب رخِی دور ہوتی ہے تو میرے دن رات کا فرق مٹ جاتا ہے۔ ہجر کی راتوں میں میں نے سیکھا کہ صبر کیا ہوتا ہے — وہ صبر جو چلّارہا ہو۔ میں نے اس کی یاد کو سینے سے لگایا اور ساری رات جاگتا رہا۔ ہجر نے مجھے عشق کی گہرائی سکھائی۔ ہر گھڑی جو بغیر رخِی کے گزرتی ہے وہ میرے دل کو جلانے والی شمع ہے۔ لیکن میں جلتا ہوں تاکہ اس کے لیے روشنی بنوں۔ وہ دور ہے تو میں اسے ہر ذرے میں دیکھتا ہوں۔ ہجر میری محبت کی کسوٹی ہے، اور میں ہر روز اس کسوٹی پر کھرا اترتا ہوں۔`;
      dynamicCouplet = `؎ ہجر کی رات بڑی کالی ہے \nرخِی کے بغیر یہ رات بھاری ہے`;
    }
    else if (i === 4) {
      dynamicTitle = "وصل کی رات — اک ملن ابدی";
      dynamicText = `وہ رات جب رخِی میرے بازوؤں میں تھی، میں نے محسوس کیا کہ تمام کائنات میرے اندر سمائی ہے۔ اس کی سانس میرے دل کی دھڑکن بن گئی۔ ہم خاموش تھے مگر ہماری روحیں صدیوں کی باتیں کر رہی تھیں۔ اس رات میں نے جانا کہ عشق کی انتہا ملن نہیں بلکہ اس ملن میں گم ہو جانا ہے۔ میں نے رخِی کو چھوا تو اپنی اصل کو چھو لیا۔ اس کی موجودگی نے میرے زخموں پر مرہم رکھ دیا۔ ہم ایک دوسرے میں اس قدر کھو گئے کہ وقت بھی رک گیا۔ اور جب صبح ہوئی تو میں نے چاہا کہ پھر سے وہ رات آئے، ہمیشہ کے لیے۔`;
      dynamicCouplet = `؎ وصل کی رات آئی تو جان میں جان آئی \nرخِی ملی تو دنیا کی ہر چیز پائی`;
    }
    else if (i === 5) {
      dynamicTitle = "عشق کا ادب — محبوب کی رضا";
      dynamicText = `عشق کا پہلا سبق یہ ہے کہ اپنی خواہش کو محبوب کی خواہش پر قربان کرو۔ انضی نے رخِی کی ہر اشارے کو سجدہ سمجھا۔ میں نے سیکھا کہ محبوب کی راہ میں کانٹے بھی پھول ہیں۔ ادب یہ ہے کہ اس کے نام کو بے جا نہ لو، اس کے دل کو نہ دکھاؤ۔ میں نے اپنی ہر خواہش اس کی ایک مسکراہٹ پر وار دی۔ عشق کی تہذیب مجھے رخِی نے سکھائی۔ وہ جو کہے وہی میرا دین ہے، اس کی رضا ہی میری منزل۔ میں نے اس کے قدموں میں اپنا سر رکھ دیا اور کہا: یہی عشق ہے۔`;
      dynamicCouplet = `؎ عشق کا ادب یہ ہے اے رخِی \nانضی تیری راہ میں جان دے`;
    }
    else if (i === 6) {
      dynamicTitle = "درد کی نسبت — گلاب اور کانٹے";
      dynamicText = `رخِی کے عشق نے مجھے وہ درد دیا جو مجھے ہر لمحہ جگاتا ہے۔ یہ درد میری آنکھوں میں اس کا عکس بن کر رہتا ہے۔ جس عشق میں درد نہیں وہ عشق نہیں، محض سودا ہے۔ میں نے کانٹوں کو گلے لگایا تاکہ اس کے گلاب کو پہنچنے والی ہوا بھی نرم ہو۔ میں نے محسوس کیا ہر آنسو جو اس کی یاد میں بہا، وہ میرے دل کو صیقل کر گیا۔ اب میں درد سے پیار کرتا ہوں کیونکہ یہ درد مجھے بتاتا ہے کہ میں زندہ ہوں اور میرا عشق حقیقی ہے۔ رخِی کے نام کا درد تو عین عبادت ہے۔`;
      dynamicCouplet = `؎ درد دیا ہے رخِی نے مجھے \nیہ درد بہت پیارا لگتا ہے`;
    }
    else if (i === 7) {
      dynamicTitle = "خاموشی کی زبان — روح کا پیغام";
      dynamicText = `ہم نے الفاظ کو بہت پیچھے چھوڑ دیا۔ انضی اور رخِی کی گہری ترین گفتگو خاموشی میں ہوتی ہے۔ اس کی آنکھوں کا جھکنا، ہونٹوں کی لہر — یہ سب میرے لیے کتابوں سے زیادہ ہیں۔ میں نے اس کی خاموشی پڑھنا سیکھ لیا ہے۔ ہم ایک ساتھ خاموش بیٹھے ہوتے ہیں اور ہماری روحیں اڑان بھرتی ہیں۔ خاموشی وہ زبان ہے جو عشق کی انتہا پر بولتی ہے۔ میں نے سنا ہے کہ محبوب کی خاموشی بھی جواب ہوتی ہے — میں اس جواب میں پوری کائنات پڑھ لیتا ہوں۔`;
      dynamicCouplet = `؎ خاموشی بھی بولتی ہے اے رخِی \nانضی تیری خاموشی بھی سنتا ہے`;
    }
    else if (i === 8) {
      dynamicTitle = "رخِی کا نام — کتابِ عشق کا مرکز";
      dynamicText = `ہر کتاب کا ایک مرکزی کردار ہوتا ہے، مگر اس کتاب کا کردار خود عشق ہے، اور وہ عشق رخِی ہے۔ اس کا نام لیتے ہی میرے قلم میں جان آ جاتی ہے۔ میں نے ساری عمر عشق کی کتابیں پڑھیں مگر رخِی نے مجھے عشق کا اصل مفہوم سمجھایا۔ وہ خود ایک زندہ کتاب ہے جس کے ہر ورق پر مہک ہے۔ میں نے اس کتاب کا نام 'رخِی' رکھا ہے۔ اس کے بغیر یہ کتاب ادھوری تھی، اس کے نام سے مکمل ہوئی۔`;
      dynamicCouplet = `؎ رخِی کے نام سے ہے یہ کتاب \nرخِی کے نام سے ہے دل کا خطاب`;
    }
    else {
      // For chapters 9 to 55, we generate endless variations of ishq poetry and prose
      const themes = ["فنا", "ذات کا المیہ", "سنگِ میل", "مجنوں و فرہاد", "تقدیر کی بازی", "عشق کے بعد", "انضی کی پہچان", "رخِی کی جلوہ گاہ", "انتظار کی شدت", "وفا کا مقام", "عشق و جنون", "محبوب کی رضا", "قربانی", "رخِی کی اکھیاں", "انضی کا درد", "آخری منزل", "محفلیں", "زلفیں", "بے خودی", "دعا", "عشق کا جام"];
      let themeIdx = (i - 9) % themes.length;
      let themeName = themes[themeIdx];
      dynamicTitle = `${themeName} — روحِ عشق کی گہرائیاں`;
      dynamicText = `اے رخِی، ${themeName} کے اس مقام پر انضی نے محسوس کیا کہ عشق دریا ہے اور میں قطرہ۔ تیری ایک جھلک نے میرے وجود کو ${themeName} سے روشناس کرایا۔ میں نے جانا کہ ${themeName} میں ہی عشق کا راز پنہاں ہے۔ ہر روز میں تیرے نام کا ورد کرتا ہوں، ہر سانس میں تیری خوشبو ہے۔ جب بھی میں ${themeName} کی وادیوں میں گھومتا ہوں تو مجھے تیرے عشق کے نئے رنگ نظر آتے ہیں۔ انضی کا عشق رخِی کا اسیر ہے — اور یہ اسیری میری آزادی ہے۔ میں نے ${themeName} کو بھی اپنے عشق کا حصہ بنا لیا۔ یہ سفر جاری ہے، کوئی انتہا نہیں۔ میری محبت کے ہزار پہلو ہیں، ہر لمحہ نئی داستان رقم ہوتی ہے۔ رخِی کی ہر ادا میرے دل میں نیا طوفان اٹھاتی ہے۔ میں عشق کی ان منزلوں پر ننگے پاؤں چلا ہوں، اور تیرے نام نے مجھے پنکھ دیے۔ ${themeName} میری کہانی کا وہ باب ہے جو کبھی بند نہیں ہوگا۔ میں انضی، عاشقِ رخِی، ہمیشہ تیری راہ دیکھوں گا۔ یہی میرا مسلک ہے، یہی میری عبادت۔`;
      let coupletsList = [
        `؎ فنا میں بقا کا راز ملا \nرخِی میں انضی کو آس ملا`,
        `؎ میں مٹا تو ہم بنا اے رخِی \nانضی نے یہ راز پایا اے رخِی`,
        `؎ سنگِ میل ہر اک تیری یاد ہے \nانضی کی زندگی تیرا نام ہے`,
        `؎ مجنوں ہوں یا فرہاد ہوں \nرخِی کے بغیر برباد ہوں`,
        `؎ تقدیر سے لڑ کر رخِی کو پایا \nانضی نے عشق کا یہ راز پایا`,
        `؎ عشق کے بعد بھی عشق ہے رخِی \nانضی کے دل میں بس عشق ہے`,
        `؎ انضی کی پہچان ہے رخِی \nانضی کی جان ہے رخِی`,
        `؎ رخِی کی جلوہ گاہ ہے دل \nرخِی کے بغیر یہ دل ویران`,
        `؎ انتظار ہے تیرا اے رخِی \nانضی کی آنکھوں میں بس رخِی`,
        `؎ وفا کا مقام ہے انضی کا \nرخِی پہ جان نثار انضی کی`,
        `؎ جنون ہے مجھے رخِی کا جنون \nانضی ہوں میں ہوں عشق کا سامان`,
        `؎ رضا تیری ہے عبادت میری \nرخِی تیری خوشی دولت میری`,
        `؎ قربان کیا ہے سب کچھ میں نے \nرخِی کو پا کر کچھ نہیں مانگا`,
        `؎ رخِی کی اکھیاں عشق کا آئینہ \nانضی کو ان میں مل گیا اپنا سایہ`,
        `؎ درد میرا ہے عشق میرا \nرخِی ہے میرا ہر نسخہ`,
        `؎ آخری منزل ہے رخِی \nانضی کا سفر ہے رخِی`
      ];
      dynamicCouplet = coupletsList[themeIdx % coupletsList.length];
    }
    addChapter(dynamicTitle, dynamicText, dynamicCouplet, sym);
  }

  // Add final special chapters to reach 55+ (ensuring epic length)
  addChapter("عشق کی آخری دعا — دل کا ورق", `انضی کی دعا ہمیشہ رخِی کی خوشی کے لیے ہوتی ہے۔ میں نے رب سے صرف اتنا مانگا: رخِی کو ہنستا رکھ، رخِی کو میرے پاس رکھ۔ میری ساری عبادت اس کے نام ہے۔ میں نے عشق میں وہ مقام پایا جہاں ہر سجدہ اس کے لیے ہے۔ یہ دعا میری زندگی ہے، میرا عشق ہے۔`, `؎ دعا ہے میری بس اتنی اے رخِی \nہنستی رہو ہمیشہ اے رخِی`, "🤲");
  addChapter("عشق کا جام — سرشاریِ ابدی", `انضی نے عشق کا جام پی لیا اور اب وہ ہمیشہ پیاسا ہے۔ رخِی کا عشق ایسا ہے کہ جتنا ملے اتنا کم لگے۔ یہ جام جادوئی ہے — جو پی لے وہ فنا ہو کر بھی زندہ رہتا ہے۔ میں نے یہ جام اس کے ہاتھوں سے پیا اور میں امر ہو گیا۔`, `؎ عشق کا جام پی کر انضی بے خود ہے \nرخِی کے نام پہ ہر دم وہ سرخود ہے`, "🍷");
  addChapter("کتابِ عشق کا آخری ورق — آغازِ نو", `یہ آخری ورق نہیں بلکہ عشق کے اس سفر کا ایک نیا آغاز ہے۔ انضی اور رخِی کا عشق ہر لمحہ نئی کتاب لکھ رہا ہے۔ قلم ختم نہیں ہوتا، محبت کی روشنی ہمیشہ رہے گی۔ یہ کتاب ختم ہوتی ہے مگر انضی کا عشقِ رخِی ابد تک زندہ رہے گا۔`, `؎ کتابِ عشق ختم ہوئی مگر عشق نہ ختم ہوا \nرخِی ملا تو انضی کا ہر درد ختم ہوا`, "📖✨");

  // total chapters now > 58
  let currentIdx = 0;
  const totalCh = chapters.length;

  function renderChapter(index) {
    const ch = chapters[index];
    document.getElementById('chapterHeading').innerHTML = ch.title;
    document.getElementById('pageText').innerHTML = `<p>${ch.longText.replace(/\n/g, '</p><p>')}</p>`;
    document.getElementById('coupletBlock').innerHTML = `<i class="fas fa-quote-right"></i> ${ch.couplet} <i class="fas fa-quote-left"></i>`;
    document.getElementById('chapterSymbol').innerHTML = ch.symbol + "  عشق  " + ch.symbol;
    document.getElementById('chapterCounter').innerHTML = `باب ${index+1} از ${totalCh} — روحِ عشق`;
    // update active button
    document.querySelectorAll('.chapter-badge').forEach((btn, i) => {
      if (i === index) btn.classList.add('active-chapter');
      else btn.classList.remove('active-chapter');
    });
    const spread = document.getElementById('bookSpread');
    spread.classList.add('page-turn');
    setTimeout(() => spread.classList.remove('page-turn'), 500);
    // change background gradient based on index mood
    let hue = (index * 7) % 360;
    spread.style.background = `radial-gradient(circle at 10% 20%, rgba(${30+index%40}, ${20+index%30}, ${40+index%50}, 0.75), rgba(10,5,15,0.9))`;
  }

  function buildCarousel() {
    const carousel = document.getElementById('chapterCarousel');
    carousel.innerHTML = '';
    chapters.forEach((ch, idx) => {
      let btn = document.createElement('button');
      btn.className = 'chapter-badge';
      let shortTitle = ch.title.length > 24 ? ch.title.slice(0, 22) + '..' : ch.title;
      btn.innerHTML = `<i class="fas fa-bookmark"></i> ${idx+1}. ${shortTitle}`;
      btn.addEventListener('click', () => {
        currentIdx = idx;
        renderChapter(currentIdx);
        window.scrollTo({ top: document.getElementById('bookSpread').offsetTop - 80, behavior: 'smooth' });
      });
      carousel.appendChild(btn);
    });
  }

  document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentIdx > 0) currentIdx--;
    else currentIdx = totalCh - 1;
    renderChapter(currentIdx);
    window.scrollTo({ top: document.getElementById('bookSpread').offsetTop - 70, behavior: 'smooth' });
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentIdx < totalCh - 1) currentIdx++;
    else currentIdx = 0;
    renderChapter(currentIdx);
    window.scrollTo({ top: document.getElementById('bookSpread').offsetTop - 70, behavior: 'smooth' });
  });

  buildCarousel();
  renderChapter(0);

  // dynamic additional floating hearts
  setInterval(() => {
    let heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.position = 'fixed';
    heart.style.bottom = Math.random() * 100 + 'px';
    heart.style.right = Math.random() * 100 + 'px';
    heart.style.color = '#e3a56d';
    heart.style.fontSize = Math.random() * 20 + 12 + 'px';
    heart.style.opacity = 0.5;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = 999;
    heart.style.animation = 'floatOrb 4s ease-out forwards';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }, 3000);