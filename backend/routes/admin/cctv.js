import express from 'express';
import CCTVConfig from '../../models/CCTVConfig.js';
import { authenticateToken, authorizeRoles } from '../../middleware/auth.js';

const router = express.Router();

// All routes require admin authentication
router.use(authenticateToken);
router.use(authorizeRoles('admin'));

// @route   GET /api/admin/cctv
// @desc    Get all CCTV configurations
// @access  Admin
router.get('/', async (req, res) => {
  try {
    const configs = await CCTVConfig.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: configs.length,
      data: configs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching CCTV configurations',
      error: error.message
    });
  }
});

// @route   POST /api/admin/cctv
// @desc    Create CCTV configuration
// @access  Admin
router.post('/', async (req, res) => {
  try {
    const config = await CCTVConfig.create(req.body);
    res.status(201).json({
      success: true,
      message: 'CCTV configuration created successfully',
      data: config
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating CCTV configuration',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/cctv/:id
// @desc    Update CCTV configuration
// @access  Admin
router.put('/:id', async (req, res) => {
  try {
    const config = await CCTVConfig.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!config) {
      return res.status(404).json({
        success: false,
        message: 'CCTV configuration not found'
      });
    }
    res.json({
      success: true,
      message: 'CCTV configuration updated successfully',
      data: config
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating CCTV configuration',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/cctv/:id
// @desc    Delete CCTV configuration
// @access  Admin
router.delete('/:id', async (req, res) => {
  try {
    const config = await CCTVConfig.findByIdAndDelete(req.params.id);
    if (!config) {
      return res.status(404).json({
        success: false,
        message: 'CCTV configuration not found'
      });
    }
    res.json({
      success: true,
      message: 'CCTV configuration deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting CCTV configuration',
      error: error.message
    });
  }
});

// @route   POST /api/admin/cctv/calculate
// @desc    Calculate CCTV cost based on room size and camera count
// @access  Admin
router.post('/calculate', async (req, res) => {
  try {
    const { cameraType, roomSize, cameraCount } = req.body;
    const config = await CCTVConfig.findOne({ cameraType, isActive: true });
    
    if (!config) {
      return res.status(404).json({
        success: false,
        message: 'CCTV configuration not found'
      });
    }
    
    // Calculate room size multiplier
    let roomMultiplier = 1.0;
    const { pricingRules } = config;
    
    if (roomSize <= 500) {
      roomMultiplier = pricingRules.roomSize.small.multiplier;
    } else if (roomSize <= 1500) {
      roomMultiplier = pricingRules.roomSize.medium.multiplier;
    } else if (roomSize <= 3000) {
      roomMultiplier = pricingRules.roomSize.large.multiplier;
    } else {
      roomMultiplier = pricingRules.roomSize.xlarge.multiplier;
    }
    
    // Calculate camera count discount
    let discount = 0;
    if (cameraCount >= 13) {
      discount = pricingRules.cameraCount.xlarge.discount;
    } else if (cameraCount >= 9) {
      discount = pricingRules.cameraCount.large.discount;
    } else if (cameraCount >= 5) {
      discount = pricingRules.cameraCount.medium.discount;
    } else {
      discount = pricingRules.cameraCount.base.discount;
    }
    
    // Calculate costs
    const cameraCost = config.cameraCost * cameraCount * roomMultiplier;
    const installationCost = config.installationCost * cameraCount;
    const dvrCost = config.dvrCost;
    const nvrCost = config.nvrCost;
    
    const subtotal = cameraCost + installationCost + dvrCost + nvrCost;
    const discountAmount = (subtotal * discount) / 100;
    const total = subtotal - discountAmount;
    
    res.json({
      success: true,
      data: {
        cameraCost,
        installationCost,
        dvrCost,
        nvrCost,
        subtotal,
        discount,
        discountAmount,
        total,
        breakdown: {
          cameras: `${cameraCount} x ₹${config.cameraCost} = ₹${config.cameraCost * cameraCount}`,
          roomMultiplier: `${(roomMultiplier * 100).toFixed(0)}%`,
          installation: `₹${installationCost}`,
          storage: dvrCost > 0 ? `DVR: ₹${dvrCost}` : `NVR: ₹${nvrCost}`
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error calculating CCTV cost',
      error: error.message
    });
  }
});

export default router;

