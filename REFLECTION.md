# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Imperative UI means you tell the browser each step while Declarative UI (React) means you describe what the screen should look like for the current data.

2. Why must a component name start with a capital letter?
   The JSX compiler can tell difference between custom Reacts components and built-in HTML tags

3. What does a fragment `<>...</>` do, and why not just use a `<div>`?
   A fragment groups sibling elements under one parent without adding an extra node to the DOM. While using a <div> also groups elements, it inserts a physical <div> element into the rendered HTML page, which can cause layout and performance issues.

4. Name one benefit of splitting the UI into small components.
   Benefit of splitting the UI into small components is high reusability, which allows you to use the same building blocks such as buttons, input fields, or cards across different parts of an application without writing duplicate code.

   # Week 6 reflection
1. Explain, step by step, what happens from the moment you click 
Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you 
never call setOrders yourself.

Upon clicking Place order, handleSubmit is executed without causing a reload of the page while calls validate. In case everything is valid, handlePlaceOrder receives all the required information on how to execute the checkout procedure. handlePlaceOrder executes placeOrders that create one order document per vendor on Firestore as batched operations. Finally, after completion of these processes, clearCart empties out all items from the user's cart and navigation moves the page to the OrdersPage. OrdersPage has usedMyOrders hook that subscribes to all of this student's orders from Firestore by using subscribeToMyOrders. Firestore listener listens to all changes in the order documents and fires useMyOrders callback by passing data there to setOrders(data).


2.  Why is orders a top-level collection, and why does each order 
copy vendorName and each item’s name and price instead of 
storing only IDs?

Place order will trigger handleSubmit function from CheckoutForm.jsx, which prevents reloading of the page, calls validate function, and sends the checkout information to handlePlaceOrder function from CartPage.jsx. HandlePlaceOrder  await placeOrders function from services/orders.js, which creates one Firestore document for each vendor. After that, it use clearCart function to remove the items in the cart and redirects the user to the Orders page. In OrdersPage.jsx, we have use useMyOrders hook, which calls subscribeToMyOrders and gets live updates from Firestore. The subscriber function maps and sorts the orders of the student and then calls setOrders(data).

3.  Your personal feature: which Firestore path and fields hold its 
data, and which line of your code reads it? Paste that line.

doc(db, 'recent', uid),

Instead of deleting, keep a record: make Cancel set status: 'Cancelled' with updateDoc and 
hide cancelled orders. Which is better for the shop, delete or soft-cancel?
The soft cancel is clearly a better solution as it retains the audit trails and analysis information without disrupting any of the workflows of the vendors while delete loses all the data and history

# Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the 
menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

    allow create: if signedIn()
    && request.resource.data.studentUid == request.auth.uid
    && request.resource.data.status == 'Received'
    && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);

This rules is apllicable for the student who use their own account as studentUid to create and check their order initial status. If it is 'Received' by status and the vendorOwnerUid is match with the current vendor owner, the Order and status is created for student and vendor. Any mismatch causes to fail and denies the permission

2. For users, vendors, menu and orders: who can read and who 
can write each one, according to your rules?

Users who is student can read role only, while users who is admin can read and write roles. Vendor can read by student, admin and vendor while write is for vendor and admin. Menu can read by all while write is for vendor, and orders can be read by student and vendor  while write for vendors and admin

3.  Why is hiding the vendor buttons in React not enough to stop a 
student changing a menu price? What actually stops it?

Hiding the vendor button removes UI affordance, it does not prevent Firestore to be use. Student can open Devtools and open updateDoc() into the console. To handle this issues is on the Firestore rules. Set the vendor rule vendorOwner(vendorId) == request.auth.uid to write item changes. This rule will block student who try to attempt based on ownerUid and reject it before touch the database