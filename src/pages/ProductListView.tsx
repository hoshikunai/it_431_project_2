import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Product } from '../types';
import ProductForm from '../components/ProductForm';

interface Props {
  user: User | null;
}

export default function ProductListView({ user }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.from('rivals_table').select('*');
    if (error) setError(error.message);
    else setProducts(data ?? []);

    setLoading(false);
  }

  async function handleAdd(data: Partial<Product>) {
    if (!user) return;
    const { error } = await supabase.from('rivals_table').insert([{ ...data, user_id: user.id }]);
    if (error) { alert(error.message); return; }
    setShowForm(false);
    fetchProducts();

    console.log('Add:', data);
  }

  async function handleEdit(data: Partial<Product>) {
    if (!editing) return;
      const { error } = await supabase.from('rivals_table').update(data).eq('Name', editing.Name);
    if (error) { alert(error.message); return; }
    setEditing(null);
    fetchProducts();

    console.log('Edit:', editing.id, data);
  }

  async function handleDelete(Name: string) {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    const { error } = await supabase.from('rivals_table').delete().eq('Name', Name);
    if (error) { alert(error.message); return; }
    fetchProducts();

    console.log('Delete:', Name);
  }

  if (loading) return <p>Loading characters...</p>;
  if (error) return <p className="error">Failed to load: {error}</p>;

  if (showForm || editing) {
    return (
      <ProductForm
        product={editing}
        onSave={editing ? handleEdit : handleAdd}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ flex: 1 }}>Characters</h1>
        {user && (
          <button className="primary" onClick={() => setShowForm(true)}>
            + Add New
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>
          No products yet. {user ? 'Click “Add New” to create one.' : 'Sign in to add the first one.'}
        </p>
      ) : (
        products.map((p) => (
          <div key={p.id} className="card">
              <p>Name: {p.Name}</p>
              <p>Role: {p.Role}</p>
              <p>Image: {p.imgsrc}</p>
              <p>Pros: {p.Pros}</p>
              <p>Cons: {p.Cons}</p>
            {user && (
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button onClick={() => setEditing(p)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(p.Name)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
