describe("nous-metier-flow", () => {
  it("tests nous-metier-flow", () => {
    cy.viewport(1039, 695);
    cy.visit("http://localhost:5173/signup");
    cy.get("nav > a:nth-of-type(1)").click();
    cy.get("#homeKeyword").click();
    cy.get("#homeKeyword").type("Barista");
    cy.get(".hero-search button").click();
    cy.get('a[aria-label="View job: Barista"]').click();
    cy.get('.navpill a[href="/contact"]').click();
    cy.get("#firstName").click();
    cy.get("#firstName").type("Test ");
    cy.get("#lastName").click();
    cy.get("#lastName").type("User");
    cy.get("#email").click();
    cy.get("#email").type("testuser@test.com");
    cy.get("#company").click();
    cy.get("#company").type("testuser");
    cy.get("#message").click();
    cy.get("#message").type("test thanks ");
    cy.get(".nm-form__button").click();
    cy.contains("Thanks! We'll get back to you").should("be.visible");
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKBLBMBNBOBPBQBRBSBTBUBVBWB
