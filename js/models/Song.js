var Song = Backbone.Model.extend({
    urlRoot: 'http://localhost:8080/api/songs',
    defaults: {
      title: '',
      artist: '',
      genre: ''
    }
});