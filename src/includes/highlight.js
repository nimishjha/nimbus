import { Nimbus } from "./Nimbus";
import { showMessageBig, showMessageError } from "./ui";
import { get, getNodeContainingSelection, getFirstBlockParent, selectBySelectorAndText, selectByTagNameAndText } from "./selectors";
import { getMarkedElements, unmarkAll } from "./mark";
import { insertStyleHighlight } from "./style";
import { logString, logYellow, logError, logColors, logStyles } from "./log";
import { getNext } from "./array";
import { containsOnlyPlainText } from "./elementAndNodeTests";
import { getTextNodesUnderPre, getTextNodesUnderSelector, getTextNodesUnderElement, xPathSelect } from "./xpath";
import { escapeForRegExp } from "./misc";
import { normalizeHTML, makePlainText, unwrapElement, deleteClass, createElement, unwrapAll, wrapElement, wrapElementInner, deleteLeadingAndTrailingEmptyTextNodes } from "./element";
import { removeLineBreaks } from "./string";
import { REFERENCE_TAGNAME } from "./constants";
import { createRegexFromString } from "./misc";

export function highlightInPres(str, tagName = "markyellow")
{
	const regex = new RegExp(str, 'g');
	highlightCodeInPreTextNodes(regex, tagName);
}

export function highlightCodeInPreTextNodes(regex, tagName)
{
	const nodes = getTextNodesUnderPre();
	if(!nodes) return;
	for(const node of nodes)
		highlightInTextNodeRegex(node, regex, tagName, true);
}

export function highlightCodePunctuation()
{
	highlightCodeInPreTextNodes(/[\{\}\[\]\(\)\|]/g, "xp");
}

export function highlightCodeStrings()
{
	highlightCodeInPreTextNodes(/''/g, "xs");
	highlightCodeInPreTextNodes(/""/g, "xs");
	highlightCodeInPreTextNodes(/'[^']+'/g, "xs");
	highlightCodeInPreTextNodes(/"[^"]+"/g, "xs");
}

export function highlightCodeKeywords(keywords)
{
	const keywordClause = '(' + keywords.join('|') + ')';
	const regex = new RegExp("\\b" + keywordClause + "\\b", "g");
	highlightCodeInPreTextNodes(regex, "xk");
}

export function highlightCodeComments()
{
	highlightCodeInPreTextNodes(/[^:]\/\/[^\n]+/g, "xc");
	highlightCodeInPreTextNodes(/[\s]\/\/[^\n]+/g, "xc");
	highlightCodeInPreTextNodes(/^\/\/[^\n]+/g, "xc");
	makePlainText("xc");
}

export function highlightInTextNodes(regex, tagName)
{
	const nodes = getTextNodesUnderSelector("body");
	if(!nodes) return;
	for(const node of nodes)
		highlightInTextNodeRegex(node, regex, tagName);
}

export function highlightInTextNodesCreatingRegexFromString(str, g, ci)
{
	highlightInTextNodes(createRegexFromString(str, g, ci), Nimbus.highlightTagName);
}

export function highlightMatchesUnderSelector(selector, str, isCaseSensitive = false)
{
	insertStyleHighlight();
	const textNodes = getTextNodesUnderSelector(selector);
	const regexFlags = isCaseSensitive ? "g" : "gi";
	const regex = new RegExp(escapeForRegExp(str), regexFlags);
	for(let i = 0, ii = textNodes.length; i < ii; i++)
		highlightInTextNodeRegex(textNodes[i], regex);
}

export function highlightMatchesInElementRegex(elem, regex)
{
	insertStyleHighlight();
	const textNodes = getTextNodesUnderElement(elem);
	for(let i = 0, ii = textNodes.length; i < ii; i++)
		highlightInTextNodeRegex(textNodes[i], regex);
}

export function highlightAllMatchesInDocument(str, isCaseSensitive = false)
{
	highlightMatchesUnderSelector("body", str, isCaseSensitive);
}

export function highlightAllMatchesInDocumentCaseSensitive(str)
{
	highlightAllMatchesInDocument(str, true);
}

