// src/services/auth.js
import crypto from 'crypto';
import { Session } from '../models/session.js';
import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

export const createSession = async (userId) => {
  const accessToken = crypto.randomUUID();
  const refreshToken = crypto.randomUUID();

  const now = Date.now();

  return Session.create({
    userId,
    accessToken,
    refreshToken,
    accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(now + ONE_DAY),
  });
};

export const setSessionCookies = (res, session) => {
  const isProd = process.env.NODE_ENV === 'production';

  const cookieOptions = {
    httpOnly: true,
    secure: isProd, // ✅ локально false, продакшн true
    sameSite: isProd ? 'none' : 'lax', // ✅ локально lax
  };

  res.cookie('accessToken', session.accessToken, {
    ...cookieOptions,
    maxAge: FIFTEEN_MINUTES,
  });

  res.cookie('refreshToken', session.refreshToken, {
    ...cookieOptions,
    maxAge: ONE_DAY,
  });

  res.cookie('sessionId', session._id.toString(), {
    ...cookieOptions,
    maxAge: ONE_DAY,
  });
};

///////////////////////////////////////////////////////

// // services/auth.js
// import crypto from 'crypto';
// import { Session } from '../models/session.js';
// import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

// const isProd = process.env.NODE_ENV === 'production';

// export const createSession = async (userId) => {
//   const accessToken = crypto.randomUUID();
//   const refreshToken = crypto.randomUUID();
//   const now = Date.now();

//   return Session.create({
//     userId,
//     accessToken,
//     refreshToken,
//     accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
//     refreshTokenValidUntil: new Date(now + ONE_DAY),
//   });
// };

// export const setSessionCookies = (res, session) => {
//   const baseOptions = {
//     httpOnly: true,
//     secure: isProd,
//     sameSite: isProd ? 'none' : 'lax',
//   };

//   res.cookie('accessToken', session.accessToken, {
//     ...baseOptions,
//     maxAge: FIFTEEN_MINUTES,
//   });

//   res.cookie('refreshToken', session.refreshToken, {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });

//   res.cookie('sessionId', session._id.toString(), {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });
// };

///////////////////////////////////////////////////////

// import bcrypt from 'bcrypt';
// import crypto from 'crypto';
// import { Session } from '../models/session.js';
// import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

// const SALT_ROUNDS = 10;
// const isProd = process.env.NODE_ENV === 'production';

// /**
//  * Хешування пароля
//  */
// export const hashPassword = async (password) => {
//   return bcrypt.hash(password, SALT_ROUNDS);
// };

// /**
//  * Перевірка пароля
//  */
// export const comparePasswords = async (password, hash) => {
//   return bcrypt.compare(password, hash);
// };

// /**
//  * Створення сесії
//  */
// export const createSession = async (userId) => {
//   const accessToken = crypto.randomUUID();
//   const refreshToken = crypto.randomUUID();

//   const now = Date.now();

//   return Session.create({
//     userId,
//     accessToken,
//     refreshToken,
//     accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
//     refreshTokenValidUntil: new Date(now + ONE_DAY),
//   });
// };

// /**
//  * Встановлення cookies
//  */
// export const setSessionCookies = (res, session) => {
//   const baseOptions = {
//     httpOnly: true,
//     secure: isProd, // ❗ localhost-safe
//     sameSite: isProd ? 'none' : 'lax',
//   };

//   res.cookie('accessToken', session.accessToken, {
//     ...baseOptions,
//     maxAge: FIFTEEN_MINUTES,
//   });

//   res.cookie('refreshToken', session.refreshToken, {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });

//   res.cookie('sessionId', session._id.toString(), {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });
// };

/////////////////////////////////////////////////////////

// // services/auth.js
// import crypto from 'crypto';
// import { Session } from '../models/session.js';
// import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

// const isProd = process.env.NODE_ENV === 'production';

// export const createSession = async (userId) => {
//   const accessToken = crypto.randomUUID();
//   const refreshToken = crypto.randomUUID();

//   const now = Date.now();

//   return Session.create({
//     userId,
//     accessToken,
//     refreshToken,
//     accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
//     refreshTokenValidUntil: new Date(now + ONE_DAY),
//   });
// };

// export const setSessionCookies = (res, session) => {
//   const baseOptions = {
//     httpOnly: true,
//     secure: isProd, // ❗ localhost safe
//     sameSite: isProd ? 'none' : 'lax',
//   };

//   res.cookie('accessToken', session.accessToken, {
//     ...baseOptions,
//     maxAge: FIFTEEN_MINUTES,
//   });

//   res.cookie('refreshToken', session.refreshToken, {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });

//   res.cookie('sessionId', session._id.toString(), {
//     ...baseOptions,
//     maxAge: ONE_DAY,
//   });
// };

///////////////////////////////////////////////////////////

// // src/services/auth.js
// import crypto from 'crypto';
// import { Session } from '../models/session.js';
// import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

// const isProd = process.env.NODE_ENV === 'production';

// /**
//  * Створює нову сесію користувача
//  */
// export const createSession = async (userId) => {
//   const accessToken = crypto.randomUUID();
//   const refreshToken = crypto.randomUUID();

//   const now = Date.now();

//   return Session.create({
//     userId,
//     accessToken,
//     refreshToken,
//     accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
//     refreshTokenValidUntil: new Date(now + ONE_DAY),
//   });
// };

// /**
//  * Встановлює cookies сесії
//  */
// export const setSessionCookies = (res, session) => {
//   const cookieOptions = {
//     httpOnly: true,
//     secure: isProd,
//     sameSite: isProd ? 'none' : 'lax',
//   };

//   res.cookie('accessToken', session.accessToken, {
//     ...cookieOptions,
//     maxAge: FIFTEEN_MINUTES,
//   });

//   res.cookie('refreshToken', session.refreshToken, {
//     ...cookieOptions,
//     maxAge: ONE_DAY,
//   });

//   res.cookie('sessionId', session._id.toString(), {
//     ...cookieOptions,
//     maxAge: ONE_DAY,
//   });
// };

/////////////////////////////////////////////////////////////////////

// import crypto from 'crypto';
// import { Session } from '../models/session.js';
// import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

// export const createSession = async (userId) => {
//   const accessToken = crypto.randomUUID();
//   const refreshToken = crypto.randomUUID();

//   const now = Date.now();

//   return Session.create({
//     userId,
//     accessToken,
//     refreshToken,
//     accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
//     refreshTokenValidUntil: new Date(now + ONE_DAY),
//   });
// };

// export const setSessionCookies = (res, session) => {
//   const cookieOptions = {
//     httpOnly: true,
//     secure: true,
//     sameSite: 'none',
//   };

//   res.cookie('accessToken', session.accessToken, {
//     ...cookieOptions,
//     maxAge: FIFTEEN_MINUTES,
//   });

//   res.cookie('refreshToken', session.refreshToken, {
//     ...cookieOptions,
//     maxAge: ONE_DAY,
//   });

//   res.cookie('sessionId', session._id.toString(), {
//     ...cookieOptions,
//     maxAge: ONE_DAY,
//   });
// };
