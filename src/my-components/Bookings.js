import { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabaseClient';

// turn a column name like "first_name" into "First name"
const prettyLabel = (key) => {
  const text = key.replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

function Bookings() {
const [bookings, setBookings] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

const [search, setSearch] = useState('');
const [filterField, setFilterField] = useState('');
const [filterValue, setFilterValue] = useState('');
const [sortField, setSortField] = useState('first_name');
const [sortDir, setSortDir] = useState('asc');

const fetchBookings = async () => {
try {
setLoading(true);
const { data, error } = await supabase.from('bookings').select('*');
if (error) throw error;
setBookings(data);
    } catch (error) {
setError(error.message);
    } finally {
setLoading(false);
    }
  };

useEffect(() => {
fetchBookings();
  }, []);

const columns = useMemo(() => {
const keys = new Set();
bookings.forEach((b) => Object.keys(b).forEach((k) => keys.add(k)));
return Array.from(keys).filter((k) => k !== 'id' && k !== 'created_at');
  }, [bookings]);

const filterValues = useMemo(() => {
if (!filterField) return [];
const unique = new Set(
bookings
        .map((b) => b[filterField])
        .filter((v) => v !== null && v !== undefined && v !== '')
        .map((v) => String(v))
    );
return Array.from(unique).sort((a, b) =>
a.localeCompare(b, undefined, { numeric: true })
    );
  }, [bookings, filterField]);

  // apply search, then filter, then sort
  const visibleBookings = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return bookings
      .filter((b) => {
        // search: match against every column
        if (keyword === '') return true;
        return Object.values(b).join(' ').toLowerCase().includes(keyword);
      })
      .filter((b) => {
        if (!filterField || filterValue === '') return true;
        return String(b[filterField] ?? '') === filterValue;
      })
      .sort((a, b) => {
        const x = a[sortField];
        const y = b[sortField];
        let result;
        if (typeof x === 'number' && typeof y === 'number') {
          result = x - y;
        } else {
          result = String(x ?? '').localeCompare(String(y ?? ''), undefined, {
            numeric: true,
            sensitivity: 'base'
          });
        }
        return sortDir === 'asc' ? result : -result;
      });
  }, [bookings, search, filterField, filterValue, sortField, sortDir]);

return (
<div className="container-fluid p-4" style={{ backgroundColor: '#fef0cf', minHeight: '60vh' }}>
      <h3>BOOKINGS</h3>

      {/* search, filter, sort controls */}
      <div className="row g-3 mb-3 align-items-center">
        <div className="col-12 col-lg-3">
          <label className="me-2"><strong>Search</strong></label>
          <input
            type="text"
            placeholder="keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-12 col-lg-5">
          <label className="me-2"><strong>Filter by</strong></label>
          <select
            className="me-2"
            value={filterField}
            onChange={(e) => {
              setFilterField(e.target.value);
              setFilterValue('');
            }}
          >
            <option value="">None</option>
            {columns.map((col) => (
              <option key={col} value={col}>{prettyLabel(col)}</option>
            ))}
          </select>
          {filterField && (
            <select value={filterValue} onChange={(e) => setFilterValue(e.target.value)}>
              <option value="">All</option>
              {filterValues.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          )}
        </div>

        <div className="col-12 col-lg-4">
          <label className="me-2"><strong>Sort by</strong></label>
          <select className="me-2" value={sortField} onChange={(e) => setSortField(e.target.value)}>
            {columns.map((col) => (
              <option key={col} value={col}>{prettyLabel(col)}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
          >
            {sortDir === 'asc' ? '▲ A-Z' : '▼ Z-A'}
          </button>
        </div>
      </div>

{loading ? (
<p>Loading bookings...</p>
      ) : error ? (
<p style={{ color: 'red' }}>Error: {error}</p>
      ) : visibleBookings.length === 0 ? (
        <p>No bookings match your search.</p>
      ) : (
        visibleBookings.map((booking) => (
<div key={booking.id}
style={{ border: '1px solid gray', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
            <p>{booking.title + ': ' + booking.first_name + ' ' + booking.last_name}</p>
            <p>{'Bond: ' + booking.bond}</p>
            <p>{'Service fee: ' + booking.service}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Bookings;