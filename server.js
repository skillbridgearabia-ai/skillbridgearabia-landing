const express = require('express');
const path    = require('path');
const app     = express();

// Cache static assets so repeat visits load faster. HTML stays fresh.
app.use((req, res, next) => {
  if (/\.(?:css|js|png|jpe?g|gif|svg|webp|ico|woff2?)$/i.test(req.path)) {
    res.setHeader('Cache-Control', 'public, max-age=604800');
  } else if (req.path === '/' || req.path.endsWith('.html')) {
    res.setHeader('Cache-Control', 'public, max-age=300');
  }
  next();
});

app.get('/investor',    (req, res) => res.sendFile(path.join(__dirname, 'public', 'investor.html')));
app.get('/privacy',     (req, res) => res.sendFile(path.join(__dirname, 'public', 'privacy.html')));
app.get('/terms',       (req, res) => res.sendFile(path.join(__dirname, 'public', 'terms.html')));
app.get('/sitemap.xml', (req, res) => res.sendFile(path.join(__dirname, 'public', 'sitemap.xml')));
app.get('/robots.txt',  (req, res) => res.sendFile(path.join(__dirname, 'public', 'robots.xml')));
app.get('/',            (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));
app.get('*',            (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('SkillBridge Arabia on port ' + PORT));
