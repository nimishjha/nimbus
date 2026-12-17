export const STYLE_FONT_01 = `
	*, p, li { font-family: "swis721 cn bt"; }
	a { text-decoration: none; }
`;

export const STYLE_MIN_FONT_SIZE = `* { font-size: calc(22px + 0.0001vh); line-height: 1.4; }`;

export const STYLE_GITHUB_HIDE_DELETE_DIFFS = ".blob-num-deletion, .blob-code-deletion { display: none; }";

export const STYLE_DIM_BODY = "html, body { background: #000; color: #AAA; } body { opacity: 0.8; }";

export const STYLE_REVEAL_LINK_ATTRIBUTES = `
	a[id]::after { content: "id: "attr(id); background: #000; color: #c0c; padding: 1px 5px; font-weight: bold; }
	a[href]::after { content: "href: "attr(href); background: #000; color: #0b0; padding: 1px 5px; font-weight: bold; }
	a[name]::after { content: "name: "attr(name); background: #000; color: #cc0; padding: 1px 5px; font-weight: bold; }

	a[id][href]::after { content: "id: "attr(id)" href: "attr(href); background: #000; color: #88c; padding: 1px 5px; font-weight: bold; }
	a[id][name]::after { content: "id: "attr(id)" name: "attr(name); background: #000; color: #c90; padding: 1px 5px; font-weight: bold; }
	a[href][name]::after { content: "href: "attr(href)" name: "attr(name); background: #500; color: #c00; padding: 1px 5px; font-weight: bold; }

	a[id][href][name]::after { content: "id: "attr(id)" href: "attr(href)" name: "attr(name); background: #000; color: #c00; padding: 1px 5px; font-weight: bold; }
`;

export const STYLE_SIMPLE_NEGATIVE = `
	html, body, body[class] { background: #000; font-family: "swis721 cn bt"; font-size: 22px; }
	*, *[class], *[class][class] { background: rgba(0,0,0,0.4); color: #B0B0B0; border-color: transparent; background-image: none; border-radius: 0; font-size: calc(16px + 0.00001vh); font-family: "swis721 cn bt"; }
	*::before, *::after { opacity: 0.25; }
	span, input, button { border-radius: 0; }
	h1, h2, h3, h4, h5, h6, b, strong, em, i { color: #AAA; }
	mark { color: #FF0; }
	a, a[class] *, * a[class] { color: #05C; }
	a:hover, a:hover *, a[class]:hover *, * a[class]:hover { color: #CCC; }
	a:visited, a:visited *, a[class]:visited *, * a[class]:visited { color: #C55; }
	*[class*=stock][class] { background: #080; }
	*[class*=hover][class] { background: #000; }
	button[class], button[class][class], input[class], textarea[class] { border: 1px solid #333; background: #333; color: #AAA; }
	button[class]:focus, button[class][class]:focus, input[class]:focus, textarea[class]:focus, button[class]:hover, input[class]:hover, textarea[class]:hover { border: 1px solid #CCC; color: #FFF; }
	img, svg { opacity: 0.5; }
	img:hover, a:hover img { opacity: 1; }
`;

export const STYLE_SIMPLE_NEGATIVE_2 = `
	html { background: #000; font-size: 20px; }
	body { background: #181818; color: #888; font-family: "swis721 cn bt"; max-width: 1200px; margin: 0 auto; padding: 100px; }
	* { box-shadow: none; background-image: none; font-family: inherit; border-radius: 0; }
	*::before, *::after { opacity: 0.25; }
	table { border-collapse: collapse; }
	nav, header, footer { background: #111; }
	div { background: #181818; }
	td { background: #1C1C1C; }
	ol, ul, li { background: transparent; }
	div, tr, td { border: 0; }
	a:link { color: #c50; background: #111; }
	a:visited { color: #a55; background: #111; }
	a:hover, a:focus { color: #cc5; background: #222; }
	span, input, button { border-radius: 0; }
	span { border: 0; color: inherit; }
	input { background: #111; border: 1px solid #333; }
	button { background: #111; border: 1px solid #555; }
	img, svg { opacity: 0.5; }
`;

