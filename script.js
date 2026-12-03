//your JS code here. If required.
document.getElementById("btn").addEventListener("click", function () {
  const inputVal = Number(document.getElementById("ip").value);
  const outputDiv = document.getElementById("output");

  // Clear previous output before starting
  outputDiv.textContent = "";

  // 1st Promise: Resolves after 2 seconds with the initial number
  new Promise((resolve) => {
    setTimeout(() => {
      outputDiv.textContent = `Result: ${inputVal}`;
      resolve(inputVal);
    }, 2000);
  })
    // 2nd Promise: Resolves after 1 second (total 3s) - Multiply by 2
    .then((num) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const result = num * 2;
          outputDiv.textContent = `Result: ${result}`;
          resolve(result);
        }, 1000);
      });
    })
    // 3rd Promise: Resolves after 1 second (total 4s) - Subtract 3
    .then((num) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const result = num - 3;
          outputDiv.textContent = `Result: ${result}`;
          resolve(result);
        }, 1000);
      });
    })
    // 4th Promise: Resolves after 1 second (total 5s) - Divide by 2
    .then((num) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const result = num / 2;
          outputDiv.textContent = `Result: ${result}`;
          resolve(result);
        }, 1000);
      });
    })
    // 5th Promise: Resolves after 1 second (total 6s) - Add 10
    .then((num) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const finalResult = num + 10;
          outputDiv.textContent = `Final Result: ${finalResult}`;
          resolve(finalResult);
        }, 1000);
      });
    });
});
