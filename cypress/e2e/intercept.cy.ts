describe('Mock value', () => {
    it('passes with custom command', () => {
        cy.visit('https://pu5hds6usi.execute-api.us-east-1.amazonaws.com/mocks');
        cy.intercept('GET', '**?action=getData', { statusCode: 500 }).as('getMyData')

        cy.get('#fetchBtn').click();

        cy.wait('@getMyData').then((interception) => {
            expect(interception.response?.statusCode).to.eq(500);
        });

        cy.get('#result').should('have.text', 'Network error')
    });
})