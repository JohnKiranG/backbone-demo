// Contents
// - Verify Backbone loaded
// - Instance of Product model
// - Set attributes
// - Unsetting attributes
// - Has attribute
// - Check isNew
// - Accessing attributes
// - Listen to change events on the model
// - Get the data
// - Customized fetch
// - Delete the data
// - Save the data
// - Update the data
// - Validating data
// - Collections
// - Collection methods

// Verify that Backbone is loaded
// console.log(Backbone);

// Instance of Product model
const product1 = new Product();
const product2 = new Product({ id: 1, title: 'Product 2' });

// Set attributes
product1.set('price', 10);
product1.set('stock', 5);
console.log(product1);

product2.set('price', 15);
product2.set('stock', 20);
console.log(product2.toJSON());

// Unsetting attributes
product1.unset('stock');
console.log(product1.toJSON());

// Has attribute
console.log(product1.has('stock'));

// Check isNew -- if the model has an id
console.log("Product 1 is new: " + product1.isNew());
console.log("Product 2 is new: " + product2.isNew());

// Accessing attributes
console.log("Title: " + product1.get('title'));

// Listen to change events on the model
// product1.on('change', function() {
//     console.log('Model changed:', product1);
//     console.log('Model changed:', product1.toJSON());
// });

// Listen to specific attribute changes
// product1.on('change:title', function() {
//     console.log('Title changed to:', product1.get('name'));
// });

// Get request to fetch data
product2.fetch();
console.log(product2.toJSON());
product2.fetch({
    data: $.param({category: 'beauty'}),
    success: function (model, response, options) {
        console.log("Fetch success: ", model.toJSON());
    },
    error: function (model, response, options) {
        console.log("Fetch failed: ", model.toJSON());
    },
    complete: function (xhr, status) {
        console.log("Complete: ", status);
    },
    beforeSend: function (xhr) {
        console.log('Request is about to be sent');
        xhr.setRequestHeader('Authorization', '-------');
    },
});
console.log("Final log");
console.log(product2.toJSON());

// Delete request to delete data
product2.destroy({
    success: function (model, response, options) {
        console.log("Delete success: ", model.toJSON());
    },
    error: function (model, response, options) {
        console.log("Delete Failed: ", model.toJSON());
    }
});

// Save the data
product1.save(null, {
    success: function (model, response, options) {
        console.log("Save success: ", model.toJSON());
    },
    error: function (model, response, options) {
        console.log("Save Failed: ", model.toJSON());
    }
});

// Save the data with some more data
const product3 = new Product();
console.log("product3: ",product3);
product3.save({rating: 10}, {
    success: function (model, response, options) {
        console.log("Save success for product3: ", model.toJSON());
    },
    error: function (model, response, options) {
        console.log("Save Failed: ", model.toJSON());
    }
});


// Update request to update data
// The following API is given by the dummyjson.com which will fail if the model contains ID.
// Since the API is designed like that.
// fetch('https://dummyjson.com/products/1', {
//     method: 'PUT', /* or PATCH */
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       id: 1,  
//       title: 'iPhone Galaxy +1'
//     })
//   })
//   .then(res => res.json())
//   .then(console.log);


// This will fail if the model contains ID, so we need to pass data which only modified.
// This will be handled via sync method of the model and some supporting methods.
product2.set('title', 'Product2');
product2.set('price', 10);
console.log("Updating models: ", product2);

product2.save(null, {
    success: function (model, response, options) {
        console.log("Save success: ", model.toJSON());
    },
    error: function (model, response, options) {
        console.log("Save Failed: ", model.toJSON());
    }
});
console.log("Updating models: ", product2);


// Validating data
// Method 1
const product4 = new Product();
product4.set('stock', -10);
product4.save(); // This will fail because the stock is negative and sets some validation error.

// Method 2
product4.set({stock: -30}, {validate: true}); // This wont set the stock value since its invalid.

// ---------------------------------- Collections -----------------------------------
// Initialize the collection
const products = new ProductsCollection();

// Fetch the data using the collection
products.fetch({success: function(model, response, options) {
    // renderDemoView();
}});

// Add a model to the collection
console.log(products.add(product1));

// Remove a model from the collection
console.log(products.remove(product1));

// Reset the collection with new models
console.log(products.reset([product1, product2, product3, product4]));

// Get the model from the collection by id
console.log(products.get(1));

// Get the model from the collection by index
console.log(products.at(0));

// Get all the values for a specific attribute from all the models in the collection
console.log(products.pluck('title'));

// This will demonstrate the Collection type agnostic nature.
// We have overridden the add method to check if the model is of type Product.
// If not, it will throw an error.
const song1 = new Song();
console.log(products.add(song1))

// ---------------------------------- Views -----------------------------------

function renderDemoView(model, response, options) {
    // const demoView = new DemoView({model: products.get(1)});
    // console.log(demoView.el);
    // demoView.render();
    // console.log(demoView.el);

    const productCollectionView = new ProductCollectionView({collection: model});
    productCollectionView.render();
}


setTimeout(() => {
    const productCollectionView = new ProductCollectionView({collection: products});
    productCollectionView.render();
}, 2000);
