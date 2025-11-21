// --- Fake SDK (ex: SendGrid) ---
const sendgrid = {
  async send({ to, subject, text }) {
    console.log('[sendgrid] Email envoyé à', to, 'Sujet:', subject);
    console.log(text);
  },
};


// --- Abstraction Provider ---
class MailProvider {
  async sendMail(mail) {
    throw new Error('sendMail() doit être implémenté');
  }
}


// --- Implémentations ---
// Prod
class SendGridMailProvider extends MailProvider {
  constructor(client) {
    super();
    this.client = client;
  }

  sendMail(mail) {
    return this.client.send(mail);
  }
}

// Fake (tests)
class FakeMailProvider extends MailProvider {
  sentMails = [];

  async sendMail(mail) {
    this.sentMails.push({ ...mail, date: new Date() });
    console.log('[fake] Email enregistré (non envoyé) pour', mail.to);
  }

  getSentMails() {
    return this.sentMails;
  }
}


// --- Service métier ---
class EmailService {
  constructor(mailProvider) {
    this.mailProvider = mailProvider;
  }

  sendWelcomeEmail(user) {
    return this.mailProvider.sendMail({
      to: user.email,
      subject: 'Bienvenue sur notre plateforme',
      text: `Bonjour ${user.firstName},

Merci pour votre inscription.

À bientôt !`
    });
  }
}


// --- Démo ---
// Prod
const user = { firstName: 'Kenan', email: 'kenan@example.com' };
new EmailService(new SendGridMailProvider(sendgrid)).sendWelcomeEmail(user);

// Test
(async () => {
  const fakeProvider = new FakeMailProvider();
  const testService = new EmailService(fakeProvider);

  await testService.sendWelcomeEmail({
    firstName: 'Alice',
    email: 'alice@test.com'
  });

  console.log('📨 Mails envoyés en test :', fakeProvider.getSentMails());
})();
