const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const transferKitsModule = require('./benchmark_test_00001');
const { reviewUnits } = require('./benchmark_test_00007');
const { lockVisits } = require('./benchmark_test_00010');
const cancelTrainingsModule = require('./benchmark_test_00013');
const { notifyParcels } = require('./benchmark_test_00016');
const { trackTrips } = require('./benchmark_test_00019');
const { resumePrescriptions } = require('./benchmark_test_00021');
const { estimateAgreements } = require('./benchmark_test_00022');
const cancelPortfoliosModule = require('./benchmark_test_00023');
const listDepositsModule = require('./benchmark_test_00026');
const { schedulePrograms } = require('./benchmark_test_00029');
const createPlansModule = require('./benchmark_test_00032');
const trackCategoriesModule = require('./benchmark_test_00038');
const { scheduleDrivers } = require('./benchmark_test_00041');
const priceWarrantiesModule = require('./benchmark_test_00043');
const reserveKitsModule = require('./benchmark_test_00046');
const estimateProductsModule = require('./benchmark_test_00047');
const { reassignContracts } = require('./benchmark_test_00048');
const createPricesModule = require('./benchmark_test_00049');
const { reconcileClaims, storeReconcileClaims } = require('./benchmark_test_00050');
const { finalizeFulfillments } = require('./benchmark_test_00052');
const tallyTenantsModule = require('./benchmark_test_00053');
const transferCoursesModule = require('./benchmark_test_00054');
const { archiveTerms } = require('./benchmark_test_00059');
const updateTripsModule = require('./benchmark_test_00060');
const { trackPickups } = require('./benchmark_test_00065');
const { prioritizeClaims } = require('./benchmark_test_00066');
const suspendPositionsModule = require('./benchmark_test_00067');
const { reassignLeads } = require('./benchmark_test_00068');
const finalizePledgesModule = require('./benchmark_test_00069');
const { transferPeriods } = require('./benchmark_test_00070');
const batchFulfillmentsModule = require('./benchmark_test_00071');
const tallyShipmentsModule = require('./benchmark_test_00073');
const confirmBranchesModule = require('./benchmark_test_00076');
const { planShifts } = require('./benchmark_test_00081');
const { reviewPlans } = require('./benchmark_test_00085');
const { lockSubscriptions } = require('./benchmark_test_00092');
const unlockCustomersModule = require('./benchmark_test_00094');
const resumeInstallmentsModule = require('./benchmark_test_00095');
const { mergeTransfers } = require('./benchmark_test_00099');
const resumePaymentsModule = require('./benchmark_test_00101');
const reassignEventsModule = require('./benchmark_test_00102');
const lockPatientsModule = require('./benchmark_test_00103');
const { resumePayouts } = require('./benchmark_test_00104');
const submitBranchesModule = require('./benchmark_test_00106');
const reviewDepartmentsModule = require('./benchmark_test_00118');
const activateContactsModule = require('./benchmark_test_00120');
const updateBalancesModule = require('./benchmark_test_00121');
const { priceDeposits } = require('./benchmark_test_00123');
const settleRefundsModule = require('./benchmark_test_00124');
const estimateClaimsModule = require('./benchmark_test_00127');
const splitProjectsModule = require('./benchmark_test_00128');
const estimateRegistrationsModule = require('./benchmark_test_00130');
const listInstallmentsModule = require('./benchmark_test_00131');
const { closeChannels } = require('./benchmark_test_00135');
const { updateAppointments } = require('./benchmark_test_00140');
const { rateTrips } = require('./benchmark_test_00144');
const { duplicateStores } = require('./benchmark_test_00145');
const rateWarrantiesModule = require('./benchmark_test_00146');
const { splitVouchers } = require('./benchmark_test_00147');
const { rankBudgets } = require('./benchmark_test_00150');
const unlockMembershipsModule = require('./benchmark_test_00151');
const rateForecastsModule = require('./benchmark_test_00154');
const { splitBids } = require('./benchmark_test_00156');
const trackPurchasesModule = require('./benchmark_test_00157');
const transferTeamsModule = require('./benchmark_test_00160');
const { transferExpenses } = require('./benchmark_test_00163');
const { pinRosters } = require('./benchmark_test_00164');
const { updateDispatches } = require('./benchmark_test_00167');
const estimateBookingsModule = require('./benchmark_test_00168');
const planCarriersModule = require('./benchmark_test_00171');
const planWorkordersModule = require('./benchmark_test_00174');
const { pinVouchers } = require('./benchmark_test_00175');
const tallyProjectsModule = require('./benchmark_test_00177');
const { lockDonations } = require('./benchmark_test_00178');
const scheduleLessonsModule = require('./benchmark_test_00181');
const rankWarehousesModule = require('./benchmark_test_00182');
const planVendorsModule = require('./benchmark_test_00183');
const submitAssetsModule = require('./benchmark_test_00185');
const summarizeItinerariesModule = require('./benchmark_test_00187');
const { finalizeLots } = require('./benchmark_test_00189');
const { detailBids } = require('./benchmark_test_00196');
const { duplicateTeams } = require('./benchmark_test_00198');
const tallyTermsModule = require('./benchmark_test_00199');
const summarizeExpensesModule = require('./benchmark_test_00202');
const rateContractsModule = require('./benchmark_test_00207');
const { estimateDepartments } = require('./benchmark_test_00209');
const pauseVendorsModule = require('./benchmark_test_00217');
const { planBatches } = require('./benchmark_test_00218');
const { detailItineraries } = require('./benchmark_test_00222');
const activateCoursesModule = require('./benchmark_test_00224');
const restoreSurveysModule = require('./benchmark_test_00227');
const suspendShipmentsModule = require('./benchmark_test_00228');
const approveDepositsModule = require('./benchmark_test_00234');
const lockVehiclesModule = require('./benchmark_test_00235');
const splitRefundsModule = require('./benchmark_test_00237');
const reassignVisitsModule = require('./benchmark_test_00242');
const batchRatingsModule = require('./benchmark_test_00245');
const { activateEnrollments } = require('./benchmark_test_00246');
const { planKits } = require('./benchmark_test_00247');
const approveTeamsModule = require('./benchmark_test_00250');
const transferRentalsModule = require('./benchmark_test_00251');
const splitCouponsModule = require('./benchmark_test_00254');
const summarizeProjectsModule = require('./benchmark_test_00257');
const { reviewTenants } = require('./benchmark_test_00260');
const lockTasksModule = require('./benchmark_test_00261');
const pauseQuotesModule = require('./benchmark_test_00267');
const lockShiftsModule = require('./benchmark_test_00269');
const { trackShipments } = require('./benchmark_test_00271');
const activateTransfersModule = require('./benchmark_test_00273');
const finalizeContractsModule = require('./benchmark_test_00279');
const activatePlansModule = require('./benchmark_test_00282');
const summarizeBadgesModule = require('./benchmark_test_00283');
const lockTripsModule = require('./benchmark_test_00285');
const { activateTasks } = require('./benchmark_test_00286');
const { pauseJobs } = require('./benchmark_test_00291');
const pauseShipmentsModule = require('./benchmark_test_00299');
const { submitWarranties } = require('./benchmark_test_00300');
const { priceTrips } = require('./benchmark_test_00301');
const summarizeAgreementsModule = require('./benchmark_test_00302');
const finalizeSubscriptionsModule = require('./benchmark_test_00303');
const trackShiftsModule = require('./benchmark_test_00305');
const priceExpensesModule = require('./benchmark_test_00312');
const closeParcelsModule = require('./benchmark_test_00315');
const updateVendorsModule = require('./benchmark_test_00319');
const { mergeLeases } = require('./benchmark_test_00320');
const { planMenus } = require('./benchmark_test_00321');
const holdRentalsModule = require('./benchmark_test_00322');
const activateRostersModule = require('./benchmark_test_00323');
const updateDeliveriesModule = require('./benchmark_test_00324');
const batchVenuesModule = require('./benchmark_test_00328');
const settleRegistrationsModule = require('./benchmark_test_00331');
const reassignAgreementsModule = require('./benchmark_test_00332');
const detailOrdersModule = require('./benchmark_test_00334');
const tallyRentalsModule = require('./benchmark_test_00339');
const pinReviewsModule = require('./benchmark_test_00343');
const listFleetsModule = require('./benchmark_test_00346');
const reserveRefundsModule = require('./benchmark_test_00349');
const { approveMilestones } = require('./benchmark_test_00352');
const resumePickupsModule = require('./benchmark_test_00360');
const reassignQuotesModule = require('./benchmark_test_00361');
const scheduleReturnsModule = require('./benchmark_test_00368');
const unlockReviewsModule = require('./benchmark_test_00371');
const { transferMilestones } = require('./benchmark_test_00374');
const { finalizeInstallments } = require('./benchmark_test_00376');
const pauseBudgetsModule = require('./benchmark_test_00377');
const holdContactsModule = require('./benchmark_test_00378');
const batchQuotesModule = require('./benchmark_test_00379');
const settleTenantsModule = require('./benchmark_test_00380');
const suspendMembershipsModule = require('./benchmark_test_00381');
const createInvoicesModule = require('./benchmark_test_00382');
const estimateSurveysModule = require('./benchmark_test_00383');
const reviewSuppliersModule = require('./benchmark_test_00386');
const restoreCampaignsModule = require('./benchmark_test_00388');
const { assignAddresses } = require('./benchmark_test_00391');
const { listAccounts } = require('./benchmark_test_00395');
const assignTeamsModule = require('./benchmark_test_00396');
const { createTeams } = require('./benchmark_test_00398');
const publishPositionsModule = require('./benchmark_test_00400');
const transferBatchesModule = require('./benchmark_test_00402');
const { extendEvents } = require('./benchmark_test_00404');
const pricePickupsModule = require('./benchmark_test_00405');
const publishTicketsModule = require('./benchmark_test_00407');
const submitSeasonsModule = require('./benchmark_test_00410');
const holdQuotesModule = require('./benchmark_test_00413');
const notifySuppliersModule = require('./benchmark_test_00416');
const detailTimesheetsModule = require('./benchmark_test_00417');
const splitAssetsModule = require('./benchmark_test_00423');
const closeContactsModule = require('./benchmark_test_00424');
const closeWorkordersModule = require('./benchmark_test_00431');
const rankForecastsModule = require('./benchmark_test_00433');
const assignTenantsModule = require('./benchmark_test_00446');
const reserveVouchersModule = require('./benchmark_test_00450');
const summarizePayoutsModule = require('./benchmark_test_00454');
const publishClaimsModule = require('./benchmark_test_00455');
const duplicateBranchesModule = require('./benchmark_test_00460');
const { reconcileReviews } = require('./benchmark_test_00463');
const settleBenefitsModule = require('./benchmark_test_00465');
const { publishChannels } = require('./benchmark_test_00467');
const { mergePackages } = require('./benchmark_test_00468');
const cancelReviewsModule = require('./benchmark_test_00469');
const reassignBranchesModule = require('./benchmark_test_00472');
const activateAgreementsModule = require('./benchmark_test_00476');
const { rateBenefits, storeRateBenefits } = require('./benchmark_test_00481');
const { closePrescriptions } = require('./benchmark_test_00489');
const closeBookingsModule = require('./benchmark_test_00490');
const showAddressesModule = require('./benchmark_test_00491');
const { trackLoans } = require('./benchmark_test_00492');
const createCartsModule = require('./benchmark_test_00496');
const { transferReceipts } = require('./benchmark_test_00497');
const extendAllocationsModule = require('./benchmark_test_00501');
const scheduleRegistrationsModule = require('./benchmark_test_00504');
const closeEnrollmentsModule = require('./benchmark_test_00505');
const unlockBalancesModule = require('./benchmark_test_00507');
const duplicateVouchersModule = require('./benchmark_test_00510');
const updateStoresModule = require('./benchmark_test_00512');
const batchArticlesModule = require('./benchmark_test_00513');
const { reviewGrants } = require('./benchmark_test_00515');
const createFulfillmentsModule = require('./benchmark_test_00517');
const prioritizeRegistrationsModule = require('./benchmark_test_00519');
const submitRewardsModule = require('./benchmark_test_00520');
const createDevicesModule = require('./benchmark_test_00522');
const listWarrantiesModule = require('./benchmark_test_00524');
const rankPatientsModule = require('./benchmark_test_00528');
const { splitRegistrations } = require('./benchmark_test_00542');
const { suspendLots } = require('./benchmark_test_00549');
const activatePortfoliosModule = require('./benchmark_test_00552');
const estimateWishlistsModule = require('./benchmark_test_00553');
const transferListingsModule = require('./benchmark_test_00557');
const { rateLocations } = require('./benchmark_test_00559');
const { rankDeliveries } = require('./benchmark_test_00564');
const approvePledgesModule = require('./benchmark_test_00574');
const rescheduleInvoicesModule = require('./benchmark_test_00581');
const cancelMilestonesModule = require('./benchmark_test_00589');
const { archiveDeliveries } = require('./benchmark_test_00592');
const { assignWishlists } = require('./benchmark_test_00598');
const { unlockWishlists } = require('./benchmark_test_00601');
const archiveLeadsModule = require('./benchmark_test_00604');
const assignExpensesModule = require('./benchmark_test_00605');
const planTripsModule = require('./benchmark_test_00606');
const trackAddressesModule = require('./benchmark_test_00607');
const { tallyBatches } = require('./benchmark_test_00609');
const reviewLeadsModule = require('./benchmark_test_00611');
const reopenPayoutsModule = require('./benchmark_test_00612');
const { settleAddresses } = require('./benchmark_test_00618');
const tallyDiscountsModule = require('./benchmark_test_00619');
const { cancelRentals } = require('./benchmark_test_00622');
const reviewAccountsModule = require('./benchmark_test_00623');
const { rankKits } = require('./benchmark_test_00624');
const { approveLessons } = require('./benchmark_test_00625');
const closeOrdersModule = require('./benchmark_test_00629');
const { tallyReceipts } = require('./benchmark_test_00633');
const activateReviewsModule = require('./benchmark_test_00639');
const createProjectsModule = require('./benchmark_test_00640');
const { reopenQuotes } = require('./benchmark_test_00647');
const { extendKits } = require('./benchmark_test_00653');
const { restoreCredits } = require('./benchmark_test_00654');
const { reassignForecasts } = require('./benchmark_test_00657');
const notifyBadgesModule = require('./benchmark_test_00658');
const restoreFulfillmentsModule = require('./benchmark_test_00667');
const activateTenantsModule = require('./benchmark_test_00674');
const settleEnrollmentsModule = require('./benchmark_test_00675');
const { activateProjects } = require('./benchmark_test_00680');
const { reopenKits } = require('./benchmark_test_00682');
const reopenClaimsModule = require('./benchmark_test_00684');
const pauseListingsModule = require('./benchmark_test_00690');
const { publishTeams } = require('./benchmark_test_00703');
const finalizeCustomersModule = require('./benchmark_test_00704');
const archiveTripsModule = require('./benchmark_test_00707');
const rescheduleMilestonesModule = require('./benchmark_test_00708');
const approveShiftsModule = require('./benchmark_test_00711');
const { rankTours } = require('./benchmark_test_00713');
const notifyDepositsModule = require('./benchmark_test_00715');
const scheduleCreditsModule = require('./benchmark_test_00718');
const duplicateInvoicesModule = require('./benchmark_test_00721');
const pinProposalsModule = require('./benchmark_test_00722');
const { reassignFulfillments } = require('./benchmark_test_00730');
const scheduleCategoriesModule = require('./benchmark_test_00733');
const { planPrescriptions } = require('./benchmark_test_00734');
const rescheduleCouponsModule = require('./benchmark_test_00736');
const assignRostersModule = require('./benchmark_test_00738');
const rescheduleLoansModule = require('./benchmark_test_00742');
const { rescheduleLeads } = require('./benchmark_test_00745');
const assignLocationsModule = require('./benchmark_test_00748');
const confirmReservationsModule = require('./benchmark_test_00750');
const reviewSubscriptionsModule = require('./benchmark_test_00751');
const updateSegmentsModule = require('./benchmark_test_00755');
const createContactsModule = require('./benchmark_test_00756');
const splitAllocationsModule = require('./benchmark_test_00757');
const { confirmEstimates } = require('./benchmark_test_00758');
const extendPricesModule = require('./benchmark_test_00760');
const approveLoansModule = require('./benchmark_test_00763');
const { approveTickets } = require('./benchmark_test_00768');
const reconcileWarrantiesModule = require('./benchmark_test_00770');
const { settleFulfillments } = require('./benchmark_test_00781');
const holdSubscriptionsModule = require('./benchmark_test_00784');
const updateClinicsModule = require('./benchmark_test_00786');
const { detailTerms } = require('./benchmark_test_00787');
const { notifyVisits } = require('./benchmark_test_00788');
const updateCustomersModule = require('./benchmark_test_00789');
const { mergeDrivers } = require('./benchmark_test_00796');
const confirmShiftsModule = require('./benchmark_test_00797');
const finalizeJobsModule = require('./benchmark_test_00803');
const { duplicateAppointments } = require('./benchmark_test_00804');
const { notifyMenus } = require('./benchmark_test_00808');
const createGrantsModule = require('./benchmark_test_00809');
const extendReservationsModule = require('./benchmark_test_00814');
const { batchPrograms } = require('./benchmark_test_00825');
const { reconcileRentals } = require('./benchmark_test_00827');
const { tallyKits } = require('./benchmark_test_00828');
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
app.post('/events/create', asyncHandler(require('./benchmark_test_00002')));
app.post('/trainings/reconcile', asyncHandler(require('./benchmark_test_00003')));
app.use('/warehouses', require('./benchmark_test_00005'));
app.use('/channels', require('./benchmark_test_00006'));
app.route('/units/review').post(asyncHandler(reviewUnits));
require('./benchmark_test_00008')(app);
app.use('/estimates', require('./benchmark_test_00009'));
app.route('/visits/lock').post(asyncHandler(lockVisits));
app.use('/prescriptions', require('./benchmark_test_00012'));
app.route('/trainings/cancel').post(asyncHandler(cancelTrainingsModule.cancelTrainings));
app.use('/benefits', require('./benchmark_test_00014'));
app.post('/refunds/prioritize', asyncHandler(require('./benchmark_test_00015')));
app.route('/parcels/notify/:id').post(asyncHandler(notifyParcels));
app.use('/bids', require('./benchmark_test_00017'));
require('./benchmark_test_00018')(app);
app.route('/trips/track').post(asyncHandler(trackTrips));
app.route('/prescriptions/resume').post(asyncHandler(resumePrescriptions));
app.route('/agreements/estimate').post(asyncHandler(estimateAgreements));
app.use('/bookings', require('./benchmark_test_00024'));
app.use('/rentals', require('./benchmark_test_00025'));
app.route('/deposits/list').post(asyncHandler(listDepositsModule.listDeposits));
app.post('/contracts/lock', asyncHandler(require('./benchmark_test_00027').lockContracts));
app.route('/programs/schedule').post(asyncHandler(schedulePrograms));
app.post('/surveys/notify', asyncHandler(require('./benchmark_test_00031').notifySurveys));
app.use('/courses', require('./benchmark_test_00033'));
app.use('/periods', require('./benchmark_test_00034'));
require('./benchmark_test_00035')(app);
app.use('/categories', require('./benchmark_test_00036'));
app.use('/lessons', require('./benchmark_test_00037'));
app.use('/venues', require('./benchmark_test_00039'));
app.post('/departments/unlock', asyncHandler(require('./benchmark_test_00040')));
app.route('/drivers/schedule').post(asyncHandler(scheduleDrivers));
require('./benchmark_test_00042')(app);
app.route('/warranties/price').post(asyncHandler(priceWarrantiesModule.priceWarranties));
require('./benchmark_test_00044')(app);
app.use('/dispatches', require('./benchmark_test_00045'));
app.route('/kits/reserve').post(asyncHandler(reserveKitsModule.reserveKits));
app.route('/products/estimate').post(asyncHandler(estimateProductsModule.estimateProducts));
app.route('/contracts/reassign/:id').post(asyncHandler(reassignContracts));
app.route('/prices/create').post(asyncHandler(createPricesModule.createPrices));
app.route('/claims/reconcile').post(asyncHandler(reconcileClaims));
app.route('/claims/reconcile/draft').post(asyncHandler(storeReconcileClaims));
app.post('/transfers/assign', asyncHandler(require('./benchmark_test_00051').assignTransfers));
app.route('/fulfillments/finalize').post(asyncHandler(finalizeFulfillments));
app.route('/courses/transfer').post(asyncHandler(transferCoursesModule.transferCourses));
app.use('/trips', require('./benchmark_test_00055'));
app.post('/itineraries/activate', asyncHandler(require('./benchmark_test_00056').activateItineraries));
app.use('/badges', require('./benchmark_test_00057'));
app.use('/wishlists', require('./benchmark_test_00058'));
app.route('/terms/archive').post(asyncHandler(archiveTerms));
app.route('/trips/update').post(asyncHandler(updateTripsModule.updateTrips));
app.post('/subscriptions/rate', asyncHandler(require('./benchmark_test_00061')));
app.use('/proposals', require('./benchmark_test_00063'));
require('./benchmark_test_00064')(app);
app.route('/pickups/track').post(asyncHandler(trackPickups));
app.route('/claims/prioritize').post(asyncHandler(prioritizeClaims));
app.route('/positions/suspend').post(asyncHandler(suspendPositionsModule.suspendPositions));
app.route('/leads/reassign').post(asyncHandler(reassignLeads));
app.route('/periods/transfer').post(asyncHandler(transferPeriods));
app.route('/fulfillments/batch').post(asyncHandler(batchFulfillmentsModule.batchFulfillments));
app.use('/credits', require('./benchmark_test_00072'));
require('./benchmark_test_00074')(app);
app.post('/suppliers/price', asyncHandler(require('./benchmark_test_00075')));
app.post('/carts/reconcile', asyncHandler(require('./benchmark_test_00077').reconcileCarts));
require('./benchmark_test_00078')(app);
require('./benchmark_test_00079')(app);
app.post('/agreements/list', asyncHandler(require('./benchmark_test_00080').listAgreements));
app.route('/shifts/plan').post(asyncHandler(planShifts));
app.post('/surveys/pause', asyncHandler(require('./benchmark_test_00082')));
require('./benchmark_test_00083')(app);
app.use('/deposits', require('./benchmark_test_00084'));
app.route('/plans/review').post(asyncHandler(reviewPlans));
app.use('/positions', require('./benchmark_test_00086'));
app.post('/programs/reschedule', asyncHandler(require('./benchmark_test_00088').reschedulePrograms));
app.post('/vendors/pin', asyncHandler(require('./benchmark_test_00089')));
app.use('/donations', require('./benchmark_test_00090'));
app.route('/subscriptions/lock').post(asyncHandler(lockSubscriptions));
app.use('/purchases', require('./benchmark_test_00093'));
app.route('/installments/resume').post(asyncHandler(resumeInstallmentsModule.resumeInstallments));
app.use('/batches', require('./benchmark_test_00096'));
require('./benchmark_test_00098')(app);
app.route('/transfers/merge').post(asyncHandler(mergeTransfers));
app.post('/prices/reopen', asyncHandler(require('./benchmark_test_00100')));
app.route('/patients/lock').post(asyncHandler(lockPatientsModule.lockPatients));
app.route('/payouts/resume').post(asyncHandler(resumePayouts));
require('./benchmark_test_00105')(app);
app.post('/registrations/track', asyncHandler(require('./benchmark_test_00107').trackRegistrations));
app.use('/shipments', require('./benchmark_test_00109'));
app.post('/rentals/confirm', asyncHandler(require('./benchmark_test_00110').confirmRentals));
app.use('/installments', require('./benchmark_test_00111'));
require('./benchmark_test_00112')(app);
app.post('/invoices/batch', asyncHandler(require('./benchmark_test_00113')));
app.use('/departments', require('./benchmark_test_00114'));
app.use('/contracts', require('./benchmark_test_00115'));
require('./benchmark_test_00116')(app);
app.post('/campaigns/reconcile', asyncHandler(require('./benchmark_test_00117').reconcileCampaigns));
app.route('/contacts/activate').post(asyncHandler(activateContactsModule.activateContacts));
app.route('/deposits/price').post(asyncHandler(priceDeposits));
app.route('/refunds/settle').post(asyncHandler(settleRefundsModule.settleRefunds));
require('./benchmark_test_00126')(app);
require('./benchmark_test_00129')(app);
app.route('/registrations/estimate').post(asyncHandler(estimateRegistrationsModule.estimateRegistrations));
app.route('/installments/list').post(asyncHandler(listInstallmentsModule.listInstallments));
app.post('/addresses/detail', asyncHandler(require('./benchmark_test_00132').detailAddresses));
app.use('/promotions', require('./benchmark_test_00133'));
app.use('/lots', require('./benchmark_test_00134'));
app.route('/channels/close').post(asyncHandler(closeChannels));
app.use('/segments', require('./benchmark_test_00136'));
require('./benchmark_test_00137')(app);
app.use('/purchases', require('./benchmark_test_00139'));
app.route('/appointments/update').post(asyncHandler(updateAppointments));
require('./benchmark_test_00141')(app);
app.post('/listings/notify', asyncHandler(require('./benchmark_test_00142')));
app.route('/trips/rate').post(asyncHandler(rateTrips));
app.route('/stores/duplicate/:id').post(asyncHandler(duplicateStores));
app.route('/vouchers/split').post(asyncHandler(splitVouchers));
app.use('/reservations', require('./benchmark_test_00148'));
app.route('/budgets/rank').post(asyncHandler(rankBudgets));
app.route('/memberships/unlock').post(asyncHandler(unlockMembershipsModule.unlockMemberships));
app.use('/prescriptions', require('./benchmark_test_00152'));
app.use('/products', require('./benchmark_test_00153'));
app.route('/forecasts/rate').post(asyncHandler(rateForecastsModule.rateForecasts));
require('./benchmark_test_00155')(app);
app.route('/bids/split').post(asyncHandler(splitBids));
app.use('/payouts', require('./benchmark_test_00158'));
require('./benchmark_test_00159')(app);
app.post('/reviews/restore', asyncHandler(require('./benchmark_test_00161')));
app.post('/shifts/merge', asyncHandler(require('./benchmark_test_00162')));
app.route('/expenses/transfer').post(asyncHandler(transferExpenses));
app.route('/rosters/pin').post(asyncHandler(pinRosters));
app.post('/vendors/rate', asyncHandler(require('./benchmark_test_00165').rateVendors));
app.route('/dispatches/update').post(asyncHandler(updateDispatches));
require('./benchmark_test_00169')(app);
app.post('/appointments/batch', asyncHandler(require('./benchmark_test_00170').batchAppointments));
app.post('/partners/duplicate', asyncHandler(require('./benchmark_test_00172')));
app.use('/donations', require('./benchmark_test_00173'));
app.route('/vouchers/pin').post(asyncHandler(pinVouchers));
app.use('/positions', require('./benchmark_test_00176'));
app.route('/donations/lock').post(asyncHandler(lockDonations));
app.route('/warehouses/rank').post(asyncHandler(rankWarehousesModule.rankWarehouses));
app.route('/vendors/plan').post(asyncHandler(planVendorsModule.planVendors));
app.use('/donations', require('./benchmark_test_00184'));
app.use('/receipts', require('./benchmark_test_00186'));
app.use('/coupons', require('./benchmark_test_00188'));
app.route('/lots/finalize').post(asyncHandler(finalizeLots));
app.post('/seasons/archive/:id', asyncHandler(require('./benchmark_test_00190').archiveSeasons));
app.use('/bids', require('./benchmark_test_00191'));
require('./benchmark_test_00192')(app);
app.use('/articles', require('./benchmark_test_00194'));
app.use('/tickets', require('./benchmark_test_00195'));
app.route('/bids/detail').post(asyncHandler(detailBids));
app.use('/ratings', require('./benchmark_test_00197'));
app.route('/teams/duplicate').post(asyncHandler(duplicateTeams));
app.route('/terms/tally').post(asyncHandler(tallyTermsModule.tallyTerms));
app.post('/carts/suspend', asyncHandler(require('./benchmark_test_00200').suspendCarts));
app.post('/vouchers/suspend', asyncHandler(require('./benchmark_test_00201').suspendVouchers));
app.route('/expenses/summarize').post(asyncHandler(summarizeExpensesModule.summarizeExpenses));
require('./benchmark_test_00203')(app);
require('./benchmark_test_00204')(app);
require('./benchmark_test_00205')(app);
app.use('/tours', require('./benchmark_test_00206'));
app.route('/contracts/rate').post(asyncHandler(rateContractsModule.rateContracts));
app.route('/departments/estimate').post(asyncHandler(estimateDepartments));
app.use('/units', require('./benchmark_test_00210'));
require('./benchmark_test_00211')(app);
app.post('/returns/assign', asyncHandler(require('./benchmark_test_00214').assignReturns));
app.post('/seasons/duplicate', asyncHandler(require('./benchmark_test_00215').duplicateSeasons));
app.route('/batches/plan').post(asyncHandler(planBatches));
app.use('/contracts', require('./benchmark_test_00219'));
app.post('/discounts/close', asyncHandler(require('./benchmark_test_00220').closeDiscounts));
app.post('/departments/confirm', asyncHandler(require('./benchmark_test_00221').confirmDepartments));
app.post('/departments/confirm/draft', asyncHandler(require('./benchmark_test_00221').storeConfirmDepartments));
app.route('/itineraries/detail').post(asyncHandler(detailItineraries));
app.post('/tasks/schedule', asyncHandler(require('./benchmark_test_00223').scheduleTasks));
app.use('/batches', require('./benchmark_test_00225'));
app.use('/installments', require('./benchmark_test_00226'));
app.post('/vendors/tally', asyncHandler(require('./benchmark_test_00229').tallyVendors));
app.post('/workorders/extend', asyncHandler(require('./benchmark_test_00230').extendWorkorders));
app.use('/pledges', require('./benchmark_test_00231'));
app.post('/payouts/assign', asyncHandler(require('./benchmark_test_00232').assignPayouts));
require('./benchmark_test_00233')(app);
app.route('/deposits/approve').post(asyncHandler(approveDepositsModule.approveDeposits));
app.route('/refunds/split').post(asyncHandler(splitRefundsModule.splitRefunds));
require('./benchmark_test_00240')(app);
app.post('/addresses/unlock', asyncHandler(require('./benchmark_test_00241').unlockAddresses));
app.route('/visits/reassign').post(asyncHandler(reassignVisitsModule.reassignVisits));
app.use('/seasons', require('./benchmark_test_00243'));
app.post('/contracts/merge', asyncHandler(require('./benchmark_test_00244')));
app.route('/enrollments/activate').post(asyncHandler(activateEnrollments));
app.route('/kits/plan').post(asyncHandler(planKits));
require('./benchmark_test_00248')(app);
app.post('/donations/confirm/:id', asyncHandler(require('./benchmark_test_00249').confirmDonations));
app.route('/rentals/transfer').post(asyncHandler(transferRentalsModule.transferRentals));
app.post('/balances/close', asyncHandler(require('./benchmark_test_00252').closeBalances));
app.use('/collections', require('./benchmark_test_00253'));
require('./benchmark_test_00256')(app);
app.route('/projects/summarize').post(asyncHandler(summarizeProjectsModule.summarizeProjects));
app.use('/shifts', require('./benchmark_test_00258'));
app.use('/collections', require('./benchmark_test_00259'));
app.route('/tenants/review').post(asyncHandler(reviewTenants));
app.route('/tasks/lock').post(asyncHandler(lockTasksModule.lockTasks));
require('./benchmark_test_00262')(app);
require('./benchmark_test_00264')(app);
app.post('/expenses/hold', asyncHandler(require('./benchmark_test_00265').holdExpenses));
app.post('/agreements/resume', asyncHandler(require('./benchmark_test_00266').resumeAgreements));
app.route('/quotes/pause').post(asyncHandler(pauseQuotesModule.pauseQuotes));
app.post('/devices/assign', asyncHandler(require('./benchmark_test_00268').assignDevices));
require('./benchmark_test_00270')(app);
app.route('/shipments/track').post(asyncHandler(trackShipments));
app.use('/visits', require('./benchmark_test_00272'));
app.post('/categories/resume', asyncHandler(require('./benchmark_test_00274').resumeCategories));
app.post('/categories/resume/draft', asyncHandler(require('./benchmark_test_00274').storeResumeCategories));
require('./benchmark_test_00275')(app);
app.post('/surveys/merge', asyncHandler(require('./benchmark_test_00276').mergeSurveys));
app.post('/surveys/merge/draft', asyncHandler(require('./benchmark_test_00276').storeMergeSurveys));
require('./benchmark_test_00277')(app);
app.post('/payments/rank', asyncHandler(require('./benchmark_test_00278').rankPayments));
require('./benchmark_test_00281')(app);
app.route('/plans/activate').post(asyncHandler(activatePlansModule.activatePlans));
app.post('/agreements/settle', asyncHandler(require('./benchmark_test_00284')));
app.route('/trips/lock').post(asyncHandler(lockTripsModule.lockTrips));
app.route('/tasks/activate').post(asyncHandler(activateTasks));
app.use('/guests', require('./benchmark_test_00287'));
app.use('/kits', require('./benchmark_test_00288'));
app.use('/grants', require('./benchmark_test_00289'));
app.post('/leases/reconcile', asyncHandler(require('./benchmark_test_00290')));
app.route('/jobs/pause').post(asyncHandler(pauseJobs));
app.post('/bids/extend', asyncHandler(require('./benchmark_test_00292').extendBids));
app.use('/discounts', require('./benchmark_test_00293'));
app.post('/milestones/reconcile', asyncHandler(require('./benchmark_test_00294').reconcileMilestones));
app.post('/articles/hold', asyncHandler(require('./benchmark_test_00295').holdArticles));
app.use('/units', require('./benchmark_test_00296'));
app.use('/purchases', require('./benchmark_test_00298'));
app.route('/shipments/pause').post(asyncHandler(pauseShipmentsModule.pauseShipments));
app.route('/warranties/submit').post(asyncHandler(submitWarranties));
app.route('/trips/price').post(asyncHandler(priceTrips));
app.route('/subscriptions/finalize').post(asyncHandler(finalizeSubscriptionsModule.finalizeSubscriptions));
app.use('/positions', require('./benchmark_test_00304'));
app.post('/suppliers/create', asyncHandler(require('./benchmark_test_00306')));
require('./benchmark_test_00307')(app);
app.use('/programs', require('./benchmark_test_00308'));
require('./benchmark_test_00309')(app);
app.post('/loans/show', asyncHandler(require('./benchmark_test_00310')));
app.post('/campaigns/resume', asyncHandler(require('./benchmark_test_00313').resumeCampaigns));
app.post('/itineraries/split', asyncHandler(require('./benchmark_test_00314')));
app.use('/rosters', require('./benchmark_test_00316'));
require('./benchmark_test_00317')(app);
app.route('/vendors/update').post(asyncHandler(updateVendorsModule.updateVendors));
app.route('/leases/merge').post(asyncHandler(mergeLeases));
app.route('/menus/plan').post(asyncHandler(planMenus));
app.route('/rosters/activate').post(asyncHandler(activateRostersModule.activateRosters));
app.route('/deliveries/update').post(asyncHandler(updateDeliveriesModule.updateDeliveries));
require('./benchmark_test_00327')(app);
app.route('/venues/batch').post(asyncHandler(batchVenuesModule.batchVenues));
require('./benchmark_test_00329')(app);
app.post('/loans/finalize', asyncHandler(require('./benchmark_test_00330').finalizeLoans));
app.route('/registrations/settle').post(asyncHandler(settleRegistrationsModule.settleRegistrations));
app.use('/drivers', require('./benchmark_test_00333'));
app.route('/orders/detail').post(asyncHandler(detailOrdersModule.detailOrders));
require('./benchmark_test_00336')(app);
app.post('/trips/extend', asyncHandler(require('./benchmark_test_00337').extendTrips));
app.post('/venues/duplicate', asyncHandler(require('./benchmark_test_00340')));
require('./benchmark_test_00342')(app);
require('./benchmark_test_00344')(app);
app.use('/partners', require('./benchmark_test_00345'));
app.route('/fleets/list').post(asyncHandler(listFleetsModule.listFleets));
require('./benchmark_test_00347')(app);
app.use('/badges', require('./benchmark_test_00348'));
require('./benchmark_test_00350')(app);
require('./benchmark_test_00351')(app);
app.route('/milestones/approve').post(asyncHandler(approveMilestones));
require('./benchmark_test_00353')(app);
app.post('/tasks/hold', asyncHandler(require('./benchmark_test_00354').holdTasks));
app.post('/clinics/transfer', asyncHandler(require('./benchmark_test_00355').transferClinics));
require('./benchmark_test_00357')(app);
app.post('/plans/split', asyncHandler(require('./benchmark_test_00358')));
require('./benchmark_test_00359')(app);
app.route('/quotes/reassign').post(asyncHandler(reassignQuotesModule.reassignQuotes));
app.post('/enrollments/resume', asyncHandler(require('./benchmark_test_00362').resumeEnrollments));
app.post('/balances/rank', asyncHandler(require('./benchmark_test_00363').rankBalances));
require('./benchmark_test_00364')(app);
require('./benchmark_test_00365')(app);
require('./benchmark_test_00366')(app);
app.post('/venues/restore', asyncHandler(require('./benchmark_test_00367')));
app.post('/plans/extend', asyncHandler(require('./benchmark_test_00370')));
app.post('/installments/reconcile', asyncHandler(require('./benchmark_test_00372')));
require('./benchmark_test_00373')(app);
app.route('/milestones/transfer').post(asyncHandler(transferMilestones));
require('./benchmark_test_00375')(app);
app.route('/installments/finalize/:id').post(asyncHandler(finalizeInstallments));
app.route('/contacts/hold/:id').post(asyncHandler(holdContactsModule.holdContacts));
app.route('/memberships/suspend').post(asyncHandler(suspendMembershipsModule.suspendMemberships));
app.use('/lots', require('./benchmark_test_00384'));
app.post('/listings/unlock', asyncHandler(require('./benchmark_test_00385').unlockListings));
require('./benchmark_test_00387')(app);
app.use('/proposals', require('./benchmark_test_00389'));
require('./benchmark_test_00390')(app);
app.route('/addresses/assign').post(asyncHandler(assignAddresses));
app.use('/reviews', require('./benchmark_test_00393'));
app.post('/tickets/resume', asyncHandler(require('./benchmark_test_00394').resumeTickets));
app.route('/accounts/list').post(asyncHandler(listAccounts));
app.route('/teams/assign').post(asyncHandler(assignTeamsModule.assignTeams));
app.route('/teams/create').post(asyncHandler(createTeams));
require('./benchmark_test_00399')(app);
app.route('/positions/publish').post(asyncHandler(publishPositionsModule.publishPositions));
app.post('/facilities/assign', asyncHandler(require('./benchmark_test_00401').assignFacilities));
app.post('/credits/price', asyncHandler(require('./benchmark_test_00403').priceCredits));
app.route('/events/extend').post(asyncHandler(extendEvents));
app.use('/surveys', require('./benchmark_test_00406'));
require('./benchmark_test_00408')(app);
require('./benchmark_test_00409')(app);
app.post('/quotes/update', asyncHandler(require('./benchmark_test_00411')));
require('./benchmark_test_00412')(app);
app.post('/rewards/rate', asyncHandler(require('./benchmark_test_00414')));
app.use('/departments', require('./benchmark_test_00415'));
app.use('/clinics', require('./benchmark_test_00418'));
require('./benchmark_test_00419')(app);
require('./benchmark_test_00420')(app);
app.use('/terms', require('./benchmark_test_00421'));
app.use('/rewards', require('./benchmark_test_00422'));
app.use('/channels', require('./benchmark_test_00425'));
app.post('/vehicles/pause', asyncHandler(require('./benchmark_test_00426').pauseVehicles));
app.use('/proposals', require('./benchmark_test_00428'));
require('./benchmark_test_00430')(app);
app.use('/enrollments', require('./benchmark_test_00432'));
app.route('/forecasts/rank').post(asyncHandler(rankForecastsModule.rankForecasts));
require('./benchmark_test_00434')(app);
require('./benchmark_test_00435')(app);
require('./benchmark_test_00436')(app);
app.post('/shifts/reassign', asyncHandler(require('./benchmark_test_00437').reassignShifts));
require('./benchmark_test_00438')(app);
app.post('/shipments/plan', asyncHandler(require('./benchmark_test_00440')));
app.use('/enrollments', require('./benchmark_test_00442'));
app.post('/suppliers/prioritize', asyncHandler(require('./benchmark_test_00443').prioritizeSuppliers));
app.use('/plans', require('./benchmark_test_00444'));
app.post('/rewards/reassign', asyncHandler(require('./benchmark_test_00445').reassignRewards));
app.post('/returns/activate', asyncHandler(require('./benchmark_test_00447').activateReturns));
app.use('/suppliers', require('./benchmark_test_00449'));
app.use('/periods', require('./benchmark_test_00451'));
app.post('/claims/finalize', asyncHandler(require('./benchmark_test_00453')));
app.post('/itineraries/submit', asyncHandler(require('./benchmark_test_00456').submitItineraries));
app.use('/coupons', require('./benchmark_test_00457'));
app.use('/tenants', require('./benchmark_test_00458'));
app.route('/branches/duplicate').post(asyncHandler(duplicateBranchesModule.duplicateBranches));
app.post('/clinics/archive', asyncHandler(require('./benchmark_test_00461').archiveClinics));
app.use('/kits', require('./benchmark_test_00462'));
app.route('/reviews/reconcile').post(asyncHandler(reconcileReviews));
app.post('/milestones/unlock', asyncHandler(require('./benchmark_test_00464').unlockMilestones));
app.route('/benefits/settle').post(asyncHandler(settleBenefitsModule.settleBenefits));
app.use('/warehouses', require('./benchmark_test_00466'));
app.route('/channels/publish').post(asyncHandler(publishChannels));
app.route('/packages/merge').post(asyncHandler(mergePackages));
app.route('/reviews/cancel').post(asyncHandler(cancelReviewsModule.cancelReviews));
app.post('/promotions/settle', asyncHandler(require('./benchmark_test_00470').settlePromotions));
require('./benchmark_test_00471')(app);
app.post('/promotions/reserve', asyncHandler(require('./benchmark_test_00473').reservePromotions));
app.post('/bookings/show', asyncHandler(require('./benchmark_test_00474')));
app.use('/visits', require('./benchmark_test_00475'));
app.use('/branches', require('./benchmark_test_00479'));
require('./benchmark_test_00480')(app);
app.route('/benefits/rate').post(asyncHandler(rateBenefits));
app.route('/benefits/rate/draft').post(asyncHandler(storeRateBenefits));
app.use('/leads', require('./benchmark_test_00482'));
require('./benchmark_test_00484')(app);
app.post('/lessons/detail', asyncHandler(require('./benchmark_test_00487').detailLessons));
app.use('/suppliers', require('./benchmark_test_00488'));
app.route('/prescriptions/close/:id').post(asyncHandler(closePrescriptions));
app.route('/loans/track').post(asyncHandler(trackLoans));
require('./benchmark_test_00493')(app);
require('./benchmark_test_00495')(app);
app.route('/receipts/transfer').post(asyncHandler(transferReceipts));
app.use('/memberships', require('./benchmark_test_00498'));
require('./benchmark_test_00499')(app);
app.post('/periods/reopen', asyncHandler(require('./benchmark_test_00500').reopenPeriods));
app.use('/channels', require('./benchmark_test_00502'));
app.post('/partners/confirm', asyncHandler(require('./benchmark_test_00503')));
app.route('/registrations/schedule').post(asyncHandler(scheduleRegistrationsModule.scheduleRegistrations));
app.post('/tours/reopen', asyncHandler(require('./benchmark_test_00506')));
app.route('/balances/unlock').post(asyncHandler(unlockBalancesModule.unlockBalances));
app.post('/carriers/update', asyncHandler(require('./benchmark_test_00508').updateCarriers));
require('./benchmark_test_00509')(app);
app.route('/vouchers/duplicate').post(asyncHandler(duplicateVouchersModule.duplicateVouchers));
app.use('/guests', require('./benchmark_test_00511'));
require('./benchmark_test_00514')(app);
app.route('/grants/review/:id').post(asyncHandler(reviewGrants));
app.use('/bookings', require('./benchmark_test_00516'));
app.route('/fulfillments/create').post(asyncHandler(createFulfillmentsModule.createFulfillments));
app.post('/claims/schedule', asyncHandler(require('./benchmark_test_00521')));
app.use('/vendors', require('./benchmark_test_00523'));
require('./benchmark_test_00525')(app);
require('./benchmark_test_00526')(app);
require('./benchmark_test_00527')(app);
app.route('/patients/rank').post(asyncHandler(rankPatientsModule.rankPatients));
require('./benchmark_test_00530')(app);
app.post('/clinics/reserve', asyncHandler(require('./benchmark_test_00532').reserveClinics));
app.use('/rewards', require('./benchmark_test_00533'));
app.use('/channels', require('./benchmark_test_00534'));
app.use('/transfers', require('./benchmark_test_00535'));
app.use('/carriers', require('./benchmark_test_00536'));
require('./benchmark_test_00537')(app);
require('./benchmark_test_00538')(app);
app.use('/locations', require('./benchmark_test_00539'));
app.post('/ratings/update', asyncHandler(require('./benchmark_test_00540')));
app.post('/articles/tally', asyncHandler(require('./benchmark_test_00541')));
app.route('/registrations/split').post(asyncHandler(splitRegistrations));
app.post('/parcels/reopen', asyncHandler(require('./benchmark_test_00543')));
app.post('/dispatches/tally', asyncHandler(require('./benchmark_test_00544').tallyDispatches));
require('./benchmark_test_00545')(app);
require('./benchmark_test_00546')(app);
app.route('/lots/suspend').post(asyncHandler(suspendLots));
app.use('/warranties', require('./benchmark_test_00550'));
app.use('/accounts', require('./benchmark_test_00551'));
app.route('/portfolios/activate').post(asyncHandler(activatePortfoliosModule.activatePortfolios));
app.route('/wishlists/estimate').post(asyncHandler(estimateWishlistsModule.estimateWishlists));
app.use('/appointments', require('./benchmark_test_00554'));
require('./benchmark_test_00556')(app);
app.route('/listings/transfer').post(asyncHandler(transferListingsModule.transferListings));
app.use('/memberships', require('./benchmark_test_00558'));
app.route('/locations/rate').post(asyncHandler(rateLocations));
require('./benchmark_test_00560')(app);
app.post('/clinics/reassign', asyncHandler(require('./benchmark_test_00561')));
app.use('/listings', require('./benchmark_test_00562'));
require('./benchmark_test_00563')(app);
app.route('/deliveries/rank').post(asyncHandler(rankDeliveries));
require('./benchmark_test_00565')(app);
app.use('/orders', require('./benchmark_test_00566'));
app.post('/budgets/lock', asyncHandler(require('./benchmark_test_00567').lockBudgets));
require('./benchmark_test_00569')(app);
app.post('/tours/create', asyncHandler(require('./benchmark_test_00570')));
require('./benchmark_test_00571')(app);
require('./benchmark_test_00572')(app);
app.post('/fleets/publish', asyncHandler(require('./benchmark_test_00573').publishFleets));
app.post('/itineraries/schedule', asyncHandler(require('./benchmark_test_00575').scheduleItineraries));
app.post('/contacts/submit', asyncHandler(require('./benchmark_test_00577').submitContacts));
app.use('/bookings', require('./benchmark_test_00578'));
app.post('/payments/update', asyncHandler(require('./benchmark_test_00580')));
require('./benchmark_test_00584')(app);
require('./benchmark_test_00585')(app);
app.use('/prices', require('./benchmark_test_00586'));
require('./benchmark_test_00587')(app);
app.use('/terms', require('./benchmark_test_00588'));
app.route('/milestones/cancel').post(asyncHandler(cancelMilestonesModule.cancelMilestones));
require('./benchmark_test_00591')(app);
app.route('/deliveries/archive').post(asyncHandler(archiveDeliveries));
app.post('/expenses/approve', asyncHandler(require('./benchmark_test_00593')));
require('./benchmark_test_00594')(app);
app.post('/returns/close/:id', asyncHandler(require('./benchmark_test_00596').closeReturns));
require('./benchmark_test_00597')(app);
app.route('/wishlists/assign').post(asyncHandler(assignWishlists));
require('./benchmark_test_00600')(app);
app.route('/wishlists/unlock').post(asyncHandler(unlockWishlists));
require('./benchmark_test_00602')(app);
app.use('/workorders', require('./benchmark_test_00603'));
app.route('/addresses/track').post(asyncHandler(trackAddressesModule.trackAddresses));
app.use('/tickets', require('./benchmark_test_00608'));
app.route('/batches/tally').post(asyncHandler(tallyBatches));
app.use('/installments', require('./benchmark_test_00610'));
app.route('/payouts/reopen').post(asyncHandler(reopenPayoutsModule.reopenPayouts));
require('./benchmark_test_00614')(app);
app.post('/reservations/restore', asyncHandler(require('./benchmark_test_00615')));
app.use('/payments', require('./benchmark_test_00616'));
app.post('/vehicles/price', asyncHandler(require('./benchmark_test_00617').priceVehicles));
app.route('/addresses/settle').post(asyncHandler(settleAddresses));
app.route('/discounts/tally').post(asyncHandler(tallyDiscountsModule.tallyDiscounts));
app.post('/coupons/activate', asyncHandler(require('./benchmark_test_00620')));
app.post('/proposals/reopen', asyncHandler(require('./benchmark_test_00621')));
app.route('/rentals/cancel').post(asyncHandler(cancelRentals));
app.route('/kits/rank').post(asyncHandler(rankKits));
app.route('/lessons/approve').post(asyncHandler(approveLessons));
app.use('/balances', require('./benchmark_test_00626'));
require('./benchmark_test_00628')(app);
app.post('/clinics/plan', asyncHandler(require('./benchmark_test_00630').planClinics));
require('./benchmark_test_00631')(app);
app.post('/balances/cancel', asyncHandler(require('./benchmark_test_00632')));
app.route('/receipts/tally').post(asyncHandler(tallyReceipts));
require('./benchmark_test_00634')(app);
app.post('/deliveries/pin', asyncHandler(require('./benchmark_test_00635').pinDeliveries));
app.post('/guests/schedule', asyncHandler(require('./benchmark_test_00636')));
app.use('/tasks', require('./benchmark_test_00637'));
app.post('/allocations/detail', asyncHandler(require('./benchmark_test_00638').detailAllocations));
app.route('/reviews/activate').post(asyncHandler(activateReviewsModule.activateReviews));
require('./benchmark_test_00641')(app);
app.use('/teams', require('./benchmark_test_00642'));
app.post('/leads/pin', asyncHandler(require('./benchmark_test_00643')));
app.use('/listings', require('./benchmark_test_00644'));
app.post('/categories/pin', asyncHandler(require('./benchmark_test_00645')));
app.post('/addresses/suspend', asyncHandler(require('./benchmark_test_00646').suspendAddresses));
app.route('/quotes/reopen').post(asyncHandler(reopenQuotes));
app.post('/credits/confirm', asyncHandler(require('./benchmark_test_00648').confirmCredits));
app.use('/addresses', require('./benchmark_test_00651'));
app.post('/categories/plan', asyncHandler(require('./benchmark_test_00652')));
app.route('/kits/extend').post(asyncHandler(extendKits));
app.route('/credits/restore').post(asyncHandler(restoreCredits));
app.use('/assets', require('./benchmark_test_00655'));
require('./benchmark_test_00656')(app);
app.route('/forecasts/reassign').post(asyncHandler(reassignForecasts));
app.route('/badges/notify').post(asyncHandler(notifyBadgesModule.notifyBadges));
require('./benchmark_test_00659')(app);
app.post('/programs/lock', asyncHandler(require('./benchmark_test_00660')));
app.use('/branches', require('./benchmark_test_00661'));
app.use('/balances', require('./benchmark_test_00662'));
require('./benchmark_test_00665')(app);
app.use('/products', require('./benchmark_test_00666'));
app.use('/partners', require('./benchmark_test_00668'));
require('./benchmark_test_00669')(app);
app.use('/plans', require('./benchmark_test_00670'));
app.post('/addresses/batch', asyncHandler(require('./benchmark_test_00672')));
app.use('/promotions', require('./benchmark_test_00673'));
app.route('/tenants/activate').post(asyncHandler(activateTenantsModule.activateTenants));
app.route('/enrollments/settle').post(asyncHandler(settleEnrollmentsModule.settleEnrollments));
app.use('/guests', require('./benchmark_test_00676'));
require('./benchmark_test_00677')(app);
require('./benchmark_test_00678')(app);
require('./benchmark_test_00679')(app);
app.route('/projects/activate').post(asyncHandler(activateProjects));
require('./benchmark_test_00681')(app);
app.route('/kits/reopen').post(asyncHandler(reopenKits));
require('./benchmark_test_00683')(app);
app.post('/fleets/resume', asyncHandler(require('./benchmark_test_00685')));
app.post('/fleets/resume/draft', asyncHandler(require('./benchmark_test_00685').storeResumeFleets));
app.post('/coupons/archive', asyncHandler(require('./benchmark_test_00686')));
app.use('/customers', require('./benchmark_test_00687'));
app.post('/contracts/close', asyncHandler(require('./benchmark_test_00688').closeContracts));
app.route('/listings/pause').post(asyncHandler(pauseListingsModule.pauseListings));
app.post('/promotions/resume', asyncHandler(require('./benchmark_test_00693').resumePromotions));
app.post('/channels/unlock/:id', asyncHandler(require('./benchmark_test_00694')));
app.post('/menus/detail', asyncHandler(require('./benchmark_test_00695')));
app.use('/lots', require('./benchmark_test_00696'));
app.use('/positions', require('./benchmark_test_00699'));
require('./benchmark_test_00700')(app);
app.post('/bids/show', asyncHandler(require('./benchmark_test_00701').showBids));
app.post('/enrollments/reserve', asyncHandler(require('./benchmark_test_00702')));
app.route('/teams/publish').post(asyncHandler(publishTeams));
app.use('/batches', require('./benchmark_test_00705'));
app.post('/estimates/split', asyncHandler(require('./benchmark_test_00706').splitEstimates));
app.route('/milestones/reschedule').post(asyncHandler(rescheduleMilestonesModule.rescheduleMilestones));
require('./benchmark_test_00710')(app);
app.route('/shifts/approve').post(asyncHandler(approveShiftsModule.approveShifts));
require('./benchmark_test_00712')(app);
app.route('/tours/rank').post(asyncHandler(rankTours));
app.post('/enrollments/reassign', asyncHandler(require('./benchmark_test_00714').reassignEnrollments));
require('./benchmark_test_00717')(app);
app.use('/projects', require('./benchmark_test_00719'));
app.use('/payouts', require('./benchmark_test_00720'));
require('./benchmark_test_00723')(app);
require('./benchmark_test_00724')(app);
app.use('/programs', require('./benchmark_test_00725'));
app.post('/registrations/approve', asyncHandler(require('./benchmark_test_00726').approveRegistrations));
app.post('/estimates/schedule', asyncHandler(require('./benchmark_test_00727')));
app.post('/workorders/split', asyncHandler(require('./benchmark_test_00728')));
require('./benchmark_test_00729')(app);
app.route('/fulfillments/reassign/:id').post(asyncHandler(reassignFulfillments));
app.route('/categories/schedule').post(asyncHandler(scheduleCategoriesModule.scheduleCategories));
app.route('/prescriptions/plan').post(asyncHandler(planPrescriptions));
app.post('/leases/price', asyncHandler(require('./benchmark_test_00735')));
app.route('/coupons/reschedule').post(asyncHandler(rescheduleCouponsModule.rescheduleCoupons));
app.post('/donations/detail', asyncHandler(require('./benchmark_test_00737').detailDonations));
app.route('/rosters/assign').post(asyncHandler(assignRostersModule.assignRosters));
app.use('/vehicles', require('./benchmark_test_00739'));
app.post('/quotes/rank', asyncHandler(require('./benchmark_test_00740')));
app.post('/wishlists/submit', asyncHandler(require('./benchmark_test_00741')));
app.route('/loans/reschedule').post(asyncHandler(rescheduleLoansModule.rescheduleLoans));
app.route('/leads/reschedule').post(asyncHandler(rescheduleLeads));
require('./benchmark_test_00746')(app);
app.use('/accounts', require('./benchmark_test_00747'));
app.route('/locations/assign').post(asyncHandler(assignLocationsModule.assignLocations));
app.post('/accounts/duplicate', asyncHandler(require('./benchmark_test_00749').duplicateAccounts));
require('./benchmark_test_00752')(app);
app.post('/subscriptions/batch', asyncHandler(require('./benchmark_test_00753').batchSubscriptions));
app.post('/trips/merge', asyncHandler(require('./benchmark_test_00754')));
app.route('/segments/update').post(asyncHandler(updateSegmentsModule.updateSegments));
app.route('/allocations/split').post(asyncHandler(splitAllocationsModule.splitAllocations));
app.route('/estimates/confirm').post(asyncHandler(confirmEstimates));
require('./benchmark_test_00759')(app);
app.route('/prices/extend').post(asyncHandler(extendPricesModule.extendPrices));
require('./benchmark_test_00761')(app);
require('./benchmark_test_00765')(app);
app.use('/assets', require('./benchmark_test_00766'));
app.post('/terms/split', asyncHandler(require('./benchmark_test_00767')));
app.route('/tickets/approve').post(asyncHandler(approveTickets));
require('./benchmark_test_00771')(app);
app.post('/pickups/update', asyncHandler(require('./benchmark_test_00772').updatePickups));
app.post('/pickups/update/draft', asyncHandler(require('./benchmark_test_00772').storeUpdatePickups));
require('./benchmark_test_00773')(app);
app.post('/units/close', asyncHandler(require('./benchmark_test_00774')));
app.post('/quotes/summarize', asyncHandler(require('./benchmark_test_00775')));
require('./benchmark_test_00776')(app);
require('./benchmark_test_00777')(app);
require('./benchmark_test_00778')(app);
require('./benchmark_test_00779')(app);
app.use('/grants', require('./benchmark_test_00780'));
app.route('/fulfillments/settle').post(asyncHandler(settleFulfillments));
app.post('/estimates/cancel', asyncHandler(require('./benchmark_test_00782')));
app.post('/donations/estimate', asyncHandler(require('./benchmark_test_00783')));
app.route('/subscriptions/hold').post(asyncHandler(holdSubscriptionsModule.holdSubscriptions));
require('./benchmark_test_00785')(app);
app.route('/clinics/update').post(asyncHandler(updateClinicsModule.updateClinics));
app.route('/clinics/update/draft').post(asyncHandler(updateClinicsModule.storeUpdateClinics));
app.route('/terms/detail').post(asyncHandler(detailTerms));
app.route('/visits/notify').post(asyncHandler(notifyVisits));
app.route('/customers/update').post(asyncHandler(updateCustomersModule.updateCustomers));
app.post('/periods/split', asyncHandler(require('./benchmark_test_00792').splitPeriods));
require('./benchmark_test_00793')(app);
require('./benchmark_test_00794')(app);
app.post('/seasons/rate', asyncHandler(require('./benchmark_test_00795').rateSeasons));
app.route('/drivers/merge').post(asyncHandler(mergeDrivers));
app.post('/purchases/schedule', asyncHandler(require('./benchmark_test_00798').schedulePurchases));
require('./benchmark_test_00799')(app);
app.use('/inspections', require('./benchmark_test_00800'));
app.post('/proposals/restore', asyncHandler(require('./benchmark_test_00801')));
app.route('/jobs/finalize').post(asyncHandler(finalizeJobsModule.finalizeJobs));
app.route('/appointments/duplicate').post(asyncHandler(duplicateAppointments));
require('./benchmark_test_00806')(app);
app.use('/carts', require('./benchmark_test_00807'));
app.route('/menus/notify').post(asyncHandler(notifyMenus));
app.use('/rentals', require('./benchmark_test_00810'));
app.post('/benefits/duplicate', asyncHandler(require('./benchmark_test_00811')));
app.use('/deposits', require('./benchmark_test_00812'));
app.post('/workorders/assign', asyncHandler(require('./benchmark_test_00813').assignWorkorders));
app.route('/reservations/extend').post(asyncHandler(extendReservationsModule.extendReservations));
require('./benchmark_test_00816')(app);
app.post('/departments/finalize', asyncHandler(require('./benchmark_test_00817').finalizeDepartments));
app.use('/jobs', require('./benchmark_test_00818'));
require('./benchmark_test_00819')(app);
app.use('/forecasts', require('./benchmark_test_00820'));
app.use('/orders', require('./benchmark_test_00822'));
app.use('/expenses', require('./benchmark_test_00823'));
require('./benchmark_test_00824')(app);
app.route('/programs/batch').post(asyncHandler(batchPrograms));
require('./benchmark_test_00826')(app);
app.route('/rentals/reconcile').post(asyncHandler(reconcileRentals));
app.route('/kits/tally').post(asyncHandler(tallyKits));
const routeTable = [
  { path: '/kits/transfer', handler: transferKitsModule.transferKits },
  { path: '/portfolios/cancel', handler: cancelPortfoliosModule.cancelPortfolios },
  { path: '/plans/create', handler: createPlansModule.createPlans },
  { path: '/categories/track', handler: trackCategoriesModule.trackCategories },
  { path: '/tenants/tally', handler: tallyTenantsModule.tallyTenants },
  { path: '/pledges/finalize', handler: finalizePledgesModule.finalizePledges },
  { path: '/shipments/tally', handler: tallyShipmentsModule.tallyShipments },
  { path: '/shipments/tally/draft', handler: tallyShipmentsModule.storeTallyShipments },
  { path: '/branches/confirm', handler: confirmBranchesModule.confirmBranches },
  { path: '/customers/unlock', handler: unlockCustomersModule.unlockCustomers },
  { path: '/payments/resume', handler: resumePaymentsModule.resumePayments },
  { path: '/events/reassign', handler: reassignEventsModule.reassignEvents },
  { path: '/branches/submit', handler: submitBranchesModule.submitBranches },
  { path: '/branches/submit/draft', handler: submitBranchesModule.storeSubmitBranches },
  { path: '/departments/review', handler: reviewDepartmentsModule.reviewDepartments },
  { path: '/balances/update', handler: updateBalancesModule.updateBalances },
  { path: '/claims/estimate', handler: estimateClaimsModule.estimateClaims },
  { path: '/projects/split', handler: splitProjectsModule.splitProjects },
  { path: '/warranties/rate', handler: rateWarrantiesModule.rateWarranties },
  { path: '/purchases/track', handler: trackPurchasesModule.trackPurchases },
  { path: '/teams/transfer', handler: transferTeamsModule.transferTeams },
  { path: '/bookings/estimate', handler: estimateBookingsModule.estimateBookings },
  { path: '/carriers/plan/:id', handler: planCarriersModule.planCarriers },
  { path: '/workorders/plan', handler: planWorkordersModule.planWorkorders },
  { path: '/projects/tally', handler: tallyProjectsModule.tallyProjects },
  { path: '/lessons/schedule', handler: scheduleLessonsModule.scheduleLessons },
  { path: '/assets/submit', handler: submitAssetsModule.submitAssets },
  { path: '/itineraries/summarize', handler: summarizeItinerariesModule.summarizeItineraries },
  { path: '/vendors/pause', handler: pauseVendorsModule.pauseVendors },
  { path: '/courses/activate', handler: activateCoursesModule.activateCourses },
  { path: '/surveys/restore', handler: restoreSurveysModule.restoreSurveys },
  { path: '/shipments/suspend', handler: suspendShipmentsModule.suspendShipments },
  { path: '/vehicles/lock', handler: lockVehiclesModule.lockVehicles },
  { path: '/ratings/batch', handler: batchRatingsModule.batchRatings },
  { path: '/teams/approve', handler: approveTeamsModule.approveTeams },
  { path: '/coupons/split', handler: splitCouponsModule.splitCoupons },
  { path: '/shifts/lock', handler: lockShiftsModule.lockShifts },
  { path: '/transfers/activate', handler: activateTransfersModule.activateTransfers },
  { path: '/contracts/finalize', handler: finalizeContractsModule.finalizeContracts },
  { path: '/badges/summarize', handler: summarizeBadgesModule.summarizeBadges },
  { path: '/agreements/summarize/:id', handler: summarizeAgreementsModule.summarizeAgreements },
  { path: '/shifts/track', handler: trackShiftsModule.trackShifts },
  { path: '/expenses/price', handler: priceExpensesModule.priceExpenses },
  { path: '/parcels/close', handler: closeParcelsModule.closeParcels },
  { path: '/rentals/hold', handler: holdRentalsModule.holdRentals },
  { path: '/agreements/reassign', handler: reassignAgreementsModule.reassignAgreements },
  { path: '/rentals/tally', handler: tallyRentalsModule.tallyRentals },
  { path: '/reviews/pin', handler: pinReviewsModule.pinReviews },
  { path: '/refunds/reserve', handler: reserveRefundsModule.reserveRefunds },
  { path: '/pickups/resume', handler: resumePickupsModule.resumePickups },
  { path: '/returns/schedule', handler: scheduleReturnsModule.scheduleReturns },
  { path: '/reviews/unlock', handler: unlockReviewsModule.unlockReviews },
  { path: '/budgets/pause', handler: pauseBudgetsModule.pauseBudgets },
  { path: '/budgets/pause/draft', handler: pauseBudgetsModule.storePauseBudgets },
  { path: '/quotes/batch', handler: batchQuotesModule.batchQuotes },
  { path: '/tenants/settle', handler: settleTenantsModule.settleTenants },
  { path: '/invoices/create', handler: createInvoicesModule.createInvoices },
  { path: '/surveys/estimate', handler: estimateSurveysModule.estimateSurveys },
  { path: '/suppliers/review', handler: reviewSuppliersModule.reviewSuppliers },
  { path: '/campaigns/restore/:id', handler: restoreCampaignsModule.restoreCampaigns },
  { path: '/batches/transfer', handler: transferBatchesModule.transferBatches },
  { path: '/pickups/price', handler: pricePickupsModule.pricePickups },
  { path: '/tickets/publish', handler: publishTicketsModule.publishTickets },
  { path: '/seasons/submit', handler: submitSeasonsModule.submitSeasons },
  { path: '/quotes/hold', handler: holdQuotesModule.holdQuotes },
  { path: '/suppliers/notify', handler: notifySuppliersModule.notifySuppliers },
  { path: '/timesheets/detail', handler: detailTimesheetsModule.detailTimesheets },
  { path: '/assets/split', handler: splitAssetsModule.splitAssets },
  { path: '/contacts/close', handler: closeContactsModule.closeContacts },
  { path: '/contacts/close/draft', handler: closeContactsModule.storeCloseContacts },
  { path: '/workorders/close', handler: closeWorkordersModule.closeWorkorders },
  { path: '/tenants/assign', handler: assignTenantsModule.assignTenants },
  { path: '/vouchers/reserve', handler: reserveVouchersModule.reserveVouchers },
  { path: '/payouts/summarize', handler: summarizePayoutsModule.summarizePayouts },
  { path: '/claims/publish', handler: publishClaimsModule.publishClaims },
  { path: '/branches/reassign', handler: reassignBranchesModule.reassignBranches },
  { path: '/agreements/activate', handler: activateAgreementsModule.activateAgreements },
  { path: '/bookings/close', handler: closeBookingsModule.closeBookings },
  { path: '/bookings/close/draft', handler: closeBookingsModule.storeCloseBookings },
  { path: '/addresses/show', handler: showAddressesModule.showAddresses },
  { path: '/carts/create', handler: createCartsModule.createCarts },
  { path: '/allocations/extend', handler: extendAllocationsModule.extendAllocations },
  { path: '/enrollments/close', handler: closeEnrollmentsModule.closeEnrollments },
  { path: '/stores/update', handler: updateStoresModule.updateStores },
  { path: '/articles/batch', handler: batchArticlesModule.batchArticles },
  { path: '/registrations/prioritize', handler: prioritizeRegistrationsModule.prioritizeRegistrations },
  { path: '/rewards/submit', handler: submitRewardsModule.submitRewards },
  { path: '/devices/create', handler: createDevicesModule.createDevices },
  { path: '/warranties/list', handler: listWarrantiesModule.listWarranties },
  { path: '/pledges/approve', handler: approvePledgesModule.approvePledges },
  { path: '/invoices/reschedule', handler: rescheduleInvoicesModule.rescheduleInvoices },
  { path: '/leads/archive', handler: archiveLeadsModule.archiveLeads },
  { path: '/expenses/assign', handler: assignExpensesModule.assignExpenses },
  { path: '/trips/plan', handler: planTripsModule.planTrips },
  { path: '/leads/review', handler: reviewLeadsModule.reviewLeads },
  { path: '/accounts/review', handler: reviewAccountsModule.reviewAccounts },
  { path: '/orders/close', handler: closeOrdersModule.closeOrders },
  { path: '/projects/create', handler: createProjectsModule.createProjects },
  { path: '/fulfillments/restore', handler: restoreFulfillmentsModule.restoreFulfillments },
  { path: '/claims/reopen', handler: reopenClaimsModule.reopenClaims },
  { path: '/customers/finalize', handler: finalizeCustomersModule.finalizeCustomers },
  { path: '/trips/archive', handler: archiveTripsModule.archiveTrips },
  { path: '/deposits/notify', handler: notifyDepositsModule.notifyDeposits },
  { path: '/deposits/notify/draft', handler: notifyDepositsModule.storeNotifyDeposits },
  { path: '/credits/schedule', handler: scheduleCreditsModule.scheduleCredits },
  { path: '/invoices/duplicate', handler: duplicateInvoicesModule.duplicateInvoices },
  { path: '/proposals/pin', handler: pinProposalsModule.pinProposals },
  { path: '/reservations/confirm', handler: confirmReservationsModule.confirmReservations },
  { path: '/subscriptions/review', handler: reviewSubscriptionsModule.reviewSubscriptions },
  { path: '/contacts/create/:id', handler: createContactsModule.createContacts },
  { path: '/loans/approve', handler: approveLoansModule.approveLoans },
  { path: '/warranties/reconcile', handler: reconcileWarrantiesModule.reconcileWarranties },
  { path: '/shifts/confirm', handler: confirmShiftsModule.confirmShifts },
  { path: '/grants/create', handler: createGrantsModule.createGrants },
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
