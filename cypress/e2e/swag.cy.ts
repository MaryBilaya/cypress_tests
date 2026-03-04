describe('SauceDemo E2E', () => {

  const USER = {
    username: 'standard_user',
    validPassword: 'secret_sauce',
    invalidPassword: 'secret_sauc'
  };

  describe('Log in page', () => {
    it('log in with correct password', () => {
      cy.visit('/');
      cy.get('.login_logo').should('have.text', 'Swag Labs');

      cy.login(USER.username, USER.validPassword)

    cy.get('[data-test="title"]').should('contain.text', 'Products');
    cy.url().should('include', '/inventory.html');
    });

  it('log in with incorrect password', () => {
      cy.visit('/');
      cy.get('.login_logo').should('contain.text', 'Swag Labs');

      cy.login(USER.username, USER.invalidPassword);

      cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service');
    });
  });

  describe('Log out', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.login(USER.username, USER.validPassword);
    });

    it('log out from account', () => {
      cy.get('#react-burger-menu-btn').click();
      cy.get('[id="logout_sidebar_link"]').click();
     
      cy.get('[data-test="login-button"]').should('be.visible');
    });
  });

  describe('Inventory page', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.login(USER.username, USER.validPassword);
    });

    it('visibility of products list on inventory page', () => {

      cy.get('.inventory_list').should('be.visible');
    });

    it('addProductToCartByIndex', () => {
      const index: number = 0;
      const amount: number = 1;

      cy.addProductToCartByIndex(index);

      cy.get('[data-test="shopping-cart-badge"]').should('contain.text', amount);
      cy.get('.inventory_item').eq(index).should('contain.text', 'Remove');
    });
  });

  describe('Cart page', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.login(USER.username, USER.validPassword);
    });

    it('cart contains the added product amount', () => {
      const index: number = 0;
      const amount: number = 2;   //добавила специально, чтобы упал тест и просмотреть screenshot

      // cy.get('.inventory_item').eq(index).contains('button', 'Add to cart').click();
      cy.addProductToCartByIndex(index);
      cy.get('[data-test="shopping-cart-link"]').click(); 
      
      cy.get('.cart_item').should('have.length', amount);
    });

    it('proceed to checkout', () => {
      const index: number = 0;

      // cy.get('.inventory_item').eq(index).contains('button', 'Add to cart').click();
      cy.addProductToCartByIndex(index);
      cy.get('[data-test="shopping-cart-link"]').click();     
      cy.get('[data-test="checkout"]').click();
      
      cy.get('[data-test="title"]').should('contain.text', 'Checkout: Your Information')
    });
  });

  describe('footer', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.login(USER.username, USER.validPassword);
    });

    it('footer is displayed', () => {

    cy.get('.footer').should('be.visible');
    });

    it('correct number of social media icons is displayed', () => {
    const expectedCount = 3;  

    cy.get('ul.social li').should('have.length', expectedCount);
    });
  });
})