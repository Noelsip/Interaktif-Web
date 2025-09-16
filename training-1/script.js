function welcome() {
    alert("Selamat datang di Event World!");

    const contents = document.querySelector(".contents");
    contents.removeAttribute("hidden");
}

// kita perlu menambah kode event handler untuk event onload dari elemen body.
// cara penulisan umumnya
// elemen.{nama_event} = namaFunction();

function increment() {
    document.getElementById("counter").innerText++;

    // Logic tombol diklik 7 kali
    if (document.getElementById("counter").innerText == 7) {
        const hiddenMessage = document.createElement("h3");
        hiddenMessage.innerText = "Selamat! Anda menemukan pesan tersembunyi!";
        

        const image = document.createElement('img');
        image.setAttribute(
        'src',
        'https://raw.githubusercontent.com/dicodingacademy/a315-web-pemula-labs/shared-files/catto.jpg',
        );

        const contents = document.querySelector(".contents");
        contents.appendChild(hiddenMessage).appendChild(image);
    }
}

// document.body.onload = welcome;
// document.getElementById("incerementButton").onclick = increment;

// Menggunakan addEventListener
window.addEventListener('load', welcome);
document.getElementById('incerementButton').addEventListener('click', increment);
