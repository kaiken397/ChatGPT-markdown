document.getElementById("convertBtn").addEventListener("click", convert);
document.getElementById("downloadBtn").addEventListener("click", download);

function convert() {
    const text = document.getElementById("input").value;

    // 最簡 MVP：前面加 "> " 讓內容變成 quote
    const md = text
        .split("\n")
        .map(line => "> " + line)
        .join("\n");

    document.getElementById("output").value = md;
}

function download() {
    const content = document.getElementById("output").value;
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "chatgpt_markdown.md";
    a.click();

    URL.revokeObjectURL(url);
}