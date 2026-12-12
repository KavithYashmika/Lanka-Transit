const STORAGE_KEY = 'lanka_transit_demo_db_v1';

const todayOffset = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const nowIso = () => new Date().toISOString();

function createSeatMap(bookedSeats = []) {
  const seats = [];
  const cols = ['A', 'B', 'C', 'D'];
  let id = 1;
  for (let r = 1; r <= 10; r++) {
    for (const c of cols) {
      const seatNumber = `${r}${c}`;
      const booked = bookedSeats.find((b) => b.seatNumber === seatNumber);
      seats.push({
        id: id++,
        seatNumber,
        seatStatus: booked ? 'BOOKED' : 'AVAILABLE',
        passengerName: booked ? booked.passengerName : null,
      });
    }
  }
  return seats;
}

function createInitialDb() {
  const today = todayOffset(0);
  const tomorrow = todayOffset(1);
  const day2 = todayOffset(2);

  const users = [
    { userId: 1, customerId: null, username: 'admin', email: 'admin@lankatransit.lk', password: 'Admin@123', fullName: 'System Administrator', phone: '+94 77 100 0001', role: 'SYSTEM_ADMIN' },
    { userId: 2, customerId: null, username: 'planner', email: 'planner@lankatransit.lk', password: 'Planner@123', fullName: 'Hemantha Abeysinghe', phone: '+94 77 200 0002', role: 'TRANSPORT_PLANNING_OFFICER' },
    { userId: 3, customerId: null, username: 'supervisor', email: 'supervisor@lankatransit.lk', password: 'Supervisor@123', fullName: 'Gayashan Nimjaya', phone: '+94 77 300 0003', role: 'CUSTOMER_SERVICE_SUPERVISOR' },
    { userId: 4, customerId: null, username: 'finance', email: 'finance@lankatransit.lk', password: 'Finance@123', fullName: 'Kasun Perera', phone: '+94 77 400 0004', role: 'FINANCE_ADMIN' },
    { userId: 5, customerId: null, username: 'opsmanager', email: 'opsmanager@lankatransit.lk', password: 'Ops@123', fullName: 'Ilakkiya Sivakumaran', phone: '+94 77 500 0005', role: 'OPERATIONS_MANAGER' },
    { userId: 6, customerId: null, username: 'depot', email: 'depot@lankatransit.lk', password: 'Depot@123', fullName: 'Nimal Jayakody', phone: '+94 77 600 0006', role: 'BUS_DEPOT_SUPERVISOR' },
    { userId: 7, customerId: 1, username: 'customer', email: 'customer@lankatransit.lk', password: 'Customer@123', fullName: 'Nuwan Berugoda', phone: '+94 71 889 9123', role: 'CUSTOMER' },
  ];

  const buses = [
    { id: 1, busNumber: 'BUS-001', registrationNumber: 'ND-4521', capacity: 40, busType: 'LUXURY_AC', status: 'ACTIVE', depotLocation: 'Colombo Fort Central Depot', airConditioned: true },
    { id: 2, busNumber: 'BUS-002', registrationNumber: 'ND-7712', capacity: 40, busType: 'HIGHWAY_EXPRESS', status: 'ACTIVE', depotLocation: 'Makumbura Multimodal Hub', airConditioned: true },
    { id: 3, busNumber: 'BUS-003', registrationNumber: 'NB-8890', capacity: 44, busType: 'SEMI_LUXURY', status: 'ACTIVE', depotLocation: 'Kandy Depot', airConditioned: false },
    { id: 4, busNumber: 'BUS-004', registrationNumber: 'NA-3310', capacity: 40, busType: 'LUXURY_AC', status: 'ACTIVE', depotLocation: 'Galle Bus Depot', airConditioned: true },
    { id: 5, busNumber: 'BUS-005', registrationNumber: 'WP-GA-1122', capacity: 36, busType: 'SUPER_LUXURY', status: 'ACTIVE', depotLocation: 'Jaffna Central Terminal', airConditioned: true },
  ];

  const drivers = [
    { id: 1, driverCode: 'DRV-001', fullName: 'Sunil Wickramasinghe', licenseNumber: 'B8849201', phone: '+94 77 441 2301', status: 'AVAILABLE', assignedDepot: 'Colombo Fort Central Depot' },
    { id: 2, driverCode: 'DRV-002', fullName: 'Mahesh Priyantha', licenseNumber: 'B3392102', phone: '+94 76 552 3412', status: 'AVAILABLE', assignedDepot: 'Makumbura Multimodal Hub' },
    { id: 3, driverCode: 'DRV-003', fullName: 'Roshan Dissanayake', licenseNumber: 'B9912043', phone: '+94 71 663 4523', status: 'AVAILABLE', assignedDepot: 'Kandy Depot' },
    { id: 4, driverCode: 'DRV-004', fullName: 'Anura Kumara Silva', licenseNumber: 'B1123954', phone: '+94 78 774 5634', status: 'AVAILABLE', assignedDepot: 'Galle Bus Depot' },
    { id: 5, driverCode: 'DRV-005', fullName: 'K. Ratnam', licenseNumber: 'B5521980', phone: '+94 77 912 3456', status: 'AVAILABLE', assignedDepot: 'Jaffna Central Terminal' },
  ];

  const routes = [
    { id: 1, routeNumber: 'EX-01', origin: 'Colombo (Makumbura)', destination: 'Galle', distanceKm: 118.0, estimatedDurationMins: 90, baseFare: 850.0, stopNames: ['Makumbura Multimodal Hub', 'Dodangoda Interchange', 'Galle Central Bus Stand'] },
    { id: 2, routeNumber: 'EX-01R', origin: 'Galle', destination: 'Colombo (Makumbura)', distanceKm: 118.0, estimatedDurationMins: 90, baseFare: 850.0, stopNames: ['Galle Central Bus Stand', 'Dodangoda Interchange', 'Makumbura Multimodal Hub'] },
    { id: 3, routeNumber: 'RT-01', origin: 'Colombo (Fort)', destination: 'Kandy', distanceKm: 115.0, estimatedDurationMins: 180, baseFare: 650.0, stopNames: ['Colombo Fort Bus Stand', 'Nittambuwa', 'Kegalle', 'Kandy Goods Shed'] },
    { id: 4, routeNumber: 'RT-01R', origin: 'Kandy', destination: 'Colombo (Fort)', distanceKm: 115.0, estimatedDurationMins: 180, baseFare: 650.0, stopNames: ['Kandy Goods Shed', 'Kegalle', 'Nittambuwa', 'Colombo Fort Bus Stand'] },
    { id: 5, routeNumber: 'RT-87', origin: 'Colombo (Fort)', destination: 'Jaffna', distanceKm: 395.0, estimatedDurationMins: 450, baseFare: 2400.0, stopNames: ['Colombo Fort', 'Kurunegala', 'Anuradhapura', 'Jaffna'] },
    { id: 6, routeNumber: 'EX-02', origin: 'Colombo (Makumbura)', destination: 'Matara', distanceKm: 160.0, estimatedDurationMins: 120, baseFare: 1100.0, stopNames: ['Makumbura Multimodal Hub', 'Galle', 'Matara'] },
    { id: 7, routeNumber: 'RT-99', origin: 'Colombo (Fort)', destination: 'Badulla', distanceKm: 230.0, estimatedDurationMins: 360, baseFare: 1250.0, stopNames: ['Colombo Fort', 'Ratnapura', 'Bandarawela', 'Badulla'] },
    { id: 8, routeNumber: 'EX-03', origin: 'Colombo (Fort)', destination: 'Negombo', distanceKm: 35.0, estimatedDurationMins: 45, baseFare: 450.0, stopNames: ['Colombo Fort', 'Katunayake', 'Negombo'] },
  ];

  const schedules = [
    { id: 1, scheduleCode: 'SCH-EX01-0700', routeId: 1, busId: 2, driverId: 2, departureTime: '07:00', arrivalTime: '08:30', frequency: 'DAILY', status: 'ACTIVE', effectiveFrom: today, effectiveTo: '2026-12-31', routeName: 'Colombo (Makumbura) - Galle', busNumber: 'BUS-002', driverName: 'Mahesh Priyantha' },
    { id: 2, scheduleCode: 'SCH-EX01-1630', routeId: 1, busId: 2, driverId: 2, departureTime: '16:30', arrivalTime: '18:00', frequency: 'DAILY', status: 'ACTIVE', effectiveFrom: today, effectiveTo: '2026-12-31', routeName: 'Colombo (Makumbura) - Galle', busNumber: 'BUS-002', driverName: 'Mahesh Priyantha' },
    { id: 3, scheduleCode: 'SCH-RT01-0630', routeId: 3, busId: 1, driverId: 1, departureTime: '06:30', arrivalTime: '09:30', frequency: 'DAILY', status: 'ACTIVE', effectiveFrom: today, effectiveTo: '2026-12-31', routeName: 'Colombo (Fort) - Kandy', busNumber: 'BUS-001', driverName: 'Sunil Wickramasinghe' },
    { id: 4, scheduleCode: 'SCH-RT87-2100', routeId: 5, busId: 5, driverId: 5, departureTime: '21:00', arrivalTime: '05:00', frequency: 'DAILY', status: 'ACTIVE', effectiveFrom: today, effectiveTo: '2026-12-31', routeName: 'Colombo (Fort) - Jaffna', busNumber: 'BUS-005', driverName: 'K. Ratnam' },
    { id: 5, scheduleCode: 'SCH-EX02-0900', routeId: 6, busId: 4, driverId: 4, departureTime: '09:00', arrivalTime: '11:00', frequency: 'DAILY', status: 'ACTIVE', effectiveFrom: today, effectiveTo: '2026-12-31', routeName: 'Colombo (Makumbura) - Matara', busNumber: 'BUS-004', driverName: 'Anura Kumara Silva' },
  ];

  const trips = [];
  const dates = [today, tomorrow, day2];
  let tripIdCounter = 1;
  dates.forEach((d, dIdx) => {
    const codeDate = d.replace(/-/g, '');
    const dayConfigs = [
      { route: routes[0], bus: buses[1], driver: drivers[1], schedId: 1, dep: '07:00', arr: '08:30', booked: dIdx === 0 ? [{ seatNumber: '1A', passengerName: 'Nuwan Berugoda' }, { seatNumber: '1B', passengerName: 'Reserved' }] : [] },
      { route: routes[0], bus: buses[1], driver: drivers[1], schedId: 2, dep: '16:30', arr: '18:00', booked: [] },
      { route: routes[1], bus: buses[1], driver: drivers[1], schedId: 1, dep: '10:00', arr: '11:30', booked: [] },
      { route: routes[2], bus: buses[0], driver: drivers[0], schedId: 3, dep: '06:30', arr: '09:30', booked: [] },
      { route: routes[3], bus: buses[0], driver: drivers[0], schedId: 3, dep: '14:00', arr: '17:00', booked: [] },
      { route: routes[4], bus: buses[4], driver: drivers[4], schedId: 4, dep: '21:00', arr: '05:00', booked: [] },
      { route: routes[5], bus: buses[3], driver: drivers[3], schedId: 5, dep: '09:00', arr: '11:00', booked: [] },
      { route: routes[6], bus: buses[2], driver: drivers[2], schedId: 3, dep: '06:00', arr: '12:00', booked: [] },
      { route: routes[7], bus: buses[0], driver: drivers[0], schedId: 3, dep: '08:00', arr: '08:45', booked: [] },
    ];
    dayConfigs.forEach((cfg, idx) => {
      const seats = createSeatMap(cfg.booked);
      trips.push({
        id: tripIdCounter++,
        tripCode: `TRP-${codeDate}-0${idx + 1}`,
        scheduleId: cfg.schedId,
        routeId: cfg.route.id,
        routeNumber: cfg.route.routeNumber,
        origin: cfg.route.origin,
        destination: cfg.route.destination,
        busNumber: cfg.bus.busNumber,
        busType: cfg.bus.busType,
        driverName: cfg.driver.fullName,
        tripDate: d,
        departureTime: cfg.dep,
        arrivalTime: cfg.arr,
        fareAmount: cfg.route.baseFare,
        totalSeats: 40,
        availableSeats: 40 - cfg.booked.length,
        status: 'SCHEDULED',
        seats,
      });
    });
  });

  const reservations = [
    {
      id: 1,
      bookingReference: 'LT-RES-88901',
      tripId: 1,
      tripCode: trips[0].tripCode,
      tripDate: trips[0].tripDate,
      departureTime: trips[0].departureTime,
      arrivalTime: trips[0].arrivalTime,
      routeName: 'Colombo (Makumbura) - Galle',
      busNumber: 'BUS-002',
      customerId: 1,
      passengerName: 'Nuwan Berugoda',
      passengerPhone: '+94 71 889 9123',
      passengerNic: '200112345678',
      seatNumber: '1A',
      totalAmount: 850.0,
      reservationStatus: 'CONFIRMED',
      createdAt: nowIso(),
      ticketNumber: 'TKT-2026-001',
    },
  ];

  const tickets = [
    {
      id: 1,
      ticketNumber: 'TKT-2026-001',
      reservationId: 1,
      bookingReference: 'LT-RES-88901',
      tripId: 1,
      tripCode: trips[0].tripCode,
      tripDate: trips[0].tripDate,
      departureTime: trips[0].departureTime,
      arrivalTime: trips[0].arrivalTime,
      routeName: 'Colombo (Makumbura) - Galle',
      busNumber: 'BUS-002',
      customerId: 1,
      passengerName: 'Nuwan Berugoda',
      seatNumber: '1A',
      fareAmount: 850.0,
      issueDate: nowIso(),
      status: 'ISSUED',
      qrCode: 'QR_LT_RES_88901_1A',
    },
  ];

  const payments = [
    {
      id: 1,
      transactionRef: 'TXN-20260913-8891',
      reservationId: 1,
      ticketId: 1,
      amount: 850.0,
      paymentMethod: 'CREDIT_CARD',
      paymentStatus: 'COMPLETED',
      paymentDate: nowIso(),
      receiptNumber: 'RCPT-2026-001',
      passengerName: 'Nuwan Berugoda',
      bookingReference: 'LT-RES-88901',
    },
  ];

  const fareRules = [
    { id: 1, ruleName: 'Standard Adult Highway Fare', routeId: 1, routeName: 'Colombo (Makumbura) - Galle', passengerType: 'ADULT', busType: 'HIGHWAY_EXPRESS', basePrice: 300.0, perKmRate: 4.66, discountPercentage: 0.0, active: true },
    { id: 2, ruleName: 'Child Expressway Fare (50% Off)', routeId: 1, routeName: 'Colombo (Makumbura) - Galle', passengerType: 'CHILD', busType: 'HIGHWAY_EXPRESS', basePrice: 150.0, perKmRate: 2.33, discountPercentage: 50.0, active: true },
    { id: 3, ruleName: 'Student Concession Kandy Route', routeId: 3, routeName: 'Colombo (Fort) - Kandy', passengerType: 'STUDENT', busType: 'LUXURY_AC', basePrice: 200.0, perKmRate: 3.5, discountPercentage: 25.0, active: true },
    { id: 4, ruleName: 'Senior Citizen Welfare Fare', routeId: 3, routeName: 'Colombo (Fort) - Kandy', passengerType: 'SENIOR', busType: 'LUXURY_AC', basePrice: 200.0, perKmRate: 3.5, discountPercentage: 30.0, active: true },
  ];

  const rewardPrograms = [
    { id: 1, programName: 'Bronze Explorer', minPoints: 100, pointMultiplier: 1.0, discountPercentage: 5.0, description: 'Entry level tier earning 1 point per Rs. 100 spent', active: true },
    { id: 2, programName: 'Silver Voyager', minPoints: 500, pointMultiplier: 1.25, discountPercentage: 10.0, description: 'Mid tier offering 10% discount vouchers and priority seat selection', active: true },
    { id: 3, programName: 'Gold Commuter', minPoints: 1000, pointMultiplier: 1.5, discountPercentage: 15.0, description: 'Premium commuter tier with 15% travel savings and express support', active: true },
    { id: 4, programName: 'Platinum Elite', minPoints: 2500, pointMultiplier: 2.0, discountPercentage: 25.0, description: 'Top tier VIP perks with complimentary seat upgrades and zero cancellation fees', active: true },
  ];

  const rewardAccounts = [
    { id: 1, customerId: 1, customerName: 'Nuwan Berugoda', currentPoints: 650, totalEarned: 850, totalRedeemed: 200, tierLevel: 'SILVER', updatedAt: nowIso() },
  ];

  const rewardTransactions = [
    { id: 1, accountId: 1, customerId: 1, customerName: 'Nuwan Berugoda', transactionType: 'BONUS', points: 200, description: 'Welcome registration reward bonus', transactionDate: nowIso() },
    { id: 2, accountId: 1, customerId: 1, customerName: 'Nuwan Berugoda', transactionType: 'EARNED', points: 650, description: 'Trip points earned for Colombo to Galle express booking', transactionDate: nowIso() },
  ];

  const complaints = [
    { id: 1, complaintCode: 'CMP-2026-001', customerId: 1, customerName: 'Nuwan Berugoda', category: 'BUS_CONDITION', subject: 'Air conditioning temperature too low', description: 'The AC was set excessively cold on the 07:00 Colombo-Galle bus without adjustment.', tripReference: trips[0].tripCode, status: 'OPEN', resolutionNotes: null, submittedAt: nowIso(), resolvedAt: null },
    { id: 2, complaintCode: 'CMP-2026-002', customerId: 1, customerName: 'Nuwan Berugoda', category: 'SCHEDULE_DELAY', subject: '15 min departure delay at Fort', description: 'Departure was delayed due to luggage loading delay.', tripReference: trips[3].tripCode, status: 'RESOLVED', resolutionNotes: 'Depot supervisor instructed loaders to adhere strictly to 5 min boarding cutoff.', submittedAt: nowIso(), resolvedAt: nowIso() },
  ];

  const supportRequests = [
    { id: 1, requestCode: 'SUP-2026-101', customerId: 1, customerName: 'Nuwan Berugoda', subject: 'Inquiry on luggage weight limit', priority: 'LOW', description: 'What is the maximum allowed baggage weight for the highway luxury express bus?', status: 'OPEN', response: null, createdAt: nowIso() },
  ];

  const feedbacks = [
    { id: 1, customerId: 1, customerName: 'Nuwan Berugoda', tripId: 1, tripCode: trips[0].tripCode, routeName: 'Colombo (Makumbura) - Galle', rating: 5, comments: 'Smooth, punctual journey along the Southern expressway. Very clean bus!', createdAt: nowIso() },
  ];

  const notifications = [
    { id: 1, recipientId: 7, recipientRole: 'CUSTOMER', title: 'Booking Confirmed', message: 'Your booking LT-RES-88901 for seat 1A is confirmed. Safe travels!', notificationType: 'INFO', read: false, createdAt: nowIso() },
    { id: 2, recipientId: 7, recipientRole: 'CUSTOMER', title: 'Special Promo', message: 'Earn 2x Loyalty Points on all Southern Expressway trips this weekend!', notificationType: 'PROMOTION', read: false, createdAt: nowIso() },
  ];

  const events = [
    { id: 1, eventName: 'SLIIT National Tech Symposium 2026', eventType: 'EXCURSION', organizerName: 'Faculty of Computing', contactPhone: '+94 77 912 3456', startDate: todayOffset(10), endDate: todayOffset(11), origin: 'SLIIT Malabe Campus', destination: 'BMICH Colombo', requiredBuses: 2, requiredCapacity: 80, status: 'CONFIRMED', createdAt: nowIso() },
    { id: 2, eventName: 'Southern Corporate Leadership Summit', eventType: 'CORPORATE', organizerName: 'Apex Lanka Holdings', contactPhone: '+94 71 334 5566', startDate: todayOffset(20), endDate: todayOffset(20), origin: 'Colombo Fort', destination: 'Jetwing Lighthouse Galle', requiredBuses: 1, requiredCapacity: 40, status: 'PLANNED', createdAt: nowIso() },
  ];

  const eventTrips = [
    { id: 1, eventId: 1, busId: 1, driverId: 1, tripDate: todayOffset(10), departureTime: '07:30', returnTime: '18:00', busNumber: 'BUS-001', busType: 'LUXURY_AC', busCapacity: 40, driverName: 'Sunil Wickramasinghe' },
  ];

  const eventPassengers = [
    { id: 1, eventId: 1, eventTripId: 1, passengerName: 'Dr. Nuwan Kodagoda', contactPhone: '+94 77 111 2233', emergencyContact: '+94 77 999 8877', seatAllocated: '1A', busNumber: 'BUS-001', checkedIn: true },
    { id: 2, eventId: 1, eventTripId: 1, passengerName: 'Prof. Koliya Pulasinghe', contactPhone: '+94 77 222 3344', emergencyContact: '+94 77 888 7766', seatAllocated: '1B', busNumber: 'BUS-001', checkedIn: false },
  ];

  return {
    users,
    buses,
    drivers,
    routes,
    schedules,
    delays: [],
    trips,
    reservations,
    waitingList: [],
    fareRules,
    tickets,
    payments,
    refunds: [],
    rewardPrograms,
    rewardAccounts,
    rewardTransactions,
    complaints,
    supportRequests,
    feedbacks,
    notifications,
    events,
    eventTrips,
    eventPassengers,
    nextId: 100,
  };
}

