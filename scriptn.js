document.addEventListener("DOMContentLoaded", function () {


    // =========================
    // فلترة صفحة الفعاليات
    // =========================

    const searchInput = document.querySelector(".filter-bar input[type='text']");
    const categoryFilter = document.getElementById("categoryfilter");
    const locationFilter = document.getElementById("locationfilter");
    const dateFilter = document.querySelector(".filter-bar input[type='date']");
    const cards = document.querySelectorAll(".event-card2");


    if (searchInput && categoryFilter && locationFilter && dateFilter && cards.length > 0) {


        function filterEvents() {


            const searchText = searchInput.value.toLowerCase().trim();
            const selectedCategory = categoryFilter.value;
            const selectedLocation = locationFilter.value;
            const selectedDate = dateFilter.value;


            cards.forEach(function (card) {


                const cardCategory = card.dataset.category;
                const cardLocation = card.dataset.location;

                const titleElement = card.querySelector("h2");

                const cardTitle = titleElement ? 
                titleElement.textContent.toLowerCase() : "";


                const dateElement = card.querySelector(".date");

                let cardDate = "";


                if (dateElement) {

                    const rawDateText = dateElement.textContent.trim();

                    const dateParts = rawDateText.split("-").map(function(p){
                        return p.trim();
                    });


                    if(dateParts.length === 3){

                        const day = dateParts[0].padStart(2,"0");
                        const month = dateParts[1].padStart(2,"0");
                        const year = dateParts[2];

                        cardDate = year + "-" + month + "-" + day;

                    }

                }


                const searchMatch = cardTitle.includes(searchText);

                const categoryMatch =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;


                const locationMatch =
                selectedLocation === "all" ||
                selectedLocation === cardLocation;


                const dateMatch =
                selectedDate === "" ||
                selectedDate === cardDate;



                if(searchMatch && categoryMatch && locationMatch && dateMatch){

                    card.style.display = "";

                }else{

                    card.style.display = "none";

                }


            });


        }



        searchInput.addEventListener("input", filterEvents);

        categoryFilter.addEventListener("change", filterEvents);

        locationFilter.addEventListener("change", filterEvents);

        dateFilter.addEventListener("change", filterEvents);



        const searchBtn = document.querySelector(".filter-bar button");


        if(searchBtn){

            searchBtn.addEventListener("click", function(e){

                e.preventDefault();

                filterEvents();

            });

        }


    }





    // =========================
    // نموذج اتصل بنا
    // =========================


    const form = document.getElementById("contact-form");


    if(form){


        form.addEventListener("submit", function(event){


            event.preventDefault();



            const name =
            document.getElementById("name").value.trim();


            const email =
            document.getElementById("email").value.trim();


            const message =
            document.getElementById("message").value.trim();


            const alertbox =
            document.getElementById("alertbox");



            if(name === "" || email === "" || message === ""){


                alertbox.innerHTML =
                '<div class="alert alert-danger">جميع الحقول مطلوبة.</div>';


                return;


            }



            const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



            if(!pattern.test(email)){


                alertbox.innerHTML =
                '<div class="alert alert-danger">يرجى إدخال بريد إلكتروني صحيح.</div>';


                return;


            }



            alertbox.innerHTML =
            '<div class="alert alert-success">تم إرسال الرسالة بنجاح.</div>';



            form.reset();



        });


    }


});
