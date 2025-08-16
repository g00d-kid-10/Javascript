var areDistinct = (str) => {
	var visited = new Array(26).fill(0)
	var n = str.length
	for(var i=0; i<n; i++) {
		if(visited[str.charCodeAt(i) - 'a'.charCodeAt()] == true) {
			return false
		}
		visited[str.charCodeAt(i) - 'a'.charCodeAt()] = true
	}
	return true
}

console.log(areDistinct("heasfffl"))
