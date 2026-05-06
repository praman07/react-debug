import { useState, useEffect } from 'react';
import { Modal } from './ui/Dialog';
import { productService } from '../lib/api';
import { Package, Tag, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import * as Separator from '@radix-ui/react-separator';

export function ProductDetails({ open, onOpenChange, productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (open && productId) {
      setLoading(true);
      productService.getById(productId)
        .then(res => setProduct(res.data.data))
        .catch(() => addToast('Failed to load product details', 'error'))
        .finally(() => setLoading(false));
    } else {
      setProduct(null);
    }
  }, [open, productId, addToast]);

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Product Details" width="560px">
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-2 border-t-transparent border-[var(--accent)] animate-spin" />
        </div>
      ) : product ? (
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-5">
            <div className="w-32 h-32 rounded-xl overflow-hidden bg-[var(--bg-base)] flex items-center justify-center flex-shrink-0 border border-[var(--border)]">
              {product.image ? (
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <Package size={40} className="text-[var(--text-muted)]" />
              )}
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <h2 className="text-xl font-bold text-[var(--text-primary)] leading-tight">{product.name}</h2>
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <Tag size={14} />
                <span>{product.category || 'Uncategorized'}</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-[var(--accent-hover)]">
                ${Number(product.price).toFixed(2)}
              </div>
              <div className="mt-1">
                <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium ${product.stock > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>
          </div>

          <Separator.Root className="h-px bg-[var(--border)]" />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex flex-col gap-1 p-3 rounded-lg bg-[var(--bg-base)] border border-[var(--border)]">
              <span className="text-[var(--text-muted)] text-xs flex items-center gap-1.5"><Clock size={12} /> Added On</span>
              <span className="text-[var(--text-primary)]">{new Date(product.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-lg bg-[var(--bg-base)] border border-[var(--border)]">
              <span className="text-[var(--text-muted)] text-xs flex items-center gap-1.5"><Clock size={12} /> Last Updated</span>
              <span className="text-[var(--text-primary)]">{new Date(product.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-8 text-center text-[var(--text-muted)]">Product not found.</div>
      )}
    </Modal>
  );
}
