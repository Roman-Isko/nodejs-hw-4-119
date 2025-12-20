import createHttpError from 'http-errors';
import mongoose from 'mongoose';
import { Session } from '../models/session.js';

export const authenticate = async (req, res, next) => {
  try {
    const { sessionId, accessToken } = req.cookies;

    if (!sessionId || !accessToken) {
      throw createHttpError(401, 'Not authenticated');
    }

    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      throw createHttpError(401, 'Invalid session');
    }

    const session = await Session.findOne({
      _id: sessionId,
      accessToken,
    });

    if (!session) {
      throw createHttpError(401, 'Session expired');
    }

    if (session.accessTokenValidUntil < new Date()) {
      throw createHttpError(401, 'Access token expired');
    }

    req.userId = session.userId;
    console.log('Authenticated userId:', req.userId);
    next();
  } catch (err) {
    next(err);
  }
};
