import urllib.request
import re

queries = [
    'Jinguchaa+song+Tamil',
    'Sugar+Baby+Thug+Life',
    'Muththa+Mazhai+Thug+Life',
    'Vinveli+Nayaga+Tamil+song',
    'Anju+Vanna+Poove+Tamil+song',
    'O+Maara+Tamil+song',
    'Asakaayan+Tamil+song',
    'Spark+Tamil+song',
    'Dhama+Dhama+Tamil+song',
    'Lavender+Neramae+Tamil+song',
    'Tholanja+Manasu+Tamil+song',
    'Por+Theme+Tamil+song',
    'Jimikki+Ponnu+Varisu',
    'Og+Sambavam+Tamil+song',
    'Kadhal+Psycho+Tamil+song',
    'Ponnana+Kannu+Tamil+song',
    'Fear+Song+Leo',
    'Un+Nenapey+Maaran',
    'God+Bless+U+Tamil+song',
    'Hayyoda+Jawan+Tamil',
]

for q in queries:
    url = 'https://html.duckduckgo.com/html/?q=' + q
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            html = r.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(q, 'ERROR', e)
        continue
    m = re.search(r'https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}', html)
    if not m:
        m = re.search(r'www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}', html)
    print(q, '=>', m.group(0) if m else 'NO_LINK')
