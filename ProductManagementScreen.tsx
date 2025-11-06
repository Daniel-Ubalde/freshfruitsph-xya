import { useState, useEffect } from 'react';
import { ChevronLeft, Plus, Edit, Trash2 } from 'lucide-react';
import { Product } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ProductManagementScreenProps {
  onBack: () => void;
}

export function ProductManagementScreen({ onBack }: ProductManagementScreenProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    pricePerKg: '',
    pricePerPiece: '',
    category: '',
    description: '',
    image: '',
    stock: '',
    stockKg: '',
    stockPieces: '',
    unit: 'kg' as 'kg' | 'pieces'
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const stored = localStorage.getItem('freshly_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      // Initialize with default products
      const defaultProducts = getDefaultProducts();
      localStorage.setItem('freshly_products', JSON.stringify(defaultProducts));
      setProducts(defaultProducts);
    }
  };

  const getDefaultProducts = (): Product[] => [
    { id: '1', name: 'Fresh Strawberries', price: 4.99, pricePerKg: 250, pricePerPiece: 15, image: 'https://images.unsplash.com/photo-1543528176-61b239494933?w=400&q=80', description: 'Sweet and juicy strawberries', category: 'Berries', unit: 'kg', stockKg: 50, stockPieces: 200 },
    { id: '2', name: 'Organic Bananas', price: 2.99, pricePerKg: 80, pricePerPiece: 8, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80', description: 'Fresh organic bananas', category: 'Tropical', unit: 'pieces', stockKg: 25, stockPieces: 100 },
    { id: '3', name: 'Red Apples', price: 3.99, pricePerKg: 120, pricePerPiece: 12, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80', description: 'Crisp red apples', category: 'Apples', unit: 'pieces', stockKg: 30, stockPieces: 75 },
    { id: '4', name: 'Blueberries', price: 5.99, pricePerKg: 350, pricePerPiece: 20, image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80', description: 'Fresh blueberries', category: 'Berries', unit: 'kg', stockKg: 30, stockPieces: 150 },
    { id: '5', name: 'Oranges', price: 3.49, pricePerKg: 100, pricePerPiece: 10, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80', description: 'Juicy oranges', category: 'Citrus', unit: 'pieces', stockKg: 20, stockPieces: 60 },
    { id: '6', name: 'Grapes', price: 4.49, pricePerKg: 200, pricePerPiece: 18, image: 'https://images.unsplash.com/photo-1599819177338-d0ec814a68b5?w=400&q=80', description: 'Sweet grapes', category: 'Berries', unit: 'kg', stockKg: 40, stockPieces: 180 }
  ];

  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem('freshly_products', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
    window.dispatchEvent(new Event('freshly-products-update'));
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      pricePerKg: product.pricePerKg?.toString() || '',
      pricePerPiece: product.pricePerPiece?.toString() || '',
      category: product.category,
      description: product.description,
      image: product.image,
      stock: product.stock?.toString() || '',
      stockKg: product.stockKg?.toString() || '',
      stockPieces: product.stockPieces?.toString() || '',
      unit: product.unit
    });
    setShowDialog(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      price: '',
      pricePerKg: '',
      pricePerPiece: '',
      category: '',
      description: '',
      image: '',
      stock: '',
      stockKg: '',
      stockPieces: '',
      unit: 'kg'
    });
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    if (!formData.pricePerKg && !formData.pricePerPiece) {
      alert('Please enter at least one price (per kg or per piece)');
      return;
    }

    const productData: Product = {
      id: editingProduct?.id || Date.now().toString(),
      name: formData.name,
      price: parseFloat(formData.price || formData.pricePerKg || formData.pricePerPiece), // Backward compatibility
      pricePerKg: formData.pricePerKg ? parseFloat(formData.pricePerKg) : undefined,
      pricePerPiece: formData.pricePerPiece ? parseFloat(formData.pricePerPiece) : undefined,
      category: formData.category,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80',
      unit: formData.unit,
      stock: formData.stock ? parseInt(formData.stock) : undefined,
      stockKg: formData.stockKg ? parseInt(formData.stockKg) : undefined,
      stockPieces: formData.stockPieces ? parseInt(formData.stockPieces) : undefined,
      ratings: editingProduct?.ratings,
      averageRating: editingProduct?.averageRating
    };

    let updatedProducts: Product[];
    if (editingProduct) {
      updatedProducts = products.map(p => p.id === editingProduct.id ? productData : p);
    } else {
      updatedProducts = [...products, productData];
    }

    saveProducts(updatedProducts);
    setShowDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updatedProducts = products.filter(p => p.id !== id);
      saveProducts(updatedProducts);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl flex items-center justify-between shadow-lg">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">Manage Products</h2>
        <button onClick={handleAdd} className="text-white">
          <Plus size={24} />
        </button>
      </div>

      {/* Products List */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm"
            >
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
              />
              
              <div className="flex-1 min-w-0">
                <h4 className="text-gray-800">{product.name}</h4>
                <p className="text-gray-500 text-sm">{product.category}</p>
                <div className="mt-1 space-y-1">
                  {product.pricePerKg && (
                    <p className="text-red-600 text-sm">₱{product.pricePerKg.toFixed(2)}/kg</p>
                  )}
                  {product.pricePerPiece && (
                    <p className="text-red-600 text-sm">₱{product.pricePerPiece.toFixed(2)}/piece</p>
                  )}
                </div>
                {(product.stockKg !== undefined || product.stockPieces !== undefined) && (
                  <div className="text-gray-400 text-xs mt-1">
                    {product.stockKg !== undefined && <span>Stock: {product.stockKg} kg</span>}
                    {product.stockKg !== undefined && product.stockPieces !== undefined && <span> | </span>}
                    {product.stockPieces !== undefined && <span>{product.stockPieces} pieces</span>}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 flex-shrink-0">
                <button
                  onClick={() => handleEdit(product)}
                  className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit/Add Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-gray-600 text-sm mb-2 block">Product Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-gray-600 text-sm mb-2 block">Price per Kg (₱)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.pricePerKg}
                  onChange={(e) => setFormData({ ...formData, pricePerKg: e.target.value })}
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm mb-2 block">Price per Piece (₱)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.pricePerPiece}
                  onChange={(e) => setFormData({ ...formData, pricePerPiece: e.target.value })}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-600 text-sm mb-2 block">Default Display Unit *</label>
              <Select
                value={formData.unit}
                onValueChange={(value: 'kg' | 'pieces') => setFormData({ ...formData, unit: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kilograms (kg)</SelectItem>
                  <SelectItem value="pieces">Pieces</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-gray-600 text-sm mb-2 block">Stock (Kg)</label>
                <Input
                  type="number"
                  value={formData.stockKg}
                  onChange={(e) => setFormData({ ...formData, stockKg: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm mb-2 block">Stock (Pieces)</label>
                <Input
                  type="number"
                  value={formData.stockPieces}
                  onChange={(e) => setFormData({ ...formData, stockPieces: e.target.value })}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-600 text-sm mb-2 block">Category *</label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g., Berries, Tropical, Citrus"
              />
            </div>

            <div>
              <label className="text-gray-600 text-sm mb-2 block">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter product description"
                rows={3}
              />
            </div>

            <div>
              <label className="text-gray-600 text-sm mb-2 block">Image URL</label>
              <Input
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleSave}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                Save
              </Button>
              <Button
                onClick={() => setShowDialog(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
