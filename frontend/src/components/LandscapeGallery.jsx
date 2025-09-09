import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';
import { Heart, Upload, Search, Filter, Eye, MapPin, Calendar, User } from 'lucide-react';
import { mockLandscapes } from '../utils/mock';

const LandscapeGallery = () => {
  const [landscapes, setLandscapes] = useState([]);
  const [filteredLandscapes, setFilteredLandscapes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState(new Set());
  const [selectedLandscape, setSelectedLandscape] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    image: null
  });
  const { toast } = useToast();

  const categories = ['all', 'montanhas', 'florestas', 'lagos', 'desertos', 'praias', 'vales'];

  useEffect(() => {
    // Simulate loading mock data
    setTimeout(() => {
      setLandscapes(mockLandscapes);
      setFilteredLandscapes(mockLandscapes);
    }, 500);
  }, []);

  useEffect(() => {
    let filtered = landscapes;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(landscape => landscape.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(landscape => 
        landscape.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        landscape.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        landscape.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredLandscapes(filtered);
  }, [landscapes, selectedCategory, searchTerm]);

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
      toast({ title: "Removido dos favoritos", duration: 2000 });
    } else {
      newFavorites.add(id);
      toast({ title: "Adicionado aos favoritos", duration: 2000 });
    }
    setFavorites(newFavorites);
  };

  const handleUpload = (e) => {
    e.preventDefault();
    
    if (!uploadForm.title || !uploadForm.category || !uploadForm.image) {
      toast({ 
        title: "Erro", 
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive" 
      });
      return;
    }

    const newLandscape = {
      id: Date.now(),
      title: uploadForm.title,
      description: uploadForm.description,
      location: uploadForm.location,
      category: uploadForm.category,
      imageUrl: URL.createObjectURL(uploadForm.image),
      author: 'Você',
      uploadDate: new Date().toISOString().split('T')[0],
      likes: 0,
      isUserUploaded: true
    };

    setLandscapes([newLandscape, ...landscapes]);
    setUploadForm({ title: '', description: '', location: '', category: '', image: null });
    setIsUploadOpen(false);
    
    toast({ 
      title: "Paisagem adicionada!", 
      description: "Sua paisagem foi adicionada à galeria" 
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, image: file }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Paisagens Interativas
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra e compartilhe as paisagens mais deslumbrantes do mundo
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Pesquisar paisagens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-0 bg-white/80 focus:bg-white transition-all duration-300"
            />
          </div>
          
          <div className="flex gap-2 items-center">
            <Filter className="text-gray-500 w-5 h-5" />
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48 border-0 bg-white/80">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'Todas' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                <Upload className="w-4 h-4 mr-2" />
                Adicionar Paisagem
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Adicionar Nova Paisagem</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <Label htmlFor="title">Título *</Label>
                  <Input
                    id="title"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Nome da paisagem"
                  />
                </div>
                
                <div>
                  <Label htmlFor="location">Localização</Label>
                  <Input
                    id="location"
                    value={uploadForm.location}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Ex: Serra da Mantiqueira, MG"
                  />
                </div>

                <div>
                  <Label htmlFor="category">Categoria *</Label>
                  <Select value={uploadForm.category} onValueChange={(value) => setUploadForm(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.slice(1).map(category => (
                        <SelectItem key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Descreva a paisagem..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="image">Imagem *</Label>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="cursor-pointer"
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-500">
                  <Upload className="w-4 h-4 mr-2" />
                  Adicionar Paisagem
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredLandscapes.map((landscape) => (
            <Card 
              key={landscape.id} 
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden">
                <img
                  src={landscape.imageUrl}
                  alt={landscape.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                
                {/* Overlay Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white"
                    onClick={() => toggleFavorite(landscape.id)}
                  >
                    <Heart 
                      className={`w-4 h-4 ${favorites.has(landscape.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'} transition-colors duration-200`} 
                    />
                  </Button>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white"
                        onClick={() => setSelectedLandscape(landscape)}
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      {selectedLandscape && (
                        <div>
                          <img
                            src={selectedLandscape.imageUrl}
                            alt={selectedLandscape.title}
                            className="w-full h-96 object-cover rounded-lg mb-4"
                          />
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h2 className="text-2xl font-bold text-gray-800">{selectedLandscape.title}</h2>
                              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                                {selectedLandscape.category}
                              </Badge>
                            </div>
                            
                            {selectedLandscape.location && (
                              <div className="flex items-center text-gray-600">
                                <MapPin className="w-4 h-4 mr-2" />
                                {selectedLandscape.location}
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <div className="flex items-center">
                                <User className="w-4 h-4 mr-1" />
                                {selectedLandscape.author}
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {selectedLandscape.uploadDate}
                              </div>
                            </div>
                            
                            {selectedLandscape.description && (
                              <p className="text-gray-700 leading-relaxed">{selectedLandscape.description}</p>
                            )}
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>

                {landscape.isUserUploaded && (
                  <Badge className="absolute top-4 left-4 bg-emerald-500 text-white">
                    Sua foto
                  </Badge>
                )}
              </div>

              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800 truncate">{landscape.title}</h3>
                    <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                      {landscape.category}
                    </Badge>
                  </div>
                  
                  {landscape.location && (
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-3 h-3 mr-1" />
                      {landscape.location}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{landscape.author}</span>
                    <span>{landscape.uploadDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredLandscapes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Nenhuma paisagem encontrada</h3>
            <p className="text-gray-500">Tente ajustar seus filtros ou adicionar uma nova paisagem</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandscapeGallery;