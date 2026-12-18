import { Nimbus } from "./Nimbus";
import { del } from "./selectors";
import { showMessageBig } from "./ui";
import { ylog } from "./log";
import { zeroPad } from "./misc";
import { STYLE_NEGATIVE } from "./stylesheets";

export function insertStyle(str, id, important)
{
	const style = document.createElement("style");
	style.type = "text/css";

	if(id && id.length)
	{
		style.id = id;
		const existingStyle = document.getElementById(id);
		if(existingStyle)
			existingStyle.remove();
	}

	if(important)
		str = str.replace(/!important/g, " ").replace(/;/g, " !important;");
	str = "\n" + str.replace(/\n\t+/g, "\n");

	const head = document.querySelector("head");
	if(!head)
		document.documentElement.insertBefore(document.createElement("head"), document.documentElement.firstChild);

	style.appendChild(document.createTextNode(str));
	head.appendChild(style);
	head.appendChild(document.createTextNode("\n"));
}

export function insertStyleHighlight()
{
	if(document.querySelector("#styleHighlight")) return;
	const s = `
		.${Nimbus.markerClass} { box-shadow: inset 2px 2px #c00, inset -2px -2px #c00; padding: 2px; background: #000; }
		.focused { box-shadow: inset 0px 1000px #000; color: #FFF; }
		.${Nimbus.markerClass}2 { box-shadow: inset 2px 2px #00c, inset -2px -2px #00c; padding: 2px; }
		.${Nimbus.markerClass}3 { box-shadow: inset 2px 2px #1c0, inset -2px -2px #1c0; padding: 2px; }
		.${Nimbus.markerClass}::after, .${Nimbus.markerClass}2::after { content: " "; display: block; clear: both; }
		a.${Nimbus.markerClass}::after, span.${Nimbus.markerClass}::after { content: ""; display: inline; clear: none; }
		mark, markgreen, markred, markblue, markpurple, markyellow, markwhite { padding: 3px 0; line-height: inherit; }
		mark { background: #303336; color: #808488; }
		markgreen  { background: #030; color: #0A0; }
		markred    { background: #500; color: #E33; }
		markblue   { background: #005; color: #66D; }
		markpurple { background: #180030; color: #60A; }
		markyellow { background: #603000; color: #cc0; }
		markwhite  { background: #000; color: #b0b0b0; }
		::selection { background: #600; color: #000; }
	`;
	insertStyle(s, "styleHighlight", true);
}

export function toggleNimbusStyles()
{
	function isNimbusStyle(item)
	{
		return item.id && item.id.indexOf("style") === 0;
	}
	const nimbusStyles = Array.from(document.querySelectorAll("style")).filter(isNimbusStyle);
	for(const style of nimbusStyles)
		style.disabled = !style.disabled;
}

export function insertStyleNegative()
{
	insertStyle(STYLE_NEGATIVE, "styleNegative", true);
}

export function toggleWebsiteSpecificStyle()
{
	const style = document.querySelector("#websiteSpecificStyle");
	if(style)
		style.disabled = !style.disabled;
}

export function toggleStyle(str, id, important)
{
	if(id && id.length && document.querySelector("#" + id))
	{
		del("#" + id);
		return;
	}
	insertStyle(str, id, important);
}

export function getAllInlineStyles()
{
	let styleText = "";
	const styleElements = document.querySelectorAll("style");
	for(const styleElement of styleElements)
		for(const rule of styleElement.sheet.cssRules)
			styleText += rule.cssText + "\n";
	return styleText;
}

export function getNonNimbusStylesheets()
{
	function excludeNimbusStylesheets(styleSheet)
	{
		return !(styleSheet.id && styleSheet.id.startsWith("style"));
	}
	return Array.from(document.styleSheets).filter(excludeNimbusStylesheets);
}

export function getAllCssRulesForElement(elem)
{
	const styleSheets = getNonNimbusStylesheets();
	const rules = [];
	for(const styleSheet of styleSheets)
		for(const rule of styleSheet.cssRules)
			if(elem.matches(rule.selectorText))
				rules.push(rule.cssText);
	return rules;
}

export function getAllCssRulesMatching(str)
{
	const styleSheets = getNonNimbusStylesheets();
	const matchingRules = [];
	for(const styleSheet of styleSheets)
	{
		const rules = Array.from(styleSheet.cssRules).filter(rule => rule.cssText.includes(str));
		for(const rule of rules)
			matchingRules.push(rule);
	}
	return matchingRules;
}

export function showCssRulesMatching(str)
{
	const rules = getAllCssRulesMatching(str);
	for(const rule of rules)
		ylog(rule.cssText);
}

export function forceReloadCss()
{
	showMessageBig("Force-reloading CSS");
	const styleLinks = document.getElementsByTagName('link');
	for(let i = 0, ii = styleLinks.length; i < ii; i++)
	{
		const styleSheet = styleLinks[i];
		if(styleSheet.rel.toLowerCase().indexOf('stylesheet') >= 0 && styleSheet.href)
		{
			const h = styleSheet.href.replace(/(&|%5C?)forceReload=\d+/, '');
			styleSheet.href = h + (h.indexOf('?') >= 0 ? '&' : '?') + 'forceReload=' + new Date().valueOf();
		}
	}
}

export function generateColorMapStyle(tagName, property, numClasses)
{
	const rules = [];
	for(let i = 0; i < numClasses; i++)
		rules.push(`${tagName}.c${zeroPad(i + 1)} { ${property}: var(--color${zeroPad(i + 1, 2)}); }`);
	insertStyle(rules.join("\n"), "styleMap" + tagName);
}
