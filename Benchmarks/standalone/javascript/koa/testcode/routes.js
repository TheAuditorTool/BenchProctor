const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const session = require('koa-session');
const showFleetsModule = require('./benchmark_test_00003');
const { batchBatches } = require('./benchmark_test_00008');
const mergeReservationsModule = require('./benchmark_test_00011');
const { activateListings } = require('./benchmark_test_00012');
const { approveTransfers } = require('./benchmark_test_00021');
const splitBalancesModule = require('./benchmark_test_00024');
const publishTimesheetsModule = require('./benchmark_test_00036');
const assignAddressesModule = require('./benchmark_test_00037');
const mergeRewardsModule = require('./benchmark_test_00039');
const lockSeasonsModule = require('./benchmark_test_00049');
const { splitCarriers } = require('./benchmark_test_00050');
const rescheduleStoresModule = require('./benchmark_test_00051');
const { settleItineraries } = require('./benchmark_test_00052');
const suspendVehiclesModule = require('./benchmark_test_00054');
const prioritizeWarehousesModule = require('./benchmark_test_00057');
const submitTimesheetsModule = require('./benchmark_test_00058');
const splitArticlesModule = require('./benchmark_test_00060');
const archiveShiftsModule = require('./benchmark_test_00061');
const summarizePrescriptionsModule = require('./benchmark_test_00076');
const { unlockRosters } = require('./benchmark_test_00077');
const { pauseDispatches } = require('./benchmark_test_00078');
const splitRewardsModule = require('./benchmark_test_00081');
const { updateDrivers } = require('./benchmark_test_00084');
const suspendClinicsModule = require('./benchmark_test_00086');
const updateTimesheetsModule = require('./benchmark_test_00089');
const createTeamsModule = require('./benchmark_test_00092');
const { cancelCarts } = require('./benchmark_test_00094');
const { reserveSurveys } = require('./benchmark_test_00095');
const { approveLeases } = require('./benchmark_test_00097');
const { scheduleDrivers } = require('./benchmark_test_00100');
const finalizeTripsModule = require('./benchmark_test_00102');
const lockCartsModule = require('./benchmark_test_00104');
const showBranchesModule = require('./benchmark_test_00106');
const { scheduleCarts } = require('./benchmark_test_00118');
const resumePatientsModule = require('./benchmark_test_00120');
const assignFleetsModule = require('./benchmark_test_00126');
const publishRentalsModule = require('./benchmark_test_00127');
const prioritizeAddressesModule = require('./benchmark_test_00129');
const { restoreVenues } = require('./benchmark_test_00131');
const extendBadgesModule = require('./benchmark_test_00132');
const { duplicateProposals } = require('./benchmark_test_00134');
const { planPrograms } = require('./benchmark_test_00135');
const reviewDeliveriesModule = require('./benchmark_test_00137');
const restoreKitsModule = require('./benchmark_test_00139');
const cancelUnitsModule = require('./benchmark_test_00140');
const reviewContactsModule = require('./benchmark_test_00143');
const { reconcileInspections } = require('./benchmark_test_00145');
const rescheduleFleetsModule = require('./benchmark_test_00146');
const rescheduleWarehousesModule = require('./benchmark_test_00149');
const { approveQuotes } = require('./benchmark_test_00150');
const suspendTrainingsModule = require('./benchmark_test_00152');
const { duplicateCredits } = require('./benchmark_test_00158');
const listBatchesModule = require('./benchmark_test_00160');
const { settleFleets } = require('./benchmark_test_00161');
const { unlockAgreements } = require('./benchmark_test_00162');
const suspendRegistrationsModule = require('./benchmark_test_00167');
const confirmFleetsModule = require('./benchmark_test_00169');
const transferBranchesModule = require('./benchmark_test_00171');
const suspendWorkordersModule = require('./benchmark_test_00172');
const reserveExpensesModule = require('./benchmark_test_00173');
const settleBalancesModule = require('./benchmark_test_00176');
const { settleLots } = require('./benchmark_test_00179');
const { updateTasks } = require('./benchmark_test_00180');
const { tallyProposals } = require('./benchmark_test_00184');
const summarizeVisitsModule = require('./benchmark_test_00190');
const unlockPurchasesModule = require('./benchmark_test_00196');
const activateTicketsModule = require('./benchmark_test_00198');
const resumeChannelsModule = require('./benchmark_test_00200');
const planVendorsModule = require('./benchmark_test_00206');
const approvePortfoliosModule = require('./benchmark_test_00207');
const estimatePricesModule = require('./benchmark_test_00209');
const publishTicketsModule = require('./benchmark_test_00211');
const batchReviewsModule = require('./benchmark_test_00212');
const restoreProductsModule = require('./benchmark_test_00214');
const settleTasksModule = require('./benchmark_test_00215');
const pauseQuotesModule = require('./benchmark_test_00219');
const confirmEnrollmentsModule = require('./benchmark_test_00220');
const showMembershipsModule = require('./benchmark_test_00223');
const summarizeRentalsModule = require('./benchmark_test_00226');
const cancelContactsModule = require('./benchmark_test_00228');
const prioritizeVehiclesModule = require('./benchmark_test_00230');
const updateLotsModule = require('./benchmark_test_00232');
const finalizeSegmentsModule = require('./benchmark_test_00233');
const submitAppointmentsModule = require('./benchmark_test_00237');
const reservePickupsModule = require('./benchmark_test_00241');
const summarizeDonationsModule = require('./benchmark_test_00242');
const { reschedulePayouts } = require('./benchmark_test_00260');
const duplicatePayoutsModule = require('./benchmark_test_00264');
const { batchFulfillments } = require('./benchmark_test_00268');
const submitLeadsModule = require('./benchmark_test_00270');
const { summarizeBatches, storeSummarizeBatches } = require('./benchmark_test_00271');
const { cancelCategories } = require('./benchmark_test_00273');
const pauseProposalsModule = require('./benchmark_test_00274');
const unlockDepartmentsModule = require('./benchmark_test_00279');
const closeBudgetsModule = require('./benchmark_test_00286');
const reviewSubscriptionsModule = require('./benchmark_test_00290');
const settleEventsModule = require('./benchmark_test_00301');
const notifySegmentsModule = require('./benchmark_test_00303');
const reopenAllocationsModule = require('./benchmark_test_00309');
const { confirmBatches } = require('./benchmark_test_00310');
const estimateFulfillmentsModule = require('./benchmark_test_00312');
const detailRostersModule = require('./benchmark_test_00313');
const reschedulePlansModule = require('./benchmark_test_00314');
const pauseLoansModule = require('./benchmark_test_00315');
const { scheduleRewards } = require('./benchmark_test_00316');
const confirmProposalsModule = require('./benchmark_test_00317');
const { prioritizeReturns } = require('./benchmark_test_00322');
const reviewLoansModule = require('./benchmark_test_00324');
const { extendCategories } = require('./benchmark_test_00330');
const createCouponsModule = require('./benchmark_test_00333');
const tallySeasonsModule = require('./benchmark_test_00334');
const finalizeBudgetsModule = require('./benchmark_test_00337');
const priceSeasonsModule = require('./benchmark_test_00341');
const pauseLessonsModule = require('./benchmark_test_00343');
const transferInvoicesModule = require('./benchmark_test_00350');
const tallyLessonsModule = require('./benchmark_test_00352');
const { resumeClaims } = require('./benchmark_test_00355');
const approveFacilitiesModule = require('./benchmark_test_00363');
const createClaimsModule = require('./benchmark_test_00364');
const scheduleArticlesModule = require('./benchmark_test_00368');
const activateInstallmentsModule = require('./benchmark_test_00374');
const restoreRentalsModule = require('./benchmark_test_00377');
const showSubscriptionsModule = require('./benchmark_test_00381');
const submitInspectionsModule = require('./benchmark_test_00382');
const transferTimesheetsModule = require('./benchmark_test_00386');
const notifyTenantsModule = require('./benchmark_test_00389');
const confirmDepositsModule = require('./benchmark_test_00392');
const listPeriodsModule = require('./benchmark_test_00394');
const createListingsModule = require('./benchmark_test_00396');
const settleDriversModule = require('./benchmark_test_00397');
const extendParcelsModule = require('./benchmark_test_00398');
const { batchSeasons } = require('./benchmark_test_00401');
const pinLoansModule = require('./benchmark_test_00403');
const { notifyClinics } = require('./benchmark_test_00405');
const unlockCouponsModule = require('./benchmark_test_00407');
const { rescheduleTimesheets } = require('./benchmark_test_00410');
const publishAgreementsModule = require('./benchmark_test_00412');
const scheduleTenantsModule = require('./benchmark_test_00423');
const notifyFleetsModule = require('./benchmark_test_00424');
const transferTrainingsModule = require('./benchmark_test_00426');
const { activateContracts } = require('./benchmark_test_00430');
const confirmFacilitiesModule = require('./benchmark_test_00431');
const createBookingsModule = require('./benchmark_test_00433');
const resumeShiftsModule = require('./benchmark_test_00435');
const { restoreBenefits } = require('./benchmark_test_00439');
const { reviewTickets } = require('./benchmark_test_00442');
const transferProjectsModule = require('./benchmark_test_00444');
const detailDeliveriesModule = require('./benchmark_test_00445');
const { resumeSuppliers } = require('./benchmark_test_00447');
const restoreTimesheetsModule = require('./benchmark_test_00449');
const createAddressesModule = require('./benchmark_test_00451');
const publishLessonsModule = require('./benchmark_test_00452');
const rescheduleCustomersModule = require('./benchmark_test_00454');
const reassignMilestonesModule = require('./benchmark_test_00456');
const { resumeAppointments } = require('./benchmark_test_00462');
const estimateInvoicesModule = require('./benchmark_test_00464');
const settlePeriodsModule = require('./benchmark_test_00465');
const { suspendRentals } = require('./benchmark_test_00470');
const mergeCouponsModule = require('./benchmark_test_00471');
const reserveCampaignsModule = require('./benchmark_test_00472');
const updateBidsModule = require('./benchmark_test_00473');
const notifyKitsModule = require('./benchmark_test_00476');
const pinLocationsModule = require('./benchmark_test_00477');
const lockForecastsModule = require('./benchmark_test_00478');
const lockGuestsModule = require('./benchmark_test_00480');
const showAppointmentsModule = require('./benchmark_test_00481');
const submitCoursesModule = require('./benchmark_test_00482');
const pricePaymentsModule = require('./benchmark_test_00486');
const { prioritizeTrips } = require('./benchmark_test_00491');
const resumeProjectsModule = require('./benchmark_test_00503');
const { pinTasks } = require('./benchmark_test_00511');
const reassignReturnsModule = require('./benchmark_test_00514');
const priceMenusModule = require('./benchmark_test_00517');
const approveRostersModule = require('./benchmark_test_00519');
const assignPlansModule = require('./benchmark_test_00520');
const lockTicketsModule = require('./benchmark_test_00523');
const lockRostersModule = require('./benchmark_test_00524');
const transferTasksModule = require('./benchmark_test_00526');
const splitLeadsModule = require('./benchmark_test_00532');
const resumePledgesModule = require('./benchmark_test_00536');
const priceReservationsModule = require('./benchmark_test_00537');
const finalizeRentalsModule = require('./benchmark_test_00540');
const reconcileCustomersModule = require('./benchmark_test_00548');
const reviewDispatchesModule = require('./benchmark_test_00549');
const rateAppointmentsModule = require('./benchmark_test_00550');
const splitCoursesModule = require('./benchmark_test_00552');
const lockBranchesModule = require('./benchmark_test_00555');
const extendTicketsModule = require('./benchmark_test_00556');
const { suspendTickets } = require('./benchmark_test_00559');
const submitLotsModule = require('./benchmark_test_00560');
const { batchInstallments } = require('./benchmark_test_00561');
const confirmWarehousesModule = require('./benchmark_test_00562');
const { lockDiscounts } = require('./benchmark_test_00563');
const { reassignSegments } = require('./benchmark_test_00565');
const reopenLotsModule = require('./benchmark_test_00572');
const { pauseEnrollments } = require('./benchmark_test_00575');
const { rankTransfers } = require('./benchmark_test_00579');
const pinParcelsModule = require('./benchmark_test_00580');
const { prioritizeReviews } = require('./benchmark_test_00584');
const confirmPackagesModule = require('./benchmark_test_00585');
const assignProposalsModule = require('./benchmark_test_00586');
const { notifyExpenses } = require('./benchmark_test_00593');
const duplicateBookingsModule = require('./benchmark_test_00594');
const detailCustomersModule = require('./benchmark_test_00597');
const planCreditsModule = require('./benchmark_test_00598');
const { activateCollections } = require('./benchmark_test_00601');
const { detailBranches } = require('./benchmark_test_00603');
const confirmArticlesModule = require('./benchmark_test_00604');
const suspendClaimsModule = require('./benchmark_test_00609');
const closeFacilitiesModule = require('./benchmark_test_00620');
const { updateStores } = require('./benchmark_test_00622');
const rateBenefitsModule = require('./benchmark_test_00623');
const pinTenantsModule = require('./benchmark_test_00626');
const detailRefundsModule = require('./benchmark_test_00630');
const cancelBranchesModule = require('./benchmark_test_00631');
const approveDepositsModule = require('./benchmark_test_00633');
const { lockSuppliers, storeLockSuppliers } = require('./benchmark_test_00639');
const pinStoresModule = require('./benchmark_test_00643');
const { lockProjects } = require('./benchmark_test_00644');
const trackPositionsModule = require('./benchmark_test_00645');
const { tallyEnrollments } = require('./benchmark_test_00648');
const { pauseReturns } = require('./benchmark_test_00650');
const { notifyReturns } = require('./benchmark_test_00651');
const { reconcileVisits } = require('./benchmark_test_00652');
const { batchGrants, storeBatchGrants } = require('./benchmark_test_00656');
const reserveDonationsModule = require('./benchmark_test_00658');
const activateEnrollmentsModule = require('./benchmark_test_00659');
const { mergeLeads } = require('./benchmark_test_00660');
const { lockAccounts } = require('./benchmark_test_00661');
const reviewAgreementsModule = require('./benchmark_test_00666');
const reopenRegistrationsModule = require('./benchmark_test_00671');
const createSurveysModule = require('./benchmark_test_00674');
const schedulePartnersModule = require('./benchmark_test_00675');
const prioritizeLessonsModule = require('./benchmark_test_00681');
const { showPurchases } = require('./benchmark_test_00682');
const planParcelsModule = require('./benchmark_test_00683');
const { reopenCarts } = require('./benchmark_test_00686');
const { publishParcels } = require('./benchmark_test_00696');
const { submitAddresses } = require('./benchmark_test_00697');
const { rateReturns } = require('./benchmark_test_00700');
const rateChannelsModule = require('./benchmark_test_00710');
const publishLeasesModule = require('./benchmark_test_00711');
const { estimateTrainings } = require('./benchmark_test_00715');
const { priceTenants } = require('./benchmark_test_00719');
const { reopenBalances } = require('./benchmark_test_00721');
const approveWorkordersModule = require('./benchmark_test_00722');
const planReturnsModule = require('./benchmark_test_00734');
const { detailLots } = require('./benchmark_test_00736');
const confirmCreditsModule = require('./benchmark_test_00737');
const { suspendPurchases } = require('./benchmark_test_00740');
const approveReturnsModule = require('./benchmark_test_00741');
const rateDeliveriesModule = require('./benchmark_test_00742');
const showAssetsModule = require('./benchmark_test_00743');
const { suspendPlans } = require('./benchmark_test_00746');
const { detailPortfolios } = require('./benchmark_test_00749');
const { archiveCustomers } = require('./benchmark_test_00750');
const showPeriodsModule = require('./benchmark_test_00751');
const detailEnrollmentsModule = require('./benchmark_test_00753');
const rankShipmentsModule = require('./benchmark_test_00754');
const prioritizeAppointmentsModule = require('./benchmark_test_00758');
const detailProjectsModule = require('./benchmark_test_00759');
const archivePledgesModule = require('./benchmark_test_00761');
const { unlockParcels } = require('./benchmark_test_00764');
const detailCreditsModule = require('./benchmark_test_00766');
const { reviewBatches } = require('./benchmark_test_00768');
const cancelAppointmentsModule = require('./benchmark_test_00769');
const showClaimsModule = require('./benchmark_test_00770');
const publishFulfillmentsModule = require('./benchmark_test_00771');
const { mergeFulfillments } = require('./benchmark_test_00774');
const assignDiscountsModule = require('./benchmark_test_00776');
const duplicateTasksModule = require('./benchmark_test_00779');
const resumeTeamsModule = require('./benchmark_test_00780');
const reconcileVouchersModule = require('./benchmark_test_00781');
const rateClinicsModule = require('./benchmark_test_00782');
const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) { throw new Error('SESSION_SECRET is not set'); }
const app = new Koa();
app.keys = [sessionSecret];
app.use(session(app));
app.use(bodyParser({ enableTypes: ['json', 'form', 'text'], extendTypes: { text: ['application/xml', 'text/xml'] } }));
const router = new Router();
app.use(async (ctx, next) => {
  await next();
  ctx.set('X-Content-Type-Options', 'nosniff');
});
router.post('/vendors/finalize', require('./benchmark_test_00001').finalizeVendors);
router.use('/channels', require('./benchmark_test_00002').routes());
router.post('/itineraries/list', require('./benchmark_test_00004'));
router.use('/surveys', require('./benchmark_test_00005').routes());
router.use('/facilities', require('./benchmark_test_00006').routes());
router.use('/terms', require('./benchmark_test_00007').routes());
router.post('batchBatches', '/batches/batch', batchBatches);
router.use('/deliveries', require('./benchmark_test_00010').routes());
router.post('mergeReservations', '/reservations/merge', mergeReservationsModule.mergeReservations);
router.post('activateListings', '/listings/activate', activateListings);
router.post('/events/estimate', require('./benchmark_test_00013').estimateEvents);
router.use('/claims', require('./benchmark_test_00014').routes());
router.post('/enrollments/assign/:id', require('./benchmark_test_00015'));
router.post('/shipments/extend', require('./benchmark_test_00016'));
router.post('/assets/tally/:id', require('./benchmark_test_00017'));
router.use(require('./benchmark_test_00019').routes());
router.use(require('./benchmark_test_00020').routes());
router.post('approveTransfers', '/transfers/approve', approveTransfers);
router.use('/dispatches', require('./benchmark_test_00022').routes());
router.post('/carriers/resume', require('./benchmark_test_00023').resumeCarriers);
router.post('splitBalances', '/balances/split', splitBalancesModule.splitBalances);
router.post('/grants/duplicate', require('./benchmark_test_00025').duplicateGrants);
router.post('/purchases/update', require('./benchmark_test_00026').updatePurchases);
router.use('/transfers', require('./benchmark_test_00027').routes());
router.use(require('./benchmark_test_00028').routes());
router.post('/menus/reserve/:id', require('./benchmark_test_00029'));
router.use(require('./benchmark_test_00030').routes());
router.use('/assets', require('./benchmark_test_00031').routes());
router.post('/invoices/detail', require('./benchmark_test_00033').detailInvoices);
router.post('/projects/suspend', require('./benchmark_test_00034').suspendProjects);
router.use('/credits', require('./benchmark_test_00035').routes());
router.post('publishTimesheets', '/timesheets/publish', publishTimesheetsModule.publishTimesheets);
router.use(require('./benchmark_test_00038').routes());
router.post('/guests/price', require('./benchmark_test_00040'));
router.use(require('./benchmark_test_00041').routes());
router.use('/registrations', require('./benchmark_test_00042').routes());
router.post('/terms/price', require('./benchmark_test_00044').priceTerms);
router.post('/channels/estimate', require('./benchmark_test_00045'));
router.post('/channels/duplicate', require('./benchmark_test_00047').duplicateChannels);
router.post('/channels/duplicate/draft', require('./benchmark_test_00047').storeDuplicateChannels);
router.post('/bids/track', require('./benchmark_test_00048').trackBids);
router.post('/bids/track/draft', require('./benchmark_test_00048').storeTrackBids);
router.post('splitCarriers', '/carriers/split', splitCarriers);
router.post('settleItineraries', '/itineraries/settle/:id', settleItineraries);
router.post('/shipments/restore', require('./benchmark_test_00053').restoreShipments);
router.post('suspendVehicles', '/vehicles/suspend', suspendVehiclesModule.suspendVehicles);
router.post('/collections/archive', require('./benchmark_test_00055'));
router.post('/partners/list', require('./benchmark_test_00056').listPartners);
router.post('splitArticles', '/articles/split', splitArticlesModule.splitArticles);
router.post('storeSplitArticles', '/articles/split/draft', splitArticlesModule.storeSplitArticles);
router.use('/deliveries', require('./benchmark_test_00062').routes());
router.use('/purchases', require('./benchmark_test_00063').routes());
router.post('/reservations/resume', require('./benchmark_test_00064'));
router.post('/products/pin', require('./benchmark_test_00065').pinProducts);
router.use(require('./benchmark_test_00066').routes());
router.post('/stores/settle', require('./benchmark_test_00067').settleStores);
router.use('/suppliers', require('./benchmark_test_00068').routes());
router.post('/carts/close', require('./benchmark_test_00069'));
router.use('/kits', require('./benchmark_test_00070').routes());
router.use(require('./benchmark_test_00071').routes());
router.post('/prices/batch', require('./benchmark_test_00072').batchPrices);
router.use(require('./benchmark_test_00073').routes());
router.post('/prices/resume', require('./benchmark_test_00074').resumePrices);
router.post('/trips/reserve/:id', require('./benchmark_test_00075'));
router.post('summarizePrescriptions', '/prescriptions/summarize', summarizePrescriptionsModule.summarizePrescriptions);
router.post('unlockRosters', '/rosters/unlock', unlockRosters);
router.post('pauseDispatches', '/dispatches/pause', pauseDispatches);
router.post('/pledges/transfer', require('./benchmark_test_00079'));
router.use('/rentals', require('./benchmark_test_00080').routes());
router.use(require('./benchmark_test_00082').routes());
router.use('/campaigns', require('./benchmark_test_00083').routes());
router.post('updateDrivers', '/drivers/update', updateDrivers);
router.post('/reservations/suspend', require('./benchmark_test_00085').suspendReservations);
router.post('/vendors/cancel', require('./benchmark_test_00087'));
router.use('/memberships', require('./benchmark_test_00088').routes());
router.post('/partners/rank', require('./benchmark_test_00090'));
router.post('/partners/rank/draft', require('./benchmark_test_00090').storeRankPartners);
router.post('/appointments/restore', require('./benchmark_test_00091'));
router.post('createTeams', '/teams/create', createTeamsModule.createTeams);
router.post('/subscriptions/reserve', require('./benchmark_test_00093'));
router.post('cancelCarts', '/carts/cancel', cancelCarts);
router.post('reserveSurveys', '/surveys/reserve', reserveSurveys);
router.use(require('./benchmark_test_00096').routes());
router.post('approveLeases', '/leases/approve', approveLeases);
router.use('/workorders', require('./benchmark_test_00098').routes());
router.post('/forecasts/extend', require('./benchmark_test_00099').extendForecasts);
router.post('scheduleDrivers', '/drivers/schedule', scheduleDrivers);
router.use('/warehouses', require('./benchmark_test_00101').routes());
router.post('finalizeTrips', '/trips/finalize/:id', finalizeTripsModule.finalizeTrips);
router.post('/badges/submit', require('./benchmark_test_00103').submitBadges);
router.post('showBranches', '/branches/show/:id', showBranchesModule.showBranches);
router.use('/carriers', require('./benchmark_test_00107').routes());
router.post('/vouchers/reserve', require('./benchmark_test_00110').reserveVouchers);
router.post('/collections/price', require('./benchmark_test_00112'));
router.post('/locations/create', require('./benchmark_test_00113'));
router.use(require('./benchmark_test_00114').routes());
router.post('/promotions/pin', require('./benchmark_test_00115').pinPromotions);
router.use(require('./benchmark_test_00116').routes());
router.post('/workorders/close', require('./benchmark_test_00117').closeWorkorders);
router.post('scheduleCarts', '/carts/schedule', scheduleCarts);
router.use(require('./benchmark_test_00119').routes());
router.post('resumePatients', '/patients/resume', resumePatientsModule.resumePatients);
router.post('/wishlists/finalize', require('./benchmark_test_00121').finalizeWishlists);
router.post('/orders/transfer', require('./benchmark_test_00122'));
router.post('/reservations/reopen', require('./benchmark_test_00123').reopenReservations);
router.use(require('./benchmark_test_00124').routes());
router.post('/transfers/suspend', require('./benchmark_test_00125').suspendTransfers);
router.use('/trainings', require('./benchmark_test_00128').routes());
router.post('prioritizeAddresses', '/addresses/prioritize', prioritizeAddressesModule.prioritizeAddresses);
router.post('/events/show', require('./benchmark_test_00130').showEvents);
router.post('restoreVenues', '/venues/restore', restoreVenues);
router.use('/vendors', require('./benchmark_test_00133').routes());
router.post('duplicateProposals', '/proposals/duplicate', duplicateProposals);
router.post('planPrograms', '/programs/plan', planPrograms);
router.post('/subscriptions/close', require('./benchmark_test_00136').closeSubscriptions);
router.post('restoreKits', '/kits/restore', restoreKitsModule.restoreKits);
router.post('/rosters/merge', require('./benchmark_test_00141').mergeRosters);
router.use('/categories', require('./benchmark_test_00142').routes());
router.post('/tickets/create/:id', require('./benchmark_test_00144'));
router.post('reconcileInspections', '/inspections/reconcile', reconcileInspections);
router.post('/forecasts/pin', require('./benchmark_test_00147'));
router.use('/batches', require('./benchmark_test_00148').routes());
router.post('rescheduleWarehouses', '/warehouses/reschedule', rescheduleWarehousesModule.rescheduleWarehouses);
router.post('approveQuotes', '/quotes/approve', approveQuotes);
router.use('/prescriptions', require('./benchmark_test_00151').routes());
router.post('suspendTrainings', '/trainings/suspend/:id', suspendTrainingsModule.suspendTrainings);
router.post('/rosters/reassign', require('./benchmark_test_00153'));
router.use(require('./benchmark_test_00154').routes());
router.use('/estimates', require('./benchmark_test_00155').routes());
router.post('/grants/restore', require('./benchmark_test_00156').restoreGrants);
router.use('/inspections', require('./benchmark_test_00157').routes());
router.post('duplicateCredits', '/credits/duplicate', duplicateCredits);
router.post('/pledges/show', require('./benchmark_test_00159'));
router.post('listBatches', '/batches/list', listBatchesModule.listBatches);
router.post('settleFleets', '/fleets/settle/:id', settleFleets);
router.post('unlockAgreements', '/agreements/unlock', unlockAgreements);
router.use('/grants', require('./benchmark_test_00163').routes());
router.post('/lessons/close', require('./benchmark_test_00164'));
router.use(require('./benchmark_test_00165').routes());
router.post('/seasons/close', require('./benchmark_test_00166').closeSeasons);
router.use('/partners', require('./benchmark_test_00170').routes());
router.post('transferBranches', '/branches/transfer', transferBranchesModule.transferBranches);
router.use('/agreements', require('./benchmark_test_00174').routes());
router.post('/donations/update', require('./benchmark_test_00175'));
router.post('settleBalances', '/balances/settle', settleBalancesModule.settleBalances);
router.post('/loans/submit', require('./benchmark_test_00177'));
router.use(require('./benchmark_test_00178').routes());
router.post('settleLots', '/lots/settle', settleLots);
router.post('updateTasks', '/tasks/update', updateTasks);
router.use(require('./benchmark_test_00181').routes());
router.post('/portfolios/lock', require('./benchmark_test_00182').lockPortfolios);
router.post('/plans/review', require('./benchmark_test_00183').reviewPlans);
router.post('tallyProposals', '/proposals/tally', tallyProposals);
router.use(require('./benchmark_test_00188').routes());
router.post('/timesheets/hold', require('./benchmark_test_00189'));
router.post('summarizeVisits', '/visits/summarize', summarizeVisitsModule.summarizeVisits);
router.post('/dispatches/batch', require('./benchmark_test_00191'));
router.use('/leases', require('./benchmark_test_00192').routes());
router.use('/addresses', require('./benchmark_test_00193').routes());
router.post('/returns/unlock/:id', require('./benchmark_test_00195'));
router.post('/coupons/activate/:id', require('./benchmark_test_00197'));
router.post('/returns/restore', require('./benchmark_test_00199'));
router.post('resumeChannels', '/channels/resume', resumeChannelsModule.resumeChannels);
router.use('/balances', require('./benchmark_test_00201').routes());
router.post('/parcels/rank', require('./benchmark_test_00202'));
router.post('/warehouses/unlock', require('./benchmark_test_00203').unlockWarehouses);
router.use('/categories', require('./benchmark_test_00204').routes());
router.use('/discounts', require('./benchmark_test_00205').routes());
router.post('approvePortfolios', '/portfolios/approve', approvePortfoliosModule.approvePortfolios);
router.use(require('./benchmark_test_00208').routes());
router.post('estimatePrices', '/prices/estimate', estimatePricesModule.estimatePrices);
router.post('/bids/pin', require('./benchmark_test_00210').pinBids);
router.post('/bids/pin/draft', require('./benchmark_test_00210').storePinBids);
router.post('publishTickets', '/tickets/publish', publishTicketsModule.publishTickets);
router.post('batchReviews', '/reviews/batch', batchReviewsModule.batchReviews);
router.post('/rosters/prioritize', require('./benchmark_test_00213').prioritizeRosters);
router.post('restoreProducts', '/products/restore', restoreProductsModule.restoreProducts);
router.use(require('./benchmark_test_00216').routes());
router.post('/deliveries/batch', require('./benchmark_test_00218').batchDeliveries);
router.post('pauseQuotes', '/quotes/pause', pauseQuotesModule.pauseQuotes);
router.post('confirmEnrollments', '/enrollments/confirm', confirmEnrollmentsModule.confirmEnrollments);
router.post('storeConfirmEnrollments', '/enrollments/confirm/draft', confirmEnrollmentsModule.storeConfirmEnrollments);
router.use('/prices', require('./benchmark_test_00221').routes());
router.use(require('./benchmark_test_00222').routes());
router.use('/purchases', require('./benchmark_test_00224').routes());
router.post('/locations/submit', require('./benchmark_test_00225').submitLocations);
router.post('summarizeRentals', '/rentals/summarize', summarizeRentalsModule.summarizeRentals);
router.use('/promotions', require('./benchmark_test_00227').routes());
router.use(require('./benchmark_test_00229').routes());
router.post('prioritizeVehicles', '/vehicles/prioritize/:id', prioritizeVehiclesModule.prioritizeVehicles);
router.use('/programs', require('./benchmark_test_00231').routes());
router.post('finalizeSegments', '/segments/finalize', finalizeSegmentsModule.finalizeSegments);
router.use('/suppliers', require('./benchmark_test_00234').routes());
router.post('/events/submit', require('./benchmark_test_00235').submitEvents);
router.use(require('./benchmark_test_00236').routes());
router.post('/clinics/reconcile/:id', require('./benchmark_test_00238'));
router.use(require('./benchmark_test_00239').routes());
router.use('/menus', require('./benchmark_test_00240').routes());
router.post('reservePickups', '/pickups/reserve', reservePickupsModule.reservePickups);
router.post('summarizeDonations', '/donations/summarize', summarizeDonationsModule.summarizeDonations);
router.use(require('./benchmark_test_00243').routes());
router.use(require('./benchmark_test_00244').routes());
router.use('/rewards', require('./benchmark_test_00245').routes());
router.use(require('./benchmark_test_00246').routes());
router.post('/lots/activate', require('./benchmark_test_00247'));
router.use('/tasks', require('./benchmark_test_00248').routes());
router.post('/projects/list', require('./benchmark_test_00252'));
router.post('/branches/prioritize', require('./benchmark_test_00253'));
router.use(require('./benchmark_test_00254').routes());
router.post('/stores/detail', require('./benchmark_test_00255'));
router.post('/packages/reopen', require('./benchmark_test_00256').reopenPackages);
router.use('/itineraries', require('./benchmark_test_00259').routes());
router.post('reschedulePayouts', '/payouts/reschedule', reschedulePayouts);
router.post('/coupons/hold', require('./benchmark_test_00261').holdCoupons);
router.post('/coupons/hold/draft', require('./benchmark_test_00261').storeHoldCoupons);
router.post('/programs/tally', require('./benchmark_test_00265').tallyPrograms);
router.use(require('./benchmark_test_00266').routes());
router.post('/bids/price', require('./benchmark_test_00267'));
router.post('batchFulfillments', '/fulfillments/batch', batchFulfillments);
router.post('/visits/rank', require('./benchmark_test_00269'));
router.post('submitLeads', '/leads/submit', submitLeadsModule.submitLeads);
router.post('summarizeBatches', '/batches/summarize', summarizeBatches);
router.post('storeSummarizeBatches', '/batches/summarize/draft', storeSummarizeBatches);
router.post('/benefits/confirm', require('./benchmark_test_00272').confirmBenefits);
router.post('cancelCategories', '/categories/cancel', cancelCategories);
router.post('pauseProposals', '/proposals/pause', pauseProposalsModule.pauseProposals);
router.use(require('./benchmark_test_00275').routes());
router.post('/tenants/assign', require('./benchmark_test_00276'));
router.post('/reservations/summarize', require('./benchmark_test_00277').summarizeReservations);
router.use(require('./benchmark_test_00278').routes());
router.post('unlockDepartments', '/departments/unlock', unlockDepartmentsModule.unlockDepartments);
router.use('/budgets', require('./benchmark_test_00280').routes());
router.post('/itineraries/create', require('./benchmark_test_00281').createItineraries);
router.use('/plans', require('./benchmark_test_00282').routes());
router.use(require('./benchmark_test_00283').routes());
router.use('/locations', require('./benchmark_test_00285').routes());
router.post('closeBudgets', '/budgets/close', closeBudgetsModule.closeBudgets);
router.use('/products', require('./benchmark_test_00287').routes());
router.use(require('./benchmark_test_00289').routes());
router.post('reviewSubscriptions', '/subscriptions/review', reviewSubscriptionsModule.reviewSubscriptions);
router.use(require('./benchmark_test_00291').routes());
router.use(require('./benchmark_test_00292').routes());
router.post('/guests/list', require('./benchmark_test_00293').listGuests);
router.post('/grants/extend', require('./benchmark_test_00294').extendGrants);
router.use('/patients', require('./benchmark_test_00295').routes());
router.post('/shifts/show', require('./benchmark_test_00296'));
router.use('/itineraries', require('./benchmark_test_00298').routes());
router.use('/teams', require('./benchmark_test_00300').routes());
router.post('notifySegments', '/segments/notify', notifySegmentsModule.notifySegments);
router.use('/products', require('./benchmark_test_00305').routes());
router.use(require('./benchmark_test_00306').routes());
router.post('/kits/plan', require('./benchmark_test_00307').planKits);
router.post('reopenAllocations', '/allocations/reopen', reopenAllocationsModule.reopenAllocations);
router.post('storeReopenAllocations', '/allocations/reopen/draft', reopenAllocationsModule.storeReopenAllocations);
router.post('confirmBatches', '/batches/confirm', confirmBatches);
router.use('/credits', require('./benchmark_test_00311').routes());
router.post('estimateFulfillments', '/fulfillments/estimate', estimateFulfillmentsModule.estimateFulfillments);
router.post('detailRosters', '/rosters/detail', detailRostersModule.detailRosters);
router.post('reschedulePlans', '/plans/reschedule', reschedulePlansModule.reschedulePlans);
router.post('pauseLoans', '/loans/pause', pauseLoansModule.pauseLoans);
router.post('scheduleRewards', '/rewards/schedule', scheduleRewards);
router.use('/periods', require('./benchmark_test_00319').routes());
router.use(require('./benchmark_test_00320').routes());
router.post('/coupons/cancel', require('./benchmark_test_00321').cancelCoupons);
router.post('prioritizeReturns', '/returns/prioritize/:id', prioritizeReturns);
router.post('/deposits/rank', require('./benchmark_test_00323'));
router.use(require('./benchmark_test_00325').routes());
router.use(require('./benchmark_test_00326').routes());
router.post('/categories/schedule', require('./benchmark_test_00327').scheduleCategories);
router.use(require('./benchmark_test_00328').routes());
router.use('/locations', require('./benchmark_test_00329').routes());
router.post('extendCategories', '/categories/extend', extendCategories);
router.use('/accounts', require('./benchmark_test_00331').routes());
router.use(require('./benchmark_test_00332').routes());
router.post('tallySeasons', '/seasons/tally', tallySeasonsModule.tallySeasons);
router.post('/tours/assign', require('./benchmark_test_00335').assignTours);
router.use('/fleets', require('./benchmark_test_00336').routes());
router.post('/surveys/rank', require('./benchmark_test_00338'));
router.use('/pickups', require('./benchmark_test_00340').routes());
router.post('/lots/publish', require('./benchmark_test_00342'));
router.post('pauseLessons', '/lessons/pause', pauseLessonsModule.pauseLessons);
router.post('/promotions/submit', require('./benchmark_test_00344'));
router.post('/shifts/schedule', require('./benchmark_test_00345').scheduleShifts);
router.post('/transfers/restore', require('./benchmark_test_00346').restoreTransfers);
router.post('/appointments/tally', require('./benchmark_test_00347'));
router.use(require('./benchmark_test_00348').routes());
router.post('transferInvoices', '/invoices/transfer', transferInvoicesModule.transferInvoices);
router.post('/appointments/archive', require('./benchmark_test_00353').archiveAppointments);
router.post('/appointments/archive/draft', require('./benchmark_test_00353').storeArchiveAppointments);
router.post('resumeClaims', '/claims/resume', resumeClaims);
router.post('/budgets/extend/:id', require('./benchmark_test_00357').extendBudgets);
router.use('/periods', require('./benchmark_test_00358').routes());
router.use('/rewards', require('./benchmark_test_00359').routes());
router.post('/deposits/suspend', require('./benchmark_test_00360'));
router.post('/forecasts/price', require('./benchmark_test_00361'));
router.use('/assets', require('./benchmark_test_00362').routes());
router.post('/transfers/plan', require('./benchmark_test_00365').planTransfers);
router.use('/bookings', require('./benchmark_test_00366').routes());
router.use('/drivers', require('./benchmark_test_00367').routes());
router.post('/visits/track', require('./benchmark_test_00371').trackVisits);
router.post('/visits/tally', require('./benchmark_test_00373'));
router.use(require('./benchmark_test_00376').routes());
router.post('restoreRentals', '/rentals/restore', restoreRentalsModule.restoreRentals);
router.post('/leads/publish', require('./benchmark_test_00379'));
router.post('/rosters/reschedule', require('./benchmark_test_00384').rescheduleRosters);
router.use(require('./benchmark_test_00385').routes());
router.use(require('./benchmark_test_00387').routes());
router.post('/carts/notify', require('./benchmark_test_00388'));
router.use(require('./benchmark_test_00390').routes());
router.post('/reviews/finalize', require('./benchmark_test_00391'));
router.post('confirmDeposits', '/deposits/confirm', confirmDepositsModule.confirmDeposits);
router.post('/surveys/submit', require('./benchmark_test_00393').submitSurveys);
router.post('listPeriods', '/periods/list', listPeriodsModule.listPeriods);
router.use('/shipments', require('./benchmark_test_00395').routes());
router.post('createListings', '/listings/create', createListingsModule.createListings);
router.use(require('./benchmark_test_00399').routes());
router.post('batchSeasons', '/seasons/batch', batchSeasons);
router.use('/programs', require('./benchmark_test_00402').routes());
router.use('/expenses', require('./benchmark_test_00404').routes());
router.post('notifyClinics', '/clinics/notify', notifyClinics);
router.use('/lessons', require('./benchmark_test_00406').routes());
router.post('/receipts/create', require('./benchmark_test_00408').createReceipts);
router.post('/purchases/cancel/:id', require('./benchmark_test_00409').cancelPurchases);
router.post('rescheduleTimesheets', '/timesheets/reschedule', rescheduleTimesheets);
router.use('/bids', require('./benchmark_test_00411').routes());
router.post('publishAgreements', '/agreements/publish', publishAgreementsModule.publishAgreements);
router.use('/ratings', require('./benchmark_test_00414').routes());
router.post('/expenses/settle', require('./benchmark_test_00415'));
router.post('/expenses/settle/draft', require('./benchmark_test_00415').storeSettleExpenses);
router.post('/events/duplicate', require('./benchmark_test_00416').duplicateEvents);
router.post('/courses/reassign', require('./benchmark_test_00417'));
router.use('/warranties', require('./benchmark_test_00418').routes());
router.use(require('./benchmark_test_00419').routes());
router.use('/loans', require('./benchmark_test_00420').routes());
router.post('/venues/prioritize', require('./benchmark_test_00421'));
router.use(require('./benchmark_test_00422').routes());
router.post('notifyFleets', '/fleets/notify/:id', notifyFleetsModule.notifyFleets);
router.post('/credits/suspend', require('./benchmark_test_00425').suspendCredits);
router.use('/fulfillments', require('./benchmark_test_00428').routes());
router.use('/workorders', require('./benchmark_test_00429').routes());
router.post('activateContracts', '/contracts/activate', activateContracts);
router.post('confirmFacilities', '/facilities/confirm', confirmFacilitiesModule.confirmFacilities);
router.post('storeConfirmFacilities', '/facilities/confirm/draft', confirmFacilitiesModule.storeConfirmFacilities);
router.post('createBookings', '/bookings/create', createBookingsModule.createBookings);
router.post('/departments/prioritize', require('./benchmark_test_00434').prioritizeDepartments);
router.use(require('./benchmark_test_00436').routes());
router.use('/appointments', require('./benchmark_test_00437').routes());
router.use('/donations', require('./benchmark_test_00438').routes());
router.post('restoreBenefits', '/benefits/restore', restoreBenefits);
router.use(require('./benchmark_test_00440').routes());
router.post('/leases/cancel', require('./benchmark_test_00441'));
router.post('reviewTickets', '/tickets/review', reviewTickets);
router.post('transferProjects', '/projects/transfer', transferProjectsModule.transferProjects);
router.post('/periods/resume/:id', require('./benchmark_test_00446'));
router.post('resumeSuppliers', '/suppliers/resume', resumeSuppliers);
router.use('/fleets', require('./benchmark_test_00448').routes());
router.post('/coupons/pin', require('./benchmark_test_00450').pinCoupons);
router.post('/refunds/update', require('./benchmark_test_00453').updateRefunds);
router.use(require('./benchmark_test_00455').routes());
router.post('/proposals/batch', require('./benchmark_test_00457'));
router.post('/venues/suspend', require('./benchmark_test_00459'));
router.use(require('./benchmark_test_00460').routes());
router.use(require('./benchmark_test_00461').routes());
router.post('resumeAppointments', '/appointments/resume', resumeAppointments);
router.use('/programs', require('./benchmark_test_00463').routes());
router.post('estimateInvoices', '/invoices/estimate', estimateInvoicesModule.estimateInvoices);
router.post('/accounts/unlock', require('./benchmark_test_00466'));
router.use('/terms', require('./benchmark_test_00467').routes());
router.post('/receipts/reschedule', require('./benchmark_test_00468'));
router.post('suspendRentals', '/rentals/suspend', suspendRentals);
router.post('updateBids', '/bids/update', updateBidsModule.updateBids);
router.use('/vendors', require('./benchmark_test_00475').routes());
router.post('notifyKits', '/kits/notify', notifyKitsModule.notifyKits);
router.post('pinLocations', '/locations/pin', pinLocationsModule.pinLocations);
router.post('storePinLocations', '/locations/pin/draft', pinLocationsModule.storePinLocations);
router.post('lockForecasts', '/forecasts/lock', lockForecastsModule.lockForecasts);
router.post('/payouts/restore', require('./benchmark_test_00479').restorePayouts);
router.post('lockGuests', '/guests/lock', lockGuestsModule.lockGuests);
router.use('/rosters', require('./benchmark_test_00484').routes());
router.post('/rosters/show', require('./benchmark_test_00485').showRosters);
router.post('pricePayments', '/payments/price', pricePaymentsModule.pricePayments);
router.use(require('./benchmark_test_00487').routes());
router.post('/reservations/detail', require('./benchmark_test_00488').detailReservations);
router.post('/tours/list', require('./benchmark_test_00489').listTours);
router.post('/suppliers/price', require('./benchmark_test_00490').priceSuppliers);
router.post('prioritizeTrips', '/trips/prioritize', prioritizeTrips);
router.post('/refunds/list', require('./benchmark_test_00493').listRefunds);
router.post('/clinics/estimate', require('./benchmark_test_00494').estimateClinics);
router.use(require('./benchmark_test_00495').routes());
router.post('/promotions/reconcile', require('./benchmark_test_00496').reconcilePromotions);
router.use('/budgets', require('./benchmark_test_00497').routes());
router.post('/rentals/pause', require('./benchmark_test_00499'));
router.post('/teams/schedule', require('./benchmark_test_00500'));
router.post('resumeProjects', '/projects/resume', resumeProjectsModule.resumeProjects);
router.use('/registrations', require('./benchmark_test_00505').routes());
router.use('/locations', require('./benchmark_test_00506').routes());
router.use('/reviews', require('./benchmark_test_00507').routes());
router.use(require('./benchmark_test_00508').routes());
router.post('/enrollments/schedule', require('./benchmark_test_00509'));
router.post('/invoices/show', require('./benchmark_test_00510').showInvoices);
router.post('pinTasks', '/tasks/pin', pinTasks);
router.post('/timesheets/confirm', require('./benchmark_test_00512').confirmTimesheets);
router.post('/suppliers/extend', require('./benchmark_test_00513').extendSuppliers);
router.post('reassignReturns', '/returns/reassign', reassignReturnsModule.reassignReturns);
router.post('/warehouses/finalize', require('./benchmark_test_00516'));
router.post('/tasks/notify', require('./benchmark_test_00518'));
router.post('approveRosters', '/rosters/approve', approveRostersModule.approveRosters);
router.post('/segments/merge', require('./benchmark_test_00522').mergeSegments);
router.post('lockRosters', '/rosters/lock', lockRostersModule.lockRosters);
router.use(require('./benchmark_test_00525').routes());
router.use('/locations', require('./benchmark_test_00527').routes());
router.use('/jobs', require('./benchmark_test_00528').routes());
router.post('/forecasts/show', require('./benchmark_test_00529'));
router.post('/events/unlock', require('./benchmark_test_00531').unlockEvents);
router.post('splitLeads', '/leads/split', splitLeadsModule.splitLeads);
router.post('/transfers/close', require('./benchmark_test_00533').closeTransfers);
router.use(require('./benchmark_test_00534').routes());
router.use('/enrollments', require('./benchmark_test_00535').routes());
router.post('/departments/extend', require('./benchmark_test_00538').extendDepartments);
router.use('/articles', require('./benchmark_test_00539').routes());
router.use('/channels', require('./benchmark_test_00541').routes());
router.use(require('./benchmark_test_00542').routes());
router.use('/dispatches', require('./benchmark_test_00543').routes());
router.use('/leases', require('./benchmark_test_00546').routes());
router.use(require('./benchmark_test_00547').routes());
router.post('reviewDispatches', '/dispatches/review', reviewDispatchesModule.reviewDispatches);
router.post('rateAppointments', '/appointments/rate', rateAppointmentsModule.rateAppointments);
router.use('/pickups', require('./benchmark_test_00551').routes());
router.post('splitCourses', '/courses/split', splitCoursesModule.splitCourses);
router.use('/guests', require('./benchmark_test_00554').routes());
router.post('lockBranches', '/branches/lock', lockBranchesModule.lockBranches);
router.post('extendTickets', '/tickets/extend', extendTicketsModule.extendTickets);
router.use('/orders', require('./benchmark_test_00557').routes());
router.post('/articles/estimate', require('./benchmark_test_00558'));
router.post('suspendTickets', '/tickets/suspend', suspendTickets);
router.post('batchInstallments', '/installments/batch', batchInstallments);
router.post('lockDiscounts', '/discounts/lock', lockDiscounts);
router.use(require('./benchmark_test_00564').routes());
router.post('reassignSegments', '/segments/reassign', reassignSegments);
router.post('/purchases/transfer', require('./benchmark_test_00566'));
router.post('/positions/suspend', require('./benchmark_test_00567'));
router.use(require('./benchmark_test_00568').routes());
router.use('/agreements', require('./benchmark_test_00569').routes());
router.use('/shifts', require('./benchmark_test_00570').routes());
router.use('/allocations', require('./benchmark_test_00571').routes());
router.post('/tenants/reserve', require('./benchmark_test_00573'));
router.post('/listings/merge', require('./benchmark_test_00574').mergeListings);
router.post('/listings/merge/draft', require('./benchmark_test_00574').storeMergeListings);
router.post('pauseEnrollments', '/enrollments/pause', pauseEnrollments);
router.post('/appointments/activate', require('./benchmark_test_00576').activateAppointments);
router.post('/receipts/unlock', require('./benchmark_test_00577').unlockReceipts);
router.post('/discounts/split', require('./benchmark_test_00578'));
router.post('rankTransfers', '/transfers/rank', rankTransfers);
router.use('/payments', require('./benchmark_test_00581').routes());
router.use('/claims', require('./benchmark_test_00582').routes());
router.use('/jobs', require('./benchmark_test_00583').routes());
router.post('prioritizeReviews', '/reviews/prioritize', prioritizeReviews);
router.post('assignProposals', '/proposals/assign', assignProposalsModule.assignProposals);
router.use(require('./benchmark_test_00587').routes());
router.post('/enrollments/create', require('./benchmark_test_00588'));
router.use(require('./benchmark_test_00589').routes());
router.post('/contacts/lock', require('./benchmark_test_00591').lockContacts);
router.post('/rosters/track', require('./benchmark_test_00592').trackRosters);
router.post('notifyExpenses', '/expenses/notify', notifyExpenses);
router.post('/plans/reserve/:id', require('./benchmark_test_00596').reservePlans);
router.post('/units/unlock', require('./benchmark_test_00599').unlockUnits);
router.post('/rosters/suspend', require('./benchmark_test_00600'));
router.post('activateCollections', '/collections/activate', activateCollections);
router.post('/transfers/unlock', require('./benchmark_test_00602').unlockTransfers);
router.post('detailBranches', '/branches/detail', detailBranches);
router.use('/campaigns', require('./benchmark_test_00605').routes());
router.post('/benefits/extend', require('./benchmark_test_00606').extendBenefits);
router.use(require('./benchmark_test_00607').routes());
router.post('/accounts/pin', require('./benchmark_test_00608').pinAccounts);
router.use(require('./benchmark_test_00610').routes());
router.post('/leads/reschedule', require('./benchmark_test_00611').rescheduleLeads);
router.post('/contracts/split', require('./benchmark_test_00612').splitContracts);
router.use('/customers', require('./benchmark_test_00615').routes());
router.use(require('./benchmark_test_00616').routes());
router.use(require('./benchmark_test_00618').routes());
router.post('closeFacilities', '/facilities/close', closeFacilitiesModule.closeFacilities);
router.post('/addresses/track', require('./benchmark_test_00621').trackAddresses);
router.post('updateStores', '/stores/update', updateStores);
router.use(require('./benchmark_test_00624').routes());
router.use(require('./benchmark_test_00625').routes());
router.post('pinTenants', '/tenants/pin', pinTenantsModule.pinTenants);
router.post('/batches/reopen', require('./benchmark_test_00627').reopenBatches);
router.use('/quotes', require('./benchmark_test_00628').routes());
router.use('/warranties', require('./benchmark_test_00629').routes());
router.post('detailRefunds', '/refunds/detail', detailRefundsModule.detailRefunds);
router.post('/jobs/review', require('./benchmark_test_00632').reviewJobs);
router.post('/deposits/price', require('./benchmark_test_00635'));
router.post('/carriers/prioritize', require('./benchmark_test_00636'));
router.use('/prices', require('./benchmark_test_00637').routes());
router.post('/reservations/plan', require('./benchmark_test_00638'));
router.post('lockSuppliers', '/suppliers/lock', lockSuppliers);
router.post('storeLockSuppliers', '/suppliers/lock/draft', storeLockSuppliers);
router.post('/payouts/approve', require('./benchmark_test_00640'));
router.post('/payouts/batch', require('./benchmark_test_00641').batchPayouts);
router.use('/facilities', require('./benchmark_test_00642').routes());
router.post('lockProjects', '/projects/lock', lockProjects);
router.post('trackPositions', '/positions/track', trackPositionsModule.trackPositions);
router.post('/trainings/approve', require('./benchmark_test_00646'));
router.use(require('./benchmark_test_00647').routes());
router.post('tallyEnrollments', '/enrollments/tally/:id', tallyEnrollments);
router.post('pauseReturns', '/returns/pause', pauseReturns);
router.post('notifyReturns', '/returns/notify', notifyReturns);
router.post('reconcileVisits', '/visits/reconcile', reconcileVisits);
router.use(require('./benchmark_test_00653').routes());
router.use(require('./benchmark_test_00654').routes());
router.post('/parcels/close/:id', require('./benchmark_test_00655').closeParcels);
router.post('batchGrants', '/grants/batch', batchGrants);
router.post('storeBatchGrants', '/grants/batch/draft', storeBatchGrants);
router.post('/plans/close', require('./benchmark_test_00657').closePlans);
router.post('reserveDonations', '/donations/reserve', reserveDonationsModule.reserveDonations);
router.post('activateEnrollments', '/enrollments/activate', activateEnrollmentsModule.activateEnrollments);
router.post('mergeLeads', '/leads/merge', mergeLeads);
router.post('lockAccounts', '/accounts/lock', lockAccounts);
router.use('/orders', require('./benchmark_test_00662').routes());
router.post('/listings/reschedule', require('./benchmark_test_00664'));
router.post('/clinics/reschedule', require('./benchmark_test_00665'));
router.post('reviewAgreements', '/agreements/review', reviewAgreementsModule.reviewAgreements);
router.use('/receipts', require('./benchmark_test_00667').routes());
router.use('/forecasts', require('./benchmark_test_00668').routes());
router.use('/articles', require('./benchmark_test_00669').routes());
router.post('/prices/detail', require('./benchmark_test_00670').detailPrices);
router.post('reopenRegistrations', '/registrations/reopen', reopenRegistrationsModule.reopenRegistrations);
router.post('storeReopenRegistrations', '/registrations/reopen/draft', reopenRegistrationsModule.storeReopenRegistrations);
router.post('createSurveys', '/surveys/create', createSurveysModule.createSurveys);
router.post('schedulePartners', '/partners/schedule', schedulePartnersModule.schedulePartners);
router.post('/parcels/assign', require('./benchmark_test_00676').assignParcels);
router.post('/deposits/plan', require('./benchmark_test_00677').planDeposits);
router.use(require('./benchmark_test_00678').routes());
router.use('/prescriptions', require('./benchmark_test_00679').routes());
router.post('showPurchases', '/purchases/show', showPurchases);
router.post('/budgets/resume', require('./benchmark_test_00684'));
router.post('/budgets/resume/draft', require('./benchmark_test_00684').storeResumeBudgets);
router.post('reopenCarts', '/carts/reopen', reopenCarts);
router.post('/refunds/assign', require('./benchmark_test_00687').assignRefunds);
router.post('/vehicles/confirm', require('./benchmark_test_00688').confirmVehicles);
router.post('/trainings/submit', require('./benchmark_test_00689').submitTrainings);
router.use('/accounts', require('./benchmark_test_00691').routes());
router.use('/plans', require('./benchmark_test_00692').routes());
router.use('/refunds', require('./benchmark_test_00693').routes());
router.use('/carriers', require('./benchmark_test_00694').routes());
router.post('/discounts/activate', require('./benchmark_test_00695').activateDiscounts);
router.post('publishParcels', '/parcels/publish', publishParcels);
router.post('submitAddresses', '/addresses/submit', submitAddresses);
router.post('/addresses/plan/:id', require('./benchmark_test_00699').planAddresses);
router.post('rateReturns', '/returns/rate/:id', rateReturns);
router.use('/pickups', require('./benchmark_test_00701').routes());
router.use(require('./benchmark_test_00702').routes());
router.post('/projects/reopen', require('./benchmark_test_00703'));
router.use(require('./benchmark_test_00704').routes());
router.use(require('./benchmark_test_00705').routes());
router.post('/leases/transfer', require('./benchmark_test_00706').transferLeases);
router.use('/leads', require('./benchmark_test_00707').routes());
router.post('/installments/review', require('./benchmark_test_00708').reviewInstallments);
router.use('/estimates', require('./benchmark_test_00709').routes());
router.post('rateChannels', '/channels/rate', rateChannelsModule.rateChannels);
router.post('publishLeases', '/leases/publish', publishLeasesModule.publishLeases);
router.use(require('./benchmark_test_00712').routes());
router.use(require('./benchmark_test_00713').routes());
router.post('estimateTrainings', '/trainings/estimate', estimateTrainings);
router.post('/rentals/cancel', require('./benchmark_test_00717'));
router.use(require('./benchmark_test_00718').routes());
router.post('priceTenants', '/tenants/price', priceTenants);
router.post('/seasons/reconcile', require('./benchmark_test_00720'));
router.post('reopenBalances', '/balances/reopen', reopenBalances);
router.post('approveWorkorders', '/workorders/approve', approveWorkordersModule.approveWorkorders);
router.use(require('./benchmark_test_00723').routes());
router.post('/ratings/review', require('./benchmark_test_00725'));
router.post('/ratings/review/draft', require('./benchmark_test_00725').storeReviewRatings);
router.use('/kits', require('./benchmark_test_00726').routes());
router.use(require('./benchmark_test_00727').routes());
router.post('/departments/suspend', require('./benchmark_test_00728'));
router.post('/loans/prioritize', require('./benchmark_test_00729').prioritizeLoans);
router.use('/trips', require('./benchmark_test_00730').routes());
router.use('/claims', require('./benchmark_test_00731').routes());
router.post('/events/list', require('./benchmark_test_00732'));
router.post('/trainings/summarize', require('./benchmark_test_00733').summarizeTrainings);
router.post('/products/submit', require('./benchmark_test_00735').submitProducts);
router.post('detailLots', '/lots/detail', detailLots);
router.use('/terms', require('./benchmark_test_00739').routes());
router.post('suspendPurchases', '/purchases/suspend', suspendPurchases);
router.post('/refunds/reconcile', require('./benchmark_test_00744'));
router.post('/inspections/detail', require('./benchmark_test_00745').detailInspections);
router.post('suspendPlans', '/plans/suspend', suspendPlans);
router.post('/menus/estimate', require('./benchmark_test_00747').estimateMenus);
router.post('detailPortfolios', '/portfolios/detail', detailPortfolios);
router.post('archiveCustomers', '/customers/archive', archiveCustomers);
router.use('/channels', require('./benchmark_test_00752').routes());
router.post('detailEnrollments', '/enrollments/detail', detailEnrollmentsModule.detailEnrollments);
router.post('/claims/hold', require('./benchmark_test_00755'));
router.post('/carts/reserve', require('./benchmark_test_00756').reserveCarts);
router.post('/campaigns/assign', require('./benchmark_test_00757'));
router.post('/stores/split/:id', require('./benchmark_test_00762'));
router.use('/lessons', require('./benchmark_test_00763').routes());
router.post('unlockParcels', '/parcels/unlock', unlockParcels);
router.post('detailCredits', '/credits/detail', detailCreditsModule.detailCredits);
router.use('/parcels', require('./benchmark_test_00767').routes());
router.post('reviewBatches', '/batches/review', reviewBatches);
router.post('cancelAppointments', '/appointments/cancel', cancelAppointmentsModule.cancelAppointments);
router.post('showClaims', '/claims/show', showClaimsModule.showClaims);
router.use(require('./benchmark_test_00772').routes());
router.use(require('./benchmark_test_00773').routes());
router.post('mergeFulfillments', '/fulfillments/merge', mergeFulfillments);
router.use(require('./benchmark_test_00775').routes());
router.post('assignDiscounts', '/discounts/assign', assignDiscountsModule.assignDiscounts);
router.use('/events', require('./benchmark_test_00777').routes());
router.use('/donations', require('./benchmark_test_00778').routes());
const routeTable = [
  { path: '/fleets/show', handler: showFleetsModule.showFleets },
  { path: '/addresses/assign', handler: assignAddressesModule.assignAddresses },
  { path: '/rewards/merge', handler: mergeRewardsModule.mergeRewards },
  { path: '/seasons/lock', handler: lockSeasonsModule.lockSeasons },
  { path: '/stores/reschedule', handler: rescheduleStoresModule.rescheduleStores },
  { path: '/stores/reschedule/draft', handler: rescheduleStoresModule.storeRescheduleStores },
  { path: '/warehouses/prioritize', handler: prioritizeWarehousesModule.prioritizeWarehouses },
  { path: '/timesheets/submit', handler: submitTimesheetsModule.submitTimesheets },
  { path: '/shifts/archive', handler: archiveShiftsModule.archiveShifts },
  { path: '/rewards/split', handler: splitRewardsModule.splitRewards },
  { path: '/clinics/suspend', handler: suspendClinicsModule.suspendClinics },
  { path: '/clinics/suspend/draft', handler: suspendClinicsModule.storeSuspendClinics },
  { path: '/timesheets/update', handler: updateTimesheetsModule.updateTimesheets },
  { path: '/carts/lock', handler: lockCartsModule.lockCarts },
  { path: '/fleets/assign', handler: assignFleetsModule.assignFleets },
  { path: '/rentals/publish', handler: publishRentalsModule.publishRentals },
  { path: '/badges/extend', handler: extendBadgesModule.extendBadges },
  { path: '/deliveries/review', handler: reviewDeliveriesModule.reviewDeliveries },
  { path: '/units/cancel', handler: cancelUnitsModule.cancelUnits },
  { path: '/contacts/review', handler: reviewContactsModule.reviewContacts },
  { path: '/fleets/reschedule', handler: rescheduleFleetsModule.rescheduleFleets },
  { path: '/registrations/suspend', handler: suspendRegistrationsModule.suspendRegistrations },
  { path: '/fleets/confirm', handler: confirmFleetsModule.confirmFleets },
  { path: '/workorders/suspend', handler: suspendWorkordersModule.suspendWorkorders },
  { path: '/expenses/reserve', handler: reserveExpensesModule.reserveExpenses },
  { path: '/purchases/unlock', handler: unlockPurchasesModule.unlockPurchases },
  { path: '/purchases/unlock/draft', handler: unlockPurchasesModule.storeUnlockPurchases },
  { path: '/tickets/activate', handler: activateTicketsModule.activateTickets },
  { path: '/vendors/plan', handler: planVendorsModule.planVendors },
  { path: '/tasks/settle', handler: settleTasksModule.settleTasks },
  { path: '/memberships/show', handler: showMembershipsModule.showMemberships },
  { path: '/contacts/cancel', handler: cancelContactsModule.cancelContacts },
  { path: '/lots/update', handler: updateLotsModule.updateLots },
  { path: '/appointments/submit', handler: submitAppointmentsModule.submitAppointments },
  { path: '/payouts/duplicate', handler: duplicatePayoutsModule.duplicatePayouts },
  { path: '/events/settle', handler: settleEventsModule.settleEvents },
  { path: '/proposals/confirm', handler: confirmProposalsModule.confirmProposals },
  { path: '/loans/review', handler: reviewLoansModule.reviewLoans },
  { path: '/coupons/create', handler: createCouponsModule.createCoupons },
  { path: '/budgets/finalize', handler: finalizeBudgetsModule.finalizeBudgets },
  { path: '/seasons/price', handler: priceSeasonsModule.priceSeasons },
  { path: '/lessons/tally', handler: tallyLessonsModule.tallyLessons },
  { path: '/facilities/approve', handler: approveFacilitiesModule.approveFacilities },
  { path: '/claims/create', handler: createClaimsModule.createClaims },
  { path: '/articles/schedule', handler: scheduleArticlesModule.scheduleArticles },
  { path: '/installments/activate', handler: activateInstallmentsModule.activateInstallments },
  { path: '/subscriptions/show', handler: showSubscriptionsModule.showSubscriptions },
  { path: '/inspections/submit', handler: submitInspectionsModule.submitInspections },
  { path: '/timesheets/transfer', handler: transferTimesheetsModule.transferTimesheets },
  { path: '/tenants/notify', handler: notifyTenantsModule.notifyTenants },
  { path: '/drivers/settle', handler: settleDriversModule.settleDrivers },
  { path: '/parcels/extend/:id', handler: extendParcelsModule.extendParcels },
  { path: '/loans/pin', handler: pinLoansModule.pinLoans },
  { path: '/coupons/unlock', handler: unlockCouponsModule.unlockCoupons },
  { path: '/tenants/schedule', handler: scheduleTenantsModule.scheduleTenants },
  { path: '/trainings/transfer', handler: transferTrainingsModule.transferTrainings },
  { path: '/shifts/resume/:id', handler: resumeShiftsModule.resumeShifts },
  { path: '/deliveries/detail', handler: detailDeliveriesModule.detailDeliveries },
  { path: '/timesheets/restore', handler: restoreTimesheetsModule.restoreTimesheets },
  { path: '/timesheets/restore/draft', handler: restoreTimesheetsModule.storeRestoreTimesheets },
  { path: '/addresses/create', handler: createAddressesModule.createAddresses },
  { path: '/lessons/publish', handler: publishLessonsModule.publishLessons },
  { path: '/customers/reschedule', handler: rescheduleCustomersModule.rescheduleCustomers },
  { path: '/milestones/reassign', handler: reassignMilestonesModule.reassignMilestones },
  { path: '/periods/settle', handler: settlePeriodsModule.settlePeriods },
  { path: '/coupons/merge', handler: mergeCouponsModule.mergeCoupons },
  { path: '/coupons/merge/draft', handler: mergeCouponsModule.storeMergeCoupons },
  { path: '/campaigns/reserve', handler: reserveCampaignsModule.reserveCampaigns },
  { path: '/appointments/show', handler: showAppointmentsModule.showAppointments },
  { path: '/courses/submit', handler: submitCoursesModule.submitCourses },
  { path: '/menus/price', handler: priceMenusModule.priceMenus },
  { path: '/plans/assign/:id', handler: assignPlansModule.assignPlans },
  { path: '/tickets/lock', handler: lockTicketsModule.lockTickets },
  { path: '/tasks/transfer', handler: transferTasksModule.transferTasks },
  { path: '/pledges/resume', handler: resumePledgesModule.resumePledges },
  { path: '/reservations/price', handler: priceReservationsModule.priceReservations },
  { path: '/rentals/finalize', handler: finalizeRentalsModule.finalizeRentals },
  { path: '/customers/reconcile', handler: reconcileCustomersModule.reconcileCustomers },
  { path: '/lots/submit', handler: submitLotsModule.submitLots },
  { path: '/warehouses/confirm', handler: confirmWarehousesModule.confirmWarehouses },
  { path: '/lots/reopen', handler: reopenLotsModule.reopenLots },
  { path: '/parcels/pin', handler: pinParcelsModule.pinParcels },
  { path: '/packages/confirm', handler: confirmPackagesModule.confirmPackages },
  { path: '/bookings/duplicate/:id', handler: duplicateBookingsModule.duplicateBookings },
  { path: '/customers/detail', handler: detailCustomersModule.detailCustomers },
  { path: '/customers/detail/draft', handler: detailCustomersModule.storeDetailCustomers },
  { path: '/credits/plan', handler: planCreditsModule.planCredits },
  { path: '/articles/confirm', handler: confirmArticlesModule.confirmArticles },
  { path: '/claims/suspend', handler: suspendClaimsModule.suspendClaims },
  { path: '/benefits/rate/:id', handler: rateBenefitsModule.rateBenefits },
  { path: '/branches/cancel', handler: cancelBranchesModule.cancelBranches },
  { path: '/deposits/approve', handler: approveDepositsModule.approveDeposits },
  { path: '/stores/pin', handler: pinStoresModule.pinStores },
  { path: '/lessons/prioritize', handler: prioritizeLessonsModule.prioritizeLessons },
  { path: '/parcels/plan', handler: planParcelsModule.planParcels },
  { path: '/returns/plan', handler: planReturnsModule.planReturns },
  { path: '/credits/confirm', handler: confirmCreditsModule.confirmCredits },
  { path: '/returns/approve', handler: approveReturnsModule.approveReturns },
  { path: '/deliveries/rate', handler: rateDeliveriesModule.rateDeliveries },
  { path: '/assets/show/:id', handler: showAssetsModule.showAssets },
  { path: '/periods/show', handler: showPeriodsModule.showPeriods },
  { path: '/shipments/rank', handler: rankShipmentsModule.rankShipments },
  { path: '/appointments/prioritize', handler: prioritizeAppointmentsModule.prioritizeAppointments },
  { path: '/projects/detail', handler: detailProjectsModule.detailProjects },
  { path: '/pledges/archive', handler: archivePledgesModule.archivePledges },
  { path: '/fulfillments/publish', handler: publishFulfillmentsModule.publishFulfillments },
  { path: '/tasks/duplicate', handler: duplicateTasksModule.duplicateTasks },
  { path: '/tasks/duplicate/draft', handler: duplicateTasksModule.storeDuplicateTasks },
  { path: '/teams/resume/:id', handler: resumeTeamsModule.resumeTeams },
  { path: '/vouchers/reconcile', handler: reconcileVouchersModule.reconcileVouchers },
  { path: '/clinics/rate', handler: rateClinicsModule.rateClinics },
];
for (const route of routeTable) {
  router.post(route.path, route.handler);
}
router.use(require('./router_1').routes());
router.use(require('./router_2').routes());
router.use(require('./router_3').routes());
app.use(router.routes()).use(router.allowedMethods());
app.on('error', (err) => {
  if (!err.expose) console.error(err);
});
module.exports = app;
