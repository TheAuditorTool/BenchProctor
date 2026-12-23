const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const session = require('koa-session');
const cancelJobsModule = require('./benchmark_test_00003');
const pinLocationsModule = require('./benchmark_test_00005');
const publishFleetsModule = require('./benchmark_test_00008');
const priceDepositsModule = require('./benchmark_test_00010');
const updateBatchesModule = require('./benchmark_test_00011');
const { restoreLots } = require('./benchmark_test_00013');
const showCoursesModule = require('./benchmark_test_00015');
const estimateCreditsModule = require('./benchmark_test_00020');
const approveGrantsModule = require('./benchmark_test_00021');
const detailReceiptsModule = require('./benchmark_test_00022');
const suspendBadgesModule = require('./benchmark_test_00024');
const { reconcileClinics } = require('./benchmark_test_00030');
const trackCustomersModule = require('./benchmark_test_00033');
const trackInvoicesModule = require('./benchmark_test_00034');
const transferRatingsModule = require('./benchmark_test_00036');
const { settleCollections } = require('./benchmark_test_00046');
const finalizeReturnsModule = require('./benchmark_test_00047');
const confirmWorkordersModule = require('./benchmark_test_00049');
const { scheduleProjects } = require('./benchmark_test_00051');
const mergePurchasesModule = require('./benchmark_test_00054');
const detailReviewsModule = require('./benchmark_test_00055');
const scheduleSurveysModule = require('./benchmark_test_00057');
const priceWishlistsModule = require('./benchmark_test_00058');
const { activateBalances } = require('./benchmark_test_00059');
const { extendFulfillments } = require('./benchmark_test_00070');
const reassignOrdersModule = require('./benchmark_test_00075');
const reserveReviewsModule = require('./benchmark_test_00076');
const { cancelRatings } = require('./benchmark_test_00079');
const reassignReservationsModule = require('./benchmark_test_00080');
const createDevicesModule = require('./benchmark_test_00081');
const { settleArticles } = require('./benchmark_test_00086');
const priceChannelsModule = require('./benchmark_test_00090');
const trackBidsModule = require('./benchmark_test_00091');
const listSuppliersModule = require('./benchmark_test_00092');
const scheduleProposalsModule = require('./benchmark_test_00093');
const suspendCarriersModule = require('./benchmark_test_00100');
const summarizeTeamsModule = require('./benchmark_test_00102');
const { lockPartners } = require('./benchmark_test_00103');
const reviewPickupsModule = require('./benchmark_test_00105');
const holdPledgesModule = require('./benchmark_test_00106');
const { confirmSurveys } = require('./benchmark_test_00108');
const estimateReservationsModule = require('./benchmark_test_00110');
const { activateAgreements } = require('./benchmark_test_00111');
const tallyInstallmentsModule = require('./benchmark_test_00112');
const estimateLeasesModule = require('./benchmark_test_00117');
const transferLoansModule = require('./benchmark_test_00119');
const closeChannelsModule = require('./benchmark_test_00121');
const { suspendPromotions } = require('./benchmark_test_00125');
const reassignLoansModule = require('./benchmark_test_00126');
const { closeTours } = require('./benchmark_test_00127');
const showPaymentsModule = require('./benchmark_test_00130');
const { approveItineraries } = require('./benchmark_test_00131');
const splitDevicesModule = require('./benchmark_test_00132');
const { activateDrivers } = require('./benchmark_test_00135');
const reviewChannelsModule = require('./benchmark_test_00140');
const { transferItineraries } = require('./benchmark_test_00142');
const activateForecastsModule = require('./benchmark_test_00143');
const restoreRentalsModule = require('./benchmark_test_00144');
const reserveOrdersModule = require('./benchmark_test_00152');
const { suspendPayouts } = require('./benchmark_test_00164');
const pauseTasksModule = require('./benchmark_test_00168');
const extendLoansModule = require('./benchmark_test_00171');
const { summarizeBids } = require('./benchmark_test_00174');
const tallyCoursesModule = require('./benchmark_test_00175');
const submitRegistrationsModule = require('./benchmark_test_00183');
const extendLessonsModule = require('./benchmark_test_00185');
const splitSubscriptionsModule = require('./benchmark_test_00186');
const { confirmContacts } = require('./benchmark_test_00187');
const pinTasksModule = require('./benchmark_test_00189');
const { mergeMilestones } = require('./benchmark_test_00190');
const { transferInvoices } = require('./benchmark_test_00192');
const updateBookingsModule = require('./benchmark_test_00193');
const { reopenVehicles } = require('./benchmark_test_00195');
const batchWishlistsModule = require('./benchmark_test_00199');
const pinShipmentsModule = require('./benchmark_test_00200');
const finalizeRefundsModule = require('./benchmark_test_00203');
const { rateCoupons } = require('./benchmark_test_00207');
const transferPositionsModule = require('./benchmark_test_00209');
const rankPartnersModule = require('./benchmark_test_00212');
const holdFulfillmentsModule = require('./benchmark_test_00213');
const rateDonationsModule = require('./benchmark_test_00214');
const lockBadgesModule = require('./benchmark_test_00216');
const showWishlistsModule = require('./benchmark_test_00217');
const pinFacilitiesModule = require('./benchmark_test_00219');
const extendWishlistsModule = require('./benchmark_test_00221');
const { closeVehicles } = require('./benchmark_test_00224');
const rescheduleDepartmentsModule = require('./benchmark_test_00237');
const { submitBids } = require('./benchmark_test_00238');
const restoreTenantsModule = require('./benchmark_test_00240');
const prioritizeExpensesModule = require('./benchmark_test_00241');
const updateUnitsModule = require('./benchmark_test_00242');
const approvePatientsModule = require('./benchmark_test_00246');
const tallyTransfersModule = require('./benchmark_test_00247');
const { transferPayouts } = require('./benchmark_test_00250');
const { updateAssets } = require('./benchmark_test_00251');
const notifyLeadsModule = require('./benchmark_test_00253');
const finalizeTasksModule = require('./benchmark_test_00255');
const { extendBids } = require('./benchmark_test_00257');
const { updateDiscounts } = require('./benchmark_test_00258');
const finalizePortfoliosModule = require('./benchmark_test_00259');
const mergeFulfillmentsModule = require('./benchmark_test_00263');
const publishMembershipsModule = require('./benchmark_test_00268');
const reconcileLeasesModule = require('./benchmark_test_00273');
const extendProjectsModule = require('./benchmark_test_00274');
const reassignBalancesModule = require('./benchmark_test_00280');
const finalizeTenantsModule = require('./benchmark_test_00284');
const archivePaymentsModule = require('./benchmark_test_00285');
const { transferTrips } = require('./benchmark_test_00287');
const batchDonationsModule = require('./benchmark_test_00289');
const submitPeriodsModule = require('./benchmark_test_00291');
const planClaimsModule = require('./benchmark_test_00293');
const { mergeAppointments } = require('./benchmark_test_00295');
const restoreKitsModule = require('./benchmark_test_00297');
const { rankRegistrations } = require('./benchmark_test_00299');
const { unlockRewards } = require('./benchmark_test_00300');
const lockVehiclesModule = require('./benchmark_test_00301');
const updateCouponsModule = require('./benchmark_test_00305');
const { notifyLots } = require('./benchmark_test_00307');
const resumeInspectionsModule = require('./benchmark_test_00310');
const createCouponsModule = require('./benchmark_test_00314');
const lockForecastsModule = require('./benchmark_test_00315');
const { batchCategories } = require('./benchmark_test_00316');
const { reserveSuppliers } = require('./benchmark_test_00317');
const holdBalancesModule = require('./benchmark_test_00318');
const rescheduleShipmentsModule = require('./benchmark_test_00319');
const batchFleetsModule = require('./benchmark_test_00329');
const { prioritizeDeposits } = require('./benchmark_test_00331');
const { unlockContracts } = require('./benchmark_test_00336');
const { reopenAllocations } = require('./benchmark_test_00342');
const closeRostersModule = require('./benchmark_test_00348');
const { holdCredits } = require('./benchmark_test_00351');
const { submitTasks } = require('./benchmark_test_00355');
const listPledgesModule = require('./benchmark_test_00357');
const submitGrantsModule = require('./benchmark_test_00358');
const reassignProjectsModule = require('./benchmark_test_00363');
const estimateCartsModule = require('./benchmark_test_00364');
const rescheduleAccountsModule = require('./benchmark_test_00365');
const prioritizeSubscriptionsModule = require('./benchmark_test_00377');
const showRewardsModule = require('./benchmark_test_00379');
const detailSuppliersModule = require('./benchmark_test_00380');
const reviewReservationsModule = require('./benchmark_test_00386');
const mergeTicketsModule = require('./benchmark_test_00388');
const { settleInspections } = require('./benchmark_test_00390');
const notifyRewardsModule = require('./benchmark_test_00395');
const { publishPrescriptions } = require('./benchmark_test_00397');
const updatePurchasesModule = require('./benchmark_test_00404');
const estimateExpensesModule = require('./benchmark_test_00406');
const notifyBatchesModule = require('./benchmark_test_00407');
const pausePackagesModule = require('./benchmark_test_00422');
const rateRentalsModule = require('./benchmark_test_00437');
const rescheduleCampaignsModule = require('./benchmark_test_00438');
const { resumeReviews } = require('./benchmark_test_00447');
const suspendShipmentsModule = require('./benchmark_test_00448');
const detailBudgetsModule = require('./benchmark_test_00449');
const pinReviewsModule = require('./benchmark_test_00450');
const reviewDevicesModule = require('./benchmark_test_00452');
const { submitPositions } = require('./benchmark_test_00455');
const settlePickupsModule = require('./benchmark_test_00456');
const { rateRatings } = require('./benchmark_test_00457');
const { summarizeEnrollments } = require('./benchmark_test_00458');
const transferSubscriptionsModule = require('./benchmark_test_00459');
const finalizeDevicesModule = require('./benchmark_test_00462');
const notifyPickupsModule = require('./benchmark_test_00464');
const reconcileCategoriesModule = require('./benchmark_test_00467');
const updateVisitsModule = require('./benchmark_test_00468');
const priceTicketsModule = require('./benchmark_test_00469');
const showShiftsModule = require('./benchmark_test_00472');
const pinUnitsModule = require('./benchmark_test_00473');
const { submitPartners } = require('./benchmark_test_00474');
const settleTicketsModule = require('./benchmark_test_00475');
const settleSeasonsModule = require('./benchmark_test_00476');
const { showClaims } = require('./benchmark_test_00479');
const tallyShiftsModule = require('./benchmark_test_00480');
const assignLeadsModule = require('./benchmark_test_00482');
const prioritizeCustomersModule = require('./benchmark_test_00485');
const cancelCampaignsModule = require('./benchmark_test_00488');
const rescheduleAllocationsModule = require('./benchmark_test_00494');
const pinWarehousesModule = require('./benchmark_test_00495');
const submitPayoutsModule = require('./benchmark_test_00496');
const { lockCredits } = require('./benchmark_test_00497');
const mergeTimesheetsModule = require('./benchmark_test_00499');
const reschedulePromotionsModule = require('./benchmark_test_00500');
const estimateShiftsModule = require('./benchmark_test_00502');
const { updatePromotions } = require('./benchmark_test_00503');
const { reopenReservations } = require('./benchmark_test_00506');
const suspendTransfersModule = require('./benchmark_test_00508');
const { reserveLessons } = require('./benchmark_test_00510');
const { pinWorkorders } = require('./benchmark_test_00511');
const rankClaimsModule = require('./benchmark_test_00512');
const transferOrdersModule = require('./benchmark_test_00515');
const notifyPricesModule = require('./benchmark_test_00518');
const { submitMilestones } = require('./benchmark_test_00520');
const rankReturnsModule = require('./benchmark_test_00523');
const showCustomersModule = require('./benchmark_test_00526');
const pauseFulfillmentsModule = require('./benchmark_test_00530');
const archiveBadgesModule = require('./benchmark_test_00531');
const activateSeasonsModule = require('./benchmark_test_00533');
const unlockInvoicesModule = require('./benchmark_test_00539');
const { priceInspections } = require('./benchmark_test_00540');
const { trackPositions } = require('./benchmark_test_00546');
const showExpensesModule = require('./benchmark_test_00551');
const reassignPromotionsModule = require('./benchmark_test_00553');
const { holdExpenses } = require('./benchmark_test_00555');
const approveSeasonsModule = require('./benchmark_test_00556');
const archiveRegistrationsModule = require('./benchmark_test_00558');
const priceItinerariesModule = require('./benchmark_test_00559');
const rescheduleTrainingsModule = require('./benchmark_test_00561');
const { suspendPlans } = require('./benchmark_test_00562');
const { suspendPeriods } = require('./benchmark_test_00564');
const { closeCollections } = require('./benchmark_test_00566');
const assignRostersModule = require('./benchmark_test_00568');
const holdStoresModule = require('./benchmark_test_00575');
const holdTimesheetsModule = require('./benchmark_test_00576');
const { cancelClinics } = require('./benchmark_test_00580');
const batchPickupsModule = require('./benchmark_test_00582');
const { confirmCoupons } = require('./benchmark_test_00585');
const { pricePayments } = require('./benchmark_test_00589');
const restoreAssetsModule = require('./benchmark_test_00593');
const activateGrantsModule = require('./benchmark_test_00600');
const { holdTerms } = require('./benchmark_test_00601');
const updateReservationsModule = require('./benchmark_test_00602');
const { planWishlists } = require('./benchmark_test_00605');
const trackVehiclesModule = require('./benchmark_test_00606');
const closeWarrantiesModule = require('./benchmark_test_00608');
const listClaimsModule = require('./benchmark_test_00613');
const mergeLessonsModule = require('./benchmark_test_00614');
const batchTermsModule = require('./benchmark_test_00617');
const { mergeContacts } = require('./benchmark_test_00621');
const pauseEventsModule = require('./benchmark_test_00622');
const batchCoursesModule = require('./benchmark_test_00626');
const batchTicketsModule = require('./benchmark_test_00628');
const reopenBidsModule = require('./benchmark_test_00629');
const rankLoansModule = require('./benchmark_test_00631');
const archiveContactsModule = require('./benchmark_test_00634');
const suspendBudgetsModule = require('./benchmark_test_00635');
const reopenFacilitiesModule = require('./benchmark_test_00637');
const confirmWarehousesModule = require('./benchmark_test_00642');
const { priceRewards } = require('./benchmark_test_00643');
const finalizeContactsModule = require('./benchmark_test_00645');
const scheduleFulfillmentsModule = require('./benchmark_test_00647');
const lockFleetsModule = require('./benchmark_test_00649');
const { confirmListings } = require('./benchmark_test_00650');
const { pinListings } = require('./benchmark_test_00651');
const { createInstallments } = require('./benchmark_test_00655');
const { confirmUnits } = require('./benchmark_test_00656');
const pauseClaimsModule = require('./benchmark_test_00658');
const unlockAddressesModule = require('./benchmark_test_00659');
const updateTenantsModule = require('./benchmark_test_00662');
const { rateReturns } = require('./benchmark_test_00665');
const tallyEstimatesModule = require('./benchmark_test_00667');
const { trackShifts } = require('./benchmark_test_00668');
const listOrdersModule = require('./benchmark_test_00669');
const reconcileQuotesModule = require('./benchmark_test_00670');
const summarizeOrdersModule = require('./benchmark_test_00676');
const reviewParcelsModule = require('./benchmark_test_00679');
const { holdPayments, storeHoldPayments } = require('./benchmark_test_00684');
const { transferDevices } = require('./benchmark_test_00690');
const activateRentalsModule = require('./benchmark_test_00696');
const { batchCampaigns } = require('./benchmark_test_00697');
const pausePrescriptionsModule = require('./benchmark_test_00699');
const duplicateTicketsModule = require('./benchmark_test_00700');
const { showMilestones } = require('./benchmark_test_00704');
const batchLessonsModule = require('./benchmark_test_00708');
const planBenefitsModule = require('./benchmark_test_00712');
const submitRatingsModule = require('./benchmark_test_00713');
const pinVisitsModule = require('./benchmark_test_00714');
const { updateInvoices } = require('./benchmark_test_00716');
const reserveCampaignsModule = require('./benchmark_test_00717');
const holdInvoicesModule = require('./benchmark_test_00722');
const approveWarehousesModule = require('./benchmark_test_00730');
const priceParcelsModule = require('./benchmark_test_00732');
const { trackCollections } = require('./benchmark_test_00733');
const batchAccountsModule = require('./benchmark_test_00736');
const { reconcileBalances } = require('./benchmark_test_00740');
const { finalizeSubscriptions } = require('./benchmark_test_00741');
const { confirmEvents } = require('./benchmark_test_00742');
const suspendMembershipsModule = require('./benchmark_test_00745');
const planInstallmentsModule = require('./benchmark_test_00751');
const { priceReservations } = require('./benchmark_test_00757');
const rankListingsModule = require('./benchmark_test_00758');
const splitDeliveriesModule = require('./benchmark_test_00759');
const holdEnrollmentsModule = require('./benchmark_test_00763');
const trackRegistrationsModule = require('./benchmark_test_00764');
const tallyForecastsModule = require('./benchmark_test_00766');
const scheduleDriversModule = require('./benchmark_test_00768');
const notifyTimesheetsModule = require('./benchmark_test_00769');
const reassignProgramsModule = require('./benchmark_test_00780');
const { archivePayouts } = require('./benchmark_test_00781');
const approveWarrantiesModule = require('./benchmark_test_00782');
const notifySegmentsModule = require('./benchmark_test_00792');
const { lockTrainings } = require('./benchmark_test_00795');
const { reviewLots } = require('./benchmark_test_00797');
const showVisitsModule = require('./benchmark_test_00798');
const { tallyWarranties } = require('./benchmark_test_00809');
const cancelInvoicesModule = require('./benchmark_test_00810');
const { splitShifts } = require('./benchmark_test_00812');
const estimateRatingsModule = require('./benchmark_test_00818');
const { reopenCollections } = require('./benchmark_test_00819');
const { createPartners } = require('./benchmark_test_00820');
const notifyDepositsModule = require('./benchmark_test_00821');
const { mergeSubscriptions } = require('./benchmark_test_00822');
const { prioritizePrescriptions } = require('./benchmark_test_00824');
const approveAssetsModule = require('./benchmark_test_00825');
const { showSurveys } = require('./benchmark_test_00828');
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
router.use(require('./benchmark_test_00001').routes());
router.post('/shipments/pause', require('./benchmark_test_00002'));
router.post('cancelJobs', '/jobs/cancel/:id', cancelJobsModule.cancelJobs);
router.use('/terms', require('./benchmark_test_00004').routes());
router.post('/loans/create', require('./benchmark_test_00006').createLoans);
router.use('/lots', require('./benchmark_test_00007').routes());
router.post('publishFleets', '/fleets/publish', publishFleetsModule.publishFleets);
router.use('/allocations', require('./benchmark_test_00009').routes());
router.use('/claims', require('./benchmark_test_00012').routes());
router.post('restoreLots', '/lots/restore', restoreLots);
router.post('showCourses', '/courses/show', showCoursesModule.showCourses);
router.post('storeShowCourses', '/courses/show/draft', showCoursesModule.storeShowCourses);
router.use(require('./benchmark_test_00016').routes());
router.use('/workorders', require('./benchmark_test_00018').routes());
router.post('estimateCredits', '/credits/estimate/:id', estimateCreditsModule.estimateCredits);
router.post('detailReceipts', '/receipts/detail', detailReceiptsModule.detailReceipts);
router.post('/bids/unlock', require('./benchmark_test_00023'));
router.post('/addresses/close', require('./benchmark_test_00028'));
router.post('/vouchers/unlock', require('./benchmark_test_00029').unlockVouchers);
router.post('reconcileClinics', '/clinics/reconcile', reconcileClinics);
router.use(require('./benchmark_test_00031').routes());
router.use(require('./benchmark_test_00035').routes());
router.post('/coupons/prioritize', require('./benchmark_test_00037'));
router.post('/carts/finalize', require('./benchmark_test_00038').finalizeCarts);
router.use('/installments', require('./benchmark_test_00040').routes());
router.use(require('./benchmark_test_00041').routes());
router.use('/installments', require('./benchmark_test_00043').routes());
router.post('/articles/estimate', require('./benchmark_test_00045').estimateArticles);
router.post('settleCollections', '/collections/settle', settleCollections);
router.post('finalizeReturns', '/returns/finalize', finalizeReturnsModule.finalizeReturns);
router.post('/stores/finalize', require('./benchmark_test_00048').finalizeStores);
router.post('/stores/finalize/draft', require('./benchmark_test_00048').storeFinalizeStores);
router.post('confirmWorkorders', '/workorders/confirm', confirmWorkordersModule.confirmWorkorders);
router.post('/clinics/review', require('./benchmark_test_00050').reviewClinics);
router.post('scheduleProjects', '/projects/schedule', scheduleProjects);
router.post('/departments/schedule', require('./benchmark_test_00052').scheduleDepartments);
router.use(require('./benchmark_test_00053').routes());
router.post('/forecasts/prioritize', require('./benchmark_test_00056'));
router.post('priceWishlists', '/wishlists/price', priceWishlistsModule.priceWishlists);
router.post('activateBalances', '/balances/activate', activateBalances);
router.use('/leases', require('./benchmark_test_00060').routes());
router.use('/tenants', require('./benchmark_test_00061').routes());
router.post('/fleets/price', require('./benchmark_test_00062'));
router.use('/locations', require('./benchmark_test_00063').routes());
router.use('/warranties', require('./benchmark_test_00065').routes());
router.post('/courses/assign/:id', require('./benchmark_test_00066'));
router.use(require('./benchmark_test_00067').routes());
router.use('/timesheets', require('./benchmark_test_00069').routes());
router.post('extendFulfillments', '/fulfillments/extend', extendFulfillments);
router.use(require('./benchmark_test_00071').routes());
router.post('/campaigns/show', require('./benchmark_test_00072'));
router.post('/carriers/estimate', require('./benchmark_test_00073'));
router.post('reserveReviews', '/reviews/reserve', reserveReviewsModule.reserveReviews);
router.post('/lots/tally', require('./benchmark_test_00077').tallyLots);
router.use(require('./benchmark_test_00078').routes());
router.post('cancelRatings', '/ratings/cancel', cancelRatings);
router.use('/surveys', require('./benchmark_test_00082').routes());
router.use('/patients', require('./benchmark_test_00085').routes());
router.post('settleArticles', '/articles/settle', settleArticles);
router.use('/locations', require('./benchmark_test_00087').routes());
router.post('/plans/list', require('./benchmark_test_00088').listPlans);
router.use('/coupons', require('./benchmark_test_00089').routes());
router.post('priceChannels', '/channels/price', priceChannelsModule.priceChannels);
router.post('storePriceChannels', '/channels/price/draft', priceChannelsModule.storePriceChannels);
router.post('listSuppliers', '/suppliers/list', listSuppliersModule.listSuppliers);
router.post('/shipments/rate', require('./benchmark_test_00095'));
router.use('/vendors', require('./benchmark_test_00096').routes());
router.use('/channels', require('./benchmark_test_00097').routes());
router.post('/clinics/hold', require('./benchmark_test_00099').holdClinics);
router.post('suspendCarriers', '/carriers/suspend/:id', suspendCarriersModule.suspendCarriers);
router.post('/grants/review', require('./benchmark_test_00101').reviewGrants);
router.post('lockPartners', '/partners/lock', lockPartners);
router.use('/pickups', require('./benchmark_test_00104').routes());
router.post('reviewPickups', '/pickups/review', reviewPickupsModule.reviewPickups);
router.post('confirmSurveys', '/surveys/confirm/:id', confirmSurveys);
router.use('/leases', require('./benchmark_test_00109').routes());
router.post('estimateReservations', '/reservations/estimate', estimateReservationsModule.estimateReservations);
router.post('activateAgreements', '/agreements/activate', activateAgreements);
router.post('tallyInstallments', '/installments/tally', tallyInstallmentsModule.tallyInstallments);
router.post('/deposits/confirm', require('./benchmark_test_00113'));
router.post('/departments/review', require('./benchmark_test_00114').reviewDepartments);
router.post('/installments/transfer', require('./benchmark_test_00115'));
router.use(require('./benchmark_test_00116').routes());
router.post('estimateLeases', '/leases/estimate', estimateLeasesModule.estimateLeases);
router.post('/events/rank', require('./benchmark_test_00118').rankEvents);
router.use('/dispatches', require('./benchmark_test_00120').routes());
router.use('/payments', require('./benchmark_test_00122').routes());
router.post('suspendPromotions', '/promotions/suspend/:id', suspendPromotions);
router.post('closeTours', '/tours/close', closeTours);
router.use('/fulfillments', require('./benchmark_test_00128').routes());
router.post('/menus/assign', require('./benchmark_test_00129').assignMenus);
router.post('approveItineraries', '/itineraries/approve', approveItineraries);
router.use(require('./benchmark_test_00134').routes());
router.post('activateDrivers', '/drivers/activate', activateDrivers);
router.post('/invoices/close', require('./benchmark_test_00137').closeInvoices);
router.use(require('./benchmark_test_00138').routes());
router.post('/suppliers/confirm', require('./benchmark_test_00139'));
router.use('/coupons', require('./benchmark_test_00141').routes());
router.post('transferItineraries', '/itineraries/transfer', transferItineraries);
router.post('activateForecasts', '/forecasts/activate', activateForecastsModule.activateForecasts);
router.post('restoreRentals', '/rentals/restore', restoreRentalsModule.restoreRentals);
router.use('/carriers', require('./benchmark_test_00145').routes());
router.post('/coupons/approve', require('./benchmark_test_00146'));
router.post('/jobs/rate', require('./benchmark_test_00147'));
router.post('/jobs/rate/draft', require('./benchmark_test_00147').storeRateJobs);
router.post('/units/schedule', require('./benchmark_test_00148').scheduleUnits);
router.use(require('./benchmark_test_00149').routes());
router.use('/menus', require('./benchmark_test_00150').routes());
router.post('/visits/unlock', require('./benchmark_test_00151').unlockVisits);
router.use(require('./benchmark_test_00153').routes());
router.post('/prices/extend', require('./benchmark_test_00154'));
router.use(require('./benchmark_test_00157').routes());
router.use(require('./benchmark_test_00158').routes());
router.post('/reviews/reconcile', require('./benchmark_test_00159').reconcileReviews);
router.post('/budgets/settle', require('./benchmark_test_00160').settleBudgets);
router.post('/invoices/approve', require('./benchmark_test_00161').approveInvoices);
router.use(require('./benchmark_test_00162').routes());
router.post('/registrations/show', require('./benchmark_test_00163').showRegistrations);
router.post('suspendPayouts', '/payouts/suspend', suspendPayouts);
router.post('/tenants/pause', require('./benchmark_test_00165'));
router.post('/receipts/rate', require('./benchmark_test_00167').rateReceipts);
router.post('pauseTasks', '/tasks/pause', pauseTasksModule.pauseTasks);
router.post('/benefits/assign', require('./benchmark_test_00170'));
router.post('/guests/list', require('./benchmark_test_00172'));
router.post('/branches/list', require('./benchmark_test_00173').listBranches);
router.post('summarizeBids', '/bids/summarize', summarizeBids);
router.use('/patients', require('./benchmark_test_00176').routes());
router.use('/contracts', require('./benchmark_test_00177').routes());
router.use('/receipts', require('./benchmark_test_00178').routes());
router.use('/clinics', require('./benchmark_test_00179').routes());
router.use('/rosters', require('./benchmark_test_00180').routes());
router.use(require('./benchmark_test_00181').routes());
router.use(require('./benchmark_test_00182').routes());
router.post('submitRegistrations', '/registrations/submit', submitRegistrationsModule.submitRegistrations);
router.post('/plans/lock', require('./benchmark_test_00184').lockPlans);
router.post('/plans/lock/draft', require('./benchmark_test_00184').storeLockPlans);
router.post('extendLessons', '/lessons/extend', extendLessonsModule.extendLessons);
router.post('confirmContacts', '/contacts/confirm', confirmContacts);
router.use(require('./benchmark_test_00188').routes());
router.post('pinTasks', '/tasks/pin', pinTasksModule.pinTasks);
router.post('mergeMilestones', '/milestones/merge', mergeMilestones);
router.post('/inspections/transfer', require('./benchmark_test_00191'));
router.post('transferInvoices', '/invoices/transfer', transferInvoices);
router.post('updateBookings', '/bookings/update', updateBookingsModule.updateBookings);
router.post('/expenses/finalize', require('./benchmark_test_00194').finalizeExpenses);
router.post('reopenVehicles', '/vehicles/reopen', reopenVehicles);
router.post('/forecasts/price', require('./benchmark_test_00196').priceForecasts);
router.use('/bookings', require('./benchmark_test_00197').routes());
router.post('batchWishlists', '/wishlists/batch', batchWishlistsModule.batchWishlists);
router.post('pinShipments', '/shipments/pin', pinShipmentsModule.pinShipments);
router.post('/teams/track', require('./benchmark_test_00204'));
router.use(require('./benchmark_test_00205').routes());
router.use('/coupons', require('./benchmark_test_00206').routes());
router.post('rateCoupons', '/coupons/rate', rateCoupons);
router.post('/memberships/assign', require('./benchmark_test_00208'));
router.post('/budgets/reassign', require('./benchmark_test_00211'));
router.use('/reviews', require('./benchmark_test_00215').routes());
router.post('/events/cancel', require('./benchmark_test_00218'));
router.post('pinFacilities', '/facilities/pin', pinFacilitiesModule.pinFacilities);
router.use(require('./benchmark_test_00220').routes());
router.post('extendWishlists', '/wishlists/extend', extendWishlistsModule.extendWishlists);
router.use(require('./benchmark_test_00222').routes());
router.post('/fleets/activate', require('./benchmark_test_00223'));
router.post('closeVehicles', '/vehicles/close', closeVehicles);
router.use('/courses', require('./benchmark_test_00226').routes());
router.post('/appointments/batch', require('./benchmark_test_00227'));
router.use(require('./benchmark_test_00229').routes());
router.use('/shipments', require('./benchmark_test_00230').routes());
router.post('/deposits/reassign/:id', require('./benchmark_test_00231'));
router.post('/grants/price', require('./benchmark_test_00232').priceGrants);
router.post('/grants/price/draft', require('./benchmark_test_00232').storePriceGrants);
router.use(require('./benchmark_test_00234').routes());
router.use(require('./benchmark_test_00236').routes());
router.post('rescheduleDepartments', '/departments/reschedule', rescheduleDepartmentsModule.rescheduleDepartments);
router.post('submitBids', '/bids/submit', submitBids);
router.post('/expenses/update', require('./benchmark_test_00239'));
router.post('restoreTenants', '/tenants/restore', restoreTenantsModule.restoreTenants);
router.use(require('./benchmark_test_00243').routes());
router.use(require('./benchmark_test_00245').routes());
router.post('approvePatients', '/patients/approve', approvePatientsModule.approvePatients);
router.post('tallyTransfers', '/transfers/tally', tallyTransfersModule.tallyTransfers);
router.post('storeTallyTransfers', '/transfers/tally/draft', tallyTransfersModule.storeTallyTransfers);
router.use('/articles', require('./benchmark_test_00248').routes());
router.post('transferPayouts', '/payouts/transfer', transferPayouts);
router.post('updateAssets', '/assets/update', updateAssets);
router.post('/shipments/price', require('./benchmark_test_00252').priceShipments);
router.post('notifyLeads', '/leads/notify', notifyLeadsModule.notifyLeads);
router.post('/rewards/duplicate', require('./benchmark_test_00254').duplicateRewards);
router.post('finalizeTasks', '/tasks/finalize', finalizeTasksModule.finalizeTasks);
router.use(require('./benchmark_test_00256').routes());
router.post('extendBids', '/bids/extend', extendBids);
router.post('updateDiscounts', '/discounts/update', updateDiscounts);
router.post('/invoices/price/:id', require('./benchmark_test_00261').priceInvoices);
router.post('/visits/approve', require('./benchmark_test_00262'));
router.post('/claims/reconcile', require('./benchmark_test_00264'));
router.use(require('./benchmark_test_00265').routes());
router.post('/milestones/reconcile', require('./benchmark_test_00266').reconcileMilestones);
router.use('/timesheets', require('./benchmark_test_00267').routes());
router.use(require('./benchmark_test_00269').routes());
router.use(require('./benchmark_test_00270').routes());
router.post('/carts/pause', require('./benchmark_test_00272'));
router.use(require('./benchmark_test_00275').routes());
router.use(require('./benchmark_test_00277').routes());
router.post('/grants/unlock', require('./benchmark_test_00278').unlockGrants);
router.use(require('./benchmark_test_00279').routes());
router.post('/fleets/finalize', require('./benchmark_test_00281').finalizeFleets);
router.use(require('./benchmark_test_00282').routes());
router.use(require('./benchmark_test_00283').routes());
router.use('/accounts', require('./benchmark_test_00286').routes());
router.post('transferTrips', '/trips/transfer/:id', transferTrips);
router.post('/articles/tally', require('./benchmark_test_00288'));
router.use('/memberships', require('./benchmark_test_00290').routes());
router.use('/categories', require('./benchmark_test_00292').routes());
router.post('planClaims', '/claims/plan/:id', planClaimsModule.planClaims);
router.post('/agreements/lock', require('./benchmark_test_00294'));
router.post('mergeAppointments', '/appointments/merge', mergeAppointments);
router.use(require('./benchmark_test_00296').routes());
router.post('restoreKits', '/kits/restore', restoreKitsModule.restoreKits);
router.use('/menus', require('./benchmark_test_00298').routes());
router.post('rankRegistrations', '/registrations/rank', rankRegistrations);
router.post('unlockRewards', '/rewards/unlock', unlockRewards);
router.use('/vendors', require('./benchmark_test_00302').routes());
router.use(require('./benchmark_test_00303').routes());
router.post('/courses/summarize', require('./benchmark_test_00304'));
router.use('/agreements', require('./benchmark_test_00306').routes());
router.post('notifyLots', '/lots/notify', notifyLots);
router.use(require('./benchmark_test_00308').routes());
router.post('/articles/activate', require('./benchmark_test_00309'));
router.post('resumeInspections', '/inspections/resume', resumeInspectionsModule.resumeInspections);
router.use('/guests', require('./benchmark_test_00312').routes());
router.use('/payouts', require('./benchmark_test_00313').routes());
router.post('createCoupons', '/coupons/create', createCouponsModule.createCoupons);
router.post('lockForecasts', '/forecasts/lock', lockForecastsModule.lockForecasts);
router.post('batchCategories', '/categories/batch', batchCategories);
router.post('reserveSuppliers', '/suppliers/reserve/:id', reserveSuppliers);
router.post('holdBalances', '/balances/hold', holdBalancesModule.holdBalances);
router.post('rescheduleShipments', '/shipments/reschedule', rescheduleShipmentsModule.rescheduleShipments);
router.use('/budgets', require('./benchmark_test_00321').routes());
router.post('/purchases/detail', require('./benchmark_test_00322'));
router.use('/dispatches', require('./benchmark_test_00323').routes());
router.use('/contacts', require('./benchmark_test_00324').routes());
router.use(require('./benchmark_test_00325').routes());
router.use('/products', require('./benchmark_test_00326').routes());
router.post('/tours/detail', require('./benchmark_test_00327'));
router.post('batchFleets', '/fleets/batch', batchFleetsModule.batchFleets);
router.post('prioritizeDeposits', '/deposits/prioritize', prioritizeDeposits);
router.use(require('./benchmark_test_00332').routes());
router.use(require('./benchmark_test_00333').routes());
router.use('/deliveries', require('./benchmark_test_00334').routes());
router.use('/subscriptions', require('./benchmark_test_00335').routes());
router.post('unlockContracts', '/contracts/unlock', unlockContracts);
router.use(require('./benchmark_test_00337').routes());
router.post('/shipments/schedule', require('./benchmark_test_00338'));
router.post('/shipments/schedule/draft', require('./benchmark_test_00338').storeScheduleShipments);
router.use('/partners', require('./benchmark_test_00339').routes());
router.post('/trainings/publish/:id', require('./benchmark_test_00340'));
router.use(require('./benchmark_test_00341').routes());
router.post('reopenAllocations', '/allocations/reopen', reopenAllocations);
router.use(require('./benchmark_test_00343').routes());
router.post('/agreements/create/:id', require('./benchmark_test_00344'));
router.use(require('./benchmark_test_00345').routes());
router.post('/portfolios/unlock', require('./benchmark_test_00346'));
router.use('/bids', require('./benchmark_test_00347').routes());
router.use('/transfers', require('./benchmark_test_00350').routes());
router.post('holdCredits', '/credits/hold', holdCredits);
router.post('/suppliers/unlock', require('./benchmark_test_00352'));
router.use('/allocations', require('./benchmark_test_00353').routes());
router.use('/tours', require('./benchmark_test_00354').routes());
router.post('submitTasks', '/tasks/submit', submitTasks);
router.post('/tenants/lock', require('./benchmark_test_00356').lockTenants);
router.post('listPledges', '/pledges/list', listPledgesModule.listPledges);
router.post('submitGrants', '/grants/submit', submitGrantsModule.submitGrants);
router.post('/parcels/assign', require('./benchmark_test_00359').assignParcels);
router.post('reassignProjects', '/projects/reassign', reassignProjectsModule.reassignProjects);
router.post('/badges/cancel', require('./benchmark_test_00367'));
router.post('/prescriptions/batch', require('./benchmark_test_00368'));
router.use('/teams', require('./benchmark_test_00369').routes());
router.use(require('./benchmark_test_00370').routes());
router.use(require('./benchmark_test_00371').routes());
router.use('/shipments', require('./benchmark_test_00372').routes());
router.use('/reservations', require('./benchmark_test_00374').routes());
router.use('/invoices', require('./benchmark_test_00375').routes());
router.post('/workorders/tally', require('./benchmark_test_00376'));
router.use(require('./benchmark_test_00381').routes());
router.use(require('./benchmark_test_00383').routes());
router.use(require('./benchmark_test_00384').routes());
router.use('/assets', require('./benchmark_test_00385').routes());
router.post('reviewReservations', '/reservations/review', reviewReservationsModule.reviewReservations);
router.use(require('./benchmark_test_00387').routes());
router.use(require('./benchmark_test_00389').routes());
router.post('settleInspections', '/inspections/settle', settleInspections);
router.post('/units/pause', require('./benchmark_test_00392'));
router.post('/carriers/review', require('./benchmark_test_00393').reviewCarriers);
router.post('/tours/duplicate', require('./benchmark_test_00394'));
router.post('publishPrescriptions', '/prescriptions/publish', publishPrescriptions);
router.use('/proposals', require('./benchmark_test_00399').routes());
router.post('/pledges/pause', require('./benchmark_test_00400').pausePledges);
router.post('/pledges/pause/draft', require('./benchmark_test_00400').storePausePledges);
router.use(require('./benchmark_test_00401').routes());
router.post('/receipts/suspend', require('./benchmark_test_00402').suspendReceipts);
router.post('/projects/track', require('./benchmark_test_00403'));
router.use('/tours', require('./benchmark_test_00405').routes());
router.post('notifyBatches', '/batches/notify', notifyBatchesModule.notifyBatches);
router.post('storeNotifyBatches', '/batches/notify/draft', notifyBatchesModule.storeNotifyBatches);
router.post('/inspections/finalize', require('./benchmark_test_00408'));
router.post('/allocations/detail', require('./benchmark_test_00409'));
router.use('/agreements', require('./benchmark_test_00410').routes());
router.post('/deliveries/reopen', require('./benchmark_test_00411'));
router.post('/trainings/extend', require('./benchmark_test_00412').extendTrainings);
router.post('/portfolios/assign/:id', require('./benchmark_test_00414'));
router.use('/vouchers', require('./benchmark_test_00415').routes());
router.use('/forecasts', require('./benchmark_test_00416').routes());
router.use('/wishlists', require('./benchmark_test_00418').routes());
router.use('/transfers', require('./benchmark_test_00419').routes());
router.post('/pledges/summarize', require('./benchmark_test_00420').summarizePledges);
router.use(require('./benchmark_test_00421').routes());
router.post('pausePackages', '/packages/pause', pausePackagesModule.pausePackages);
router.use('/fleets', require('./benchmark_test_00423').routes());
router.post('/agreements/tally/:id', require('./benchmark_test_00424').tallyAgreements);
router.use('/carriers', require('./benchmark_test_00425').routes());
router.post('/departments/restore', require('./benchmark_test_00427'));
router.use(require('./benchmark_test_00428').routes());
router.post('/tenants/batch', require('./benchmark_test_00429').batchTenants);
router.post('/milestones/suspend', require('./benchmark_test_00430').suspendMilestones);
router.post('/guests/confirm', require('./benchmark_test_00431').confirmGuests);
router.post('/badges/extend', require('./benchmark_test_00432').extendBadges);
router.post('/payouts/approve/:id', require('./benchmark_test_00434'));
router.use('/kits', require('./benchmark_test_00435').routes());
router.use(require('./benchmark_test_00436').routes());
router.post('rescheduleCampaigns', '/campaigns/reschedule', rescheduleCampaignsModule.rescheduleCampaigns);
router.use(require('./benchmark_test_00439').routes());
router.use('/transfers', require('./benchmark_test_00440').routes());
router.post('/pledges/split', require('./benchmark_test_00441'));
router.post('/warehouses/create/:id', require('./benchmark_test_00442'));
router.use('/vendors', require('./benchmark_test_00443').routes());
router.use('/budgets', require('./benchmark_test_00444').routes());
router.post('/transfers/detail', require('./benchmark_test_00445'));
router.post('/forecasts/schedule', require('./benchmark_test_00446').scheduleForecasts);
router.post('resumeReviews', '/reviews/resume', resumeReviews);
router.post('suspendShipments', '/shipments/suspend', suspendShipmentsModule.suspendShipments);
router.post('pinReviews', '/reviews/pin', pinReviewsModule.pinReviews);
router.post('storePinReviews', '/reviews/pin/draft', pinReviewsModule.storePinReviews);
router.post('/ratings/assign', require('./benchmark_test_00451'));
router.use('/shipments', require('./benchmark_test_00453').routes());
router.use('/lessons', require('./benchmark_test_00454').routes());
router.post('submitPositions', '/positions/submit', submitPositions);
router.post('settlePickups', '/pickups/settle', settlePickupsModule.settlePickups);
router.post('rateRatings', '/ratings/rate', rateRatings);
router.post('summarizeEnrollments', '/enrollments/summarize', summarizeEnrollments);
router.post('/lessons/assign', require('./benchmark_test_00460').assignLessons);
router.post('finalizeDevices', '/devices/finalize', finalizeDevicesModule.finalizeDevices);
router.post('/units/reserve/:id', require('./benchmark_test_00463').reserveUnits);
router.post('notifyPickups', '/pickups/notify', notifyPickupsModule.notifyPickups);
router.post('/milestones/publish', require('./benchmark_test_00465'));
router.post('/portfolios/merge', require('./benchmark_test_00466').mergePortfolios);
router.post('updateVisits', '/visits/update', updateVisitsModule.updateVisits);
router.use(require('./benchmark_test_00470').routes());
router.post('/installments/extend', require('./benchmark_test_00471'));
router.post('pinUnits', '/units/pin', pinUnitsModule.pinUnits);
router.post('storePinUnits', '/units/pin/draft', pinUnitsModule.storePinUnits);
router.post('submitPartners', '/partners/submit', submitPartners);
router.post('settleTickets', '/tickets/settle', settleTicketsModule.settleTickets);
router.use('/deposits', require('./benchmark_test_00477').routes());
router.post('/prescriptions/hold', require('./benchmark_test_00478'));
router.post('showClaims', '/claims/show', showClaims);
router.post('tallyShifts', '/shifts/tally', tallyShiftsModule.tallyShifts);
router.post('/seasons/reconcile', require('./benchmark_test_00483'));
router.post('/channels/activate', require('./benchmark_test_00484'));
router.use('/rentals', require('./benchmark_test_00486').routes());
router.post('/refunds/reschedule', require('./benchmark_test_00487').rescheduleRefunds);
router.post('/promotions/review', require('./benchmark_test_00489').reviewPromotions);
router.use('/reservations', require('./benchmark_test_00490').routes());
router.post('/agreements/estimate', require('./benchmark_test_00491'));
router.post('/timesheets/plan', require('./benchmark_test_00492').planTimesheets);
router.use('/channels', require('./benchmark_test_00493').routes());
router.post('submitPayouts', '/payouts/submit', submitPayoutsModule.submitPayouts);
router.post('lockCredits', '/credits/lock', lockCredits);
router.post('/payments/update', require('./benchmark_test_00498').updatePayments);
router.post('/pickups/create', require('./benchmark_test_00501').createPickups);
router.post('updatePromotions', '/promotions/update', updatePromotions);
router.post('/budgets/reopen', require('./benchmark_test_00504'));
router.post('/budgets/reopen/draft', require('./benchmark_test_00504').storeReopenBudgets);
router.post('reopenReservations', '/reservations/reopen', reopenReservations);
router.post('/prices/pause', require('./benchmark_test_00507'));
router.post('/partners/confirm', require('./benchmark_test_00509'));
router.post('reserveLessons', '/lessons/reserve', reserveLessons);
router.post('pinWorkorders', '/workorders/pin', pinWorkorders);
router.post('/categories/estimate', require('./benchmark_test_00513').estimateCategories);
router.use(require('./benchmark_test_00514').routes());
router.use(require('./benchmark_test_00516').routes());
router.post('/clinics/plan', require('./benchmark_test_00517').planClinics);
router.post('/clinics/plan/draft', require('./benchmark_test_00517').storePlanClinics);
router.use(require('./benchmark_test_00519').routes());
router.post('submitMilestones', '/milestones/submit', submitMilestones);
router.use(require('./benchmark_test_00521').routes());
router.post('/workorders/activate', require('./benchmark_test_00522'));
router.use(require('./benchmark_test_00524').routes());
router.post('/donations/estimate/:id', require('./benchmark_test_00525'));
router.post('/menus/finalize', require('./benchmark_test_00527'));
router.post('/events/transfer', require('./benchmark_test_00528').transferEvents);
router.use('/contracts', require('./benchmark_test_00529').routes());
router.post('pauseFulfillments', '/fulfillments/pause', pauseFulfillmentsModule.pauseFulfillments);
router.post('archiveBadges', '/badges/archive', archiveBadgesModule.archiveBadges);
router.post('activateSeasons', '/seasons/activate', activateSeasonsModule.activateSeasons);
router.use('/refunds', require('./benchmark_test_00534').routes());
router.post('/quotes/reopen', require('./benchmark_test_00535').reopenQuotes);
router.post('/collections/cancel', require('./benchmark_test_00537'));
router.post('/payouts/schedule', require('./benchmark_test_00538').schedulePayouts);
router.post('unlockInvoices', '/invoices/unlock', unlockInvoicesModule.unlockInvoices);
router.post('priceInspections', '/inspections/price', priceInspections);
router.post('/reviews/schedule', require('./benchmark_test_00542').scheduleReviews);
router.post('/inspections/confirm', require('./benchmark_test_00543').confirmInspections);
router.use('/rewards', require('./benchmark_test_00545').routes());
router.post('trackPositions', '/positions/track', trackPositions);
router.post('/pickups/archive', require('./benchmark_test_00547').archivePickups);
router.use(require('./benchmark_test_00548').routes());
router.post('/workorders/finalize', require('./benchmark_test_00549').finalizeWorkorders);
router.post('/facilities/assign', require('./benchmark_test_00550'));
router.post('showExpenses', '/expenses/show', showExpensesModule.showExpenses);
router.post('storeShowExpenses', '/expenses/show/draft', showExpensesModule.storeShowExpenses);
router.post('/positions/notify', require('./benchmark_test_00552').notifyPositions);
router.use(require('./benchmark_test_00554').routes());
router.post('holdExpenses', '/expenses/hold', holdExpenses);
router.post('archiveRegistrations', '/registrations/archive', archiveRegistrationsModule.archiveRegistrations);
router.post('suspendPlans', '/plans/suspend', suspendPlans);
router.post('/portfolios/prioritize', require('./benchmark_test_00563'));
router.post('suspendPeriods', '/periods/suspend', suspendPeriods);
router.post('/menus/reschedule', require('./benchmark_test_00565'));
router.post('closeCollections', '/collections/close/:id', closeCollections);
router.use('/forecasts', require('./benchmark_test_00567').routes());
router.post('assignRosters', '/rosters/assign', assignRostersModule.assignRosters);
router.use(require('./benchmark_test_00569').routes());
router.post('/pledges/confirm', require('./benchmark_test_00570'));
router.post('/returns/confirm', require('./benchmark_test_00571'));
router.use('/seasons', require('./benchmark_test_00572').routes());
router.use(require('./benchmark_test_00573').routes());
router.post('holdStores', '/stores/hold', holdStoresModule.holdStores);
router.post('holdTimesheets', '/timesheets/hold', holdTimesheetsModule.holdTimesheets);
router.use(require('./benchmark_test_00577').routes());
router.use(require('./benchmark_test_00578').routes());
router.post('/payments/submit', require('./benchmark_test_00579').submitPayments);
router.post('cancelClinics', '/clinics/cancel', cancelClinics);
router.use(require('./benchmark_test_00581').routes());
router.post('/projects/list', require('./benchmark_test_00583').listProjects);
router.post('/tickets/split', require('./benchmark_test_00584').splitTickets);
router.post('confirmCoupons', '/coupons/confirm', confirmCoupons);
router.use(require('./benchmark_test_00586').routes());
router.post('/proposals/reconcile', require('./benchmark_test_00587'));
router.post('/inspections/hold', require('./benchmark_test_00588').holdInspections);
router.post('pricePayments', '/payments/price', pricePayments);
router.post('/payments/tally', require('./benchmark_test_00590').tallyPayments);
router.use('/payouts', require('./benchmark_test_00591').routes());
router.post('restoreAssets', '/assets/restore', restoreAssetsModule.restoreAssets);
router.use('/refunds', require('./benchmark_test_00594').routes());
router.use('/estimates', require('./benchmark_test_00595').routes());
router.use('/tasks', require('./benchmark_test_00596').routes());
router.use('/addresses', require('./benchmark_test_00597').routes());
router.use(require('./benchmark_test_00598').routes());
router.use(require('./benchmark_test_00599').routes());
router.post('holdTerms', '/terms/hold', holdTerms);
router.post('updateReservations', '/reservations/update', updateReservationsModule.updateReservations);
router.post('/accounts/show', require('./benchmark_test_00603'));
router.post('planWishlists', '/wishlists/plan', planWishlists);
router.post('trackVehicles', '/vehicles/track', trackVehiclesModule.trackVehicles);
router.post('/badges/reassign', require('./benchmark_test_00607').reassignBadges);
router.post('closeWarranties', '/warranties/close', closeWarrantiesModule.closeWarranties);
router.use('/deliveries', require('./benchmark_test_00609').routes());
router.post('/lots/reconcile', require('./benchmark_test_00611').reconcileLots);
router.post('/lots/reconcile/draft', require('./benchmark_test_00611').storeReconcileLots);
router.post('listClaims', '/claims/list', listClaimsModule.listClaims);
router.post('mergeLessons', '/lessons/merge', mergeLessonsModule.mergeLessons);
router.use(require('./benchmark_test_00615').routes());
router.use('/assets', require('./benchmark_test_00618').routes());
router.use(require('./benchmark_test_00619').routes());
router.post('/badges/approve', require('./benchmark_test_00620'));
router.post('mergeContacts', '/contacts/merge', mergeContacts);
router.post('/payouts/reconcile', require('./benchmark_test_00624'));
router.use(require('./benchmark_test_00625').routes());
router.post('batchCourses', '/courses/batch', batchCoursesModule.batchCourses);
router.post('/wishlists/publish', require('./benchmark_test_00627').publishWishlists);
router.use('/installments', require('./benchmark_test_00630').routes());
router.post('rankLoans', '/loans/rank', rankLoansModule.rankLoans);
router.use('/pickups', require('./benchmark_test_00632').routes());
router.post('/inspections/prioritize', require('./benchmark_test_00636').prioritizeInspections);
router.use('/invoices', require('./benchmark_test_00638').routes());
router.post('/channels/estimate', require('./benchmark_test_00639'));
router.post('/clinics/transfer/:id', require('./benchmark_test_00640').transferClinics);
router.post('confirmWarehouses', '/warehouses/confirm', confirmWarehousesModule.confirmWarehouses);
router.post('priceRewards', '/rewards/price', priceRewards);
router.post('/carts/reconcile', require('./benchmark_test_00644').reconcileCarts);
router.post('/ratings/extend', require('./benchmark_test_00646').extendRatings);
router.post('scheduleFulfillments', '/fulfillments/schedule', scheduleFulfillmentsModule.scheduleFulfillments);
router.post('storeScheduleFulfillments', '/fulfillments/schedule/draft', scheduleFulfillmentsModule.storeScheduleFulfillments);
router.post('lockFleets', '/fleets/lock', lockFleetsModule.lockFleets);
router.post('confirmListings', '/listings/confirm', confirmListings);
router.post('pinListings', '/listings/pin', pinListings);
router.use(require('./benchmark_test_00652').routes());
router.post('/quotes/prioritize', require('./benchmark_test_00653'));
router.post('createInstallments', '/installments/create', createInstallments);
router.post('confirmUnits', '/units/confirm', confirmUnits);
router.post('pauseClaims', '/claims/pause/:id', pauseClaimsModule.pauseClaims);
router.post('unlockAddresses', '/addresses/unlock/:id', unlockAddressesModule.unlockAddresses);
router.post('/articles/detail', require('./benchmark_test_00660'));
router.post('/trainings/reserve', require('./benchmark_test_00661'));
router.use(require('./benchmark_test_00663').routes());
router.post('rateReturns', '/returns/rate', rateReturns);
router.use('/vendors', require('./benchmark_test_00666').routes());
router.post('trackShifts', '/shifts/track', trackShifts);
router.post('listOrders', '/orders/list', listOrdersModule.listOrders);
router.post('reconcileQuotes', '/quotes/reconcile', reconcileQuotesModule.reconcileQuotes);
router.use(require('./benchmark_test_00671').routes());
router.use('/bids', require('./benchmark_test_00672').routes());
router.use(require('./benchmark_test_00674').routes());
router.use(require('./benchmark_test_00675').routes());
router.post('summarizeOrders', '/orders/summarize', summarizeOrdersModule.summarizeOrders);
router.use('/menus', require('./benchmark_test_00677').routes());
router.use(require('./benchmark_test_00678').routes());
router.post('reviewParcels', '/parcels/review/:id', reviewParcelsModule.reviewParcels);
router.use(require('./benchmark_test_00680').routes());
router.post('/carts/track', require('./benchmark_test_00681').trackCarts);
router.use('/allocations', require('./benchmark_test_00682').routes());
router.post('/terms/schedule', require('./benchmark_test_00683').scheduleTerms);
router.post('holdPayments', '/payments/hold', holdPayments);
router.post('storeHoldPayments', '/payments/hold/draft', storeHoldPayments);
router.use('/orders', require('./benchmark_test_00685').routes());
router.use('/lots', require('./benchmark_test_00686').routes());
router.post('/quotes/split', require('./benchmark_test_00687').splitQuotes);
router.use(require('./benchmark_test_00688').routes());
router.post('/tickets/review', require('./benchmark_test_00689').reviewTickets);
router.post('transferDevices', '/devices/transfer', transferDevices);
router.use(require('./benchmark_test_00691').routes());
router.use('/coupons', require('./benchmark_test_00692').routes());
router.use('/discounts', require('./benchmark_test_00693').routes());
router.use('/programs', require('./benchmark_test_00694').routes());
router.post('batchCampaigns', '/campaigns/batch', batchCampaigns);
router.post('/wishlists/reserve', require('./benchmark_test_00698').reserveWishlists);
router.post('pausePrescriptions', '/prescriptions/pause', pausePrescriptionsModule.pausePrescriptions);
router.post('duplicateTickets', '/tickets/duplicate', duplicateTicketsModule.duplicateTickets);
router.use('/ratings', require('./benchmark_test_00701').routes());
router.use('/trainings', require('./benchmark_test_00702').routes());
router.post('/wishlists/rank', require('./benchmark_test_00703'));
router.post('showMilestones', '/milestones/show', showMilestones);
router.post('/vouchers/transfer', require('./benchmark_test_00705').transferVouchers);
router.use('/seasons', require('./benchmark_test_00706').routes());
router.post('/programs/unlock/:id', require('./benchmark_test_00707').unlockPrograms);
router.post('batchLessons', '/lessons/batch', batchLessonsModule.batchLessons);
router.use(require('./benchmark_test_00710').routes());
router.post('/orders/track', require('./benchmark_test_00711').trackOrders);
router.post('planBenefits', '/benefits/plan', planBenefitsModule.planBenefits);
router.post('submitRatings', '/ratings/submit', submitRatingsModule.submitRatings);
router.use(require('./benchmark_test_00715').routes());
router.post('updateInvoices', '/invoices/update', updateInvoices);
router.post('/customers/settle', require('./benchmark_test_00718'));
router.use('/seasons', require('./benchmark_test_00719').routes());
router.use(require('./benchmark_test_00720').routes());
router.post('/segments/rate', require('./benchmark_test_00721').rateSegments);
router.post('/patients/suspend', require('./benchmark_test_00723'));
router.post('/patients/suspend/draft', require('./benchmark_test_00723').storeSuspendPatients);
router.use(require('./benchmark_test_00725').routes());
router.use(require('./benchmark_test_00726').routes());
router.use(require('./benchmark_test_00727').routes());
router.use(require('./benchmark_test_00729').routes());
router.post('approveWarehouses', '/warehouses/approve', approveWarehousesModule.approveWarehouses);
router.use(require('./benchmark_test_00731').routes());
router.post('trackCollections', '/collections/track', trackCollections);
router.use('/units', require('./benchmark_test_00734').routes());
router.post('/packages/review', require('./benchmark_test_00735').reviewPackages);
router.post('/discounts/resume', require('./benchmark_test_00737').resumeDiscounts);
router.post('/kits/pause', require('./benchmark_test_00738').pauseKits);
router.post('/vehicles/reschedule', require('./benchmark_test_00739').rescheduleVehicles);
router.post('reconcileBalances', '/balances/reconcile', reconcileBalances);
router.post('finalizeSubscriptions', '/subscriptions/finalize', finalizeSubscriptions);
router.post('confirmEvents', '/events/confirm', confirmEvents);
router.use('/itineraries', require('./benchmark_test_00743').routes());
router.post('suspendMemberships', '/memberships/suspend', suspendMembershipsModule.suspendMemberships);
router.use(require('./benchmark_test_00746').routes());
router.post('/parcels/reserve', require('./benchmark_test_00748').reserveParcels);
router.use('/wishlists', require('./benchmark_test_00749').routes());
router.use('/benefits', require('./benchmark_test_00750').routes());
router.post('planInstallments', '/installments/plan', planInstallmentsModule.planInstallments);
router.post('/stores/split', require('./benchmark_test_00753').splitStores);
router.post('/fleets/show', require('./benchmark_test_00755'));
router.post('/plans/reassign', require('./benchmark_test_00756'));
router.post('priceReservations', '/reservations/price', priceReservations);
router.post('rankListings', '/listings/rank', rankListingsModule.rankListings);
router.use('/jobs', require('./benchmark_test_00760').routes());
router.use('/shifts', require('./benchmark_test_00762').routes());
router.post('holdEnrollments', '/enrollments/hold', holdEnrollmentsModule.holdEnrollments);
router.post('storeHoldEnrollments', '/enrollments/hold/draft', holdEnrollmentsModule.storeHoldEnrollments);
router.use(require('./benchmark_test_00765').routes());
router.post('tallyForecasts', '/forecasts/tally', tallyForecastsModule.tallyForecasts);
router.post('scheduleDrivers', '/drivers/schedule', scheduleDriversModule.scheduleDrivers);
router.post('notifyTimesheets', '/timesheets/notify', notifyTimesheetsModule.notifyTimesheets);
router.use(require('./benchmark_test_00770').routes());
router.post('/projects/price', require('./benchmark_test_00771').priceProjects);
router.use('/quotes', require('./benchmark_test_00772').routes());
router.use('/memberships', require('./benchmark_test_00773').routes());
router.use(require('./benchmark_test_00774').routes());
router.use(require('./benchmark_test_00775').routes());
router.use('/inspections', require('./benchmark_test_00778').routes());
router.use('/receipts', require('./benchmark_test_00779').routes());
router.post('reassignPrograms', '/programs/reassign', reassignProgramsModule.reassignPrograms);
router.post('archivePayouts', '/payouts/archive', archivePayouts);
router.post('approveWarranties', '/warranties/approve', approveWarrantiesModule.approveWarranties);
router.use('/refunds', require('./benchmark_test_00783').routes());
router.use(require('./benchmark_test_00784').routes());
router.post('/credits/update', require('./benchmark_test_00786').updateCredits);
router.use(require('./benchmark_test_00787').routes());
router.use(require('./benchmark_test_00788').routes());
router.use(require('./benchmark_test_00789').routes());
router.use(require('./benchmark_test_00790').routes());
router.post('/reservations/track', require('./benchmark_test_00791').trackReservations);
router.post('/bookings/reopen', require('./benchmark_test_00793').reopenBookings);
router.use(require('./benchmark_test_00794').routes());
router.post('lockTrainings', '/trainings/lock', lockTrainings);
router.post('/segments/update', require('./benchmark_test_00796').updateSegments);
router.post('reviewLots', '/lots/review/:id', reviewLots);
router.use('/seasons', require('./benchmark_test_00799').routes());
router.post('/rentals/publish', require('./benchmark_test_00801'));
router.post('/rentals/publish/draft', require('./benchmark_test_00801').storePublishRentals);
router.use('/channels', require('./benchmark_test_00803').routes());
router.use(require('./benchmark_test_00804').routes());
router.use('/bids', require('./benchmark_test_00805').routes());
router.use('/shifts', require('./benchmark_test_00806').routes());
router.post('/patients/activate', require('./benchmark_test_00807').activatePatients);
router.use(require('./benchmark_test_00808').routes());
router.post('tallyWarranties', '/warranties/tally/:id', tallyWarranties);
router.use(require('./benchmark_test_00811').routes());
router.post('splitShifts', '/shifts/split', splitShifts);
router.post('/drivers/plan', require('./benchmark_test_00813').planDrivers);
router.post('/registrations/reconcile', require('./benchmark_test_00814'));
router.use(require('./benchmark_test_00815').routes());
router.use('/addresses', require('./benchmark_test_00816').routes());
router.use('/grants', require('./benchmark_test_00817').routes());
router.post('estimateRatings', '/ratings/estimate/:id', estimateRatingsModule.estimateRatings);
router.post('reopenCollections', '/collections/reopen', reopenCollections);
router.post('createPartners', '/partners/create', createPartners);
router.post('notifyDeposits', '/deposits/notify', notifyDepositsModule.notifyDeposits);
router.post('mergeSubscriptions', '/subscriptions/merge', mergeSubscriptions);
router.post('prioritizePrescriptions', '/prescriptions/prioritize', prioritizePrescriptions);
router.post('approveAssets', '/assets/approve/:id', approveAssetsModule.approveAssets);
router.post('/positions/close', require('./benchmark_test_00826'));
router.post('showSurveys', '/surveys/show', showSurveys);
const routeTable = [
  { path: '/locations/pin', handler: pinLocationsModule.pinLocations },
  { path: '/deposits/price', handler: priceDepositsModule.priceDeposits },
  { path: '/batches/update', handler: updateBatchesModule.updateBatches },
  { path: '/grants/approve', handler: approveGrantsModule.approveGrants },
  { path: '/badges/suspend/:id', handler: suspendBadgesModule.suspendBadges },
  { path: '/customers/track', handler: trackCustomersModule.trackCustomers },
  { path: '/invoices/track/:id', handler: trackInvoicesModule.trackInvoices },
  { path: '/ratings/transfer', handler: transferRatingsModule.transferRatings },
  { path: '/purchases/merge', handler: mergePurchasesModule.mergePurchases },
  { path: '/reviews/detail', handler: detailReviewsModule.detailReviews },
  { path: '/surveys/schedule', handler: scheduleSurveysModule.scheduleSurveys },
  { path: '/orders/reassign', handler: reassignOrdersModule.reassignOrders },
  { path: '/reservations/reassign', handler: reassignReservationsModule.reassignReservations },
  { path: '/devices/create', handler: createDevicesModule.createDevices },
  { path: '/bids/track', handler: trackBidsModule.trackBids },
  { path: '/proposals/schedule/:id', handler: scheduleProposalsModule.scheduleProposals },
  { path: '/teams/summarize', handler: summarizeTeamsModule.summarizeTeams },
  { path: '/pledges/hold', handler: holdPledgesModule.holdPledges },
  { path: '/loans/transfer', handler: transferLoansModule.transferLoans },
  { path: '/channels/close', handler: closeChannelsModule.closeChannels },
  { path: '/loans/reassign', handler: reassignLoansModule.reassignLoans },
  { path: '/payments/show', handler: showPaymentsModule.showPayments },
  { path: '/devices/split', handler: splitDevicesModule.splitDevices },
  { path: '/channels/review', handler: reviewChannelsModule.reviewChannels },
  { path: '/orders/reserve', handler: reserveOrdersModule.reserveOrders },
  { path: '/loans/extend', handler: extendLoansModule.extendLoans },
  { path: '/courses/tally', handler: tallyCoursesModule.tallyCourses },
  { path: '/subscriptions/split', handler: splitSubscriptionsModule.splitSubscriptions },
  { path: '/refunds/finalize', handler: finalizeRefundsModule.finalizeRefunds },
  { path: '/positions/transfer', handler: transferPositionsModule.transferPositions },
  { path: '/partners/rank', handler: rankPartnersModule.rankPartners },
  { path: '/fulfillments/hold', handler: holdFulfillmentsModule.holdFulfillments },
  { path: '/fulfillments/hold/draft', handler: holdFulfillmentsModule.storeHoldFulfillments },
  { path: '/donations/rate', handler: rateDonationsModule.rateDonations },
  { path: '/donations/rate/draft', handler: rateDonationsModule.storeRateDonations },
  { path: '/badges/lock', handler: lockBadgesModule.lockBadges },
  { path: '/wishlists/show', handler: showWishlistsModule.showWishlists },
  { path: '/expenses/prioritize', handler: prioritizeExpensesModule.prioritizeExpenses },
  { path: '/units/update/:id', handler: updateUnitsModule.updateUnits },
  { path: '/portfolios/finalize', handler: finalizePortfoliosModule.finalizePortfolios },
  { path: '/fulfillments/merge', handler: mergeFulfillmentsModule.mergeFulfillments },
  { path: '/memberships/publish', handler: publishMembershipsModule.publishMemberships },
  { path: '/leases/reconcile', handler: reconcileLeasesModule.reconcileLeases },
  { path: '/projects/extend', handler: extendProjectsModule.extendProjects },
  { path: '/balances/reassign', handler: reassignBalancesModule.reassignBalances },
  { path: '/tenants/finalize', handler: finalizeTenantsModule.finalizeTenants },
  { path: '/payments/archive', handler: archivePaymentsModule.archivePayments },
  { path: '/donations/batch', handler: batchDonationsModule.batchDonations },
  { path: '/periods/submit', handler: submitPeriodsModule.submitPeriods },
  { path: '/vehicles/lock', handler: lockVehiclesModule.lockVehicles },
  { path: '/coupons/update/:id', handler: updateCouponsModule.updateCoupons },
  { path: '/rosters/close', handler: closeRostersModule.closeRosters },
  { path: '/rosters/close/draft', handler: closeRostersModule.storeCloseRosters },
  { path: '/carts/estimate', handler: estimateCartsModule.estimateCarts },
  { path: '/accounts/reschedule', handler: rescheduleAccountsModule.rescheduleAccounts },
  { path: '/subscriptions/prioritize', handler: prioritizeSubscriptionsModule.prioritizeSubscriptions },
  { path: '/rewards/show', handler: showRewardsModule.showRewards },
  { path: '/suppliers/detail', handler: detailSuppliersModule.detailSuppliers },
  { path: '/tickets/merge', handler: mergeTicketsModule.mergeTickets },
  { path: '/rewards/notify', handler: notifyRewardsModule.notifyRewards },
  { path: '/purchases/update', handler: updatePurchasesModule.updatePurchases },
  { path: '/expenses/estimate', handler: estimateExpensesModule.estimateExpenses },
  { path: '/rentals/rate', handler: rateRentalsModule.rateRentals },
  { path: '/budgets/detail', handler: detailBudgetsModule.detailBudgets },
  { path: '/devices/review', handler: reviewDevicesModule.reviewDevices },
  { path: '/subscriptions/transfer', handler: transferSubscriptionsModule.transferSubscriptions },
  { path: '/subscriptions/transfer/draft', handler: transferSubscriptionsModule.storeTransferSubscriptions },
  { path: '/categories/reconcile', handler: reconcileCategoriesModule.reconcileCategories },
  { path: '/tickets/price', handler: priceTicketsModule.priceTickets },
  { path: '/shifts/show', handler: showShiftsModule.showShifts },
  { path: '/seasons/settle/:id', handler: settleSeasonsModule.settleSeasons },
  { path: '/leads/assign', handler: assignLeadsModule.assignLeads },
  { path: '/customers/prioritize', handler: prioritizeCustomersModule.prioritizeCustomers },
  { path: '/campaigns/cancel', handler: cancelCampaignsModule.cancelCampaigns },
  { path: '/allocations/reschedule', handler: rescheduleAllocationsModule.rescheduleAllocations },
  { path: '/warehouses/pin', handler: pinWarehousesModule.pinWarehouses },
  { path: '/timesheets/merge', handler: mergeTimesheetsModule.mergeTimesheets },
  { path: '/promotions/reschedule', handler: reschedulePromotionsModule.reschedulePromotions },
  { path: '/shifts/estimate', handler: estimateShiftsModule.estimateShifts },
  { path: '/transfers/suspend', handler: suspendTransfersModule.suspendTransfers },
  { path: '/claims/rank', handler: rankClaimsModule.rankClaims },
  { path: '/orders/transfer', handler: transferOrdersModule.transferOrders },
  { path: '/prices/notify', handler: notifyPricesModule.notifyPrices },
  { path: '/returns/rank', handler: rankReturnsModule.rankReturns },
  { path: '/customers/show', handler: showCustomersModule.showCustomers },
  { path: '/promotions/reassign', handler: reassignPromotionsModule.reassignPromotions },
  { path: '/seasons/approve', handler: approveSeasonsModule.approveSeasons },
  { path: '/itineraries/price', handler: priceItinerariesModule.priceItineraries },
  { path: '/trainings/reschedule', handler: rescheduleTrainingsModule.rescheduleTrainings },
  { path: '/pickups/batch', handler: batchPickupsModule.batchPickups },
  { path: '/grants/activate', handler: activateGrantsModule.activateGrants },
  { path: '/terms/batch', handler: batchTermsModule.batchTerms },
  { path: '/events/pause', handler: pauseEventsModule.pauseEvents },
  { path: '/tickets/batch', handler: batchTicketsModule.batchTickets },
  { path: '/bids/reopen', handler: reopenBidsModule.reopenBids },
  { path: '/contacts/archive', handler: archiveContactsModule.archiveContacts },
  { path: '/budgets/suspend', handler: suspendBudgetsModule.suspendBudgets },
  { path: '/facilities/reopen', handler: reopenFacilitiesModule.reopenFacilities },
  { path: '/contacts/finalize', handler: finalizeContactsModule.finalizeContacts },
  { path: '/tenants/update', handler: updateTenantsModule.updateTenants },
  { path: '/estimates/tally', handler: tallyEstimatesModule.tallyEstimates },
  { path: '/rentals/activate', handler: activateRentalsModule.activateRentals },
  { path: '/visits/pin', handler: pinVisitsModule.pinVisits },
  { path: '/campaigns/reserve', handler: reserveCampaignsModule.reserveCampaigns },
  { path: '/invoices/hold', handler: holdInvoicesModule.holdInvoices },
  { path: '/parcels/price', handler: priceParcelsModule.priceParcels },
  { path: '/accounts/batch', handler: batchAccountsModule.batchAccounts },
  { path: '/deliveries/split/:id', handler: splitDeliveriesModule.splitDeliveries },
  { path: '/registrations/track', handler: trackRegistrationsModule.trackRegistrations },
  { path: '/segments/notify', handler: notifySegmentsModule.notifySegments },
  { path: '/visits/show', handler: showVisitsModule.showVisits },
  { path: '/invoices/cancel/:id', handler: cancelInvoicesModule.cancelInvoices },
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
