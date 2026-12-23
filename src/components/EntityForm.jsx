import { useState, useEffect } from 'react';
import { Box, Button, TextField } from '@mui/material';

const validators = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Некорректный email',
  time: (v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v) || 'Формат ЧЧ:ММ (напр. 18:30)',
};

function validateField(field, value) {
  if (!value?.trim()) return 'Поле обязательно';
  const rule = validators[field.name] || (field.type === 'email' ? validators.email : null);
  if (rule) {
    const res = rule(value.trim());
    if (res !== true) return res;
  }
  return '';
}

export function EntityForm({
  fields, editingItem, onSubmit, onCancel, submitting,
  addLabel = 'Add', saveLabel = 'Save',
}) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingItem) setFormData(editingItem);
    else {
      const init = {};
      fields.forEach((f) => (init[f.name] = ''));
      setFormData(init);
    }
    setErrors({});
  }, [editingItem, fields]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) {
      const field = fields.find((f) => f.name === name);
      setErrors((p) => ({ ...p, [name]: validateField(field, value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    fields.forEach((f) => {
      const err = validateField(f, formData[f.name]);
      if (err) newErrors[f.name] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    onSubmit(formData);
    if (!editingItem) {
      const reset = {};
      fields.forEach((f) => (reset[f.name] = ''));
      setFormData(reset);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'flex-start' }}>
      {fields.map((field) => (
        <TextField key={field.name} label={field.label} name={field.name}
          value={formData[field.name] || ''} onChange={handleInput}
          error={!!errors[field.name]} helperText={errors[field.name]}
          size="small" sx={{ minWidth: 180 }} />
      ))}
      <Button type="submit" variant="contained" disabled={submitting}>
        {submitting ? 'Saving...' : editingItem ? saveLabel : addLabel}
      </Button>
      {editingItem && (
        <Button variant="outlined" color="inherit" onClick={onCancel}>Cancel</Button>
      )}
    </Box>
  );
}