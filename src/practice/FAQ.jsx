
import { useState } from "react";

// Step 1: Array of FAQ questions
const faqs = [
  {
    id: 1,
    question: "What products do you offer?",
    answer: "We offer brownies, rolls, cookies and other delicious homemade treats."
  },
  {
    id: 2,
    question: "Are your products freshly baked?",
    answer: "Yes! All our products are freshly baked with love."
  },
  {
    id: 3,
    question: "How can I place an order?",
    answer: "You can place your order through our website or contact us directly."
  },
  {
    id: 4,
    question: "Do you offer delivery?",
    answer: "Yes, delivery is available in selected areas."
  }
];

// Step 2: FAQItem component
function FAQItem({ question, answer }) {

  // Each FAQItem has its own state
  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "card open" : "card"}>

      {/* Step 3: Button */}
      <button onClick={() => setOpen(!open)}>
        {open ? "-" : "+"} {question}
      </button>

      {/* Step 4: Show answer only when open */}
      {open && <p>{answer}</p>}

    </div>
  );
}

// Step 5: FAQ component
function FAQ() {
  return (
    <div className="faq">

      <h1>Frequently Asked Questions</h1>

      {faqs.map((item) => (
        <FAQItem
          key={item.id}
          question={item.question}
          answer={item.answer}
        />
      ))}

    </div>
  );
}

export default FAQ;
