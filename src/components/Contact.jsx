

function Contact(params) {
    return (
        <main class="container">
    <section>
      <h1>Contact</h1>
      <p>Have a question or want to collaborate? Send me a message.</p>
      <form action="#" method="post">
        <div>
          <label for="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Your name" required/>
        </div>
        <div>
          <label for="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" required/>
        </div>
        <div>
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" placeholder="Write your message…" required></textarea>
        </div>
        <button class="button" type="submit">Send message</button>
      </form>
    </section>
  </main>
    )
}

export default Contact