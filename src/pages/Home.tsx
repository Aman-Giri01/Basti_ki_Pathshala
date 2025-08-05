import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Award, 
  Heart, 
  ArrowRight, 
  Play,
  Star,
  MapPin,
  Calendar,
  Target,
  Lightbulb,
  Globe
} from 'lucide-react';

const Home = () => {
  const stats = [
    { icon: Users, number: '19854', label: 'Interns', color: 'text-blue-600' },
    { icon: BookOpen, number: '31245', label: 'Life Changed', color: 'text-green-600' },
    { icon: Award, number: '28976', label: 'Meals Served', color: 'text-purple-600' },
    { icon: Heart, number: '10989', label: 'Supporters', color: 'text-red-600' }
  ];

  const programs = [
    {
      title: 'Primary Education',
      description: 'Foundational learning programs for children aged 5-10 years',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeRbKuY9IBptwBqD5_9XvDwvqgQ_C4aSjT7w&s',
      // students: '2,500+',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Digital Literacy',
      description: 'Computer and technology skills for the digital age',
      image: 'https://dharmveerjakhar.com/wp-content/uploads/2024/10/aapnipathshala-25.jpg',
      // students: '1,200+',
      color: 'from-green-500 to-emerald-500'
    },
    // {
    //   title: 'Skill Development',
    //   description: 'Vocational training and life skills for youth and adults',
    //   image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500',
    //   students: '800+',
    //   color: 'from-orange-500 to-red-500'
    // },
    {
      title: 'Women Empowerment',
      description: 'Educational programs focused on empowering women and girls',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHdY48pfrQ0EvYYhPckDyuamCErscvTzhcmA&s',
      // students: '1,500+',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const testimonials = [
    {
      name: 'Kanika Rajput',
      content: `As an intern at Basti Ki Pathshala Foundation, I've been truly inspired by the dedication of the team and the impact we're making in underserved communities. It's been an eye-opening experience to witness firsthand the transformation that education can bring to the lives of children living in slum areas. I'm grateful for the opportunity to contribute to such meaningful work and to be a part of this incredible journey.`,
      mage: 'https://bastikipathshala.org/wp-content/uploads/2024/02/333333.jpg',
    },
    {
      name: 'Shreya Gupta',
      content: `Joining Basti Ki Pathshala Foundation as an intern has been an enriching experience that has deepened my understanding of the importance of education in breaking the cycle of poverty. The opportunity to work closely with children from slum areas and witness their enthusiasm for learning has been incredibly inspiring. The supportive environment and mentorship provided by the team have helped me develop valuable skills and perspective that will stay with me long after my internship ends. I'm grateful for the chance to contribute to such a meaningful cause.`,
      image: 'https://bastikipathshala.org/wp-content/uploads/2024/02/222222.jpeg',
    },
    {
      name: 'Pooja Arora',
      content: `My time as an intern at Basti Ki Pathshala Foundation has been nothing short of transformative. From facilitating educational workshops to engaging with local communities, every moment has been filled with learning and growth. The passion and commitment of the team are palpable, and it's truly rewarding to see the positive changes we're making in the lives of marginalized children. I'm proud to be a part of an organization that is making a real difference in the world.`,
      image: 'https://bastikipathshala.org/wp-content/uploads/2024/02/333333.jpg',
      // rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/90 via-red-600/80 to-pink-600/90 z-10"></div>
          <img 
            src='https://bastikipathshala.org/wp-content/uploads/2024/02/image-scaled.jpg'
            alt="Children learning"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Empowering Lives Through
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Quality Education
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto leading-relaxed">
              Join us in our mission to break the barriers of education in underserved communities. With your support, we can provide quality education to children living in slum areas, empowering them with the knowledge and skills they need to build a brighter future. Together, let’s make a difference. Take action today and be a part of the change!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/volunteer"
                className="group bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center space-x-2"
              >
                <span>Join Our Mission</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transition-all duration-300 flex items-center space-x-2">
                <Play className="h-5 w-5" />
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/20 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-blue-400/20 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-1/2 left-20 w-12 h-12 bg-green-400/20 rounded-full animate-bounce delay-700"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how we're making a difference in communities across India
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${
                  index === 0 ? 'from-blue-100 to-blue-200' :
                  index === 1 ? 'from-green-100 to-green-200' :
                  index === 2 ? 'from-purple-100 to-purple-200' :
                  'from-red-100 to-red-200'
                } mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Educational Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive educational initiatives designed to address different learning needs and age groups
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="aspect-w-16 aspect-h-12 relative">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}></div>
                </div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                    <p className="text-sm mb-3 opacity-90">{program.description}</p>
                    {/* <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold bg-white/30 px-3 py-1 rounded-full">
                        {program.students} students
                      </span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission & Vision
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                At Bastiki Pathshala, we believe that education is the most powerful tool for breaking the cycle of poverty. 
                Our mission is to provide free, quality education to underprivileged children and empower communities 
                through knowledge and skills development.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Education for All</h3>
                    <p className="text-gray-600">Ensuring every child has access to quality education regardless of their economic background.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation in Learning</h3>
                    <p className="text-gray-600">Using modern teaching methods and technology to make learning engaging and effective.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Development</h3>
                    <p className="text-gray-600">Building stronger communities through education and skill development programs.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://media.licdn.com/dms/image/v2/D5622AQHQqazIT8SPlA/feedshare-shrink_800/feedshare-shrink_800/0/1713013327858?e=2147483647&v=beta&t=dQE0qtm44Lh-CroMhVTkBAJ0WD4ZRemBaH831zlOYdE" 
                  alt="Students learning"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-orange-200 to-red-200 rounded-2xl -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Intern Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from  Our Valued Team 
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div> */}
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join our community of volunteers and help us create a brighter future for children in need. 
            Every contribution matters, no matter how small.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/volunteer"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Become a Volunteer
            </Link>
            <Link
              to="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-white/10 rounded-full animate-pulse delay-500"></div>
      </section>
    </div>
  );
};

export default Home;