let RunSentimentAnalysis = () => {
    let textToAnalyze = document.getElementById("textToAnalyze").value;
    let resultDiv = document.getElementById("result");

    if (!textToAnalyze.trim()) {
        resultDiv.style.display = "block";
        resultDiv.className = "error";
        resultDiv.innerHTML = "⚠️ Invalid text! Please try again.";
        return;
    }

    resultDiv.style.display = "block";
    resultDiv.className = "";
    resultDiv.innerHTML = "⏳ Analyzing emotions...";

    let xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            resultDiv.innerHTML = "🎯 " + this.responseText;
        } else if (this.readyState == 4) {
            resultDiv.className = "error";
            resultDiv.innerHTML = "⚠️ Error analyzing text. Please try again.";
        }
    };
    xhttp.open("GET", "emotionDetector?textToAnalyze=" + encodeURIComponent(textToAnalyze), true);
    xhttp.send();
};
