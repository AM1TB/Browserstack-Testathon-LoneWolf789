# 🎭 Testathon Live - Playwright Test Suite

A comprehensive Playwright test suite for the Testathon Live e-commerce platform, built with TypeScript and modern testing best practices.

Link to TestCases Folder: https://test-management.browserstack.com/projects/2405544/folder/18904973/test-cases?public_token=fb7cb7e304f5fc0339d9f07080424263877edbe1e4dd800922a739795533e942c1669ca54e4837fb0b44ae008aa04856f1c43c48d90f7a0c06289ae008d3f5eb&public_token_id=7851

## 🏗️ **Architecture Overview**

This test suite implements the **Page Object Model (POM)** pattern with the following structure:

```
tests/
├── pages/                    # Page Object Model classes
│   ├── BasePage.ts          # Base page with common functionality
│   ├── LoginPage.ts         # Login page interactions
│   ├── ProductPage.ts       # Product listing and filtering
│   ├── CartPage.ts          # Shopping cart operations
│   ├── CheckoutPage.ts      # Checkout and order processing
│   └── FavoritesPage.ts     # Favorites management
├── fixtures/                 # Test data and constants
│   └── testData.ts          # Centralized test data
├── utils/                    # Utility functions and helpers
│   └── testHelpers.ts       # Common test operations
├── components/               # Reusable components
│   └── login.ts             # Legacy login component
├── functional-tests/         # Functional test suites
│   ├── signin/              # Authentication tests
│   ├── cart/                # Shopping cart tests
│   ├── orders/              # Order processing tests
│   ├── products/            # Product management tests
│   └── favorites/           # Favorites tests
├── e2e-tests/               # End-to-end test suites
└── ui-tests/                # UI component tests
```

## 🚀 **Quick Start**

### Prerequisites
- **Node.js** (v16 or later): [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### 1. Install Dependencies
```bash
npm install
```

### 2. Install Playwright Browsers
```bash
npm run test:install
```

### 3. Run Tests
```bash
# Run all tests
npm test

# Run with UI (headed mode)
npm run test:headed

# Run specific test suite
npm run test:functional
```

## 🧪 **Test Execution Commands**

### **Basic Test Execution**
```bash
# Run all tests (headless)
npm test

# Run with browser UI visible
npm run test:headed

# Run in debug mode
npm run test:debug

# Run with Playwright UI
npm run test:ui
```

### **Browser-Specific Testing**
```bash
# Test on Chrome only
npm run test:chrome

# Test on Firefox only
npm run test:firefox

# Test on Safari only
npm run test:safari
```

### **Test Suite Execution**
```bash
# Run functional tests
npm run test:functional

# Run end-to-end tests
npm run test:e2e

# Run UI tests
npm run test:ui-tests

# Run specific feature tests
npm run test:cart
npm run test:orders
npm run test:products
npm run test:auth
npm run test:favorites
```

### **Cloud Testing**
```bash
# Run tests on BrowserStack
npm run test:browserstack
```

### **Development & Debugging**
```bash
# Generate new test code
npm run test:codegen

# List all available tests
npm run test:list

# Update test snapshots
npm run test:update-snapshots

# View test report
npm run test:report
```

## 📊 **Test Coverage**

| Test Category | Test Cases | Status |
|---------------|------------|---------|
| **Authentication** | signin.spec.ts | ✅ Implemented |
| **Shopping Cart** | cart-add-item.spec.ts, cart-calculation.spec.ts | ✅ Implemented |
| **Product Management** | product-filtering.spec.ts | ✅ Implemented |
| **Order Processing** | order-receipt.spec.ts | ✅ Implemented |
| **Favorites** | favorites.spec.ts | ✅ Implemented |
| **UI Components** | image-loading.spec.ts | ✅ Implemented |
| **End-to-End Flows** | user-journey.spec.ts | ✅ Implemented |

## 🎯 **Key Features**

### **Page Object Model**
- **Maintainable**: Centralized page interactions
- **Reusable**: Shared components across tests
- **Type-safe**: Full TypeScript support

### **Robust Test Data Management**
- **Centralized**: All test data in one place
- **Type-safe**: Interface-based data structures
- **Flexible**: Easy to modify and extend

### **Advanced Error Handling**
- **Retry Logic**: Automatic retry for flaky operations
- **Wait Conditions**: Proper synchronization
- **Screenshots**: Automatic failure screenshots

### **Cross-Browser Testing**
- **Chrome**: Primary development browser
- **Firefox**: Cross-browser compatibility
- **Safari**: WebKit testing

## 🔧 **Configuration**

### **Playwright Configuration**
- **Base URL**: `https://testathon.live`
- **Timeout**: 30 seconds per test
- **Retries**: 1 retry locally, 2 on CI
- **Parallel Execution**: 2 workers locally
- **Screenshots**: On failure only
- **Videos**: On failure only

### **Test Data**
```typescript
// Example test data usage
import { TestData } from './fixtures/testData';

// Use predefined users
await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);

// Use predefined products
await productPage.addToCart(TestData.products.iphone.id);

// Use predefined addresses
await checkoutPage.fillShippingAddress(TestData.addresses.default);
```

## 🐛 **Troubleshooting**

### **Common Issues**

1. **Tests failing with timeout errors**
   ```bash
   # Increase timeout in playwright.config.ts
   timeout: 60000
   ```

2. **Browser installation issues**
   ```bash
   # Reinstall browsers
   npm run test:install-deps
   ```

3. **Flaky test failures**
   ```bash
   # Run with retries
   npx playwright test --retries=3
   ```

### **Debug Mode**
```bash
# Run specific test in debug mode
npx playwright test tests/functional-tests/signin/signin.spec.ts --debug

# Run with browser dev tools
PWDEBUG=1 npx playwright test
```

## 📈 **Best Practices**

### **Writing Tests**
1. **Use Page Objects**: Always use page objects for UI interactions
2. **Centralize Data**: Use test data fixtures for all test data
3. **Add Wait Conditions**: Use proper waits for dynamic content
4. **Handle Errors**: Implement retry logic for flaky operations
5. **Clean Up**: Always clean up test state

### **Test Organization**
1. **Group Related Tests**: Use `test.describe()` for logical grouping
2. **Clear Test Names**: Use descriptive test names (e.g., "should login successfully")
3. **Step Documentation**: Use `test.step()` for clear test steps
4. **Assertions**: Use specific assertions with clear error messages

## 🔄 **CI/CD Integration**

### **GitHub Actions Example**
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: 18
    - run: npm ci
    - run: npx playwright install --with-deps
    - run: npm test
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
```

## 📚 **Documentation**

- **Playwright Docs**: https://playwright.dev/docs/intro
- **Test Plan**: See `TEST_PLAN.md` for detailed test specifications
- **API Reference**: https://playwright.dev/docs/api/class-playwright

## 🤝 **Contributing**

1. **Follow POM Pattern**: Use page objects for all UI interactions
2. **Add Test Data**: Update `testData.ts` for new test data
3. **Update Documentation**: Keep README and test plan updated
4. **Run Tests**: Ensure all tests pass before submitting

## 📞 **Support**

For issues and questions:
- **Test Failures**: Check `test-results/` directory for error details
- **Configuration**: Review `playwright.config.ts` settings
- **Data Issues**: Verify `testData.ts` configuration

---

**Happy Testing!** 🧪✅

*Built with ❤️ using Playwright and TypeScript*
