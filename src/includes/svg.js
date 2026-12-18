export function makePathPointsIntegers()
{
	const paths = document.querySelectorAll("path");
	for(const path of paths)
		path.setAttribute("d", path.getAttribute("d").replace(/\.\d+/g, ""));
}
