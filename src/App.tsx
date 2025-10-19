import './App.css'
import { Plane, MapPin, Clock, Phone, Info, Wifi, Coffee, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Plane className="text-blue-600" size={32} />
              <span className="text-2xl font-bold text-gray-900">SFO</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#flights" className="text-gray-700 hover:text-blue-600 transition">Flights</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition">Services</a>
              <a href="#parking" className="text-gray-700 hover:text-blue-600 transition">Parking</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</a>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">Book Now</Button>
          </div>
        </div>
      </nav>

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/airplane.jpg" 
            alt="Airplane at SFO Airport" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/1920x1080/png';
            }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome to SFO</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            San Francisco International Airport - Your Gateway to the Bay Area
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
              Check Flight Status
            </Button>
            <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
              Airport Map
            </Button>
          </div>
        </div>
      </section>

      <section id="flights" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Flight Information</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="text-blue-600" />
                  Arrivals
                </CardTitle>
                <CardDescription>Track incoming flights in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Stay updated with live arrival information for all flights landing at SFO. 
                  Check gate assignments, baggage claim areas, and estimated arrival times.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View Arrivals</Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="text-blue-600 rotate-45" />
                  Departures
                </CardTitle>
                <CardDescription>Check outgoing flight schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get real-time departure information including gate numbers, boarding times, 
                  and any delays or cancellations for your flight.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View Departures</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Modern Terminal Facilities</h2>
              <p className="text-lg text-gray-600 mb-6">
                SFO features state-of-the-art terminals designed for your comfort and convenience. 
                With four terminals and seven concourses, we serve over 50 million passengers annually.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-blue-600 rounded-full p-1 mt-1">
                    <Info className="text-white" size={16} />
                  </div>
                  <span className="text-gray-700">International Terminal with customs and immigration</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-600 rounded-full p-1 mt-1">
                    <Info className="text-white" size={16} />
                  </div>
                  <span className="text-gray-700">Domestic Terminals 1, 2, and 3</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-600 rounded-full p-1 mt-1">
                    <Info className="text-white" size={16} />
                  </div>
                  <span className="text-gray-700">AirTrain connecting all terminals</span>
                </li>
              </ul>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/terminal.jpg" 
                alt="SFO Airport Terminal Interior" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/800x600/png';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Airport Services</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="flex justify-center mb-2">
                  <Wifi className="text-blue-600" size={48} />
                </div>
                <CardTitle>Free WiFi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">High-speed internet throughout the airport</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="flex justify-center mb-2">
                  <Coffee className="text-blue-600" size={48} />
                </div>
                <CardTitle>Dining</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Over 100 restaurants and cafes</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="flex justify-center mb-2">
                  <ShoppingBag className="text-blue-600" size={48} />
                </div>
                <CardTitle>Shopping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Duty-free and retail stores</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="flex justify-center mb-2">
                  <MapPin className="text-blue-600" size={48} />
                </div>
                <CardTitle>Transportation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">BART, shuttles, and car rentals</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="parking" className="py-20 px-4 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Parking & Transportation</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Multiple parking options available including long-term, short-term, and valet parking. 
            Connected to BART for easy access to San Francisco and the Bay Area.
          </p>
          <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
            Reserve Parking
          </Button>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/golden-gate.jpg" 
                alt="Golden Gate Bridge in San Francisco" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/800x600/png';
                }}
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Explore San Francisco</h2>
              <p className="text-lg text-gray-600 mb-6">
                Located just 13 miles south of downtown San Francisco, SFO is your perfect starting 
                point to explore the iconic Golden Gate Bridge, Fisherman's Wharf, Alcatraz Island, 
                and all the amazing attractions the Bay Area has to offer.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">Discover SF</Button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Contact & Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="text-blue-600" />
                  Phone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">General Information:</p>
                <p className="font-semibold text-lg">(650) 821-8211</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="text-blue-600" />
                  Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">San Francisco International Airport</p>
                <p className="font-semibold">San Francisco, CA 94128</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-blue-600" />
                  Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Open 24/7</p>
                <p className="font-semibold text-lg">Always Here for You</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About SFO</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">News</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Travelers</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Flight Status</a></li>
                <li><a href="#" className="hover:text-white transition">Airport Map</a></li>
                <li><a href="#" className="hover:text-white transition">TSA Wait Times</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Parking</a></li>
                <li><a href="#" className="hover:text-white transition">Dining</a></li>
                <li><a href="#" className="hover:text-white transition">Shopping</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Feedback</a></li>
                <li><a href="#" className="hover:text-white transition">Social Media</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 San Francisco International Airport. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
