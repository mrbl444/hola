import type { Encyclical } from '@/data/encyclicals';

export async function downloadEPUB(encyclical: Encyclical): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();

  zip.file('mimetype', 'application/epub+zip');

  // META-INF
  zip.folder('META-INF')!.file('container.xml', `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`);

  const oebps = zip.folder('OEBPS')!;

  // CSS
  oebps.file('style.css', `
body { font-family: Georgia, serif; margin: 2em; color: #222; line-height: 1.7; }
h1 { color: #781414; font-size: 2em; border-bottom: 2px solid #b8860b; padding-bottom: .3em; }
h2 { color: #781414; font-size: 1.4em; margin-top: 1.5em; }
h3 { color: #555; font-size: 1.1em; }
p { margin: 0.8em 0; text-align: justify; }
.cover { text-align: center; padding: 4em 2em; background: #781414; color: #fff; }
.cover h1 { color: #ffd700; border: none; }
.cover .subtitle { font-style: italic; font-size: 1.2em; }
.cover .meta { margin-top: 1em; font-size: 0.9em; opacity: 0.8; }
.key-point { background: #fdf6e3; border-left: 4px solid #b8860b; padding: 0.5em 1em; margin: 0.5em 0; }
`);

  // Cover page
  const coverHtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>${encyclical.title}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
<div class="cover">
  <h1>${encyclical.title}</h1>
  <p class="subtitle">${encyclical.subtitle}</p>
  <p class="meta">${encyclical.type} — ${encyclical.date}</p>
  <p class="meta">Papa Francisco</p>
</div>
</body></html>`;
  oebps.file('cover.html', coverHtml);

  // Summary page
  const summaryHtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>Resumen</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
<h2>Resumen</h2>
<p>${encyclical.summary.medium.replace(/\n/g, '</p><p>')}</p>
<h3>Puntos Clave</h3>
${encyclical.summary.keyPoints.map((pt) => `<div class="key-point">${pt}</div>`).join('\n')}
</body></html>`;
  oebps.file('summary.html', summaryHtml);

  // Chapter files
  const chapterItems: string[] = [];
  encyclical.chapters.forEach((ch, i) => {
    const fname = `chapter${i + 1}.html`;
    chapterItems.push(fname);
    const chHtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>${ch.title}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
<h2>${ch.title}</h2>
${ch.content.map((p) => `<p>${p}</p>`).join('\n')}
</body></html>`;
    oebps.file(fname, chHtml);
  });

  // OPF
  const manifestItems = [
    `<item id="cover" href="cover.html" media-type="application/xhtml+xml"/>`,
    `<item id="summary" href="summary.html" media-type="application/xhtml+xml"/>`,
    `<item id="css" href="style.css" media-type="text/css"/>`,
    ...chapterItems.map((f, i) => `<item id="ch${i + 1}" href="${f}" media-type="application/xhtml+xml"/>`),
  ].join('\n    ');

  const spineItems = [
    `<itemref idref="cover"/>`,
    `<itemref idref="summary"/>`,
    ...chapterItems.map((_, i) => `<itemref idref="ch${i + 1}"/>`),
  ].join('\n    ');

  const opf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${encyclical.title}: ${encyclical.subtitle}</dc:title>
    <dc:creator>Papa Francisco</dc:creator>
    <dc:language>es</dc:language>
    <dc:identifier id="bookid">urn:uuid:${encyclical.slug}</dc:identifier>
    <dc:date>${encyclical.date}</dc:date>
    <dc:description>${encyclical.description}</dc:description>
  </metadata>
  <manifest>
    ${manifestItems}
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
  </manifest>
  <spine toc="ncx">
    ${spineItems}
  </spine>
</package>`;
  oebps.file('content.opf', opf);

  // NCX
  const navPoints = [
    `<navPoint id="cover" playOrder="1"><navLabel><text>Portada</text></navLabel><content src="cover.html"/></navPoint>`,
    `<navPoint id="summary" playOrder="2"><navLabel><text>Resumen</text></navLabel><content src="summary.html"/></navPoint>`,
    ...chapterItems.map((f, i) => `<navPoint id="ch${i + 1}" playOrder="${i + 3}"><navLabel><text>${encyclical.chapters[i].title}</text></navLabel><content src="${f}"/></navPoint>`),
  ].join('\n    ');

  const ncx = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE ncx PUBLIC "-//NISO//DTD ncx 2005-1//EN" "http://www.daisy.org/z3986/2005/ncx-2005-1.dtd">
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head><meta name="dtb:uid" content="urn:uuid:${encyclical.slug}"/></head>
  <docTitle><text>${encyclical.title}</text></docTitle>
  <navMap>
    ${navPoints}
  </navMap>
</ncx>`;
  oebps.file('toc.ncx', ncx);

  const blob = await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/epub+zip',
    compression: 'DEFLATE',
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${encyclical.slug}.epub`;
  a.click();
  URL.revokeObjectURL(url);
}
