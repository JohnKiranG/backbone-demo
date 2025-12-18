// Defining product model
const Product = Backbone.Model.extend({
    urlRoot: 'https://dummyjson.com/products/',
    initialize: function() {
        console.log('Product model has been initialized.');
        console.log('Title:', this.get('title'));

        this._allChanges = {};

        this.on('sync', this.resetChanges, this);        
    },
    defaults: {
        title: 'Product 1',
        price: 0.0
    },
    url: function () {
        if (this.isNew()) {
            return this.urlRoot + 'add';
        } else {
            return this.urlRoot + this.id;
        }
    },
    sync: function (method, model, options) {
        console.log(method);
        if (method === 'update') {
            options.contentType = 'application/json';
            options.data = JSON.stringify(model.changedAttributes());
        }
        return Backbone.sync(method, model, options);
    },
    set: function(key, val, options) {
        var result = Backbone.Model.prototype.set.apply(this, arguments);
        this.trackChanges();
        return result;
    },
    trackChanges: function() {
        var changedAttrs = this.changedAttributes();
        if (changedAttrs) {
            _.extend(this._allChanges, changedAttrs);
        }
    },
    resetChanges: function() {
        this._allChanges = {};
    },
    validate: function (attrs) {
        if (attrs.stock < 0) {
            return 'Stock must not be non-negative';
        }
    },	
});