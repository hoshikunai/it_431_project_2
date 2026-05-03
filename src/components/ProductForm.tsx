import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product | null;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSave, onCancel }: Props) {
  const [Name, setName] = useState(product?.Name ?? '');
  const [Role, setRole] = useState(product?.Role ?? '');
  const [imgsrc, setImgsrc] = useState(product?.imgsrc ?? '');
  const [Pros, setPros] = useState(product?.Pros ?? '');
  const [Cons, setCons] = useState(product?.Cons ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!Name.trim()) {
      setError('Name is required');
      return;
    }
    if (!Role.trim()) {
      setError('Name is required');
      return;
    }
    if (!imgsrc.trim()) {
      setError('Image URL is required');
      return;
    }

    onSave({Name, Role, imgsrc, Pros, Cons});
  }

  return (
    <div>
      <h2>{product ? 'Edit Item' : 'Add New Item'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>
        <label>
          Name
          <input
            type="text"
            value={Name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Role
          <input
            type="text"
            value={Role}
            onChange={(e) => setRole(e.target.value)}
          />
        </label>

        <label>
          Image URL
          <input
            type="text"
            value={imgsrc}
            onChange={(e) => setImgsrc(e.target.value)}
          />
        </label>

        <label>
          Pros
          <input
            type="text"
            value={Pros}
            onChange={(e) => setPros(e.target.value)}
          />
        </label>

        <label>
          Cons
          <input
            type="text"
            value={Cons}
            onChange={(e) => setCons(e.target.value)}
          />
        </label>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="primary" type="submit">
            {product ? 'Save Changes' : 'Add Item'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
