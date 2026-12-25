import crypto from 'crypto';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMubV7tJJsO1jYJzD0VolQlS37DwrE6S8",
  authDomain: "freedom-mfe.firebaseapp.com",
  databaseURL: "https://freedom-mfe-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "freedom-mfe",
  storageBucket: "freedom-mfe.firebasestorage.app",
  messagingSenderId: "845855958915",
  appId: "1:845855958915:web:8013a60a9c9ea502fa78b6",
  measurementId: "G-XR3DWXTLYX"
};

// رمز اولیه (تا وقتی از پنل عوضش نکرده‌اید)
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || 'marshal1234';

const DEFAULTS = {
  boxTitle: 'پلتفرم مارشال',
  line1: 'خرید و فروش واسطه گری و همه چیز',
  line2: 'مطمئن، سریع و امن',
  details: 'در پلتفرم مارشال، اطمینان شما اولویت اول ماست.\nهر معامله با دقت و به صورت واسطه‌گری امن پیگیری می‌شود.\nتلاش ما این است که سفارش‌ها در سریع‌ترین زمان تحویل شوند.\nتیم پشتیبانی ۲۴ ساعته در تمام مراحل کنار شماست.\nرضایت مشتری بزرگ‌ترین سرمایه و افتخار ماست.',
  footerTitle: 'پلتفرم جدید ما',
  footerText: 'پلتفرم جدید ما رو تست کنید',
  footerLink: 'https://fizon.vercel.app',
  footerButton: 'ورود به پلتفرم جدید',
  viewButton: 'مشاهده',
  footerIcon: '💎✨',
  headerBrand: 'پلتفرم مارشال',
  adPosition: 'right',
  footerBoxEnabled: true
};

const AD_POSITIONS = ['right', 'left', 'center', 'full'];

// اگر قوانین دیتابیس قفل است، متغیر FIREBASE_DB_SECRET را تنظیم کنید
const secret = process.env.FIREBASE_DB_SECRET;
const DB_URL = `${firebaseConfig.databaseURL}/marshal_extra.json` + (secret ? `?auth=${secret}` : '');

const hash = (password, salt) => crypto.scryptSync(password, salt, 32).toString('hex');

async function db(method, body) {
  const res = await fetch(DB_URL, { method, body: body && JSON.stringify(body) });
  if (!res.ok) throw new Error(`Firebase ${res.status}`);
  return res.json();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const stored = (await db('GET')) || {};
    const content = { ...DEFAULTS, ...stored.content };

    if (req.method === 'GET') return res.status(200).json(content);
    if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

    const { action, password = '', data = {}, newPassword = '' } = req.body || {};
    const auth = stored.auth;
    const ok = auth
      ? hash(String(password), auth.salt) === auth.hash
      : String(password) === DEFAULT_PASSWORD;

    if (!ok) {
      await new Promise(r => setTimeout(r, 1500));
      return res.status(401).json({ message: 'رمز عبور اشتباه است.' });
    }
    if (action === 'login') return res.status(200).json(content);
    if (action !== 'save') return res.status(400).json({ message: 'درخواست نامعتبر است.' });

    for (const key of Object.keys(DEFAULTS)) {
      if (key === 'footerBoxEnabled') {
        if (typeof data[key] === 'boolean') content[key] = data[key];
      } else if (key === 'adPosition') {
        if (AD_POSITIONS.includes(data[key])) content[key] = data[key];
      } else if (typeof data[key] === 'string') {
        content[key] = data[key].trim().slice(0, 5000);
      }
    }
    if (!/^https?:\/\//i.test(content.footerLink)) content.footerLink = 'https://' + content.footerLink;

    let nextAuth = auth || null;
    if (newPassword) {
      if (String(newPassword).length < 6) {
        return res.status(400).json({ message: 'رمز جدید باید حداقل ۶ حرف باشد.' });
      }
      const salt = crypto.randomBytes(16).toString('hex');
      nextAuth = { salt, hash: hash(String(newPassword), salt) };
    }

    await db('PUT', { content, auth: nextAuth });
    return res.status(200).json(content);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'خطا در ارتباط با دیتابیس.' });
  }
}
