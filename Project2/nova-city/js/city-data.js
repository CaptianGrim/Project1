/* ═══════════════════════════════════════════════════
   NOVA CITY — CITY DATA
   Mock data for 6 Indian cities
   ═══════════════════════════════════════════════════ */

window.CITY_DATA = {
    mumbai: {
        name: 'Mumbai',
        state: 'Maharashtra',
        population: '20.4M',
        area: '603 km²',
        healthScore: 82,
        coords: '19.0760° N, 72.8777° E',
        color: '#0097a7',
        overview: 'Financial capital of India, home to Bollywood, and one of the most densely populated cities in the world.',
        hospitals: [
            { name: 'Kokilaben Dhirubhai Ambani Hospital', type: 'Private', beds: 750, emergency: true, speciality: 'Multi-specialty', contact: '+91 22 3066 6666', rating: 4.5 },
            { name: 'Lilavati Hospital', type: 'Private', beds: 323, emergency: true, speciality: 'Cardiology, Oncology', contact: '+91 22 2675 1000', rating: 4.3 },
            { name: 'KEM Hospital', type: 'Government', beds: 1800, emergency: true, speciality: 'Trauma, General', contact: '+91 22 2413 6051', rating: 3.8 },
            { name: 'Breach Candy Hospital', type: 'Private', beds: 200, emergency: true, speciality: 'Multi-specialty', contact: '+91 22 2366 7788', rating: 4.4 },
            { name: 'Jaslok Hospital', type: 'Private', beds: 364, emergency: true, speciality: 'Neurology, Cardiology', contact: '+91 22 6657 3333', rating: 4.2 },
            { name: 'Nair Hospital', type: 'Government', beds: 1500, emergency: true, speciality: 'General, Dental', contact: '+91 22 2302 7615', rating: 3.6 }
        ],
        waste: {
            dailyGeneration: '11,000 tonnes',
            recyclingRate: 37,
            activeBins: 12400,
            landfillCapacity: 62,
            compostingCenters: 14,
            collectionSchedule: '6:00 AM – 2:00 PM',
            segregationRate: 45,
            wasteToEnergy: '3 plants active'
        },
        airQuality: {
            aqi: 142,
            status: 'Unhealthy for Sensitive Groups',
            pm25: 52.3,
            pm10: 98.4,
            no2: 38.6,
            o3: 24.1,
            so2: 11.2,
            co: 1.4
        },
        transportation: {
            metroLines: 3,
            metroStations: 52,
            busRoutes: 490,
            dailyRidership: '7.5M',
            autoRickshaws: 165000,
            taxiFleet: 55000,
            trafficIndex: 73,
            avgCommute: '47 min',
            localTrains: '12 lines, 2,342 services/day'
        },
        emergency: {
            policeStations: 94,
            fireStations: 34,
            ambulanceFleet: 280,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '8 min',
            disasterCenters: 5,
            coastGuard: true
        }
    },

    delhi: {
        name: 'Delhi',
        state: 'NCT Delhi',
        population: '32.9M',
        area: '1,484 km²',
        healthScore: 68,
        coords: '28.7041° N, 77.1025° E',
        color: '#e09400',
        overview: 'National capital of India, a blend of ancient history and modern governance, known for Red Fort, Parliament, and vibrant street food.',
        hospitals: [
            { name: 'AIIMS Delhi', type: 'Government', beds: 2478, emergency: true, speciality: 'Multi-specialty, Research', contact: '+91 11 2658 8500', rating: 4.6 },
            { name: 'Safdarjung Hospital', type: 'Government', beds: 1600, emergency: true, speciality: 'General, Trauma', contact: '+91 11 2616 7222', rating: 3.7 },
            { name: 'Max Super Speciality Hospital', type: 'Private', beds: 500, emergency: true, speciality: 'Cardiology, Neurology', contact: '+91 11 2651 5050', rating: 4.4 },
            { name: 'Fortis Escorts Heart Institute', type: 'Private', beds: 310, emergency: true, speciality: 'Cardiac Sciences', contact: '+91 11 4713 5000', rating: 4.5 },
            { name: 'Sir Ganga Ram Hospital', type: 'Private', beds: 675, emergency: true, speciality: 'Multi-specialty', contact: '+91 11 2586 1658', rating: 4.3 },
            { name: 'GTB Hospital', type: 'Government', beds: 1500, emergency: true, speciality: 'General, Orthopedics', contact: '+91 11 2259 0091', rating: 3.5 },
            { name: 'Apollo Hospital', type: 'Private', beds: 710, emergency: true, speciality: 'Multi-specialty', contact: '+91 11 2692 5858', rating: 4.4 }
        ],
        waste: {
            dailyGeneration: '12,000 tonnes',
            recyclingRate: 28,
            activeBins: 15600,
            landfillCapacity: 41,
            compostingCenters: 9,
            collectionSchedule: '5:30 AM – 1:30 PM',
            segregationRate: 32,
            wasteToEnergy: '2 plants active'
        },
        airQuality: {
            aqi: 218,
            status: 'Very Unhealthy',
            pm25: 124.5,
            pm10: 210.3,
            no2: 52.8,
            o3: 31.2,
            so2: 18.4,
            co: 2.1
        },
        transportation: {
            metroLines: 10,
            metroStations: 288,
            busRoutes: 710,
            dailyRidership: '4.5M',
            autoRickshaws: 95000,
            taxiFleet: 85000,
            trafficIndex: 82,
            avgCommute: '52 min',
            localTrains: 'N/A'
        },
        emergency: {
            policeStations: 215,
            fireStations: 62,
            ambulanceFleet: 450,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '10 min',
            disasterCenters: 8,
            coastGuard: false
        }
    },

    bangalore: {
        name: 'Bangalore',
        state: 'Karnataka',
        population: '13.6M',
        area: '741 km²',
        healthScore: 88,
        coords: '12.9716° N, 77.5946° E',
        color: '#00a856',
        overview: 'Silicon Valley of India, a global IT hub with pleasant weather, beautiful parks, and a thriving startup ecosystem.',
        hospitals: [
            { name: 'Manipal Hospital', type: 'Private', beds: 650, emergency: true, speciality: 'Multi-specialty', contact: '+91 80 2502 4444', rating: 4.5 },
            { name: 'Narayana Health City', type: 'Private', beds: 3000, emergency: true, speciality: 'Cardiac, Oncology', contact: '+91 80 7122 2222', rating: 4.6 },
            { name: 'Nimhans', type: 'Government', beds: 1000, emergency: true, speciality: 'Neuroscience, Psychiatry', contact: '+91 80 2699 5000', rating: 4.4 },
            { name: 'Victoria Hospital', type: 'Government', beds: 1500, emergency: true, speciality: 'General, Trauma', contact: '+91 80 2670 1150', rating: 3.7 },
            { name: 'Aster CMI Hospital', type: 'Private', beds: 500, emergency: true, speciality: 'Neurology, Orthopedics', contact: '+91 80 4342 0100', rating: 4.3 },
            { name: 'Columbia Asia Hospital', type: 'Private', beds: 330, emergency: true, speciality: 'Multi-specialty', contact: '+91 80 7199 9999', rating: 4.2 }
        ],
        waste: {
            dailyGeneration: '5,500 tonnes',
            recyclingRate: 42,
            activeBins: 8200,
            landfillCapacity: 55,
            compostingCenters: 18,
            collectionSchedule: '6:30 AM – 12:30 PM',
            segregationRate: 58,
            wasteToEnergy: '1 plant active'
        },
        airQuality: {
            aqi: 78,
            status: 'Moderate',
            pm25: 28.4,
            pm10: 56.2,
            no2: 22.3,
            o3: 18.5,
            so2: 6.8,
            co: 0.9
        },
        transportation: {
            metroLines: 2,
            metroStations: 64,
            busRoutes: 2300,
            dailyRidership: '5.2M',
            autoRickshaws: 180000,
            taxiFleet: 42000,
            trafficIndex: 71,
            avgCommute: '44 min',
            localTrains: 'Suburban rail under construction'
        },
        emergency: {
            policeStations: 115,
            fireStations: 28,
            ambulanceFleet: 210,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '7 min',
            disasterCenters: 4,
            coastGuard: false
        }
    },

    chennai: {
        name: 'Chennai',
        state: 'Tamil Nadu',
        population: '11.5M',
        area: '426 km²',
        healthScore: 79,
        coords: '13.0827° N, 80.2707° E',
        color: '#d00035',
        overview: 'Cultural capital of South India, known for Marina Beach, classical arts, temples, and a booming automobile industry.',
        hospitals: [
            { name: 'Apollo Hospitals Chennai', type: 'Private', beds: 710, emergency: true, speciality: 'Multi-specialty, Transplant', contact: '+91 44 2829 0200', rating: 4.6 },
            { name: 'Rajiv Gandhi Government Hospital', type: 'Government', beds: 2820, emergency: true, speciality: 'General, Trauma', contact: '+91 44 2530 5001', rating: 3.6 },
            { name: 'MIOT International', type: 'Private', beds: 600, emergency: true, speciality: 'Orthopedics, Spine', contact: '+91 44 4200 2288', rating: 4.4 },
            { name: 'Fortis Malar Hospital', type: 'Private', beds: 180, emergency: true, speciality: 'Cardiac Sciences', contact: '+91 44 4289 2288', rating: 4.2 },
            { name: 'Stanley Medical College Hospital', type: 'Government', beds: 1450, emergency: true, speciality: 'General, Ophthalmology', contact: '+91 44 2529 1515', rating: 3.5 }
        ],
        waste: {
            dailyGeneration: '5,200 tonnes',
            recyclingRate: 34,
            activeBins: 7800,
            landfillCapacity: 48,
            compostingCenters: 11,
            collectionSchedule: '5:00 AM – 11:00 AM',
            segregationRate: 40,
            wasteToEnergy: '1 plant planned'
        },
        airQuality: {
            aqi: 95,
            status: 'Moderate',
            pm25: 34.2,
            pm10: 68.1,
            no2: 25.8,
            o3: 20.3,
            so2: 8.9,
            co: 1.1
        },
        transportation: {
            metroLines: 2,
            metroStations: 40,
            busRoutes: 890,
            dailyRidership: '5.8M',
            autoRickshaws: 82000,
            taxiFleet: 28000,
            trafficIndex: 65,
            avgCommute: '38 min',
            localTrains: '4 suburban lines, 504 services/day'
        },
        emergency: {
            policeStations: 128,
            fireStations: 25,
            ambulanceFleet: 180,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '9 min',
            disasterCenters: 6,
            coastGuard: true
        }
    },

    hyderabad: {
        name: 'Hyderabad',
        state: 'Telangana',
        population: '10.5M',
        area: '650 km²',
        healthScore: 84,
        coords: '17.3850° N, 78.4867° E',
        color: '#5a28b8',
        overview: 'City of Pearls and Biryani, a major IT hub with Charminar heritage, HITEC City innovation, and expanding metro network.',
        hospitals: [
            { name: 'Yashoda Hospitals', type: 'Private', beds: 580, emergency: true, speciality: 'Multi-specialty', contact: '+91 40 4567 4567', rating: 4.3 },
            { name: 'NIMS Hospital', type: 'Government', beds: 1500, emergency: true, speciality: 'Multi-specialty, Research', contact: '+91 40 2348 9000', rating: 4.0 },
            { name: 'AIG Hospitals', type: 'Private', beds: 460, emergency: true, speciality: 'Gastroenterology', contact: '+91 40 4244 4222', rating: 4.5 },
            { name: 'Care Hospitals', type: 'Private', beds: 435, emergency: true, speciality: 'Cardiac, Critical Care', contact: '+91 40 3041 8888', rating: 4.3 },
            { name: 'Osmania General Hospital', type: 'Government', beds: 1168, emergency: true, speciality: 'General, Trauma', contact: '+91 40 2460 0146', rating: 3.4 },
            { name: 'Continental Hospital', type: 'Private', beds: 750, emergency: true, speciality: 'Multi-specialty, Robotic Surgery', contact: '+91 40 6700 0000', rating: 4.4 }
        ],
        waste: {
            dailyGeneration: '5,000 tonnes',
            recyclingRate: 40,
            activeBins: 7500,
            landfillCapacity: 58,
            compostingCenters: 16,
            collectionSchedule: '6:00 AM – 12:00 PM',
            segregationRate: 52,
            wasteToEnergy: '1 plant active'
        },
        airQuality: {
            aqi: 88,
            status: 'Moderate',
            pm25: 31.5,
            pm10: 62.8,
            no2: 20.1,
            o3: 16.7,
            so2: 7.4,
            co: 0.8
        },
        transportation: {
            metroLines: 3,
            metroStations: 57,
            busRoutes: 1080,
            dailyRidership: '3.8M',
            autoRickshaws: 72000,
            taxiFleet: 38000,
            trafficIndex: 58,
            avgCommute: '35 min',
            localTrains: 'MMTS: 2 lines, 121 services/day'
        },
        emergency: {
            policeStations: 95,
            fireStations: 22,
            ambulanceFleet: 240,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '7 min',
            disasterCenters: 3,
            coastGuard: false
        }
    },

    kolkata: {
        name: 'Kolkata',
        state: 'West Bengal',
        population: '15.1M',
        area: '206 km²',
        healthScore: 75,
        coords: '22.5726° N, 88.3639° E',
        color: '#1a1e2e',
        overview: 'City of Joy, cultural heart of India known for literary heritage, Howrah Bridge, Victoria Memorial, and iconic trams.',
        hospitals: [
            { name: 'SSKM Hospital', type: 'Government', beds: 1775, emergency: true, speciality: 'Multi-specialty', contact: '+91 33 2223 7050', rating: 3.8 },
            { name: 'Apollo Gleneagles Hospital', type: 'Private', beds: 510, emergency: true, speciality: 'Cardiac, Neurology', contact: '+91 33 2320 3040', rating: 4.4 },
            { name: 'Medica Superspeciality Hospital', type: 'Private', beds: 500, emergency: true, speciality: 'Multi-specialty', contact: '+91 33 6652 0000', rating: 4.2 },
            { name: 'NRS Medical College', type: 'Government', beds: 1200, emergency: true, speciality: 'General, Trauma', contact: '+91 33 2244 1919', rating: 3.5 },
            { name: 'Fortis Hospital Anandapur', type: 'Private', beds: 400, emergency: true, speciality: 'Multi-specialty', contact: '+91 33 6628 4444', rating: 4.3 },
            { name: 'Woodlands Hospital', type: 'Private', beds: 325, emergency: true, speciality: 'General, Orthopedics', contact: '+91 33 4033 5000', rating: 4.1 }
        ],
        waste: {
            dailyGeneration: '4,200 tonnes',
            recyclingRate: 25,
            activeBins: 6100,
            landfillCapacity: 38,
            compostingCenters: 7,
            collectionSchedule: '6:00 AM – 1:00 PM',
            segregationRate: 28,
            wasteToEnergy: 'Under planning'
        },
        airQuality: {
            aqi: 168,
            status: 'Unhealthy',
            pm25: 78.3,
            pm10: 142.6,
            no2: 42.5,
            o3: 28.1,
            so2: 14.8,
            co: 1.7
        },
        transportation: {
            metroLines: 1,
            metroStations: 29,
            busRoutes: 580,
            dailyRidership: '6.1M',
            autoRickshaws: 48000,
            taxiFleet: 35000,
            trafficIndex: 67,
            avgCommute: '42 min',
            localTrains: 'Circular rail: 3 lines, 862 services/day'
        },
        emergency: {
            policeStations: 82,
            fireStations: 18,
            ambulanceFleet: 150,
            emergencyNumber: '112',
            policeHelpline: '100',
            fireHelpline: '101',
            ambulanceHelpline: '108',
            avgResponseTime: '11 min',
            disasterCenters: 4,
            coastGuard: true
        }
    }
}
