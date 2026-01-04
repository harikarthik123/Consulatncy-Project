import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CCTVConfig.css';

const CCTVConfig = () => {
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingConfig, setEditingConfig] = useState(null);
  const [formData, setFormData] = useState({
    cameraType: 'HD',
    cameraCost: '',
    installationCost: '',
    dvrCost: '',
    nvrCost: '',
    description: '',
    features: []
  });
  const [calculator, setCalculator] = useState({
    cameraType: '',
    roomSize: '',
    cameraCount: ''
  });
  const [calculationResult, setCalculationResult] = useState(null);

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/cctv`);
      if (response.data.success) {
        setConfigs(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching CCTV configs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        cameraCost: parseFloat(formData.cameraCost),
        installationCost: parseFloat(formData.installationCost),
        dvrCost: parseFloat(formData.dvrCost) || 0,
        nvrCost: parseFloat(formData.nvrCost) || 0,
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
        }
      };

      if (editingConfig) {
        await axios.put(`${process.env.REACT_APP_API_URL}/api/admin/cctv/${editingConfig._id}`, data);
      } else {
        await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/cctv`, data);
      }
      
      fetchConfigs();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error saving CCTV config:', error);
      alert('Error saving configuration');
    }
  };

  const handleCalculate = async () => {
    if (!calculator.cameraType || !calculator.roomSize || !calculator.cameraCount) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/cctv/calculate`, calculator);
      if (response.data.success) {
        setCalculationResult(response.data.data);
      }
    } catch (error) {
      console.error('Error calculating cost:', error);
      alert('Error calculating cost');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this configuration?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/cctv/${id}`);
        fetchConfigs();
      } catch (error) {
        console.error('Error deleting config:', error);
        alert('Error deleting configuration');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      cameraType: 'HD',
      cameraCost: '',
      installationCost: '',
      dvrCost: '',
      nvrCost: '',
      description: '',
      features: []
    });
    setEditingConfig(null);
  };

  if (loading) return <div className="loading">Loading configurations...</div>;

  return (
    <div className="cctv-config">
      <div className="page-header">
        <h1>CCTV Configuration Management</h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          + Add Configuration
        </button>
      </div>

      {/* Cost Calculator */}
      <div className="calculator-section">
        <h2>Cost Calculator</h2>
        <div className="calculator-form">
          <select
            value={calculator.cameraType}
            onChange={(e) => setCalculator({ ...calculator, cameraType: e.target.value })}
            placeholder="Camera Type"
          >
            <option value="">Select Camera Type</option>
            {configs.filter(c => c.isActive).map(config => (
              <option key={config._id} value={config.cameraType}>{config.cameraType}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Room Size (sq ft)"
            value={calculator.roomSize}
            onChange={(e) => setCalculator({ ...calculator, roomSize: e.target.value })}
          />
          <input
            type="number"
            placeholder="Number of Cameras"
            value={calculator.cameraCount}
            onChange={(e) => setCalculator({ ...calculator, cameraCount: e.target.value })}
          />
          <button className="btn-calculate" onClick={handleCalculate}>Calculate</button>
        </div>

        {calculationResult && (
          <div className="calculation-result">
            <h3>Cost Breakdown</h3>
            <div className="result-grid">
              <div className="result-item">
                <span>Camera Cost:</span>
                <span>₹{calculationResult.cameraCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="result-item">
                <span>Installation:</span>
                <span>₹{calculationResult.installationCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="result-item">
                <span>Storage (DVR/NVR):</span>
                <span>₹{(calculationResult.dvrCost + calculationResult.nvrCost).toLocaleString('en-IN')}</span>
              </div>
              <div className="result-item">
                <span>Discount:</span>
                <span>{calculationResult.discount}%</span>
              </div>
              <div className="result-item total">
                <span>Total:</span>
                <span>₹{calculationResult.total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Configurations List */}
      <div className="configs-grid">
        {configs.map(config => (
          <div key={config._id} className="config-card">
            <h3>{config.cameraType}</h3>
            <div className="config-details">
              <p><strong>Camera Cost:</strong> ₹{config.cameraCost.toLocaleString('en-IN')}</p>
              <p><strong>Installation:</strong> ₹{config.installationCost.toLocaleString('en-IN')}</p>
              <p><strong>DVR Cost:</strong> ₹{config.dvrCost.toLocaleString('en-IN')}</p>
              <p><strong>NVR Cost:</strong> ₹{config.nvrCost.toLocaleString('en-IN')}</p>
            </div>
            <div className="config-actions">
              <button className="btn-edit" onClick={() => { setEditingConfig(config); setFormData(config); setShowModal(true); }}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => handleDelete(config._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingConfig ? 'Edit Configuration' : 'Add Configuration'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Camera Type</label>
                <select
                  value={formData.cameraType}
                  onChange={(e) => setFormData({ ...formData, cameraType: e.target.value })}
                  required
                >
                  <option value="HD">HD</option>
                  <option value="IP">IP</option>
                  <option value="Night Vision">Night Vision</option>
                  <option value="360°">360°</option>
                  <option value="PTZ">PTZ</option>
                  <option value="Wireless">Wireless</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Camera Cost (₹)</label>
                  <input
                    type="number"
                    value={formData.cameraCost}
                    onChange={(e) => setFormData({ ...formData, cameraCost: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Installation Cost (₹)</label>
                  <input
                    type="number"
                    value={formData.installationCost}
                    onChange={(e) => setFormData({ ...formData, installationCost: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>DVR Cost (₹)</label>
                  <input
                    type="number"
                    value={formData.dvrCost}
                    onChange={(e) => setFormData({ ...formData, dvrCost: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>NVR Cost (₹)</label>
                  <input
                    type="number"
                    value={formData.nvrCost}
                    onChange={(e) => setFormData({ ...formData, nvrCost: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-primary">Save</button>
                <button type="button" className="btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CCTVConfig;

