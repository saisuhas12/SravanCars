import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save, Trash2, Upload, X } from "lucide-react";
import toast from "react-hot-toast";
import { useCarStore } from "../store/useCarStore";
import type { Car, CarType, FuelType, TransmissionType, CarStatus } from "../types/car";
import { HYDERABAD_LOCALITIES, ALL_BRANDS } from "../data/mockCars";

export const AdminFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { getCarById, addCar, updateCar } = useCarStore();

  const [type, setType] = useState<CarType>("buy");
  const [brand, setBrand] = useState("Hyundai");
  const [model, setModel] = useState("");
  const [variant, setVariant] = useState("");
  const [year, setYear] = useState<number>(2022);
  const [price, setPrice] = useState<number>(1000000);
  const [priceHourly, setPriceHourly] = useState<number>(100);
  const [fuelType, setFuelType] = useState<FuelType>("Petrol");
  const [transmission, setTransmission] = useState<TransmissionType>("Manual");
  const [seats, setSeats] = useState<number>(5);
  const [kmDriven, setKmDriven] = useState<number>(30000);
  const [owners, setOwners] = useState<number>(1);
  const [city] = useState("Hyderabad");
  const [location, setLocation] = useState("Gachibowli");
  const [status, setStatus] = useState<CarStatus>("available");
  const [featured, setFeatured] = useState(false);
  const [verified, setVerified] = useState(true);
  const [description, setDescription] = useState("");
  
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
  ]);
  const [imageUrlInput, setImageUrlInput] = useState("");

  const [features, setFeatures] = useState<string[]>(["Sunroof", "ABS", "Airbags"]);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (isEditMode && id) {
      const existing = getCarById(id);
      if (existing) {
        setType(existing.type);
        setBrand(existing.brand);
        setModel(existing.model);
        setVariant(existing.variant || "");
        setYear(existing.year);
        setPrice(existing.price);
        if (existing.priceHourly) setPriceHourly(existing.priceHourly);
        setFuelType(existing.fuelType);
        setTransmission(existing.transmission);
        setSeats(existing.seats);
        if (existing.kmDriven) setKmDriven(existing.kmDriven);
        if (existing.owners) setOwners(existing.owners);
        setLocation(existing.location);
        setStatus(existing.status);
        setFeatured(Boolean(existing.featured));
        setVerified(Boolean(existing.verified));
        setDescription(existing.description);
        setImages(existing.images);
        setFeatures(existing.features);
      }
    }
  }, [id, isEditMode, getCarById]);

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setImages((prev) => [...prev, reader.result as string]);
        toast.success("Image uploaded & converted to Base64 preview!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    if (!features.includes(tagInput.trim())) {
      setFeatures((prev) => [...prev, tagInput.trim()]);
    }
    setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    setFeatures((prev) => prev.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !model || images.length === 0) {
      toast.error("Please provide Brand, Model, and at least 1 Image URL.");
      return;
    }

    const payload: Omit<Car, "id" | "createdAt"> = {
      type,
      brand,
      model,
      variant,
      year,
      images,
      price,
      priceHourly: type === "rent" ? priceHourly : undefined,
      fuelType,
      transmission,
      seats,
      kmDriven: type === "buy" ? kmDriven : undefined,
      owners: type === "buy" ? owners : undefined,
      city,
      location,
      status,
      featured,
      verified,
      description: description || `${brand} ${model} in great condition available in Hyderabad.`,
      features
    };

    if (isEditMode && id) {
      updateCar(id, payload);
      toast.success("Car updated successfully!");
    } else {
      addCar(payload);
      toast.success("New car added to inventory!");
    }

    navigate("/admin/inventory");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Link to="/admin/inventory" className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 font-heading">
                {isEditMode ? "Edit Vehicle Details" : "Add New Vehicle"}
              </h1>
              <p className="text-xs text-slate-600 font-medium">
                {isEditMode ? `Editing ID: ${id}` : "Fill out the fields to add a vehicle to the public store."}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-2">
              1. Category & Listing Status
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Service Type *</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType("buy")}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      type === "buy"
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    Buy (For Sale)
                  </button>

                  <button
                    type="button"
                    onClick={() => setType("rent")}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      type === "rent"
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    Rent (Self-Drive)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Car Status *</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CarStatus)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-indigo-600 focus:outline-none cursor-pointer"
                >
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                  <option value="booked">Booked</option>
                  <option value="out_of_stock">Out of Stock</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-2">
              2. Vehicle Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Brand *</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-indigo-600 focus:outline-none cursor-pointer"
                >
                  {ALL_BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Model Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Creta, Swift, City"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Variant (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 1.5 SX (O) AT"
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Make Year *</label>
                <input
                  type="number"
                  required
                  min={2010}
                  max={2025}
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Fuel Type *</label>
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value as FuelType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:border-indigo-600 focus:outline-none cursor-pointer"
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="CNG">CNG</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Transmission *</label>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value as TransmissionType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:border-indigo-600 focus:outline-none cursor-pointer"
                >
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Seats *</label>
                <input
                  type="number"
                  min={2}
                  max={10}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {type === "buy" ? "Total Price (in ₹) *" : "Price per Day (in ₹) *"}
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-indigo-700 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              {type === "rent" && (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Hourly Price (in ₹)</label>
                  <input
                    type="number"
                    value={priceHourly}
                    onChange={(e) => setPriceHourly(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              )}

              {type === "buy" && (
                <>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">KM Driven</label>
                    <input
                      type="number"
                      value={kmDriven}
                      onChange={(e) => setKmDriven(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Owners Count</label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={owners}
                      onChange={(e) => setOwners(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Hyderabad Locality *</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:border-indigo-600 focus:outline-none cursor-pointer"
                >
                  {HYDERABAD_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-2">
              3. Vehicle Photo Gallery (Multi-Image)
            </h3>

            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200"
                >
                  Add URL
                </button>
              </div>

              <div className="flex items-center gap-3">
                <label className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 hover:border-indigo-600 cursor-pointer flex items-center gap-2 shadow-sm">
                  <Upload className="w-4 h-4 text-indigo-600" />
                  <span>Upload Image File (Base64)</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                <span className="text-[11px] text-slate-500 font-medium">
                  Note: Converts image to base64 for localStorage storage.
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {images.map((imgUrl, i) => (
                  <div key={i} className="relative w-full h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 group">
                    <img src={imgUrl} alt={`Car ${i}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(i)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-heading border-b border-slate-100 pb-2">
              4. Features & Description
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Feature Tags</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Sunroof, ABS, Airbags"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200"
                >
                  Add Tag
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {features.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    {tag}
                    <button type="button" onClick={() => handleRemoveTag(tag)} className="hover:text-rose-600">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verified}
                  onChange={(e) => setVerified(e.target.checked)}
                  className="accent-indigo-600 w-4 h-4 rounded cursor-pointer"
                />
                <span>Sravan Verified / Assured</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="accent-indigo-600 w-4 h-4 rounded cursor-pointer"
                />
                <span>Mark as Featured</span>
              </label>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Description</label>
              <textarea
                rows={3}
                placeholder="Write seller details or rental features..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-slate-100 flex justify-end gap-4">
            <Link
              to="/admin/inventory"
              className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
            >
              Cancel
            </Link>
            
            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? "Save Changes" : "Create Vehicle"}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
