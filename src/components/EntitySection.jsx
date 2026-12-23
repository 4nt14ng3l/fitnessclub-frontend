import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Alert, Box, Button, Card, CardActions, CardContent, CircularProgress, Grid,
  Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material';
import { EntityForm } from './EntityForm';
import { LibraryTable } from './LibraryTable';
import { ConfirmModal } from './ConfirmModal';

export function EntitySection({
  title, entity, fields, addLabel, saveLabel, useLibraryTable = false,
}) {
  const dispatch = useDispatch();
  const items = useSelector(entity.selectors.selectItems);
  const { loading, submitting, deletingId, error } = useSelector(entity.selectors.selectStatus);

  const [editingItem, setEditingItem] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(entity.actions.fetchItems());
  }, [dispatch, entity]);

  const handleSubmit = (formData) => {
    if (editingItem) {
      dispatch(entity.actions.updateItem(formData));
      setEditingItem(null);
    } else {
      dispatch(entity.actions.addItem(formData));
    }
  };

  const confirmDelete = () => {
    dispatch(entity.actions.deleteItem(deleteTarget.id));
    if (editingItem?.id === deleteTarget.id) setEditingItem(null);
    setDeleteTarget(null);
  };

  return (
    <Stack spacing={3}>
      {/* Форма с валидацией */}
      <Paper sx={{ p: 2 }}>
        <EntityForm
          fields={fields}
          editingItem={editingItem}
          onSubmit={handleSubmit}
          onCancel={() => setEditingItem(null)}
          submitting={submitting}
          addLabel={addLabel}
          saveLabel={saveLabel}
        />
      </Paper>

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">{title}</Typography>
        {/* две вьюхи */}
        <ToggleButtonGroup exclusive size="small" value={viewMode}
          onChange={(_, v) => v && setViewMode(v)}>
          <ToggleButton value="table">📋 Таблица</ToggleButton>
          <ToggleButton value="cards">🎴 Карточки</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {loading && (
        <Stack direction="row" spacing={1} alignItems="center">
          <CircularProgress size={22} />
          <Typography>Загрузка данных...</Typography>
        </Stack>
      )}
      {error && <Alert severity="error">Ошибка: {error}</Alert>}

      {!loading && !error && viewMode === 'table' && (
        useLibraryTable ? (
          <LibraryTable data={items} fields={fields} onEdit={setEditingItem}
            onDelete={setDeleteTarget} deletingId={deletingId} />
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Id</TableCell>
                  {fields.map((f) => <TableCell key={f.name}>{f.label}</TableCell>)}
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>
                    {fields.map((f) => <TableCell key={f.name}>{item[f.name]}</TableCell>)}
                    <TableCell>
                      <Button size="small" onClick={() => setEditingItem(item)}>Edit</Button>
                      <Button size="small" color="error"
                        disabled={deletingId === item.id}
                        onClick={() => setDeleteTarget(item)}>
                        {deletingId === item.id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )
      )}

      {!loading && !error && viewMode === 'cards' && (
        <Grid container spacing={2}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6">
                    {item.firstName ? `${item.firstName} ${item.lastName ?? ''}` : item.title}
                  </Typography>
                  {fields.map((f) => (
                    <Typography key={f.name} variant="body2" color="text.secondary">
                      {f.label}: {item[f.name]}
                    </Typography>
                  ))}
                  <Typography variant="caption">ID: {item.id}</Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => setEditingItem(item)}>Edit</Button>
                  <Button size="small" color="error"
                    disabled={deletingId === item.id}
                    onClick={() => setDeleteTarget(item)}>
                    {deletingId === item.id ? <CircularProgress size={16} /> : 'Delete'}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* модалка подтверждения */}
      <ConfirmModal
        open={!!deleteTarget}
        title="Подтвердите удаление"
        text={`Удалить запись с ID ${deleteTarget?.id}?`}
        busy={deletingId === deleteTarget?.id}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </Stack>
  );
}