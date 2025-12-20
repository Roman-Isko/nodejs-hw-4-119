// src/middleware/errorHandler.js
export const errorHandler = (err, req, res, _next) => {
  console.error('❌ ERROR:', err); // ⬅️ ОСНОВНЕ

  const status = err.status || err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : err.message;

  res.status(status).json({ message });
};

// import createHttpError from 'http-errors';

// export const errorHandler = (err, req, res, next) => {
//   if (res.headersSent) {
//     return next(err);
//   }

//   const isHttpError = createHttpError.isHttpError(err);

//   const status = isHttpError ? err.status : 500;
//   const message = isHttpError ? err.message : 'Internal Server Error';

//   res.status(status).json({ message });
// };
