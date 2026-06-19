// Array of image objects
const images = [
    {
        src: "https://picsum.photos/id/1015/600/400",
        title: "Mountain View"
    },
    {
        src: "https://picsum.photos/id/1025/600/400",
        title: "Cute Dog"
    },
    {
        src: "https://picsum.photos/id/1035/600/400",
        title: "Forest Path"
    },
    {
        src: "https://picsum.photos/id/1040/600/400",
        title: "Beautiful Lake"
    }
];

const gallery = document.getElementById("gallery");
const previewImage = document.getElementById("previewImage");
const imageTitle = document.getElementById("imageTitle");

// Function to display selected image
function showImage(src, title) {
    previewImage.src = src;
    imageTitle.textContent = title;
}

// Loop through images and create thumbnails
for (let i = 0; i < images.length; i++) {
    const img = document.createElement("img");

    img.src = images[i].src;
    img.alt = images[i].title;
    img.classList.add("thumbnail");

    // Event listener
    img.addEventListener("click", function () {
        showImage(images[i].src, images[i].title);
    });

    gallery.appendChild(img);
}

// Conditional statement
if (images.length > 0) {
    showImage(images[0].src, images[0].title);
}