export const STYLE_SIMPLE_NEGATIVE_3 = `
	html { background: #000; color: #999; font-size: 18px; }
	body { background: #222; padding: 10rem; margin: 1rem 10rem; }
	pre { padding: 1rem };
	pre, code { background: #000; font-family: "swis721 cn bt"; font-weight: bold; }
	h1, h2, h3, h4, h5, h6 { background: #111; color: #AAA; padding: 0.5rem 1rem; margin: 0 0 2px 0; font-weight: normal; }
	p { background: #282828; padding: 0.5rem 1rem; margin: 0 0 2px 0; }
	a { text-decoration: none; }
`;

export const STYLE_VIEW_VIDEO_01 = `
	html { background: #000; color: #999; font-size: 12px; }
	body { background: #000; overflow: hidden; }
	* { border: 0; text-shadow: none; font-size: 12px; color: #555; }
	a { text-decoration: none; }
	img { display: none; }
	.jw-text-track-display { opacity: 0.75; margin-top: 30px; }
	.jw-text-track-cue { background: transparent; line-height: 1.4; font-size: 14px; }
`;

export const STYLE_OUTLINE_ELEMENTS = `
	header, footer, article, aside, section, div, canvas { box-shadow: inset 3px 3px #500, inset -3px -3px #500; padding: 10px; }
	form, input, button, label { box-shadow: inset 3px 3px #C60, inset -3px -3px #C60; background: rgba(255, 150, 0, 0.2); }
	table, tr, td { box-shadow: inset 3px 3px #644, inset -3px -3px #644; }
	th { box-shadow: inset 3px 3px #644, inset -3px -3px #644; }
	ul, ol { box-shadow: inset 3px 3px #0A0, inset -3px -3px #0A0; }
	li { box-shadow: inset 3px 3px #070, inset -3px -3px #070; }
	font { box-shadow: inset 3px 3px #C60, inset -3px -3px #C60; }
	abbr { box-shadow: inset 3px 3px #A40, inset -3px -3px #A40; }
	nobr { box-shadow: inset 3px 3px #A0A, inset -3px -3px #A0A; }
	cite { box-shadow: inset 3px 3px #0C0, inset -3px -3px #0A0; }
	p { box-shadow: inset 3px 3px #505, inset -3px -3px #505; }
	sup, sub, small, span, label { display: inline-block; margin: 0 10px 0 0; padding: 3px 5px; border: 2px solid #950; padding: 3px 5px; }
	sup[id], sub[id], small[id], span[id], label[id] { box-shadow: inset 3px 3px #a00, inset -3px -3px #a00; }
	footnote span { border: 3px solid #c09; }
	.nimbusUI, .nimbusUI * { box-shadow: none; }
`;

export const STYLE_SHOW_SELECTORS = `
	*[class]::before { content: attr(class); color: #C90; background: #000; padding: 3px 6px; font: bold 18px "Swis721 Cn BT"; }
	*[id]::before { content: attr(id); color: #C00; background: #000; padding: 3px 6px; font: bold 18px "Swis721 Cn BT"; }
	*[id][class]::before { content: "#"attr(id)" ."attr(class); color: #C05; background: #000; padding: 3px 6px; font: bold 18px "Swis721 Cn BT"; }
	h1::after, h2::after, h3::after, h4::after, h5::after, h6::after { color: #AAA; background: #000; padding: 3px 6px; font: bold 18px "SF Mono"; float: right; }
	h1::after { content: "h1"; }
	h2::after { content: "h2"; }
	h3::after { content: "h3"; }
	h4::after { content: "h4"; }
	h5::after { content: "h5"; }
	h6::after { content: "h6"; }
	sup::after, sub::after, span::after, small::after { display: inline-block; padding: 1px 5px; background: #000; color: #999; font-size: 20px; font-weight: bold; }
	sup::after { content: "sup"; }
	sub::after { content: "sub"; }
	span::after { content: "span"; }
	small::after { content: "small"; }
	label::after { content: "label"; }
	span::before { content: attr(class); background: #000; color: #aa0; font-weight: bold; padding: 1px 5px; margin: 0 2px; }
	message::before, autocompleteinputwrapper::before, autocompleteinputwrapper *::before, #userInputWrapper::before, #userInputWrapper *::before, .nimbusUI::before { content: none; }
	message, message *, autocompleteinputwrapper, autocompleteinputwrapper *, #userInputWrapper, #userInputWrapper * { box-shadow: none; }
	.nimbusUI::before, .nimbusUI *::before { content: none; }
	.nimbusUI[id]::before, .nimbusUI[id] *::after { content: none; }
	.nimbusUI[class]::before, .nimbusUI[class] *::after { content: none; }
`;

