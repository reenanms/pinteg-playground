const examples: Array<{ name: string, content: string }> = [
  {
    name: 'Sample object',
    content: `{
      "param1": { "type": "text", "caption": "Sample with text:", "size": "P" },
      "param2": {
        "type": "list",
        "caption": "Sample with list:",
        "size": "P",
        "options": [
          { "key": "keyA", "caption": "caption A" },
          { "key": "keyB", "caption": "caption B" },
          { "key": "keyC", "caption": "caption C" }
        ]
      },
      "param3": { "type": "double", "caption": "Sample with double:", "size": "M" },
      "param4": { "type": "integer", "caption": "Sample with integer:", "size": "G" },
      "param5": {
        "type": "list",
        "caption": "Sample with list:",
        "size": "P",
        "parent": "param2",
        "options": [
          { "key": "keyA_A", "caption": "caption A.A", "filter": "keyA" },
          { "key": "keyA_B", "caption": "caption A.B", "filter": "keyA" },
          { "key": "keyB_A", "caption": "caption B.A", "filter": "keyB" },
          { "key": "keyB_B", "caption": "caption B.B", "filter": "keyB" }
        ]
      }
    }`,
  },
  {
    name: 'User profile',
    content: `{
      "firstName": { "type": "text", "caption": "First name", "size": "M" },
      "lastName": { "type": "text", "caption": "Last name", "size": "M" },
      "email": { "type": "text", "caption": "Email address", "size": "G" },
      "phone": { "type": "text", "caption": "Phone number", "size": "M" },
      "birthDate": { "type": "text", "caption": "Birth date (YYYY-MM-DD)", "size": "P" },
      "gender": {
        "type": "list",
        "caption": "Gender",
        "size": "P",
        "options": [
          { "key": "female", "caption": "Female" },
          { "key": "male", "caption": "Male" },
          { "key": "other", "caption": "Other" },
          { "key": "prefer_not", "caption": "Prefer not to say" }
        ]
      },
      "role": {
        "type": "list",
        "caption": "Role",
        "size": "M",
        "options": [
          { "key": "user", "caption": "User" },
          { "key": "admin", "caption": "Administrator" },
          { "key": "manager", "caption": "Manager" }
        ]
      },
      "bio": { "type": "text", "caption": "Short bio", "size": "G" }
    }`,
  },
  {
    name: 'Billing form',
    content: `{
      "cardholderName": { "type": "text", "caption": "Cardholder name", "size": "G" },
      "cardNumber": { "type": "text", "caption": "Card number", "size": "G" },
      "cardType": {
        "type": "list",
        "caption": "Card type",
        "size": "P",
        "options": [
          { "key": "visa", "caption": "Visa" },
          { "key": "mastercard", "caption": "Mastercard" },
          { "key": "amex", "caption": "American Express" }
        ]
      },
      "expiry": { "type": "text", "caption": "Expiry (MM/YY)", "size": "P" },
      "cvv": { "type": "integer", "caption": "CVV", "size": "P" },
      "billingAddress": { "type": "text", "caption": "Billing address", "size": "G" },
      "country": {
        "type": "list",
        "caption": "Country",
        "size": "M",
        "options": [
          { "key": "us", "caption": "United States" },
          { "key": "ca", "caption": "Canada" },
          { "key": "gb", "caption": "United Kingdom" },
          { "key": "au", "caption": "Australia" }
        ]
      }
    }`,
  },
  {
    name: 'Product item',
    content: `{
      "name": { "type": "text", "caption": "Product name", "size": "G" },
      "sku": { "type": "text", "caption": "SKU", "size": "M" },
      "price": { "type": "double", "caption": "Price (USD)", "size": "P" },
      "category": {
        "type": "list",
        "caption": "Category",
        "size": "M",
        "options": [
          { "key": "electronics", "caption": "Electronics" },
          { "key": "home", "caption": "Home & Kitchen" },
          { "key": "fashion", "caption": "Fashion" },
          { "key": "books", "caption": "Books" }
        ]
      },
      "stock": { "type": "integer", "caption": "Stock quantity", "size": "P" },
      "status": {
        "type": "list",
        "caption": "Status",
        "size": "P",
        "options": [
          { "key": "active", "caption": "Active" },
          { "key": "inactive", "caption": "Inactive" },
          { "key": "discontinued", "caption": "Discontinued" }
        ]
      },
      "tags": {
        "type": "list",
        "caption": "Tags",
        "size": "G",
        "options": [
          { "key": "new", "caption": "New" },
          { "key": "sale", "caption": "On sale" },
          { "key": "featured", "caption": "Featured" }
        ]
      }
    }`,
  },
  {
    name: 'Survey',
    content: `{
      "satisfaction": {
        "type": "list",
        "caption": "How satisfied are you with our product?",
        "size": "M",
        "options": [
          { "key": "1", "caption": "1 - Very dissatisfied" },
          { "key": "2", "caption": "2 - Dissatisfied" },
          { "key": "3", "caption": "3 - Neutral" },
          { "key": "4", "caption": "4 - Satisfied" },
          { "key": "5", "caption": "5 - Very satisfied" }
        ]
      },
      "recommend": {
        "type": "list",
        "caption": "Would you recommend us to a friend?",
        "size": "P",
        "options": [
          { "key": "yes", "caption": "Yes" },
          { "key": "no", "caption": "No" }
        ]
      },
      "features": {
        "type": "list",
        "caption": "Which feature is most important to you?",
        "size": "M",
        "options": [
          { "key": "performance", "caption": "Performance" },
          { "key": "usability", "caption": "Usability" },
          { "key": "price", "caption": "Price" },
          { "key": "support", "caption": "Support" }
        ]
      },
      "comments": { "type": "text", "caption": "Additional comments", "size": "G" }
    }`,
 }
];

export default examples;
