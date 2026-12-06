describe('Nous Métier - landing page and navigation', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.wait(2000);
  });

  afterEach(() => {
    cy.wait(2000);
  });

  it('shows the site name and main heading', () => {
    cy.contains('Nous Métier').should('be.visible');
    cy.contains('Find work that fits your life').should('be.visible');
  });

  it('shows the navbar links and auth buttons', () => {
    cy.contains('Home').should('be.visible');
    cy.contains('Find Jobs').should('be.visible');
    cy.contains('About').should('be.visible');
    cy.contains('Contact').should('be.visible');
    cy.contains('Sign in').should('be.visible');
    cy.contains('Sign up').should('be.visible');
  });

  it('shows the job search form', () => {
    cy.get('#homeKeyword').should('be.visible');
    cy.get('#homeLocation').should('be.visible');
    cy.contains('Search jobs').should('be.visible');
  });

  it('navigates to Find Jobs', () => {
    cy.contains('Find Jobs').click();
    cy.location('pathname').should('not.eq', '/');
  });

  it('navigates to About', () => {
    cy.contains('About').click();
    cy.location('pathname').should('not.eq', '/');
  });

  it('navigates to Contact', () => {
    cy.contains('Contact').click();
    cy.location('pathname').should('not.eq', '/');
  });

  it('opens the Sign in page with a form', () => {
    cy.contains('Sign in').click();
    cy.location('pathname').should('not.eq', '/');
    cy.get('input').should('exist');
  });

  it('opens the Sign up page with a form', () => {
    cy.contains('Sign up').click();
    cy.location('pathname').should('not.eq', '/');
    cy.get('input').should('exist');
  });
});

it('Studio recorded flow', function() {
  cy.visit('http://localhost:5173/');
  cy.wait(1500);

  cy.get('#root nav.navpill a[href="/jobs"]').click();
  cy.wait(1500);
  cy.get('#root div.account a.btn').click();
  cy.wait(1500);
  cy.get('#signupFirst').click();
  cy.get('#signupFirst').type('Test');
  cy.wait(1000);
  cy.get('#signupLast').click();
  cy.get('#signupLast').type('User');
  cy.wait(1000);
  cy.get('#signupEmail').click();
  cy.get('#signupEmail').type('testuser@example.com');
  cy.wait(2000);
});