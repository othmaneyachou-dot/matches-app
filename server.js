const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

app.use(express.static(path.join(__dirname, 'public')));

const channels = [
  { id: 1, name: 'Al Jazeera Arabic', category: 'News', live: true, url: 'https://live-hls-web-aja.getaj.net/AJA/index.m3u8' },
  { id: 2, name: 'Al Jazeera English', category: 'News', live: true, url: 'https://live-hls-web-aje.getaj.net/AJE/index.m3u8' },
  { id: 3, name: 'France 24 Arabic', category: 'News', live: true, url: 'https://static.france24.com/live/F24_AR_HI_HLS/live_web.m3u8' },
  { id: 4, name: 'France 24 English', category: 'News', live: true, url: 'https://static.france24.com/live/F24_EN_HI_HLS/live_web.m3u8' },
  { id: 5, name: 'DW Arabic', category: 'News', live: true, url: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwarablive/stream.m3u8' },
  { id: 6, name: 'BBC Arabic', category: 'News', live: true, url: 'https://vs-cmaf-pushbarcelona-aka.akamaized.net/__cl/cmaf/bbcarabic/index.m3u8' },
  { id: 7, name: 'Red Bull TV', category: 'Sports', live: true, url: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8' },
  { id: 8, name: 'FIFA+ Live', category: 'Sports', live: true, url: 'https://d2w4gt1l7u1v4z.cloudfront.net/fifaplus/master.m3u8' },
  { id: 9, name: 'beIN Sports Test', category: 'Sports', live: true, url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
  { id: 10, name: 'Mux Test Stream', category: 'Sports', live: true, url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
  { id: 11, name: 'NASA TV', category: 'Documentary', live: true, url: 'https://ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8' },
  { id: 12, name: 'Bloomberg TV', category: 'Business', live: true, url: 'https://bloomberg.com/media-manifest/streams/us.m3u8' },
  { id: 13, name: 'Euronews Arabic', category: 'News', live: true, url: 'https://rakuten-euronews-arabic-1-eu.rakuten.wurl.tv/playlist.m3u8' },
  { id: 14, name: 'Sky News Arabia', category: 'News', live: true, url: 'https://stream.skynewsarabia.com/hls/sna.m3u8' }
];

app.get('/api/channels', (req, res) => {
  const cat = req.query.category;
  if (cat && cat !== 'All') {
    return res.json(channels.filter(c => c.category === cat));
  }
  res.json(channels);
});

app.get('/api/categories', (req, res) => {
  const cats = ['All', ...new Set(channels.map(c => c.category))];
  res.json(cats);
});

app.listen(PORT, () => {
  console.log('IPTV Server running at http://localhost:' + PORT);
});
