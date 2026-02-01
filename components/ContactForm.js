// Contact Form Component mit State Management
export class ContactForm {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.state = {
      name: '',
      email: '',
      message: '',
      submitted: false
    };
  }

  // Template Method
  template() {
    if (this.state.submitted) {
      return `
        <div class="contact-success">
          <h3>✅ Vielen Dank!</h3>
          <p>Deine Nachricht wurde gesendet.</p>
          <button class="btn btn-primary" data-action="reset">Neue Nachricht</button>
        </div>
      `;
    }

    return `
      <div class="contact-form">
        <h2>Kontaktiere mich</h2>
        <form id="contact-form">
          <div class="form-group">
            <label for="name">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value="${this.state.name}"
              required
            >
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value="${this.state.email}"
              required
            >
          </div>
          
          <div class="form-group">
            <label for="message">Nachricht</label>
            <textarea 
              id="message" 
              name="message" 
              rows="5"
              required
            >${this.state.message}</textarea>
          </div>
          
          <button type="submit" class="btn btn-primary">Senden</button>
        </form>
      </div>
    `;
  }

  // Render Method
  render() {
    this.container.innerHTML = this.template();
    this.attachEventListeners();
  }

  // Event Listeners
  attachEventListeners() {
    const form = this.container.querySelector('#contact-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
      
      // Input Changes tracken
      form.addEventListener('input', (e) => {
        this.state[e.target.name] = e.target.value;
      });
    }

    const resetBtn = this.container.querySelector('[data-action="reset"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.reset());
    }
  }

  // Submit Handler
  handleSubmit(e) {
    e.preventDefault();
    
    // Hier kannst du die Daten an ein Backend senden
    console.log('Form Data:', this.state);
    
    // Simuliere einen API Call
    setTimeout(() => {
      this.state.submitted = true;
      this.render();
    }, 500);
  }

  // Reset Method
  reset() {
    this.state = {
      name: '',
      email: '',
      message: '',
      submitted: false
    };
    this.render();
  }
}

// Verwendung:
// import { ContactForm } from './components/ContactForm.js';
// const contactForm = new ContactForm('contact-container');
// contactForm.render();
