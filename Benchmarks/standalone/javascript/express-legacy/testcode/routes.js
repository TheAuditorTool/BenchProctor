const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const extendFleetsModule = require('./benchmark_test_00025');
const approveDepositsModule = require('./benchmark_test_00035');
const pauseTimesheetsModule = require('./benchmark_test_00041');
const prioritizeAddressesModule = require('./benchmark_test_00042');
const scheduleLeasesModule = require('./benchmark_test_00046');
const planReceiptsModule = require('./benchmark_test_00049');
const finalizePricesModule = require('./benchmark_test_00059');
const reopenPartnersModule = require('./benchmark_test_00065');
const reserveTripsModule = require('./benchmark_test_00073');
const reopenSegmentsModule = require('./benchmark_test_00078');
const reassignCategoriesModule = require('./benchmark_test_00080');
const pinOrdersModule = require('./benchmark_test_00081');
const approveVouchersModule = require('./benchmark_test_00083');
const pauseFleetsModule = require('./benchmark_test_00086');
const confirmEstimatesModule = require('./benchmark_test_00090');
const transferTimesheetsModule = require('./benchmark_test_00106');
const rescheduleShiftsModule = require('./benchmark_test_00109');
const suspendAllocationsModule = require('./benchmark_test_00112');
const finalizeCategoriesModule = require('./benchmark_test_00117');
const { finalizePartners } = require('./benchmark_test_00122');
const reconcileInstallmentsModule = require('./benchmark_test_00129');
const { extendRatings } = require('./benchmark_test_00138');
const assignProductsModule = require('./benchmark_test_00142');
const tallyWishlistsModule = require('./benchmark_test_00159');
const reviewBookingsModule = require('./benchmark_test_00161');
const planVisitsModule = require('./benchmark_test_00162');
const { rankPurchases } = require('./benchmark_test_00163');
const { submitCourses } = require('./benchmark_test_00166');
const approvePartnersModule = require('./benchmark_test_00169');
const cancelShiftsModule = require('./benchmark_test_00170');
const { resumeTenants } = require('./benchmark_test_00171');
const duplicateCreditsModule = require('./benchmark_test_00175');
const duplicateVisitsModule = require('./benchmark_test_00176');
const splitLeadsModule = require('./benchmark_test_00177');
const { restorePrices } = require('./benchmark_test_00184');
const { reassignSubscriptions } = require('./benchmark_test_00185');
const confirmReturnsModule = require('./benchmark_test_00186');
const closeCartsModule = require('./benchmark_test_00189');
const updateWarrantiesModule = require('./benchmark_test_00190');
const detailPackagesModule = require('./benchmark_test_00192');
const detailLoansModule = require('./benchmark_test_00193');
const closeBenefitsModule = require('./benchmark_test_00195');
const resumeToursModule = require('./benchmark_test_00196');
const extendPickupsModule = require('./benchmark_test_00198');
const unlockWarrantiesModule = require('./benchmark_test_00203');
const showPricesModule = require('./benchmark_test_00205');
const approveEstimatesModule = require('./benchmark_test_00206');
const duplicateGrantsModule = require('./benchmark_test_00215');
const { submitTimesheets } = require('./benchmark_test_00216');
const pauseTasksModule = require('./benchmark_test_00217');
const unlockAllocationsModule = require('./benchmark_test_00218');
const { estimateForecasts } = require('./benchmark_test_00219');
const listForecastsModule = require('./benchmark_test_00221');
const resumeEstimatesModule = require('./benchmark_test_00224');
const { rankLeads } = require('./benchmark_test_00225');
const holdContactsModule = require('./benchmark_test_00226');
const submitGuestsModule = require('./benchmark_test_00227');
const { reconcileListings } = require('./benchmark_test_00233');
const prioritizeInstallmentsModule = require('./benchmark_test_00235');
const notifyLeadsModule = require('./benchmark_test_00236');
const prioritizeBidsModule = require('./benchmark_test_00239');
const reconcileDeliveriesModule = require('./benchmark_test_00240');
const unlockLotsModule = require('./benchmark_test_00242');
const listAddressesModule = require('./benchmark_test_00243');
const rankTrainingsModule = require('./benchmark_test_00248');
const rankArticlesModule = require('./benchmark_test_00252');
const notifyDonationsModule = require('./benchmark_test_00255');
const scheduleCarriersModule = require('./benchmark_test_00256');
const priceTimesheetsModule = require('./benchmark_test_00257');
const assignOrdersModule = require('./benchmark_test_00260');
const { rateKits } = require('./benchmark_test_00263');
const closeRentalsModule = require('./benchmark_test_00265');
const reopenWorkordersModule = require('./benchmark_test_00266');
const detailCategoriesModule = require('./benchmark_test_00267');
const { reconcileVendors, storeReconcileVendors } = require('./benchmark_test_00269');
const { resumeWarehouses } = require('./benchmark_test_00271');
const duplicatePlansModule = require('./benchmark_test_00272');
const { reassignRewards } = require('./benchmark_test_00273');
const summarizeDonationsModule = require('./benchmark_test_00274');
const { lockJobs } = require('./benchmark_test_00275');
const duplicateAppointmentsModule = require('./benchmark_test_00278');
const confirmPlansModule = require('./benchmark_test_00279');
const estimateBudgetsModule = require('./benchmark_test_00280');
const { approveRentals } = require('./benchmark_test_00282');
const listInspectionsModule = require('./benchmark_test_00283');
const { transferPrograms } = require('./benchmark_test_00287');
const unlockVendorsModule = require('./benchmark_test_00293');
const estimateGuestsModule = require('./benchmark_test_00294');
const scheduleTeamsModule = require('./benchmark_test_00295');
const settleTenantsModule = require('./benchmark_test_00297');
const closeBatchesModule = require('./benchmark_test_00298');
const estimateLocationsModule = require('./benchmark_test_00299');
const { updateTrips } = require('./benchmark_test_00300');
const cancelJobsModule = require('./benchmark_test_00302');
const { updateOrders } = require('./benchmark_test_00304');
const { restoreContracts } = require('./benchmark_test_00305');
const { listPartners } = require('./benchmark_test_00307');
const { closeLeases } = require('./benchmark_test_00309');
const reassignBookingsModule = require('./benchmark_test_00311');
const { duplicateQuotes } = require('./benchmark_test_00312');
const transferLeadsModule = require('./benchmark_test_00313');
const rateCreditsModule = require('./benchmark_test_00314');
const reserveOrdersModule = require('./benchmark_test_00315');
const { transferSegments } = require('./benchmark_test_00321');
const assignTeamsModule = require('./benchmark_test_00322');
const { splitCourses } = require('./benchmark_test_00323');
const { reconcileAddresses, storeReconcileAddresses } = require('./benchmark_test_00324');
const submitMilestonesModule = require('./benchmark_test_00325');
const showTasksModule = require('./benchmark_test_00326');
const splitRostersModule = require('./benchmark_test_00327');
const reopenLoansModule = require('./benchmark_test_00330');
const duplicateFleetsModule = require('./benchmark_test_00332');
const { pinExpenses } = require('./benchmark_test_00333');
const splitAppointmentsModule = require('./benchmark_test_00335');
const holdReservationsModule = require('./benchmark_test_00337');
const detailDepositsModule = require('./benchmark_test_00338');
const reviewTimesheetsModule = require('./benchmark_test_00340');
const { showDeliveries, storeShowDeliveries } = require('./benchmark_test_00341');
const approveWarehousesModule = require('./benchmark_test_00342');
const notifyClinicsModule = require('./benchmark_test_00344');
const reviewArticlesModule = require('./benchmark_test_00347');
const prioritizeShipmentsModule = require('./benchmark_test_00348');
const prioritizeCategoriesModule = require('./benchmark_test_00349');
const { tallyTasks } = require('./benchmark_test_00350');
const { rateVisits } = require('./benchmark_test_00354');
const suspendWarehousesModule = require('./benchmark_test_00356');
const finalizeMembershipsModule = require('./benchmark_test_00357');
const { priceVehicles } = require('./benchmark_test_00361');
const planChannelsModule = require('./benchmark_test_00362');
const { estimateProjects } = require('./benchmark_test_00363');
const pinAllocationsModule = require('./benchmark_test_00365');
const settleBudgetsModule = require('./benchmark_test_00367');
const tallyTimesheetsModule = require('./benchmark_test_00368');
const scheduleDeliveriesModule = require('./benchmark_test_00369');
const rateCategoriesModule = require('./benchmark_test_00372');
const assignAppointmentsModule = require('./benchmark_test_00373');
const { reopenQuotes } = require('./benchmark_test_00374');
const rateSuppliersModule = require('./benchmark_test_00375');
const { notifyStores } = require('./benchmark_test_00376');
const detailArticlesModule = require('./benchmark_test_00382');
const { submitLessons } = require('./benchmark_test_00383');
const lockArticlesModule = require('./benchmark_test_00384');
const { finalizeAllocations, storeFinalizeAllocations } = require('./benchmark_test_00385');
const activateCampaignsModule = require('./benchmark_test_00386');
const batchLeadsModule = require('./benchmark_test_00387');
const reopenCustomersModule = require('./benchmark_test_00389');
const { reserveInspections } = require('./benchmark_test_00391');
const closeInstallmentsModule = require('./benchmark_test_00392');
const { reserveSeasons } = require('./benchmark_test_00393');
const extendStoresModule = require('./benchmark_test_00394');
const { archiveReservations } = require('./benchmark_test_00400');
const cancelSeasonsModule = require('./benchmark_test_00401');
const planInvoicesModule = require('./benchmark_test_00402');
const suspendContractsModule = require('./benchmark_test_00403');
const { approveTours } = require('./benchmark_test_00405');
const { trackItineraries } = require('./benchmark_test_00408');
const { pauseSeasons } = require('./benchmark_test_00409');
const lockAppointmentsModule = require('./benchmark_test_00410');
const { pauseDrivers } = require('./benchmark_test_00411');
const { cancelContacts } = require('./benchmark_test_00412');
const archiveSubscriptionsModule = require('./benchmark_test_00413');
const summarizeDispatchesModule = require('./benchmark_test_00414');
const prioritizeTrainingsModule = require('./benchmark_test_00415');
const { priceClinics } = require('./benchmark_test_00416');
const confirmDriversModule = require('./benchmark_test_00418');
const { trackArticles } = require('./benchmark_test_00419');
const reopenPrescriptionsModule = require('./benchmark_test_00424');
const extendDepartmentsModule = require('./benchmark_test_00429');
const priceAddressesModule = require('./benchmark_test_00430');
const planPartnersModule = require('./benchmark_test_00431');
const { settleBids } = require('./benchmark_test_00432');
const { reviewAllocations } = require('./benchmark_test_00433');
const detailPartnersModule = require('./benchmark_test_00437');
const trackShiftsModule = require('./benchmark_test_00439');
const rankForecastsModule = require('./benchmark_test_00440');
const showLocationsModule = require('./benchmark_test_00447');
const holdOrdersModule = require('./benchmark_test_00453');
const { splitKits } = require('./benchmark_test_00454');
const duplicateContactsModule = require('./benchmark_test_00459');
const tallyShipmentsModule = require('./benchmark_test_00462');
const { confirmPortfolios } = require('./benchmark_test_00466');
const duplicateTimesheetsModule = require('./benchmark_test_00472');
const priceSurveysModule = require('./benchmark_test_00473');
const restoreRegistrationsModule = require('./benchmark_test_00475');
const { estimateSuppliers } = require('./benchmark_test_00476');
const batchCarriersModule = require('./benchmark_test_00481');
const restoreVouchersModule = require('./benchmark_test_00483');
const unlockBadgesModule = require('./benchmark_test_00485');
const rescheduleLoansModule = require('./benchmark_test_00491');
const createCouponsModule = require('./benchmark_test_00492');
const reserveRegistrationsModule = require('./benchmark_test_00493');
const holdVehiclesModule = require('./benchmark_test_00500');
const unlockDevicesModule = require('./benchmark_test_00505');
const prioritizePrescriptionsModule = require('./benchmark_test_00513');
const trackListingsModule = require('./benchmark_test_00514');
const reserveCartsModule = require('./benchmark_test_00517');
const lockProgramsModule = require('./benchmark_test_00518');
const { estimateClinics } = require('./benchmark_test_00519');
const publishDepositsModule = require('./benchmark_test_00521');
const tallyGrantsModule = require('./benchmark_test_00524');
const publishSurveysModule = require('./benchmark_test_00525');
const { confirmCredits } = require('./benchmark_test_00526');
const notifyGuestsModule = require('./benchmark_test_00527');
const { assignMemberships } = require('./benchmark_test_00528');
const rankPeriodsModule = require('./benchmark_test_00530');
const approveBatchesModule = require('./benchmark_test_00533');
const estimateVisitsModule = require('./benchmark_test_00536');
const planShiftsModule = require('./benchmark_test_00540');
const reconcilePeriodsModule = require('./benchmark_test_00546');
const publishSuppliersModule = require('./benchmark_test_00548');
const reopenLeadsModule = require('./benchmark_test_00550');
const { unlockReviews } = require('./benchmark_test_00552');
const archiveGuestsModule = require('./benchmark_test_00553');
const reconcileFleetsModule = require('./benchmark_test_00556');
const cancelPayoutsModule = require('./benchmark_test_00557');
const assignInstallmentsModule = require('./benchmark_test_00559');
const showSurveysModule = require('./benchmark_test_00560');
const detailInvoicesModule = require('./benchmark_test_00562');
const { assignEvents } = require('./benchmark_test_00563');
const lockSegmentsModule = require('./benchmark_test_00564');
const rescheduleTenantsModule = require('./benchmark_test_00567');
const transferMembershipsModule = require('./benchmark_test_00569');
const planContractsModule = require('./benchmark_test_00570');
const pauseRatingsModule = require('./benchmark_test_00577');
const { mergeBenefits, storeMergeBenefits } = require('./benchmark_test_00580');
const suspendChannelsModule = require('./benchmark_test_00587');
const { submitProjects } = require('./benchmark_test_00589');
const archiveSuppliersModule = require('./benchmark_test_00592');
const { submitTasks } = require('./benchmark_test_00595');
const { archiveAssets } = require('./benchmark_test_00599');
const { pinPayouts } = require('./benchmark_test_00605');
const showLoansModule = require('./benchmark_test_00606');
const { pauseSegments } = require('./benchmark_test_00613');
const { mergeLots } = require('./benchmark_test_00617');
const settleMembershipsModule = require('./benchmark_test_00618');
const { detailItineraries } = require('./benchmark_test_00619');
const approveWishlistsModule = require('./benchmark_test_00620');
const cancelEnrollmentsModule = require('./benchmark_test_00621');
const transferLessonsModule = require('./benchmark_test_00624');
const rankParcelsModule = require('./benchmark_test_00630');
const { holdTenants } = require('./benchmark_test_00632');
const duplicateProposalsModule = require('./benchmark_test_00633');
const { detailTickets } = require('./benchmark_test_00634');
const { showCustomers } = require('./benchmark_test_00636');
const { holdListings } = require('./benchmark_test_00638');
const pauseProjectsModule = require('./benchmark_test_00639');
const listEnrollmentsModule = require('./benchmark_test_00640');
const { reconcileFacilities } = require('./benchmark_test_00646');
const { summarizeCampaigns } = require('./benchmark_test_00647');
const { pinLoans } = require('./benchmark_test_00649');
const listContactsModule = require('./benchmark_test_00651');
const { summarizeMemberships } = require('./benchmark_test_00658');
const { mergeRefunds } = require('./benchmark_test_00659');
const showLessonsModule = require('./benchmark_test_00660');
const { mergePositions } = require('./benchmark_test_00662');
const estimateContractsModule = require('./benchmark_test_00663');
const { summarizeShifts } = require('./benchmark_test_00664');
const { mergeRentals } = require('./benchmark_test_00666');
const createReservationsModule = require('./benchmark_test_00669');
const reopenExpensesModule = require('./benchmark_test_00673');
const reviewUnitsModule = require('./benchmark_test_00680');
const settleWarrantiesModule = require('./benchmark_test_00682');
const restoreProgramsModule = require('./benchmark_test_00683');
const rescheduleArticlesModule = require('./benchmark_test_00685');
const archiveBalancesModule = require('./benchmark_test_00687');
const { prioritizeKits } = require('./benchmark_test_00692');
const batchPurchasesModule = require('./benchmark_test_00695');
const submitAllocationsModule = require('./benchmark_test_00697');
const estimateJobsModule = require('./benchmark_test_00698');
const planUnitsModule = require('./benchmark_test_00699');
const { resumePrescriptions } = require('./benchmark_test_00704');
const { rankCollections } = require('./benchmark_test_00708');
const tallyArticlesModule = require('./benchmark_test_00709');
const { planProjects } = require('./benchmark_test_00710');
const reserveTransfersModule = require('./benchmark_test_00711');
const { detailSurveys } = require('./benchmark_test_00713');
const finalizeVendorsModule = require('./benchmark_test_00714');
const { duplicateTenants } = require('./benchmark_test_00716');
const ratePromotionsModule = require('./benchmark_test_00717');
const duplicateCoursesModule = require('./benchmark_test_00718');
const scheduleProgramsModule = require('./benchmark_test_00722');
const holdClinicsModule = require('./benchmark_test_00729');
const { trackInvoices } = require('./benchmark_test_00732');
const trackProjectsModule = require('./benchmark_test_00733');
const reassignBudgetsModule = require('./benchmark_test_00734');
const publishPaymentsModule = require('./benchmark_test_00739');
const splitGuestsModule = require('./benchmark_test_00745');
const archivePeriodsModule = require('./benchmark_test_00746');
const planLocationsModule = require('./benchmark_test_00749');
const rateReservationsModule = require('./benchmark_test_00760');
const { reviewCredits } = require('./benchmark_test_00767');
const suspendPayoutsModule = require('./benchmark_test_00769');
const suspendDispatchesModule = require('./benchmark_test_00776');
const reviewPickupsModule = require('./benchmark_test_00777');
const rateWorkordersModule = require('./benchmark_test_00781');
const summarizeProductsModule = require('./benchmark_test_00789');
const { ratePartners } = require('./benchmark_test_00792');
const { confirmTerms } = require('./benchmark_test_00798');
const summarizeVenuesModule = require('./benchmark_test_00804');
const batchSegmentsModule = require('./benchmark_test_00805');
const reassignContractsModule = require('./benchmark_test_00807');
const reviewPackagesModule = require('./benchmark_test_00809');
const duplicateListingsModule = require('./benchmark_test_00810');
const cancelSegmentsModule = require('./benchmark_test_00811');
const { pricePayouts } = require('./benchmark_test_00812');
const prioritizeEnrollmentsModule = require('./benchmark_test_00814');
const { lockBranches } = require('./benchmark_test_00816');
const publishQuotesModule = require('./benchmark_test_00819');
const activateQuotesModule = require('./benchmark_test_00822');
const { publishTransfers } = require('./benchmark_test_00824');
const { batchWarranties } = require('./benchmark_test_00825');
const { trackPayouts } = require('./benchmark_test_00827');
const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) { throw new Error('SESSION_SECRET is not set'); }
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.text({ type: ['text/*', '*/xml', 'application/xml'] }));
app.use(cookieParser());
app.use(multer().any());
app.use(session({ secret: sessionSecret, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: 'lax' } }));
const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
};
app.use(securityHeaders);
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.post('/jobs/schedule', asyncHandler(require('./benchmark_test_00001').scheduleJobs));
app.post('/forecasts/resume', asyncHandler(require('./benchmark_test_00004')));
require('./benchmark_test_00005')(app);
app.post('/leads/submit', asyncHandler(require('./benchmark_test_00006').submitLeads));
app.post('/registrations/schedule/:id', asyncHandler(require('./benchmark_test_00007')));
app.post('/bookings/archive', asyncHandler(require('./benchmark_test_00008').archiveBookings));
app.post('/rosters/rank', asyncHandler(require('./benchmark_test_00009').rankRosters));
app.post('/teams/notify', asyncHandler(require('./benchmark_test_00010').notifyTeams));
app.post('/reviews/assign', asyncHandler(require('./benchmark_test_00011').assignReviews));
app.post('/expenses/review', asyncHandler(require('./benchmark_test_00012').reviewExpenses));
require('./benchmark_test_00013')(app);
require('./benchmark_test_00014')(app);
app.post('/prescriptions/create', asyncHandler(require('./benchmark_test_00016').createPrescriptions));
require('./benchmark_test_00018')(app);
app.post('/estimates/summarize', asyncHandler(require('./benchmark_test_00019').summarizeEstimates));
app.post('/projects/unlock', asyncHandler(require('./benchmark_test_00021').unlockProjects));
app.post('/timesheets/reschedule', asyncHandler(require('./benchmark_test_00022').rescheduleTimesheets));
app.post('/credits/prioritize', asyncHandler(require('./benchmark_test_00027').prioritizeCredits));
app.post('/credits/prioritize/draft', asyncHandler(require('./benchmark_test_00027').storePrioritizeCredits));
app.post('/donations/close', asyncHandler(require('./benchmark_test_00031').closeDonations));
app.post('/products/batch', asyncHandler(require('./benchmark_test_00032').batchProducts));
app.use('/proposals', require('./benchmark_test_00033'));
app.post('/timesheets/rate', asyncHandler(require('./benchmark_test_00036').rateTimesheets));
app.post('/surveys/approve', asyncHandler(require('./benchmark_test_00037').approveSurveys));
require('./benchmark_test_00038')(app);
app.post('/collections/close', asyncHandler(require('./benchmark_test_00040').closeCollections));
require('./benchmark_test_00043')(app);
app.post('/rosters/finalize', asyncHandler(require('./benchmark_test_00044').finalizeRosters));
app.post('/rosters/finalize/draft', asyncHandler(require('./benchmark_test_00044').storeFinalizeRosters));
require('./benchmark_test_00045')(app);
app.post('/reservations/estimate', asyncHandler(require('./benchmark_test_00048').estimateReservations));
app.route('/receipts/plan').post(asyncHandler(planReceiptsModule.planReceipts));
app.route('/receipts/plan/draft').post(asyncHandler(planReceiptsModule.storePlanReceipts));
require('./benchmark_test_00050')(app);
app.post('/inspections/unlock', asyncHandler(require('./benchmark_test_00051').unlockInspections));
require('./benchmark_test_00052')(app);
require('./benchmark_test_00054')(app);
require('./benchmark_test_00057')(app);
require('./benchmark_test_00058')(app);
require('./benchmark_test_00060')(app);
app.use('/deliveries', require('./benchmark_test_00061'));
require('./benchmark_test_00062')(app);
require('./benchmark_test_00067')(app);
app.post('/deliveries/hold', asyncHandler(require('./benchmark_test_00068').holdDeliveries));
app.post('/vehicles/show', asyncHandler(require('./benchmark_test_00069')));
app.post('/subscriptions/merge', asyncHandler(require('./benchmark_test_00070').mergeSubscriptions));
require('./benchmark_test_00072')(app);
app.post('/tasks/notify', asyncHandler(require('./benchmark_test_00074').notifyTasks));
app.use('/refunds', require('./benchmark_test_00077'));
app.post('/vehicles/lock', asyncHandler(require('./benchmark_test_00079').lockVehicles));
app.route('/orders/pin').post(asyncHandler(pinOrdersModule.pinOrders));
require('./benchmark_test_00084')(app);
app.post('/parcels/pause', asyncHandler(require('./benchmark_test_00085')));
app.post('/purchases/cancel', asyncHandler(require('./benchmark_test_00087')));
app.post('/events/rate', asyncHandler(require('./benchmark_test_00088').rateEvents));
app.use('/seasons', require('./benchmark_test_00089'));
app.post('/assets/list', asyncHandler(require('./benchmark_test_00091')));
app.post('/vendors/rank/:id', asyncHandler(require('./benchmark_test_00092').rankVendors));
app.post('/customers/list', asyncHandler(require('./benchmark_test_00094')));
app.use('/venues', require('./benchmark_test_00095'));
app.post('/surveys/split', asyncHandler(require('./benchmark_test_00096').splitSurveys));
require('./benchmark_test_00097')(app);
require('./benchmark_test_00099')(app);
app.post('/departments/publish', asyncHandler(require('./benchmark_test_00100').publishDepartments));
require('./benchmark_test_00101')(app);
require('./benchmark_test_00102')(app);
require('./benchmark_test_00103')(app);
require('./benchmark_test_00104')(app);
app.post('/collections/schedule', asyncHandler(require('./benchmark_test_00105').scheduleCollections));
app.post('/contracts/activate', asyncHandler(require('./benchmark_test_00107').activateContracts));
app.post('/lots/estimate', asyncHandler(require('./benchmark_test_00110').estimateLots));
app.post('/leads/cancel', asyncHandler(require('./benchmark_test_00111')));
require('./benchmark_test_00113')(app);
app.post('/courses/close', asyncHandler(require('./benchmark_test_00114')));
require('./benchmark_test_00116')(app);
app.use('/prices', require('./benchmark_test_00119'));
app.use('/vehicles', require('./benchmark_test_00120'));
app.use('/discounts', require('./benchmark_test_00121'));
app.route('/partners/finalize/:id').post(asyncHandler(finalizePartners));
app.post('/warehouses/settle', asyncHandler(require('./benchmark_test_00123').settleWarehouses));
app.post('/units/split', asyncHandler(require('./benchmark_test_00124').splitUnits));
app.post('/venues/confirm', asyncHandler(require('./benchmark_test_00126')));
app.post('/forecasts/price', asyncHandler(require('./benchmark_test_00127')));
app.post('/inspections/batch', asyncHandler(require('./benchmark_test_00128').batchInspections));
app.route('/installments/reconcile').post(asyncHandler(reconcileInstallmentsModule.reconcileInstallments));
app.post('/vouchers/confirm', asyncHandler(require('./benchmark_test_00130')));
app.post('/guests/finalize', asyncHandler(require('./benchmark_test_00131').finalizeGuests));
app.post('/appointments/price', asyncHandler(require('./benchmark_test_00132')));
app.post('/orders/submit/:id', asyncHandler(require('./benchmark_test_00133')));
require('./benchmark_test_00134')(app);
require('./benchmark_test_00135')(app);
app.post('/appointments/review', asyncHandler(require('./benchmark_test_00136')));
app.post('/appointments/review/draft', asyncHandler(require('./benchmark_test_00136').storeReviewAppointments));
app.use('/purchases', require('./benchmark_test_00137'));
app.route('/ratings/extend').post(asyncHandler(extendRatings));
app.post('/prescriptions/pin', asyncHandler(require('./benchmark_test_00139').pinPrescriptions));
app.post('/warranties/merge', asyncHandler(require('./benchmark_test_00140')));
require('./benchmark_test_00144')(app);
require('./benchmark_test_00145')(app);
app.post('/locations/resume', asyncHandler(require('./benchmark_test_00146')));
app.post('/balances/review', asyncHandler(require('./benchmark_test_00147').reviewBalances));
app.post('/teams/duplicate', asyncHandler(require('./benchmark_test_00149').duplicateTeams));
app.post('/locations/review', asyncHandler(require('./benchmark_test_00150')));
app.use('/ratings', require('./benchmark_test_00151'));
require('./benchmark_test_00152')(app);
app.post('/carriers/lock/:id', asyncHandler(require('./benchmark_test_00153').lockCarriers));
app.use('/balances', require('./benchmark_test_00154'));
app.use('/events', require('./benchmark_test_00155'));
app.use('/claims', require('./benchmark_test_00156'));
require('./benchmark_test_00160')(app);
app.route('/purchases/rank').post(asyncHandler(rankPurchases));
require('./benchmark_test_00164')(app);
app.route('/courses/submit').post(asyncHandler(submitCourses));
app.post('/quotes/suspend', asyncHandler(require('./benchmark_test_00167')));
app.post('/rewards/review', asyncHandler(require('./benchmark_test_00168').reviewRewards));
app.route('/tenants/resume').post(asyncHandler(resumeTenants));
app.post('/receipts/reserve', asyncHandler(require('./benchmark_test_00172').reserveReceipts));
require('./benchmark_test_00173')(app);
require('./benchmark_test_00174')(app);
app.use('/reservations', require('./benchmark_test_00178'));
require('./benchmark_test_00179')(app);
app.post('/proposals/extend', asyncHandler(require('./benchmark_test_00180')));
app.post('/shifts/suspend', asyncHandler(require('./benchmark_test_00181')));
app.post('/campaigns/archive', asyncHandler(require('./benchmark_test_00182').archiveCampaigns));
app.route('/prices/restore').post(asyncHandler(restorePrices));
app.route('/subscriptions/reassign').post(asyncHandler(reassignSubscriptions));
app.use('/suppliers', require('./benchmark_test_00187'));
require('./benchmark_test_00188')(app);
app.use('/prices', require('./benchmark_test_00191'));
app.route('/loans/detail').post(asyncHandler(detailLoansModule.detailLoans));
app.use('/payments', require('./benchmark_test_00194'));
app.post('/collections/settle', asyncHandler(require('./benchmark_test_00197').settleCollections));
app.route('/pickups/extend').post(asyncHandler(extendPickupsModule.extendPickups));
require('./benchmark_test_00200')(app);
app.use('/orders', require('./benchmark_test_00201'));
app.use('/proposals', require('./benchmark_test_00202'));
app.route('/prices/show').post(asyncHandler(showPricesModule.showPrices));
app.route('/estimates/approve').post(asyncHandler(approveEstimatesModule.approveEstimates));
app.use('/rentals', require('./benchmark_test_00207'));
app.post('/devices/assign', asyncHandler(require('./benchmark_test_00208').assignDevices));
app.use('/clinics', require('./benchmark_test_00210'));
app.use('/patients', require('./benchmark_test_00212'));
app.use('/pickups', require('./benchmark_test_00213'));
app.route('/timesheets/submit').post(asyncHandler(submitTimesheets));
app.route('/forecasts/estimate').post(asyncHandler(estimateForecasts));
app.post('/milestones/notify', asyncHandler(require('./benchmark_test_00220')));
app.route('/forecasts/list').post(asyncHandler(listForecastsModule.listForecasts));
app.use('/promotions', require('./benchmark_test_00222'));
app.post('/pickups/estimate', asyncHandler(require('./benchmark_test_00223').estimatePickups));
app.route('/leads/rank/:id').post(asyncHandler(rankLeads));
app.route('/guests/submit').post(asyncHandler(submitGuestsModule.submitGuests));
app.post('/inspections/plan', asyncHandler(require('./benchmark_test_00228')));
app.post('/visits/review', asyncHandler(require('./benchmark_test_00229')));
require('./benchmark_test_00230')(app);
app.use('/parcels', require('./benchmark_test_00231'));
app.use('/balances', require('./benchmark_test_00232'));
app.route('/listings/reconcile').post(asyncHandler(reconcileListings));
app.post('/suppliers/summarize', asyncHandler(require('./benchmark_test_00234')));
app.route('/installments/prioritize').post(asyncHandler(prioritizeInstallmentsModule.prioritizeInstallments));
app.use('/rentals', require('./benchmark_test_00237'));
app.post('/budgets/show', asyncHandler(require('./benchmark_test_00238')));
app.route('/bids/prioritize').post(asyncHandler(prioritizeBidsModule.prioritizeBids));
app.post('/enrollments/rank', asyncHandler(require('./benchmark_test_00244')));
require('./benchmark_test_00245')(app);
app.post('/vouchers/tally', asyncHandler(require('./benchmark_test_00247').tallyVouchers));
app.route('/trainings/rank').post(asyncHandler(rankTrainingsModule.rankTrainings));
app.use('/receipts', require('./benchmark_test_00249'));
app.use('/fleets', require('./benchmark_test_00250'));
app.post('/pledges/prioritize', asyncHandler(require('./benchmark_test_00251')));
app.route('/articles/rank').post(asyncHandler(rankArticlesModule.rankArticles));
app.post('/channels/rank', asyncHandler(require('./benchmark_test_00253')));
app.use('/reservations', require('./benchmark_test_00254'));
app.route('/donations/notify').post(asyncHandler(notifyDonationsModule.notifyDonations));
app.route('/carriers/schedule').post(asyncHandler(scheduleCarriersModule.scheduleCarriers));
app.post('/timesheets/reassign', asyncHandler(require('./benchmark_test_00258')));
require('./benchmark_test_00259')(app);
app.post('/units/cancel', asyncHandler(require('./benchmark_test_00261')));
app.post('/clinics/unlock', asyncHandler(require('./benchmark_test_00262')));
app.route('/kits/rate').post(asyncHandler(rateKits));
require('./benchmark_test_00264')(app);
app.route('/workorders/reopen').post(asyncHandler(reopenWorkordersModule.reopenWorkorders));
app.post('/facilities/merge', asyncHandler(require('./benchmark_test_00268')));
app.route('/vendors/reconcile').post(asyncHandler(reconcileVendors));
app.route('/vendors/reconcile/draft').post(asyncHandler(storeReconcileVendors));
app.route('/warehouses/resume').post(asyncHandler(resumeWarehouses));
app.route('/rewards/reassign').post(asyncHandler(reassignRewards));
app.route('/donations/summarize').post(asyncHandler(summarizeDonationsModule.summarizeDonations));
app.route('/jobs/lock').post(asyncHandler(lockJobs));
app.use('/reviews', require('./benchmark_test_00276'));
app.post('/loans/prioritize', asyncHandler(require('./benchmark_test_00277')));
app.route('/appointments/duplicate').post(asyncHandler(duplicateAppointmentsModule.duplicateAppointments));
app.route('/budgets/estimate').post(asyncHandler(estimateBudgetsModule.estimateBudgets));
app.use('/registrations', require('./benchmark_test_00281'));
app.route('/rentals/approve').post(asyncHandler(approveRentals));
app.route('/inspections/list').post(asyncHandler(listInspectionsModule.listInspections));
app.post('/facilities/list', asyncHandler(require('./benchmark_test_00284')));
app.use('/customers', require('./benchmark_test_00285'));
app.use('/enrollments', require('./benchmark_test_00286'));
app.route('/programs/transfer/:id').post(asyncHandler(transferPrograms));
require('./benchmark_test_00289')(app);
app.use('/events', require('./benchmark_test_00291'));
require('./benchmark_test_00292')(app);
app.route('/vendors/unlock').post(asyncHandler(unlockVendorsModule.unlockVendors));
app.route('/guests/estimate').post(asyncHandler(estimateGuestsModule.estimateGuests));
app.post('/workorders/list', asyncHandler(require('./benchmark_test_00296')));
app.route('/batches/close').post(asyncHandler(closeBatchesModule.closeBatches));
app.route('/trips/update/:id').post(asyncHandler(updateTrips));
app.post('/plans/track', asyncHandler(require('./benchmark_test_00301')));
app.route('/jobs/cancel').post(asyncHandler(cancelJobsModule.cancelJobs));
app.post('/courses/resume', asyncHandler(require('./benchmark_test_00303')));
app.route('/orders/update').post(asyncHandler(updateOrders));
app.route('/contracts/restore/:id').post(asyncHandler(restoreContracts));
app.post('/purchases/restore', asyncHandler(require('./benchmark_test_00306')));
app.route('/partners/list').post(asyncHandler(listPartners));
app.use('/drivers', require('./benchmark_test_00308'));
app.route('/leases/close').post(asyncHandler(closeLeases));
require('./benchmark_test_00310')(app);
app.route('/bookings/reassign').post(asyncHandler(reassignBookingsModule.reassignBookings));
app.route('/quotes/duplicate').post(asyncHandler(duplicateQuotes));
app.route('/leads/transfer').post(asyncHandler(transferLeadsModule.transferLeads));
app.route('/orders/reserve').post(asyncHandler(reserveOrdersModule.reserveOrders));
app.use('/loans', require('./benchmark_test_00317'));
app.post('/rewards/pin', asyncHandler(require('./benchmark_test_00319')));
app.use('/pickups', require('./benchmark_test_00320'));
app.route('/segments/transfer').post(asyncHandler(transferSegments));
app.route('/courses/split').post(asyncHandler(splitCourses));
app.route('/addresses/reconcile').post(asyncHandler(reconcileAddresses));
app.route('/addresses/reconcile/draft').post(asyncHandler(storeReconcileAddresses));
app.route('/milestones/submit').post(asyncHandler(submitMilestonesModule.submitMilestones));
app.route('/milestones/submit/draft').post(asyncHandler(submitMilestonesModule.storeSubmitMilestones));
app.route('/tasks/show').post(asyncHandler(showTasksModule.showTasks));
app.route('/rosters/split').post(asyncHandler(splitRostersModule.splitRosters));
app.post('/shipments/activate', asyncHandler(require('./benchmark_test_00328')));
app.post('/courses/schedule', asyncHandler(require('./benchmark_test_00329')));
app.route('/loans/reopen').post(asyncHandler(reopenLoansModule.reopenLoans));
app.route('/loans/reopen/draft').post(asyncHandler(reopenLoansModule.storeReopenLoans));
app.route('/expenses/pin').post(asyncHandler(pinExpenses));
app.route('/appointments/split').post(asyncHandler(splitAppointmentsModule.splitAppointments));
app.use('/loans', require('./benchmark_test_00336'));
app.route('/deposits/detail/:id').post(asyncHandler(detailDepositsModule.detailDeposits));
app.post('/guests/create', asyncHandler(require('./benchmark_test_00339')));
app.route('/deliveries/show').post(asyncHandler(showDeliveries));
app.route('/deliveries/show/draft').post(asyncHandler(storeShowDeliveries));
app.route('/warehouses/approve/:id').post(asyncHandler(approveWarehousesModule.approveWarehouses));
app.use('/vehicles', require('./benchmark_test_00343'));
app.route('/clinics/notify').post(asyncHandler(notifyClinicsModule.notifyClinics));
app.post('/locations/unlock', asyncHandler(require('./benchmark_test_00346')));
app.route('/articles/review').post(asyncHandler(reviewArticlesModule.reviewArticles));
app.route('/tasks/tally').post(asyncHandler(tallyTasks));
app.post('/rewards/approve', asyncHandler(require('./benchmark_test_00351').approveRewards));
app.use('/transfers', require('./benchmark_test_00352'));
app.use('/prescriptions', require('./benchmark_test_00353'));
app.route('/visits/rate').post(asyncHandler(rateVisits));
require('./benchmark_test_00355')(app);
app.route('/warehouses/suspend').post(asyncHandler(suspendWarehousesModule.suspendWarehouses));
app.post('/donations/confirm', asyncHandler(require('./benchmark_test_00358')));
app.use('/coupons', require('./benchmark_test_00360'));
app.route('/vehicles/price').post(asyncHandler(priceVehicles));
app.route('/projects/estimate').post(asyncHandler(estimateProjects));
app.post('/tours/publish', asyncHandler(require('./benchmark_test_00364')));
app.route('/allocations/pin').post(asyncHandler(pinAllocationsModule.pinAllocations));
require('./benchmark_test_00366')(app);
app.route('/budgets/settle').post(asyncHandler(settleBudgetsModule.settleBudgets));
app.route('/timesheets/tally').post(asyncHandler(tallyTimesheetsModule.tallyTimesheets));
app.use('/events', require('./benchmark_test_00370'));
app.use('/transfers', require('./benchmark_test_00371'));
app.route('/categories/rate').post(asyncHandler(rateCategoriesModule.rateCategories));
app.route('/appointments/assign').post(asyncHandler(assignAppointmentsModule.assignAppointments));
app.route('/quotes/reopen').post(asyncHandler(reopenQuotes));
app.route('/suppliers/rate').post(asyncHandler(rateSuppliersModule.rateSuppliers));
app.route('/stores/notify').post(asyncHandler(notifyStores));
app.use('/parcels', require('./benchmark_test_00377'));
app.post('/warranties/extend', asyncHandler(require('./benchmark_test_00378')));
app.use('/programs', require('./benchmark_test_00381'));
app.route('/lessons/submit').post(asyncHandler(submitLessons));
app.route('/allocations/finalize').post(asyncHandler(finalizeAllocations));
app.route('/allocations/finalize/draft').post(asyncHandler(storeFinalizeAllocations));
app.route('/campaigns/activate').post(asyncHandler(activateCampaignsModule.activateCampaigns));
app.route('/leads/batch').post(asyncHandler(batchLeadsModule.batchLeads));
app.post('/deliveries/reschedule', asyncHandler(require('./benchmark_test_00388')));
app.route('/customers/reopen').post(asyncHandler(reopenCustomersModule.reopenCustomers));
app.use('/teams', require('./benchmark_test_00390'));
app.route('/inspections/reserve/:id').post(asyncHandler(reserveInspections));
app.route('/installments/close').post(asyncHandler(closeInstallmentsModule.closeInstallments));
app.route('/seasons/reserve').post(asyncHandler(reserveSeasons));
app.post('/rentals/suspend', asyncHandler(require('./benchmark_test_00395')));
app.use('/customers', require('./benchmark_test_00396'));
app.use('/donations', require('./benchmark_test_00399'));
app.route('/reservations/archive').post(asyncHandler(archiveReservations));
app.route('/invoices/plan').post(asyncHandler(planInvoicesModule.planInvoices));
app.route('/contracts/suspend').post(asyncHandler(suspendContractsModule.suspendContracts));
app.use('/leases', require('./benchmark_test_00404'));
app.route('/tours/approve').post(asyncHandler(approveTours));
require('./benchmark_test_00406')(app);
app.post('/vouchers/publish/:id', asyncHandler(require('./benchmark_test_00407')));
app.route('/itineraries/track').post(asyncHandler(trackItineraries));
app.route('/seasons/pause/:id').post(asyncHandler(pauseSeasons));
app.route('/appointments/lock').post(asyncHandler(lockAppointmentsModule.lockAppointments));
app.route('/drivers/pause').post(asyncHandler(pauseDrivers));
app.route('/contacts/cancel').post(asyncHandler(cancelContacts));
app.route('/subscriptions/archive/:id').post(asyncHandler(archiveSubscriptionsModule.archiveSubscriptions));
app.route('/trainings/prioritize').post(asyncHandler(prioritizeTrainingsModule.prioritizeTrainings));
app.route('/clinics/price').post(asyncHandler(priceClinics));
require('./benchmark_test_00417')(app);
app.route('/articles/track').post(asyncHandler(trackArticles));
app.post('/venues/rate', asyncHandler(require('./benchmark_test_00420')));
app.post('/locations/pause', asyncHandler(require('./benchmark_test_00422')));
require('./benchmark_test_00425')(app);
app.use('/kits', require('./benchmark_test_00428'));
app.route('/departments/extend/:id').post(asyncHandler(extendDepartmentsModule.extendDepartments));
app.route('/bids/settle').post(asyncHandler(settleBids));
app.route('/allocations/review').post(asyncHandler(reviewAllocations));
app.post('/patients/archive', asyncHandler(require('./benchmark_test_00434')));
require('./benchmark_test_00436')(app);
app.route('/partners/detail').post(asyncHandler(detailPartnersModule.detailPartners));
app.route('/forecasts/rank').post(asyncHandler(rankForecastsModule.rankForecasts));
app.post('/coupons/prioritize', asyncHandler(require('./benchmark_test_00442')));
app.post('/itineraries/cancel', asyncHandler(require('./benchmark_test_00444').cancelItineraries));
app.route('/locations/show').post(asyncHandler(showLocationsModule.showLocations));
app.use('/estimates', require('./benchmark_test_00449'));
app.post('/transfers/detail/:id', asyncHandler(require('./benchmark_test_00452')));
app.route('/kits/split').post(asyncHandler(splitKits));
require('./benchmark_test_00455')(app);
app.use('/quotes', require('./benchmark_test_00457'));
app.use('/agreements', require('./benchmark_test_00458'));
app.use('/leases', require('./benchmark_test_00460'));
app.post('/vendors/submit/:id', asyncHandler(require('./benchmark_test_00461')));
app.use('/articles', require('./benchmark_test_00463'));
app.use('/balances', require('./benchmark_test_00465'));
app.route('/portfolios/confirm').post(asyncHandler(confirmPortfolios));
app.post('/purchases/split', asyncHandler(require('./benchmark_test_00468').splitPurchases));
app.post('/campaigns/rank', asyncHandler(require('./benchmark_test_00471')));
app.route('/timesheets/duplicate').post(asyncHandler(duplicateTimesheetsModule.duplicateTimesheets));
require('./benchmark_test_00474')(app);
app.route('/suppliers/estimate').post(asyncHandler(estimateSuppliers));
require('./benchmark_test_00477')(app);
app.post('/listings/archive', asyncHandler(require('./benchmark_test_00478')));
app.use('/carts', require('./benchmark_test_00479'));
app.use('/promotions', require('./benchmark_test_00480'));
app.route('/vouchers/restore').post(asyncHandler(restoreVouchersModule.restoreVouchers));
app.post('/transfers/confirm', asyncHandler(require('./benchmark_test_00484').confirmTransfers));
app.use('/coupons', require('./benchmark_test_00486'));
app.use('/terms', require('./benchmark_test_00487'));
app.post('/discounts/extend', asyncHandler(require('./benchmark_test_00488')));
require('./benchmark_test_00490')(app);
app.route('/loans/reschedule').post(asyncHandler(rescheduleLoansModule.rescheduleLoans));
app.post('/leases/tally', asyncHandler(require('./benchmark_test_00494')));
require('./benchmark_test_00495')(app);
app.post('/dispatches/assign', asyncHandler(require('./benchmark_test_00496')));
app.use('/promotions', require('./benchmark_test_00497'));
app.use('/portfolios', require('./benchmark_test_00501'));
app.post('/registrations/lock', asyncHandler(require('./benchmark_test_00502').lockRegistrations));
app.post('/fulfillments/cancel', asyncHandler(require('./benchmark_test_00504')));
app.post('/fulfillments/cancel/draft', asyncHandler(require('./benchmark_test_00504').storeCancelFulfillments));
app.post('/packages/batch', asyncHandler(require('./benchmark_test_00507')));
app.use('/channels', require('./benchmark_test_00508'));
app.use('/payments', require('./benchmark_test_00509'));
app.use('/coupons', require('./benchmark_test_00510'));
app.use('/products', require('./benchmark_test_00511'));
require('./benchmark_test_00512')(app);
app.route('/listings/track').post(asyncHandler(trackListingsModule.trackListings));
require('./benchmark_test_00515')(app);
app.post('/departments/merge', asyncHandler(require('./benchmark_test_00516')));
app.route('/programs/lock').post(asyncHandler(lockProgramsModule.lockPrograms));
app.route('/clinics/estimate').post(asyncHandler(estimateClinics));
require('./benchmark_test_00523')(app);
app.route('/credits/confirm').post(asyncHandler(confirmCredits));
app.route('/guests/notify').post(asyncHandler(notifyGuestsModule.notifyGuests));
app.route('/memberships/assign').post(asyncHandler(assignMemberships));
app.use('/registrations', require('./benchmark_test_00529'));
app.post('/accounts/summarize', asyncHandler(require('./benchmark_test_00532')));
app.route('/batches/approve').post(asyncHandler(approveBatchesModule.approveBatches));
require('./benchmark_test_00534')(app);
app.post('/assets/update', asyncHandler(require('./benchmark_test_00535')));
app.use('/visits', require('./benchmark_test_00538'));
app.post('/suppliers/plan', asyncHandler(require('./benchmark_test_00539')));
require('./benchmark_test_00541')(app);
app.post('/ratings/plan', asyncHandler(require('./benchmark_test_00542').planRatings));
app.post('/tasks/create', asyncHandler(require('./benchmark_test_00543')));
require('./benchmark_test_00545')(app);
app.route('/suppliers/publish').post(asyncHandler(publishSuppliersModule.publishSuppliers));
app.use('/appointments', require('./benchmark_test_00549'));
app.route('/reviews/unlock').post(asyncHandler(unlockReviews));
app.post('/badges/rate', asyncHandler(require('./benchmark_test_00554')));
app.use('/contacts', require('./benchmark_test_00555'));
app.route('/fleets/reconcile').post(asyncHandler(reconcileFleetsModule.reconcileFleets));
app.post('/fulfillments/plan', asyncHandler(require('./benchmark_test_00558')));
app.route('/installments/assign').post(asyncHandler(assignInstallmentsModule.assignInstallments));
app.route('/events/assign/:id').post(asyncHandler(assignEvents));
app.route('/segments/lock').post(asyncHandler(lockSegmentsModule.lockSegments));
require('./benchmark_test_00565')(app);
app.post('/milestones/reopen', asyncHandler(require('./benchmark_test_00566')));
app.use('/credits', require('./benchmark_test_00568'));
app.post('/itineraries/create', asyncHandler(require('./benchmark_test_00571')));
require('./benchmark_test_00572')(app);
app.use('/itineraries', require('./benchmark_test_00576'));
app.post('/benefits/duplicate', asyncHandler(require('./benchmark_test_00579')));
app.route('/benefits/merge').post(asyncHandler(mergeBenefits));
app.route('/benefits/merge/draft').post(asyncHandler(storeMergeBenefits));
app.use('/pickups', require('./benchmark_test_00581'));
app.use('/invoices', require('./benchmark_test_00582'));
app.use('/subscriptions', require('./benchmark_test_00583'));
require('./benchmark_test_00585')(app);
require('./benchmark_test_00586')(app);
app.route('/channels/suspend').post(asyncHandler(suspendChannelsModule.suspendChannels));
require('./benchmark_test_00588')(app);
app.route('/projects/submit').post(asyncHandler(submitProjects));
app.use('/assets', require('./benchmark_test_00590'));
app.post('/credits/list', asyncHandler(require('./benchmark_test_00591')));
app.route('/tasks/submit').post(asyncHandler(submitTasks));
app.use('/surveys', require('./benchmark_test_00596'));
require('./benchmark_test_00597')(app);
app.post('/seasons/unlock', asyncHandler(require('./benchmark_test_00598')));
app.post('/seasons/unlock/draft', asyncHandler(require('./benchmark_test_00598').storeUnlockSeasons));
app.route('/assets/archive').post(asyncHandler(archiveAssets));
app.post('/transfers/hold/:id', asyncHandler(require('./benchmark_test_00600').holdTransfers));
app.use('/categories', require('./benchmark_test_00601'));
require('./benchmark_test_00602')(app);
app.use('/dispatches', require('./benchmark_test_00603'));
require('./benchmark_test_00604')(app);
app.route('/payouts/pin').post(asyncHandler(pinPayouts));
require('./benchmark_test_00607')(app);
require('./benchmark_test_00608')(app);
app.post('/channels/price', asyncHandler(require('./benchmark_test_00609')));
app.post('/jobs/suspend', asyncHandler(require('./benchmark_test_00610')));
app.post('/assets/close', asyncHandler(require('./benchmark_test_00612')));
app.route('/segments/pause').post(asyncHandler(pauseSegments));
require('./benchmark_test_00614')(app);
require('./benchmark_test_00615')(app);
app.route('/lots/merge').post(asyncHandler(mergeLots));
app.route('/memberships/settle').post(asyncHandler(settleMembershipsModule.settleMemberships));
app.route('/itineraries/detail').post(asyncHandler(detailItineraries));
app.route('/enrollments/cancel').post(asyncHandler(cancelEnrollmentsModule.cancelEnrollments));
app.post('/pickups/detail', asyncHandler(require('./benchmark_test_00622')));
require('./benchmark_test_00623')(app);
require('./benchmark_test_00627')(app);
app.use('/packages', require('./benchmark_test_00628'));
app.route('/parcels/rank').post(asyncHandler(rankParcelsModule.rankParcels));
app.route('/tenants/hold').post(asyncHandler(holdTenants));
app.route('/tickets/detail').post(asyncHandler(detailTickets));
app.post('/products/publish', asyncHandler(require('./benchmark_test_00635').publishProducts));
app.route('/customers/show').post(asyncHandler(showCustomers));
require('./benchmark_test_00637')(app);
app.route('/listings/hold').post(asyncHandler(holdListings));
app.post('/rosters/close', asyncHandler(require('./benchmark_test_00641')));
app.post('/vouchers/resume', asyncHandler(require('./benchmark_test_00642')));
require('./benchmark_test_00643')(app);
app.use('/returns', require('./benchmark_test_00644'));
require('./benchmark_test_00645')(app);
app.route('/facilities/reconcile').post(asyncHandler(reconcileFacilities));
app.route('/campaigns/summarize').post(asyncHandler(summarizeCampaigns));
app.use('/itineraries', require('./benchmark_test_00648'));
app.route('/loans/pin').post(asyncHandler(pinLoans));
app.use('/stores', require('./benchmark_test_00650'));
app.use('/tasks', require('./benchmark_test_00653'));
app.post('/pledges/lock', asyncHandler(require('./benchmark_test_00654')));
app.post('/wishlists/close', asyncHandler(require('./benchmark_test_00656')));
require('./benchmark_test_00657')(app);
app.route('/memberships/summarize').post(asyncHandler(summarizeMemberships));
app.route('/refunds/merge').post(asyncHandler(mergeRefunds));
require('./benchmark_test_00661')(app);
app.route('/positions/merge').post(asyncHandler(mergePositions));
app.route('/shifts/summarize').post(asyncHandler(summarizeShifts));
app.use('/leads', require('./benchmark_test_00665'));
app.route('/rentals/merge').post(asyncHandler(mergeRentals));
require('./benchmark_test_00667')(app);
app.use('/appointments', require('./benchmark_test_00668'));
require('./benchmark_test_00670')(app);
require('./benchmark_test_00672')(app);
require('./benchmark_test_00676')(app);
app.use('/projects', require('./benchmark_test_00677'));
app.post('/devices/close', asyncHandler(require('./benchmark_test_00678')));
app.use('/tickets', require('./benchmark_test_00679'));
app.use('/campaigns', require('./benchmark_test_00681'));
app.route('/programs/restore').post(asyncHandler(restoreProgramsModule.restorePrograms));
app.use('/courses', require('./benchmark_test_00684'));
app.route('/articles/reschedule').post(asyncHandler(rescheduleArticlesModule.rescheduleArticles));
app.use('/leads', require('./benchmark_test_00686'));
require('./benchmark_test_00688')(app);
app.post('/surveys/close/:id', asyncHandler(require('./benchmark_test_00689')));
app.use('/deposits', require('./benchmark_test_00690'));
app.use('/milestones', require('./benchmark_test_00691'));
app.route('/kits/prioritize').post(asyncHandler(prioritizeKits));
require('./benchmark_test_00694')(app);
app.route('/purchases/batch').post(asyncHandler(batchPurchasesModule.batchPurchases));
require('./benchmark_test_00696')(app);
app.route('/allocations/submit').post(asyncHandler(submitAllocationsModule.submitAllocations));
app.route('/allocations/submit/draft').post(asyncHandler(submitAllocationsModule.storeSubmitAllocations));
app.use('/claims', require('./benchmark_test_00700'));
require('./benchmark_test_00701')(app);
require('./benchmark_test_00703')(app);
app.route('/prescriptions/resume').post(asyncHandler(resumePrescriptions));
app.use('/payments', require('./benchmark_test_00706'));
app.use('/articles', require('./benchmark_test_00707'));
app.route('/collections/rank').post(asyncHandler(rankCollections));
app.route('/projects/plan').post(asyncHandler(planProjects));
app.route('/surveys/detail').post(asyncHandler(detailSurveys));
app.post('/expenses/settle', asyncHandler(require('./benchmark_test_00715')));
app.route('/tenants/duplicate').post(asyncHandler(duplicateTenants));
app.route('/courses/duplicate').post(asyncHandler(duplicateCoursesModule.duplicateCourses));
app.use('/discounts', require('./benchmark_test_00720'));
app.route('/programs/schedule').post(asyncHandler(scheduleProgramsModule.schedulePrograms));
require('./benchmark_test_00723')(app);
require('./benchmark_test_00724')(app);
app.use('/donations', require('./benchmark_test_00725'));
app.use('/articles', require('./benchmark_test_00727'));
require('./benchmark_test_00728')(app);
app.use('/portfolios', require('./benchmark_test_00731'));
app.route('/invoices/track').post(asyncHandler(trackInvoices));
app.post('/events/schedule', asyncHandler(require('./benchmark_test_00735')));
app.use('/positions', require('./benchmark_test_00736'));
require('./benchmark_test_00737')(app);
app.post('/carriers/show', asyncHandler(require('./benchmark_test_00738').showCarriers));
app.post('/carriers/show/draft', asyncHandler(require('./benchmark_test_00738').storeShowCarriers));
app.use('/receipts', require('./benchmark_test_00740'));
require('./benchmark_test_00742')(app);
app.use('/channels', require('./benchmark_test_00743'));
require('./benchmark_test_00744')(app);
app.post('/channels/update', asyncHandler(require('./benchmark_test_00751')));
app.post('/rewards/transfer', asyncHandler(require('./benchmark_test_00752')));
require('./benchmark_test_00754')(app);
app.post('/parcels/list', asyncHandler(require('./benchmark_test_00755')));
require('./benchmark_test_00756')(app);
require('./benchmark_test_00757')(app);
app.use('/inspections', require('./benchmark_test_00758'));
app.use('/visits', require('./benchmark_test_00759'));
require('./benchmark_test_00762')(app);
require('./benchmark_test_00763')(app);
require('./benchmark_test_00764')(app);
app.post('/vendors/archive', asyncHandler(require('./benchmark_test_00766')));
app.route('/credits/review').post(asyncHandler(reviewCredits));
app.use('/timesheets', require('./benchmark_test_00768'));
require('./benchmark_test_00770')(app);
app.post('/categories/close', asyncHandler(require('./benchmark_test_00773')));
app.route('/dispatches/suspend').post(asyncHandler(suspendDispatchesModule.suspendDispatches));
app.post('/suppliers/activate', asyncHandler(require('./benchmark_test_00779')));
app.use('/bookings', require('./benchmark_test_00780'));
app.post('/vehicles/restore', asyncHandler(require('./benchmark_test_00783')));
app.post('/tickets/archive', asyncHandler(require('./benchmark_test_00785')));
app.use('/shifts', require('./benchmark_test_00786'));
require('./benchmark_test_00788')(app);
app.route('/partners/rate').post(asyncHandler(ratePartners));
require('./benchmark_test_00793')(app);
require('./benchmark_test_00794')(app);
require('./benchmark_test_00795')(app);
app.post('/campaigns/track', asyncHandler(require('./benchmark_test_00796')));
app.post('/estimates/plan', asyncHandler(require('./benchmark_test_00797')));
app.route('/terms/confirm').post(asyncHandler(confirmTerms));
app.post('/transfers/duplicate', asyncHandler(require('./benchmark_test_00799')));
require('./benchmark_test_00800')(app);
app.use('/deliveries', require('./benchmark_test_00801'));
app.use('/estimates', require('./benchmark_test_00802'));
app.route('/payouts/price').post(asyncHandler(pricePayouts));
app.use('/credits', require('./benchmark_test_00813'));
app.use('/wishlists', require('./benchmark_test_00815'));
app.route('/branches/lock').post(asyncHandler(lockBranches));
app.post('/pickups/prioritize', asyncHandler(require('./benchmark_test_00818').prioritizePickups));
app.use('/grants', require('./benchmark_test_00820'));
app.use('/payments', require('./benchmark_test_00821'));
app.route('/transfers/publish').post(asyncHandler(publishTransfers));
app.route('/warranties/batch/:id').post(asyncHandler(batchWarranties));
app.route('/payouts/track').post(asyncHandler(trackPayouts));
require('./benchmark_test_00828')(app);
const routeTable = [
  { path: '/fleets/extend', handler: extendFleetsModule.extendFleets },
  { path: '/deposits/approve/:id', handler: approveDepositsModule.approveDeposits },
  { path: '/timesheets/pause', handler: pauseTimesheetsModule.pauseTimesheets },
  { path: '/addresses/prioritize', handler: prioritizeAddressesModule.prioritizeAddresses },
  { path: '/leases/schedule', handler: scheduleLeasesModule.scheduleLeases },
  { path: '/prices/finalize', handler: finalizePricesModule.finalizePrices },
  { path: '/partners/reopen', handler: reopenPartnersModule.reopenPartners },
  { path: '/trips/reserve', handler: reserveTripsModule.reserveTrips },
  { path: '/segments/reopen', handler: reopenSegmentsModule.reopenSegments },
  { path: '/categories/reassign', handler: reassignCategoriesModule.reassignCategories },
  { path: '/vouchers/approve', handler: approveVouchersModule.approveVouchers },
  { path: '/fleets/pause', handler: pauseFleetsModule.pauseFleets },
  { path: '/estimates/confirm', handler: confirmEstimatesModule.confirmEstimates },
  { path: '/timesheets/transfer', handler: transferTimesheetsModule.transferTimesheets },
  { path: '/shifts/reschedule', handler: rescheduleShiftsModule.rescheduleShifts },
  { path: '/allocations/suspend', handler: suspendAllocationsModule.suspendAllocations },
  { path: '/categories/finalize', handler: finalizeCategoriesModule.finalizeCategories },
  { path: '/products/assign', handler: assignProductsModule.assignProducts },
  { path: '/wishlists/tally', handler: tallyWishlistsModule.tallyWishlists },
  { path: '/bookings/review', handler: reviewBookingsModule.reviewBookings },
  { path: '/visits/plan', handler: planVisitsModule.planVisits },
  { path: '/partners/approve', handler: approvePartnersModule.approvePartners },
  { path: '/shifts/cancel', handler: cancelShiftsModule.cancelShifts },
  { path: '/credits/duplicate/:id', handler: duplicateCreditsModule.duplicateCredits },
  { path: '/visits/duplicate', handler: duplicateVisitsModule.duplicateVisits },
  { path: '/leads/split/:id', handler: splitLeadsModule.splitLeads },
  { path: '/returns/confirm', handler: confirmReturnsModule.confirmReturns },
  { path: '/carts/close', handler: closeCartsModule.closeCarts },
  { path: '/warranties/update', handler: updateWarrantiesModule.updateWarranties },
  { path: '/packages/detail', handler: detailPackagesModule.detailPackages },
  { path: '/benefits/close', handler: closeBenefitsModule.closeBenefits },
  { path: '/tours/resume', handler: resumeToursModule.resumeTours },
  { path: '/warranties/unlock', handler: unlockWarrantiesModule.unlockWarranties },
  { path: '/grants/duplicate/:id', handler: duplicateGrantsModule.duplicateGrants },
  { path: '/tasks/pause', handler: pauseTasksModule.pauseTasks },
  { path: '/allocations/unlock', handler: unlockAllocationsModule.unlockAllocations },
  { path: '/estimates/resume', handler: resumeEstimatesModule.resumeEstimates },
  { path: '/contacts/hold', handler: holdContactsModule.holdContacts },
  { path: '/leads/notify', handler: notifyLeadsModule.notifyLeads },
  { path: '/deliveries/reconcile/:id', handler: reconcileDeliveriesModule.reconcileDeliveries },
  { path: '/lots/unlock', handler: unlockLotsModule.unlockLots },
  { path: '/addresses/list', handler: listAddressesModule.listAddresses },
  { path: '/timesheets/price', handler: priceTimesheetsModule.priceTimesheets },
  { path: '/orders/assign', handler: assignOrdersModule.assignOrders },
  { path: '/rentals/close', handler: closeRentalsModule.closeRentals },
  { path: '/rentals/close/draft', handler: closeRentalsModule.storeCloseRentals },
  { path: '/categories/detail', handler: detailCategoriesModule.detailCategories },
  { path: '/plans/duplicate', handler: duplicatePlansModule.duplicatePlans },
  { path: '/plans/confirm', handler: confirmPlansModule.confirmPlans },
  { path: '/teams/schedule', handler: scheduleTeamsModule.scheduleTeams },
  { path: '/tenants/settle', handler: settleTenantsModule.settleTenants },
  { path: '/locations/estimate', handler: estimateLocationsModule.estimateLocations },
  { path: '/credits/rate', handler: rateCreditsModule.rateCredits },
  { path: '/teams/assign', handler: assignTeamsModule.assignTeams },
  { path: '/fleets/duplicate', handler: duplicateFleetsModule.duplicateFleets },
  { path: '/reservations/hold', handler: holdReservationsModule.holdReservations },
  { path: '/timesheets/review', handler: reviewTimesheetsModule.reviewTimesheets },
  { path: '/shipments/prioritize', handler: prioritizeShipmentsModule.prioritizeShipments },
  { path: '/categories/prioritize', handler: prioritizeCategoriesModule.prioritizeCategories },
  { path: '/memberships/finalize', handler: finalizeMembershipsModule.finalizeMemberships },
  { path: '/channels/plan', handler: planChannelsModule.planChannels },
  { path: '/deliveries/schedule', handler: scheduleDeliveriesModule.scheduleDeliveries },
  { path: '/articles/detail', handler: detailArticlesModule.detailArticles },
  { path: '/articles/lock', handler: lockArticlesModule.lockArticles },
  { path: '/stores/extend/:id', handler: extendStoresModule.extendStores },
  { path: '/seasons/cancel', handler: cancelSeasonsModule.cancelSeasons },
  { path: '/dispatches/summarize', handler: summarizeDispatchesModule.summarizeDispatches },
  { path: '/drivers/confirm', handler: confirmDriversModule.confirmDrivers },
  { path: '/prescriptions/reopen/:id', handler: reopenPrescriptionsModule.reopenPrescriptions },
  { path: '/addresses/price', handler: priceAddressesModule.priceAddresses },
  { path: '/partners/plan', handler: planPartnersModule.planPartners },
  { path: '/shifts/track', handler: trackShiftsModule.trackShifts },
  { path: '/orders/hold', handler: holdOrdersModule.holdOrders },
  { path: '/orders/hold/draft', handler: holdOrdersModule.storeHoldOrders },
  { path: '/contacts/duplicate', handler: duplicateContactsModule.duplicateContacts },
  { path: '/shipments/tally', handler: tallyShipmentsModule.tallyShipments },
  { path: '/surveys/price', handler: priceSurveysModule.priceSurveys },
  { path: '/registrations/restore', handler: restoreRegistrationsModule.restoreRegistrations },
  { path: '/carriers/batch', handler: batchCarriersModule.batchCarriers },
  { path: '/badges/unlock', handler: unlockBadgesModule.unlockBadges },
  { path: '/coupons/create', handler: createCouponsModule.createCoupons },
  { path: '/registrations/reserve', handler: reserveRegistrationsModule.reserveRegistrations },
  { path: '/vehicles/hold', handler: holdVehiclesModule.holdVehicles },
  { path: '/devices/unlock', handler: unlockDevicesModule.unlockDevices },
  { path: '/prescriptions/prioritize', handler: prioritizePrescriptionsModule.prioritizePrescriptions },
  { path: '/carts/reserve', handler: reserveCartsModule.reserveCarts },
  { path: '/deposits/publish', handler: publishDepositsModule.publishDeposits },
  { path: '/grants/tally', handler: tallyGrantsModule.tallyGrants },
  { path: '/surveys/publish', handler: publishSurveysModule.publishSurveys },
  { path: '/periods/rank', handler: rankPeriodsModule.rankPeriods },
  { path: '/visits/estimate', handler: estimateVisitsModule.estimateVisits },
  { path: '/shifts/plan', handler: planShiftsModule.planShifts },
  { path: '/periods/reconcile', handler: reconcilePeriodsModule.reconcilePeriods },
  { path: '/leads/reopen', handler: reopenLeadsModule.reopenLeads },
  { path: '/guests/archive', handler: archiveGuestsModule.archiveGuests },
  { path: '/payouts/cancel', handler: cancelPayoutsModule.cancelPayouts },
  { path: '/surveys/show', handler: showSurveysModule.showSurveys },
  { path: '/invoices/detail', handler: detailInvoicesModule.detailInvoices },
  { path: '/tenants/reschedule', handler: rescheduleTenantsModule.rescheduleTenants },
  { path: '/memberships/transfer', handler: transferMembershipsModule.transferMemberships },
  { path: '/contracts/plan', handler: planContractsModule.planContracts },
  { path: '/ratings/pause', handler: pauseRatingsModule.pauseRatings },
  { path: '/suppliers/archive', handler: archiveSuppliersModule.archiveSuppliers },
  { path: '/loans/show', handler: showLoansModule.showLoans },
  { path: '/wishlists/approve', handler: approveWishlistsModule.approveWishlists },
  { path: '/lessons/transfer', handler: transferLessonsModule.transferLessons },
  { path: '/lessons/transfer/draft', handler: transferLessonsModule.storeTransferLessons },
  { path: '/proposals/duplicate', handler: duplicateProposalsModule.duplicateProposals },
  { path: '/projects/pause', handler: pauseProjectsModule.pauseProjects },
  { path: '/enrollments/list', handler: listEnrollmentsModule.listEnrollments },
  { path: '/contacts/list', handler: listContactsModule.listContacts },
  { path: '/lessons/show', handler: showLessonsModule.showLessons },
  { path: '/contracts/estimate', handler: estimateContractsModule.estimateContracts },
  { path: '/contracts/estimate/draft', handler: estimateContractsModule.storeEstimateContracts },
  { path: '/reservations/create', handler: createReservationsModule.createReservations },
  { path: '/expenses/reopen', handler: reopenExpensesModule.reopenExpenses },
  { path: '/units/review', handler: reviewUnitsModule.reviewUnits },
  { path: '/units/review/draft', handler: reviewUnitsModule.storeReviewUnits },
  { path: '/warranties/settle', handler: settleWarrantiesModule.settleWarranties },
  { path: '/balances/archive', handler: archiveBalancesModule.archiveBalances },
  { path: '/jobs/estimate', handler: estimateJobsModule.estimateJobs },
  { path: '/units/plan', handler: planUnitsModule.planUnits },
  { path: '/articles/tally', handler: tallyArticlesModule.tallyArticles },
  { path: '/transfers/reserve', handler: reserveTransfersModule.reserveTransfers },
  { path: '/vendors/finalize', handler: finalizeVendorsModule.finalizeVendors },
  { path: '/promotions/rate', handler: ratePromotionsModule.ratePromotions },
  { path: '/clinics/hold', handler: holdClinicsModule.holdClinics },
  { path: '/projects/track', handler: trackProjectsModule.trackProjects },
  { path: '/budgets/reassign', handler: reassignBudgetsModule.reassignBudgets },
  { path: '/payments/publish', handler: publishPaymentsModule.publishPayments },
  { path: '/guests/split', handler: splitGuestsModule.splitGuests },
  { path: '/periods/archive', handler: archivePeriodsModule.archivePeriods },
  { path: '/locations/plan', handler: planLocationsModule.planLocations },
  { path: '/reservations/rate', handler: rateReservationsModule.rateReservations },
  { path: '/payouts/suspend', handler: suspendPayoutsModule.suspendPayouts },
  { path: '/pickups/review/:id', handler: reviewPickupsModule.reviewPickups },
  { path: '/workorders/rate', handler: rateWorkordersModule.rateWorkorders },
  { path: '/workorders/rate/draft', handler: rateWorkordersModule.storeRateWorkorders },
  { path: '/products/summarize', handler: summarizeProductsModule.summarizeProducts },
  { path: '/venues/summarize', handler: summarizeVenuesModule.summarizeVenues },
  { path: '/segments/batch', handler: batchSegmentsModule.batchSegments },
  { path: '/segments/batch/draft', handler: batchSegmentsModule.storeBatchSegments },
  { path: '/contracts/reassign', handler: reassignContractsModule.reassignContracts },
  { path: '/packages/review', handler: reviewPackagesModule.reviewPackages },
  { path: '/listings/duplicate', handler: duplicateListingsModule.duplicateListings },
  { path: '/segments/cancel', handler: cancelSegmentsModule.cancelSegments },
  { path: '/enrollments/prioritize', handler: prioritizeEnrollmentsModule.prioritizeEnrollments },
  { path: '/quotes/publish', handler: publishQuotesModule.publishQuotes },
  { path: '/quotes/publish/draft', handler: publishQuotesModule.storePublishQuotes },
  { path: '/quotes/activate', handler: activateQuotesModule.activateQuotes },
];
for (const route of routeTable) {
  app.post(route.path, asyncHandler(route.handler));
}
app.use(require('./router_1'));
app.use(require('./router_2'));
app.use(require('./router_3'));
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({ error: status < 500 ? 'invalid request' : 'internal' });
});
module.exports = app;
