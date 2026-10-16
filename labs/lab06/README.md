# Lab 06

jQuery
Implement jQuery DOM manipulation and event handling.

HTML Page: [nageefrpi.eastus.cloudapp.azure.com/iit/labs/lab06/lab6.html](/iit/labs/lab06/lab6.html)

For Task 4, when we click the newly added list item, it does not cross off. This is because the event listener for the click event was initiated before we created the new element, so the listener was never attached to the element (it didn't exist).

For Task 5, the console.log with "?" prints first because JS reads sequentially without async/await by default so the next line executes right after without waiting for the toggle to finish. The callback function, however, waits for the toggle to finish.