export function highlightAllMatchesInDocumentRegex(regex)
{
	const textNodes = getTextNodesUnderSelector("body");
	for(let i = 0, ii = textNodes.length; i < ii; i++)
		highlightInTextNodeRegex(textNodes[i], regex);
}

export function highlightAllMatchesInDocumentWithWordExpansion(str)
{
	let regex = new RegExp("(\\w*" + escapeForRegExp(str) + "\\w*)", "gi");
	highlightAllMatchesInDocumentRegex(regex);
}

export function toggleHighlight()
{
	const markedElements = getMarkedElements();
	if(markedElements.length)
		removeHighlightsFromMarkedElements();
	else
		highlightSelectedElement();
}

export function moveLeadingAndTrailingReferencesOutOfHighlight(highlightElement)
{
	const firstChild = highlightElement.firstChild;
	if(firstChild && firstChild.nodeType === 1 && firstChild.tagName === REFERENCE_TAGNAME)
		highlightElement.insertAdjacentElement("beforebegin", firstChild);
	const lastChild = highlightElement.lastChild;
	if(lastChild && lastChild.nodeType === 1 && lastChild.tagName === REFERENCE_TAGNAME)
		highlightElement.insertAdjacentElement("afterend", lastChild);
}

export function highlightSelectedElement(tag)
{
	const MAX_LENGTH = 7000;
	let node = getNodeContainingSelection();
	if(node && node.parentNode && node.tagName !== "BODY" && node.textContent.length < MAX_LENGTH)
	{
		const highlightTagName = tag ? tag : Nimbus.highlightTagName;
		const element = getFirstBlockParent(node);
		if(element.firstChild && element.firstChild.nodeType === 1 && element.firstChild.tagName.toLowerCase() === highlightTagName)
			return;
		deleteLeadingAndTrailingEmptyTextNodes(element);
		wrapElementInner(element, highlightTagName);
		moveLeadingAndTrailingReferencesOutOfHighlight(element.firstChild);
	}
}

export function unhighlightSelectedElement()
{
	let node = getNodeContainingSelection();
	if(node && node.parentNode && node.tagName !== "BODY")
	{
		const element = getFirstBlockParent(node);
		const marks = element.querySelectorAll("mark, markyellow, markred, markgreen, markblue, markpurple, markwhite");
		for(let i = 0, ii = marks.length; i < ii; i++)
			unwrapElement(marks[i]);
	}
}

export function highlightLinksInPres()
{
	const pres = get("pre");
	const linkRegex = /(http[s]*:\/\/[^\s\r\n]+)/g;
	for(let i = 0, ii = pres.length; i < ii; i++ )
	{
		const pre = pres[i];
		if(linkRegex.test(pre.textContent))
			pre.innerHTML = pre.innerHTML.replace(linkRegex, '<a href="' + "$1" + '">' + "$1" + '</a>');
	}
}

export function removeAllHighlights()
{
	unwrapAll("mark, markyellow, markred, markgreen, markblue, markpurple, markwhite, hl1, hl2, hl3, hl4");
	deleteClass("trMark");
	deleteClass("trMarkYellow");
	deleteClass("trMarkRed");
	deleteClass("trMarkGreen");
	deleteClass("trMarkBlue");
	deleteClass("trMarkPurple");
	deleteClass("trMarkWhite");
	document.body.normalize();
}

export function removeHighlightsFromMarkedElements()
{
	const markedElements = getMarkedElements();
	for(let i = 0, ii = markedElements.length; i < ii; i++)
	{
		const element = getFirstBlockParent(markedElements[i]);
		const marks = element.querySelectorAll("mark, markyellow, markred, markgreen, markblue, markpurple, markwhite");
		for(let i = 0, ii = marks.length; i < ii; i++)
			unwrapElement(marks[i]);
	}
	unmarkAll();
}

export function highlightElements(elems)
{
	const elements = elems.nodeType ? [elems] : elems;
	if(!(elements && elements.length))
	{
		showMessageError("highlightElements(): no elements given");
		return;
	}
	const firstElement = elements[0];
	const highlightTagName = Nimbus.highlightTagName;
	//	Assumption: the elements are all of the same type
	if(firstElement.tagName === "TR")
	{
		highlightTableRows(elements);
		return;
	}
	else if(Nimbus.BLOCK_TAGS_SET.has(firstElement.tagName))
	{
		for(let i = 0, ii = elements.length; i < ii; i++)
			wrapElementInner(elements[i], highlightTagName);
	}
	else
	{
		for(let i = 0, ii = elements.length; i < ii; i++)
			wrapElement(elements[i], highlightTagName);
	}
}

