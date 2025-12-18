// Collections are type agnostic, they can hold any type of model.
// model is optional, if you want to pass a model to the collection.
// Reason for passing model is to have a reference to the model.
// parse method is used to parse the response from the server in the format that we want.
// overriding add method to check if the model is of type Product. To prevent adding any other type of model to the collection.

let ProductsCollection = Backbone.Collection.extend({
	url: 'https://dummyjson.com/products/',
  	model: Product,
	parse: function(response) {
	  return response.products;
    },
    add: function(models, options) {
        models = _.isArray(models) ? models : [models];
        var invalidModels = _.filter(models, function(model) {
            return !(model instanceof Product);
        });
        if (invalidModels.length) {
            throw new Error('Invalid model type added to ProductsCollection');
        }
        Backbone.Collection.prototype.add.call(this, models, options);
    }
});