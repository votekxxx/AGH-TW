        
        function addMovie() {
            console.log("Hello world");
            var movieTitle = document.getElementById("inputTitle").value;
            var movieYear = document.getElementById("inputYear").value;
            var movieActors = document.getElementById("inputActors").value;
            if (movieTitle == "" || movieYear == "" | movieActors == "") {
                alert("Podaj wszystkie dane o filmie");
                return;
            }
            var li = document.createElement("li");
            li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
            document.getElementById("movieList").appendChild(li);
        }

        function removeMovie() {
            var checkedBoxes = document.getElementById("movieList").querySelectorAll("input[type='checkbox']:checked");
            for (i = 0; i < checkedBoxes.length; i++) {
                document.getElementById("movieList").removeChild(checkedBoxes[i].parentNode);
            }
        }