export const STYLE_SHOW_SELECTORS_MINIMAL = `
	*[class]::before, *[id]::before, *[id][class]::before { background: #000; padding: 2px 6px; font: bold 18px "Swis721 Cn BT"; }
	*[class]::before { content: attr(class); color: #C90; }
	*[id]::before { content: attr(id); color: #C00; background: #000; }
	*[id][class]::before { content: "#"attr(id)" ."attr(class); color: #C0C; background: #000; }

	.nimbusUI::before, .nimbusUI *::before { content: none; }
	.nimbusUI[id]::before, .nimbusUI[id] *::after { content: none; }
	.nimbusUI[class]::before, .nimbusUI[class] *::after { content: none; }
`;

export const STYLE_PAD_BLOCK_ELEMENTS = "div, p, hgroup, article, nav, footnote, header, footer { margin: 4px; padding: 4px; }";

export const STYLE_SHOW_TABLE_STRUCTURE = "th { background-image: linear-gradient(45deg, #000, #888); } td { background-image: linear-gradient(45deg, #000, #555); } th *, td * { background: transparent; color: #FFF; fill: #999; }";

export const STYLE_INSPECTOR = `
	body.inspector { padding-bottom: 30vh; }
	div#inspector { padding: 5px 10px; position: fixed; left: 0; bottom: 0; width: 50%; min-width: 500px; height: 30vh; overflow: hidden; background:#000; color: #900; text-align:left; z-index: 2147483647; font: bold 18px "Swis721 Cn BT", verdana; letter-spacing: 0; box-shadow: none; min-height: 30vh; margin: 0; }
	#inspector.onTop { bottom: auto; top: 0; }
	#inspector b { color:#C90; }
	#inspector em { font-style: normal; color: #C90; }
	kbd { color: #a80; font-family: "sf mono"; font-weight: bold; }
	.hovered { filter: contrast(1.5); }
	#inspector div { box-shadow: none; margin: 0; padding: 0; }
	#inspector::after, #inspector div::after { display: none; }
`;

export const STYLE_INVERT_IMAGES = `
	:root
	{
		--imgFilter: invert(1) hue-rotate(180deg) brightness(0.7);
		--imgHoverFilter: invert(1) hue-rotate(180deg) brightness(1);
	}
	img { filter: var(--imgFilter) !important; }
	img:hover { filter: var(--imgHoverFilter) !important; }
`;

export const STYLE_INDICATE_LINK_ATTRIBUTES = `
	*[id]::before { content: " "; background: #c00; width: 10px; height: 10px; margin-right: 6px; display: inline-block; border: 5px solid #000; }
	a[id]::before { content: none; }
	a[id], a[href], a[id][href] { padding-right: 8px !important; }
	a[id] { box-shadow: inset -4px 0 #c00 !important; }
	a[href] { box-shadow: inset -4px 0 #55c !important; }
	a[name] { box-shadow: inset -4px 0 #cc0 !important; }
	a[id][name] { box-shadow: inset -4px 0 #806 !important; }
	a[id][href][name] { box-shadow: inset -4px 0 #c0a !important; }
	a[id][href] { box-shadow: inset -4px 0 #0c0 !important; }
`;

export const STYLE_REVEAL_LINK_ID_AND_HREF = `
	a[href]::after, a[id]::before { background: #000; padding: 2px 6px; font: bold 18px "Swis721 Cn BT"; }
	a[href]::after { content: attr(href); color: #07b; }
	a[id]::before { content: attr(id); color: #c09; }
`;

export const STYLE_REPLACE_IMAGES = `
	rt { margin: 10px 0; padding: 20px; display: block; background: #181818; font: 12px verdana; text-align: left; }
	rt a { color: #888; }
	rt:before { content: ""; display: block; width: 10px; height: 15px; border: 2px solid #AAA; float: left; margin: -3px 20px 0 0; }
`;

