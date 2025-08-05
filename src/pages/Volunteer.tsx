import React, { useState } from 'react';
import { 
  Heart, 
  Users, 
  BookOpen, 
  Laptop, 
  Paintbrush, 
  Camera,
  CheckCircle,
  AlertCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Star
} from 'lucide-react';

type FormErrors = {
  [key: string]: string;
};

const Volunteer = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    occupation: '',
    skills: '',
    availability: '',
    experience: '',
    motivation: '',
    volunteerType: '',
    preferredLocation: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const volunteerTypes = [
    {
      id: 'teaching',
      title: 'Teaching Volunteer',
      description: 'Help children with their studies and homework',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      requirements: ['Basic education', 'Patience with children', 'Communication skills']
    },
    {
      id: 'tech',
      title: 'Tech Support',
      description: 'Assist with computer literacy and digital skills',
      icon: Laptop,
      color: 'from-green-500 to-emerald-500',
      requirements: ['Computer skills', 'Basic troubleshooting', 'Teaching ability']
    },
    {
      id: 'creative',
      title: 'Creative Arts',
      description: 'Teach art, music, dance, and creative expression',
      icon: Paintbrush,
      color: 'from-purple-500 to-pink-500',
      requirements: ['Artistic skills', 'Creativity', 'Enthusiasm']
    },
    {
      id: 'admin',
      title: 'Administrative',
      description: 'Help with office work, documentation, and coordination',
      icon: Users,
      color: 'from-orange-500 to-red-500',
      requirements: ['Organizational skills', 'Computer literacy', 'Attention to detail']
    },
    {
      id: 'media',
      title: 'Media & Documentation',
      description: 'Photography, videography, and social media management',
      icon: Camera,
      color: 'from-teal-500 to-blue-500',
      requirements: ['Photography/video skills', 'Social media knowledge', 'Creative eye']
    },
    {
      id: 'counseling',
      title: 'Counseling & Support',
      description: 'Provide emotional support and guidance to students',
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      requirements: ['Empathy', 'Good listening skills', 'Patience']
    }
  ];

  const testimonials = [
    {
      name: 'Kanika Rajput',
      // role: 'Teaching Volunteer',
      content: `As an intern at Basti Ki Pathshala Foundation, I've been truly inspired by the dedication of the team and the impact we're making in underserved communities. It's been an eye-opening experience to witness firsthand the transformation that education can bring to the lives of children living in slum areas. I'm grateful for the opportunity to contribute to such meaningful work and to be a part of this incredible journey.`,
      image: 'https://bastikipathshala.org/wp-content/uploads/2024/02/333333.jpg',
    //  duration: '2 years'
    },
    {
      name: 'Shreya Gupta',
      // role: 'Tech Volunteer',
      content: `Joining Basti Ki Pathshala Foundation as an intern has been an enriching experience that has deepened my understanding of the importance of education in breaking the cycle of poverty. The opportunity to work closely with children from slum areas and witness their enthusiasm for learning has been incredibly inspiring. The supportive environment and mentorship provided by the team have helped me develop valuable skills and perspective that will stay with me long after my internship ends. I'm grateful for the chance to contribute to such a meaningful cause.`,
      image: 'https://bastikipathshala.org/wp-content/uploads/2024/02/222222.jpeg',
    // duration: '1.5 years'
    },
    {
      name: 'Pooja Arora',
      role: 'Creative Arts Volunteer',
      content: `My time as an intern at Basti Ki Pathshala Foundation has been nothing short of transformative. From facilitating educational workshops to engaging with local communities, every moment has been filled with learning and growth. The passion and commitment of the team are palpable, and it's truly rewarding to see the positive changes we're making in the lives of marginalized children. I'm proud to be a part of an organization that is making a real difference in the world.`,
      image: 'https://bastikipathshala.org/wp-content/uploads/2024/02/333333.jpg',
      //  duration: '3 years'
    }
  ];

  const validateStep = (step: number) => {
    const errors: any = {};
    
    if (step === 1) {
      if (!formData.firstName.trim()) errors.firstName = 'First name is required';
      if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
      if (!formData.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'Email is invalid';
      }
      if (!formData.phone.trim()) errors.phone = 'Phone number is required';
      if (!formData.age.trim()) errors.age = 'Age is required';
    }
    
    if (step === 2) {
      if (!formData.address.trim()) errors.address = 'Address is required';
      if (!formData.city.trim()) errors.city = 'City is required';
      if (!formData.state.trim()) errors.state = 'State is required';
      if (!formData.pincode.trim()) errors.pincode = 'Pincode is required';
      if (!formData.occupation.trim()) errors.occupation = 'Occupation is required';
    }
    
    if (step === 3) {
      if (!formData.volunteerType) errors.volunteerType = 'Please select a volunteer type';
      if (!formData.skills.trim()) errors.skills = 'Skills are required';
      if (!formData.availability.trim()) errors.availability = 'Availability is required';
      if (!formData.motivation.trim()) errors.motivation = 'Motivation is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      setIsSubmitted(true);
      console.log('Form submitted:', formData);
      
      setTimeout(() => {
        setIsSubmitted(false);
        setCurrentStep(1);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          age: '',
          address: '',
          city: '',
          state: '',
          pincode: '',
          occupation: '',
          skills: '',
          availability: '',
          experience: '',
          motivation: '',
          volunteerType: '',
          preferredLocation: '',
          emergencyContact: '',
          emergencyPhone: ''
        });
      }, 3000);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Enter your first name"
                />
                {formErrors.firstName && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.firstName}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Enter your last name"
                />
                {formErrors.lastName && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.lastName}
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="your.email@example.com"
                />
                {formErrors.email && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.email}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="+91 98765 43210"
                />
                {formErrors.phone && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.phone}
                  </div>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Age *
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                min="16"
                max="100"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                  formErrors.age ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="25"
              />
              {formErrors.age && (
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.age}
                </div>
              )}
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Address & Background</h3>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={3}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                  formErrors.address ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your full address"
              />
              {formErrors.address && (
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.address}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="City"
                />
                {formErrors.city && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.city}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                  State *
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.state ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="State"
                />
                {formErrors.state && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.state}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-2">
                  Pincode *
                </label>
                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.pincode ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="110001"
                />
                {formErrors.pincode && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.pincode}
                  </div>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-2">
                Occupation *
              </label>
              <input
                type="text"
                id="occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                  formErrors.occupation ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="e.g., Software Engineer, Teacher, Student"
              />
              {formErrors.occupation && (
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.occupation}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="emergencyContact" className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Contact Name
                </label>
                <input
                  type="text"
                  id="emergencyContact"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Emergency contact person"
                />
              </div>
              <div>
                <label htmlFor="emergencyPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Contact Phone
                </label>
                <input
                  type="tel"
                  id="emergencyPhone"
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          </div>
        );
      
      case 3:
        return (

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Volunteer Preferences</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Select Volunteer Type *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {volunteerTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                      formData.volunteerType === type.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, volunteerType: type.id }))}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${type.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        {React.createElement(type.icon, { className: "h-5 w-5 text-white" })}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{type.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{type.description}</p>
                        <div className="text-xs text-gray-500">
                          Requirements: {type.requirements.join(', ')}
                        </div>
                      </div>
                    </div>
                    {formData.volunteerType === type.id && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="h-5 w-5 text-orange-500" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {formErrors.volunteerType && (
                <div className="flex items-center mt-2 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.volunteerType}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                  Availability *
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                    formErrors.availability ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select your availability</option>
                  <option value="weekends">Weekends only</option>
                  <option value="weekdays">Weekdays only</option>
                  <option value="evenings">Evenings (6-8 PM)</option>
                  <option value="mornings">Mornings (9-12 PM)</option>
                  <option value="flexible">Flexible schedule</option>
                  <option value="full-time">Full-time commitment</option>
                </select>
                {formErrors.availability && (
                  <div className="flex items-center mt-1 text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {formErrors.availability}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="preferredLocation" className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Location
                </label>
                <input
                  type="text"
                  id="preferredLocation"
                  name="preferredLocation"
                  value={formData.preferredLocation}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="e.g., Near my home, Online, Any location"
                />
              </div>
            </div>
            <div>
              <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                Skills & Expertise *
              </label>
              <input
                type="text"
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                  formErrors.skills ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="e.g., Teaching, Computer Skills, Art, Music, Languages"
              />
              {formErrors.skills && (
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.skills}
                </div>
              )}
            </div>
            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                Previous Volunteer Experience
              </label>
              <textarea
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                placeholder="Tell us about any previous volunteer work or relevant experience..."
              />
            </div>
            <div>
              <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 mb-2">
                Why do you want to volunteer with us? *
              </label>
              <textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={handleInputChange}
                rows={4}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                  formErrors.motivation ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Share your motivation and what you hope to contribute to our mission..."
              />
              {formErrors.motivation && (
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {formErrors.motivation}
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Become a Volunteer
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed">
              Join our mission to transform lives through education. Your time, skills, and passion 
              can make a real difference in the lives of children and communities.
            </p>
          </div>
        </div>
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full animate-bounce delay-500"></div>
      </section>

      {/* Volunteer Types */}
      {/* <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ways to Volunteer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from various volunteer opportunities that match your skills and interests
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {volunteerTypes.map((type, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <type.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Requirements:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {type.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Volunteer Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Volunteer Application Form
            </h2>
            <p className="text-xl text-gray-600">
              Fill out this form to join our volunteer community
            </p>
          </div>

          {isSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
              <p className="text-green-700 text-lg mb-4">
                Your volunteer application has been submitted successfully.
              </p>
              <p className="text-green-600">
                We'll contact you within 48 hours to discuss next steps and schedule an orientation session.
              </p>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-lg">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-600">Step {currentStep} of 3</span>
                  <span className="text-sm font-medium text-gray-600">{Math.round((currentStep / 3) * 100)}% Complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(currentStep / 3) * 100}%` }}
                  ></div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {renderStepContent()}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300"
                    >
                      Previous
                    </button>
                  )}
                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="ml-auto bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="ml-auto bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Submit Application
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Volunteer Testimonials */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Volunteer Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from our amazing volunteers about their experiences and the impact they've made
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div> */}
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      {/* <p className="text-sm text-gray-600">{testimonial.role}</p> */}
                    </div>
                  </div>
                  {/* <div className="text-right">
                    <div className="text-sm text-orange-600 font-semibold">{testimonial.duration}</div>
                    <div className="text-xs text-gray-500">volunteering</div>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Have Questions?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get in touch with our volunteer coordinator for more information
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+91 98XXXXXXX</p>
              <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9 AM - 6 PM</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">bastikipathshala.org</p>
              <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">123 XYZ Street</p>
              <p className="text-gray-600">XYZ, 110XXX</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;