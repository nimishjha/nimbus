import { showMessage } from "./ui";
import { outputToPre } from "./log";
import { Nimbus } from "./Nimbus";

export function collectHoveredLink()
{
	const link = document.querySelector("a:hover");
	if(link)
	{
		showMessage(link.href);
		Nimbus.collectedLinks.push(link.href);
	}
}

export function showCollectedLinks()
{
	outputToPre(Nimbus.collectedLinks.join("\n"));
	Nimbus.collectedLinks = [];
}
