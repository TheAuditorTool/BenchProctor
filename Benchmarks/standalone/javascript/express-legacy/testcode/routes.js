const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const trackTenantsModule = require('./benchmark_test_00001');
const reconcileRewardsModule = require('./benchmark_test_00004');
const detailMembershipsModule = require('./benchmark_test_00005');
const { batchCoupons } = require('./benchmark_test_00007');
const lockBenefitsModule = require('./benchmark_test_00009');
const reassignVouchersModule = require('./benchmark_test_00012');
const rescheduleDepositsModule = require('./benchmark_test_00014');
const notifyCreditsModule = require('./benchmark_test_00016');
const summarizeLessonsModule = require('./benchmark_test_00018');
const reviewTimesheetsModule = require('./benchmark_test_00022');
const rateUnitsModule = require('./benchmark_test_00024');
const { pauseReturns } = require('./benchmark_test_00026');
const reschedulePartnersModule = require('./benchmark_test_00029');
const priceTeamsModule = require('./benchmark_test_00035');
const estimateTeamsModule = require('./benchmark_test_00036');
const { submitAssets } = require('./benchmark_test_00039');
const reconcileExpensesModule = require('./benchmark_test_00041');
const { showGrants } = require('./benchmark_test_00043');
const closeBalancesModule = require('./benchmark_test_00049');
const planLocationsModule = require('./benchmark_test_00052');
const { activateDiscounts } = require('./benchmark_test_00058');
const { settleTeams } = require('./benchmark_test_00063');
const cancelBookingsModule = require('./benchmark_test_00069');
const { reviewCollections } = require('./benchmark_test_00072');
const { holdFacilities } = require('./benchmark_test_00073');
const { notifyStores } = require('./benchmark_test_00076');
const rateParcelsModule = require('./benchmark_test_00078');
const tallyEstimatesModule = require('./benchmark_test_00080');
const approveCouponsModule = require('./benchmark_test_00082');
const finalizeVendorsModule = require('./benchmark_test_00083');
const { restoreWarranties } = require('./benchmark_test_00086');
const { resumeDepartments } = require('./benchmark_test_00095');
const { showCategories } = require('./benchmark_test_00096');
const planKitsModule = require('./benchmark_test_00097');
const batchProposalsModule = require('./benchmark_test_00098');
const estimateReturnsModule = require('./benchmark_test_00099');
const rateWarrantiesModule = require('./benchmark_test_00100');
const { reopenDeliveries } = require('./benchmark_test_00102');
const reserveOrdersModule = require('./benchmark_test_00105');
const { assignDevices, storeAssignDevices } = require('./benchmark_test_00107');
const cancelLoansModule = require('./benchmark_test_00108');
const rescheduleDepartmentsModule = require('./benchmark_test_00110');
const { updateListings } = require('./benchmark_test_00111');
const submitFulfillmentsModule = require('./benchmark_test_00114');
const transferEstimatesModule = require('./benchmark_test_00115');
const activateRefundsModule = require('./benchmark_test_00117');
const { activateTrainings } = require('./benchmark_test_00124');
const { pinEstimates } = require('./benchmark_test_00129');
const finalizeCategoriesModule = require('./benchmark_test_00133');
const publishFulfillmentsModule = require('./benchmark_test_00134');
const trackBatchesModule = require('./benchmark_test_00136');
const confirmClaimsModule = require('./benchmark_test_00137');
const reschedulePackagesModule = require('./benchmark_test_00141');
const archiveTenantsModule = require('./benchmark_test_00142');
const { submitPackages } = require('./benchmark_test_00149');
const assignToursModule = require('./benchmark_test_00150');
const listTeamsModule = require('./benchmark_test_00152');
const { reopenMenus } = require('./benchmark_test_00155');
const rescheduleForecastsModule = require('./benchmark_test_00157');
const reviewRefundsModule = require('./benchmark_test_00158');
const scheduleCreditsModule = require('./benchmark_test_00164');
const { activateContacts } = require('./benchmark_test_00167');
const pauseDeliveriesModule = require('./benchmark_test_00169');
const priceVouchersModule = require('./benchmark_test_00175');
const rankMenusModule = require('./benchmark_test_00176');
const resumeEnrollmentsModule = require('./benchmark_test_00185');
const activateAssetsModule = require('./benchmark_test_00188');
const { trackCarriers } = require('./benchmark_test_00194');
const { submitMenus } = require('./benchmark_test_00195');
const notifyDispatchesModule = require('./benchmark_test_00196');
const showTrainingsModule = require('./benchmark_test_00198');
const scheduleEstimatesModule = require('./benchmark_test_00199');
const splitBenefitsModule = require('./benchmark_test_00201');
const rankSeasonsModule = require('./benchmark_test_00205');
const { updateGuests } = require('./benchmark_test_00206');
const trackClaimsModule = require('./benchmark_test_00207');
const mergeToursModule = require('./benchmark_test_00208');
const restoreCampaignsModule = require('./benchmark_test_00210');
const restoreTermsModule = require('./benchmark_test_00216');
const { duplicateLessons } = require('./benchmark_test_00226');
const reserveKitsModule = require('./benchmark_test_00227');
const suspendBenefitsModule = require('./benchmark_test_00228');
const priceDispatchesModule = require('./benchmark_test_00233');
const { splitProposals } = require('./benchmark_test_00236');
const showEventsModule = require('./benchmark_test_00238');
const pauseExpensesModule = require('./benchmark_test_00240');
const submitWarehousesModule = require('./benchmark_test_00245');
const rescheduleProjectsModule = require('./benchmark_test_00248');
const splitCouponsModule = require('./benchmark_test_00251');
const reviewRentalsModule = require('./benchmark_test_00252');
const { pinWarehouses } = require('./benchmark_test_00258');
const archiveProposalsModule = require('./benchmark_test_00260');
const showInvoicesModule = require('./benchmark_test_00267');
const rateDriversModule = require('./benchmark_test_00271');
const reassignTenantsModule = require('./benchmark_test_00272');
const { finalizeTimesheets } = require('./benchmark_test_00273');
const { archiveSegments } = require('./benchmark_test_00276');
const { finalizeRefunds } = require('./benchmark_test_00279');
const detailRostersModule = require('./benchmark_test_00281');
const { updateAgreements } = require('./benchmark_test_00283');
const estimateVouchersModule = require('./benchmark_test_00284');
const resumeReservationsModule = require('./benchmark_test_00285');
const planFacilitiesModule = require('./benchmark_test_00287');
const unlockPrescriptionsModule = require('./benchmark_test_00290');
const extendUnitsModule = require('./benchmark_test_00291');
const { priceCustomers } = require('./benchmark_test_00292');
const { holdJobs } = require('./benchmark_test_00293');
const resumeParcelsModule = require('./benchmark_test_00297');
const { settleProposals } = require('./benchmark_test_00298');
const publishRostersModule = require('./benchmark_test_00306');
const { confirmBenefits } = require('./benchmark_test_00307');
const trackReservationsModule = require('./benchmark_test_00310');
const { finalizePrescriptions } = require('./benchmark_test_00311');
const reserveCartsModule = require('./benchmark_test_00313');
const { finalizeDiscounts } = require('./benchmark_test_00314');
const { closePromotions } = require('./benchmark_test_00315');
const scheduleLessonsModule = require('./benchmark_test_00316');
const scheduleBadgesModule = require('./benchmark_test_00324');
const { approveAccounts } = require('./benchmark_test_00328');
const activatePackagesModule = require('./benchmark_test_00329');
const extendStoresModule = require('./benchmark_test_00330');
const closeLessonsModule = require('./benchmark_test_00334');
const archiveJobsModule = require('./benchmark_test_00338');
const reserveTransfersModule = require('./benchmark_test_00341');
const submitLeasesModule = require('./benchmark_test_00348');
const { resumeRegistrations } = require('./benchmark_test_00361');
const rescheduleDevicesModule = require('./benchmark_test_00362');
const rateSeasonsModule = require('./benchmark_test_00363');
const { notifyTasks } = require('./benchmark_test_00364');
const assignKitsModule = require('./benchmark_test_00368');
const confirmInspectionsModule = require('./benchmark_test_00369');
const { splitAssets } = require('./benchmark_test_00370');
const trackSubscriptionsModule = require('./benchmark_test_00373');
const transferLeadsModule = require('./benchmark_test_00374');
const restoreOrdersModule = require('./benchmark_test_00377');
const reserveTimesheetsModule = require('./benchmark_test_00380');
const pauseCampaignsModule = require('./benchmark_test_00382');
const { publishBatches } = require('./benchmark_test_00391');
const { rescheduleProposals } = require('./benchmark_test_00392');
const detailPositionsModule = require('./benchmark_test_00396');
const notifyClinicsModule = require('./benchmark_test_00397');
const { trackCourses } = require('./benchmark_test_00405');
const duplicatePickupsModule = require('./benchmark_test_00408');
const confirmCouponsModule = require('./benchmark_test_00414');
const reassignChannelsModule = require('./benchmark_test_00417');
const settleDispatchesModule = require('./benchmark_test_00419');
const extendPositionsModule = require('./benchmark_test_00421');
const unlockSeasonsModule = require('./benchmark_test_00422');
const { assignPackages } = require('./benchmark_test_00425');
const submitContactsModule = require('./benchmark_test_00427');
const transferMilestonesModule = require('./benchmark_test_00429');
const schedulePaymentsModule = require('./benchmark_test_00431');
const detailContactsModule = require('./benchmark_test_00435');
const { resumeCarts } = require('./benchmark_test_00440');
const transferAddressesModule = require('./benchmark_test_00442');
const batchVisitsModule = require('./benchmark_test_00443');
const confirmProposalsModule = require('./benchmark_test_00444');
const { createBudgets } = require('./benchmark_test_00447');
const settleCustomersModule = require('./benchmark_test_00454');
const reviewOrdersModule = require('./benchmark_test_00456');
const { summarizeBids } = require('./benchmark_test_00458');
const mergeWarehousesModule = require('./benchmark_test_00460');
const holdAgreementsModule = require('./benchmark_test_00461');
const { trackPayments } = require('./benchmark_test_00469');
const publishPeriodsModule = require('./benchmark_test_00470');
const prioritizeWorkordersModule = require('./benchmark_test_00471');
const approvePatientsModule = require('./benchmark_test_00472');
const { reviewCoupons } = require('./benchmark_test_00473');
const updateUnitsModule = require('./benchmark_test_00475');
const confirmDeliveriesModule = require('./benchmark_test_00481');
const reopenToursModule = require('./benchmark_test_00483');
const createCreditsModule = require('./benchmark_test_00486');
const confirmBidsModule = require('./benchmark_test_00492');
const estimateCouponsModule = require('./benchmark_test_00493');
const { splitBatches } = require('./benchmark_test_00495');
const duplicatePaymentsModule = require('./benchmark_test_00496');
const settleEstimatesModule = require('./benchmark_test_00497');
const { reopenLessons } = require('./benchmark_test_00498');
const batchPledgesModule = require('./benchmark_test_00499');
const { rateInvoices } = require('./benchmark_test_00503');
const { reassignDispatches } = require('./benchmark_test_00504');
const reserveVenuesModule = require('./benchmark_test_00515');
const { reschedulePrescriptions } = require('./benchmark_test_00516');
const { restoreSegments } = require('./benchmark_test_00517');
const ratePayoutsModule = require('./benchmark_test_00518');
const rankPlansModule = require('./benchmark_test_00519');
const notifyDiscountsModule = require('./benchmark_test_00520');
const { reopenBatches } = require('./benchmark_test_00523');
const confirmPaymentsModule = require('./benchmark_test_00528');
const { finalizeLoans } = require('./benchmark_test_00531');
const { duplicateTrainings } = require('./benchmark_test_00534');
const prioritizeBudgetsModule = require('./benchmark_test_00536');
const planPartnersModule = require('./benchmark_test_00537');
const notifyRegistrationsModule = require('./benchmark_test_00540');
const { confirmReceipts } = require('./benchmark_test_00548');
const listTripsModule = require('./benchmark_test_00549');
const rescheduleChannelsModule = require('./benchmark_test_00550');
const reopenPricesModule = require('./benchmark_test_00551');
const assignChannelsModule = require('./benchmark_test_00554');
const listArticlesModule = require('./benchmark_test_00555');
const holdCartsModule = require('./benchmark_test_00557');
const splitPatientsModule = require('./benchmark_test_00562');
const mergeSeasonsModule = require('./benchmark_test_00571');
const rankVehiclesModule = require('./benchmark_test_00573');
const estimateFacilitiesModule = require('./benchmark_test_00575');
const { pricePromotions } = require('./benchmark_test_00583');
const resumeLocationsModule = require('./benchmark_test_00584');
const splitLeasesModule = require('./benchmark_test_00585');
const { publishProducts } = require('./benchmark_test_00586');
const pinCollectionsModule = require('./benchmark_test_00587');
const createPromotionsModule = require('./benchmark_test_00589');
const { confirmDepartments } = require('./benchmark_test_00590');
const { submitReceipts } = require('./benchmark_test_00596');
const archiveDepositsModule = require('./benchmark_test_00600');
const { pinEnrollments } = require('./benchmark_test_00609');
const archiveMenusModule = require('./benchmark_test_00611');
const { reschedulePledges } = require('./benchmark_test_00614');
const duplicateChannelsModule = require('./benchmark_test_00618');
const publishPledgesModule = require('./benchmark_test_00619');
const activateTeamsModule = require('./benchmark_test_00625');
const { archiveTickets } = require('./benchmark_test_00627');
const prioritizeParcelsModule = require('./benchmark_test_00630');
const { reopenReceipts } = require('./benchmark_test_00631');
const resumeDepositsModule = require('./benchmark_test_00635');
const { updateEvents } = require('./benchmark_test_00638');
const { confirmBadges } = require('./benchmark_test_00639');
const { reconcileProposals, storeReconcileProposals } = require('./benchmark_test_00640');
const finalizeMilestonesModule = require('./benchmark_test_00646');
const rescheduleInstallmentsModule = require('./benchmark_test_00648');
const reviewRegistrationsModule = require('./benchmark_test_00649');
const batchBookingsModule = require('./benchmark_test_00654');
const archiveVisitsModule = require('./benchmark_test_00656');
const publishReceiptsModule = require('./benchmark_test_00658');
const listDevicesModule = require('./benchmark_test_00663');
const mergeBudgetsModule = require('./benchmark_test_00667');
const reconcilePromotionsModule = require('./benchmark_test_00669');
const approveGuestsModule = require('./benchmark_test_00670');
const reopenAppointmentsModule = require('./benchmark_test_00671');
const { holdCoupons } = require('./benchmark_test_00674');
const prioritizeTicketsModule = require('./benchmark_test_00681');
const { showDeliveries } = require('./benchmark_test_00683');
const archiveOrdersModule = require('./benchmark_test_00684');
const rateMenusModule = require('./benchmark_test_00686');
const mergeExpensesModule = require('./benchmark_test_00691');
const activateParcelsModule = require('./benchmark_test_00694');
const createListingsModule = require('./benchmark_test_00700');
const pauseTripsModule = require('./benchmark_test_00703');
const batchParcelsModule = require('./benchmark_test_00706');
const summarizeCoursesModule = require('./benchmark_test_00707');
const { transferOrders } = require('./benchmark_test_00708');
const settleSurveysModule = require('./benchmark_test_00709');
const restoreEstimatesModule = require('./benchmark_test_00710');
const resumeReturnsModule = require('./benchmark_test_00713');
const scheduleAddressesModule = require('./benchmark_test_00714');
const { reconcileDeposits } = require('./benchmark_test_00716');
const notifyLoansModule = require('./benchmark_test_00717');
const priceCollectionsModule = require('./benchmark_test_00720');
const duplicateCarriersModule = require('./benchmark_test_00723');
const createEstimatesModule = require('./benchmark_test_00725');
const createBadgesModule = require('./benchmark_test_00733');
const { scheduleTransfers } = require('./benchmark_test_00737');
const suspendPortfoliosModule = require('./benchmark_test_00741');
const resumePeriodsModule = require('./benchmark_test_00742');
const rateStoresModule = require('./benchmark_test_00745');
const { resumeVendors } = require('./benchmark_test_00750');
const confirmSurveysModule = require('./benchmark_test_00755');
const assignWorkordersModule = require('./benchmark_test_00756');
const { approveBadges } = require('./benchmark_test_00757');
const reviewBudgetsModule = require('./benchmark_test_00760');
const { detailAssets } = require('./benchmark_test_00763');
const prioritizeMembershipsModule = require('./benchmark_test_00765');
const reopenJobsModule = require('./benchmark_test_00768');
const rescheduleBatchesModule = require('./benchmark_test_00775');
const rescheduleLotsModule = require('./benchmark_test_00778');
const tallyFleetsModule = require('./benchmark_test_00779');
const createCategoriesModule = require('./benchmark_test_00780');
const { activateDrivers } = require('./benchmark_test_00790');
const finalizePromotionsModule = require('./benchmark_test_00793');
const mergeProjectsModule = require('./benchmark_test_00794');
const rateBudgetsModule = require('./benchmark_test_00797');
const { restoreShifts } = require('./benchmark_test_00798');
const assignDepositsModule = require('./benchmark_test_00803');
const closeMembershipsModule = require('./benchmark_test_00806');
const duplicateInstallmentsModule = require('./benchmark_test_00808');
const rescheduleTermsModule = require('./benchmark_test_00809');
const notifyTransfersModule = require('./benchmark_test_00810');
const reopenDevicesModule = require('./benchmark_test_00811');
const rescheduleTenantsModule = require('./benchmark_test_00813');
const pinProposalsModule = require('./benchmark_test_00814');
const pauseEventsModule = require('./benchmark_test_00819');
const { priceStores } = require('./benchmark_test_00824');
const publishPayoutsModule = require('./benchmark_test_00828');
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
app.route('/tenants/track').post(asyncHandler(trackTenantsModule.trackTenants));
app.post('/vehicles/reassign', asyncHandler(require('./benchmark_test_00002')));
app.route('/rewards/reconcile').post(asyncHandler(reconcileRewardsModule.reconcileRewards));
app.post('/listings/notify/:id', asyncHandler(require('./benchmark_test_00006')));
app.route('/coupons/batch').post(asyncHandler(batchCoupons));
app.use('/appointments', require('./benchmark_test_00008'));
app.post('/leases/approve', asyncHandler(require('./benchmark_test_00011')));
require('./benchmark_test_00013')(app);
app.route('/deposits/reschedule').post(asyncHandler(rescheduleDepositsModule.rescheduleDeposits));
app.route('/credits/notify').post(asyncHandler(notifyCreditsModule.notifyCredits));
app.use('/benefits', require('./benchmark_test_00017'));
require('./benchmark_test_00019')(app);
app.post('/registrations/pin', asyncHandler(require('./benchmark_test_00020')));
app.post('/lots/close', asyncHandler(require('./benchmark_test_00021')));
app.route('/timesheets/review').post(asyncHandler(reviewTimesheetsModule.reviewTimesheets));
require('./benchmark_test_00025')(app);
app.route('/returns/pause').post(asyncHandler(pauseReturns));
app.post('/campaigns/approve', asyncHandler(require('./benchmark_test_00028')));
require('./benchmark_test_00030')(app);
app.post('/shifts/rate', asyncHandler(require('./benchmark_test_00031').rateShifts));
app.post('/deposits/update', asyncHandler(require('./benchmark_test_00032').updateDeposits));
require('./benchmark_test_00033')(app);
app.post('/bookings/summarize', asyncHandler(require('./benchmark_test_00034').summarizeBookings));
app.post('/bookings/summarize/draft', asyncHandler(require('./benchmark_test_00034').storeSummarizeBookings));
app.route('/teams/price').post(asyncHandler(priceTeamsModule.priceTeams));
app.post('/trainings/suspend', asyncHandler(require('./benchmark_test_00038').suspendTrainings));
app.route('/assets/submit').post(asyncHandler(submitAssets));
app.use('/rentals', require('./benchmark_test_00042'));
app.route('/grants/show').post(asyncHandler(showGrants));
require('./benchmark_test_00044')(app);
app.post('/credits/activate', asyncHandler(require('./benchmark_test_00046').activateCredits));
app.post('/deliveries/update', asyncHandler(require('./benchmark_test_00048').updateDeliveries));
app.route('/balances/close').post(asyncHandler(closeBalancesModule.closeBalances));
require('./benchmark_test_00050')(app);
app.use('/inspections', require('./benchmark_test_00053'));
app.post('/units/close/:id', asyncHandler(require('./benchmark_test_00054').closeUnits));
app.post('/locations/create', asyncHandler(require('./benchmark_test_00055')));
require('./benchmark_test_00057')(app);
app.route('/discounts/activate').post(asyncHandler(activateDiscounts));
app.post('/benefits/transfer', asyncHandler(require('./benchmark_test_00059').transferBenefits));
require('./benchmark_test_00061')(app);
app.route('/teams/settle').post(asyncHandler(settleTeams));
require('./benchmark_test_00064')(app);
app.use('/facilities', require('./benchmark_test_00065'));
require('./benchmark_test_00066')(app);
app.use('/leads', require('./benchmark_test_00067'));
require('./benchmark_test_00068')(app);
require('./benchmark_test_00070')(app);
app.post('/fleets/pause', asyncHandler(require('./benchmark_test_00071').pauseFleets));
app.route('/collections/review').post(asyncHandler(reviewCollections));
app.route('/facilities/hold').post(asyncHandler(holdFacilities));
require('./benchmark_test_00074')(app);
app.use('/addresses', require('./benchmark_test_00075'));
app.route('/stores/notify').post(asyncHandler(notifyStores));
require('./benchmark_test_00077')(app);
app.route('/parcels/rate').post(asyncHandler(rateParcelsModule.rateParcels));
app.post('/visits/plan', asyncHandler(require('./benchmark_test_00079')));
app.route('/estimates/tally').post(asyncHandler(tallyEstimatesModule.tallyEstimates));
app.post('/timesheets/tally', asyncHandler(require('./benchmark_test_00081')));
app.post('/inspections/estimate', asyncHandler(require('./benchmark_test_00084').estimateInspections));
require('./benchmark_test_00085')(app);
app.route('/warranties/restore').post(asyncHandler(restoreWarranties));
app.post('/rewards/restore', asyncHandler(require('./benchmark_test_00087')));
require('./benchmark_test_00088')(app);
require('./benchmark_test_00090')(app);
require('./benchmark_test_00091')(app);
require('./benchmark_test_00092')(app);
app.post('/dispatches/confirm', asyncHandler(require('./benchmark_test_00093')));
require('./benchmark_test_00094')(app);
app.route('/departments/resume').post(asyncHandler(resumeDepartments));
app.route('/categories/show').post(asyncHandler(showCategories));
app.route('/returns/estimate').post(asyncHandler(estimateReturnsModule.estimateReturns));
app.route('/warranties/rate').post(asyncHandler(rateWarrantiesModule.rateWarranties));
require('./benchmark_test_00101')(app);
app.route('/deliveries/reopen').post(asyncHandler(reopenDeliveries));
app.post('/dispatches/reconcile', asyncHandler(require('./benchmark_test_00103').reconcileDispatches));
app.post('/parcels/list', asyncHandler(require('./benchmark_test_00104').listParcels));
app.route('/orders/reserve').post(asyncHandler(reserveOrdersModule.reserveOrders));
require('./benchmark_test_00106')(app);
app.route('/devices/assign').post(asyncHandler(assignDevices));
app.route('/devices/assign/draft').post(asyncHandler(storeAssignDevices));
app.route('/loans/cancel').post(asyncHandler(cancelLoansModule.cancelLoans));
require('./benchmark_test_00109')(app);
app.route('/listings/update').post(asyncHandler(updateListings));
require('./benchmark_test_00112')(app);
app.post('/forecasts/lock', asyncHandler(require('./benchmark_test_00113')));
require('./benchmark_test_00118')(app);
app.post('/kits/update', asyncHandler(require('./benchmark_test_00120').updateKits));
app.post('/dispatches/extend', asyncHandler(require('./benchmark_test_00121').extendDispatches));
require('./benchmark_test_00122')(app);
app.post('/trainings/pause', asyncHandler(require('./benchmark_test_00123').pauseTrainings));
app.route('/trainings/activate').post(asyncHandler(activateTrainings));
app.post('/channels/submit', asyncHandler(require('./benchmark_test_00125')));
require('./benchmark_test_00126')(app);
require('./benchmark_test_00127')(app);
app.post('/parcels/publish', asyncHandler(require('./benchmark_test_00128')));
app.route('/estimates/pin').post(asyncHandler(pinEstimates));
app.post('/events/price', asyncHandler(require('./benchmark_test_00132').priceEvents));
app.post('/events/price/draft', asyncHandler(require('./benchmark_test_00132').storePriceEvents));
app.route('/categories/finalize').post(asyncHandler(finalizeCategoriesModule.finalizeCategories));
app.use('/contracts', require('./benchmark_test_00135'));
app.post('/deliveries/rate', asyncHandler(require('./benchmark_test_00138').rateDeliveries));
require('./benchmark_test_00140')(app);
app.route('/packages/reschedule').post(asyncHandler(reschedulePackagesModule.reschedulePackages));
require('./benchmark_test_00143')(app);
require('./benchmark_test_00144')(app);
app.post('/positions/submit', asyncHandler(require('./benchmark_test_00145')));
app.use('/wishlists', require('./benchmark_test_00146'));
app.post('/returns/reconcile', asyncHandler(require('./benchmark_test_00147').reconcileReturns));
require('./benchmark_test_00148')(app);
app.route('/packages/submit').post(asyncHandler(submitPackages));
app.route('/tours/assign').post(asyncHandler(assignToursModule.assignTours));
require('./benchmark_test_00151')(app);
app.route('/menus/reopen').post(asyncHandler(reopenMenus));
app.use('/stores', require('./benchmark_test_00159'));
require('./benchmark_test_00160')(app);
app.post('/departments/detail', asyncHandler(require('./benchmark_test_00162').detailDepartments));
app.post('/customers/split', asyncHandler(require('./benchmark_test_00163')));
app.post('/leases/hold', asyncHandler(require('./benchmark_test_00165').holdLeases));
app.post('/leases/hold/draft', asyncHandler(require('./benchmark_test_00165').storeHoldLeases));
app.post('/ratings/split', asyncHandler(require('./benchmark_test_00166')));
app.route('/contacts/activate').post(asyncHandler(activateContacts));
app.use('/payments', require('./benchmark_test_00170'));
require('./benchmark_test_00172')(app);
require('./benchmark_test_00173')(app);
app.post('/segments/rate', asyncHandler(require('./benchmark_test_00174')));
app.route('/menus/rank').post(asyncHandler(rankMenusModule.rankMenus));
app.post('/courses/lock', asyncHandler(require('./benchmark_test_00177').lockCourses));
app.post('/agreements/confirm', asyncHandler(require('./benchmark_test_00178').confirmAgreements));
require('./benchmark_test_00179')(app);
app.post('/reviews/unlock', asyncHandler(require('./benchmark_test_00183')));
app.post('/expenses/cancel', asyncHandler(require('./benchmark_test_00184')));
app.use('/periods', require('./benchmark_test_00186'));
app.use('/units', require('./benchmark_test_00189'));
app.post('/jobs/finalize', asyncHandler(require('./benchmark_test_00190')));
app.post('/pledges/track', asyncHandler(require('./benchmark_test_00191').trackPledges));
app.route('/carriers/track').post(asyncHandler(trackCarriers));
app.route('/menus/submit').post(asyncHandler(submitMenus));
require('./benchmark_test_00200')(app);
app.route('/benefits/split').post(asyncHandler(splitBenefitsModule.splitBenefits));
app.post('/donations/assign', asyncHandler(require('./benchmark_test_00203').assignDonations));
app.route('/seasons/rank').post(asyncHandler(rankSeasonsModule.rankSeasons));
app.route('/guests/update').post(asyncHandler(updateGuests));
require('./benchmark_test_00209')(app);
require('./benchmark_test_00213')(app);
require('./benchmark_test_00214')(app);
app.route('/terms/restore').post(asyncHandler(restoreTermsModule.restoreTerms));
app.route('/terms/restore/draft').post(asyncHandler(restoreTermsModule.storeRestoreTerms));
app.post('/purchases/duplicate', asyncHandler(require('./benchmark_test_00219')));
app.post('/purchases/duplicate/draft', asyncHandler(require('./benchmark_test_00219').storeDuplicatePurchases));
require('./benchmark_test_00220')(app);
app.post('/warranties/cancel', asyncHandler(require('./benchmark_test_00222').cancelWarranties));
require('./benchmark_test_00223')(app);
require('./benchmark_test_00224')(app);
app.use('/expenses', require('./benchmark_test_00225'));
app.route('/lessons/duplicate').post(asyncHandler(duplicateLessons));
app.post('/timesheets/transfer', asyncHandler(require('./benchmark_test_00229').transferTimesheets));
app.use('/deliveries', require('./benchmark_test_00230'));
app.post('/trainings/notify', asyncHandler(require('./benchmark_test_00231')));
app.use('/collections', require('./benchmark_test_00232'));
require('./benchmark_test_00234')(app);
app.post('/packages/confirm', asyncHandler(require('./benchmark_test_00235').confirmPackages));
app.route('/proposals/split').post(asyncHandler(splitProposals));
app.post('/jobs/list', asyncHandler(require('./benchmark_test_00237').listJobs));
app.route('/expenses/pause/:id').post(asyncHandler(pauseExpensesModule.pauseExpenses));
require('./benchmark_test_00241')(app);
app.post('/suppliers/approve', asyncHandler(require('./benchmark_test_00242')));
app.post('/patients/merge/:id', asyncHandler(require('./benchmark_test_00243')));
require('./benchmark_test_00244')(app);
app.route('/warehouses/submit').post(asyncHandler(submitWarehousesModule.submitWarehouses));
app.route('/warehouses/submit/draft').post(asyncHandler(submitWarehousesModule.storeSubmitWarehouses));
app.post('/claims/rate', asyncHandler(require('./benchmark_test_00246').rateClaims));
app.route('/projects/reschedule').post(asyncHandler(rescheduleProjectsModule.rescheduleProjects));
require('./benchmark_test_00249')(app);
app.use('/receipts', require('./benchmark_test_00250'));
app.route('/coupons/split').post(asyncHandler(splitCouponsModule.splitCoupons));
app.route('/coupons/split/draft').post(asyncHandler(splitCouponsModule.storeSplitCoupons));
app.use('/donations', require('./benchmark_test_00253'));
require('./benchmark_test_00254')(app);
require('./benchmark_test_00256')(app);
app.route('/warehouses/pin/:id').post(asyncHandler(pinWarehouses));
app.post('/refunds/rank', asyncHandler(require('./benchmark_test_00261')));
require('./benchmark_test_00263')(app);
app.use('/deliveries', require('./benchmark_test_00264'));
require('./benchmark_test_00265')(app);
app.use('/rosters', require('./benchmark_test_00266'));
require('./benchmark_test_00268')(app);
app.use('/bids', require('./benchmark_test_00270'));
app.route('/timesheets/finalize').post(asyncHandler(finalizeTimesheets));
app.post('/donations/detail', asyncHandler(require('./benchmark_test_00275')));
app.route('/segments/archive').post(asyncHandler(archiveSegments));
app.route('/refunds/finalize').post(asyncHandler(finalizeRefunds));
app.use('/contacts', require('./benchmark_test_00280'));
app.route('/rosters/detail').post(asyncHandler(detailRostersModule.detailRosters));
app.use('/campaigns', require('./benchmark_test_00282'));
app.route('/agreements/update').post(asyncHandler(updateAgreements));
app.route('/vouchers/estimate').post(asyncHandler(estimateVouchersModule.estimateVouchers));
app.route('/reservations/resume').post(asyncHandler(resumeReservationsModule.resumeReservations));
app.use('/units', require('./benchmark_test_00286'));
app.use('/surveys', require('./benchmark_test_00288'));
app.route('/prescriptions/unlock').post(asyncHandler(unlockPrescriptionsModule.unlockPrescriptions));
app.route('/units/extend').post(asyncHandler(extendUnitsModule.extendUnits));
app.route('/customers/price').post(asyncHandler(priceCustomers));
app.route('/jobs/hold').post(asyncHandler(holdJobs));
app.post('/products/transfer', asyncHandler(require('./benchmark_test_00294')));
app.route('/parcels/resume').post(asyncHandler(resumeParcelsModule.resumeParcels));
app.route('/proposals/settle').post(asyncHandler(settleProposals));
app.post('/reservations/summarize', asyncHandler(require('./benchmark_test_00299').summarizeReservations));
app.use('/terms', require('./benchmark_test_00300'));
app.post('/projects/hold', asyncHandler(require('./benchmark_test_00301').holdProjects));
app.use('/balances', require('./benchmark_test_00302'));
app.use('/leads', require('./benchmark_test_00305'));
app.route('/rosters/publish/:id').post(asyncHandler(publishRostersModule.publishRosters));
app.route('/benefits/confirm').post(asyncHandler(confirmBenefits));
app.use('/returns', require('./benchmark_test_00309'));
app.route('/reservations/track').post(asyncHandler(trackReservationsModule.trackReservations));
app.route('/prescriptions/finalize').post(asyncHandler(finalizePrescriptions));
require('./benchmark_test_00312')(app);
app.route('/discounts/finalize').post(asyncHandler(finalizeDiscounts));
app.route('/promotions/close').post(asyncHandler(closePromotions));
require('./benchmark_test_00317')(app);
require('./benchmark_test_00318')(app);
app.post('/accounts/price', asyncHandler(require('./benchmark_test_00319').priceAccounts));
app.post('/warehouses/prioritize', asyncHandler(require('./benchmark_test_00320').prioritizeWarehouses));
app.use('/guests', require('./benchmark_test_00321'));
require('./benchmark_test_00323')(app);
app.route('/badges/schedule').post(asyncHandler(scheduleBadgesModule.scheduleBadges));
require('./benchmark_test_00325')(app);
app.post('/estimates/suspend', asyncHandler(require('./benchmark_test_00326')));
app.post('/leases/reassign', asyncHandler(require('./benchmark_test_00327').reassignLeases));
app.route('/accounts/approve').post(asyncHandler(approveAccounts));
app.route('/packages/activate').post(asyncHandler(activatePackagesModule.activatePackages));
app.route('/stores/extend').post(asyncHandler(extendStoresModule.extendStores));
require('./benchmark_test_00331')(app);
app.post('/orders/settle', asyncHandler(require('./benchmark_test_00333')));
app.route('/lessons/close').post(asyncHandler(closeLessonsModule.closeLessons));
app.post('/parcels/reassign', asyncHandler(require('./benchmark_test_00336').reassignParcels));
require('./benchmark_test_00337')(app);
app.use('/reviews', require('./benchmark_test_00339'));
app.use('/receipts', require('./benchmark_test_00342'));
app.post('/collections/merge', asyncHandler(require('./benchmark_test_00343')));
app.post('/warranties/detail', asyncHandler(require('./benchmark_test_00344').detailWarranties));
app.post('/seasons/suspend', asyncHandler(require('./benchmark_test_00345')));
app.post('/jobs/assign', asyncHandler(require('./benchmark_test_00346')));
app.post('/portfolios/unlock', asyncHandler(require('./benchmark_test_00347')));
require('./benchmark_test_00349')(app);
require('./benchmark_test_00350')(app);
require('./benchmark_test_00352')(app);
require('./benchmark_test_00353')(app);
require('./benchmark_test_00354')(app);
require('./benchmark_test_00355')(app);
require('./benchmark_test_00356')(app);
app.use('/carriers', require('./benchmark_test_00358'));
app.route('/registrations/resume').post(asyncHandler(resumeRegistrations));
app.route('/devices/reschedule').post(asyncHandler(rescheduleDevicesModule.rescheduleDevices));
app.route('/seasons/rate/:id').post(asyncHandler(rateSeasonsModule.rateSeasons));
app.route('/tasks/notify').post(asyncHandler(notifyTasks));
app.use('/promotions', require('./benchmark_test_00365'));
app.post('/memberships/merge', asyncHandler(require('./benchmark_test_00366').mergeMemberships));
require('./benchmark_test_00367')(app);
app.route('/assets/split').post(asyncHandler(splitAssets));
app.use('/rewards', require('./benchmark_test_00371'));
app.use('/channels', require('./benchmark_test_00372'));
app.route('/subscriptions/track').post(asyncHandler(trackSubscriptionsModule.trackSubscriptions));
app.route('/leads/transfer').post(asyncHandler(transferLeadsModule.transferLeads));
app.post('/surveys/list', asyncHandler(require('./benchmark_test_00375')));
app.route('/orders/restore').post(asyncHandler(restoreOrdersModule.restoreOrders));
app.post('/teams/close', asyncHandler(require('./benchmark_test_00378')));
require('./benchmark_test_00381')(app);
app.post('/surveys/estimate', asyncHandler(require('./benchmark_test_00383').estimateSurveys));
require('./benchmark_test_00384')(app);
app.post('/rewards/merge', asyncHandler(require('./benchmark_test_00385')));
app.post('/prescriptions/close', asyncHandler(require('./benchmark_test_00386').closePrescriptions));
require('./benchmark_test_00387')(app);
app.use('/facilities', require('./benchmark_test_00388'));
app.use('/contracts', require('./benchmark_test_00390'));
app.route('/batches/publish').post(asyncHandler(publishBatches));
app.route('/proposals/reschedule').post(asyncHandler(rescheduleProposals));
app.post('/appointments/price', asyncHandler(require('./benchmark_test_00394').priceAppointments));
app.use('/returns', require('./benchmark_test_00399'));
require('./benchmark_test_00400')(app);
require('./benchmark_test_00402')(app);
app.use('/orders', require('./benchmark_test_00403'));
app.post('/segments/detail', asyncHandler(require('./benchmark_test_00404')));
app.route('/courses/track').post(asyncHandler(trackCourses));
require('./benchmark_test_00406')(app);
app.post('/subscriptions/suspend', asyncHandler(require('./benchmark_test_00409')));
require('./benchmark_test_00410')(app);
app.post('/batches/merge', asyncHandler(require('./benchmark_test_00411').mergeBatches));
app.post('/quotes/price', asyncHandler(require('./benchmark_test_00413')));
app.route('/coupons/confirm').post(asyncHandler(confirmCouponsModule.confirmCoupons));
app.post('/lessons/detail', asyncHandler(require('./benchmark_test_00415').detailLessons));
app.post('/orders/close', asyncHandler(require('./benchmark_test_00416')));
app.route('/channels/reassign').post(asyncHandler(reassignChannelsModule.reassignChannels));
app.post('/accounts/update', asyncHandler(require('./benchmark_test_00418').updateAccounts));
require('./benchmark_test_00423')(app);
app.post('/plans/pause', asyncHandler(require('./benchmark_test_00424')));
app.route('/packages/assign').post(asyncHandler(assignPackages));
app.use('/categories', require('./benchmark_test_00426'));
app.route('/contacts/submit').post(asyncHandler(submitContactsModule.submitContacts));
require('./benchmark_test_00428')(app);
app.route('/milestones/transfer').post(asyncHandler(transferMilestonesModule.transferMilestones));
app.use('/trips', require('./benchmark_test_00430'));
app.post('/tours/suspend', asyncHandler(require('./benchmark_test_00432')));
require('./benchmark_test_00433')(app);
require('./benchmark_test_00434')(app);
app.post('/orders/prioritize', asyncHandler(require('./benchmark_test_00436').prioritizeOrders));
require('./benchmark_test_00437')(app);
require('./benchmark_test_00438')(app);
app.route('/carts/resume').post(asyncHandler(resumeCarts));
require('./benchmark_test_00441')(app);
app.route('/visits/batch').post(asyncHandler(batchVisitsModule.batchVisits));
require('./benchmark_test_00445')(app);
app.use('/packages', require('./benchmark_test_00446'));
app.route('/budgets/create').post(asyncHandler(createBudgets));
require('./benchmark_test_00448')(app);
require('./benchmark_test_00450')(app);
app.post('/enrollments/reopen', asyncHandler(require('./benchmark_test_00451')));
app.post('/leads/assign', asyncHandler(require('./benchmark_test_00452')));
require('./benchmark_test_00455')(app);
app.route('/orders/review').post(asyncHandler(reviewOrdersModule.reviewOrders));
app.route('/bids/summarize').post(asyncHandler(summarizeBids));
app.post('/packages/rank', asyncHandler(require('./benchmark_test_00459')));
app.post('/packages/rank/draft', asyncHandler(require('./benchmark_test_00459').storeRankPackages));
app.route('/agreements/hold').post(asyncHandler(holdAgreementsModule.holdAgreements));
app.route('/agreements/hold/draft').post(asyncHandler(holdAgreementsModule.storeHoldAgreements));
app.use('/payouts', require('./benchmark_test_00462'));
require('./benchmark_test_00463')(app);
app.post('/departments/batch', asyncHandler(require('./benchmark_test_00464')));
app.post('/guests/reschedule', asyncHandler(require('./benchmark_test_00465').rescheduleGuests));
app.use('/dispatches', require('./benchmark_test_00466'));
app.post('/units/transfer', asyncHandler(require('./benchmark_test_00467').transferUnits));
app.post('/tickets/resume', asyncHandler(require('./benchmark_test_00468').resumeTickets));
app.route('/payments/track').post(asyncHandler(trackPayments));
app.route('/coupons/review').post(asyncHandler(reviewCoupons));
app.use('/units', require('./benchmark_test_00474'));
require('./benchmark_test_00477')(app);
require('./benchmark_test_00478')(app);
require('./benchmark_test_00479')(app);
app.post('/prescriptions/extend', asyncHandler(require('./benchmark_test_00480')));
app.route('/deliveries/confirm').post(asyncHandler(confirmDeliveriesModule.confirmDeliveries));
app.route('/tours/reopen').post(asyncHandler(reopenToursModule.reopenTours));
app.post('/tours/reconcile', asyncHandler(require('./benchmark_test_00484').reconcileTours));
app.post('/proposals/review', asyncHandler(require('./benchmark_test_00485')));
app.use('/inspections', require('./benchmark_test_00487'));
app.use('/assets', require('./benchmark_test_00488'));
app.use('/refunds', require('./benchmark_test_00489'));
app.post('/enrollments/assign', asyncHandler(require('./benchmark_test_00490').assignEnrollments));
app.post('/trips/lock', asyncHandler(require('./benchmark_test_00494').lockTrips));
app.route('/batches/split').post(asyncHandler(splitBatches));
app.route('/payments/duplicate').post(asyncHandler(duplicatePaymentsModule.duplicatePayments));
app.route('/estimates/settle').post(asyncHandler(settleEstimatesModule.settleEstimates));
app.route('/lessons/reopen').post(asyncHandler(reopenLessons));
require('./benchmark_test_00500')(app);
app.use('/timesheets', require('./benchmark_test_00501'));
app.post('/bookings/reconcile', asyncHandler(require('./benchmark_test_00502')));
app.route('/invoices/rate').post(asyncHandler(rateInvoices));
app.route('/dispatches/reassign').post(asyncHandler(reassignDispatches));
app.use('/branches', require('./benchmark_test_00505'));
app.post('/units/restore', asyncHandler(require('./benchmark_test_00506').restoreUnits));
app.post('/pledges/settle', asyncHandler(require('./benchmark_test_00507')));
app.use('/articles', require('./benchmark_test_00508'));
require('./benchmark_test_00509')(app);
app.post('/returns/schedule', asyncHandler(require('./benchmark_test_00510').scheduleReturns));
app.post('/vendors/batch', asyncHandler(require('./benchmark_test_00511')));
require('./benchmark_test_00512')(app);
require('./benchmark_test_00513')(app);
app.post('/warehouses/settle', asyncHandler(require('./benchmark_test_00514').settleWarehouses));
app.route('/prescriptions/reschedule').post(asyncHandler(reschedulePrescriptions));
app.route('/segments/restore').post(asyncHandler(restoreSegments));
app.route('/batches/reopen').post(asyncHandler(reopenBatches));
app.post('/contacts/hold', asyncHandler(require('./benchmark_test_00524')));
require('./benchmark_test_00526')(app);
app.route('/payments/confirm').post(asyncHandler(confirmPaymentsModule.confirmPayments));
app.post('/expenses/create', asyncHandler(require('./benchmark_test_00529').createExpenses));
app.post('/returns/finalize', asyncHandler(require('./benchmark_test_00530')));
app.route('/loans/finalize').post(asyncHandler(finalizeLoans));
app.post('/budgets/submit', asyncHandler(require('./benchmark_test_00532')));
require('./benchmark_test_00533')(app);
app.route('/trainings/duplicate').post(asyncHandler(duplicateTrainings));
app.use('/segments', require('./benchmark_test_00535'));
app.route('/budgets/prioritize').post(asyncHandler(prioritizeBudgetsModule.prioritizeBudgets));
app.post('/products/approve', asyncHandler(require('./benchmark_test_00539')));
app.post('/listings/reschedule', asyncHandler(require('./benchmark_test_00542').rescheduleListings));
app.use('/segments', require('./benchmark_test_00543'));
app.post('/packages/show', asyncHandler(require('./benchmark_test_00544').showPackages));
app.post('/tasks/reserve', asyncHandler(require('./benchmark_test_00546')));
app.route('/receipts/confirm').post(asyncHandler(confirmReceipts));
require('./benchmark_test_00552')(app);
app.post('/payments/publish', asyncHandler(require('./benchmark_test_00553').publishPayments));
app.route('/articles/list').post(asyncHandler(listArticlesModule.listArticles));
require('./benchmark_test_00556')(app);
app.use('/surveys', require('./benchmark_test_00559'));
app.post('/enrollments/rank', asyncHandler(require('./benchmark_test_00560').rankEnrollments));
app.use('/workorders', require('./benchmark_test_00561'));
app.route('/patients/split').post(asyncHandler(splitPatientsModule.splitPatients));
app.post('/seasons/finalize', asyncHandler(require('./benchmark_test_00563').finalizeSeasons));
require('./benchmark_test_00565')(app);
require('./benchmark_test_00567')(app);
app.post('/itineraries/settle', asyncHandler(require('./benchmark_test_00568')));
app.post('/parcels/suspend', asyncHandler(require('./benchmark_test_00570')));
app.post('/itineraries/prioritize', asyncHandler(require('./benchmark_test_00572')));
app.route('/vehicles/rank').post(asyncHandler(rankVehiclesModule.rankVehicles));
app.post('/memberships/reschedule', asyncHandler(require('./benchmark_test_00574').rescheduleMemberships));
app.route('/facilities/estimate').post(asyncHandler(estimateFacilitiesModule.estimateFacilities));
app.use('/listings', require('./benchmark_test_00576'));
app.post('/pledges/resume', asyncHandler(require('./benchmark_test_00579')));
require('./benchmark_test_00580')(app);
app.route('/promotions/price').post(asyncHandler(pricePromotions));
app.route('/products/publish').post(asyncHandler(publishProducts));
app.route('/collections/pin').post(asyncHandler(pinCollectionsModule.pinCollections));
app.route('/promotions/create').post(asyncHandler(createPromotionsModule.createPromotions));
app.route('/departments/confirm').post(asyncHandler(confirmDepartments));
app.use('/estimates', require('./benchmark_test_00592'));
app.post('/agreements/batch', asyncHandler(require('./benchmark_test_00593')));
app.post('/bids/price', asyncHandler(require('./benchmark_test_00594')));
app.use('/forecasts', require('./benchmark_test_00595'));
app.route('/receipts/submit').post(asyncHandler(submitReceipts));
require('./benchmark_test_00598')(app);
require('./benchmark_test_00599')(app);
require('./benchmark_test_00601')(app);
app.post('/itineraries/reschedule', asyncHandler(require('./benchmark_test_00603')));
app.post('/tenants/plan', asyncHandler(require('./benchmark_test_00604')));
app.post('/segments/extend', asyncHandler(require('./benchmark_test_00605').extendSegments));
require('./benchmark_test_00606')(app);
require('./benchmark_test_00608')(app);
app.route('/enrollments/pin/:id').post(asyncHandler(pinEnrollments));
require('./benchmark_test_00610')(app);
app.route('/menus/archive').post(asyncHandler(archiveMenusModule.archiveMenus));
app.post('/partners/approve', asyncHandler(require('./benchmark_test_00612').approvePartners));
require('./benchmark_test_00613')(app);
app.route('/pledges/reschedule').post(asyncHandler(reschedulePledges));
require('./benchmark_test_00615')(app);
app.use('/rentals', require('./benchmark_test_00616'));
app.post('/carts/show', asyncHandler(require('./benchmark_test_00617')));
app.post('/carts/show/draft', asyncHandler(require('./benchmark_test_00617').storeShowCarts));
require('./benchmark_test_00620')(app);
require('./benchmark_test_00621')(app);
app.post('/visits/reserve', asyncHandler(require('./benchmark_test_00623')));
app.use('/purchases', require('./benchmark_test_00626'));
app.route('/tickets/archive').post(asyncHandler(archiveTickets));
app.use('/tours', require('./benchmark_test_00628'));
require('./benchmark_test_00629')(app);
app.route('/receipts/reopen').post(asyncHandler(reopenReceipts));
require('./benchmark_test_00632')(app);
app.use('/articles', require('./benchmark_test_00633'));
app.use('/lots', require('./benchmark_test_00636'));
app.use('/fleets', require('./benchmark_test_00637'));
app.route('/events/update').post(asyncHandler(updateEvents));
app.route('/badges/confirm').post(asyncHandler(confirmBadges));
app.route('/proposals/reconcile').post(asyncHandler(reconcileProposals));
app.route('/proposals/reconcile/draft').post(asyncHandler(storeReconcileProposals));
app.use('/forecasts', require('./benchmark_test_00641'));
require('./benchmark_test_00642')(app);
app.post('/menus/close', asyncHandler(require('./benchmark_test_00643')));
app.post('/collections/notify', asyncHandler(require('./benchmark_test_00644').notifyCollections));
require('./benchmark_test_00645')(app);
app.route('/milestones/finalize').post(asyncHandler(finalizeMilestonesModule.finalizeMilestones));
app.post('/events/notify', asyncHandler(require('./benchmark_test_00647')));
app.post('/carts/update', asyncHandler(require('./benchmark_test_00650')));
app.use('/rentals', require('./benchmark_test_00651'));
app.use('/pledges', require('./benchmark_test_00652'));
app.route('/bookings/batch/:id').post(asyncHandler(batchBookingsModule.batchBookings));
app.post('/branches/settle', asyncHandler(require('./benchmark_test_00655')));
app.route('/visits/archive').post(asyncHandler(archiveVisitsModule.archiveVisits));
require('./benchmark_test_00657')(app);
app.post('/terms/tally', asyncHandler(require('./benchmark_test_00659')));
app.post('/collections/reassign', asyncHandler(require('./benchmark_test_00661')));
app.post('/lessons/extend', asyncHandler(require('./benchmark_test_00662').extendLessons));
app.route('/devices/list').post(asyncHandler(listDevicesModule.listDevices));
app.route('/devices/list/draft').post(asyncHandler(listDevicesModule.storeListDevices));
require('./benchmark_test_00664')(app);
app.use('/itineraries', require('./benchmark_test_00666'));
require('./benchmark_test_00668')(app);
app.route('/promotions/reconcile').post(asyncHandler(reconcilePromotionsModule.reconcilePromotions));
require('./benchmark_test_00672')(app);
require('./benchmark_test_00673')(app);
app.route('/coupons/hold').post(asyncHandler(holdCoupons));
require('./benchmark_test_00675')(app);
require('./benchmark_test_00678')(app);
app.post('/payments/merge', asyncHandler(require('./benchmark_test_00679').mergePayments));
app.use('/wishlists', require('./benchmark_test_00680'));
app.route('/deliveries/show').post(asyncHandler(showDeliveries));
app.route('/orders/archive').post(asyncHandler(archiveOrdersModule.archiveOrders));
app.use('/agreements', require('./benchmark_test_00685'));
app.route('/menus/rate').post(asyncHandler(rateMenusModule.rateMenus));
require('./benchmark_test_00687')(app);
app.post('/lots/prioritize', asyncHandler(require('./benchmark_test_00690').prioritizeLots));
app.route('/expenses/merge').post(asyncHandler(mergeExpensesModule.mergeExpenses));
app.post('/warranties/price', asyncHandler(require('./benchmark_test_00693').priceWarranties));
app.post('/inspections/resume', asyncHandler(require('./benchmark_test_00695').resumeInspections));
app.post('/prescriptions/archive', asyncHandler(require('./benchmark_test_00697')));
require('./benchmark_test_00698')(app);
require('./benchmark_test_00699')(app);
app.post('/enrollments/list', asyncHandler(require('./benchmark_test_00701')));
require('./benchmark_test_00702')(app);
app.use('/bids', require('./benchmark_test_00704'));
app.route('/courses/summarize').post(asyncHandler(summarizeCoursesModule.summarizeCourses));
app.route('/orders/transfer').post(asyncHandler(transferOrders));
app.route('/estimates/restore').post(asyncHandler(restoreEstimatesModule.restoreEstimates));
app.post('/warehouses/tally', asyncHandler(require('./benchmark_test_00711').tallyWarehouses));
app.post('/warehouses/tally/draft', asyncHandler(require('./benchmark_test_00711').storeTallyWarehouses));
app.post('/clinics/settle', asyncHandler(require('./benchmark_test_00712').settleClinics));
app.route('/returns/resume').post(asyncHandler(resumeReturnsModule.resumeReturns));
require('./benchmark_test_00715')(app);
app.route('/deposits/reconcile').post(asyncHandler(reconcileDeposits));
app.route('/loans/notify').post(asyncHandler(notifyLoansModule.notifyLoans));
app.use('/clinics', require('./benchmark_test_00718'));
app.route('/collections/price/:id').post(asyncHandler(priceCollectionsModule.priceCollections));
app.post('/fulfillments/estimate/:id', asyncHandler(require('./benchmark_test_00721')));
require('./benchmark_test_00726')(app);
require('./benchmark_test_00727')(app);
app.post('/seasons/submit', asyncHandler(require('./benchmark_test_00728')));
require('./benchmark_test_00729')(app);
require('./benchmark_test_00731')(app);
require('./benchmark_test_00732')(app);
app.route('/badges/create').post(asyncHandler(createBadgesModule.createBadges));
app.use('/portfolios', require('./benchmark_test_00734'));
app.post('/tenants/show', asyncHandler(require('./benchmark_test_00735').showTenants));
require('./benchmark_test_00736')(app);
app.route('/transfers/schedule').post(asyncHandler(scheduleTransfers));
app.use('/events', require('./benchmark_test_00738'));
app.post('/forecasts/rank', asyncHandler(require('./benchmark_test_00739').rankForecasts));
app.route('/periods/resume').post(asyncHandler(resumePeriodsModule.resumePeriods));
app.use('/contacts', require('./benchmark_test_00743'));
app.route('/stores/rate').post(asyncHandler(rateStoresModule.rateStores));
app.post('/campaigns/pin', asyncHandler(require('./benchmark_test_00746').pinCampaigns));
app.use('/rosters', require('./benchmark_test_00748'));
require('./benchmark_test_00749')(app);
app.route('/vendors/resume').post(asyncHandler(resumeVendors));
app.post('/payments/rank', asyncHandler(require('./benchmark_test_00754')));
app.route('/badges/approve').post(asyncHandler(approveBadges));
app.post('/courses/settle', asyncHandler(require('./benchmark_test_00759').settleCourses));
app.route('/budgets/review').post(asyncHandler(reviewBudgetsModule.reviewBudgets));
app.use('/benefits', require('./benchmark_test_00761'));
require('./benchmark_test_00762')(app);
app.route('/assets/detail').post(asyncHandler(detailAssets));
app.post('/partners/finalize', asyncHandler(require('./benchmark_test_00764')));
app.route('/memberships/prioritize').post(asyncHandler(prioritizeMembershipsModule.prioritizeMemberships));
require('./benchmark_test_00766')(app);
app.post('/credits/unlock', asyncHandler(require('./benchmark_test_00767')));
app.post('/balances/list', asyncHandler(require('./benchmark_test_00770').listBalances));
require('./benchmark_test_00771')(app);
app.post('/batches/pin', asyncHandler(require('./benchmark_test_00773').pinBatches));
app.post('/accounts/schedule', asyncHandler(require('./benchmark_test_00774').scheduleAccounts));
app.route('/batches/reschedule').post(asyncHandler(rescheduleBatchesModule.rescheduleBatches));
app.post('/contracts/settle', asyncHandler(require('./benchmark_test_00776')));
app.route('/fleets/tally').post(asyncHandler(tallyFleetsModule.tallyFleets));
app.route('/categories/create').post(asyncHandler(createCategoriesModule.createCategories));
app.post('/surveys/merge', asyncHandler(require('./benchmark_test_00781').mergeSurveys));
app.post('/inspections/hold', asyncHandler(require('./benchmark_test_00782')));
require('./benchmark_test_00784')(app);
app.use('/accounts', require('./benchmark_test_00785'));
require('./benchmark_test_00786')(app);
app.use('/warranties', require('./benchmark_test_00788'));
app.post('/vendors/reopen', asyncHandler(require('./benchmark_test_00789')));
app.route('/drivers/activate').post(asyncHandler(activateDrivers));
app.post('/enrollments/estimate', asyncHandler(require('./benchmark_test_00792').estimateEnrollments));
app.route('/promotions/finalize').post(asyncHandler(finalizePromotionsModule.finalizePromotions));
app.use('/addresses', require('./benchmark_test_00795'));
app.post('/installments/rank', asyncHandler(require('./benchmark_test_00796').rankInstallments));
app.route('/budgets/rate').post(asyncHandler(rateBudgetsModule.rateBudgets));
app.route('/shifts/restore').post(asyncHandler(restoreShifts));
require('./benchmark_test_00800')(app);
app.use('/plans', require('./benchmark_test_00801'));
app.use('/guests', require('./benchmark_test_00802'));
app.use('/quotes', require('./benchmark_test_00804'));
require('./benchmark_test_00805')(app);
app.route('/installments/duplicate').post(asyncHandler(duplicateInstallmentsModule.duplicateInstallments));
app.route('/terms/reschedule/:id').post(asyncHandler(rescheduleTermsModule.rescheduleTerms));
app.route('/transfers/notify').post(asyncHandler(notifyTransfersModule.notifyTransfers));
app.route('/devices/reopen').post(asyncHandler(reopenDevicesModule.reopenDevices));
app.post('/agreements/extend', asyncHandler(require('./benchmark_test_00812').extendAgreements));
app.route('/proposals/pin').post(asyncHandler(pinProposalsModule.pinProposals));
require('./benchmark_test_00815')(app);
require('./benchmark_test_00816')(app);
app.post('/tenants/finalize', asyncHandler(require('./benchmark_test_00817').finalizeTenants));
app.route('/events/pause').post(asyncHandler(pauseEventsModule.pauseEvents));
app.post('/menus/reserve', asyncHandler(require('./benchmark_test_00820').reserveMenus));
require('./benchmark_test_00821')(app);
app.post('/contracts/reschedule', asyncHandler(require('./benchmark_test_00822').rescheduleContracts));
app.post('/visits/price', asyncHandler(require('./benchmark_test_00823')));
app.route('/stores/price/:id').post(asyncHandler(priceStores));
require('./benchmark_test_00825')(app);
app.post('/agreements/unlock', asyncHandler(require('./benchmark_test_00826').unlockAgreements));
app.post('/milestones/list', asyncHandler(require('./benchmark_test_00827').listMilestones));
const routeTable = [
  { path: '/memberships/detail', handler: detailMembershipsModule.detailMemberships },
  { path: '/benefits/lock', handler: lockBenefitsModule.lockBenefits },
  { path: '/vouchers/reassign', handler: reassignVouchersModule.reassignVouchers },
  { path: '/lessons/summarize/:id', handler: summarizeLessonsModule.summarizeLessons },
  { path: '/units/rate', handler: rateUnitsModule.rateUnits },
  { path: '/partners/reschedule', handler: reschedulePartnersModule.reschedulePartners },
  { path: '/teams/estimate', handler: estimateTeamsModule.estimateTeams },
  { path: '/expenses/reconcile', handler: reconcileExpensesModule.reconcileExpenses },
  { path: '/locations/plan', handler: planLocationsModule.planLocations },
  { path: '/bookings/cancel', handler: cancelBookingsModule.cancelBookings },
  { path: '/coupons/approve', handler: approveCouponsModule.approveCoupons },
  { path: '/vendors/finalize', handler: finalizeVendorsModule.finalizeVendors },
  { path: '/kits/plan', handler: planKitsModule.planKits },
  { path: '/proposals/batch', handler: batchProposalsModule.batchProposals },
  { path: '/departments/reschedule', handler: rescheduleDepartmentsModule.rescheduleDepartments },
  { path: '/fulfillments/submit', handler: submitFulfillmentsModule.submitFulfillments },
  { path: '/estimates/transfer', handler: transferEstimatesModule.transferEstimates },
  { path: '/refunds/activate', handler: activateRefundsModule.activateRefunds },
  { path: '/fulfillments/publish', handler: publishFulfillmentsModule.publishFulfillments },
  { path: '/batches/track', handler: trackBatchesModule.trackBatches },
  { path: '/claims/confirm', handler: confirmClaimsModule.confirmClaims },
  { path: '/tenants/archive', handler: archiveTenantsModule.archiveTenants },
  { path: '/teams/list', handler: listTeamsModule.listTeams },
  { path: '/forecasts/reschedule', handler: rescheduleForecastsModule.rescheduleForecasts },
  { path: '/refunds/review', handler: reviewRefundsModule.reviewRefunds },
  { path: '/credits/schedule', handler: scheduleCreditsModule.scheduleCredits },
  { path: '/deliveries/pause', handler: pauseDeliveriesModule.pauseDeliveries },
  { path: '/vouchers/price', handler: priceVouchersModule.priceVouchers },
  { path: '/enrollments/resume', handler: resumeEnrollmentsModule.resumeEnrollments },
  { path: '/assets/activate', handler: activateAssetsModule.activateAssets },
  { path: '/dispatches/notify', handler: notifyDispatchesModule.notifyDispatches },
  { path: '/trainings/show', handler: showTrainingsModule.showTrainings },
  { path: '/estimates/schedule', handler: scheduleEstimatesModule.scheduleEstimates },
  { path: '/claims/track', handler: trackClaimsModule.trackClaims },
  { path: '/tours/merge', handler: mergeToursModule.mergeTours },
  { path: '/campaigns/restore', handler: restoreCampaignsModule.restoreCampaigns },
  { path: '/kits/reserve', handler: reserveKitsModule.reserveKits },
  { path: '/benefits/suspend', handler: suspendBenefitsModule.suspendBenefits },
  { path: '/dispatches/price', handler: priceDispatchesModule.priceDispatches },
  { path: '/events/show', handler: showEventsModule.showEvents },
  { path: '/rentals/review', handler: reviewRentalsModule.reviewRentals },
  { path: '/proposals/archive', handler: archiveProposalsModule.archiveProposals },
  { path: '/invoices/show', handler: showInvoicesModule.showInvoices },
  { path: '/drivers/rate', handler: rateDriversModule.rateDrivers },
  { path: '/tenants/reassign', handler: reassignTenantsModule.reassignTenants },
  { path: '/facilities/plan', handler: planFacilitiesModule.planFacilities },
  { path: '/facilities/plan/draft', handler: planFacilitiesModule.storePlanFacilities },
  { path: '/carts/reserve', handler: reserveCartsModule.reserveCarts },
  { path: '/lessons/schedule', handler: scheduleLessonsModule.scheduleLessons },
  { path: '/jobs/archive', handler: archiveJobsModule.archiveJobs },
  { path: '/transfers/reserve', handler: reserveTransfersModule.reserveTransfers },
  { path: '/leases/submit', handler: submitLeasesModule.submitLeases },
  { path: '/kits/assign', handler: assignKitsModule.assignKits },
  { path: '/inspections/confirm', handler: confirmInspectionsModule.confirmInspections },
  { path: '/timesheets/reserve', handler: reserveTimesheetsModule.reserveTimesheets },
  { path: '/campaigns/pause', handler: pauseCampaignsModule.pauseCampaigns },
  { path: '/positions/detail', handler: detailPositionsModule.detailPositions },
  { path: '/clinics/notify', handler: notifyClinicsModule.notifyClinics },
  { path: '/pickups/duplicate', handler: duplicatePickupsModule.duplicatePickups },
  { path: '/dispatches/settle', handler: settleDispatchesModule.settleDispatches },
  { path: '/positions/extend', handler: extendPositionsModule.extendPositions },
  { path: '/seasons/unlock', handler: unlockSeasonsModule.unlockSeasons },
  { path: '/payments/schedule', handler: schedulePaymentsModule.schedulePayments },
  { path: '/contacts/detail', handler: detailContactsModule.detailContacts },
  { path: '/addresses/transfer', handler: transferAddressesModule.transferAddresses },
  { path: '/proposals/confirm', handler: confirmProposalsModule.confirmProposals },
  { path: '/customers/settle', handler: settleCustomersModule.settleCustomers },
  { path: '/warehouses/merge', handler: mergeWarehousesModule.mergeWarehouses },
  { path: '/periods/publish', handler: publishPeriodsModule.publishPeriods },
  { path: '/workorders/prioritize', handler: prioritizeWorkordersModule.prioritizeWorkorders },
  { path: '/patients/approve', handler: approvePatientsModule.approvePatients },
  { path: '/units/update', handler: updateUnitsModule.updateUnits },
  { path: '/credits/create', handler: createCreditsModule.createCredits },
  { path: '/credits/create/draft', handler: createCreditsModule.storeCreateCredits },
  { path: '/bids/confirm', handler: confirmBidsModule.confirmBids },
  { path: '/coupons/estimate', handler: estimateCouponsModule.estimateCoupons },
  { path: '/pledges/batch', handler: batchPledgesModule.batchPledges },
  { path: '/venues/reserve', handler: reserveVenuesModule.reserveVenues },
  { path: '/payouts/rate', handler: ratePayoutsModule.ratePayouts },
  { path: '/plans/rank', handler: rankPlansModule.rankPlans },
  { path: '/discounts/notify', handler: notifyDiscountsModule.notifyDiscounts },
  { path: '/partners/plan', handler: planPartnersModule.planPartners },
  { path: '/registrations/notify', handler: notifyRegistrationsModule.notifyRegistrations },
  { path: '/trips/list', handler: listTripsModule.listTrips },
  { path: '/channels/reschedule', handler: rescheduleChannelsModule.rescheduleChannels },
  { path: '/prices/reopen', handler: reopenPricesModule.reopenPrices },
  { path: '/channels/assign', handler: assignChannelsModule.assignChannels },
  { path: '/carts/hold', handler: holdCartsModule.holdCarts },
  { path: '/seasons/merge', handler: mergeSeasonsModule.mergeSeasons },
  { path: '/locations/resume', handler: resumeLocationsModule.resumeLocations },
  { path: '/leases/split', handler: splitLeasesModule.splitLeases },
  { path: '/deposits/archive', handler: archiveDepositsModule.archiveDeposits },
  { path: '/channels/duplicate', handler: duplicateChannelsModule.duplicateChannels },
  { path: '/pledges/publish', handler: publishPledgesModule.publishPledges },
  { path: '/teams/activate', handler: activateTeamsModule.activateTeams },
  { path: '/parcels/prioritize', handler: prioritizeParcelsModule.prioritizeParcels },
  { path: '/deposits/resume', handler: resumeDepositsModule.resumeDeposits },
  { path: '/installments/reschedule', handler: rescheduleInstallmentsModule.rescheduleInstallments },
  { path: '/registrations/review', handler: reviewRegistrationsModule.reviewRegistrations },
  { path: '/receipts/publish', handler: publishReceiptsModule.publishReceipts },
  { path: '/budgets/merge', handler: mergeBudgetsModule.mergeBudgets },
  { path: '/guests/approve', handler: approveGuestsModule.approveGuests },
  { path: '/appointments/reopen', handler: reopenAppointmentsModule.reopenAppointments },
  { path: '/tickets/prioritize', handler: prioritizeTicketsModule.prioritizeTickets },
  { path: '/parcels/activate', handler: activateParcelsModule.activateParcels },
  { path: '/listings/create', handler: createListingsModule.createListings },
  { path: '/trips/pause', handler: pauseTripsModule.pauseTrips },
  { path: '/parcels/batch', handler: batchParcelsModule.batchParcels },
  { path: '/surveys/settle', handler: settleSurveysModule.settleSurveys },
  { path: '/addresses/schedule', handler: scheduleAddressesModule.scheduleAddresses },
  { path: '/carriers/duplicate', handler: duplicateCarriersModule.duplicateCarriers },
  { path: '/estimates/create', handler: createEstimatesModule.createEstimates },
  { path: '/portfolios/suspend', handler: suspendPortfoliosModule.suspendPortfolios },
  { path: '/surveys/confirm', handler: confirmSurveysModule.confirmSurveys },
  { path: '/workorders/assign', handler: assignWorkordersModule.assignWorkorders },
  { path: '/jobs/reopen', handler: reopenJobsModule.reopenJobs },
  { path: '/lots/reschedule', handler: rescheduleLotsModule.rescheduleLots },
  { path: '/projects/merge', handler: mergeProjectsModule.mergeProjects },
  { path: '/deposits/assign', handler: assignDepositsModule.assignDeposits },
  { path: '/memberships/close', handler: closeMembershipsModule.closeMemberships },
  { path: '/tenants/reschedule', handler: rescheduleTenantsModule.rescheduleTenants },
  { path: '/payouts/publish', handler: publishPayoutsModule.publishPayouts },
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
