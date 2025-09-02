Conversation opened. 1 read message.

Skip to content
Using Gmail with screen readers
4 of 260
(no subject)
Inbox

prakalya S
Attachments
Thu, Aug 28, 2:04 AM (1 day ago)
to me


 One attachment
  •  Scanned by Gmail
// Toggle mobile menu

const menuToggle =
document.getElementById("menu-toggle");

const navLinks = 
      document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Simple contact form validation

const contactform =
      document.getElementById("contact-form");

const formStatus =
      document.getElementById("form-status");

contactForm.addEventListener("submit", (e)=> { 
  e.preventDefault();

const name = 
      document.getElementById("name").value.trim();

const email = 
      document.getElementById("email").value.trim();

const message = 
      document.getElementByld( "message").value.trim();

if (name && email && message) {

formStatus.textContent=   " Message sent successfully!";

formStatus.style.color = "green"; 
  contactform.reset();
} else {

formStatus.textContent =  " Please fill in all fields.";

formStatus.style.color = "red";

}
});
jss.txt
Displaying jss.txt.