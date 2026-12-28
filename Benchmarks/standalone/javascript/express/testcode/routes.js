const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const suspendLotsModule = require('./benchmark_test_00003');
const planRegistrationsModule = require('./benchmark_test_00007');
const rankBadgesModule = require('./benchmark_test_00009');
const listAccountsModule = require('./benchmark_test_00010');
const scheduleShiftsModule = require('./benchmark_test_00013');
const { holdProposals, storeHoldProposals } = require('./benchmark_test_00022');
const reassignAddressesModule = require('./benchmark_test_00024');
const confirmToursModule = require('./benchmark_test_00027');
const listPaymentsModule = require('./benchmark_test_00029');
const prioritizeSeasonsModule = require('./benchmark_test_00030');
const { extendRewards } = require('./benchmark_test_00032');
const pausePackagesModule = require('./benchmark_test_00034');
const reserveTrainingsModule = require('./benchmark_test_00035');
const batchCartsModule = require('./benchmark_test_00036');
const prioritizeSurveysModule = require('./benchmark_test_00037');
const { reserveLeads } = require('./benchmark_test_00038');
const submitBadgesModule = require('./benchmark_test_00041');
const transferBadgesModule = require('./benchmark_test_00043');
const { lockPartners } = require('./benchmark_test_00044');
const reopenDiscountsModule = require('./benchmark_test_00045');
const { publishClinics } = require('./benchmark_test_00047');
const { splitBudgets } = require('./benchmark_test_00050');
const priceWarehousesModule = require('./benchmark_test_00058');
const reviewPortfoliosModule = require('./benchmark_test_00069');
const { duplicateTimesheets } = require('./benchmark_test_00074');
const { rankClinics } = require('./benchmark_test_00077');
const { approveBatches } = require('./benchmark_test_00082');
const pinProductsModule = require('./benchmark_test_00085');
const rescheduleProgramsModule = require('./benchmark_test_00089');
const { reviewDepartments } = require('./benchmark_test_00096');
const { submitTours } = require('./benchmark_test_00098');
const { publishWishlists } = require('./benchmark_test_00099');
const { approveBalances } = require('./benchmark_test_00101');
const planPickupsModule = require('./benchmark_test_00104');
const listPricesModule = require('./benchmark_test_00108');
const { reconcileLocations } = require('./benchmark_test_00111');
const scheduleGrantsModule = require('./benchmark_test_00112');
const cancelSubscriptionsModule = require('./benchmark_test_00115');
const resumeWarehousesModule = require('./benchmark_test_00118');
const reserveCategoriesModule = require('./benchmark_test_00119');
const mergePartnersModule = require('./benchmark_test_00121');
const reconcileSeasonsModule = require('./benchmark_test_00123');
const { approveDeliveries } = require('./benchmark_test_00125');
const approveUnitsModule = require('./benchmark_test_00127');
const batchGrantsModule = require('./benchmark_test_00129');
const assignProgramsModule = require('./benchmark_test_00130');
const { transferFacilities, storeTransferFacilities } = require('./benchmark_test_00131');
const { pauseClaims } = require('./benchmark_test_00132');
const { reopenDevices } = require('./benchmark_test_00134');
const publishReviewsModule = require('./benchmark_test_00135');
const { splitWarehouses } = require('./benchmark_test_00138');
const { planLeases } = require('./benchmark_test_00140');
const resumeCategoriesModule = require('./benchmark_test_00143');
const cancelBatchesModule = require('./benchmark_test_00146');
const finalizeRefundsModule = require('./benchmark_test_00153');
const showCartsModule = require('./benchmark_test_00156');
const prioritizeProgramsModule = require('./benchmark_test_00157');
const approveTenantsModule = require('./benchmark_test_00158');
const settleShiftsModule = require('./benchmark_test_00159');
const suspendTimesheetsModule = require('./benchmark_test_00161');
const batchSuppliersModule = require('./benchmark_test_00163');
const { approveTeams } = require('./benchmark_test_00164');
const showCoursesModule = require('./benchmark_test_00166');
const { reconcileLessons } = require('./benchmark_test_00168');
const rateBalancesModule = require('./benchmark_test_00172');
const activatePartnersModule = require('./benchmark_test_00175');
const extendTransfersModule = require('./benchmark_test_00176');
const { planContacts } = require('./benchmark_test_00179');
const reserveVendorsModule = require('./benchmark_test_00181');
const finalizeJobsModule = require('./benchmark_test_00183');
const { summarizePrograms } = require('./benchmark_test_00186');
const reserveRewardsModule = require('./benchmark_test_00188');
const holdGrantsModule = require('./benchmark_test_00189');
const unlockSurveysModule = require('./benchmark_test_00192');
const rescheduleGuestsModule = require('./benchmark_test_00195');
const rescheduleDriversModule = require('./benchmark_test_00198');
const reassignLeadsModule = require('./benchmark_test_00203');
const resumeSuppliersModule = require('./benchmark_test_00204');
const reopenFulfillmentsModule = require('./benchmark_test_00205');
const listSeasonsModule = require('./benchmark_test_00206');
const { showBookings } = require('./benchmark_test_00211');
const { schedulePlans } = require('./benchmark_test_00212');
const detailVenuesModule = require('./benchmark_test_00213');
const { transferPortfolios } = require('./benchmark_test_00215');
const { reserveFulfillments } = require('./benchmark_test_00217');
const reserveToursModule = require('./benchmark_test_00224');
const planLocationsModule = require('./benchmark_test_00225');
const estimateWorkordersModule = require('./benchmark_test_00228');
const trackRefundsModule = require('./benchmark_test_00231');
const { tallyAgreements, storeTallyAgreements } = require('./benchmark_test_00236');
const archiveLeasesModule = require('./benchmark_test_00242');
const { activateProducts } = require('./benchmark_test_00243');
const mergeCampaignsModule = require('./benchmark_test_00246');
const submitClaimsModule = require('./benchmark_test_00247');
const { lockOrders } = require('./benchmark_test_00250');
const reviewPartnersModule = require('./benchmark_test_00252');
const detailParcelsModule = require('./benchmark_test_00255');
const approveTimesheetsModule = require('./benchmark_test_00258');
const pinRentalsModule = require('./benchmark_test_00263');
const ratePackagesModule = require('./benchmark_test_00267');
const assignMembershipsModule = require('./benchmark_test_00274');
const trackVehiclesModule = require('./benchmark_test_00276');
const settleVenuesModule = require('./benchmark_test_00279');
const archiveReturnsModule = require('./benchmark_test_00283');
const { reopenLots } = require('./benchmark_test_00291');
const reconcileTransfersModule = require('./benchmark_test_00292');
const { splitVehicles, storeSplitVehicles } = require('./benchmark_test_00293');
const pinPeriodsModule = require('./benchmark_test_00297');
const createPortfoliosModule = require('./benchmark_test_00298');
const { publishPatients } = require('./benchmark_test_00300');
const publishTripsModule = require('./benchmark_test_00301');
const mergeVouchersModule = require('./benchmark_test_00302');
const { splitTrainings } = require('./benchmark_test_00305');
const extendCollectionsModule = require('./benchmark_test_00306');
const { lockVisits } = require('./benchmark_test_00308');
const resumeTrainingsModule = require('./benchmark_test_00311');
const rescheduleTermsModule = require('./benchmark_test_00312');
const detailRegistrationsModule = require('./benchmark_test_00314');
const reserveShiftsModule = require('./benchmark_test_00315');
const transferContractsModule = require('./benchmark_test_00320');
const { scheduleTrips } = require('./benchmark_test_00323');
const archiveTeamsModule = require('./benchmark_test_00330');
const extendWorkordersModule = require('./benchmark_test_00331');
const activateGuestsModule = require('./benchmark_test_00333');
const unlockWorkordersModule = require('./benchmark_test_00339');
const reopenPledgesModule = require('./benchmark_test_00341');
const mergeDepositsModule = require('./benchmark_test_00342');
const planPartnersModule = require('./benchmark_test_00343');
const { pauseRentals } = require('./benchmark_test_00344');
const rateDepositsModule = require('./benchmark_test_00345');
const showPrescriptionsModule = require('./benchmark_test_00346');
const extendContractsModule = require('./benchmark_test_00348');
const confirmMilestonesModule = require('./benchmark_test_00349');
const { notifyPlans } = require('./benchmark_test_00350');
const { transferRegistrations } = require('./benchmark_test_00358');
const { cancelEstimates } = require('./benchmark_test_00359');
const { duplicateSegments } = require('./benchmark_test_00365');
const { suspendCourses } = require('./benchmark_test_00368');
const trackBadgesModule = require('./benchmark_test_00383');
const { pinWorkorders } = require('./benchmark_test_00385');
const suspendWishlistsModule = require('./benchmark_test_00387');
const { reconcilePurchases } = require('./benchmark_test_00388');
const closeMilestonesModule = require('./benchmark_test_00391');
const createContractsModule = require('./benchmark_test_00399');
const { mergeFleets } = require('./benchmark_test_00401');
const { estimateBookings } = require('./benchmark_test_00404');
const duplicateVendorsModule = require('./benchmark_test_00408');
const approveShipmentsModule = require('./benchmark_test_00410');
const suspendShipmentsModule = require('./benchmark_test_00416');
const showDepositsModule = require('./benchmark_test_00420');
const batchArticlesModule = require('./benchmark_test_00423');
const { reviewPickups } = require('./benchmark_test_00428');
const approveLessonsModule = require('./benchmark_test_00431');
const { scheduleFacilities } = require('./benchmark_test_00433');
const { finalizeContracts } = require('./benchmark_test_00434');
const notifyRewardsModule = require('./benchmark_test_00435');
const { finalizeDispatches } = require('./benchmark_test_00437');
const { tallyCarts } = require('./benchmark_test_00440');
const resumeArticlesModule = require('./benchmark_test_00449');
const pinKitsModule = require('./benchmark_test_00450');
const settleMenusModule = require('./benchmark_test_00454');
const { notifyInspections } = require('./benchmark_test_00456');
const { reassignGrants } = require('./benchmark_test_00461');
const approveFulfillmentsModule = require('./benchmark_test_00462');
const { notifySurveys } = require('./benchmark_test_00463');
const reserveCustomersModule = require('./benchmark_test_00465');
const { tallyLoans } = require('./benchmark_test_00467');
const { transferRentals } = require('./benchmark_test_00469');
const { listBookings } = require('./benchmark_test_00472');
const submitReturnsModule = require('./benchmark_test_00473');
const prioritizeTicketsModule = require('./benchmark_test_00477');
const approveProductsModule = require('./benchmark_test_00478');
const rankBenefitsModule = require('./benchmark_test_00489');
const reserveProjectsModule = require('./benchmark_test_00498');
const reconcileMenusModule = require('./benchmark_test_00499');
const { reserveChannels } = require('./benchmark_test_00507');
const tallyBudgetsModule = require('./benchmark_test_00511');
const { prioritizeWarranties } = require('./benchmark_test_00514');
const updateProgramsModule = require('./benchmark_test_00518');
const detailVendorsModule = require('./benchmark_test_00519');
const cancelLeasesModule = require('./benchmark_test_00524');
const { extendWarranties } = require('./benchmark_test_00527');
const { transferGuests } = require('./benchmark_test_00529');
const { restoreLots } = require('./benchmark_test_00531');
const detailDispatchesModule = require('./benchmark_test_00532');
const priceRefundsModule = require('./benchmark_test_00534');
const activateParcelsModule = require('./benchmark_test_00535');
const duplicateWarrantiesModule = require('./benchmark_test_00537');
const archiveDiscountsModule = require('./benchmark_test_00539');
const { holdVisits } = require('./benchmark_test_00541');
const batchChannelsModule = require('./benchmark_test_00542');
const tallyLessonsModule = require('./benchmark_test_00547');
const { approveAllocations } = require('./benchmark_test_00550');
const { prioritizePackages } = require('./benchmark_test_00551');
const { approveVouchers } = require('./benchmark_test_00552');
const { estimateVenues } = require('./benchmark_test_00558');
const duplicateTransfersModule = require('./benchmark_test_00561');
const { settleRewards } = require('./benchmark_test_00563');
const { approveGuests } = require('./benchmark_test_00564');
const createParcelsModule = require('./benchmark_test_00575');
const { transferAllocations } = require('./benchmark_test_00576');
const { cancelRentals } = require('./benchmark_test_00578');
const tallyExpensesModule = require('./benchmark_test_00581');
const reassignCampaignsModule = require('./benchmark_test_00583');
const { reviewPayments } = require('./benchmark_test_00584');
const { suspendRewards } = require('./benchmark_test_00586');
const duplicateForecastsModule = require('./benchmark_test_00588');
const splitPlansModule = require('./benchmark_test_00590');
const reviewPatientsModule = require('./benchmark_test_00595');
const settleVehiclesModule = require('./benchmark_test_00596');
const summarizeVisitsModule = require('./benchmark_test_00598');
const tallyChannelsModule = require('./benchmark_test_00599');
const pauseVehiclesModule = require('./benchmark_test_00601');
const planProductsModule = require('./benchmark_test_00602');
const batchProjectsModule = require('./benchmark_test_00604');
const mergePaymentsModule = require('./benchmark_test_00610');
const { assignItineraries } = require('./benchmark_test_00613');
const reconcileShipmentsModule = require('./benchmark_test_00614');
const planForecastsModule = require('./benchmark_test_00617');
const estimateProjectsModule = require('./benchmark_test_00622');
const { transferCategories } = require('./benchmark_test_00623');
const reserveSegmentsModule = require('./benchmark_test_00624');
const estimateStoresModule = require('./benchmark_test_00625');
const rankCoursesModule = require('./benchmark_test_00626');
const resumeDriversModule = require('./benchmark_test_00629');
const planCustomersModule = require('./benchmark_test_00631');
const { settleWarranties } = require('./benchmark_test_00636');
const { confirmRosters } = require('./benchmark_test_00639');
const { lockMemberships } = require('./benchmark_test_00641');
const scheduleReviewsModule = require('./benchmark_test_00642');
const batchPromotionsModule = require('./benchmark_test_00645');
const { detailAgreements } = require('./benchmark_test_00648');
const { reopenAllocations } = require('./benchmark_test_00649');
const { schedulePortfolios } = require('./benchmark_test_00651');
const detailBudgetsModule = require('./benchmark_test_00661');
const { submitTransfers } = require('./benchmark_test_00662');
const { reopenLeases } = require('./benchmark_test_00667');
const { pauseWarehouses } = require('./benchmark_test_00671');
const { archiveDeposits } = require('./benchmark_test_00673');
const { ratePeriods } = require('./benchmark_test_00683');
const extendTermsModule = require('./benchmark_test_00685');
const summarizeClaimsModule = require('./benchmark_test_00688');
const ratePricesModule = require('./benchmark_test_00689');
const { pauseRosters } = require('./benchmark_test_00693');
const { confirmDiscounts } = require('./benchmark_test_00694');
const activateSegmentsModule = require('./benchmark_test_00695');
const trackProgramsModule = require('./benchmark_test_00696');
const pinRegistrationsModule = require('./benchmark_test_00699');
const { listWarranties } = require('./benchmark_test_00701');
const rateKitsModule = require('./benchmark_test_00703');
const updateFleetsModule = require('./benchmark_test_00704');
const { showTrips } = require('./benchmark_test_00705');
const tallyJobsModule = require('./benchmark_test_00706');
const extendCouponsModule = require('./benchmark_test_00708');
const assignFleetsModule = require('./benchmark_test_00712');
const { holdTimesheets } = require('./benchmark_test_00713');
const createLessonsModule = require('./benchmark_test_00715');
const cancelWorkordersModule = require('./benchmark_test_00716');
const trackLocationsModule = require('./benchmark_test_00717');
const listBenefitsModule = require('./benchmark_test_00719');
const resumeDeliveriesModule = require('./benchmark_test_00724');
const { finalizeCarts } = require('./benchmark_test_00728');
const { approveBudgets } = require('./benchmark_test_00729');
const finalizeCoursesModule = require('./benchmark_test_00730');
const listChannelsModule = require('./benchmark_test_00736');
const { listPurchases } = require('./benchmark_test_00737');
const { rescheduleWarranties } = require('./benchmark_test_00739');
const { extendEvents } = require('./benchmark_test_00740');
const { prioritizeFulfillments } = require('./benchmark_test_00746');
const publishPositionsModule = require('./benchmark_test_00749');
const schedulePatientsModule = require('./benchmark_test_00750');
const { estimateInstallments } = require('./benchmark_test_00752');
const summarizeSubscriptionsModule = require('./benchmark_test_00761');
const pinClaimsModule = require('./benchmark_test_00762');
const { planCategories } = require('./benchmark_test_00763');
const trackAccountsModule = require('./benchmark_test_00766');
const { trackCarts, storeTrackCarts } = require('./benchmark_test_00768');
const transferPrescriptionsModule = require('./benchmark_test_00770');
const detailProposalsModule = require('./benchmark_test_00773');
const { summarizeTrips } = require('./benchmark_test_00780');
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
require('./benchmark_test_00001')(app);
app.use('/invoices', require('./benchmark_test_00002'));
app.use('/returns', require('./benchmark_test_00004'));
app.use('/payouts', require('./benchmark_test_00005'));
app.post('/channels/detail', require('./benchmark_test_00006'));
app.post('/tours/cancel', require('./benchmark_test_00008').cancelTours);
app.route('/badges/rank').post(rankBadgesModule.rankBadges);
require('./benchmark_test_00011')(app);
app.use('/plans', require('./benchmark_test_00014'));
app.post('/trips/detail', require('./benchmark_test_00015'));
app.post('/devices/publish', require('./benchmark_test_00016'));
app.post('/wishlists/show', require('./benchmark_test_00017').showWishlists);
require('./benchmark_test_00018')(app);
require('./benchmark_test_00019')(app);
require('./benchmark_test_00020')(app);
app.post('/seasons/transfer', require('./benchmark_test_00021'));
app.route('/proposals/hold').post(holdProposals);
app.route('/proposals/hold/draft').post(storeHoldProposals);
app.use('/clinics', require('./benchmark_test_00023'));
app.route('/addresses/reassign').post(reassignAddressesModule.reassignAddresses);
app.post('/tenants/plan', require('./benchmark_test_00025'));
app.route('/tours/confirm').post(confirmToursModule.confirmTours);
app.post('/accounts/settle', require('./benchmark_test_00028'));
app.post('/projects/summarize', require('./benchmark_test_00031').summarizeProjects);
app.route('/rewards/extend').post(extendRewards);
app.post('/prescriptions/approve', require('./benchmark_test_00033').approvePrescriptions);
app.route('/packages/pause').post(pausePackagesModule.pausePackages);
app.route('/trainings/reserve').post(reserveTrainingsModule.reserveTrainings);
app.route('/surveys/prioritize').post(prioritizeSurveysModule.prioritizeSurveys);
app.route('/leads/reserve').post(reserveLeads);
app.post('/invoices/merge', require('./benchmark_test_00039'));
app.post('/facilities/approve', require('./benchmark_test_00040'));
app.route('/badges/submit').post(submitBadgesModule.submitBadges);
app.route('/partners/lock').post(lockPartners);
app.route('/clinics/publish').post(publishClinics);
app.use('/expenses', require('./benchmark_test_00048'));
app.route('/budgets/split').post(splitBudgets);
require('./benchmark_test_00051')(app);
require('./benchmark_test_00052')(app);
require('./benchmark_test_00053')(app);
require('./benchmark_test_00054')(app);
require('./benchmark_test_00055')(app);
require('./benchmark_test_00056')(app);
app.route('/warehouses/price').post(priceWarehousesModule.priceWarehouses);
app.post('/clinics/reschedule', require('./benchmark_test_00060'));
app.post('/purchases/approve', require('./benchmark_test_00061').approvePurchases);
app.post('/kits/publish', require('./benchmark_test_00062').publishKits);
app.post('/vehicles/plan', require('./benchmark_test_00063'));
app.use('/leases', require('./benchmark_test_00064'));
app.post('/grants/update', require('./benchmark_test_00065'));
app.post('/pickups/reopen', require('./benchmark_test_00066'));
app.post('/customers/create/:id', require('./benchmark_test_00067').createCustomers);
require('./benchmark_test_00068')(app);
app.use('/categories', require('./benchmark_test_00070'));
app.post('/periods/archive', require('./benchmark_test_00071').archivePeriods);
app.use('/payouts', require('./benchmark_test_00072'));
app.post('/vouchers/estimate', require('./benchmark_test_00073'));
app.route('/timesheets/duplicate').post(duplicateTimesheets);
app.post('/addresses/assign', require('./benchmark_test_00075').assignAddresses);
app.route('/clinics/rank').post(rankClinics);
app.post('/payouts/create', require('./benchmark_test_00078').createPayouts);
app.use('/campaigns', require('./benchmark_test_00079'));
app.post('/units/cancel', require('./benchmark_test_00080'));
require('./benchmark_test_00081')(app);
app.route('/batches/approve').post(approveBatches);
app.post('/refunds/unlock', require('./benchmark_test_00084').unlockRefunds);
app.use('/trainings', require('./benchmark_test_00086'));
app.post('/addresses/schedule', require('./benchmark_test_00087').scheduleAddresses);
app.post('/workorders/track', require('./benchmark_test_00088').trackWorkorders);
app.use('/installments', require('./benchmark_test_00090'));
app.post('/visits/submit', require('./benchmark_test_00091'));
app.post('/workorders/show', require('./benchmark_test_00092').showWorkorders);
app.use('/budgets', require('./benchmark_test_00093'));
app.post('/timesheets/prioritize', require('./benchmark_test_00095'));
app.route('/departments/review').post(reviewDepartments);
require('./benchmark_test_00097')(app);
app.route('/tours/submit').post(submitTours);
app.route('/wishlists/publish').post(publishWishlists);
app.route('/balances/approve').post(approveBalances);
app.post('/contracts/reconcile', require('./benchmark_test_00102').reconcileContracts);
app.post('/devices/pin', require('./benchmark_test_00103').pinDevices);
app.use('/deliveries', require('./benchmark_test_00105'));
app.route('/prices/list').post(listPricesModule.listPrices);
app.post('/returns/batch', require('./benchmark_test_00109').batchReturns);
app.post('/portfolios/resume', require('./benchmark_test_00110').resumePortfolios);
app.route('/locations/reconcile').post(reconcileLocations);
app.route('/grants/schedule').post(scheduleGrantsModule.scheduleGrants);
app.post('/milestones/price', require('./benchmark_test_00114'));
app.post('/milestones/price/draft', require('./benchmark_test_00114').storePriceMilestones);
app.route('/categories/reserve').post(reserveCategoriesModule.reserveCategories);
require('./benchmark_test_00120')(app);
app.route('/partners/merge').post(mergePartnersModule.mergePartners);
require('./benchmark_test_00122')(app);
app.use('/visits', require('./benchmark_test_00124'));
app.route('/deliveries/approve').post(approveDeliveries);
require('./benchmark_test_00126')(app);
app.route('/grants/batch').post(batchGrantsModule.batchGrants);
app.route('/facilities/transfer').post(transferFacilities);
app.route('/facilities/transfer/draft').post(storeTransferFacilities);
app.route('/claims/pause').post(pauseClaims);
app.post('/badges/tally', require('./benchmark_test_00133'));
app.route('/devices/reopen').post(reopenDevices);
require('./benchmark_test_00136')(app);
app.post('/branches/close', require('./benchmark_test_00137'));
app.post('/branches/close/draft', require('./benchmark_test_00137').storeCloseBranches);
app.route('/warehouses/split').post(splitWarehouses);
app.post('/carriers/resume', require('./benchmark_test_00139'));
app.route('/leases/plan').post(planLeases);
app.post('/transfers/reopen', require('./benchmark_test_00141').reopenTransfers);
app.post('/workorders/reschedule', require('./benchmark_test_00142').rescheduleWorkorders);
app.route('/categories/resume').post(resumeCategoriesModule.resumeCategories);
app.post('/portfolios/pin', require('./benchmark_test_00144'));
app.post('/itineraries/hold', require('./benchmark_test_00145'));
app.post('/pledges/suspend', require('./benchmark_test_00148').suspendPledges);
app.post('/menus/hold', require('./benchmark_test_00149').holdMenus);
app.post('/coupons/update', require('./benchmark_test_00150').updateCoupons);
app.post('/enrollments/rate/:id', require('./benchmark_test_00151'));
app.post('/rosters/summarize', require('./benchmark_test_00155').summarizeRosters);
app.route('/carts/show').post(showCartsModule.showCarts);
app.route('/tenants/approve').post(approveTenantsModule.approveTenants);
app.route('/tenants/approve/draft').post(approveTenantsModule.storeApproveTenants);
app.route('/shifts/settle').post(settleShiftsModule.settleShifts);
require('./benchmark_test_00162')(app);
app.route('/suppliers/batch').post(batchSuppliersModule.batchSuppliers);
app.route('/teams/approve').post(approveTeams);
app.post('/registrations/rank', require('./benchmark_test_00165'));
app.post('/memberships/summarize', require('./benchmark_test_00167').summarizeMemberships);
app.route('/lessons/reconcile').post(reconcileLessons);
app.post('/clinics/finalize', require('./benchmark_test_00169'));
require('./benchmark_test_00170')(app);
require('./benchmark_test_00173')(app);
app.post('/rentals/list', require('./benchmark_test_00174'));
app.route('/partners/activate').post(activatePartnersModule.activatePartners);
app.route('/transfers/extend').post(extendTransfersModule.extendTransfers);
app.post('/rentals/price', require('./benchmark_test_00177').priceRentals);
app.post('/pickups/duplicate', require('./benchmark_test_00178').duplicatePickups);
app.route('/contacts/plan').post(planContacts);
app.post('/vehicles/duplicate/:id', require('./benchmark_test_00180').duplicateVehicles);
app.route('/jobs/finalize').post(finalizeJobsModule.finalizeJobs);
app.use('/promotions', require('./benchmark_test_00184'));
app.post('/bids/duplicate', require('./benchmark_test_00185'));
app.route('/programs/summarize').post(summarizePrograms);
require('./benchmark_test_00187')(app);
app.route('/rewards/reserve').post(reserveRewardsModule.reserveRewards);
app.route('/grants/hold').post(holdGrantsModule.holdGrants);
app.post('/enrollments/unlock', require('./benchmark_test_00190').unlockEnrollments);
app.post('/subscriptions/create', require('./benchmark_test_00191').createSubscriptions);
app.route('/guests/reschedule/:id').post(rescheduleGuestsModule.rescheduleGuests);
app.use('/articles', require('./benchmark_test_00197'));
app.route('/drivers/reschedule').post(rescheduleDriversModule.rescheduleDrivers);
app.post('/enrollments/assign', require('./benchmark_test_00200'));
app.post('/appointments/update', require('./benchmark_test_00201'));
app.post('/plans/confirm', require('./benchmark_test_00202'));
app.route('/leads/reassign').post(reassignLeadsModule.reassignLeads);
app.route('/suppliers/resume').post(resumeSuppliersModule.resumeSuppliers);
app.route('/fulfillments/reopen/:id').post(reopenFulfillmentsModule.reopenFulfillments);
app.route('/seasons/list').post(listSeasonsModule.listSeasons);
app.post('/donations/rate', require('./benchmark_test_00209').rateDonations);
app.post('/rosters/lock/:id', require('./benchmark_test_00210'));
app.route('/bookings/show').post(showBookings);
app.route('/plans/schedule').post(schedulePlans);
app.route('/venues/detail').post(detailVenuesModule.detailVenues);
app.post('/reservations/cancel', require('./benchmark_test_00214').cancelReservations);
app.route('/portfolios/transfer').post(transferPortfolios);
app.post('/benefits/pause/:id', require('./benchmark_test_00216'));
app.route('/fulfillments/reserve').post(reserveFulfillments);
app.use('/carriers', require('./benchmark_test_00219'));
app.post('/returns/suspend', require('./benchmark_test_00220'));
app.post('/packages/reschedule', require('./benchmark_test_00221'));
app.post('/departments/split', require('./benchmark_test_00222'));
app.route('/locations/plan').post(planLocationsModule.planLocations);
app.post('/payouts/update', require('./benchmark_test_00226'));
require('./benchmark_test_00227')(app);
app.post('/facilities/prioritize', require('./benchmark_test_00230').prioritizeFacilities);
require('./benchmark_test_00232')(app);
app.post('/stores/schedule', require('./benchmark_test_00235'));
app.route('/agreements/tally').post(tallyAgreements);
app.route('/agreements/tally/draft').post(storeTallyAgreements);
app.post('/tenants/submit', require('./benchmark_test_00237').submitTenants);
app.use('/ratings', require('./benchmark_test_00238'));
app.post('/batches/transfer', require('./benchmark_test_00241').transferBatches);
app.route('/products/activate').post(activateProducts);
app.route('/campaigns/merge').post(mergeCampaignsModule.mergeCampaigns);
app.route('/claims/submit').post(submitClaimsModule.submitClaims);
app.use('/wishlists', require('./benchmark_test_00248'));
app.route('/orders/lock').post(lockOrders);
app.route('/partners/review').post(reviewPartnersModule.reviewPartners);
app.post('/clinics/price', require('./benchmark_test_00253'));
require('./benchmark_test_00254')(app);
app.route('/parcels/detail').post(detailParcelsModule.detailParcels);
app.post('/addresses/reopen', require('./benchmark_test_00256'));
app.route('/timesheets/approve').post(approveTimesheetsModule.approveTimesheets);
app.post('/deliveries/reopen', require('./benchmark_test_00261').reopenDeliveries);
app.post('/quotes/publish', require('./benchmark_test_00262'));
app.route('/rentals/pin').post(pinRentalsModule.pinRentals);
app.post('/categories/confirm', require('./benchmark_test_00264'));
require('./benchmark_test_00265')(app);
app.use('/balances', require('./benchmark_test_00266'));
app.route('/packages/rate').post(ratePackagesModule.ratePackages);
app.post('/invoices/list', require('./benchmark_test_00268'));
app.post('/purchases/tally', require('./benchmark_test_00271').tallyPurchases);
require('./benchmark_test_00272')(app);
require('./benchmark_test_00273')(app);
app.route('/memberships/assign').post(assignMembershipsModule.assignMemberships);
app.use('/events', require('./benchmark_test_00275'));
app.post('/prices/assign', require('./benchmark_test_00277'));
app.use('/contacts', require('./benchmark_test_00278'));
app.route('/venues/settle').post(settleVenuesModule.settleVenues);
app.route('/venues/settle/draft').post(settleVenuesModule.storeSettleVenues);
app.post('/devices/rank', require('./benchmark_test_00281'));
require('./benchmark_test_00282')(app);
app.post('/inspections/plan', require('./benchmark_test_00284').planInspections);
app.post('/shifts/finalize', require('./benchmark_test_00286'));
app.post('/balances/reassign', require('./benchmark_test_00288'));
app.post('/jobs/pin', require('./benchmark_test_00289').pinJobs);
app.post('/invoices/show', require('./benchmark_test_00290').showInvoices);
app.route('/lots/reopen').post(reopenLots);
app.route('/transfers/reconcile').post(reconcileTransfersModule.reconcileTransfers);
app.route('/vehicles/split').post(splitVehicles);
app.route('/vehicles/split/draft').post(storeSplitVehicles);
app.post('/loans/schedule', require('./benchmark_test_00295').scheduleLoans);
app.post('/suppliers/reserve', require('./benchmark_test_00296').reserveSuppliers);
app.route('/periods/pin').post(pinPeriodsModule.pinPeriods);
app.post('/registrations/publish', require('./benchmark_test_00299').publishRegistrations);
app.route('/patients/publish').post(publishPatients);
app.route('/trips/publish').post(publishTripsModule.publishTrips);
app.route('/vouchers/merge').post(mergeVouchersModule.mergeVouchers);
app.use('/reservations', require('./benchmark_test_00303'));
app.route('/trainings/split').post(splitTrainings);
require('./benchmark_test_00307')(app);
app.route('/visits/lock').post(lockVisits);
app.post('/accounts/resume', require('./benchmark_test_00309'));
app.use('/branches', require('./benchmark_test_00310'));
app.route('/terms/reschedule').post(rescheduleTermsModule.rescheduleTerms);
app.route('/terms/reschedule/draft').post(rescheduleTermsModule.storeRescheduleTerms);
app.post('/channels/reopen', require('./benchmark_test_00313'));
app.route('/shifts/reserve').post(reserveShiftsModule.reserveShifts);
app.use('/transfers', require('./benchmark_test_00316'));
app.use('/ratings', require('./benchmark_test_00317'));
app.post('/badges/plan', require('./benchmark_test_00318'));
app.post('/plans/reassign', require('./benchmark_test_00321').reassignPlans);
app.post('/tasks/detail', require('./benchmark_test_00322').detailTasks);
app.route('/trips/schedule/:id').post(scheduleTrips);
require('./benchmark_test_00324')(app);
app.use('/warehouses', require('./benchmark_test_00325'));
app.post('/accounts/notify', require('./benchmark_test_00326'));
app.post('/accounts/notify/draft', require('./benchmark_test_00326').storeNotifyAccounts);
require('./benchmark_test_00327')(app);
app.post('/periods/transfer', require('./benchmark_test_00328').transferPeriods);
app.use('/fleets', require('./benchmark_test_00329'));
app.route('/workorders/extend').post(extendWorkordersModule.extendWorkorders);
app.post('/bookings/confirm', require('./benchmark_test_00334').confirmBookings);
app.post('/patients/price', require('./benchmark_test_00335'));
app.post('/assets/finalize', require('./benchmark_test_00337'));
app.use('/trainings', require('./benchmark_test_00338'));
app.route('/workorders/unlock').post(unlockWorkordersModule.unlockWorkorders);
app.use('/collections', require('./benchmark_test_00340'));
app.route('/deposits/merge/:id').post(mergeDepositsModule.mergeDeposits);
app.route('/partners/plan').post(planPartnersModule.planPartners);
app.route('/rentals/pause').post(pauseRentals);
app.route('/deposits/rate').post(rateDepositsModule.rateDeposits);
app.route('/prescriptions/show').post(showPrescriptionsModule.showPrescriptions);
app.post('/branches/schedule', require('./benchmark_test_00347').scheduleBranches);
app.route('/plans/notify/:id').post(notifyPlans);
app.use('/suppliers', require('./benchmark_test_00352'));
require('./benchmark_test_00353')(app);
app.post('/workorders/tally', require('./benchmark_test_00354').tallyWorkorders);
require('./benchmark_test_00355')(app);
require('./benchmark_test_00357')(app);
app.route('/registrations/transfer').post(transferRegistrations);
app.route('/estimates/cancel').post(cancelEstimates);
app.post('/deliveries/notify', require('./benchmark_test_00360').notifyDeliveries);
app.post('/registrations/duplicate', require('./benchmark_test_00361'));
app.post('/promotions/pause', require('./benchmark_test_00363').pausePromotions);
app.route('/segments/duplicate').post(duplicateSegments);
require('./benchmark_test_00366')(app);
app.use('/stores', require('./benchmark_test_00367'));
app.route('/courses/suspend').post(suspendCourses);
app.use('/dispatches', require('./benchmark_test_00369'));
require('./benchmark_test_00370')(app);
require('./benchmark_test_00371')(app);
app.use('/prices', require('./benchmark_test_00373'));
require('./benchmark_test_00374')(app);
app.post('/projects/confirm', require('./benchmark_test_00378'));
app.post('/bookings/rate', require('./benchmark_test_00380').rateBookings);
app.use('/units', require('./benchmark_test_00381'));
require('./benchmark_test_00382')(app);
app.use('/donations', require('./benchmark_test_00384'));
app.route('/workorders/pin').post(pinWorkorders);
require('./benchmark_test_00386')(app);
app.route('/purchases/reconcile').post(reconcilePurchases);
app.use('/positions', require('./benchmark_test_00389'));
app.use('/subscriptions', require('./benchmark_test_00390'));
app.post('/benefits/reconcile', require('./benchmark_test_00392'));
require('./benchmark_test_00394')(app);
require('./benchmark_test_00395')(app);
app.use('/kits', require('./benchmark_test_00396'));
app.post('/workorders/reopen', require('./benchmark_test_00398').reopenWorkorders);
app.route('/contracts/create').post(createContractsModule.createContracts);
require('./benchmark_test_00400')(app);
app.route('/fleets/merge').post(mergeFleets);
require('./benchmark_test_00403')(app);
app.route('/bookings/estimate').post(estimateBookings);
app.post('/memberships/detail', require('./benchmark_test_00405'));
app.post('/listings/pin', require('./benchmark_test_00406'));
app.post('/segments/confirm', require('./benchmark_test_00409'));
app.route('/shipments/approve').post(approveShipmentsModule.approveShipments);
require('./benchmark_test_00411')(app);
app.post('/lots/split', require('./benchmark_test_00412'));
app.post('/timesheets/publish', require('./benchmark_test_00415').publishTimesheets);
app.use('/stores', require('./benchmark_test_00417'));
app.post('/memberships/notify', require('./benchmark_test_00418').notifyMemberships);
app.use('/suppliers', require('./benchmark_test_00419'));
app.route('/deposits/show').post(showDepositsModule.showDeposits);
app.use('/vehicles', require('./benchmark_test_00422'));
app.use('/warranties', require('./benchmark_test_00425'));
app.use('/periods', require('./benchmark_test_00426'));
app.post('/articles/cancel', require('./benchmark_test_00427').cancelArticles);
app.route('/pickups/review').post(reviewPickups);
require('./benchmark_test_00429')(app);
require('./benchmark_test_00430')(app);
app.route('/facilities/schedule').post(scheduleFacilities);
app.route('/contracts/finalize').post(finalizeContracts);
app.route('/rewards/notify').post(notifyRewardsModule.notifyRewards);
require('./benchmark_test_00436')(app);
app.route('/dispatches/finalize').post(finalizeDispatches);
app.use('/collections', require('./benchmark_test_00438'));
app.post('/terms/price', require('./benchmark_test_00439').priceTerms);
app.route('/carts/tally').post(tallyCarts);
require('./benchmark_test_00444')(app);
app.post('/allocations/cancel/:id', require('./benchmark_test_00445'));
app.use('/products', require('./benchmark_test_00446'));
app.post('/pledges/transfer', require('./benchmark_test_00447'));
app.use('/discounts', require('./benchmark_test_00448'));
app.route('/kits/pin').post(pinKitsModule.pinKits);
app.use('/facilities', require('./benchmark_test_00452'));
require('./benchmark_test_00455')(app);
app.route('/inspections/notify').post(notifyInspections);
app.use('/warehouses', require('./benchmark_test_00457'));
require('./benchmark_test_00459')(app);
app.post('/accounts/close', require('./benchmark_test_00460'));
app.route('/grants/reassign').post(reassignGrants);
app.route('/fulfillments/approve').post(approveFulfillmentsModule.approveFulfillments);
app.route('/surveys/notify').post(notifySurveys);
app.post('/tenants/notify', require('./benchmark_test_00464'));
app.route('/loans/tally').post(tallyLoans);
app.use('/addresses', require('./benchmark_test_00468'));
app.route('/rentals/transfer').post(transferRentals);
app.post('/articles/notify', require('./benchmark_test_00470').notifyArticles);
app.use('/parcels', require('./benchmark_test_00471'));
app.route('/bookings/list').post(listBookings);
app.post('/addresses/show', require('./benchmark_test_00474'));
app.use('/discounts', require('./benchmark_test_00475'));
app.use('/departments', require('./benchmark_test_00476'));
app.route('/tickets/prioritize').post(prioritizeTicketsModule.prioritizeTickets);
app.route('/tickets/prioritize/draft').post(prioritizeTicketsModule.storePrioritizeTickets);
app.post('/shipments/rate', require('./benchmark_test_00480'));
app.post('/subscriptions/lock', require('./benchmark_test_00481').lockSubscriptions);
app.use('/facilities', require('./benchmark_test_00482'));
app.post('/prices/confirm', require('./benchmark_test_00483'));
require('./benchmark_test_00485')(app);
require('./benchmark_test_00486')(app);
app.post('/prescriptions/pin', require('./benchmark_test_00487').pinPrescriptions);
app.route('/benefits/rank').post(rankBenefitsModule.rankBenefits);
app.post('/leads/duplicate', require('./benchmark_test_00490').duplicateLeads);
app.use('/plans', require('./benchmark_test_00491'));
app.post('/channels/finalize', require('./benchmark_test_00492').finalizeChannels);
app.post('/suppliers/approve', require('./benchmark_test_00493').approveSuppliers);
app.post('/contracts/batch', require('./benchmark_test_00494'));
app.post('/plans/reschedule', require('./benchmark_test_00495').reschedulePlans);
app.post('/packages/notify', require('./benchmark_test_00496').notifyPackages);
require('./benchmark_test_00497')(app);
app.route('/menus/reconcile').post(reconcileMenusModule.reconcileMenus);
app.post('/pledges/create', require('./benchmark_test_00500'));
app.post('/packages/price/:id', require('./benchmark_test_00501'));
require('./benchmark_test_00502')(app);
app.use('/accounts', require('./benchmark_test_00503'));
app.use('/customers', require('./benchmark_test_00504'));
app.post('/articles/reschedule', require('./benchmark_test_00506').rescheduleArticles);
app.route('/channels/reserve').post(reserveChannels);
app.post('/products/resume', require('./benchmark_test_00508').resumeProducts);
app.use('/bids', require('./benchmark_test_00510'));
app.route('/budgets/tally').post(tallyBudgetsModule.tallyBudgets);
app.post('/parcels/archive', require('./benchmark_test_00512').archiveParcels);
app.post('/warehouses/estimate', require('./benchmark_test_00513').estimateWarehouses);
app.route('/warranties/prioritize').post(prioritizeWarranties);
require('./benchmark_test_00515')(app);
app.use('/tenants', require('./benchmark_test_00516'));
app.post('/allocations/settle', require('./benchmark_test_00517').settleAllocations);
app.route('/vendors/detail').post(detailVendorsModule.detailVendors);
app.use('/branches', require('./benchmark_test_00520'));
require('./benchmark_test_00521')(app);
require('./benchmark_test_00522')(app);
require('./benchmark_test_00523')(app);
app.route('/leases/cancel/:id').post(cancelLeasesModule.cancelLeases);
app.use('/inspections', require('./benchmark_test_00525'));
app.use('/batches', require('./benchmark_test_00526'));
app.route('/warranties/extend').post(extendWarranties);
app.post('/invoices/suspend', require('./benchmark_test_00528'));
app.route('/guests/transfer').post(transferGuests);
require('./benchmark_test_00530')(app);
app.route('/lots/restore').post(restoreLots);
require('./benchmark_test_00533')(app);
app.route('/refunds/price').post(priceRefundsModule.priceRefunds);
require('./benchmark_test_00538')(app);
app.route('/discounts/archive').post(archiveDiscountsModule.archiveDiscounts);
require('./benchmark_test_00540')(app);
app.route('/visits/hold').post(holdVisits);
app.route('/channels/batch').post(batchChannelsModule.batchChannels);
app.use('/guests', require('./benchmark_test_00544'));
app.post('/locations/schedule', require('./benchmark_test_00545').scheduleLocations);
app.use('/rewards', require('./benchmark_test_00546'));
app.route('/lessons/tally').post(tallyLessonsModule.tallyLessons);
require('./benchmark_test_00548')(app);
app.route('/allocations/approve').post(approveAllocations);
app.route('/packages/prioritize').post(prioritizePackages);
app.route('/vouchers/approve').post(approveVouchers);
require('./benchmark_test_00553')(app);
app.post('/allocations/hold', require('./benchmark_test_00555').holdAllocations);
app.use('/estimates', require('./benchmark_test_00556'));
require('./benchmark_test_00557')(app);
app.route('/venues/estimate').post(estimateVenues);
app.post('/balances/update', require('./benchmark_test_00560'));
app.route('/rewards/settle').post(settleRewards);
app.route('/guests/approve').post(approveGuests);
require('./benchmark_test_00565')(app);
app.use('/quotes', require('./benchmark_test_00566'));
require('./benchmark_test_00567')(app);
app.post('/contacts/prioritize', require('./benchmark_test_00568').prioritizeContacts);
app.post('/allocations/extend', require('./benchmark_test_00570'));
require('./benchmark_test_00571')(app);
require('./benchmark_test_00572')(app);
require('./benchmark_test_00573')(app);
require('./benchmark_test_00574')(app);
app.route('/allocations/transfer').post(transferAllocations);
require('./benchmark_test_00577')(app);
app.route('/rentals/cancel').post(cancelRentals);
app.route('/expenses/tally').post(tallyExpensesModule.tallyExpenses);
app.post('/devices/rate', require('./benchmark_test_00582').rateDevices);
app.route('/campaigns/reassign').post(reassignCampaignsModule.reassignCampaigns);
app.route('/payments/review').post(reviewPayments);
app.post('/trips/rate', require('./benchmark_test_00585').rateTrips);
app.post('/trips/rate/draft', require('./benchmark_test_00585').storeRateTrips);
app.route('/rewards/suspend').post(suspendRewards);
app.post('/agreements/suspend', require('./benchmark_test_00587'));
require('./benchmark_test_00591')(app);
require('./benchmark_test_00592')(app);
app.post('/collections/detail', require('./benchmark_test_00593'));
app.use('/categories', require('./benchmark_test_00594'));
app.use('/purchases', require('./benchmark_test_00597'));
app.route('/visits/summarize').post(summarizeVisitsModule.summarizeVisits);
app.route('/channels/tally').post(tallyChannelsModule.tallyChannels);
app.use('/trainings', require('./benchmark_test_00600'));
app.route('/vehicles/pause').post(pauseVehiclesModule.pauseVehicles);
app.route('/products/plan/:id').post(planProductsModule.planProducts);
app.post('/batches/estimate', require('./benchmark_test_00603').estimateBatches);
app.use('/prescriptions', require('./benchmark_test_00605'));
app.use('/registrations', require('./benchmark_test_00606'));
app.use('/articles', require('./benchmark_test_00607'));
app.post('/clinics/suspend', require('./benchmark_test_00608').suspendClinics);
require('./benchmark_test_00611')(app);
app.post('/jobs/track', require('./benchmark_test_00612'));
app.route('/itineraries/assign').post(assignItineraries);
app.use('/campaigns', require('./benchmark_test_00615'));
app.use('/drivers', require('./benchmark_test_00616'));
app.post('/budgets/review', require('./benchmark_test_00619').reviewBudgets);
app.use('/terms', require('./benchmark_test_00621'));
app.route('/projects/estimate').post(estimateProjectsModule.estimateProjects);
app.route('/categories/transfer').post(transferCategories);
app.post('/portfolios/hold', require('./benchmark_test_00627').holdPortfolios);
app.post('/portfolios/hold/draft', require('./benchmark_test_00627').storeHoldPortfolios);
app.use('/stores', require('./benchmark_test_00628'));
require('./benchmark_test_00630')(app);
app.route('/customers/plan/:id').post(planCustomersModule.planCustomers);
app.use('/jobs', require('./benchmark_test_00632'));
app.post('/kits/reopen', require('./benchmark_test_00635'));
app.route('/warranties/settle').post(settleWarranties);
app.post('/prescriptions/create', require('./benchmark_test_00637').createPrescriptions);
app.post('/payments/restore', require('./benchmark_test_00638').restorePayments);
app.route('/rosters/confirm').post(confirmRosters);
app.post('/benefits/resume', require('./benchmark_test_00640').resumeBenefits);
app.route('/memberships/lock/:id').post(lockMemberships);
app.post('/coupons/summarize', require('./benchmark_test_00643'));
app.post('/programs/activate', require('./benchmark_test_00644').activatePrograms);
require('./benchmark_test_00646')(app);
app.route('/agreements/detail').post(detailAgreements);
app.route('/allocations/reopen').post(reopenAllocations);
app.post('/workorders/list', require('./benchmark_test_00650'));
app.route('/portfolios/schedule').post(schedulePortfolios);
require('./benchmark_test_00653')(app);
app.post('/benefits/unlock', require('./benchmark_test_00654').unlockBenefits);
app.post('/vendors/cancel', require('./benchmark_test_00655').cancelVendors);
require('./benchmark_test_00656')(app);
app.post('/reservations/restore', require('./benchmark_test_00657'));
app.post('/rosters/list', require('./benchmark_test_00659').listRosters);
app.post('/deposits/create', require('./benchmark_test_00660'));
app.route('/budgets/detail').post(detailBudgetsModule.detailBudgets);
app.route('/transfers/submit').post(submitTransfers);
app.use('/estimates', require('./benchmark_test_00663'));
app.post('/proposals/plan', require('./benchmark_test_00664'));
app.post('/tickets/approve', require('./benchmark_test_00665'));
app.route('/leases/reopen').post(reopenLeases);
require('./benchmark_test_00668')(app);
require('./benchmark_test_00669')(app);
app.post('/proposals/pin', require('./benchmark_test_00670'));
app.route('/warehouses/pause').post(pauseWarehouses);
app.use('/bookings', require('./benchmark_test_00672'));
app.route('/deposits/archive').post(archiveDeposits);
app.post('/stores/reopen', require('./benchmark_test_00674'));
app.post('/stores/reopen/draft', require('./benchmark_test_00674').storeReopenStores);
app.post('/projects/create', require('./benchmark_test_00676').createProjects);
app.use('/collections', require('./benchmark_test_00677'));
app.use('/guests', require('./benchmark_test_00678'));
app.post('/collections/merge', require('./benchmark_test_00679'));
app.use('/receipts', require('./benchmark_test_00681'));
app.post('/balances/schedule', require('./benchmark_test_00682'));
app.post('/balances/schedule/draft', require('./benchmark_test_00682').storeScheduleBalances);
app.route('/periods/rate').post(ratePeriods);
app.use('/trips', require('./benchmark_test_00684'));
require('./benchmark_test_00686')(app);
app.post('/teams/reconcile/:id', require('./benchmark_test_00687').reconcileTeams);
app.post('/shipments/list', require('./benchmark_test_00691'));
app.route('/rosters/pause').post(pauseRosters);
app.route('/discounts/confirm').post(confirmDiscounts);
app.route('/segments/activate').post(activateSegmentsModule.activateSegments);
app.route('/programs/track').post(trackProgramsModule.trackPrograms);
app.route('/registrations/pin/:id').post(pinRegistrationsModule.pinRegistrations);
app.post('/payments/archive/:id', require('./benchmark_test_00700').archivePayments);
app.route('/warranties/list').post(listWarranties);
app.use('/tours', require('./benchmark_test_00702'));
app.route('/kits/rate').post(rateKitsModule.rateKits);
app.route('/fleets/update/:id').post(updateFleetsModule.updateFleets);
app.route('/trips/show').post(showTrips);
app.post('/pledges/schedule', require('./benchmark_test_00707'));
app.route('/coupons/extend').post(extendCouponsModule.extendCoupons);
app.post('/registrations/show', require('./benchmark_test_00709'));
app.use('/ratings', require('./benchmark_test_00711'));
app.route('/timesheets/hold').post(holdTimesheets);
app.use('/surveys', require('./benchmark_test_00714'));
app.route('/lessons/create').post(createLessonsModule.createLessons);
require('./benchmark_test_00718')(app);
app.route('/benefits/list').post(listBenefitsModule.listBenefits);
require('./benchmark_test_00720')(app);
app.use('/terms', require('./benchmark_test_00721'));
app.post('/milestones/plan', require('./benchmark_test_00722'));
app.post('/timesheets/reserve', require('./benchmark_test_00723'));
app.post('/enrollments/restore', require('./benchmark_test_00725').restoreEnrollments);
app.post('/badges/suspend', require('./benchmark_test_00727'));
app.route('/carts/finalize').post(finalizeCarts);
app.route('/budgets/approve').post(approveBudgets);
app.use('/expenses', require('./benchmark_test_00731'));
app.post('/portfolios/rank', require('./benchmark_test_00732').rankPortfolios);
app.use('/units', require('./benchmark_test_00734'));
app.post('/parcels/reconcile', require('./benchmark_test_00735'));
app.route('/purchases/list').post(listPurchases);
require('./benchmark_test_00738')(app);
app.route('/warranties/reschedule').post(rescheduleWarranties);
app.route('/events/extend').post(extendEvents);
app.use('/tenants', require('./benchmark_test_00741'));
app.post('/fleets/lock', require('./benchmark_test_00742'));
app.post('/segments/close', require('./benchmark_test_00743'));
app.post('/products/split', require('./benchmark_test_00744').splitProducts);
app.post('/courses/batch', require('./benchmark_test_00745').batchCourses);
app.route('/fulfillments/prioritize').post(prioritizeFulfillments);
require('./benchmark_test_00748')(app);
app.route('/installments/estimate').post(estimateInstallments);
app.post('/fulfillments/pause', require('./benchmark_test_00754'));
app.post('/units/assign', require('./benchmark_test_00755'));
require('./benchmark_test_00756')(app);
app.use('/fleets', require('./benchmark_test_00758'));
app.post('/warranties/pin', require('./benchmark_test_00759').pinWarranties);
app.post('/projects/cancel', require('./benchmark_test_00760').cancelProjects);
app.route('/claims/pin').post(pinClaimsModule.pinClaims);
app.route('/categories/plan').post(planCategories);
require('./benchmark_test_00764')(app);
app.post('/bookings/notify', require('./benchmark_test_00765').notifyBookings);
app.post('/bookings/notify/draft', require('./benchmark_test_00765').storeNotifyBookings);
app.route('/carts/track').post(trackCarts);
app.route('/carts/track/draft').post(storeTrackCarts);
app.use('/contacts', require('./benchmark_test_00769'));
app.post('/fulfillments/finalize', require('./benchmark_test_00771').finalizeFulfillments);
require('./benchmark_test_00772')(app);
app.use('/appointments', require('./benchmark_test_00774'));
app.use('/warehouses', require('./benchmark_test_00775'));
app.use('/terms', require('./benchmark_test_00776'));
app.post('/tickets/activate', require('./benchmark_test_00777'));
app.use('/partners', require('./benchmark_test_00778'));
require('./benchmark_test_00779')(app);
app.route('/trips/summarize').post(summarizeTrips);
app.post('/forecasts/unlock', require('./benchmark_test_00781').unlockForecasts);
app.use('/payments', require('./benchmark_test_00782'));
const routeTable = [
  { path: '/lots/suspend', handler: suspendLotsModule.suspendLots },
  { path: '/registrations/plan', handler: planRegistrationsModule.planRegistrations },
  { path: '/accounts/list', handler: listAccountsModule.listAccounts },
  { path: '/shifts/schedule', handler: scheduleShiftsModule.scheduleShifts },
  { path: '/payments/list', handler: listPaymentsModule.listPayments },
  { path: '/seasons/prioritize', handler: prioritizeSeasonsModule.prioritizeSeasons },
  { path: '/carts/batch', handler: batchCartsModule.batchCarts },
  { path: '/badges/transfer', handler: transferBadgesModule.transferBadges },
  { path: '/discounts/reopen', handler: reopenDiscountsModule.reopenDiscounts },
  { path: '/portfolios/review', handler: reviewPortfoliosModule.reviewPortfolios },
  { path: '/products/pin', handler: pinProductsModule.pinProducts },
  { path: '/programs/reschedule', handler: rescheduleProgramsModule.reschedulePrograms },
  { path: '/pickups/plan', handler: planPickupsModule.planPickups },
  { path: '/subscriptions/cancel', handler: cancelSubscriptionsModule.cancelSubscriptions },
  { path: '/warehouses/resume', handler: resumeWarehousesModule.resumeWarehouses },
  { path: '/seasons/reconcile', handler: reconcileSeasonsModule.reconcileSeasons },
  { path: '/units/approve', handler: approveUnitsModule.approveUnits },
  { path: '/programs/assign', handler: assignProgramsModule.assignPrograms },
  { path: '/reviews/publish', handler: publishReviewsModule.publishReviews },
  { path: '/batches/cancel', handler: cancelBatchesModule.cancelBatches },
  { path: '/refunds/finalize', handler: finalizeRefundsModule.finalizeRefunds },
  { path: '/programs/prioritize', handler: prioritizeProgramsModule.prioritizePrograms },
  { path: '/timesheets/suspend', handler: suspendTimesheetsModule.suspendTimesheets },
  { path: '/courses/show', handler: showCoursesModule.showCourses },
  { path: '/balances/rate', handler: rateBalancesModule.rateBalances },
  { path: '/vendors/reserve', handler: reserveVendorsModule.reserveVendors },
  { path: '/surveys/unlock', handler: unlockSurveysModule.unlockSurveys },
  { path: '/tours/reserve', handler: reserveToursModule.reserveTours },
  { path: '/workorders/estimate', handler: estimateWorkordersModule.estimateWorkorders },
  { path: '/refunds/track', handler: trackRefundsModule.trackRefunds },
  { path: '/leases/archive', handler: archiveLeasesModule.archiveLeases },
  { path: '/vehicles/track', handler: trackVehiclesModule.trackVehicles },
  { path: '/returns/archive', handler: archiveReturnsModule.archiveReturns },
  { path: '/portfolios/create/:id', handler: createPortfoliosModule.createPortfolios },
  { path: '/collections/extend', handler: extendCollectionsModule.extendCollections },
  { path: '/trainings/resume/:id', handler: resumeTrainingsModule.resumeTrainings },
  { path: '/registrations/detail', handler: detailRegistrationsModule.detailRegistrations },
  { path: '/contracts/transfer', handler: transferContractsModule.transferContracts },
  { path: '/teams/archive', handler: archiveTeamsModule.archiveTeams },
  { path: '/guests/activate', handler: activateGuestsModule.activateGuests },
  { path: '/pledges/reopen', handler: reopenPledgesModule.reopenPledges },
  { path: '/pledges/reopen/draft', handler: reopenPledgesModule.storeReopenPledges },
  { path: '/contracts/extend', handler: extendContractsModule.extendContracts },
  { path: '/milestones/confirm', handler: confirmMilestonesModule.confirmMilestones },
  { path: '/badges/track', handler: trackBadgesModule.trackBadges },
  { path: '/wishlists/suspend', handler: suspendWishlistsModule.suspendWishlists },
  { path: '/milestones/close', handler: closeMilestonesModule.closeMilestones },
  { path: '/vendors/duplicate', handler: duplicateVendorsModule.duplicateVendors },
  { path: '/shipments/suspend', handler: suspendShipmentsModule.suspendShipments },
  { path: '/articles/batch', handler: batchArticlesModule.batchArticles },
  { path: '/lessons/approve', handler: approveLessonsModule.approveLessons },
  { path: '/articles/resume', handler: resumeArticlesModule.resumeArticles },
  { path: '/menus/settle', handler: settleMenusModule.settleMenus },
  { path: '/customers/reserve', handler: reserveCustomersModule.reserveCustomers },
  { path: '/returns/submit', handler: submitReturnsModule.submitReturns },
  { path: '/products/approve', handler: approveProductsModule.approveProducts },
  { path: '/projects/reserve', handler: reserveProjectsModule.reserveProjects },
  { path: '/programs/update', handler: updateProgramsModule.updatePrograms },
  { path: '/dispatches/detail', handler: detailDispatchesModule.detailDispatches },
  { path: '/parcels/activate', handler: activateParcelsModule.activateParcels },
  { path: '/warranties/duplicate', handler: duplicateWarrantiesModule.duplicateWarranties },
  { path: '/transfers/duplicate', handler: duplicateTransfersModule.duplicateTransfers },
  { path: '/parcels/create', handler: createParcelsModule.createParcels },
  { path: '/parcels/create/draft', handler: createParcelsModule.storeCreateParcels },
  { path: '/forecasts/duplicate', handler: duplicateForecastsModule.duplicateForecasts },
  { path: '/plans/split', handler: splitPlansModule.splitPlans },
  { path: '/patients/review', handler: reviewPatientsModule.reviewPatients },
  { path: '/vehicles/settle', handler: settleVehiclesModule.settleVehicles },
  { path: '/projects/batch', handler: batchProjectsModule.batchProjects },
  { path: '/payments/merge', handler: mergePaymentsModule.mergePayments },
  { path: '/shipments/reconcile', handler: reconcileShipmentsModule.reconcileShipments },
  { path: '/forecasts/plan', handler: planForecastsModule.planForecasts },
  { path: '/forecasts/plan/draft', handler: planForecastsModule.storePlanForecasts },
  { path: '/segments/reserve', handler: reserveSegmentsModule.reserveSegments },
  { path: '/stores/estimate', handler: estimateStoresModule.estimateStores },
  { path: '/courses/rank', handler: rankCoursesModule.rankCourses },
  { path: '/drivers/resume', handler: resumeDriversModule.resumeDrivers },
  { path: '/reviews/schedule', handler: scheduleReviewsModule.scheduleReviews },
  { path: '/promotions/batch', handler: batchPromotionsModule.batchPromotions },
  { path: '/terms/extend', handler: extendTermsModule.extendTerms },
  { path: '/claims/summarize', handler: summarizeClaimsModule.summarizeClaims },
  { path: '/prices/rate', handler: ratePricesModule.ratePrices },
  { path: '/jobs/tally', handler: tallyJobsModule.tallyJobs },
  { path: '/fleets/assign', handler: assignFleetsModule.assignFleets },
  { path: '/workorders/cancel/:id', handler: cancelWorkordersModule.cancelWorkorders },
  { path: '/locations/track', handler: trackLocationsModule.trackLocations },
  { path: '/deliveries/resume', handler: resumeDeliveriesModule.resumeDeliveries },
  { path: '/courses/finalize', handler: finalizeCoursesModule.finalizeCourses },
  { path: '/channels/list', handler: listChannelsModule.listChannels },
  { path: '/positions/publish', handler: publishPositionsModule.publishPositions },
  { path: '/patients/schedule', handler: schedulePatientsModule.schedulePatients },
  { path: '/subscriptions/summarize', handler: summarizeSubscriptionsModule.summarizeSubscriptions },
  { path: '/accounts/track', handler: trackAccountsModule.trackAccounts },
  { path: '/prescriptions/transfer', handler: transferPrescriptionsModule.transferPrescriptions },
  { path: '/proposals/detail', handler: detailProposalsModule.detailProposals },
  { path: '/proposals/detail/draft', handler: detailProposalsModule.storeDetailProposals },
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
