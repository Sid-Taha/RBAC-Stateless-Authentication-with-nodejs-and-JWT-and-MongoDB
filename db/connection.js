const mongoose = require('mongoose');


exports.connectMongoDb = async (ConnectionURL) => {
    const connection = await mongoose.connect(ConnectionURL)
    return connection
}
