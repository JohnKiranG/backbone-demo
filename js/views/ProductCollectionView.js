const ProductCollectionView = Backbone.View.extend({
    el: '#product-table',

    render: function() {
        this.$el.empty(); 
        this.collection.each(this.addOne, this); 
        return this;
    },

    addOne: function(product) {
        const productView = new ProductView({ model: product });
        this.$el.append(productView.render().el); 
    }
});