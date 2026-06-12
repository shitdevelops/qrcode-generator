const generate = document.getElementById("generate");
generate.addEventListener("click", () => {
  const input = document.getElementById("input").value.trim();
  if (!input) return;
  return GenerateQr(input);
});
function GenerateQr(url) {
  const canvas = document.getElementById("qrcode");
  QRCode.toCanvas(canvas, url, function (error) {
    if (error) {
      console.error(error);
    }
    canvas.style.display = "block";
  });
}
