# python3 dev/build-draft.py -> proto/preview/jawad-life-draft.html (fragment; the publish skeleton wraps it) + dev-index.html (local doctype wrapper)
# CSS is Kazim Life's draft CSS re-keyed to the dusk rose of «مغيب الشمس»; body = _body.html; script = _script.js
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent; D = ROOT / 'proto' / 'preview'
src = (pathlib.Path.home() / 'Desktop/projects/kazim-life/proto/preview/kazim-life-draft.html').read_text(encoding='utf-8').split('\n')
css = '\n'.join(src[5:226]); assert css.startswith('<style>') and css.rstrip().endswith('</style>')
i = css.find('/* Layout'); j = css.find('*/', i) + 2
css = css[:i] + """/* Layout: one RTL scroll film in the grammar of the nine sister sites: night bands carry pinned canvas scenes,
   vellum bands carry the reading. Re-keyed for al-Jawad (ع): a plum-black night and the rose of the afterglow in
   «عند مغيب الشمس» (the sidr tree at the mosque of al-Musayyab, al-Irshad 2:288), gold for verses and the disc.
   His cloak keeps the burnt saffron he was given in Rida Life (holy.js 'jawad'), so the two sites draw him alike.
   Single committed dark look, like its sisters. */""" + css[j:]
R = [('--night: #0a0b08', '--night: #0b080b'), ('--night2: #0f110c', '--night2: #120c11'), ('--night3: #161a12', '--night3: #1c131a'),
     ('--acc: #6e7a34', '--acc: #9a4470'), ('--acc-hi: #c3cf8c', '--acc-hi: #eaa9c2'), ('--acc-deep: #1a1f10', '--acc-deep: #23111b'), ('--cloak: #555c34', '--cloak: #a8621e'),
     ('--paper: #ece4cf', '--paper: #efe5d6'), ('--on-paper: #1b1c17', '--on-paper: #1d181a'), ('--on-paper-dim: #575a4c', '--on-paper-dim: #5d5157'),
     ('--paper-line: rgba(110, 122, 52, .34)', '--paper-line: rgba(154, 68, 112, .34)'), ('--paper-acc: #4f5a22', '--paper-acc: #7b2f55'),
     ('rgba(195, 207, 140,', 'rgba(234, 169, 194,'), ('rgba(110, 122, 52,', 'rgba(154, 68, 112,'), ('rgba(10, 11, 8,', 'rgba(11, 8, 11,'), ('#1c2113', '#22121b')]
for a, b in R:
    assert a in css, a
    css = css.replace(a, b)
head = '\n'.join(src[:5]).replace('مسودة سيرة الكاظم (ع)', 'مسودة سيرة الجواد (ع)'); assert 'الجواد' in head
segs = sum(len([x for x in l.split(' || ')[1].split('…') if x.strip()]) for l in (ROOT / 'dev/sources_quotes.txt').read_text(encoding='utf-8').strip().split('\n') if ' || ' in l)
ar = lambda n: ''.join('٠١٢٣٤٥٦٧٨٩'[int(d)] for d in str(n))
body = (D / '_body.html').read_text(encoding='utf-8').replace('{{SEGS}}', ar(segs))
js = (D / '_script.js').read_text(encoding='utf-8')
frag = head + '\n' + css + '\n\n' + body + '\n<script src="holy.js"></script>\n<script>\n' + js + '</script>\n'
(D / 'jawad-life-draft.html').write_text(frag, encoding='utf-8')
(D / 'dev-index.html').write_text('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n' + frag + '\n</body>\n</html>\n', encoding='utf-8')
print('draft', len(frag), 'bytes;', segs, 'segments')
