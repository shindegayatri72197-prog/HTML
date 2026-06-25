let n = 6;
let pattern = "";

for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
        if (i == 1 || i == n || j == 1 || j == n) {
            pattern += "*";
        } else {
            pattern += " ";
        }
    }
    pattern += "\n";
}

document.getElementById("output").textContent = pattern;