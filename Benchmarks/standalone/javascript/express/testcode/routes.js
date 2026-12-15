const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const batchWarehousesModule = require('./benchmark_test_00003');
const reschedulePlansModule = require('./benchmark_test_00006');
const reassignBidsModule = require('./benchmark_test_00008');
const publishBookingsModule = require('./benchmark_test_00009');
const summarizeExpensesModule = require('./benchmark_test_00011');
const scheduleStoresModule = require('./benchmark_test_00014');
const pinFulfillmentsModule = require('./benchmark_test_00018');
const reviewInstallmentsModule = require('./benchmark_test_00020');
const pinPartnersModule = require('./benchmark_test_00021');
const priceTimesheetsModule = require('./benchmark_test_00022');
const finalizeSuppliersModule = require('./benchmark_test_00023');
const scheduleRentalsModule = require('./benchmark_test_00025');
const pauseGrantsModule = require('./benchmark_test_00029');
const summarizeRefundsModule = require('./benchmark_test_00030');
const unlockCartsModule = require('./benchmark_test_00032');
const notifyCouponsModule = require('./benchmark_test_00036');
const approveProposalsModule = require('./benchmark_test_00039');
const finalizeSubscriptionsModule = require('./benchmark_test_00040');
const rateProjectsModule = require('./benchmark_test_00043');
const rescheduleShiftsModule = require('./benchmark_test_00044');
const showPortfoliosModule = require('./benchmark_test_00048');
const approveDonationsModule = require('./benchmark_test_00051');
const scheduleWarrantiesModule = require('./benchmark_test_00052');
const duplicateBidsModule = require('./benchmark_test_00054');
const notifyShiftsModule = require('./benchmark_test_00058');
const restorePlansModule = require('./benchmark_test_00059');
const updateVouchersModule = require('./benchmark_test_00061');
const reopenListingsModule = require('./benchmark_test_00066');
const closeSubscriptionsModule = require('./benchmark_test_00076');
const finalizeReviewsModule = require('./benchmark_test_00092');
const splitPurchasesModule = require('./benchmark_test_00095');
const reviewJobsModule = require('./benchmark_test_00099');
const summarizeDevicesModule = require('./benchmark_test_00100');
const holdBookingsModule = require('./benchmark_test_00108');
const showMembershipsModule = require('./benchmark_test_00111');
const transferLessonsModule = require('./benchmark_test_00117');
const rescheduleAddressesModule = require('./benchmark_test_00119');
const scheduleCampaignsModule = require('./benchmark_test_00137');
const restoreRentalsModule = require('./benchmark_test_00139');
const confirmPackagesModule = require('./benchmark_test_00146');
const { unlockRatings } = require('./benchmark_test_00147');
const cancelDonationsModule = require('./benchmark_test_00150');
const holdSeasonsModule = require('./benchmark_test_00164');
const submitWorkordersModule = require('./benchmark_test_00169');
const pricePrescriptionsModule = require('./benchmark_test_00176');
const restoreContactsModule = require('./benchmark_test_00198');
const reviewVouchersModule = require('./benchmark_test_00206');
const { submitReviews } = require('./benchmark_test_00209');
const extendStoresModule = require('./benchmark_test_00213');
const assignPositionsModule = require('./benchmark_test_00215');
const duplicateRefundsModule = require('./benchmark_test_00217');
const { reserveDeliveries } = require('./benchmark_test_00220');
const { listCredits } = require('./benchmark_test_00222');
const { notifyUnits } = require('./benchmark_test_00223');
const { updateAccounts } = require('./benchmark_test_00224');
const { rescheduleCollections } = require('./benchmark_test_00225');
const archivePromotionsModule = require('./benchmark_test_00226');
const suspendPlansModule = require('./benchmark_test_00228');
const { reserveInspections } = require('./benchmark_test_00231');
const lockWarehousesModule = require('./benchmark_test_00235');
const { prioritizeCustomers } = require('./benchmark_test_00237');
const { resumeAccounts } = require('./benchmark_test_00242');
const prioritizeStoresModule = require('./benchmark_test_00245');
const showListingsModule = require('./benchmark_test_00248');
const pauseToursModule = require('./benchmark_test_00249');
const lockLeadsModule = require('./benchmark_test_00262');
const transferListingsModule = require('./benchmark_test_00263');
const { submitEnrollments } = require('./benchmark_test_00265');
const lockBalancesModule = require('./benchmark_test_00267');
const { planPartners } = require('./benchmark_test_00268');
const { submitTasks } = require('./benchmark_test_00271');
const { publishMemberships } = require('./benchmark_test_00274');
const settlePackagesModule = require('./benchmark_test_00275');
const { settleDispatches } = require('./benchmark_test_00276');
const pinForecastsModule = require('./benchmark_test_00280');
const mergeDeliveriesModule = require('./benchmark_test_00282');
const { approveWarehouses } = require('./benchmark_test_00285');
const { mergeSurveys } = require('./benchmark_test_00288');
const summarizeDeliveriesModule = require('./benchmark_test_00289');
const duplicateBranchesModule = require('./benchmark_test_00290');
const { holdDispatches } = require('./benchmark_test_00292');
const summarizeStoresModule = require('./benchmark_test_00293');
const splitPrescriptionsModule = require('./benchmark_test_00295');
const { confirmGrants } = require('./benchmark_test_00297');
const { activateTerms } = require('./benchmark_test_00298');
const { batchPayouts } = require('./benchmark_test_00299');
const assignReservationsModule = require('./benchmark_test_00301');
const reconcileCartsModule = require('./benchmark_test_00305');
const { rescheduleStores } = require('./benchmark_test_00308');
const duplicateBatchesModule = require('./benchmark_test_00309');
const { rankRatings } = require('./benchmark_test_00314');
const summarizeBranchesModule = require('./benchmark_test_00315');
const { suspendTasks } = require('./benchmark_test_00318');
const { scheduleCredits } = require('./benchmark_test_00319');
const { estimateShifts } = require('./benchmark_test_00320');
const { activateArticles } = require('./benchmark_test_00321');
const { pinAccounts } = require('./benchmark_test_00322');
const { confirmVenues } = require('./benchmark_test_00323');
const summarizeMenusModule = require('./benchmark_test_00324');
const trackItinerariesModule = require('./benchmark_test_00325');
const approveCarriersModule = require('./benchmark_test_00327');
const tallyArticlesModule = require('./benchmark_test_00334');
const reassignVendorsModule = require('./benchmark_test_00336');
const planKitsModule = require('./benchmark_test_00337');
const createMembershipsModule = require('./benchmark_test_00338');
const { reserveCoupons } = require('./benchmark_test_00339');
const assignReceiptsModule = require('./benchmark_test_00341');
const { settleProjects } = require('./benchmark_test_00343');
const assignForecastsModule = require('./benchmark_test_00346');
const pinPortfoliosModule = require('./benchmark_test_00348');
const pinPositionsModule = require('./benchmark_test_00350');
const { rescheduleParcels } = require('./benchmark_test_00351');
const { createGuests } = require('./benchmark_test_00352');
const submitAgreementsModule = require('./benchmark_test_00353');
const closeInspectionsModule = require('./benchmark_test_00354');
const { summarizeReturns } = require('./benchmark_test_00355');
const detailCouponsModule = require('./benchmark_test_00359');
const reassignReservationsModule = require('./benchmark_test_00361');
const detailMembershipsModule = require('./benchmark_test_00362');
const { updateProducts } = require('./benchmark_test_00365');
const archiveCampaignsModule = require('./benchmark_test_00369');
const summarizeCarriersModule = require('./benchmark_test_00370');
const { suspendShifts } = require('./benchmark_test_00371');
const restoreLeasesModule = require('./benchmark_test_00373');
const { extendRentals } = require('./benchmark_test_00374');
const archiveAccountsModule = require('./benchmark_test_00375');
const summarizePlansModule = require('./benchmark_test_00376');
const updatePatientsModule = require('./benchmark_test_00378');
const lockRegistrationsModule = require('./benchmark_test_00382');
const lockToursModule = require('./benchmark_test_00383');
const summarizeToursModule = require('./benchmark_test_00384');
const { estimateCustomers } = require('./benchmark_test_00385');
const { updateBids } = require('./benchmark_test_00388');
const confirmTransfersModule = require('./benchmark_test_00390');
const pauseLoansModule = require('./benchmark_test_00393');
const estimateLoansModule = require('./benchmark_test_00394');
const createRostersModule = require('./benchmark_test_00395');
const assignBenefitsModule = require('./benchmark_test_00396');
const { reserveFulfillments } = require('./benchmark_test_00397');
const { estimateBudgets } = require('./benchmark_test_00398');
const { tallyAddresses } = require('./benchmark_test_00399');
const reserveInvoicesModule = require('./benchmark_test_00400');
const closeDonationsModule = require('./benchmark_test_00402');
const trackBadgesModule = require('./benchmark_test_00407');
const resumePricesModule = require('./benchmark_test_00414');
const summarizeRewardsModule = require('./benchmark_test_00418');
const { reconcileRentals } = require('./benchmark_test_00419');
const { duplicateLoans } = require('./benchmark_test_00420');
const priceRatingsModule = require('./benchmark_test_00425');
const { reviewCarriers } = require('./benchmark_test_00426');
const { pausePortfolios } = require('./benchmark_test_00432');
const pinDonationsModule = require('./benchmark_test_00433');
const resumeMilestonesModule = require('./benchmark_test_00434');
const assignPayoutsModule = require('./benchmark_test_00435');
const prioritizeAllocationsModule = require('./benchmark_test_00437');
const splitLeadsModule = require('./benchmark_test_00440');
const lockProgramsModule = require('./benchmark_test_00441');
const restoreEnrollmentsModule = require('./benchmark_test_00443');
const scheduleDriversModule = require('./benchmark_test_00444');
const reviewLessonsModule = require('./benchmark_test_00448');
const { approveFleets } = require('./benchmark_test_00452');
const reopenEnrollmentsModule = require('./benchmark_test_00454');
const settleInvoicesModule = require('./benchmark_test_00456');
const reviewInspectionsModule = require('./benchmark_test_00460');
const estimateTrainingsModule = require('./benchmark_test_00461');
const { tallyAllocations } = require('./benchmark_test_00464');
const { reviewLots } = require('./benchmark_test_00465');
const { batchAssets } = require('./benchmark_test_00468');
const unlockCustomersModule = require('./benchmark_test_00470');
const closePayoutsModule = require('./benchmark_test_00471');
const splitDepartmentsModule = require('./benchmark_test_00474');
const suspendBudgetsModule = require('./benchmark_test_00475');
const splitDonationsModule = require('./benchmark_test_00477');
const notifyPeriodsModule = require('./benchmark_test_00479');
const rescheduleRentalsModule = require('./benchmark_test_00480');
const archivePrescriptionsModule = require('./benchmark_test_00481');
const transferCouponsModule = require('./benchmark_test_00486');
const { prioritizeBadges } = require('./benchmark_test_00488');
const { summarizeAddresses } = require('./benchmark_test_00491');
const { holdKits } = require('./benchmark_test_00494');
const archiveAppointmentsModule = require('./benchmark_test_00495');
const resumePartnersModule = require('./benchmark_test_00496');
const { settleLeases } = require('./benchmark_test_00499');
const { showChannels } = require('./benchmark_test_00501');
const archiveDonationsModule = require('./benchmark_test_00502');
const notifyAccountsModule = require('./benchmark_test_00505');
const mergeExpensesModule = require('./benchmark_test_00506');
const { duplicatePortfolios } = require('./benchmark_test_00507');
const { reassignDonations, storeReassignDonations } = require('./benchmark_test_00509');
const activateClaimsModule = require('./benchmark_test_00511');
const suspendAccountsModule = require('./benchmark_test_00515');
const duplicateCollectionsModule = require('./benchmark_test_00516');
const lockReceiptsModule = require('./benchmark_test_00524');
const createLeadsModule = require('./benchmark_test_00526');
const updateCartsModule = require('./benchmark_test_00530');
const reconcileDriversModule = require('./benchmark_test_00531');
const lockBadgesModule = require('./benchmark_test_00535');
const pinDepositsModule = require('./benchmark_test_00537');
const reviewAssetsModule = require('./benchmark_test_00539');
const extendSegmentsModule = require('./benchmark_test_00542');
const { archiveBadges } = require('./benchmark_test_00546');
const confirmLotsModule = require('./benchmark_test_00549');
const { transferCourses } = require('./benchmark_test_00550');
const duplicateWarrantiesModule = require('./benchmark_test_00551');
const priceItinerariesModule = require('./benchmark_test_00552');
const duplicateLessonsModule = require('./benchmark_test_00553');
const transferRostersModule = require('./benchmark_test_00554');
const { tallyTrainings } = require('./benchmark_test_00555');
const finalizeCustomersModule = require('./benchmark_test_00556');
const { archiveWishlists } = require('./benchmark_test_00557');
const { confirmVouchers } = require('./benchmark_test_00564');
const extendCouponsModule = require('./benchmark_test_00567');
const { showVouchers } = require('./benchmark_test_00568');
const planPricesModule = require('./benchmark_test_00570');
const { createRefunds } = require('./benchmark_test_00574');
const { extendTasks } = require('./benchmark_test_00577');
const resumePaymentsModule = require('./benchmark_test_00580');
const estimateAddressesModule = require('./benchmark_test_00581');
const { archiveTrainings } = require('./benchmark_test_00594');
const { estimateRewards } = require('./benchmark_test_00595');
const { reopenPortfolios } = require('./benchmark_test_00596');
const estimateVouchersModule = require('./benchmark_test_00598');
const { cancelWarranties } = require('./benchmark_test_00602');
const { closeBranches } = require('./benchmark_test_00603');
const { submitLessons } = require('./benchmark_test_00607');
const { reserveJobs } = require('./benchmark_test_00610');
const { reopenAgreements } = require('./benchmark_test_00611');
const { cancelRentals } = require('./benchmark_test_00613');
const reopenSuppliersModule = require('./benchmark_test_00615');
const createTeamsModule = require('./benchmark_test_00619');
const finalizePayoutsModule = require('./benchmark_test_00620');
const { confirmFulfillments } = require('./benchmark_test_00622');
const restoreKitsModule = require('./benchmark_test_00624');
const notifyCustomersModule = require('./benchmark_test_00627');
const cancelPickupsModule = require('./benchmark_test_00629');
const { planItineraries } = require('./benchmark_test_00630');
const trackGuestsModule = require('./benchmark_test_00634');
const rankJobsModule = require('./benchmark_test_00643');
const activateDevicesModule = require('./benchmark_test_00645');
const listTenantsModule = require('./benchmark_test_00648');
const { ratePrices } = require('./benchmark_test_00649');
const holdPickupsModule = require('./benchmark_test_00651');
const confirmBalancesModule = require('./benchmark_test_00653');
const closeDriversModule = require('./benchmark_test_00655');
const priceCartsModule = require('./benchmark_test_00661');
const { transferDiscounts } = require('./benchmark_test_00662');
const mergeMembershipsModule = require('./benchmark_test_00667');
const { schedulePlans } = require('./benchmark_test_00672');
const tallyCartsModule = require('./benchmark_test_00675');
const listEnrollmentsModule = require('./benchmark_test_00682');
const listShipmentsModule = require('./benchmark_test_00685');
const { suspendRewards } = require('./benchmark_test_00688');
const unlockLeasesModule = require('./benchmark_test_00690');
const confirmTermsModule = require('./benchmark_test_00691');
const { transferItineraries } = require('./benchmark_test_00696');
const closeCouponsModule = require('./benchmark_test_00697');
const tallyLessonsModule = require('./benchmark_test_00702');
const summarizeKitsModule = require('./benchmark_test_00707');
const estimateAppointmentsModule = require('./benchmark_test_00709');
const { settlePeriods } = require('./benchmark_test_00710');
const assignPickupsModule = require('./benchmark_test_00714');
const { publishPledges } = require('./benchmark_test_00715');
const reserveClinicsModule = require('./benchmark_test_00716');
const { archiveInvoices } = require('./benchmark_test_00721');
const unlockPaymentsModule = require('./benchmark_test_00722');
const reserveChannelsModule = require('./benchmark_test_00723');
const { reopenExpenses } = require('./benchmark_test_00725');
const { updateShipments } = require('./benchmark_test_00728');
const rateLoansModule = require('./benchmark_test_00730');
const { reopenPromotions } = require('./benchmark_test_00731');
const { reserveTeams } = require('./benchmark_test_00732');
const archiveSurveysModule = require('./benchmark_test_00737');
const createGrantsModule = require('./benchmark_test_00740');
const closePaymentsModule = require('./benchmark_test_00741');
const { reserveBatches } = require('./benchmark_test_00747');
const cancelDiscountsModule = require('./benchmark_test_00750');
const batchTimesheetsModule = require('./benchmark_test_00751');
const transferRegistrationsModule = require('./benchmark_test_00752');
const reviewItinerariesModule = require('./benchmark_test_00753');
const { duplicateRewards } = require('./benchmark_test_00760');
const { trackAccounts } = require('./benchmark_test_00761');
const mergeAssetsModule = require('./benchmark_test_00762');
const { archiveJobs } = require('./benchmark_test_00764');
const tallyEstimatesModule = require('./benchmark_test_00775');
const tallyRostersModule = require('./benchmark_test_00779');
const rankPricesModule = require('./benchmark_test_00781');
const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) { throw new Error('SESSION_SECRET is not set'); }
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: ['text/*', '*/xml', 'application/xml'] }));
app.use(cookieParser());
app.use(multer().any());
app.use(session({ secret: sessionSecret, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: 'lax' } }));
const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
};
app.use(securityHeaders);
app.use('/memberships', require('./benchmark_test_00001'));
app.use('/patients', require('./benchmark_test_00002'));
app.use('/workorders', require('./benchmark_test_00004'));
app.use('/rosters', require('./benchmark_test_00005'));
app.use('/rewards', require('./benchmark_test_00010'));
require('./benchmark_test_00012')(app);
app.use('/units', require('./benchmark_test_00013'));
app.use('/carts', require('./benchmark_test_00016'));
app.use('/tickets', require('./benchmark_test_00017'));
app.use('/inspections', require('./benchmark_test_00019'));
app.use('/reservations', require('./benchmark_test_00024'));
app.use('/rewards', require('./benchmark_test_00026'));
app.use('/coupons', require('./benchmark_test_00028'));
app.use('/programs', require('./benchmark_test_00031'));
app.use('/kits', require('./benchmark_test_00033'));
app.post('/purchases/rate', require('./benchmark_test_00035'));
app.use('/payouts', require('./benchmark_test_00041'));
app.use('/contracts', require('./benchmark_test_00046'));
app.use('/articles', require('./benchmark_test_00047'));
app.use('/articles', require('./benchmark_test_00050'));
app.use('/stores', require('./benchmark_test_00053'));
require('./benchmark_test_00055')(app);
app.use('/transfers', require('./benchmark_test_00056'));
app.use('/programs', require('./benchmark_test_00062'));
app.post('/warehouses/reopen', require('./benchmark_test_00063').reopenWarehouses);
app.use('/quotes', require('./benchmark_test_00064'));
app.use('/lessons', require('./benchmark_test_00067'));
app.post('/accounts/reopen', require('./benchmark_test_00068').reopenAccounts);
app.use('/venues', require('./benchmark_test_00069'));
app.use('/bookings', require('./benchmark_test_00070'));
require('./benchmark_test_00072')(app);
app.use('/registrations', require('./benchmark_test_00074'));
app.use('/suppliers', require('./benchmark_test_00075'));
app.post('/badges/plan', require('./benchmark_test_00077').planBadges);
require('./benchmark_test_00078')(app);
require('./benchmark_test_00081')(app);
require('./benchmark_test_00083')(app);
app.post('/forecasts/create', require('./benchmark_test_00086').createForecasts);
app.post('/forecasts/create/draft', require('./benchmark_test_00086').storeCreateForecasts);
app.use('/itineraries', require('./benchmark_test_00087'));
app.use('/guests', require('./benchmark_test_00088'));
app.post('/tasks/split', require('./benchmark_test_00093'));
require('./benchmark_test_00094')(app);
app.post('/invoices/resume', require('./benchmark_test_00097'));
app.use('/orders', require('./benchmark_test_00098'));
app.post('/customers/suspend', require('./benchmark_test_00102'));
app.post('/menus/activate', require('./benchmark_test_00103').activateMenus);
app.use('/patients', require('./benchmark_test_00107'));
app.post('/channels/unlock', require('./benchmark_test_00109'));
require('./benchmark_test_00110')(app);
require('./benchmark_test_00113')(app);
app.use('/bookings', require('./benchmark_test_00118'));
app.post('/proposals/create', require('./benchmark_test_00120'));
require('./benchmark_test_00121')(app);
require('./benchmark_test_00123')(app);
require('./benchmark_test_00125')(app);
app.post('/reservations/close', require('./benchmark_test_00126'));
app.post('/batches/prioritize', require('./benchmark_test_00128'));
app.post('/assets/confirm', require('./benchmark_test_00129').confirmAssets);
app.post('/assets/confirm/draft', require('./benchmark_test_00129').storeConfirmAssets);
app.use('/proposals', require('./benchmark_test_00130'));
require('./benchmark_test_00131')(app);
app.post('/workorders/reassign', require('./benchmark_test_00132'));
app.post('/discounts/schedule', require('./benchmark_test_00133').scheduleDiscounts);
app.use('/bookings', require('./benchmark_test_00134'));
app.post('/projects/suspend', require('./benchmark_test_00135').suspendProjects);
app.post('/packages/show', require('./benchmark_test_00136'));
app.post('/carts/approve', require('./benchmark_test_00138'));
app.post('/bids/reschedule', require('./benchmark_test_00140'));
app.post('/jobs/split', require('./benchmark_test_00141').splitJobs);
app.post('/rosters/reserve', require('./benchmark_test_00142').reserveRosters);
require('./benchmark_test_00143')(app);
app.route('/ratings/unlock').post(unlockRatings);
app.use('/teams', require('./benchmark_test_00148'));
require('./benchmark_test_00149')(app);
app.route('/donations/cancel').post(cancelDonationsModule.cancelDonations);
app.post('/reviews/reopen', require('./benchmark_test_00151'));
app.post('/shifts/settle', require('./benchmark_test_00152').settleShifts);
app.post('/wishlists/merge', require('./benchmark_test_00153'));
require('./benchmark_test_00154')(app);
app.use('/invoices', require('./benchmark_test_00155'));
require('./benchmark_test_00157')(app);
app.use('/stores', require('./benchmark_test_00159'));
app.post('/leads/activate', require('./benchmark_test_00160'));
app.post('/warranties/merge', require('./benchmark_test_00162'));
require('./benchmark_test_00163')(app);
app.post('/trainings/rate', require('./benchmark_test_00165').rateTrainings);
app.post('/departments/prioritize', require('./benchmark_test_00166').prioritizeDepartments);
app.post('/refunds/reopen', require('./benchmark_test_00167').reopenRefunds);
app.post('/credits/reopen', require('./benchmark_test_00168'));
app.post('/leads/assign', require('./benchmark_test_00170'));
app.post('/drivers/publish', require('./benchmark_test_00171'));
app.post('/purchases/confirm', require('./benchmark_test_00172'));
app.use('/orders', require('./benchmark_test_00173'));
app.use('/leases', require('./benchmark_test_00174'));
app.post('/receipts/duplicate', require('./benchmark_test_00175').duplicateReceipts);
app.post('/trainings/restore', require('./benchmark_test_00177'));
require('./benchmark_test_00178')(app);
require('./benchmark_test_00179')(app);
app.use('/forecasts', require('./benchmark_test_00180'));
require('./benchmark_test_00182')(app);
app.post('/payments/split', require('./benchmark_test_00183'));
app.use('/trips', require('./benchmark_test_00184'));
require('./benchmark_test_00185')(app);
require('./benchmark_test_00186')(app);
app.post('/vouchers/merge', require('./benchmark_test_00187').mergeVouchers);
app.use('/events', require('./benchmark_test_00189'));
app.post('/wishlists/cancel', require('./benchmark_test_00190').cancelWishlists);
require('./benchmark_test_00191')(app);
require('./benchmark_test_00192')(app);
app.post('/portfolios/estimate', require('./benchmark_test_00193').estimatePortfolios);
app.use('/credits', require('./benchmark_test_00194'));
app.post('/allocations/close', require('./benchmark_test_00195').closeAllocations);
require('./benchmark_test_00196')(app);
app.post('/batches/rate', require('./benchmark_test_00197').rateBatches);
require('./benchmark_test_00199')(app);
app.post('/promotions/assign', require('./benchmark_test_00200').assignPromotions);
app.post('/promotions/assign/draft', require('./benchmark_test_00200').storeAssignPromotions);
app.use('/tenants', require('./benchmark_test_00201'));
require('./benchmark_test_00202')(app);
app.post('/ratings/extend', require('./benchmark_test_00203').extendRatings);
app.post('/rosters/list', require('./benchmark_test_00204'));
app.post('/memberships/update', require('./benchmark_test_00205').updateMemberships);
app.route('/vouchers/review/:id').post(reviewVouchersModule.reviewVouchers);
app.post('/reservations/pause', require('./benchmark_test_00207'));
app.post('/estimates/show', require('./benchmark_test_00208'));
app.route('/reviews/submit').post(submitReviews);
app.post('/purchases/reconcile', require('./benchmark_test_00210'));
app.post('/itineraries/estimate', require('./benchmark_test_00212'));
require('./benchmark_test_00214')(app);
app.route('/positions/assign').post(assignPositionsModule.assignPositions);
app.post('/lots/split/:id', require('./benchmark_test_00216'));
app.post('/addresses/pause', require('./benchmark_test_00218').pauseAddresses);
app.use('/shipments', require('./benchmark_test_00219'));
app.route('/deliveries/reserve').post(reserveDeliveries);
require('./benchmark_test_00221')(app);
app.route('/credits/list').post(listCredits);
app.route('/units/notify').post(notifyUnits);
app.route('/accounts/update').post(updateAccounts);
app.route('/collections/reschedule').post(rescheduleCollections);
app.route('/plans/suspend').post(suspendPlansModule.suspendPlans);
require('./benchmark_test_00230')(app);
app.route('/inspections/reserve').post(reserveInspections);
app.post('/workorders/finalize/:id', require('./benchmark_test_00232'));
require('./benchmark_test_00233')(app);
app.route('/warehouses/lock').post(lockWarehousesModule.lockWarehouses);
app.post('/guests/update', require('./benchmark_test_00236').updateGuests);
app.route('/customers/prioritize').post(prioritizeCustomers);
app.post('/packages/reschedule', require('./benchmark_test_00238').reschedulePackages);
app.post('/warehouses/publish', require('./benchmark_test_00239').publishWarehouses);
app.post('/reviews/close', require('./benchmark_test_00241').closeReviews);
app.route('/accounts/resume').post(resumeAccounts);
require('./benchmark_test_00243')(app);
app.post('/drivers/review', require('./benchmark_test_00244').reviewDrivers);
app.route('/stores/prioritize').post(prioritizeStoresModule.prioritizeStores);
require('./benchmark_test_00246')(app);
require('./benchmark_test_00247')(app);
app.route('/tours/pause').post(pauseToursModule.pauseTours);
app.post('/transfers/transfer/:id', require('./benchmark_test_00250').transferTransfers);
app.post('/ratings/summarize', require('./benchmark_test_00251').summarizeRatings);
app.use('/budgets', require('./benchmark_test_00252'));
app.post('/surveys/rate', require('./benchmark_test_00253').rateSurveys);
app.post('/suppliers/create', require('./benchmark_test_00254'));
app.post('/transfers/finalize', require('./benchmark_test_00255').finalizeTransfers);
require('./benchmark_test_00256')(app);
app.post('/positions/list', require('./benchmark_test_00257').listPositions);
require('./benchmark_test_00258')(app);
require('./benchmark_test_00259')(app);
app.use('/tickets', require('./benchmark_test_00260'));
app.post('/contacts/cancel', require('./benchmark_test_00261').cancelContacts);
app.route('/leads/lock').post(lockLeadsModule.lockLeads);
app.route('/listings/transfer').post(transferListingsModule.transferListings);
require('./benchmark_test_00264')(app);
app.route('/enrollments/submit').post(submitEnrollments);
app.post('/drivers/plan', require('./benchmark_test_00266'));
app.route('/balances/lock').post(lockBalancesModule.lockBalances);
app.route('/partners/plan').post(planPartners);
app.post('/facilities/transfer', require('./benchmark_test_00269').transferFacilities);
app.post('/partners/summarize', require('./benchmark_test_00270').summarizePartners);
app.route('/tasks/submit').post(submitTasks);
app.post('/appointments/activate/:id', require('./benchmark_test_00273'));
app.route('/memberships/publish/:id').post(publishMemberships);
app.route('/packages/settle').post(settlePackagesModule.settlePackages);
app.route('/dispatches/settle').post(settleDispatches);
app.post('/prices/settle', require('./benchmark_test_00277').settlePrices);
app.post('/reservations/batch', require('./benchmark_test_00278').batchReservations);
app.post('/orders/submit', require('./benchmark_test_00279'));
app.route('/forecasts/pin').post(pinForecastsModule.pinForecasts);
app.post('/discounts/reopen', require('./benchmark_test_00281').reopenDiscounts);
app.route('/deliveries/merge').post(mergeDeliveriesModule.mergeDeliveries);
app.post('/registrations/hold', require('./benchmark_test_00283'));
app.use('/vouchers', require('./benchmark_test_00284'));
app.route('/warehouses/approve').post(approveWarehouses);
app.post('/teams/pin', require('./benchmark_test_00286').pinTeams);
require('./benchmark_test_00287')(app);
app.route('/surveys/merge').post(mergeSurveys);
app.route('/deliveries/summarize').post(summarizeDeliveriesModule.summarizeDeliveries);
app.route('/branches/duplicate').post(duplicateBranchesModule.duplicateBranches);
app.post('/rewards/list', require('./benchmark_test_00291'));
app.route('/dispatches/hold').post(holdDispatches);
app.route('/stores/summarize').post(summarizeStoresModule.summarizeStores);
app.post('/fulfillments/tally', require('./benchmark_test_00294'));
app.route('/prescriptions/split').post(splitPrescriptionsModule.splitPrescriptions);
require('./benchmark_test_00296')(app);
app.route('/grants/confirm').post(confirmGrants);
app.route('/terms/activate').post(activateTerms);
app.route('/payouts/batch').post(batchPayouts);
app.post('/subscriptions/lock', require('./benchmark_test_00300').lockSubscriptions);
app.route('/reservations/assign').post(assignReservationsModule.assignReservations);
app.post('/parcels/pause', require('./benchmark_test_00302'));
app.use('/carriers', require('./benchmark_test_00303'));
app.post('/workorders/close/:id', require('./benchmark_test_00304'));
app.route('/carts/reconcile').post(reconcileCartsModule.reconcileCarts);
require('./benchmark_test_00306')(app);
app.post('/bids/publish', require('./benchmark_test_00307').publishBids);
app.route('/stores/reschedule').post(rescheduleStores);
app.route('/batches/duplicate').post(duplicateBatchesModule.duplicateBatches);
app.post('/warranties/review', require('./benchmark_test_00310').reviewWarranties);
require('./benchmark_test_00311')(app);
require('./benchmark_test_00312')(app);
app.post('/accounts/rank', require('./benchmark_test_00313').rankAccounts);
app.route('/ratings/rank').post(rankRatings);
app.route('/branches/summarize').post(summarizeBranchesModule.summarizeBranches);
app.post('/forecasts/activate', require('./benchmark_test_00316'));
app.use('/milestones', require('./benchmark_test_00317'));
app.route('/tasks/suspend').post(suspendTasks);
app.route('/credits/schedule').post(scheduleCredits);
app.route('/shifts/estimate').post(estimateShifts);
app.route('/articles/activate').post(activateArticles);
app.route('/accounts/pin').post(pinAccounts);
app.route('/venues/confirm').post(confirmVenues);
app.route('/itineraries/track').post(trackItinerariesModule.trackItineraries);
app.route('/carriers/approve').post(approveCarriersModule.approveCarriers);
app.post('/collections/create', require('./benchmark_test_00328').createCollections);
app.post('/tenants/create/:id', require('./benchmark_test_00329').createTenants);
require('./benchmark_test_00330')(app);
app.post('/customers/activate', require('./benchmark_test_00331').activateCustomers);
app.post('/reservations/list', require('./benchmark_test_00332').listReservations);
require('./benchmark_test_00333')(app);
app.route('/articles/tally').post(tallyArticlesModule.tallyArticles);
app.post('/plans/cancel', require('./benchmark_test_00335'));
app.route('/kits/plan').post(planKitsModule.planKits);
app.route('/memberships/create').post(createMembershipsModule.createMemberships);
app.route('/coupons/reserve').post(reserveCoupons);
app.post('/partners/settle', require('./benchmark_test_00340').settlePartners);
app.route('/receipts/assign/:id').post(assignReceiptsModule.assignReceipts);
app.post('/devices/schedule/:id', require('./benchmark_test_00342'));
app.route('/projects/settle').post(settleProjects);
require('./benchmark_test_00344')(app);
require('./benchmark_test_00345')(app);
app.route('/forecasts/assign').post(assignForecastsModule.assignForecasts);
app.post('/allocations/review', require('./benchmark_test_00347').reviewAllocations);
app.post('/shipments/schedule', require('./benchmark_test_00349').scheduleShipments);
app.route('/positions/pin').post(pinPositionsModule.pinPositions);
app.route('/positions/pin/draft').post(pinPositionsModule.storePinPositions);
app.route('/parcels/reschedule').post(rescheduleParcels);
app.route('/guests/create').post(createGuests);
app.route('/inspections/close').post(closeInspectionsModule.closeInspections);
app.route('/returns/summarize').post(summarizeReturns);
app.post('/kits/publish', require('./benchmark_test_00356'));
app.post('/vouchers/track', require('./benchmark_test_00357').trackVouchers);
app.route('/coupons/detail').post(detailCouponsModule.detailCoupons);
require('./benchmark_test_00360')(app);
app.route('/reservations/reassign').post(reassignReservationsModule.reassignReservations);
app.route('/memberships/detail').post(detailMembershipsModule.detailMemberships);
require('./benchmark_test_00363')(app);
app.route('/products/update').post(updateProducts);
app.post('/suppliers/archive', require('./benchmark_test_00366').archiveSuppliers);
app.use('/facilities', require('./benchmark_test_00367'));
app.post('/registrations/reopen', require('./benchmark_test_00368'));
app.route('/carriers/summarize').post(summarizeCarriersModule.summarizeCarriers);
app.route('/shifts/suspend').post(suspendShifts);
app.post('/segments/show', require('./benchmark_test_00372'));
app.route('/rentals/extend').post(extendRentals);
app.route('/accounts/archive').post(archiveAccountsModule.archiveAccounts);
app.route('/plans/summarize').post(summarizePlansModule.summarizePlans);
require('./benchmark_test_00377')(app);
app.post('/tickets/confirm', require('./benchmark_test_00379'));
app.post('/tickets/split/:id', require('./benchmark_test_00380').splitTickets);
app.post('/returns/hold', require('./benchmark_test_00381'));
app.route('/registrations/lock').post(lockRegistrationsModule.lockRegistrations);
app.route('/tours/lock').post(lockToursModule.lockTours);
app.route('/tours/summarize').post(summarizeToursModule.summarizeTours);
app.route('/customers/estimate').post(estimateCustomers);
app.use('/claims', require('./benchmark_test_00387'));
app.route('/bids/update').post(updateBids);
app.post('/lots/unlock', require('./benchmark_test_00389'));
app.route('/transfers/confirm').post(confirmTransfersModule.confirmTransfers);
app.use('/balances', require('./benchmark_test_00391'));
app.route('/loans/pause').post(pauseLoansModule.pauseLoans);
app.route('/loans/estimate').post(estimateLoansModule.estimateLoans);
app.route('/rosters/create').post(createRostersModule.createRosters);
app.route('/benefits/assign').post(assignBenefitsModule.assignBenefits);
app.route('/fulfillments/reserve').post(reserveFulfillments);
app.route('/budgets/estimate').post(estimateBudgets);
app.route('/addresses/tally').post(tallyAddresses);
app.use('/partners', require('./benchmark_test_00401'));
require('./benchmark_test_00403')(app);
app.use('/leads', require('./benchmark_test_00404'));
app.post('/vouchers/duplicate', require('./benchmark_test_00405').duplicateVouchers);
app.post('/vouchers/duplicate/draft', require('./benchmark_test_00405').storeDuplicateVouchers);
app.post('/vouchers/pin', require('./benchmark_test_00406'));
app.route('/badges/track').post(trackBadgesModule.trackBadges);
require('./benchmark_test_00408')(app);
app.post('/prices/archive', require('./benchmark_test_00409'));
require('./benchmark_test_00410')(app);
require('./benchmark_test_00411')(app);
app.use('/benefits', require('./benchmark_test_00412'));
app.post('/memberships/close', require('./benchmark_test_00413').closeMemberships);
require('./benchmark_test_00415')(app);
app.use('/customers', require('./benchmark_test_00416'));
app.use('/collections', require('./benchmark_test_00417'));
app.route('/rewards/summarize').post(summarizeRewardsModule.summarizeRewards);
app.route('/rentals/reconcile').post(reconcileRentals);
app.route('/loans/duplicate').post(duplicateLoans);
app.use('/agreements', require('./benchmark_test_00421'));
app.post('/partners/publish', require('./benchmark_test_00422').publishPartners);
app.post('/rewards/confirm', require('./benchmark_test_00423').confirmRewards);
require('./benchmark_test_00424')(app);
app.route('/ratings/price').post(priceRatingsModule.priceRatings);
app.route('/carriers/review').post(reviewCarriers);
app.post('/coupons/prioritize', require('./benchmark_test_00427'));
app.use('/assets', require('./benchmark_test_00428'));
app.post('/carts/rank', require('./benchmark_test_00429').rankCarts);
app.use('/menus', require('./benchmark_test_00430'));
app.use('/claims', require('./benchmark_test_00431'));
app.route('/portfolios/pause').post(pausePortfolios);
app.route('/milestones/resume').post(resumeMilestonesModule.resumeMilestones);
app.route('/payouts/assign').post(assignPayoutsModule.assignPayouts);
app.use('/lots', require('./benchmark_test_00436'));
app.route('/allocations/prioritize').post(prioritizeAllocationsModule.prioritizeAllocations);
app.post('/appointments/resume', require('./benchmark_test_00439').resumeAppointments);
app.route('/leads/split').post(splitLeadsModule.splitLeads);
app.route('/programs/lock').post(lockProgramsModule.lockPrograms);
require('./benchmark_test_00442')(app);
app.post('/periods/track', require('./benchmark_test_00446').trackPeriods);
require('./benchmark_test_00449')(app);
app.post('/warranties/rate', require('./benchmark_test_00451'));
app.route('/fleets/approve').post(approveFleets);
require('./benchmark_test_00453')(app);
app.route('/enrollments/reopen').post(reopenEnrollmentsModule.reopenEnrollments);
app.route('/enrollments/reopen/draft').post(reopenEnrollmentsModule.storeReopenEnrollments);
app.post('/payouts/activate', require('./benchmark_test_00455').activatePayouts);
app.post('/contracts/merge', require('./benchmark_test_00457'));
app.post('/contracts/merge/draft', require('./benchmark_test_00457').storeMergeContracts);
app.post('/visits/update', require('./benchmark_test_00458').updateVisits);
app.use('/reservations', require('./benchmark_test_00459'));
app.route('/inspections/review').post(reviewInspectionsModule.reviewInspections);
app.use('/bookings', require('./benchmark_test_00462'));
app.route('/allocations/tally').post(tallyAllocations);
app.route('/lots/review').post(reviewLots);
app.post('/tours/unlock', require('./benchmark_test_00466').unlockTours);
app.route('/assets/batch').post(batchAssets);
app.post('/credits/prioritize', require('./benchmark_test_00469').prioritizeCredits);
app.use('/events', require('./benchmark_test_00472'));
app.use('/fulfillments', require('./benchmark_test_00473'));
app.route('/departments/split').post(splitDepartmentsModule.splitDepartments);
app.route('/budgets/suspend').post(suspendBudgetsModule.suspendBudgets);
app.use('/stores', require('./benchmark_test_00476'));
app.use('/events', require('./benchmark_test_00478'));
app.route('/rentals/reschedule').post(rescheduleRentalsModule.rescheduleRentals);
app.post('/clinics/publish', require('./benchmark_test_00482').publishClinics);
app.use('/events', require('./benchmark_test_00484'));
require('./benchmark_test_00487')(app);
app.route('/badges/prioritize').post(prioritizeBadges);
app.use('/leases', require('./benchmark_test_00489'));
app.use('/coupons', require('./benchmark_test_00490'));
app.route('/addresses/summarize').post(summarizeAddresses);
require('./benchmark_test_00492')(app);
app.post('/reviews/pause', require('./benchmark_test_00493').pauseReviews);
app.route('/kits/hold').post(holdKits);
app.route('/appointments/archive').post(archiveAppointmentsModule.archiveAppointments);
app.post('/accounts/unlock', require('./benchmark_test_00498').unlockAccounts);
app.route('/leases/settle').post(settleLeases);
app.post('/milestones/notify', require('./benchmark_test_00500').notifyMilestones);
app.route('/channels/show').post(showChannels);
app.post('/contacts/suspend', require('./benchmark_test_00504'));
app.route('/portfolios/duplicate').post(duplicatePortfolios);
app.post('/contacts/resume', require('./benchmark_test_00508'));
app.post('/contacts/resume/draft', require('./benchmark_test_00508').storeResumeContacts);
app.route('/donations/reassign').post(reassignDonations);
app.route('/donations/reassign/draft').post(storeReassignDonations);
app.route('/claims/activate').post(activateClaimsModule.activateClaims);
app.use('/deliveries', require('./benchmark_test_00512'));
app.post('/deliveries/assign', require('./benchmark_test_00513').assignDeliveries);
app.use('/pledges', require('./benchmark_test_00514'));
app.route('/collections/duplicate/:id').post(duplicateCollectionsModule.duplicateCollections);
app.use('/products', require('./benchmark_test_00517'));
app.post('/inspections/suspend', require('./benchmark_test_00518').suspendInspections);
require('./benchmark_test_00519')(app);
app.use('/installments', require('./benchmark_test_00520'));
app.post('/portfolios/activate', require('./benchmark_test_00521'));
app.use('/carriers', require('./benchmark_test_00522'));
app.use('/memberships', require('./benchmark_test_00523'));
app.route('/receipts/lock').post(lockReceiptsModule.lockReceipts);
app.post('/vehicles/archive', require('./benchmark_test_00527'));
app.route('/carts/update').post(updateCartsModule.updateCarts);
app.post('/departments/rank/:id', require('./benchmark_test_00532'));
app.post('/portfolios/split', require('./benchmark_test_00533').splitPortfolios);
app.use('/quotes', require('./benchmark_test_00534'));
app.route('/badges/lock').post(lockBadgesModule.lockBadges);
app.post('/patients/estimate', require('./benchmark_test_00536'));
app.route('/deposits/pin/:id').post(pinDepositsModule.pinDeposits);
app.post('/itineraries/reserve', require('./benchmark_test_00538').reserveItineraries);
app.use('/bids', require('./benchmark_test_00540'));
app.post('/invoices/reopen', require('./benchmark_test_00541').reopenInvoices);
app.post('/courses/price', require('./benchmark_test_00543'));
app.post('/vehicles/plan', require('./benchmark_test_00544'));
app.post('/budgets/pin', require('./benchmark_test_00545').pinBudgets);
app.route('/badges/archive').post(archiveBadges);
app.use('/tenants', require('./benchmark_test_00547'));
require('./benchmark_test_00548')(app);
app.route('/courses/transfer').post(transferCourses);
app.route('/rosters/transfer').post(transferRostersModule.transferRosters);
app.route('/trainings/tally').post(tallyTrainings);
app.route('/wishlists/archive').post(archiveWishlists);
require('./benchmark_test_00559')(app);
require('./benchmark_test_00562')(app);
app.route('/vouchers/confirm').post(confirmVouchers);
require('./benchmark_test_00565')(app);
app.use('/locations', require('./benchmark_test_00566'));
app.route('/vouchers/show').post(showVouchers);
app.route('/prices/plan').post(planPricesModule.planPrices);
app.route('/prices/plan/draft').post(planPricesModule.storePlanPrices);
require('./benchmark_test_00571')(app);
app.post('/rentals/settle', require('./benchmark_test_00573').settleRentals);
app.route('/refunds/create').post(createRefunds);
app.post('/tours/reserve', require('./benchmark_test_00575'));
app.route('/tasks/extend').post(extendTasks);
app.use('/credits', require('./benchmark_test_00578'));
app.post('/fulfillments/notify', require('./benchmark_test_00579'));
app.use('/itineraries', require('./benchmark_test_00582'));
require('./benchmark_test_00583')(app);
app.post('/assets/rate', require('./benchmark_test_00584').rateAssets);
app.post('/guests/plan', require('./benchmark_test_00586').planGuests);
app.post('/deliveries/plan', require('./benchmark_test_00587'));
app.post('/deliveries/plan/draft', require('./benchmark_test_00587').storePlanDeliveries);
require('./benchmark_test_00588')(app);
app.post('/jobs/duplicate', require('./benchmark_test_00590').duplicateJobs);
require('./benchmark_test_00591')(app);
app.use('/vehicles', require('./benchmark_test_00593'));
app.route('/trainings/archive').post(archiveTrainings);
app.route('/rewards/estimate').post(estimateRewards);
app.route('/portfolios/reopen').post(reopenPortfolios);
app.use('/vendors', require('./benchmark_test_00597'));
app.route('/vouchers/estimate').post(estimateVouchersModule.estimateVouchers);
require('./benchmark_test_00599')(app);
require('./benchmark_test_00600')(app);
app.post('/collections/notify', require('./benchmark_test_00601').notifyCollections);
app.route('/warranties/cancel').post(cancelWarranties);
app.route('/branches/close').post(closeBranches);
app.post('/agreements/activate', require('./benchmark_test_00604').activateAgreements);
app.post('/transfers/notify', require('./benchmark_test_00605').notifyTransfers);
require('./benchmark_test_00606')(app);
app.route('/lessons/submit').post(submitLessons);
require('./benchmark_test_00608')(app);
app.route('/jobs/reserve').post(reserveJobs);
app.route('/agreements/reopen/:id').post(reopenAgreements);
require('./benchmark_test_00612')(app);
app.route('/rentals/cancel/:id').post(cancelRentals);
app.post('/prescriptions/detail', require('./benchmark_test_00614').detailPrescriptions);
require('./benchmark_test_00616')(app);
app.use('/expenses', require('./benchmark_test_00617'));
app.use('/lots', require('./benchmark_test_00618'));
app.route('/teams/create').post(createTeamsModule.createTeams);
app.post('/donations/merge', require('./benchmark_test_00621').mergeDonations);
app.route('/fulfillments/confirm').post(confirmFulfillments);
app.post('/reviews/cancel', require('./benchmark_test_00623').cancelReviews);
require('./benchmark_test_00628')(app);
app.route('/itineraries/plan').post(planItineraries);
require('./benchmark_test_00631')(app);
app.post('/units/prioritize', require('./benchmark_test_00632'));
app.post('/estimates/rate', require('./benchmark_test_00633').rateEstimates);
app.post('/drivers/unlock', require('./benchmark_test_00635'));
app.post('/payments/duplicate', require('./benchmark_test_00639').duplicatePayments);
app.use('/carriers', require('./benchmark_test_00640'));
app.post('/claims/price', require('./benchmark_test_00641').priceClaims);
app.route('/devices/activate').post(activateDevicesModule.activateDevices);
app.use('/vendors', require('./benchmark_test_00646'));
app.use('/deliveries', require('./benchmark_test_00647'));
app.route('/prices/rate').post(ratePrices);
app.use('/purchases', require('./benchmark_test_00650'));
app.route('/pickups/hold').post(holdPickupsModule.holdPickups);
app.post('/transfers/settle', require('./benchmark_test_00654').settleTransfers);
app.post('/transfers/settle/draft', require('./benchmark_test_00654').storeSettleTransfers);
app.post('/trainings/reopen', require('./benchmark_test_00656'));
app.use('/prescriptions', require('./benchmark_test_00657'));
app.use('/registrations', require('./benchmark_test_00658'));
require('./benchmark_test_00659')(app);
app.post('/bids/summarize', require('./benchmark_test_00660').summarizeBids);
app.route('/carts/price').post(priceCartsModule.priceCarts);
app.route('/discounts/transfer').post(transferDiscounts);
app.use('/portfolios', require('./benchmark_test_00663'));
require('./benchmark_test_00664')(app);
app.use('/subscriptions', require('./benchmark_test_00665'));
app.use('/loans', require('./benchmark_test_00666'));
app.post('/clinics/rate', require('./benchmark_test_00669').rateClinics);
app.use('/packages', require('./benchmark_test_00670'));
app.use('/grants', require('./benchmark_test_00671'));
app.route('/plans/schedule').post(schedulePlans);
app.use('/tours', require('./benchmark_test_00673'));
app.post('/guests/submit/:id', require('./benchmark_test_00674'));
app.post('/leases/track', require('./benchmark_test_00676'));
app.use('/vehicles', require('./benchmark_test_00677'));
app.use('/reviews', require('./benchmark_test_00678'));
app.post('/categories/lock', require('./benchmark_test_00679').lockCategories);
app.use('/venues', require('./benchmark_test_00680'));
app.use('/loans', require('./benchmark_test_00681'));
app.route('/enrollments/list').post(listEnrollmentsModule.listEnrollments);
app.post('/subscriptions/update', require('./benchmark_test_00683'));
app.use('/refunds', require('./benchmark_test_00684'));
app.post('/workorders/batch', require('./benchmark_test_00687').batchWorkorders);
app.route('/rewards/suspend').post(suspendRewards);
app.post('/portfolios/create', require('./benchmark_test_00689'));
app.post('/assets/reconcile', require('./benchmark_test_00692'));
app.post('/agreements/reassign', require('./benchmark_test_00693'));
app.post('/deposits/transfer', require('./benchmark_test_00695'));
app.route('/itineraries/transfer').post(transferItineraries);
require('./benchmark_test_00698')(app);
app.use('/proposals', require('./benchmark_test_00699'));
app.post('/guests/merge', require('./benchmark_test_00700').mergeGuests);
app.use('/agreements', require('./benchmark_test_00701'));
app.route('/lessons/tally').post(tallyLessonsModule.tallyLessons);
require('./benchmark_test_00703')(app);
require('./benchmark_test_00705')(app);
app.route('/kits/summarize').post(summarizeKitsModule.summarizeKits);
app.use('/memberships', require('./benchmark_test_00708'));
app.route('/appointments/estimate').post(estimateAppointmentsModule.estimateAppointments);
app.route('/periods/settle').post(settlePeriods);
app.post('/purchases/price', require('./benchmark_test_00713').pricePurchases);
app.route('/pledges/publish').post(publishPledges);
app.post('/trips/create', require('./benchmark_test_00717').createTrips);
app.use('/credits', require('./benchmark_test_00718'));
app.post('/devices/publish', require('./benchmark_test_00719').publishDevices);
app.use('/dispatches', require('./benchmark_test_00720'));
app.route('/invoices/archive').post(archiveInvoices);
app.use('/benefits', require('./benchmark_test_00724'));
app.route('/expenses/reopen').post(reopenExpenses);
app.post('/milestones/submit', require('./benchmark_test_00727').submitMilestones);
app.route('/shipments/update').post(updateShipments);
app.post('/courses/extend', require('./benchmark_test_00729'));
app.route('/loans/rate').post(rateLoansModule.rateLoans);
app.route('/promotions/reopen/:id').post(reopenPromotions);
app.route('/teams/reserve').post(reserveTeams);
app.post('/fulfillments/show', require('./benchmark_test_00733').showFulfillments);
app.route('/surveys/archive').post(archiveSurveysModule.archiveSurveys);
app.post('/warehouses/update', require('./benchmark_test_00738').updateWarehouses);
app.use('/tasks', require('./benchmark_test_00739'));
app.route('/payments/close').post(closePaymentsModule.closePayments);
app.post('/expenses/rate', require('./benchmark_test_00742'));
app.post('/rewards/extend', require('./benchmark_test_00744').extendRewards);
app.use('/loans', require('./benchmark_test_00746'));
app.route('/batches/reserve').post(reserveBatches);
app.post('/prescriptions/schedule', require('./benchmark_test_00748').schedulePrescriptions);
app.route('/timesheets/batch').post(batchTimesheetsModule.batchTimesheets);
app.use('/carriers', require('./benchmark_test_00754'));
app.post('/patients/rank', require('./benchmark_test_00755'));
app.post('/surveys/schedule', require('./benchmark_test_00756').scheduleSurveys);
app.use('/dispatches', require('./benchmark_test_00757'));
app.use('/expenses', require('./benchmark_test_00758'));
app.route('/rewards/duplicate').post(duplicateRewards);
app.route('/accounts/track').post(trackAccounts);
app.route('/assets/merge/:id').post(mergeAssetsModule.mergeAssets);
app.use('/vehicles', require('./benchmark_test_00763'));
app.route('/jobs/archive').post(archiveJobs);
app.post('/vehicles/cancel', require('./benchmark_test_00765').cancelVehicles);
app.use('/rosters', require('./benchmark_test_00767'));
app.post('/payouts/confirm', require('./benchmark_test_00768'));
app.use('/memberships', require('./benchmark_test_00769'));
app.post('/pledges/duplicate', require('./benchmark_test_00770').duplicatePledges);
app.post('/deliveries/restore', require('./benchmark_test_00772').restoreDeliveries);
app.post('/carriers/list', require('./benchmark_test_00773'));
app.post('/carriers/list/draft', require('./benchmark_test_00773').storeListCarriers);
app.post('/trainings/reschedule', require('./benchmark_test_00774'));
app.route('/estimates/tally').post(tallyEstimatesModule.tallyEstimates);
app.use('/tours', require('./benchmark_test_00776'));
app.use('/tickets', require('./benchmark_test_00777'));
app.post('/clinics/archive', require('./benchmark_test_00778'));
app.post('/guests/suspend', require('./benchmark_test_00780').suspendGuests);
app.post('/guests/suspend/draft', require('./benchmark_test_00780').storeSuspendGuests);
app.route('/prices/rank').post(rankPricesModule.rankPrices);
app.use('/registrations', require('./benchmark_test_00782'));
const routeTable = [
  { path: '/warehouses/batch', handler: batchWarehousesModule.batchWarehouses },
  { path: '/plans/reschedule', handler: reschedulePlansModule.reschedulePlans },
  { path: '/bids/reassign', handler: reassignBidsModule.reassignBids },
  { path: '/bookings/publish', handler: publishBookingsModule.publishBookings },
  { path: '/expenses/summarize', handler: summarizeExpensesModule.summarizeExpenses },
  { path: '/stores/schedule', handler: scheduleStoresModule.scheduleStores },
  { path: '/fulfillments/pin', handler: pinFulfillmentsModule.pinFulfillments },
  { path: '/installments/review', handler: reviewInstallmentsModule.reviewInstallments },
  { path: '/partners/pin', handler: pinPartnersModule.pinPartners },
  { path: '/timesheets/price', handler: priceTimesheetsModule.priceTimesheets },
  { path: '/suppliers/finalize', handler: finalizeSuppliersModule.finalizeSuppliers },
  { path: '/rentals/schedule', handler: scheduleRentalsModule.scheduleRentals },
  { path: '/grants/pause', handler: pauseGrantsModule.pauseGrants },
  { path: '/refunds/summarize', handler: summarizeRefundsModule.summarizeRefunds },
  { path: '/carts/unlock', handler: unlockCartsModule.unlockCarts },
  { path: '/coupons/notify', handler: notifyCouponsModule.notifyCoupons },
  { path: '/proposals/approve', handler: approveProposalsModule.approveProposals },
  { path: '/subscriptions/finalize', handler: finalizeSubscriptionsModule.finalizeSubscriptions },
  { path: '/projects/rate', handler: rateProjectsModule.rateProjects },
  { path: '/shifts/reschedule', handler: rescheduleShiftsModule.rescheduleShifts },
  { path: '/portfolios/show', handler: showPortfoliosModule.showPortfolios },
  { path: '/donations/approve', handler: approveDonationsModule.approveDonations },
  { path: '/warranties/schedule', handler: scheduleWarrantiesModule.scheduleWarranties },
  { path: '/bids/duplicate', handler: duplicateBidsModule.duplicateBids },
  { path: '/shifts/notify', handler: notifyShiftsModule.notifyShifts },
  { path: '/plans/restore', handler: restorePlansModule.restorePlans },
  { path: '/vouchers/update', handler: updateVouchersModule.updateVouchers },
  { path: '/vouchers/update/draft', handler: updateVouchersModule.storeUpdateVouchers },
  { path: '/listings/reopen', handler: reopenListingsModule.reopenListings },
  { path: '/subscriptions/close', handler: closeSubscriptionsModule.closeSubscriptions },
  { path: '/reviews/finalize', handler: finalizeReviewsModule.finalizeReviews },
  { path: '/purchases/split', handler: splitPurchasesModule.splitPurchases },
  { path: '/jobs/review', handler: reviewJobsModule.reviewJobs },
  { path: '/devices/summarize', handler: summarizeDevicesModule.summarizeDevices },
  { path: '/bookings/hold', handler: holdBookingsModule.holdBookings },
  { path: '/memberships/show', handler: showMembershipsModule.showMemberships },
  { path: '/lessons/transfer', handler: transferLessonsModule.transferLessons },
  { path: '/addresses/reschedule', handler: rescheduleAddressesModule.rescheduleAddresses },
  { path: '/addresses/reschedule/draft', handler: rescheduleAddressesModule.storeRescheduleAddresses },
  { path: '/campaigns/schedule', handler: scheduleCampaignsModule.scheduleCampaigns },
  { path: '/rentals/restore', handler: restoreRentalsModule.restoreRentals },
  { path: '/packages/confirm', handler: confirmPackagesModule.confirmPackages },
  { path: '/seasons/hold', handler: holdSeasonsModule.holdSeasons },
  { path: '/workorders/submit', handler: submitWorkordersModule.submitWorkorders },
  { path: '/prescriptions/price', handler: pricePrescriptionsModule.pricePrescriptions },
  { path: '/contacts/restore', handler: restoreContactsModule.restoreContacts },
  { path: '/stores/extend', handler: extendStoresModule.extendStores },
  { path: '/refunds/duplicate', handler: duplicateRefundsModule.duplicateRefunds },
  { path: '/promotions/archive', handler: archivePromotionsModule.archivePromotions },
  { path: '/listings/show', handler: showListingsModule.showListings },
  { path: '/menus/summarize', handler: summarizeMenusModule.summarizeMenus },
  { path: '/vendors/reassign', handler: reassignVendorsModule.reassignVendors },
  { path: '/portfolios/pin', handler: pinPortfoliosModule.pinPortfolios },
  { path: '/agreements/submit', handler: submitAgreementsModule.submitAgreements },
  { path: '/campaigns/archive/:id', handler: archiveCampaignsModule.archiveCampaigns },
  { path: '/leases/restore', handler: restoreLeasesModule.restoreLeases },
  { path: '/patients/update', handler: updatePatientsModule.updatePatients },
  { path: '/invoices/reserve', handler: reserveInvoicesModule.reserveInvoices },
  { path: '/invoices/reserve/draft', handler: reserveInvoicesModule.storeReserveInvoices },
  { path: '/donations/close', handler: closeDonationsModule.closeDonations },
  { path: '/prices/resume', handler: resumePricesModule.resumePrices },
  { path: '/donations/pin/:id', handler: pinDonationsModule.pinDonations },
  { path: '/enrollments/restore', handler: restoreEnrollmentsModule.restoreEnrollments },
  { path: '/drivers/schedule', handler: scheduleDriversModule.scheduleDrivers },
  { path: '/lessons/review', handler: reviewLessonsModule.reviewLessons },
  { path: '/invoices/settle', handler: settleInvoicesModule.settleInvoices },
  { path: '/trainings/estimate', handler: estimateTrainingsModule.estimateTrainings },
  { path: '/customers/unlock', handler: unlockCustomersModule.unlockCustomers },
  { path: '/payouts/close', handler: closePayoutsModule.closePayouts },
  { path: '/payouts/close/draft', handler: closePayoutsModule.storeClosePayouts },
  { path: '/donations/split', handler: splitDonationsModule.splitDonations },
  { path: '/periods/notify', handler: notifyPeriodsModule.notifyPeriods },
  { path: '/prescriptions/archive', handler: archivePrescriptionsModule.archivePrescriptions },
  { path: '/coupons/transfer', handler: transferCouponsModule.transferCoupons },
  { path: '/partners/resume', handler: resumePartnersModule.resumePartners },
  { path: '/donations/archive', handler: archiveDonationsModule.archiveDonations },
  { path: '/accounts/notify', handler: notifyAccountsModule.notifyAccounts },
  { path: '/expenses/merge', handler: mergeExpensesModule.mergeExpenses },
  { path: '/accounts/suspend', handler: suspendAccountsModule.suspendAccounts },
  { path: '/leads/create', handler: createLeadsModule.createLeads },
  { path: '/drivers/reconcile', handler: reconcileDriversModule.reconcileDrivers },
  { path: '/assets/review', handler: reviewAssetsModule.reviewAssets },
  { path: '/segments/extend', handler: extendSegmentsModule.extendSegments },
  { path: '/lots/confirm', handler: confirmLotsModule.confirmLots },
  { path: '/warranties/duplicate', handler: duplicateWarrantiesModule.duplicateWarranties },
  { path: '/warranties/duplicate/draft', handler: duplicateWarrantiesModule.storeDuplicateWarranties },
  { path: '/itineraries/price', handler: priceItinerariesModule.priceItineraries },
  { path: '/lessons/duplicate', handler: duplicateLessonsModule.duplicateLessons },
  { path: '/customers/finalize', handler: finalizeCustomersModule.finalizeCustomers },
  { path: '/customers/finalize/draft', handler: finalizeCustomersModule.storeFinalizeCustomers },
  { path: '/coupons/extend', handler: extendCouponsModule.extendCoupons },
  { path: '/payments/resume', handler: resumePaymentsModule.resumePayments },
  { path: '/addresses/estimate', handler: estimateAddressesModule.estimateAddresses },
  { path: '/suppliers/reopen', handler: reopenSuppliersModule.reopenSuppliers },
  { path: '/payouts/finalize', handler: finalizePayoutsModule.finalizePayouts },
  { path: '/kits/restore', handler: restoreKitsModule.restoreKits },
  { path: '/customers/notify', handler: notifyCustomersModule.notifyCustomers },
  { path: '/pickups/cancel', handler: cancelPickupsModule.cancelPickups },
  { path: '/guests/track', handler: trackGuestsModule.trackGuests },
  { path: '/jobs/rank', handler: rankJobsModule.rankJobs },
  { path: '/tenants/list', handler: listTenantsModule.listTenants },
  { path: '/tenants/list/draft', handler: listTenantsModule.storeListTenants },
  { path: '/balances/confirm', handler: confirmBalancesModule.confirmBalances },
  { path: '/drivers/close', handler: closeDriversModule.closeDrivers },
  { path: '/memberships/merge', handler: mergeMembershipsModule.mergeMemberships },
  { path: '/carts/tally', handler: tallyCartsModule.tallyCarts },
  { path: '/shipments/list', handler: listShipmentsModule.listShipments },
  { path: '/leases/unlock/:id', handler: unlockLeasesModule.unlockLeases },
  { path: '/terms/confirm', handler: confirmTermsModule.confirmTerms },
  { path: '/coupons/close', handler: closeCouponsModule.closeCoupons },
  { path: '/pickups/assign', handler: assignPickupsModule.assignPickups },
  { path: '/clinics/reserve', handler: reserveClinicsModule.reserveClinics },
  { path: '/payments/unlock', handler: unlockPaymentsModule.unlockPayments },
  { path: '/channels/reserve', handler: reserveChannelsModule.reserveChannels },
  { path: '/grants/create', handler: createGrantsModule.createGrants },
  { path: '/discounts/cancel', handler: cancelDiscountsModule.cancelDiscounts },
  { path: '/registrations/transfer', handler: transferRegistrationsModule.transferRegistrations },
  { path: '/itineraries/review/:id', handler: reviewItinerariesModule.reviewItineraries },
  { path: '/rosters/tally', handler: tallyRostersModule.tallyRosters },
];
for (const route of routeTable) {
  app.post(route.path, route.handler);
}
app.use(require('./router_1'));
app.use(require('./router_2'));
app.use(require('./router_3'));
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({ error: status < 500 ? 'invalid request' : 'internal' });
});
module.exports = app;
