import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { authService } from './auth.service.js';

export const authController = {
  login: asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    // Token is returned in the body for localStorage-based auth (no auth cookie)
    res.status(200).json(new ApiResponse(200, { user, token }, 'Login successful'));
  }),

  logout: asyncHandler(async (req, res) => {
    res.status(200).json(new ApiResponse(200, null, 'Logout successful'));
  }),

  me: asyncHandler(async (req, res) => {
    const user = await authService.getCurrentUser(req.user._id);
    res.status(200).json(new ApiResponse(200, user, 'User fetched successfully'));
  }),
};
