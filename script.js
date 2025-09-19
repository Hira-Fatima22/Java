// Function runs when you hover over a thumbnail
function upDate(previewPic) {
  console.log("Hover event triggered!");
  console.log("Image source: " + previewPic.src);
  console.log("Alt text: " + previewPic.alt);

  // Get the preview div
  const imageDiv = document.getElementById("image");

  // Change background image
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

  // Change text
  imageDiv.innerHTML = previewPic.alt;
}

// Function runs when you stop hovering
function undo() {
  console.log("Undo event triggered!");

  const imageDiv = document.getElementById("image");

  // Reset background image
  imageDiv.style.backgroundImage = "url('')";

  // Reset text
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
