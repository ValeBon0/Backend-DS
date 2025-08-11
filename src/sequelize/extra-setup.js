function applyExtraSetup(sequelize) {
	const { category, movie, ticket, user  } = sequelize.models;

	ticket.belongsTo(user);
	user.hasMany(ticket);

	ticket.belongsTo(movie);
	movie.hasMany(ticket);

	movie.belongsTo(category);
	category.hasMany(movie);
}

module.exports = { applyExtraSetup };