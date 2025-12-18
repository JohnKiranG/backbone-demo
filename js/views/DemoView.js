// Create a view

const DemoView = Backbone.View.extend({
    el: 'body',
    template: _.template(
        `<h2><%= title %></h2>
        <p><%= description %></p>
        <p>Category: <%= category %></p>
        <p>Price: $<%= price %></p>
        <p>Discount: <%= discountPercentage %> %</p>
        <p>Rating: <%= rating %> / 5</p>
        <p>Stock: <%= stock %></p>
        <p>Brand: <%= brand %></p>`
    ), 
    render: function() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    }
});