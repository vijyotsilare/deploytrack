// Central error handler.
// Any route that calls next(err) ends up here, so errors
// are handled in ONE place instead of in every route.
const errorHandler = (err, req, res, next) => {
  const status = ['ValidationError', 'CastError'].includes(err.name) ? 400 : err.status || err.statusCode || 500;
  const message = err.message || 'Something went wrong';

  // Log the full error for developers
  console.error(err);

  // Send a clean JSON response to the client
  res.status(status).json({
    success: false,
    message,
    // Show the stack trace only while developing
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = errorHandler;
