import mongoose from 'mongoose';

const cctvConfigSchema = new mongoose.Schema({
  cameraType: {
    type: String,
    required: true,
    enum: ['HD', 'IP', 'Night Vision', '360°', 'PTZ', 'Wireless'],
    trim: true
  },
  cameraCost: {
    type: Number,
    required: true,
    min: 0
  },
  installationCost: {
    type: Number,
    required: true,
    min: 0
  },
  dvrCost: {
    type: Number,
    default: 0,
    min: 0
  },
  nvrCost: {
    type: Number,
    default: 0,
    min: 0
  },
  pricingRules: {
    roomSize: {
      small: { max: 500, multiplier: 1.0 },
      medium: { min: 501, max: 1500, multiplier: 1.2 },
      large: { min: 1501, max: 3000, multiplier: 1.5 },
      xlarge: { min: 3001, multiplier: 2.0 }
    },
    cameraCount: {
      base: { min: 1, max: 4, discount: 0 },
      medium: { min: 5, max: 8, discount: 5 },
      large: { min: 9, max: 12, discount: 10 },
      xlarge: { min: 13, discount: 15 }
    }
  },
  description: String,
  features: [String],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const CCTVConfig = mongoose.model('CCTVConfig', cctvConfigSchema);

export default CCTVConfig;

