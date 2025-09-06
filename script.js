 let input = document.getElementById("input");
      let button = document.querySelectorAll("button");

      button.forEach((element) => {
        element.addEventListener("click", (e) => {
          console.log(e.target.textContent);

          if (e.target.textContent === "C") {
            input.innerText = "";
          } else if (e.target.textContent === "&") {
            // slice for it is remove the last no of input oth no remove 1 ex 123 after slice it is 12
            input.innerText = input.textContent.slice(0, -1);
          } else if (e.target.textContent === "=") {
            // eval coverts the string to no.
            input.innerText = eval(input.innerText);
          } else {
            input.innerText += e.target.textContent;
          }
          input.scrollLeft = input.scrollWidth;
        });
      });