import express from 'express';
import { body, param } from 'express-validator';
import validate from '../middlewares/validation.js';
import { getAddress, getAddressById,getAddressByUser, createAddress, updateAddress, deleteAddress } from '../controllers/addressControllers.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import isAdmin from '../middlewares/isAdminMiddleware.js';

const router = express.Router();

const addressIdValidation = [
    param('id')
        .isMongoId()
        .withMessage('Address ID must be a valid MongoDB ObjectId'),
];

const userIdValidation = [
    param('id')
        .isMongoId()
        .withMessage('User ID must be a valid MongoDB ObjectId'),
];

const createAddressValidation = [
    body('user')
        .notEmpty()
        .withMessage('User is required')
        .isMongoId()
        .withMessage('User ID must be a valid MongoDB ObjectId'),
    body('street').notEmpty().withMessage('Street is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('postalCode').notEmpty().withMessage('Postal code is required'),
    body('country').notEmpty().withMessage('Country is required'),
];

const updateAddressValidation = [
    param('id')
        .isMongoId()
        .withMessage('Address ID must be a valid MongoDB ObjectId'),
    body('street').optional().notEmpty().withMessage('Street cannot be empty'),
    body('city').optional().notEmpty().withMessage('City cannot be empty'),
    body('state').optional().notEmpty().withMessage('State cannot be empty'),
    body('postalCode').optional().notEmpty().withMessage('Postal code cannot be empty'),
    body('country').optional().notEmpty().withMessage('Country cannot be empty'),
];

const deleteAddressValidation = [
    param('id')
        .isMongoId()
        .withMessage('Address ID must be a valid MongoDB ObjectId'),
];

router.get('/addresses', authMiddleware, isAdmin, getAddress);
router.get('/addresses/:id', authMiddleware, addressIdValidation, validate, getAddressById);
router.get('/addresses/user/:id', authMiddleware, isAdmin, userIdValidation, validate, getAddressByUser);
router.post('/addresses', authMiddleware, createAddressValidation, validate, createAddress);
router.put('/addresses/:id', authMiddleware, updateAddressValidation, validate, updateAddress);
router.delete('/addresses/:id', authMiddleware, deleteAddressValidation, validate, deleteAddress);

export default router;