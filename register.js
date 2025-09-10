
    function submitApp() {
      var isValid = true;

      // Get all inputs
      var fname = document.getElementById("fname").value;
      var mobile = document.getElementById("mobile").value;
      var sname = document.getElementById("sname").value;
      var height = document.getElementById("height").value;
      var color = document.getElementById("color").value;
      var body = document.getElementById("body").value;
      var age = document.getElementById("age").value;
      var movies = document.getElementById("movies").value;
      var pmovies = document.getElementById("pmovies").value;
      var uploadmovies = document.getElementById("uploadmovies").value;
      var uploadpics = document.getElementById("uploadpics").value;
      var email = document.getElementById("email").value;
      var info = document.getElementById("info").value;

      // Clear all error messages first
      document.getElementById("error-fname").textContent = "";
      document.getElementById("error-mobile").textContent = "";
      document.getElementById("error-sname").textContent = "";
      document.getElementById("error-height").textContent = "";
      document.getElementById("error-color").textContent = "";
      document.getElementById("error-body").textContent = "";
      document.getElementById("error-age").textContent = "";
      document.getElementById("error-movies").textContent = "";
      document.getElementById("error-pmovies").textContent = "";
      document.getElementById("error-uploadmovies").textContent = "";
      document.getElementById("error-uploadpics").textContent = "";
      document.getElementById("error-email").textContent = "";
      document.getElementById("error-info").textContent = "";

      // Regex Patterns
      var fullnamePattern = /^[A-Za-z ]+$/;
      var mobilePattern = /^[0-9]\d{10}$/;
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var agePattern = /^\d{1,2}$/;
      var heightPattern = /^(\d{1}\.\d{1,2}|\d{3}cm)$/i;
      var videoPattern = /\.(mp4|mov|avi)$/i;
      var imagePattern = /\.(jpg|jpeg|png)$/i;

      // Now validate each field one by one

      if (fname === "") {
        document.getElementById("error-fname").textContent =
          "* Full Name is required";
        isValid = false;
      } else if (!fullnamePattern.test(fname)) {
        document.getElementById("error-fname").textContent =
          "* Only letters and spaces allowed";     
        isValid = false;
      }

      if (mobile === "") {
        document.getElementById("error-mobile").textContent =
          "* Mobile number is required";
        isValid = false;
      } else if (!mobilePattern.test(mobile)) {
        document.getElementById("error-mobile").textContent =
          "* Enter valid 10-digit mobile number";
        isValid = false;
      }

      if (sname === "") {
        document.getElementById("error-sname").textContent =
          "* Screen Name is required";
        isValid = false;
      }

      if (height === "") {
        document.getElementById("error-height").textContent =
          "* Height is required";
        isValid = false;
      } else if (!heightPattern.test(height)) {
        document.getElementById("error-height").textContent =
          "* Format: 5.8 or 170cm";
        isValid = false;
      }

      if (color === "") {
        document.getElementById("error-color").textContent =
          "* Color is required";
        isValid = false;
      }

      if (body === "") {
        document.getElementById("error-body").textContent =
          "* Body Type is required";
        isValid = false;
      }

      if (age === "") {
        document.getElementById("error-age").textContent = "* Age is required";
        isValid = false;
      } else if (!agePattern.test(age)) {
        document.getElementById("error-age").textContent =
          "* Enter a valid age (1–99)";
        isValid = false;
      }
    
      if (movies === "") {
        document.getElementById("error-movies").textContent =
          "* No. of Movies is required";
        isValid = false;
      }

      if (pmovies === "") {
        document.getElementById("error-pmovies").textContent =
          "* Popular Movie is required";
        isValid = false;
      }

      if (uploadmovies === "") {
        document.getElementById("error-uploadmovies").textContent =
          "* Upload Movie Clip is required";
        isValid = false;
      } else if (!videoPattern.test(uploadmovies)) {
        document.getElementById("error-uploadmovies").textContent =
          "* Only .mp4, .mov, .avi allowed";
        isValid = false;
      }

      if (uploadpics === "") {
        document.getElementById("error-uploadpics").textContent =
          "* Upload Photos is required";
        isValid = false;
      } else if (!imagePattern.test(uploadpics)) {
        document.getElementById("error-uploadpics").textContent =
          "* Only .jpg, .jpeg, .png allowed";
        isValid = false;
      }

      if (email === "") {
        document.getElementById("error-email").textContent =
          "* Email is required";
        isValid = false;
      } else if (!emailPattern.test(email)) {
        document.getElementById("error-email").textContent =
          "* Enter valid email (e.g., abc@example.com)";
        isValid = false;
      }

      if (info === "") {
        document.getElementById("error-info").textContent =
          "* Info is required";
        isValid = false;
      }

      return isValid; // true → submit, false → block form
    }