document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popup-img");
    const closeBtn = document.querySelector(".close");

    // buka popup sertifikat
    document.querySelectorAll(".certificate-card img").forEach(img => {

        img.addEventListener("click", function () {

            popup.style.display = "flex";
            popupImg.src = this.src;

            // reset scroll
            popup.scrollTop = 0;

        });

    });

    // tombol close
    if(closeBtn){

        closeBtn.addEventListener("click", function () {

            popup.style.display = "none";

        });

    }

    // klik luar popup
    if(popup){

        popup.addEventListener("click", function(e){

            if(e.target === popup){

                popup.style.display = "none";

            }

        });

    }

});