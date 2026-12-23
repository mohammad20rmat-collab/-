/*
  فهرست محصولات را از همین بخش ویرایش کنید.
  برای افزودن کالا یک شیء جدید به آرایه اضافه کنید؛ برای حذف، شیء مربوط را پاک کنید.
  price را با قیمت واقعی (مثلاً «۲۵۰٬۰۰۰ تومان») جایگزین کنید.
  image باید مسیر یک تصویر داخل پوشه images باشد؛ نمونه: «images/product-1.jpg».
  اگر image خالی باشد، تصویر گرافیکی جایگزین نمایش داده می‌شود.
*/
const products = [
  { name: 'سرویس قابلمه', category: 'ظروف آشپزخانه', description: 'برای پخت‌وپز روزمره و آماده‌کردن غذاهای خانگی.', price: 'برای استعلام قیمت', image: '', symbol: '♨' },
  { name: 'تابه و ماهیتابه', category: 'ظروف پخت‌وپز', description: 'مدل‌های کاربردی برای آشپزی و استفاده روزانه.', price: 'برای استعلام قیمت', image: '', symbol: '◉' },
  { name: 'ظروف پذیرایی', category: 'سرو و پذیرایی', description: 'برای چیدمان میز و پذیرایی از مهمان‌ها.', price: 'برای استعلام قیمت', image: '', symbol: '❀' },
  { name: 'فنجان و نعلبکی', category: 'ظروف نوشیدنی', description: 'انتخابی زیبا برای سرو چای و نوشیدنی گرم.', price: 'برای استعلام قیمت', image: '', symbol: '♧' }
];

const productList = document.querySelector('#product-list');
const whatsappNumber = '989373802301';

function makeProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const visual = document.createElement('div');
  visual.className = 'product-visual';
  if (product.image) {
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = `تصویر ${product.name}`;
    image.loading = 'lazy';
    image.onerror = () => {
      image.remove();
      const symbol = document.createElement('span');
      symbol.className = 'product-symbol';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = product.symbol || '✦';
      visual.append(symbol);
    };
    visual.append(image);
  } else {
    const symbol = document.createElement('span');
    symbol.className = 'product-symbol';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = product.symbol || '✦';
    visual.append(symbol);
  }

  const body = document.createElement('div');
  body.className = 'product-body';
  const category = document.createElement('span');
  category.className = 'product-category';
  category.textContent = product.category || 'محصول فروشگاه';
  const title = document.createElement('h3');
  title.textContent = product.name;
  const description = document.createElement('p');
  description.textContent = product.description || '';
  const footer = document.createElement('div');
  footer.className = 'product-footer';
  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = product.price || 'برای استعلام قیمت';
  const ask = document.createElement('a');
  ask.className = 'product-ask';
  ask.textContent = 'استعلام در واتساپ ←';
  ask.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`سلام، لطفاً قیمت و موجودی «${product.name}» را اعلام کنید.`)}`;
  ask.target = '_blank';
  ask.rel = 'noopener';
  footer.append(price, ask);
  body.append(category, title, description, footer);
  card.append(visual, body);
  return card;
}

if (productList) {
  products.forEach((product) => productList.append(makeProductCard(product)));
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'بستن فهرست' : 'باز کردن فهرست');
  });
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'باز کردن فهرست');
    });
  });
}
