import { highlightInTextNodes } from "./highlight";
import { getTextNodesUnderSelector } from "./xpath";

function replaceUnicodeSuperscriptDigitsInReferences()
{
	const replacements = {
		"\u2070": "0",
		"\u00b9": "1",
		"\u00b2": "2",
		"\u00b3": "3",
		"\u2074": "4",
		"\u2075": "5",
		"\u2076": "6",
		"\u2077": "7",
		"\u2078": "8",
		"\u2079": "9",
	};

	const regularExpressions = {};
	const keys = Object.keys(replacements);
	for(let i = 0, ii = keys.length; i < ii; i++)
	{
		const key = keys[i];
		regularExpressions[key] = new RegExp(key, 'g');
	}

	const textNodes = getTextNodesUnderSelector("reference");
	for(let i = 0, ii = textNodes.length; i < ii; i++)
	{
		const textNode = textNodes[i];
		let nodeText = textNode.data;
		for(let j = 0, jj = keys.length; j < jj; j++)
		{
			const key = keys[j];
			nodeText = nodeText.replace(regularExpressions[key], replacements[key]);
		}
		textNode.data = nodeText;
	}
}

export function fixUnicodeReferences()
{
	highlightInTextNodes(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, "reference");
	replaceUnicodeSuperscriptDigitsInReferences();
}
