export interface User {
  username: string;
  password: string;
  displayName?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  brand: string;
  category?: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  state: string;
  postalCode: string;
}

export const TestData = {
  users: {
    standard: {
      username: 'demouser',
      password: 'testingisfun99',
      displayName: 'demouser'
    },
    imageTest: {
      username: 'image_not_loading_user',
      password: 'testingisfun99',
      displayName: 'image_not_loading_user'
    }
  },

  products: {
    iphone: {
      id: '1',
      name: 'iPhone',
      price: 799,
      brand: 'Apple'
    },
    iphoneMini: {
      id: '2',
      name: 'iPhone 12 Mini',
      price: 699,
      brand: 'Apple'
    },
    iphone11: {
      id: '5',
      name: 'iPhone 11',
      price: 599,
      brand: 'Apple'
    },
    iphone11Pro: {
      id: '6',
      name: 'iPhone 11 Pro',
      price: 699,
      brand: 'Apple'
    },
    galaxyS20: {
      id: '10',
      name: 'Galaxy S20',
      price: 999,
      brand: 'Samsung'
    },
    onePlus7: {
      id: '1',
      name: 'One Plus 7',
      price: 499,
      brand: 'OnePlus'
    },
    pixel3: {
      id: '18',
      name: 'Pixel 3',
      price: 599,
      brand: 'Google'
    },
    pixel2: {
      id: '19',
      name: 'Pixel 2',
      price: 399,
      brand: 'Google'
    }
  },

  addresses: {
    default: {
      firstName: 'Pranil',
      lastName: 'G',
      address: 'Baner, Pune',
      state: 'Maharashtra',
      postalCode: '410045'
    },
    testAddress: {
      firstName: 'Test',
      lastName: 'User',
      address: '123 Test Street',
      state: 'California',
      postalCode: '90210'
    }
  },

  brands: {
    apple: 'Apple',
    samsung: 'Samsung',
    google: 'Google',
    oneplus: 'OnePlus'
  },

  urls: {
    base: 'https://testathon.live',
    login: 'https://testathon.live/login',
    cart: 'https://testathon.live/cart',
    favorites: 'https://testathon.live/favourites',
    orders: 'https://testathon.live/orders'
  },

  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000
  }
};

export const TestConstants = {
  expectedCartTotal: {
    iphone11: 599,
    iphone11Pro: 699,
    combinedTotal: 1298
  },
  expectedOrderNumber: /^\d+$/,
  expectedProductCount: '25 Product(s) found.',
  expectedSuccessMessage: 'Your Order has been successfully placed.'
};
