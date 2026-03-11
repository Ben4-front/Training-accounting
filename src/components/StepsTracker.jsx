import React, { useState } from 'react';

function StepsTracker() {
  const [walks, setWalks] = useState([]);
  
  const [form, setForm] = useState({
    date: '',
    distance: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.distance) return;

    const distance = parseFloat(form.distance);

    const hasDate = walks.some(item => item.date === form.date);

    let newWalks;

    if (hasDate) {
      newWalks = walks.map(item => {
        if (item.date === form.date) {
          return {
            ...item,
            distance: item.distance + distance
          };
        }
        return item;
      });
    } else {
      newWalks = [...walks, { date: form.date, distance: distance }];
    }

    newWalks.sort((a, b) => new Date(b.date) - new Date(a.date));

    setWalks(newWalks);
    
    setForm({ date: '', distance: '' });
  };

  const handleRemove = (dateToRemove) => {
    setWalks(prev => prev.filter(o => o.date !== dateToRemove));
  };

  const handleEdit = (dateToEdit) => {
    const item = walks.find(o => o.date === dateToEdit);
    setForm({
      date: item.date,
      distance: item.distance
    });
    handleRemove(dateToEdit);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yy = String(date.getFullYear()).slice(-2);
    return `${dd}.${mm}.${yy}`;
  };

  return (
    <div className="tracker-container">
      <form className="tracker-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
          <input 
            type="date" 
            id="date" 
            name="date"
            value={form.date} 
            onChange={handleChange} 
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="distance">Пройдено км</label>
          <input 
            type="number" 
            step="0.1"
            id="distance" 
            name="distance"
            value={form.distance} 
            onChange={handleChange} 
            required
          />
        </div>
        
        <button type="submit" className="ok-btn">OK</button>
      </form>

      <div className="tracker-table">
        <div className="table-header">
          <span>Дата (ДД.ММ.ГГ)</span>
          <span>Пройдено км</span>
          <span>Действия</span>
        </div>
        
        <div className="table-body">
          {walks.length === 0 ? (
            <div className="no-data">Нет записей</div>
          ) : (
            walks.map((walk) => (
              <div className="table-row" key={walk.date}>
                <span>{formatDate(walk.date)}</span>
                <span>{walk.distance.toFixed(1)}</span>
                <span className="actions">
                  <button 
                    className="icon-btn edit-btn" 
                    onClick={() => handleEdit(walk.date)}
                    title="Редактировать"
                  >
                    ✎
                  </button>
                  <button 
                    className="icon-btn remove-btn" 
                    onClick={() => handleRemove(walk.date)}
                    title="Удалить"
                  >
                    ✘
                  </button>
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default StepsTracker;