let memoryFallback = null;

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    const fresh = createInitialDb();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  } catch {
    if (!memoryFallback) memoryFallback = createInitialDb();
    return memoryFallback;
  }
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    memoryFallback = db;
  }
}

function nextId(db) {
  db.nextId = (db.nextId || 100) + 1;
  return db.nextId;
}

function ok(message, data) {
  return { success: true, message, data };
}

function fail(message, status = 400) {
  const err = new Error(message);
  err.response = { status, data: { success: false, message } };
  throw err;
}

function parseUrlAndParams(url, params = {}) {
  const [pathPart, queryStr] = (url || '').split('?');
  const merged = { ...(params || {}) };
  if (queryStr) {
    new URLSearchParams(queryStr).forEach((v, k) => {
      if (merged[k] === undefined) merged[k] = v;
    });
  }
  const path = pathPart.replace(/^\/api/, '') || '/';
  return { path, query: merged };
}

export async function handleDemoRequest(config) {
  const method = (config.method || 'GET').toUpperCase();
  const { path, query } = parseUrlAndParams(config.url, config.params);
  let body = config.data;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      // keep raw
    }
  }
  body = body || {};

  const db = loadDb();

  // AUTH
  if (path === '/auth/login' && method === 'POST') {
    const found = db.users.find(
      (u) => (u.username === body.username || u.email === body.username) && u.password === body.password
    );
    if (!found) fail('Invalid username or password', 401);
    return ok('Login successful', {
      token: `demo-jwt-${found.userId}-${Date.now()}`,
      userId: found.userId,
      customerId: found.customerId,
      username: found.username,
      email: found.email,
      fullName: found.fullName,
      role: found.role,
    });
  }

  if (path === '/auth/register' && method === 'POST') {
    if (db.users.some((u) => u.username === body.username || u.email === body.email)) {
      fail('Username or email already exists', 409);
    }
    const newUserId = nextId(db);
    const newCustId = nextId(db);
    const newUser = {
      userId: newUserId,
      customerId: newCustId,
      username: body.username,
      email: body.email,
      password: body.password,
      fullName: body.fullName,
      phone: body.phone || '',
      role: 'CUSTOMER',
    };
    db.users.push(newUser);
    db.rewardAccounts.push({
      id: nextId(db),
      customerId: newCustId,
      customerName: body.fullName,
      currentPoints: 100,
      totalEarned: 100,
      totalRedeemed: 0,
      tierLevel: 'BRONZE',
      updatedAt: nowIso(),
    });
    saveDb(db);
    return ok('User registered successfully', {
      token: `demo-jwt-${newUserId}-${Date.now()}`,
      userId: newUserId,
      customerId: newCustId,
      username: newUser.username,
      email: newUser.email,
      fullName: newUser.fullName,
      role: newUser.role,
    });
  }

  // DASHBOARD
  if (path === '/dashboard/stats' && method === 'GET') {
    const totalRevenue = db.payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const stats = {
      totalUsers: db.users.length,
      totalBuses: db.buses.length,
      totalDrivers: db.drivers.length,
      totalRoutes: db.routes.length,
      totalSchedules: db.schedules.length,
      totalTrips: db.trips.length,
      activeTripsCount: db.trips.length,
      totalReservations: db.reservations.length,
      totalReservationsCount: db.reservations.length,
      totalTickets: db.tickets.length,
      totalEvents: db.events.length,
      totalRevenue,
      activeBuses: db.buses.filter((b) => b.status === 'ACTIVE').length,
      activeBusesCount: db.buses.filter((b) => b.status === 'ACTIVE').length,
      openComplaints: db.complaints.filter((c) => c.status === 'OPEN').length,
    };
    if (query.customerId) {
      const cid = Number(query.customerId);
      stats.myReservationsCount = db.reservations.filter((r) => r.customerId === cid).length;
      stats.myTicketsCount = db.tickets.filter((t) => t.customerId === cid).length;
      stats.myComplaintsCount = db.complaints.filter((c) => c.customerId === cid).length;
      const acc = db.rewardAccounts.find((a) => a.customerId === cid);
      if (acc) {
        stats.myPoints = acc.currentPoints;
        stats.myPointsBalance = acc.currentPoints;
        stats.myTier = acc.tierLevel;
      }
    }
    return ok('Dashboard statistics retrieved', stats);
  }

  // TRIPS
  if (path === '/trips' && method === 'GET') {
    const o = (query.origin || '').trim().toLowerCase();
    const d = (query.destination || '').trim().toLowerCase();
    const dt = (query.date || '').trim();
    let list = db.trips.filter((t) => {
      if (o && !t.origin.toLowerCase().includes(o)) return false;
      if (d && !t.destination.toLowerCase().includes(d)) return false;
      if (dt && t.tripDate !== dt) return false;
      return true;
    });
    if (list.length === 0 && (o || d)) {
      list = db.trips.filter((t) => {
        if (o && !t.origin.toLowerCase().includes(o)) return false;
        if (d && !t.destination.toLowerCase().includes(d)) return false;
        return true;
      });
    }
    return ok('Trips retrieved', list);
  }

  let m;
  if ((m = path.match(/^\/trips\/(\d+)$/)) && method === 'GET') {
    const trip = db.trips.find((t) => t.id === Number(m[1]));
    if (!trip) fail('Trip not found', 404);
    return ok('Trip details retrieved', trip);
  }

  if ((m = path.match(/^\/trips\/(\d+)\/alternatives$/)) && method === 'GET') {
    const trip = db.trips.find((t) => t.id === Number(m[1]));
    if (!trip) return ok('Alternative trips retrieved', []);
    const alts = db.trips.filter((t) => t.id !== trip.id && t.origin === trip.origin && t.destination === trip.destination);
    return ok('Alternative trips retrieved', alts);
  }

  // RESERVATIONS
  if (path === '/reservations' && method === 'GET') {
    const list = query.customerId
      ? db.reservations.filter((r) => r.customerId === Number(query.customerId))
      : db.reservations;
    return ok('Reservations retrieved', list);
  }

  if (path === '/reservations' && method === 'POST') {
    const trip = db.trips.find((t) => t.id === Number(body.tripId));
    if (!trip) fail('Trip not found', 404);
    const seat = trip.seats.find((s) => s.seatNumber === body.seatNumber);
    if (!seat || seat.seatStatus !== 'AVAILABLE') {
      fail(`Seat ${body.seatNumber} is already booked or unavailable`, 409);
    }
    seat.seatStatus = 'BOOKED';
    seat.passengerName = body.passengerName;
    trip.availableSeats = trip.seats.filter((s) => s.seatStatus === 'AVAILABLE').length;

    const id = nextId(db);
    const bookingReference = `LT-RES-${10000 + id}`;
    const ticketNumber = `TKT-2026-${id}`;
    const discount = body.passengerType === 'CHILD' ? 0.5 : body.passengerType === 'STUDENT' ? 0.75 : body.passengerType === 'SENIOR' ? 0.7 : 1;
    const totalAmount = Math.round(trip.fareAmount * discount);

    const reservation = {
      id,
      bookingReference,
      tripId: trip.id,
      tripCode: trip.tripCode,
      tripDate: trip.tripDate,
      departureTime: trip.departureTime,
      arrivalTime: trip.arrivalTime,
      routeName: `${trip.origin} - ${trip.destination}`,
      busNumber: trip.busNumber,
      customerId: body.customerId ? Number(body.customerId) : 1,
      passengerName: body.passengerName,
      passengerPhone: body.passengerPhone,
      passengerNic: body.passengerNic || '',
      seatNumber: body.seatNumber,
      totalAmount,
      reservationStatus: 'CONFIRMED',
      createdAt: nowIso(),
      ticketNumber,
    };
    db.reservations.unshift(reservation);

    const ticket = {
      id: nextId(db),
      ticketNumber,
      reservationId: id,
      bookingReference,
      tripId: trip.id,
      tripCode: trip.tripCode,
      tripDate: trip.tripDate,
      departureTime: trip.departureTime,
      arrivalTime: trip.arrivalTime,
      routeName: reservation.routeName,
      busNumber: trip.busNumber,
      customerId: reservation.customerId,
      passengerName: reservation.passengerName,
      seatNumber: reservation.seatNumber,
      fareAmount: totalAmount,
      issueDate: nowIso(),
      status: 'ISSUED',
      qrCode: `QR_${bookingReference}_${reservation.seatNumber}`,
    };
    db.tickets.unshift(ticket);
    saveDb(db);
    return ok('Reservation confirmed', reservation);
  }

  if ((m = path.match(/^\/reservations\/(\d+)$/)) && method === 'PUT') {
    const res = db.reservations.find((r) => r.id === Number(m[1]));
    if (!res) fail('Reservation not found', 404);
    const trip = db.trips.find((t) => t.id === res.tripId);
    if (query.newSeatNumber && query.newSeatNumber !== res.seatNumber && trip) {
      const targetSeat = trip.seats.find((s) => s.seatNumber === query.newSeatNumber);
      if (!targetSeat || targetSeat.seatStatus !== 'AVAILABLE') fail('Requested seat is unavailable', 409);
      const oldSeat = trip.seats.find((s) => s.seatNumber === res.seatNumber);
      if (oldSeat) {
        oldSeat.seatStatus = 'AVAILABLE';
        oldSeat.passengerName = null;
      }
      targetSeat.seatStatus = 'BOOKED';
      targetSeat.passengerName = query.passengerName || res.passengerName;
      res.seatNumber = query.newSeatNumber;
    }
    if (query.passengerName) res.passengerName = query.passengerName;
    if (query.passengerPhone) res.passengerPhone = query.passengerPhone;
    saveDb(db);
    return ok('Reservation updated', res);
  }

  if ((m = path.match(/^\/reservations\/(\d+)$/)) && method === 'DELETE') {
    const idx = db.reservations.findIndex((r) => r.id === Number(m[1]));
    if (idx === -1) fail('Reservation not found', 404);
    const res = db.reservations[idx];
    const trip = db.trips.find((t) => t.id === res.tripId);
    if (trip) {
      const seat = trip.seats.find((s) => s.seatNumber === res.seatNumber);
      if (seat) {
        seat.seatStatus = 'AVAILABLE';
        seat.passengerName = null;
      }
      trip.availableSeats = trip.seats.filter((s) => s.seatStatus === 'AVAILABLE').length;
    }
    res.reservationStatus = 'CANCELLED';
    db.reservations.splice(idx, 1);
    saveDb(db);
    return ok('Reservation cancelled', null);
  }

  // WAITING LIST
  if (path === '/waiting-list' && method === 'GET') return ok('Waiting list retrieved', db.waitingList);
  if (path === '/waiting-list' && method === 'POST') {
    const trip = db.trips.find((t) => t.id === Number(body.tripId));
    const entry = {
      id: nextId(db),
      tripId: Number(body.tripId),
      customerId: body.customerId || null,
      passengerName: body.passengerName,
      contactPhone: body.passengerPhone || body.contactPhone || '',
      seatsRequested: body.seatsRequested || 1,
      status: 'WAITING',
      tripCode: trip?.tripCode || '',
      routeName: trip ? `${trip.origin} - ${trip.destination}` : '',
      createdAt: nowIso(),
    };
    db.waitingList.unshift(entry);
    saveDb(db);
    return ok('Added to waiting list', entry);
  }
  if ((m = path.match(/^\/waiting-list\/(\d+)$/)) && method === 'DELETE') {
    db.waitingList = db.waitingList.filter((w) => w.id !== Number(m[1]));
    saveDb(db);
    return ok('Removed from waiting list', null);
  }

  // TICKETING: FARES, TICKETS, PAYMENTS, REFUNDS
  if (path === '/fares/calculate' && method === 'GET') {
    const route = db.routes.find((r) => r.id === Number(query.routeId));
    const base = route ? route.baseFare : 850;
    const pType = query.passengerType || 'ADULT';
    const mult = pType === 'CHILD' ? 0.5 : pType === 'STUDENT' ? 0.75 : pType === 'SENIOR' ? 0.7 : 1;
    const busMult = query.busType === 'SUPER_LUXURY' ? 1.25 : query.busType === 'SEMI_LUXURY' ? 0.85 : 1;
    return ok('Calculated fare', Math.round(base * mult * busMult));
  }

  if (path === '/fares' && method === 'GET') return ok('Fare rules retrieved', db.fareRules);
  if (path === '/fares' && method === 'POST') {
    const route = db.routes.find((r) => r.id === Number(body.routeId));
    const rule = { ...body, id: nextId(db), routeName: route ? `${route.origin} - ${route.destination}` : 'All Routes' };
    db.fareRules.unshift(rule);
    saveDb(db);
    return ok('Fare rule created', rule);
  }
  if ((m = path.match(/^\/fares\/(\d+)$/)) && method === 'PUT') {
    const idx = db.fareRules.findIndex((f) => f.id === Number(m[1]));
    if (idx === -1) fail('Fare rule not found', 404);
    const route = db.routes.find((r) => r.id === Number(body.routeId));
    db.fareRules[idx] = { ...db.fareRules[idx], ...body, routeName: route ? `${route.origin} - ${route.destination}` : db.fareRules[idx].routeName };
    saveDb(db);
    return ok('Fare rule updated', db.fareRules[idx]);
  }
  if ((m = path.match(/^\/fares\/(\d+)$/)) && method === 'DELETE') {
    db.fareRules = db.fareRules.filter((f) => f.id !== Number(m[1]));
    saveDb(db);
    return ok('Fare rule deleted', null);
  }

  if (path === '/tickets' && method === 'GET') {
    const list = query.customerId ? db.tickets.filter((t) => t.customerId === Number(query.customerId)) : db.tickets;
    return ok('Tickets retrieved', list);
  }
  if ((m = path.match(/^\/tickets\/reservation\/(\d+)$/)) && method === 'GET') {
    const ticket = db.tickets.find((t) => t.reservationId === Number(m[1]));
    if (!ticket) fail('Ticket not found', 404);
    return ok('Ticket retrieved', ticket);
  }
  if ((m = path.match(/^\/tickets\/(\d+)$/)) && method === 'DELETE') {
    db.tickets = db.tickets.filter((t) => t.id !== Number(m[1]));
    saveDb(db);
    return ok('Ticket cancelled', null);
  }

  if (path === '/payments/reports/financial' && method === 'GET') {
    const totalRevenue = db.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
    const totalRefunds = db.refunds.reduce((s, r) => s + (Number(r.refundAmount) || 0), 0);
    return ok('Financial report retrieved', {
      totalRevenue,
      totalRefunds,
      netRevenue: totalRevenue - totalRefunds,
      totalTransactions: db.payments.length,
    });
  }
  if (path === '/payments' && method === 'GET') return ok('Payments retrieved', db.payments);
  if (path === '/payments' && method === 'POST') {
    const res = db.reservations.find((r) => r.id === Number(body.reservationId));
    const tkt = db.tickets.find((t) => t.reservationId === Number(body.reservationId));
    const id = nextId(db);
    const payment = {
      id,
      transactionRef: `TXN-${Date.now().toString().slice(-6)}-${id}`,
      reservationId: Number(body.reservationId),
      ticketId: tkt?.id || null,
      amount: Number(body.amount) || res?.totalAmount || 0,
      paymentMethod: body.paymentMethod || 'CREDIT_CARD',
      paymentStatus: 'COMPLETED',
      paymentDate: nowIso(),
      receiptNumber: `RCPT-2026-${id}`,
      passengerName: res?.passengerName || 'Passenger',
      bookingReference: res?.bookingReference || '',
    };
    db.payments.unshift(payment);
    saveDb(db);
    return ok('Payment processed', payment);
  }

  if (path === '/refunds' && method === 'GET') return ok('Refunds retrieved', db.refunds);
  if (path === '/refunds' && method === 'POST') {
    const tkt = db.tickets.find((t) => t.id === Number(body.ticketId));
    const id = nextId(db);
    const refund = {
      id,
      refundRef: `REF-${id}`,
      ticketId: Number(body.ticketId),
      reservationId: tkt?.reservationId || null,
      refundAmount: Number(body.refundAmount) || tkt?.fareAmount || 0,
      reason: body.reason || 'Customer request',
      status: 'PROCESSED',
      processedAt: nowIso(),
      ticketNumber: tkt?.ticketNumber || '',
      passengerName: tkt?.passengerName || 'Passenger',
    };
    db.refunds.unshift(refund);
    saveDb(db);
    return ok('Refund processed', refund);
  }

  // TRIP PLANNING CRUD (buses, drivers, routes, schedules, delays)
  const simpleCrud = [
    { prefix: '/buses', key: 'buses' },
    { prefix: '/drivers', key: 'drivers' },
    { prefix: '/routes', key: 'routes' },
    { prefix: '/schedules', key: 'schedules' },
    { prefix: '/delays', key: 'delays' },
    { prefix: '/rewards/programs', key: 'rewardPrograms' },
  ];
  for (const cfg of simpleCrud) {
    if (path === cfg.prefix && method === 'GET') return ok('Retrieved', db[cfg.key]);
    if (path === cfg.prefix && method === 'POST') {
      const item = { ...body, id: nextId(db) };
      if (cfg.key === 'schedules') {
        const r = db.routes.find((x) => x.id === Number(body.routeId));
        const b = db.buses.find((x) => x.id === Number(body.busId));
        const d = db.drivers.find((x) => x.id === Number(body.driverId));
        item.routeName = r ? `${r.origin} - ${r.destination}` : '';
        item.busNumber = b?.busNumber || '';
        item.driverName = d?.fullName || '';
      }
      if (cfg.key === 'delays') {
        const s = db.schedules.find((x) => x.id === Number(body.scheduleId));
        item.scheduleCode = s?.scheduleCode || '';
        item.routeName = s?.routeName || '';
        item.reportedAt = nowIso();
      }
      db[cfg.key].unshift(item);
      saveDb(db);
      return ok('Created', item);
    }
    if ((m = path.match(new RegExp(`^${cfg.prefix}/(\\d+)$`)))) {
      const id = Number(m[1]);
      if (method === 'GET') {
        const item = db[cfg.key].find((x) => x.id === id);
        if (!item) fail('Not found', 404);
        return ok('Retrieved', item);
      }
      if (method === 'PUT') {
        const idx = db[cfg.key].findIndex((x) => x.id === id);
        if (idx === -1) fail('Not found', 404);
        db[cfg.key][idx] = { ...db[cfg.key][idx], ...body };
        saveDb(db);
        return ok('Updated', db[cfg.key][idx]);
      }
      if (method === 'DELETE') {
        db[cfg.key] = db[cfg.key].filter((x) => x.id !== id);
        saveDb(db);
        return ok('Deleted', null);
      }
    }
  }

  // LOYALTY REWARDS
  if ((m = path.match(/^\/rewards\/account\/(\d+)$/)) && method === 'GET') {
    let acc = db.rewardAccounts.find((a) => a.customerId === Number(m[1]));
    if (!acc) {
      acc = { id: nextId(db), customerId: Number(m[1]), customerName: 'Customer', currentPoints: 200, totalEarned: 200, totalRedeemed: 0, tierLevel: 'BRONZE', updatedAt: nowIso() };
      db.rewardAccounts.push(acc);
      saveDb(db);
    }
    return ok('Reward account retrieved', acc);
  }
  if (path === '/rewards/redeem' && method === 'POST') {
    const cid = Number(body.customerId || 1);
    const pts = Number(body.points || body.pointsToRedeem || 100);
    const acc = db.rewardAccounts.find((a) => a.customerId === cid);
    if (!acc || acc.currentPoints < pts) fail('Insufficient loyalty points', 400);
    acc.currentPoints -= pts;
    acc.totalRedeemed += pts;
    acc.updatedAt = nowIso();
    db.rewardTransactions.unshift({
      id: nextId(db),
      accountId: acc.id,
      customerId: cid,
      customerName: acc.customerName,
      transactionType: 'REDEEMED',
      points: pts,
      description: body.description || 'Redeemed travel discount voucher',
      transactionDate: nowIso(),
    });
    saveDb(db);
    return ok('Reward redeemed', acc);
  }
  if (path === '/rewards/points/add' && method === 'POST') {
    const cid = Number(query.customerId || 1);
    const pts = Number(query.points || 0);
    const acc = db.rewardAccounts.find((a) => a.customerId === cid);
    if (acc) {
      acc.currentPoints += pts;
      acc.totalEarned += pts;
      acc.updatedAt = nowIso();
      db.rewardTransactions.unshift({
        id: nextId(db),
        accountId: acc.id,
        customerId: cid,
        customerName: acc.customerName,
        transactionType: 'EARNED',
        points: pts,
        description: query.description || 'Points added',
        transactionDate: nowIso(),
      });
      saveDb(db);
    }
    return ok('Points added', acc);
  }
  if (path === '/rewards/history' && method === 'GET') return ok('Reward history retrieved', db.rewardTransactions);
  if ((m = path.match(/^\/rewards\/history\/(\d+)$/)) && method === 'GET') {
    return ok('Customer reward history retrieved', db.rewardTransactions.filter((t) => t.customerId === Number(m[1])));
  }

  // CUSTOMER SERVICE
  if (path === '/complaints' && method === 'GET') {
    const list = query.customerId ? db.complaints.filter((c) => c.customerId === Number(query.customerId)) : db.complaints;
    return ok('Complaints retrieved', list);
  }
  if (path === '/complaints' && method === 'POST') {
    const id = nextId(db);
    const item = { ...body, id, complaintCode: `CMP-2026-${id}`, customerName: 'Nuwan Berugoda', status: 'OPEN', submittedAt: nowIso() };
    db.complaints.unshift(item);
    saveDb(db);
    return ok('Complaint submitted', item);
  }
  if ((m = path.match(/^\/complaints\/(\d+)\/status$/)) && method === 'PUT') {
    const item = db.complaints.find((c) => c.id === Number(m[1]));
    if (!item) fail('Complaint not found', 404);
    item.status = query.status || item.status;
    item.resolutionNotes = query.resolutionNotes || item.resolutionNotes;
    if (item.status === 'RESOLVED') item.resolvedAt = nowIso();
    saveDb(db);
    return ok('Complaint status updated', item);
  }
  if ((m = path.match(/^\/complaints\/(\d+)$/)) && method === 'DELETE') {
    db.complaints = db.complaints.filter((c) => c.id !== Number(m[1]));
    saveDb(db);
    return ok('Complaint deleted', null);
  }

  if (path === '/support-requests' && method === 'GET') {
    const list = query.customerId ? db.supportRequests.filter((s) => s.customerId === Number(query.customerId)) : db.supportRequests;
    return ok('Support requests retrieved', list);
  }
  if (path === '/support-requests' && method === 'POST') {
    const id = nextId(db);
    const item = { ...body, id, requestCode: `SUP-2026-${id}`, customerName: 'Nuwan Berugoda', status: 'OPEN', createdAt: nowIso() };
    db.supportRequests.unshift(item);
    saveDb(db);
    return ok('Support request submitted', item);
  }
  if ((m = path.match(/^\/support-requests\/(\d+)\/respond$/)) && method === 'PUT') {
    const item = db.supportRequests.find((s) => s.id === Number(m[1]));
    if (!item) fail('Support request not found', 404);
    item.response = query.response;
    item.status = query.status || 'RESOLVED';
    saveDb(db);
    return ok('Response saved', item);
  }
  if ((m = path.match(/^\/support-requests\/(\d+)$/)) && method === 'DELETE') {
    db.supportRequests = db.supportRequests.filter((s) => s.id !== Number(m[1]));
    saveDb(db);
    return ok('Support request deleted', null);
  }

  if (path === '/feedbacks' && method === 'GET') {
    const list = query.tripId ? db.feedbacks.filter((f) => f.tripId === Number(query.tripId)) : db.feedbacks;
    return ok('Feedbacks retrieved', list);
  }
  if (path === '/feedbacks' && method === 'POST') {
    const trip = db.trips.find((t) => t.id === Number(body.tripId));
    const item = {
      ...body,
      id: nextId(db),
      customerName: 'Nuwan Berugoda',
      tripCode: trip?.tripCode || '',
      routeName: trip ? `${trip.origin} - ${trip.destination}` : '',
      createdAt: nowIso(),
    };
    db.feedbacks.unshift(item);
    saveDb(db);
    return ok('Feedback submitted', item);
  }
  if ((m = path.match(/^\/feedbacks\/(\d+)$/)) && method === 'DELETE') {
    db.feedbacks = db.feedbacks.filter((f) => f.id !== Number(m[1]));
    saveDb(db);
    return ok('Feedback deleted', null);
  }

  if (path === '/notifications' && method === 'GET') {
    const list = query.recipientId ? db.notifications.filter((n) => n.recipientId === Number(query.recipientId)) : db.notifications;
    return ok('Notifications retrieved', list);
  }
  if (path === '/notifications' && method === 'POST') {
    const item = { ...body, id: nextId(db), read: false, createdAt: nowIso() };
    db.notifications.unshift(item);
    saveDb(db);
    return ok('Notification sent', item);
  }
  if ((m = path.match(/^\/notifications\/(\d+)\/read$/)) && method === 'PUT') {
    const item = db.notifications.find((n) => n.id === Number(m[1]));
    if (item) item.read = true;
    saveDb(db);
    return ok('Marked read', item);
  }
  if ((m = path.match(/^\/notifications\/(\d+)$/)) && method === 'DELETE') {
    db.notifications = db.notifications.filter((n) => n.id !== Number(m[1]));
    saveDb(db);
    return ok('Notification deleted', null);
  }

  // EVENT TRANSPORT
  if (path === '/events/reports/all' && method === 'GET') {
    const reports = db.events.map((ev) => {
      const tripsForEv = db.eventTrips.filter((t) => t.eventId === ev.id);
      const paxForEv = db.eventPassengers.filter((p) => p.eventId === ev.id);
      const checked = paxForEv.filter((p) => p.checkedIn).length;
      return {
        eventId: ev.id,
        eventName: ev.eventName,
        eventType: ev.eventType,
        requiredBuses: ev.requiredBuses || 1,
        assignedBuses: tripsForEv.length,
        requiredCapacity: ev.requiredCapacity || 40,
        totalRegisteredPassengers: paxForEv.length,
        checkedInPassengers: checked,
        utilizationRate: ev.requiredCapacity ? Math.round((paxForEv.length / ev.requiredCapacity) * 100) : 0,
        status: ev.status || 'PLANNED',
      };
    });
    return ok('Event reports retrieved', reports);
  }

  if (path === '/events' && method === 'GET') {
    const list = db.events.map((ev) => ({
      ...ev,
      assignedBusesCount: db.eventTrips.filter((t) => t.eventId === ev.id).length,
      registeredPassengersCount: db.eventPassengers.filter((p) => p.eventId === ev.id).length,
    }));
    return ok('Events retrieved', list);
  }
  if (path === '/events' && method === 'POST') {
    const ev = { ...body, id: nextId(db), createdAt: nowIso() };
    db.events.unshift(ev);
    saveDb(db);
    return ok('Event created', ev);
  }
  if ((m = path.match(/^\/events\/(\d+)$/)) && method === 'PUT') {
    const idx = db.events.findIndex((e) => e.id === Number(m[1]));
    if (idx === -1) fail('Event not found', 404);
    db.events[idx] = { ...db.events[idx], ...body };
    saveDb(db);
    return ok('Event updated', db.events[idx]);
  }
  if ((m = path.match(/^\/events\/(\d+)$/)) && method === 'DELETE') {
    db.events = db.events.filter((e) => e.id !== Number(m[1]));
    saveDb(db);
    return ok('Event deleted', null);
  }
  if ((m = path.match(/^\/events\/(\d+)\/trips$/)) && method === 'GET') {
    return ok('Event trips retrieved', db.eventTrips.filter((t) => t.eventId === Number(m[1])));
  }
  if ((m = path.match(/^\/events\/(\d+)\/trips$/)) && method === 'POST') {
    const bus = db.buses.find((b) => b.id === Number(body.busId));
    const drv = db.drivers.find((d) => d.id === Number(body.driverId));
    const item = {
      ...body,
      id: nextId(db),
      eventId: Number(m[1]),
      busNumber: bus?.busNumber || '',
      busType: bus?.busType || 'LUXURY_AC',
      busCapacity: bus?.capacity || 40,
      driverName: drv?.fullName || '',
    };
    db.eventTrips.unshift(item);
    saveDb(db);
    return ok('Event trip created', item);
  }
  if ((m = path.match(/^\/events\/trips\/(\d+)$/)) && method === 'DELETE') {
    db.eventTrips = db.eventTrips.filter((t) => t.id !== Number(m[1]));
    saveDb(db);
    return ok('Event trip deleted', null);
  }
  if ((m = path.match(/^\/events\/(\d+)\/passengers$/)) && method === 'GET') {
    return ok('Event passengers retrieved', db.eventPassengers.filter((p) => p.eventId === Number(m[1])));
  }
  if ((m = path.match(/^\/events\/(\d+)\/passengers$/)) && method === 'POST') {
    const trip = db.eventTrips.find((t) => t.id === Number(body.eventTripId));
    const item = { ...body, id: nextId(db), eventId: Number(m[1]), busNumber: trip?.busNumber || '', checkedIn: false };
    db.eventPassengers.unshift(item);
    saveDb(db);
    return ok('Passenger registered', item);
  }
  if ((m = path.match(/^\/events\/passengers\/(\d+)\/check-in$/)) && method === 'PATCH') {
    const item = db.eventPassengers.find((p) => p.id === Number(m[1]));
    if (item) item.checkedIn = !item.checkedIn;
    saveDb(db);
    return ok('Check-in toggled', item);
  }
  if ((m = path.match(/^\/events\/passengers\/(\d+)$/)) && method === 'PUT') {
    const idx = db.eventPassengers.findIndex((p) => p.id === Number(m[1]));
    if (idx !== -1) db.eventPassengers[idx] = { ...db.eventPassengers[idx], ...body };
    saveDb(db);
    return ok('Passenger updated', db.eventPassengers[idx]);
  }
  if ((m = path.match(/^\/events\/passengers\/(\d+)$/)) && method === 'DELETE') {
    db.eventPassengers = db.eventPassengers.filter((p) => p.id !== Number(m[1]));
    saveDb(db);
    return ok('Passenger removed', null);
  }

  return ok('OK', []);
}
