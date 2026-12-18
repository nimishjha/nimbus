import { Nimbus } from "./Nimbus";
import { showMessageBig } from "./ui";
import { forAll } from "./misc";
import { insertStyle } from "./style";
import { getOne, del } from "./selectors";
import { createSelector } from "./element";
import { logYellow, logSuccess, logInfo } from "./log";

function showClonedElements()
{
	function removeStyle(x) { x.removeAttribute("style"); }
	if(Nimbus.clonedNodesContainer && Nimbus.clonedNodesContainer.children.length)
	{
		document.body.insertBefore(Nimbus.clonedNodesContainer, document.body.firstChild);
		insertStyle("#cloneContainer { position: fixed; top: 10px; left: 10px; width: 400px; height: 400px; border: 2px solid #333; z-index: 2147483647; }", "styleCloneContainer", true);
		forAll("#cloneContainer *", removeStyle);
	}
}

function nodeToString(node)
{
	if(node.nodeType === Node.ELEMENT_NODE)
	{
		const attrs = [node.tagName];
		if(node.id) attrs.push("#" + node.id);
		const cn = getClass(node);
		if(cn) attrs.push("." + cn);
		return attrs.join(" ");
	}
	else
	{
		const parent = node.parentNode;
		if(parent)
			return createSelector(parent);
	}
	return "text node";
}

function clone(elem)
{
	if(elem.tagName.toLowerCase() !== "body")
	{
		const wrapper = document.createElement("section");
		wrapper.appendChild(elem.cloneNode(true));
		Nimbus.clonedNodesContainer.appendChild(wrapper);
	}
}

function getClass(elem)
{
	return elem.className && elem.className.baseVal !== undefined ? elem.className.baseVal : elem.className || '';
}

function addToMessages(messages, mutationType, nodes, filter)
{
	if(filter)
	{
		for(let i = 0, ii = nodes.length; i < ii; i++)
		{
			const node = nodes[i];
			const cn = getClass(node);
			if(cn && cn.includes("nimbusUI"))
				continue;
			if(node.nodeType === Node.ELEMENT_NODE && node.matches(filter))
				messages.push(`${mutationType} ${nodeToString(node)}`);
			else if(node.nodeType === Node.TEXT_NODE)
				messages.push(`${mutationType} text node: ${node.data}`);
		}
	}
	else
	{
		for(let i = 0, ii = nodes.length; i < ii; i++)
		{
			const node = nodes[i];
			const cn = getClass(node);
			if(cn && cn.includes("nimbusUI"))
				continue;
			if(node.nodeType === Node.ELEMENT_NODE)
				messages.push(`${mutationType} ${nodeToString(node)}`);
			else if(node.nodeType === Node.TEXT_NODE)
				messages.push(`${mutationType} text node: ${node.data}`);
		}
	}
}

function logMutations(mutations)
{
	const EXCLUDED_ATTRIBUTES_SET = new Set(["opacity"]);
	const messages = [];
	const targetSet = new Set();
	const targetElementsSet = new Set();
	const attrsSet = new Set();
	for(let i = 0, ii = mutations.length; i < ii; i++)
	{
		const mutation = mutations[i];
		targetSet.add(`mutation target: ${nodeToString(mutation.target)}`);
		targetElementsSet.add(mutation.target);
		if(mutation.type === "childList")
		{
			if(mutation.addedNodes.length)
				addToMessages(messages, "added", mutation.addedNodes, Nimbus.mutationFilterSelector);
			if(mutation.removedNodes.length)
				addToMessages(messages, "removed", mutation.removedNodes, Nimbus.mutationFilterSelector);
		}
		else if(mutation.type === "attributes")
		{
			if(!Nimbus.attributeFilter || (Nimbus.attributeFilter && mutation.attributeName.includes(Nimbus.attributeFilter)))
				if(!EXCLUDED_ATTRIBUTES_SET.has(mutation.attributeName))
					attrsSet.add(`${mutation.attributeName}: ${nodeToString(mutation.target)}`);
		}
	}
	const targetElements = Array.from(targetElementsSet);
	if(targetElements.length)
		for(const te of targetElements)
			if(te.nodeType === Node.ELEMENT_NODE)
				clone(te);
	const targets = Array.from(targetSet);
	if(targets.length)
		logYellow(targets.join("\n"));
	if(messages.length)
		logInfo(messages.join("\n"));

	const attributesMessages = Array.from(attrsSet);
	if(attributesMessages.length)
		logSuccess(attributesMessages.join("\n"));
}

//	Useful for finding out what's changing in the DOM when, for instance, you hover over an element
//	and a popup appears, or similar things that regular developer tools are no good for.
export function toggleMutationObserver(watchAttributes, mutationFilterSelector = null, attributeFilter = null)
{
	if(Nimbus.isObservingMutations)
	{
		Nimbus.observer.disconnect();
		Nimbus.isObservingMutations = false;
		showMessageBig("Stopped observing mutations");
		showClonedElements();
		Nimbus.clonedNodesContainer = null;
		return;
	}
	Nimbus.mutationFilterSelector = mutationFilterSelector;
	Nimbus.attributeFilter = attributeFilter;
	Nimbus.observer = new MutationObserver(logMutations);
	del("#cloneContainer");
	Nimbus.clonedNodesContainer = document.createElement("div");
	Nimbus.clonedNodesContainer.id = "cloneContainer";
	const config = { childList: true, subtree: true };
	let message = "Observing mutations";
	if(watchAttributes)
	{
		config.attributes = true;
		message += " with attributes";
	}
	if(mutationFilterSelector)
		message += ` for elements matching ${mutationFilterSelector}`;
	Nimbus.observer.observe(getOne("body"), config);
	showMessageBig(message);
	Nimbus.isObservingMutations = true;
}
