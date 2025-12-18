const ProductView = Backbone.View.extend({
    tagName: 'tr',
    template: _.template(`
        <td><%= title %></td>
        <td><%= description %></td>
        <td><%= category %></td>
        <td>$<%= price %></td>
        <td><%= discountPercentage %> %</td>
        <td><%= rating %> / 5</td>
        <td><%= stock %></td>
    `),
    render: function() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    }
});