function stripLeadingAndTrailingReferenceNumbers(str)
{
	return str.replace(/([\."'])\d+$/, "$1").replace(/^\d+ ([A-Z])/, "$1");
}

function getIndexNearSelection(text, searchString, startIndex)
{
	const sortFunc = (a, b) => a.diff - b.diff;
	const index = text.toLowerCase().indexOf(searchString.toLowerCase());
	const diffs = [];
	if(index + searchString.length < startIndex)
	{
		const matches = text.matchAll(new RegExp(searchString, "gi"));
		for(const match of matches)
			diffs.push({
				index: match.index,
				diff: Math.abs(startIndex - match.index)
			});

		if(diffs.length)
		{
			diffs.sort(sortFunc);
			return diffs[0].index;
		}
	}
	return index;
}

function replacePeriodsInAcronyms(text)
{
	return text.replace(
		/\b([A-Za-z0-9](?:\.[A-Za-z0-9])+)\.?/g,
		(match, acronym) => {
			const withUnderscores = acronym.replace(/\./g, '_');
			return match.endsWith('.') ? withUnderscores + '_' : withUnderscores;
		}
	);
}

function normalizeForSelectionExpansion(str)
{
	const strSpacesNormalized = str.replace(/\s+/g, " ");
	const strAbbreviationsReplaced = replacePeriodsInAcronyms(strSpacesNormalized);
	return [strSpacesNormalized, strAbbreviationsReplaced];
}

function expandSelectionToWordBoundaries(node, selection, startIndex)
{
	const EMDASH = "\u2014";
	const [strSpacesNormalized, strAbbreviationsReplaced] = normalizeForSelectionExpansion(node.textContent);
	let index1 = getIndexNearSelection(strSpacesNormalized, selection, startIndex);
	if(index1 === -1)
	{
		logError("expandSelectionToWordBoundaries: could not find selection in text");
		return selection;
	}
	let index2 = index1 + selection.length;
	const regexLeft = /[\w\.\?!,'"\(\)\u2018\u201C]/;
	const regexRight = /[\w\.\?!,;'"\(\)\u2019\u201D]/;
	while(regexLeft.test(strAbbreviationsReplaced[index1]) && index1 > 0)
		index1--;
	if(strAbbreviationsReplaced[index1] === EMDASH)
		index1++;
	while(strAbbreviationsReplaced[index2] && regexRight.test(strAbbreviationsReplaced[index2]) && index2 < strAbbreviationsReplaced.length)
		index2++;
	const expandedSelection = strSpacesNormalized.substring(index1, index2).trim();
	return stripLeadingAndTrailingReferenceNumbers(expandedSelection).trim();
}

function expandSelectionToSentenceBoundaries(node, selection, startIndex)
{
	const [strSpacesNormalized, strAbbreviationsReplaced] = normalizeForSelectionExpansion(node.textContent);
	let index1 = getIndexNearSelection(strSpacesNormalized, selection, startIndex);
	if(index1 === -1)
	{
		logError("expandSelectionToSentenceBoundaries: could not find selection in text");
		return selection;
	}
	let index2 = index1 + selection.length;
	const regexLeft = /[\.\?!]/;
	const regexRight = /[\.\?!]/;
	while(!regexLeft.test(strAbbreviationsReplaced[index1]) && index1 > 0)
		index1--;
	while(strAbbreviationsReplaced[index2] && !regexRight.test(strAbbreviationsReplaced[index2]) && index2 < strAbbreviationsReplaced.length)
		index2++;
	if(index2 < strAbbreviationsReplaced.length - 1 && /['"\)]/.test(strAbbreviationsReplaced[index2 + 1]) )
		index2++;
	index1++;
	if(/['"\)]/.test(strAbbreviationsReplaced[index1]))
		index1++;
	if(index1 < 4)
		index1 = 0;
	if(index2 < strAbbreviationsReplaced.length - 1)
		index2++;
	if(index2 > strAbbreviationsReplaced.length - 4)
		index2 = strAbbreviationsReplaced.length;
	const expandedSelection = strSpacesNormalized.substring(index1, index2).trim();
	return stripLeadingAndTrailingReferenceNumbers(expandedSelection).trim();
}

export function getFirstElementParent(node)
{
	return node.nodeType === Node.ELEMENT_NODE ? node : node.parentNode;
}

function getNodeOffset(element, node)
{
	const textNodes = getTextNodesUnderElement(element);
	let offset = 0;
	for(const textNode of textNodes)
	{
		if(textNode === node)
			break;
		offset += textNode.data.length;
	}
	return offset;
}

export function highlightSelection(mode = "sentence")
{
	const selection = window.getSelection();
	if(!selection)
	{
		showMessageBig("Nothing selected");
		return;
	}

	if(selection.anchorOffset === selection.focusOffset)
	{
		if(selection.anchorOffset === 0 || selection.anchorOffset === selection.anchorNode.textContent.length)
		{
			showMessageBig("Nothing selected");
			return;
		}

		const range = document.createRange();
		range.setStart(selection.anchorNode, selection.anchorOffset - 1);
		range.setEnd(selection.anchorNode, selection.anchorOffset + 1);
		selection.removeAllRanges();
		selection.addRange(range);
		selection.modify("extend", "forward", "word");
	}

	const element = getFirstBlockParent(selection.anchorNode);
	if(!element)
	{
		showMessageBig("Couldn't get element containing selection");
		return;
	}

	const startIndex = Math.min(selection.anchorOffset, selection.focusOffset) + getNodeOffset(element, selection.anchorNode);
	const selectionText = removeLineBreaks(selection.toString()).trim();

	if(element.tagName !== "PRE")
		normalizeHTML(element);

	if(selectionText.length)
	{
		const expandedSelectionText = mode === "word" ?
			expandSelectionToWordBoundaries(element, selectionText, startIndex) :
			expandSelectionToSentenceBoundaries(element, selectionText, startIndex);

		if(selection.anchorNode === selection.focusNode && selection.anchorNode.data.includes(expandedSelectionText))
			highlightInTextNode(selection.anchorNode, expandedSelectionText);
		else
			highlightTextInElement(element, expandedSelectionText, startIndex);
	}
	else
		showMessageBig("Could not get selection text");
}

export function highlightTextInElement(element, searchString, startIndex)
{
	const isPlainTextMatch = highlightInElementTextNodesStartingAtIndex(element, searchString, startIndex);
	if(!isPlainTextMatch)
		highlightTextAcrossTags(element, searchString, startIndex);
}

function getNodeContainingIndex(element, startIndex)
{
	const nodes = getTextNodesUnderElement(element);
	let len = 0;
	for(const node of nodes)
	{
		len += node.data.length;
		if(startIndex <= len)
			return node;
	}
	return null;
}

export function highlightInElementTextNodes(element, searchString, tagName)
{
	const nodes = getTextNodesUnderElement(element);
	const regex = new RegExp(searchString, "gi");
	for(const node of nodes)
		highlightInTextNodeRegex(node, regex, tagName);
}

export function highlightInElementTextNodesStartingAtIndex(element, searchString, startIndex)
{
	const nodes = getTextNodesUnderElement(element);
	const node = nodes.length === 1 ? nodes[0] : getNodeContainingIndex(element, startIndex);
	if(node)
	{
		// todo: handle the case when the search string occurs multiple times in the same node
		const index = nodes.length === 1 ? getIndexNearSelection(node.data, searchString, startIndex) : node.data.indexOf(searchString);
		if(index !== -1)
		{
			const textBeforeMatch = node.data.substring(0, index);
			const textOfMatch = node.data.substring(index, index + searchString.length);
			const textAfterMatch = node.data.substring(index + searchString.length);
			const replacement = document.createDocumentFragment();
			const highlight = document.createElement(Nimbus.highlightTagName);
			highlight.appendChild(document.createTextNode(textOfMatch));
			if(textBeforeMatch)
				replacement.appendChild(document.createTextNode(textBeforeMatch));
			replacement.appendChild(highlight);
			if(textAfterMatch)
				replacement.appendChild(document.createTextNode(textAfterMatch));
			node.parentNode.replaceChild(replacement, node);
			return true;
		}
	}
	else
	{
		logError("could not get node");
	}

	return false;
}

export function highlightInTextNode(textNode, searchString)
{
	if(textNode.data.length === searchString.length)
	{
		const replacement = document.createElement(Nimbus.highlightTagName);
		replacement.textContent = textNode.data;
		textNode.parentNode.replaceChild(replacement, textNode);
	}
	else
	{
		const replacement = document.createDocumentFragment();
		const highlightElement = document.createElement(Nimbus.highlightTagName);
		const startIndex = textNode.data.indexOf(searchString);
		const endIndex = startIndex + searchString.length;

		if(startIndex > 0)
			replacement.appendChild(document.createTextNode(textNode.data.substring(0, startIndex)));

		highlightElement.textContent = textNode.data.substring(startIndex, endIndex);
		replacement.appendChild(highlightElement);

		if(endIndex < textNode.data.length)
			replacement.appendChild(document.createTextNode(textNode.data.substring(endIndex)));

		textNode.parentNode.replaceChild(replacement, textNode);
	}
}

export function highlightInTextNodeRegex(textNode, regex, highlightTagName, doNotCollapseSpaces)
{
	const tagName = highlightTagName || Nimbus.highlightTagName;
	const nodeText = doNotCollapseSpaces ? textNode.data : textNode.data.replace(/\s+/g, " ");
	if(nodeText.search(regex) === -1)
		return;
	const parentNode = textNode.parentNode;
	if(!parentNode)
		return;
	const replacementNodes = [];
	if(regex.global)
	{
		const matches = nodeText.matchAll(regex);
		let lastIndex = 0;
		for(const match of matches)
		{
			const matchedString = match[0];
			const matchIndex = match.index;
			if(matchIndex > lastIndex)
				replacementNodes.push(document.createTextNode(nodeText.substring(lastIndex, matchIndex)));
			replacementNodes.push(createElement(tagName, { textContent: matchedString }));
			lastIndex = matchIndex + matchedString.length;
		}
		if(lastIndex < nodeText.length)
			replacementNodes.push(document.createTextNode(nodeText.substring(lastIndex)));
	}
	else
	{
		const match = nodeText.match(regex);
		const matchedString = match[0];
		const matchIndex = match.index;
		if(matchIndex > 0)
			replacementNodes.push(document.createTextNode(nodeText.substring(0, matchIndex)));
		replacementNodes.push(createElement(tagName, { textContent: matchedString }));
		replacementNodes.push(document.createTextNode(nodeText.substring(matchIndex + matchedString.length)));
	}
	const frag = document.createDocumentFragment();
	for(const node of replacementNodes)
		frag.appendChild(node);
	parentNode.replaceChild(frag, textNode);
}

export function highlightAllStrings(...args)
{
	for(const arg of args)
		highlightAllMatchesInDocument(arg);
}

export function highlightByTagNameAndText(tagName, str)
{
	const elems = selectByTagNameAndText(tagName, str);
	if(elems && elems.length)
		highlightElements(elems);
}

export function highlightTableRows(rows)
{
	const trHighlightClass = Nimbus.trHighlightClass[Nimbus.highlightTagName];
	for(let i = 0, ii = rows.length; i < ii; i++)
		rows[i].classList.add(trHighlightClass);
}

export function highlightAllTextNodesMatching(str)
{
	insertStyleHighlight();
	str = str.toLowerCase();
	const textNodes = xPathSelect(`//body//text()[not(ancestor::${Nimbus.highlightTagName})]`);
	let count = 0;
	for(let i = 0, ii = textNodes.length; i < ii; i++)
	{
		const textNode = textNodes[i];
		const nodeText = textNode.data;
		const parentNode = textNode.parentNode;
		if(~nodeText.toLowerCase().indexOf(str) && parentNode)
		{
			const repl = document.createElement(Nimbus.highlightTagName);
			repl.textContent = nodeText;
			parentNode.replaceChild(repl, textNode);
			count++;
		}
	}
	if(count)
		showMessageBig(count + " text nodes containing " + str + " highlighted");
}

export function highlightOnMutation(str)
{
	const HIGHLIGHT_TAGNAME = Nimbus.highlightTagName.toUpperCase();

	highlightAllTextNodesMatching(str);

	function handleMutations(mutationRecords)
	{
		let shouldHandleThisMutation = true;
		for(const mutationRecord of mutationRecords)
		{
			if(mutationRecord.addedNodes)
			{
				for(const addedNode of mutationRecord.addedNodes)
				{
					if((addedNode.tagName && addedNode.tagName === HIGHLIGHT_TAGNAME) || (addedNode.className && addedNode.classList.contains("nimbusUI")))
					{
						shouldHandleThisMutation = false;
						break;
					}
				}
			}
			if(!shouldHandleThisMutation)
				break;
		}

		if(shouldHandleThisMutation)
			highlightAllTextNodesMatching(str);
	}
	const observer = new MutationObserver(handleMutations);
	const config = { childList: true, subtree: true };
	observer.observe(document.querySelector("body"), config);
}

export function highlightBySelectorAndText(selector, str)
{
	const highlightTagName = Nimbus.highlightTagName;
	const elements = selectBySelectorAndText(selector, str);
	let i = elements.length;
	showMessageBig(`Found ${i} elements`);
	if(!i)
		return;
	if(elements[0].tagName === "TR")
		while(i--)
			elements[i].classList.add(Nimbus.trHighlightClass[highlightTagName]);
	else
		highlightElements(elements);
	insertStyleHighlight();
}

export function highlightLinksWithHrefContaining(str)
{
	const highlightTagName = Nimbus.highlightTagName;
	const links = document.getElementsByTagName("a");
	let i = links.length;
	while(i--)
	{
		const link = links[i];
		if(~link.href.indexOf(str))
			wrapElementInner(link, highlightTagName);
	}
}

export function setHighlightTag(tagName)
{
	showMessageBig({ text: `Highlight tag is ${tagName}`, tag: tagName }, false, true);
	Nimbus.highlightTagName = tagName;
}

export function cycleHighlightTag()
{
	const nextTag = getNext(Nimbus.highlightTagName, Nimbus.highlightTagNameList);
	showMessageBig({ text: `Highlight tag is ${nextTag}`, tag: nextTag }, false, true);
	Nimbus.highlightTagName = nextTag;
}

export function resetHighlightTag()
{
	const nextTag = Nimbus.highlightTagNameList[0];
	if(Nimbus.highlightTagName === nextTag)
		return;
	showMessageBig({ text: `Highlight tag is ${nextTag}`, tag: nextTag }, false, true);
	Nimbus.highlightTagName = nextTag;
}

function normalizeText(s)
{
	return s.replace(/[\s\n]+/g, " ");
}

function createNodeData(elem)
{
	const nodes = elem.childNodes;
	const nodeData = [];
	let length = 0;
	const normTextArray = [];
	for(let i = 0; i < nodes.length; i++)
	{
		const node = nodes[i];
		let normText = node.nodeType === 3 ? normalizeText(node.data) : normalizeText(node.textContent);
		if(i > 0)
		{
			if(nodeData[i - 1].text.endsWith(" ") && normText.startsWith(" "))
				normText = normText.slice(1);
		}
		normTextArray.push(normText);
		const startIndex = length;
		length += normText.length;
		nodeData.push({ node, text: normText, length: normText.length, startIndex, endIndex: length });
	}

	const joinedText = normTextArray.join("");
	if(joinedText.includes("  "))
		console.error("Duplicate spaces found in joined text");

	return nodeData;
}

function getNodesSpanningString(nodeData, index1, index2)
{
	const startAndEndNodeIndices = [];
	const indicesOfNodesSpanningString = [];
	const nodesSpanningString = [];

	let i = 0;
	for(; i < nodeData.length; i++)
	{
		if(index1 < nodeData[i].endIndex)
		{
			startAndEndNodeIndices.push(i);
			break;
		}
	}
	for(; i < nodeData.length; i++)
	{
		if(index2 <= nodeData[i].endIndex)
		{
			startAndEndNodeIndices.push(i);
			break;
		}
	}

	for(let j = startAndEndNodeIndices[0]; j <= startAndEndNodeIndices[1]; j++)
		indicesOfNodesSpanningString.push(j);

	for(let j = 0; j < indicesOfNodesSpanningString.length; j++)
		nodesSpanningString.push(nodeData[indicesOfNodesSpanningString[j]]);

	return nodesSpanningString;
}

function logNode(node, label)
{
	const { blue, black, gray, yellow } = logColors;
	if(label)
	{
		if(node.nodeType === Node.TEXT_NODE)
			console.log(`%c ${label} %ctext node %c${node.data}`, yellow, black, gray);
		else
			console.log(`%c ${label} %c${node.tagName} %c${node.innerHTML}`, yellow, black, blue);
	}
	else
	{
		if(node.nodeType === Node.TEXT_NODE)
			console.log(`%ctext node %c${node.data}`, black, gray);
		else
			console.log(`%c${node.tagName} %c${node.innerHTML}`, black, blue);
	}
}

function logDocumentFragment(frag, label)
{
	if(label)
		logYellow("\t".repeat(5) + "begin " + label + "\t".repeat(5));
	for(const node of frag.childNodes)
		logNode(node);
	if(label)
		logYellow("\t".repeat(5) + "end " + label + "\t".repeat(5));
}

export function italicizeSelection()
{
	const selection = window.getSelection();
	const tagName = Nimbus.italicTag || "i";
	if(!selection.toString().length)
	{
		showMessageBig("Nothing selected");
		return;
	}

	let selectionText = removeLineBreaks(selection.toString());
	const node = selection.anchorNode;
	const focusNode = selection.focusNode;

	if(node === focusNode)
	{
		let index1 = Math.min(selection.anchorOffset, selection.focusOffset);
		let index2 = Math.max(selection.anchorOffset, selection.focusOffset);
		const precedingSpaces = selectionText.match(/^\s/);
		const trailingSpaces = selectionText.match(/\s$/);
		if(precedingSpaces) index1 += precedingSpaces.length;
		if(trailingSpaces) index2 -= trailingSpaces.length;
		selectionText = selectionText.trim();

		const frag = document.createDocumentFragment();
		if(index1 > 0)
		{
			let textBeforeSelection = node.data.substring(0, index1);
			frag.appendChild(document.createTextNode(textBeforeSelection));
		}
		frag.appendChild(createElement(tagName, { textContent: selectionText }));
		if(index2 < node.textContent.length)
		{
			let textAfterSelection = node.data.substring(index2);
			frag.appendChild(document.createTextNode(textAfterSelection));
		}
		node.parentNode.replaceChild(frag, node);
	}
	else
	{
		const firstNodeParent = getFirstBlockParent(node);
		const lastNodeParent = getFirstBlockParent(focusNode);
		if(firstNodeParent !== lastNodeParent)
		{
			showMessageError("Selection needs to be contained within a block element");
		}
		else
		{
			const tempHighlightTagName = Nimbus.highlightTagName;
			Nimbus.highlightTagName = tagName;
			highlightTextAcrossTags(node.parentNode, selectionText);
			Nimbus.highlightTagName = tempHighlightTagName;
		}
	}
}

export function highlightTextAcrossTags(element, searchString, startIndex)
{
	const { green, blue, black, yellow } = logColors;
	const { styleHeading } = logStyles;

	Nimbus.consoleLog(`%chighlightTextAcrossTags in %c${element.tagName}%c${searchString}`, styleHeading + black, styleHeading + blue, styleHeading + green);

	const indivisibleElementTypes = new Set(["A", "B", "I", "EM", "STRONG", REFERENCE_TAGNAME]);
	const nodeData = createNodeData(element);
	const elemText = normalizeText(element.textContent);
	const index1 = getIndexNearSelection(elemText, searchString, startIndex);
	const index2 = index1 + searchString.length;

	if(index1 === -1)
	{
		showMessageError("Search string not found in element");
		return;
	}

	const nodesSpanningString = getNodesSpanningString(nodeData, index1, index2);
	const nodesSpanningStringLastIndex = nodesSpanningString.length - 1;

	Nimbus.consoleLog(`%cselection spans ${nodesSpanningString.length} nodes`, yellow);

	if(nodesSpanningString.length > 1)
	{
		const firstNodeParent = nodesSpanningString[0].node.parentNode;
		const lastNodeParent = nodesSpanningString[nodesSpanningStringLastIndex].node.parentNode;
		if(firstNodeParent !== lastNodeParent)
		{
			showMessageError("Invalid highlight attempted: selection needs to start and end within the same element");
			return;
		}
	}
	else
	{
		if(nodesSpanningString[0].node.nodeType === Node.ELEMENT_NODE)
		{
			logYellow("selection is contained in an element which is not the block parent");
			highlightTextAcrossTags(nodesSpanningString[0].node, searchString);
			return;
		}
		else
		{
			highlightInTextNode(nodesSpanningString[0].node, searchString);
			return;
		}
	}

	const replacement = document.createDocumentFragment();
	const highlightElement = document.createElement(Nimbus.highlightTagName);

	const nodeToReplace = nodesSpanningString[0].node;

	{
		const node = nodeToReplace;
		const nodeText = nodesSpanningString[0].text;
		const localStartIndex = index1 - nodesSpanningString[0].startIndex;
		const localSearchString = nodeText.substring(localStartIndex);

		logNode(node, "first node");

		logString(localSearchString, "first node localSearchString");

		if(node.nodeType === Node.ELEMENT_NODE)
		{
			logYellow("first node is element node, appending to highlight");
			highlightElement.appendChild(node.cloneNode(true));
		}
		else
		{
			if(localStartIndex === 0)
			{
				highlightElement.appendChild(document.createTextNode(nodeText));
			}
			else
			{
				const textBeforeMatch = nodeText.substring(0, localStartIndex);
				const textOfMatch = nodeText.substring(localStartIndex);
				replacement.appendChild(document.createTextNode(textBeforeMatch));
				highlightElement.appendChild(document.createTextNode(textOfMatch));
			}
		}
	}

	for(let i = 1; i < nodesSpanningStringLastIndex; i++)
	{
		highlightElement.appendChild(nodesSpanningString[i].node);
	}

	{
		const node = nodesSpanningString[nodesSpanningStringLastIndex].node;
		const nodeText = nodesSpanningString[nodesSpanningStringLastIndex].text;

		logNode(node, "last node");

		const localEndIndex = index2 - nodesSpanningString[nodesSpanningStringLastIndex].startIndex;
		const localSearchString = searchString.slice(-localEndIndex);
		logString(localSearchString, "last node localSearchString");

		if(node.nodeType === Node.ELEMENT_NODE)
		{
			if(indivisibleElementTypes.has(node.tagName))
			{
				highlightElement.appendChild(node);
				replacement.appendChild(highlightElement);
			}
			else if(containsOnlyPlainText(node))
			{
				if(localEndIndex === nodeText.length)
				{
					highlightElement.appendChild(node);
					replacement.appendChild(highlightElement);
				}
				else
				{
					const textOfMatch = nodeText.substring(0, localEndIndex);
					const textAfterMatch = nodeText.substring(localEndIndex);
					node.textContent = textOfMatch;
					highlightElement.appendChild(node);
					replacement.appendChild(highlightElement);
					if(textAfterMatch === " ")
						replacement.appendChild(document.createTextNode(" "));
					else
						replacement.appendChild(createElement(node.tagName, { textContent: textAfterMatch }));
				}
			}
			else
			{
				highlightTextAcrossTags(node, localSearchString);
				replacement.appendChild(highlightElement);
			}
		}
		else
		{
			if(localEndIndex === nodeText.length)
			{
				highlightElement.appendChild(node);
				replacement.appendChild(highlightElement);
			}
			else
			{
				const textOfMatch = nodeText.substring(0, localEndIndex);
				const textAfterMatch = nodeText.substring(localEndIndex);

				highlightElement.appendChild(document.createTextNode(textOfMatch));
				if(highlightElement.textContent.length)
					replacement.appendChild(highlightElement);
				replacement.appendChild(document.createTextNode(textAfterMatch));
				node.remove();
			}
		}
	}

	logDocumentFragment(replacement, "replacement fragment");

	nodeToReplace.parentNode.replaceChild(replacement, nodeToReplace);
}
