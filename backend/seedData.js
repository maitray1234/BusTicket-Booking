const mongoose = require('mongoose');
const Bus = require('./models/Buses');

mongoose.connect('mongodb://localhost:27017/busticket');

const buses = [
  { companyName: "Raj Travels", busType: "AC", busNumber: "GJ01A1234", startCity: "Rajkot", destination: "Changa", totalSeats: "40", availableSeats: "40", pricePerSeat: "350" },
  { companyName: "Gujarat Express", busType: "Non-AC", busNumber: "GJ02B5678", startCity: "Rajkot", destination: "Changa", totalSeats: "45", availableSeats: "45", pricePerSeat: "250" },
  { companyName: "Shree Travels", busType: "Sleeper", busNumber: "GJ03C9012", startCity: "Changa", destination: "Rajkot", totalSeats: "30", availableSeats: "30", pricePerSeat: "450" },
  { companyName: "Patel Travels", busType: "AC", busNumber: "GJ04D3456", startCity: "Rajkot", destination: "Ahmedabad", totalSeats: "40", availableSeats: "40", pricePerSeat: "300" },
  { companyName: "Ambica Travels", busType: "Non-AC", busNumber: "GJ05E7890", startCity: "Ahmedabad", destination: "Rajkot", totalSeats: "45", availableSeats: "45", pricePerSeat: "200" }
];

Bus.insertMany(buses)
  .then(() => { console.log('Bus data added!'); mongoose.connection.close(); })
  .catch(err => console.log(err));