export const STYLE_SHOW_LINK_TARGET = `
	:target { box-shadow: inset 2px 2px #486, inset -2px -2px #486; }
	:target::before { background: #000; color: #486; padding: 1px 5px; content: attr(id); font-weight: bold; }
`;

export const STYLE_NEGATIVE = `html { background: #180000; font-size: 20px; }
html body, #nimbus body { background: #200000; color: rgba(255, 0, 0, 0.66); border: 0; font-size: 20px; font-family: "swis721 cn bt"; font-style: normal; line-height: 1.35; }
form { font-family: inherit; font-size: 20px; }

body.pad100 { padding: 100px 200px; }
body.pad100 table { width: 100%; }
body.pad100 td, body.pad100 th { padding: 3px 10px; vertical-align: top; text-align: left; }
body.pad100 ul { list-style: none; }
body.pad100 li { padding: 5px 0 5px 10px; margin: 0 0 2px 0; }
body.pad100 ul li { border-width: 0 0 0 5px; border-style: solid; }
body.pad100 img { max-width: 100%; display: block; }
body.pad100 section { padding: 10px; border-width: 3px; border-style: solid; margin: 100px 0; }
body.xwrap { width: 1200px; margin: 0 auto; padding: 100px 200px; }

h1, h1[class], h2, h2[class], h3, h3[class], h4, h4[class], h5, h5[class], h6, h6[class]
{ color: inherit; margin-top: 2px; margin-bottom: 2px; border: 0; font-family: "swis721 cn bt"; font-weight: normal; line-height: inherit; background: #100000; }
body.pad100 h1, body.pad100 h1[class], body.pad100 h2, body.pad100 h2[class], body.pad100 h3, body.pad100 h3[class], body.pad100 h4, body.pad100 h4[class], body.pad100 h5, body.pad100 h5[class], body.pad100 h6, body.pad100 h6[class]
{ padding: 10px 1rem; margin: 2px 0 2px -1rem; }

.pad100 h1 { font-size: 2.4rem; }
.pad100 h2 { font-size: 2.0rem; }
.pad100 h3 { font-size: 1.6rem; }
.pad100 h4 { font-size: 1.4rem; }
.pad100 h5 { font-size: 1.2rem; }
.pad100 h6 { font-size: 1.0rem; }

section, quote, quoteauthor, body.pad100 ul li { border-color: rgba(100, 0, 0, 0.1); }
footnote, quote, quoteauthor { display: block; margin: 2px 0; border-style: solid; border-width: 0 0 0 20px; color: rgba(100, 0, 0, 0.66); font-size: 1rem; }
footnote { border-color: rgba(100, 0, 0, 0.25); }
rp { border-color: rgba(100, 0, 0, 0.05); }

quote { padding: 1rem 2rem; }
quoteauthor { padding: 0.5rem 2rem; border-style: solid; text-align: right; }
footnote { padding: 0.5em 10px; border-width: 0 0 0 10px; }
documentheading { display: block; margin: 0 0 100px 0; padding: 10px 0; border-width: 10px 0; }
slideshow { display: block; background: #170000; padding: 10px; }
slideshow::after { content: " "; clear: both; display: block; }
img { opacity: 0.5; }
img:hover { opacity: 1; }

hgroup, article, caption, blockquote, center, col, colgroup, div, div[class], form, li, main, noscript, ol, p, section, summary, ul, video
	{ background: transparent; color: inherit; border: none; font-family: "swis721 cn bt"; font-size: inherit; font-style: normal; line-height: inherit; }
div[class*="modal"], div[class*="popover"] { background: #151515; }
section { background: inherit; color: inherit; }
aside { background-color: #300; color: inherit; padding: 10px; }

abbr, acronym, address, applet, area, audio, b, base, bdo, big, cite, code, command, datalist, del, details, dfn, dir, em,
fieldset, font, i, ins, label, legend, link, mark, meter, optgroup, option, output, param, progress, q, rp, rt, ruby, s, select, small, source, strike, strong, time, title, u, var, wbr, xmp
{ background: inherit; color: inherit; font-family: inherit; font-size: inherit; font-style: normal; line-height: inherit; }
sub, sup { font-size: 16px; font-family: inherit; line-height: 1.2; }
header, header[class], footer, footer[class], nav, nav[class] { background: #120000; }
span, span[class] { font-family: inherit; font-size: inherit; line-height: inherit; color: inherit; background: inherit; }
span.italic, span.txit { color: #CC0; }
span.bold, span.txbd { color: #CC0; font-weight: bold; }

hr { height: 4px; background: #170000; border-color: #170000; border-style: solid; border-width: 0; margin: 40px 0; }
legend { background: #110000; }
container { border: 2px solid #F00; margin: 10px; display: block; padding: 10px; }
figure { border: 0; background: #170000; padding: 10px 0; margin: 2px 0 0 0; }
figcaption { background: #170000; color: inherit; padding: 10px 20px; margin-left: 20px; }
annotation { background: #000; color: inherit; padding: 1rem 2rem; display: block; margin: 10px 0 10px -30px; border-style: solid; border-color: #900; border-width: 2px 2px 2px 20px; }
ruby { margin: 10px 0; background: #000; color: #c70; padding: 20px 30px; display: block; font-size: 20px; border-left: 10px solid #F90; }
rp { margin: 10px 0; background: #110000; color: #888; padding: 40px; display: block; font: 20px "swis721 cn bt"; border-style: solid; border-width: 50px 0; overflow-x: hidden; }
rt { margin: 10px 0; padding: 20px; display: block; background: #110000; font: 12px Verdana; text-align: left; }
rt:before { content: ""; display: block; width: 10px; height: 15px; border: 2px solid #808080; float: left; margin: -3px 20px 0 0; }

button, select, textarea, input, input[class], input[type] { background: #180000; color: #900; -moz-appearance: none; border-radius: 0; border: 0; font-family: inherit; font-size: 20px; }
select, textarea { border: 0; box-shadow: none; }
html input[type="checkbox"] { width: 24px; height: 24px; background: #300; }
button:hover, button:focus, input[type="submit"]:hover, input[type="submit"]:focus, input[type="button"]:hover, input[type="button"]:focus { background: #120000; color: #C00; border-color: #C00; }
select:focus, textarea:focus, input:focus { color: #BBB; outline: 0; background: #0c0000; box-shadow: none; }
html small textarea[class] { font: 12px Verdana; }
span[class*="button"] { background: #180000; color: #900; border: 0; border-radius: 0; }
span[class*="button"]:hover, span[class*="button"]:focus { background: #120000; color: #C00; }

autocompleteinputwrapper input, autocompleteinputwrapper input[class] { font-size: 40px; color: #BBB; }
autocompleteinputwrapper input div, autocompleteinputwrapper input[class] div { color: #BBB; }

a, a:link, a[class], a[id] { color: #A60; text-decoration: none; text-shadow: none; font: inherit; border: 0; background: inherit; }
a[class*="btn"] { background: #333; }
button[class*="active"], a[class*="active"], a[class*="selected"] { outline: 2px solid #6c0; }
a:visited, a:visited * { color: #840; text-decoration: none; }
a:active, a:hover, a:focus, a:hover *, a:focus * { color: #C90; text-decoration: none; outline: 0; }
.pagination a:link { font: bold 30px "swis721 cn bt"; border: 0; background: #170000; padding: 10px; }

p { margin: 0; padding: 5px 0; }
blockquote { margin: 0 0 6px 0; padding: 20px 40px; border-left: 10px solid #170000;  }
blockquote blockquote { padding: 0 0 0 40px; }

table { border-collapse: collapse; }
table, tr, td, th { margin: 0; padding: 0; line-height: inherit; font: 20px/1.4 "swis721 cn bt"; color: inherit; border: 0; }
table, tbody, tr, td { background: inherit; }
thead, th { background: #170000; }
tr:nth-child(odd) td , tr:nth-child(odd) th { background-color: #080000; }
tr:nth-child(even) td , tr:nth-child(even) th { background-color: #100000; }

cite, u, em, i { font-weight: normal; font-style: normal; text-decoration: none; color: #B55; }
b, strong { font-weight: bold; font-style: normal; text-decoration: none; color: #B55; }
a u, a em, a i, a b, a strong, a div, a span { color: inherit; }
small { font-size: 80%; }

dl, dl[class] { border-style: solid; border-width: 0 0 0 20px; background: #110000; font: inherit; line-height: inherit; }
dt, dt[class] { padding: 0.5em 10px; margin: 2px 0; background: #110000; border-width: 0 0 0 20px; border-style: solid; font: inherit; line-height: inherit; }
dd, dd[class] { padding: 0.25em 10px; margin: 2px 0; background: #190000; border-width: 0 0 0 60px; border-style: solid; font: inherit; line-height: inherit; }

code { font: inherit; padding: 1px 2px; background: #0C0C0C; color: #999; }
tt { font: Consolas; padding: 1px 2px; background: #0C0C0C; color: #06C; }
kbd { font: Consolas; padding: 1px 2px; background: #0C0C0C; color: #3E0; }
samp { font: Consolas; padding: 1px 2px; background: #0C0C0C; color: #0CC; }
pre { background: #0c0000; color: rgba(255, 0, 0, 0.65); border-style: solid; border-width: 0 0 0 10px; border-color: rgba(255, 0, 0, 0.25); padding: 10px 20px; overflow-x: auto; }
pre p { margin: 0; padding: 0; }
pre { font-family: "Swis721 Cn BT"; font-size: 18px; font-weight: bold; line-height: 1.2; }
pre * { font: inherit; text-recoration: none; }

pre em { color: #00AAFF; }
pre i { color: #0088CC; }
pre b { color: #44EEFF; }
pre u { color: #6677EE; }
pre dfn { color: #8888CC; }
pre s { color: #6677CC; }
pre q1 { color: #1CF; background: #003040; }
pre q2 { color: #57F; background: #203040; }
pre c1 { color: #AABBCC; background: #303840; }
pre c2 { color: #88BBEE; background: #304050; }
pre b1 { color: #11FF00; }
pre b2 { color: #00FFFF; }
pre b3 { color: #EEAAFF; }
pre xk { color: #0099FF; }
pre xh { color: #AADDCC; }

X0 { color: #664477; }
X1 { color: #6677CC; }
X2 { color: #6644BB; }
X3 { color: #666688; }
X4 { color: #6666FF; }
X5 { color: #774488; }
X6 { color: #667777; }
X7 { color: #667766; }
X8 { color: #6655DD; }
X9 { color: #666677; }
X10 { color: #6644AA; }
X11 { color: #777788; }
X12 { color: #665566; }
X13 { color: #7744DD; }
X14 { color: #774488; }
X15 { color: #6677EE; }

XC { color: #1CF; background: #247; }
XK { color: #1177CC; }
XO { color: #11AACC; }
XP { color: #11FF00; }
XS { color: #1CF; background: #113060; }

mark, markgreen, markred, markblue, markpurple, markyellow, markwhite { padding: 2px 0; line-height: inherit; }
mark { background: #400; color: #a00; }
markgreen { background: #150; color: #3F0; }
markred { background: #400; color: #C00; }
markblue { background: #005; color: #05D; }
markpurple { background: #408; color: #C7F; }
markyellow { background: #804800; color: #FF0; }
markwhite { background: #000; color: #DDD; }

user { background: #000; padding: 2px 10px; border-left: 10px solid #09F; margin: 0; }
author { display: block; font-size: 24px; background: #170000; color: #FFF; padding: 2px 10px; border-left: 10px solid #AF0; margin: 0; }
reference, internalref { background: #000; color: #AAA; padding: 1px 5px; }
comment { display: block; padding: 20px 40px; border-style: solid; border-width: 0 0 0 10px; background: #110000; margin-bottom: 2px; }
ind { display: block; padding-left: 50px; }
warning, info, error { display: block; border-width: 2px 2px 2px 20px; border-style: solid; padding: 1rem 2rem; margin: 10px 0; }
warning { background: #420; border-color: #C70; }
info { background: #035; border-color: #07C; }
error { background: #600; border-color: #D40; }
tag { background: #333; color: #888; padding: 2px 4px; margin: 0 5px 0 0; }
comment, section, article, main, footer, header, fieldset, dl, dt, dd, blockquote { border-color: rgba(255, 0, 0, 0.2); }
.markd { box-shadow: inset 2px 2px #855, inset -2px -2px #855; background: #000; }
`;
