const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const session = require('koa-session');
const { summarizeContacts } = require('./benchmark_test_00001');
const prioritizeExpensesModule = require('./benchmark_test_00016');
const archivePeriodsModule = require('./benchmark_test_00026');
const transferDonationsModule = require('./benchmark_test_00030');
const notifyPaymentsModule = require('./benchmark_test_00031');
const trackPackagesModule = require('./benchmark_test_00032');
const { suspendCollections } = require('./benchmark_test_00036');
const suspendTeamsModule = require('./benchmark_test_00039');
const { archiveDonations } = require('./benchmark_test_00040');
const listJobsModule = require('./benchmark_test_00044');
const { estimateParcels } = require('./benchmark_test_00047');
const finalizeAccountsModule = require('./benchmark_test_00051');
const scheduleToursModule = require('./benchmark_test_00053');
const duplicateVehiclesModule = require('./benchmark_test_00054');
const listRewardsModule = require('./benchmark_test_00055');
const { reserveLeads } = require('./benchmark_test_00057');
const { reviewLoans } = require('./benchmark_test_00059');
const { publishFacilities } = require('./benchmark_test_00060');
const showTasksModule = require('./benchmark_test_00064');
const reconcileCollectionsModule = require('./benchmark_test_00066');
const restoreTrainingsModule = require('./benchmark_test_00068');
const { scheduleJobs } = require('./benchmark_test_00073');
const listPartnersModule = require('./benchmark_test_00077');
const { notifySurveys } = require('./benchmark_test_00080');
const { publishAssets } = require('./benchmark_test_00085');
const trackTeamsModule = require('./benchmark_test_00086');
const { cancelLeads } = require('./benchmark_test_00090');
const activateParcelsModule = require('./benchmark_test_00091');
const mergeMenusModule = require('./benchmark_test_00095');
const holdPackagesModule = require('./benchmark_test_00096');
const detailReceiptsModule = require('./benchmark_test_00099');
const splitPlansModule = require('./benchmark_test_00100');
const { restoreDepartments } = require('./benchmark_test_00103');
const { batchTeams } = require('./benchmark_test_00104');
const { pinSurveys } = require('./benchmark_test_00107');
const prioritizeShiftsModule = require('./benchmark_test_00108');
const summarizeVouchersModule = require('./benchmark_test_00112');
const { reconcileAllocations } = require('./benchmark_test_00124');
const createUnitsModule = require('./benchmark_test_00125');
const { pauseShifts } = require('./benchmark_test_00126');
const createFleetsModule = require('./benchmark_test_00127');
const assignSegmentsModule = require('./benchmark_test_00128');
const confirmPatientsModule = require('./benchmark_test_00131');
const createWorkordersModule = require('./benchmark_test_00133');
const extendFacilitiesModule = require('./benchmark_test_00134');
const batchShiftsModule = require('./benchmark_test_00135');
const priceWorkordersModule = require('./benchmark_test_00136');
const { archiveTerms } = require('./benchmark_test_00137');
const { showPayments } = require('./benchmark_test_00139');
const pinShipmentsModule = require('./benchmark_test_00140');
const { archivePatients } = require('./benchmark_test_00147');
const { confirmVendors } = require('./benchmark_test_00155');
const transferBookingsModule = require('./benchmark_test_00157');
const duplicateDeliveriesModule = require('./benchmark_test_00163');
const closeCustomersModule = require('./benchmark_test_00164');
const unlockBidsModule = require('./benchmark_test_00165');
const reserveStoresModule = require('./benchmark_test_00167');
const settleWishlistsModule = require('./benchmark_test_00170');
const { splitPrescriptions } = require('./benchmark_test_00172');
const updateLotsModule = require('./benchmark_test_00176');
const { rateEvents } = require('./benchmark_test_00177');
const rateKitsModule = require('./benchmark_test_00181');
const { trackCredits } = require('./benchmark_test_00185');
const { reassignChannels } = require('./benchmark_test_00187');
const cancelFleetsModule = require('./benchmark_test_00189');
const rankTimesheetsModule = require('./benchmark_test_00197');
const duplicateCollectionsModule = require('./benchmark_test_00203');
const { approveInvoices } = require('./benchmark_test_00204');
const { extendBalances } = require('./benchmark_test_00209');
const cancelCreditsModule = require('./benchmark_test_00210');
const reconcileProjectsModule = require('./benchmark_test_00211');
const { closeExpenses } = require('./benchmark_test_00214');
const { detailWarranties } = require('./benchmark_test_00215');
const { estimateShipments } = require('./benchmark_test_00219');
const { detailCollections } = require('./benchmark_test_00220');
const { duplicatePartners } = require('./benchmark_test_00221');
const settlePositionsModule = require('./benchmark_test_00223');
const { suspendBalances } = require('./benchmark_test_00226');
const { publishWorkorders, storePublishWorkorders } = require('./benchmark_test_00229');
const holdEnrollmentsModule = require('./benchmark_test_00230');
const reopenInspectionsModule = require('./benchmark_test_00234');
const reserveToursModule = require('./benchmark_test_00240');
const settleTicketsModule = require('./benchmark_test_00241');
const reserveProductsModule = require('./benchmark_test_00244');
const { archiveFleets } = require('./benchmark_test_00249');
const submitTasksModule = require('./benchmark_test_00250');
const { pauseReviews } = require('./benchmark_test_00253');
const { submitLots, storeSubmitLots } = require('./benchmark_test_00255');
const { reopenAgreements } = require('./benchmark_test_00256');
const { submitBatches } = require('./benchmark_test_00257');
const createBudgetsModule = require('./benchmark_test_00265');
const tallyGuestsModule = require('./benchmark_test_00266');
const publishShipmentsModule = require('./benchmark_test_00269');
const batchPrescriptionsModule = require('./benchmark_test_00274');
const archiveSubscriptionsModule = require('./benchmark_test_00275');
const tallyCampaignsModule = require('./benchmark_test_00277');
const notifyLoansModule = require('./benchmark_test_00278');
const splitSurveysModule = require('./benchmark_test_00282');
const suspendCouponsModule = require('./benchmark_test_00286');
const reopenBatchesModule = require('./benchmark_test_00289');
const mergeRewardsModule = require('./benchmark_test_00292');
const { rescheduleSeasons } = require('./benchmark_test_00293');
const publishDonationsModule = require('./benchmark_test_00296');
const priceDepositsModule = require('./benchmark_test_00298');
const archiveRefundsModule = require('./benchmark_test_00305');
const planTimesheetsModule = require('./benchmark_test_00307');
const lockPickupsModule = require('./benchmark_test_00309');
const approvePricesModule = require('./benchmark_test_00312');
const unlockSegmentsModule = require('./benchmark_test_00313');
const priceProposalsModule = require('./benchmark_test_00317');
const { summarizeBranches } = require('./benchmark_test_00323');
const prioritizeCoursesModule = require('./benchmark_test_00324');
const mergeSeasonsModule = require('./benchmark_test_00331');
const { reconcileEnrollments } = require('./benchmark_test_00337');
const { reviewContracts } = require('./benchmark_test_00339');
const transferBadgesModule = require('./benchmark_test_00348');
const { submitMemberships } = require('./benchmark_test_00352');
const { splitBenefits } = require('./benchmark_test_00353');
const mergeCampaignsModule = require('./benchmark_test_00356');
const { tallyInspections } = require('./benchmark_test_00358');
const finalizePaymentsModule = require('./benchmark_test_00361');
const reserveContactsModule = require('./benchmark_test_00362');
const reserveGuestsModule = require('./benchmark_test_00363');
const { lockCourses } = require('./benchmark_test_00365');
const rescheduleVendorsModule = require('./benchmark_test_00368');
const publishTripsModule = require('./benchmark_test_00369');
const tallyBalancesModule = require('./benchmark_test_00370');
const { unlockVehicles } = require('./benchmark_test_00372');
const { closeChannels } = require('./benchmark_test_00373');
const approveCustomersModule = require('./benchmark_test_00376');
const restoreLessonsModule = require('./benchmark_test_00377');
const prioritizeUnitsModule = require('./benchmark_test_00378');
const transferPrescriptionsModule = require('./benchmark_test_00381');
const { reservePayments } = require('./benchmark_test_00385');
const listPatientsModule = require('./benchmark_test_00386');
const duplicateDevicesModule = require('./benchmark_test_00387');
const estimateContractsModule = require('./benchmark_test_00388');
const { extendBranches } = require('./benchmark_test_00391');
const reconcileRefundsModule = require('./benchmark_test_00395');
const rescheduleCustomersModule = require('./benchmark_test_00399');
const { settleReservations } = require('./benchmark_test_00402');
const restoreLeasesModule = require('./benchmark_test_00407');
const archiveItinerariesModule = require('./benchmark_test_00410');
const extendMenusModule = require('./benchmark_test_00411');
const batchRegistrationsModule = require('./benchmark_test_00414');
const batchClaimsModule = require('./benchmark_test_00415');
const tallyBranchesModule = require('./benchmark_test_00417');
const { archivePlans } = require('./benchmark_test_00420');
const { confirmAssets } = require('./benchmark_test_00421');
const finalizeParcelsModule = require('./benchmark_test_00422');
const transferProductsModule = require('./benchmark_test_00424');
const splitTeamsModule = require('./benchmark_test_00425');
const pauseBenefitsModule = require('./benchmark_test_00426');
const confirmProposalsModule = require('./benchmark_test_00429');
const restoreSubscriptionsModule = require('./benchmark_test_00436');
const approveEstimatesModule = require('./benchmark_test_00439');
const { createWishlists } = require('./benchmark_test_00440');
const rescheduleRegistrationsModule = require('./benchmark_test_00441');
const rankCouponsModule = require('./benchmark_test_00443');
const { submitPledges } = require('./benchmark_test_00444');
const { priceDrivers } = require('./benchmark_test_00445');
const confirmEstimatesModule = require('./benchmark_test_00448');
const { confirmDrivers } = require('./benchmark_test_00449');
const pinBatchesModule = require('./benchmark_test_00450');
const submitArticlesModule = require('./benchmark_test_00456');
const transferLeasesModule = require('./benchmark_test_00457');
const estimateEnrollmentsModule = require('./benchmark_test_00461');
const rescheduleInstallmentsModule = require('./benchmark_test_00471');
const duplicateBadgesModule = require('./benchmark_test_00472');
const scheduleSurveysModule = require('./benchmark_test_00475');
const { reassignWarranties } = require('./benchmark_test_00490');
const approveDonationsModule = require('./benchmark_test_00493');
const { confirmWorkorders, storeConfirmWorkorders } = require('./benchmark_test_00494');
const detailDeliveriesModule = require('./benchmark_test_00495');
const createWarehousesModule = require('./benchmark_test_00500');
const submitExpensesModule = require('./benchmark_test_00502');
const { assignPrices, storeAssignPrices } = require('./benchmark_test_00504');
const { resumeRosters } = require('./benchmark_test_00507');
const mergeRostersModule = require('./benchmark_test_00510');
const duplicateDepositsModule = require('./benchmark_test_00520');
const showAccountsModule = require('./benchmark_test_00524');
const tallyInstallmentsModule = require('./benchmark_test_00526');
const restoreSuppliersModule = require('./benchmark_test_00528');
const settleInstallmentsModule = require('./benchmark_test_00532');
const priceBatchesModule = require('./benchmark_test_00534');
const { mergeAgreements, storeMergeAgreements } = require('./benchmark_test_00536');
const suspendPlansModule = require('./benchmark_test_00539');
const { restoreBadges } = require('./benchmark_test_00541');
const { finalizeVenues } = require('./benchmark_test_00543');
const tallySuppliersModule = require('./benchmark_test_00547');
const pinMembershipsModule = require('./benchmark_test_00550');
const finalizeMenusModule = require('./benchmark_test_00553');
const { notifyCarts } = require('./benchmark_test_00555');
const reserveCouponsModule = require('./benchmark_test_00556');
const { rescheduleBenefits, storeRescheduleBenefits } = require('./benchmark_test_00559');
const publishChannelsModule = require('./benchmark_test_00566');
const reviewBenefitsModule = require('./benchmark_test_00567');
const tallyReturnsModule = require('./benchmark_test_00568');
const extendPortfoliosModule = require('./benchmark_test_00573');
const { createMemberships } = require('./benchmark_test_00574');
const { assignMemberships } = require('./benchmark_test_00575');
const { restoreCustomers } = require('./benchmark_test_00577');
const { pinBudgets } = require('./benchmark_test_00580');
const duplicateGrantsModule = require('./benchmark_test_00582');
const { reviewTrainings } = require('./benchmark_test_00584');
const settleRentalsModule = require('./benchmark_test_00586');
const duplicateWorkordersModule = require('./benchmark_test_00587');
const listVisitsModule = require('./benchmark_test_00589');
const reassignForecastsModule = require('./benchmark_test_00592');
const submitUnitsModule = require('./benchmark_test_00593');
const lockRefundsModule = require('./benchmark_test_00600');
const listPackagesModule = require('./benchmark_test_00612');
const mergePickupsModule = require('./benchmark_test_00614');
const createBenefitsModule = require('./benchmark_test_00617');
const { reviewLots } = require('./benchmark_test_00619');
const reconcileBatchesModule = require('./benchmark_test_00621');
const cancelJobsModule = require('./benchmark_test_00628');
const rescheduleDonationsModule = require('./benchmark_test_00631');
const { updateCourses } = require('./benchmark_test_00633');
const mergeSuppliersModule = require('./benchmark_test_00636');
const planPackagesModule = require('./benchmark_test_00637');
const reopenTenantsModule = require('./benchmark_test_00642');
const duplicateEnrollmentsModule = require('./benchmark_test_00644');
const { pausePatients } = require('./benchmark_test_00645');
const updatePromotionsModule = require('./benchmark_test_00647');
const submitTermsModule = require('./benchmark_test_00648');
const transferCouponsModule = require('./benchmark_test_00649');
const cancelDepartmentsModule = require('./benchmark_test_00650');
const { showListings } = require('./benchmark_test_00653');
const archiveBenefitsModule = require('./benchmark_test_00656');
const { summarizeDiscounts, storeSummarizeDiscounts } = require('./benchmark_test_00658');
const createRentalsModule = require('./benchmark_test_00663');
const { confirmPayouts } = require('./benchmark_test_00664');
const { finalizeLots } = require('./benchmark_test_00666');
const createArticlesModule = require('./benchmark_test_00667');
const tallyListingsModule = require('./benchmark_test_00668');
const { archiveUnits } = require('./benchmark_test_00672');
const { extendMilestones } = require('./benchmark_test_00673');
const mergeAppointmentsModule = require('./benchmark_test_00676');
const { confirmVehicles } = require('./benchmark_test_00679');
const planSurveysModule = require('./benchmark_test_00681');
const rankVenuesModule = require('./benchmark_test_00683');
const reopenAddressesModule = require('./benchmark_test_00687');
const assignClinicsModule = require('./benchmark_test_00688');
const { notifyVenues, storeNotifyVenues } = require('./benchmark_test_00690');
const { rescheduleQuotes } = require('./benchmark_test_00700');
const { submitCarts } = require('./benchmark_test_00702');
const { duplicateAccounts } = require('./benchmark_test_00704');
const { updateTenants } = require('./benchmark_test_00707');
const submitLoansModule = require('./benchmark_test_00711');
const { tallyRegistrations } = require('./benchmark_test_00716');
const resumeClinicsModule = require('./benchmark_test_00724');
const scheduleBookingsModule = require('./benchmark_test_00725');
const { reviewRegistrations } = require('./benchmark_test_00729');
const showBatchesModule = require('./benchmark_test_00733');
const { restoreRefunds } = require('./benchmark_test_00734');
const notifyFacilitiesModule = require('./benchmark_test_00735');
const scheduleWarrantiesModule = require('./benchmark_test_00739');
const restoreSeasonsModule = require('./benchmark_test_00744');
const { unlockBalances } = require('./benchmark_test_00745');
const { unlockDispatches, storeUnlockDispatches } = require('./benchmark_test_00747');
const reconcileDevicesModule = require('./benchmark_test_00751');
const { summarizeLessons } = require('./benchmark_test_00752');
const mergePeriodsModule = require('./benchmark_test_00761');
const createLessonsModule = require('./benchmark_test_00762');
const prioritizeForecastsModule = require('./benchmark_test_00763');
const archiveVouchersModule = require('./benchmark_test_00766');
const pauseAllocationsModule = require('./benchmark_test_00767');
const tallyPledgesModule = require('./benchmark_test_00775');
const { trackBalances } = require('./benchmark_test_00777');
const suspendLessonsModule = require('./benchmark_test_00778');
const scheduleTeamsModule = require('./benchmark_test_00779');
const { listLocations } = require('./benchmark_test_00781');
const restorePackagesModule = require('./benchmark_test_00782');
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
router.post('summarizeContacts', '/contacts/summarize', summarizeContacts);
router.post('/grants/show', require('./benchmark_test_00002').showGrants);
router.use('/tours', require('./benchmark_test_00004').routes());
router.post('/registrations/plan', require('./benchmark_test_00005'));
router.post('/teams/publish', require('./benchmark_test_00007'));
router.use('/tasks', require('./benchmark_test_00009').routes());
router.post('/deliveries/hold', require('./benchmark_test_00011').holdDeliveries);
router.post('/deliveries/hold/draft', require('./benchmark_test_00011').storeHoldDeliveries);
router.post('/departments/duplicate', require('./benchmark_test_00012'));
router.use('/enrollments', require('./benchmark_test_00013').routes());
router.post('prioritizeExpenses', '/expenses/prioritize', prioritizeExpensesModule.prioritizeExpenses);
router.post('/assets/assign', require('./benchmark_test_00017').assignAssets);
router.post('/locations/estimate', require('./benchmark_test_00019').estimateLocations);
router.use('/refunds', require('./benchmark_test_00020').routes());
router.post('/rentals/review', require('./benchmark_test_00021').reviewRentals);
router.post('/contacts/review', require('./benchmark_test_00022').reviewContacts);
router.post('/partners/suspend', require('./benchmark_test_00027').suspendPartners);
router.use('/departments', require('./benchmark_test_00028').routes());
router.post('/products/suspend/:id', require('./benchmark_test_00029').suspendProducts);
router.post('/quotes/price', require('./benchmark_test_00034'));
router.use('/prescriptions', require('./benchmark_test_00035').routes());
router.post('suspendCollections', '/collections/suspend', suspendCollections);
router.post('/courses/tally', require('./benchmark_test_00037'));
router.use(require('./benchmark_test_00038').routes());
router.post('archiveDonations', '/donations/archive', archiveDonations);
router.use('/transfers', require('./benchmark_test_00042').routes());
router.post('/bids/batch/:id', require('./benchmark_test_00043'));
router.post('listJobs', '/jobs/list', listJobsModule.listJobs);
router.post('estimateParcels', '/parcels/estimate', estimateParcels);
router.post('/units/batch', require('./benchmark_test_00048').batchUnits);
router.use('/discounts', require('./benchmark_test_00049').routes());
router.use('/packages', require('./benchmark_test_00050').routes());
router.post('/departments/settle', require('./benchmark_test_00052').settleDepartments);
router.post('/leads/suspend', require('./benchmark_test_00056'));
router.post('reserveLeads', '/leads/reserve', reserveLeads);
router.post('reviewLoans', '/loans/review', reviewLoans);
router.post('publishFacilities', '/facilities/publish', publishFacilities);
router.post('/warranties/confirm', require('./benchmark_test_00061'));
router.post('/plans/track', require('./benchmark_test_00062'));
router.post('showTasks', '/tasks/show', showTasksModule.showTasks);
router.use(require('./benchmark_test_00065').routes());
router.use('/lots', require('./benchmark_test_00067').routes());
router.post('restoreTrainings', '/trainings/restore', restoreTrainingsModule.restoreTrainings);
router.use('/leases', require('./benchmark_test_00070').routes());
router.post('/events/archive', require('./benchmark_test_00071').archiveEvents);
router.use('/portfolios', require('./benchmark_test_00072').routes());
router.post('scheduleJobs', '/jobs/schedule', scheduleJobs);
router.use('/discounts', require('./benchmark_test_00074').routes());
router.use('/fleets', require('./benchmark_test_00075').routes());
router.post('/leads/publish/:id', require('./benchmark_test_00076').publishLeads);
router.use('/warranties', require('./benchmark_test_00078').routes());
router.use('/segments', require('./benchmark_test_00079').routes());
router.post('notifySurveys', '/surveys/notify', notifySurveys);
router.use('/accounts', require('./benchmark_test_00082').routes());
router.use('/discounts', require('./benchmark_test_00083').routes());
router.post('/vehicles/reconcile', require('./benchmark_test_00084'));
router.post('publishAssets', '/assets/publish', publishAssets);
router.post('trackTeams', '/teams/track', trackTeamsModule.trackTeams);
router.use('/tours', require('./benchmark_test_00087').routes());
router.use(require('./benchmark_test_00088').routes());
router.use(require('./benchmark_test_00089').routes());
router.post('cancelLeads', '/leads/cancel', cancelLeads);
router.post('/milestones/split', require('./benchmark_test_00092').splitMilestones);
router.post('mergeMenus', '/menus/merge', mergeMenusModule.mergeMenus);
router.post('/stores/archive', require('./benchmark_test_00097'));
router.use('/benefits', require('./benchmark_test_00098').routes());
router.post('detailReceipts', '/receipts/detail', detailReceiptsModule.detailReceipts);
router.use('/addresses', require('./benchmark_test_00101').routes());
router.use('/plans', require('./benchmark_test_00102').routes());
router.post('restoreDepartments', '/departments/restore', restoreDepartments);
router.post('batchTeams', '/teams/batch', batchTeams);
router.post('/workorders/rate', require('./benchmark_test_00106'));
router.post('pinSurveys', '/surveys/pin', pinSurveys);
router.use('/devices', require('./benchmark_test_00109').routes());
router.use(require('./benchmark_test_00111').routes());
router.post('summarizeVouchers', '/vouchers/summarize', summarizeVouchersModule.summarizeVouchers);
router.use('/wishlists', require('./benchmark_test_00113').routes());
router.post('/dispatches/reopen', require('./benchmark_test_00115').reopenDispatches);
router.use(require('./benchmark_test_00116').routes());
router.use('/returns', require('./benchmark_test_00117').routes());
router.use('/purchases', require('./benchmark_test_00118').routes());
router.use('/guests', require('./benchmark_test_00119').routes());
router.post('/visits/reschedule', require('./benchmark_test_00121'));
router.use(require('./benchmark_test_00122').routes());
router.use(require('./benchmark_test_00123').routes());
router.post('reconcileAllocations', '/allocations/reconcile', reconcileAllocations);
router.post('createUnits', '/units/create', createUnitsModule.createUnits);
router.post('pauseShifts', '/shifts/pause', pauseShifts);
router.post('/contracts/detail', require('./benchmark_test_00129'));
router.use('/periods', require('./benchmark_test_00130').routes());
router.post('confirmPatients', '/patients/confirm', confirmPatientsModule.confirmPatients);
router.use('/assets', require('./benchmark_test_00132').routes());
router.post('extendFacilities', '/facilities/extend', extendFacilitiesModule.extendFacilities);
router.post('priceWorkorders', '/workorders/price', priceWorkordersModule.priceWorkorders);
router.post('archiveTerms', '/terms/archive', archiveTerms);
router.post('showPayments', '/payments/show', showPayments);
router.post('/workorders/approve', require('./benchmark_test_00141'));
router.use(require('./benchmark_test_00142').routes());
router.post('/drivers/prioritize', require('./benchmark_test_00143'));
router.use('/tickets', require('./benchmark_test_00144').routes());
router.post('/jobs/prioritize', require('./benchmark_test_00145'));
router.use(require('./benchmark_test_00146').routes());
router.post('archivePatients', '/patients/archive', archivePatients);
router.use(require('./benchmark_test_00148').routes());
router.post('/claims/approve', require('./benchmark_test_00149'));
router.post('/promotions/merge', require('./benchmark_test_00151'));
router.use(require('./benchmark_test_00152').routes());
router.use(require('./benchmark_test_00153').routes());
router.use('/visits', require('./benchmark_test_00154').routes());
router.post('confirmVendors', '/vendors/confirm', confirmVendors);
router.post('/contacts/update', require('./benchmark_test_00156').updateContacts);
router.post('transferBookings', '/bookings/transfer', transferBookingsModule.transferBookings);
router.post('/invoices/suspend', require('./benchmark_test_00159'));
router.post('/rentals/publish', require('./benchmark_test_00160').publishRentals);
router.post('/wishlists/hold', require('./benchmark_test_00161'));
router.post('duplicateDeliveries', '/deliveries/duplicate', duplicateDeliveriesModule.duplicateDeliveries);
router.post('closeCustomers', '/customers/close', closeCustomersModule.closeCustomers);
router.post('unlockBids', '/bids/unlock', unlockBidsModule.unlockBids);
router.post('/loans/batch', require('./benchmark_test_00168'));
router.post('/contracts/summarize', require('./benchmark_test_00169').summarizeContracts);
router.post('/balances/rank', require('./benchmark_test_00171'));
router.post('/balances/rank/draft', require('./benchmark_test_00171').storeRankBalances);
router.post('splitPrescriptions', '/prescriptions/split', splitPrescriptions);
router.post('/locations/submit', require('./benchmark_test_00173').submitLocations);
router.post('/locations/submit/draft', require('./benchmark_test_00173').storeSubmitLocations);
router.post('/dispatches/estimate', require('./benchmark_test_00174'));
router.use(require('./benchmark_test_00175').routes());
router.post('updateLots', '/lots/update', updateLotsModule.updateLots);
router.post('rateEvents', '/events/rate', rateEvents);
router.post('/articles/rate', require('./benchmark_test_00178'));
router.use('/memberships', require('./benchmark_test_00179').routes());
router.use('/shifts', require('./benchmark_test_00180').routes());
router.use('/programs', require('./benchmark_test_00182').routes());
router.post('/visits/split', require('./benchmark_test_00184').splitVisits);
router.post('trackCredits', '/credits/track', trackCredits);
router.post('/shifts/submit', require('./benchmark_test_00186'));
router.post('reassignChannels', '/channels/reassign', reassignChannels);
router.post('/prescriptions/duplicate', require('./benchmark_test_00188'));
router.post('cancelFleets', '/fleets/cancel', cancelFleetsModule.cancelFleets);
router.use(require('./benchmark_test_00190').routes());
router.post('/allocations/publish', require('./benchmark_test_00191'));
router.post('/enrollments/activate', require('./benchmark_test_00192'));
router.use('/loans', require('./benchmark_test_00193').routes());
router.use(require('./benchmark_test_00194').routes());
router.post('/packages/notify', require('./benchmark_test_00195').notifyPackages);
router.use('/lots', require('./benchmark_test_00196').routes());
router.use(require('./benchmark_test_00200').routes());
router.use('/tenants', require('./benchmark_test_00201').routes());
router.post('/reviews/restore', require('./benchmark_test_00202'));
router.post('approveInvoices', '/invoices/approve', approveInvoices);
router.use(require('./benchmark_test_00205').routes());
router.use(require('./benchmark_test_00206').routes());
router.use('/plans', require('./benchmark_test_00207').routes());
router.use('/listings', require('./benchmark_test_00208').routes());
router.post('extendBalances', '/balances/extend', extendBalances);
router.post('cancelCredits', '/credits/cancel', cancelCreditsModule.cancelCredits);
router.post('reconcileProjects', '/projects/reconcile', reconcileProjectsModule.reconcileProjects);
router.use(require('./benchmark_test_00213').routes());
router.post('closeExpenses', '/expenses/close', closeExpenses);
router.post('detailWarranties', '/warranties/detail', detailWarranties);
router.use('/rewards', require('./benchmark_test_00216').routes());
router.use('/seasons', require('./benchmark_test_00217').routes());
router.post('/tours/transfer', require('./benchmark_test_00218').transferTours);
router.post('estimateShipments', '/shipments/estimate', estimateShipments);
router.post('detailCollections', '/collections/detail', detailCollections);
router.post('duplicatePartners', '/partners/duplicate', duplicatePartners);
router.use(require('./benchmark_test_00222').routes());
router.post('settlePositions', '/positions/settle', settlePositionsModule.settlePositions);
router.use(require('./benchmark_test_00224').routes());
router.use(require('./benchmark_test_00225').routes());
router.post('suspendBalances', '/balances/suspend', suspendBalances);
router.use(require('./benchmark_test_00227').routes());
router.use(require('./benchmark_test_00228').routes());
router.post('publishWorkorders', '/workorders/publish', publishWorkorders);
router.post('storePublishWorkorders', '/workorders/publish/draft', storePublishWorkorders);
router.post('holdEnrollments', '/enrollments/hold', holdEnrollmentsModule.holdEnrollments);
router.post('/projects/estimate', require('./benchmark_test_00231').estimateProjects);
router.post('reopenInspections', '/inspections/reopen', reopenInspectionsModule.reopenInspections);
router.use('/credits', require('./benchmark_test_00235').routes());
router.use('/courses', require('./benchmark_test_00236').routes());
router.use('/deposits', require('./benchmark_test_00237').routes());
router.post('/transfers/show', require('./benchmark_test_00239'));
router.post('settleTickets', '/tickets/settle', settleTicketsModule.settleTickets);
router.use(require('./benchmark_test_00243').routes());
router.post('reserveProducts', '/products/reserve', reserveProductsModule.reserveProducts);
router.post('storeReserveProducts', '/products/reserve/draft', reserveProductsModule.storeReserveProducts);
router.post('/leads/reconcile', require('./benchmark_test_00245'));
router.post('/agreements/notify', require('./benchmark_test_00246'));
router.use('/receipts', require('./benchmark_test_00247').routes());
router.post('/terms/plan', require('./benchmark_test_00248'));
router.post('archiveFleets', '/fleets/archive', archiveFleets);
router.post('/jobs/submit', require('./benchmark_test_00251'));
router.post('/programs/reconcile', require('./benchmark_test_00252').reconcilePrograms);
router.post('pauseReviews', '/reviews/pause', pauseReviews);
router.use(require('./benchmark_test_00254').routes());
router.post('submitLots', '/lots/submit', submitLots);
router.post('storeSubmitLots', '/lots/submit/draft', storeSubmitLots);
router.post('reopenAgreements', '/agreements/reopen', reopenAgreements);
router.post('submitBatches', '/batches/submit', submitBatches);
router.use('/deposits', require('./benchmark_test_00258').routes());
router.post('/prices/review', require('./benchmark_test_00259'));
router.use('/reviews', require('./benchmark_test_00260').routes());
router.post('/estimates/tally', require('./benchmark_test_00262').tallyEstimates);
router.use(require('./benchmark_test_00263').routes());
router.use(require('./benchmark_test_00264').routes());
router.post('/events/transfer', require('./benchmark_test_00267'));
router.use(require('./benchmark_test_00268').routes());
router.post('publishShipments', '/shipments/publish', publishShipmentsModule.publishShipments);
router.use(require('./benchmark_test_00270').routes());
router.post('/leads/submit', require('./benchmark_test_00271'));
router.use('/shifts', require('./benchmark_test_00273').routes());
router.post('batchPrescriptions', '/prescriptions/batch', batchPrescriptionsModule.batchPrescriptions);
router.post('tallyCampaigns', '/campaigns/tally', tallyCampaignsModule.tallyCampaigns);
router.post('notifyLoans', '/loans/notify', notifyLoansModule.notifyLoans);
router.use(require('./benchmark_test_00279').routes());
router.post('/drivers/unlock', require('./benchmark_test_00280'));
router.use(require('./benchmark_test_00281').routes());
router.post('splitSurveys', '/surveys/split', splitSurveysModule.splitSurveys);
router.post('/tours/tally', require('./benchmark_test_00283').tallyTours);
router.use('/pledges', require('./benchmark_test_00285').routes());
router.post('suspendCoupons', '/coupons/suspend', suspendCouponsModule.suspendCoupons);
router.post('/courses/reassign', require('./benchmark_test_00287').reassignCourses);
router.use('/deposits', require('./benchmark_test_00288').routes());
router.post('/addresses/summarize', require('./benchmark_test_00290'));
router.post('/listings/price', require('./benchmark_test_00291'));
router.post('rescheduleSeasons', '/seasons/reschedule', rescheduleSeasons);
router.post('/reviews/rate', require('./benchmark_test_00294').rateReviews);
router.post('/transfers/merge', require('./benchmark_test_00295').mergeTransfers);
router.post('/visits/show', require('./benchmark_test_00297'));
router.post('priceDeposits', '/deposits/price', priceDepositsModule.priceDeposits);
router.use('/lessons', require('./benchmark_test_00299').routes());
router.post('/transfers/summarize', require('./benchmark_test_00300').summarizeTransfers);
router.use('/surveys', require('./benchmark_test_00301').routes());
router.use('/guests', require('./benchmark_test_00302').routes());
router.use('/stores', require('./benchmark_test_00303').routes());
router.use('/ratings', require('./benchmark_test_00304').routes());
router.post('archiveRefunds', '/refunds/archive', archiveRefundsModule.archiveRefunds);
router.use('/enrollments', require('./benchmark_test_00306').routes());
router.use('/bids', require('./benchmark_test_00308').routes());
router.post('lockPickups', '/pickups/lock', lockPickupsModule.lockPickups);
router.post('storeLockPickups', '/pickups/lock/draft', lockPickupsModule.storeLockPickups);
router.use('/categories', require('./benchmark_test_00310').routes());
router.post('/lessons/prioritize', require('./benchmark_test_00311').prioritizeLessons);
router.post('unlockSegments', '/segments/unlock', unlockSegmentsModule.unlockSegments);
router.post('/kits/reserve', require('./benchmark_test_00314'));
router.use('/grants', require('./benchmark_test_00315').routes());
router.post('priceProposals', '/proposals/price', priceProposalsModule.priceProposals);
router.post('/tours/hold/:id', require('./benchmark_test_00318'));
router.use('/fleets', require('./benchmark_test_00319').routes());
router.post('/allocations/split', require('./benchmark_test_00320'));
router.post('/carts/plan', require('./benchmark_test_00321').planCarts);
router.use(require('./benchmark_test_00322').routes());
router.post('summarizeBranches', '/branches/summarize', summarizeBranches);
router.use('/payments', require('./benchmark_test_00325').routes());
router.use('/subscriptions', require('./benchmark_test_00326').routes());
router.use('/proposals', require('./benchmark_test_00327').routes());
router.use('/listings', require('./benchmark_test_00328').routes());
router.post('/deliveries/reserve', require('./benchmark_test_00329'));
router.post('/departments/show', require('./benchmark_test_00330'));
router.use(require('./benchmark_test_00332').routes());
router.use('/plans', require('./benchmark_test_00333').routes());
router.use('/leads', require('./benchmark_test_00334').routes());
router.use('/forecasts', require('./benchmark_test_00335').routes());
router.use(require('./benchmark_test_00336').routes());
router.post('reconcileEnrollments', '/enrollments/reconcile', reconcileEnrollments);
router.post('reviewContracts', '/contracts/review', reviewContracts);
router.post('/claims/confirm', require('./benchmark_test_00340'));
router.post('/carriers/summarize', require('./benchmark_test_00341').summarizeCarriers);
router.use('/badges', require('./benchmark_test_00342').routes());
router.use('/pledges', require('./benchmark_test_00343').routes());
router.use('/fulfillments', require('./benchmark_test_00344').routes());
router.use(require('./benchmark_test_00345').routes());
router.post('/fulfillments/unlock/:id', require('./benchmark_test_00346').unlockFulfillments);
router.use(require('./benchmark_test_00349').routes());
router.use('/rewards', require('./benchmark_test_00350').routes());
router.use(require('./benchmark_test_00351').routes());
router.post('submitMemberships', '/memberships/submit', submitMemberships);
router.post('splitBenefits', '/benefits/split/:id', splitBenefits);
router.use(require('./benchmark_test_00354').routes());
router.use(require('./benchmark_test_00355').routes());
router.post('mergeCampaigns', '/campaigns/merge', mergeCampaignsModule.mergeCampaigns);
router.post('tallyInspections', '/inspections/tally', tallyInspections);
router.post('/bids/submit', require('./benchmark_test_00359'));
router.post('reserveContacts', '/contacts/reserve', reserveContactsModule.reserveContacts);
router.post('/leases/merge', require('./benchmark_test_00364').mergeLeases);
router.post('lockCourses', '/courses/lock', lockCourses);
router.post('/contracts/reopen', require('./benchmark_test_00366'));
router.post('rescheduleVendors', '/vendors/reschedule', rescheduleVendorsModule.rescheduleVendors);
router.post('tallyBalances', '/balances/tally', tallyBalancesModule.tallyBalances);
router.use('/devices', require('./benchmark_test_00371').routes());
router.post('unlockVehicles', '/vehicles/unlock', unlockVehicles);
router.post('closeChannels', '/channels/close', closeChannels);
router.use('/leads', require('./benchmark_test_00374').routes());
router.post('restoreLessons', '/lessons/restore', restoreLessonsModule.restoreLessons);
router.use('/departments', require('./benchmark_test_00379').routes());
router.use(require('./benchmark_test_00380').routes());
router.post('transferPrescriptions', '/prescriptions/transfer', transferPrescriptionsModule.transferPrescriptions);
router.use(require('./benchmark_test_00382').routes());
router.post('/ratings/plan', require('./benchmark_test_00383'));
router.use('/refunds', require('./benchmark_test_00384').routes());
router.post('reservePayments', '/payments/reserve', reservePayments);
router.post('listPatients', '/patients/list', listPatientsModule.listPatients);
router.post('storeListPatients', '/patients/list/draft', listPatientsModule.storeListPatients);
router.post('duplicateDevices', '/devices/duplicate', duplicateDevicesModule.duplicateDevices);
router.use('/deliveries', require('./benchmark_test_00389').routes());
router.post('/reservations/resume', require('./benchmark_test_00390'));
router.post('extendBranches', '/branches/extend', extendBranches);
router.use(require('./benchmark_test_00392').routes());
router.use('/contacts', require('./benchmark_test_00393').routes());
router.use('/deposits', require('./benchmark_test_00394').routes());
router.use(require('./benchmark_test_00396').routes());
router.use('/discounts', require('./benchmark_test_00397').routes());
router.post('/tasks/create', require('./benchmark_test_00398'));
router.use('/tenants', require('./benchmark_test_00400').routes());
router.use('/departments', require('./benchmark_test_00401').routes());
router.post('settleReservations', '/reservations/settle', settleReservations);
router.use('/deposits', require('./benchmark_test_00403').routes());
router.use('/deposits', require('./benchmark_test_00404').routes());
router.post('/branches/pin/:id', require('./benchmark_test_00405'));
router.use(require('./benchmark_test_00409').routes());
router.post('extendMenus', '/menus/extend', extendMenusModule.extendMenus);
router.post('/pickups/pause', require('./benchmark_test_00412'));
router.post('/portfolios/approve', require('./benchmark_test_00413').approvePortfolios);
router.post('batchRegistrations', '/registrations/batch', batchRegistrationsModule.batchRegistrations);
router.post('/allocations/schedule', require('./benchmark_test_00416'));
router.use(require('./benchmark_test_00418').routes());
router.post('archivePlans', '/plans/archive', archivePlans);
router.post('confirmAssets', '/assets/confirm', confirmAssets);
router.use(require('./benchmark_test_00423').routes());
router.post('pauseBenefits', '/benefits/pause', pauseBenefitsModule.pauseBenefits);
router.use('/installments', require('./benchmark_test_00427').routes());
router.use(require('./benchmark_test_00428').routes());
router.post('confirmProposals', '/proposals/confirm/:id', confirmProposalsModule.confirmProposals);
router.use('/parcels', require('./benchmark_test_00431').routes());
router.post('/grants/extend/:id', require('./benchmark_test_00432'));
router.post('/rentals/pause', require('./benchmark_test_00433').pauseRentals);
router.use(require('./benchmark_test_00434').routes());
router.post('/payouts/show', require('./benchmark_test_00437').showPayouts);
router.use('/locations', require('./benchmark_test_00438').routes());
router.post('approveEstimates', '/estimates/approve/:id', approveEstimatesModule.approveEstimates);
router.post('createWishlists', '/wishlists/create', createWishlists);
router.post('rescheduleRegistrations', '/registrations/reschedule/:id', rescheduleRegistrationsModule.rescheduleRegistrations);
router.use('/claims', require('./benchmark_test_00442').routes());
router.post('rankCoupons', '/coupons/rank/:id', rankCouponsModule.rankCoupons);
router.post('submitPledges', '/pledges/submit', submitPledges);
router.post('priceDrivers', '/drivers/price', priceDrivers);
router.post('/grants/publish', require('./benchmark_test_00447').publishGrants);
router.post('confirmDrivers', '/drivers/confirm', confirmDrivers);
router.post('pinBatches', '/batches/pin', pinBatchesModule.pinBatches);
router.post('/programs/restore', require('./benchmark_test_00451').restorePrograms);
router.post('/fleets/lock', require('./benchmark_test_00452').lockFleets);
router.use('/reservations', require('./benchmark_test_00453').routes());
router.use('/refunds', require('./benchmark_test_00454').routes());
router.use(require('./benchmark_test_00459').routes());
router.post('/grants/update', require('./benchmark_test_00460'));
router.use(require('./benchmark_test_00462').routes());
router.post('/batches/list/:id', require('./benchmark_test_00463'));
router.use('/vouchers', require('./benchmark_test_00464').routes());
router.use('/trips', require('./benchmark_test_00465').routes());
router.post('/agreements/split/:id', require('./benchmark_test_00466'));
router.use('/deliveries', require('./benchmark_test_00469').routes());
router.use(require('./benchmark_test_00470').routes());
router.post('rescheduleInstallments', '/installments/reschedule', rescheduleInstallmentsModule.rescheduleInstallments);
router.post('/vouchers/confirm', require('./benchmark_test_00473').confirmVouchers);
router.post('/stores/settle', require('./benchmark_test_00474').settleStores);
router.post('scheduleSurveys', '/surveys/schedule', scheduleSurveysModule.scheduleSurveys);
router.post('/suppliers/reconcile', require('./benchmark_test_00476'));
router.post('/credits/close', require('./benchmark_test_00477').closeCredits);
router.use('/workorders', require('./benchmark_test_00478').routes());
router.post('/campaigns/activate', require('./benchmark_test_00479').activateCampaigns);
router.use('/receipts', require('./benchmark_test_00480').routes());
router.post('/tenants/estimate', require('./benchmark_test_00481'));
router.use(require('./benchmark_test_00482').routes());
router.use('/contacts', require('./benchmark_test_00483').routes());
router.use('/appointments', require('./benchmark_test_00484').routes());
router.post('/rosters/extend', require('./benchmark_test_00485'));
router.use(require('./benchmark_test_00487').routes());
router.use('/categories', require('./benchmark_test_00489').routes());
router.post('reassignWarranties', '/warranties/reassign', reassignWarranties);
router.post('/credits/price', require('./benchmark_test_00491'));
router.use(require('./benchmark_test_00492').routes());
router.post('approveDonations', '/donations/approve', approveDonationsModule.approveDonations);
router.post('storeApproveDonations', '/donations/approve/draft', approveDonationsModule.storeApproveDonations);
router.post('confirmWorkorders', '/workorders/confirm', confirmWorkorders);
router.post('storeConfirmWorkorders', '/workorders/confirm/draft', storeConfirmWorkorders);
router.post('/budgets/track', require('./benchmark_test_00496').trackBudgets);
router.use('/carriers', require('./benchmark_test_00497').routes());
router.use('/enrollments', require('./benchmark_test_00498').routes());
router.post('/parcels/approve', require('./benchmark_test_00499').approveParcels);
router.use(require('./benchmark_test_00501').routes());
router.post('submitExpenses', '/expenses/submit/:id', submitExpensesModule.submitExpenses);
router.post('/addresses/rate', require('./benchmark_test_00503'));
router.post('assignPrices', '/prices/assign', assignPrices);
router.post('storeAssignPrices', '/prices/assign/draft', storeAssignPrices);
router.post('/lots/resume', require('./benchmark_test_00505'));
router.post('/parcels/track', require('./benchmark_test_00506').trackParcels);
router.post('resumeRosters', '/rosters/resume', resumeRosters);
router.post('/visits/archive', require('./benchmark_test_00509'));
router.post('mergeRosters', '/rosters/merge', mergeRostersModule.mergeRosters);
router.use('/vouchers', require('./benchmark_test_00511').routes());
router.post('/menus/transfer', require('./benchmark_test_00512'));
router.post('/leads/archive', require('./benchmark_test_00514').archiveLeads);
router.use('/products', require('./benchmark_test_00515').routes());
router.use('/warehouses', require('./benchmark_test_00517').routes());
router.use('/agreements', require('./benchmark_test_00518').routes());
router.use('/memberships', require('./benchmark_test_00519').routes());
router.post('duplicateDeposits', '/deposits/duplicate', duplicateDepositsModule.duplicateDeposits);
router.post('/shifts/rank/:id', require('./benchmark_test_00521'));
router.post('/terms/hold', require('./benchmark_test_00522').holdTerms);
router.use(require('./benchmark_test_00525').routes());
router.use('/discounts', require('./benchmark_test_00527').routes());
router.post('restoreSuppliers', '/suppliers/restore', restoreSuppliersModule.restoreSuppliers);
router.use('/trips', require('./benchmark_test_00529').routes());
router.post('/shipments/cancel', require('./benchmark_test_00530'));
router.post('settleInstallments', '/installments/settle', settleInstallmentsModule.settleInstallments);
router.use('/terms', require('./benchmark_test_00533').routes());
router.post('/dispatches/reconcile', require('./benchmark_test_00535').reconcileDispatches);
router.post('mergeAgreements', '/agreements/merge', mergeAgreements);
router.post('storeMergeAgreements', '/agreements/merge/draft', storeMergeAgreements);
router.use(require('./benchmark_test_00537').routes());
router.post('/bids/price', require('./benchmark_test_00538').priceBids);
router.post('restoreBadges', '/badges/restore', restoreBadges);
router.use(require('./benchmark_test_00542').routes());
router.post('finalizeVenues', '/venues/finalize', finalizeVenues);
router.post('/warranties/submit', require('./benchmark_test_00544').submitWarranties);
router.use(require('./benchmark_test_00545').routes());
router.post('/reservations/pin', require('./benchmark_test_00546').pinReservations);
router.use('/allocations', require('./benchmark_test_00548').routes());
router.post('/quotes/resume', require('./benchmark_test_00549'));
router.post('/venues/hold', require('./benchmark_test_00552').holdVenues);
router.post('/claims/reconcile', require('./benchmark_test_00554'));
router.post('notifyCarts', '/carts/notify', notifyCarts);
router.post('/vendors/assign', require('./benchmark_test_00557'));
router.post('/agreements/extend', require('./benchmark_test_00558'));
router.post('rescheduleBenefits', '/benefits/reschedule', rescheduleBenefits);
router.post('storeRescheduleBenefits', '/benefits/reschedule/draft', storeRescheduleBenefits);
router.use('/facilities', require('./benchmark_test_00561').routes());
router.post('/payouts/hold', require('./benchmark_test_00562').holdPayouts);
router.post('/clinics/pause', require('./benchmark_test_00563').pauseClinics);
router.use(require('./benchmark_test_00564').routes());
router.use(require('./benchmark_test_00565').routes());
router.post('reviewBenefits', '/benefits/review', reviewBenefitsModule.reviewBenefits);
router.post('/loans/close', require('./benchmark_test_00569'));
router.use(require('./benchmark_test_00571').routes());
router.use(require('./benchmark_test_00572').routes());
router.post('createMemberships', '/memberships/create', createMemberships);
router.post('assignMemberships', '/memberships/assign', assignMemberships);
router.post('/promotions/review', require('./benchmark_test_00576'));
router.post('restoreCustomers', '/customers/restore', restoreCustomers);
router.use(require('./benchmark_test_00578').routes());
router.post('/packages/detail', require('./benchmark_test_00579'));
router.post('pinBudgets', '/budgets/pin', pinBudgets);
router.use('/listings', require('./benchmark_test_00581').routes());
router.post('duplicateGrants', '/grants/duplicate', duplicateGrantsModule.duplicateGrants);
router.post('reviewTrainings', '/trainings/review', reviewTrainings);
router.use('/deposits', require('./benchmark_test_00585').routes());
router.post('settleRentals', '/rentals/settle', settleRentalsModule.settleRentals);
router.post('storeSettleRentals', '/rentals/settle/draft', settleRentalsModule.storeSettleRentals);
router.post('listVisits', '/visits/list', listVisitsModule.listVisits);
router.post('/leads/plan', require('./benchmark_test_00590'));
router.post('/devices/reschedule', require('./benchmark_test_00591'));
router.post('reassignForecasts', '/forecasts/reassign', reassignForecastsModule.reassignForecasts);
router.post('submitUnits', '/units/submit', submitUnitsModule.submitUnits);
router.use('/bookings', require('./benchmark_test_00595').routes());
router.use(require('./benchmark_test_00596').routes());
router.use(require('./benchmark_test_00599').routes());
router.post('lockRefunds', '/refunds/lock/:id', lockRefundsModule.lockRefunds);
router.use(require('./benchmark_test_00604').routes());
router.use('/teams', require('./benchmark_test_00605').routes());
router.use(require('./benchmark_test_00606').routes());
router.post('/proposals/submit', require('./benchmark_test_00607'));
router.use('/credits', require('./benchmark_test_00608').routes());
router.post('/credits/duplicate', require('./benchmark_test_00609').duplicateCredits);
router.use(require('./benchmark_test_00610').routes());
router.post('/invoices/pause', require('./benchmark_test_00611').pauseInvoices);
router.post('listPackages', '/packages/list', listPackagesModule.listPackages);
router.use('/pledges', require('./benchmark_test_00613').routes());
router.use('/seasons', require('./benchmark_test_00615').routes());
router.post('reviewLots', '/lots/review', reviewLots);
router.use(require('./benchmark_test_00620').routes());
router.use('/memberships', require('./benchmark_test_00622').routes());
router.use('/quotes', require('./benchmark_test_00623').routes());
router.post('/wishlists/rate', require('./benchmark_test_00624'));
router.use('/programs', require('./benchmark_test_00625').routes());
router.post('/shipments/notify', require('./benchmark_test_00626'));
router.post('cancelJobs', '/jobs/cancel', cancelJobsModule.cancelJobs);
router.post('storeCancelJobs', '/jobs/cancel/draft', cancelJobsModule.storeCancelJobs);
router.use('/seasons', require('./benchmark_test_00630').routes());
router.post('/partners/detail', require('./benchmark_test_00632'));
router.post('updateCourses', '/courses/update/:id', updateCourses);
router.post('/packages/batch/:id', require('./benchmark_test_00634'));
router.use('/programs', require('./benchmark_test_00635').routes());
router.post('/surveys/detail', require('./benchmark_test_00638'));
router.use(require('./benchmark_test_00639').routes());
router.use(require('./benchmark_test_00640').routes());
router.use('/claims', require('./benchmark_test_00641').routes());
router.post('/warehouses/notify', require('./benchmark_test_00643'));
router.post('duplicateEnrollments', '/enrollments/duplicate', duplicateEnrollmentsModule.duplicateEnrollments);
router.post('storeDuplicateEnrollments', '/enrollments/duplicate/draft', duplicateEnrollmentsModule.storeDuplicateEnrollments);
router.post('pausePatients', '/patients/pause', pausePatients);
router.use(require('./benchmark_test_00646').routes());
router.post('updatePromotions', '/promotions/update', updatePromotionsModule.updatePromotions);
router.post('storeUpdatePromotions', '/promotions/update/draft', updatePromotionsModule.storeUpdatePromotions);
router.post('/courses/estimate/:id', require('./benchmark_test_00652'));
router.post('showListings', '/listings/show', showListings);
router.post('/lessons/reschedule', require('./benchmark_test_00655').rescheduleLessons);
router.post('summarizeDiscounts', '/discounts/summarize', summarizeDiscounts);
router.post('storeSummarizeDiscounts', '/discounts/summarize/draft', storeSummarizeDiscounts);
router.use('/registrations', require('./benchmark_test_00659').routes());
router.use('/deposits', require('./benchmark_test_00660').routes());
router.post('/shipments/transfer', require('./benchmark_test_00661'));
router.post('/bids/transfer', require('./benchmark_test_00662').transferBids);
router.post('createRentals', '/rentals/create', createRentalsModule.createRentals);
router.post('confirmPayouts', '/payouts/confirm', confirmPayouts);
router.post('/allocations/suspend', require('./benchmark_test_00665'));
router.post('finalizeLots', '/lots/finalize', finalizeLots);
router.use(require('./benchmark_test_00669').routes());
router.post('/tenants/duplicate', require('./benchmark_test_00670'));
router.post('/prescriptions/reassign', require('./benchmark_test_00671').reassignPrescriptions);
router.post('archiveUnits', '/units/archive/:id', archiveUnits);
router.post('extendMilestones', '/milestones/extend', extendMilestones);
router.use('/vendors', require('./benchmark_test_00674').routes());
router.use('/tickets', require('./benchmark_test_00675').routes());
router.post('mergeAppointments', '/appointments/merge', mergeAppointmentsModule.mergeAppointments);
router.post('confirmVehicles', '/vehicles/confirm', confirmVehicles);
router.use('/batches', require('./benchmark_test_00680').routes());
router.use('/carriers', require('./benchmark_test_00684').routes());
router.post('/donations/cancel', require('./benchmark_test_00689'));
router.post('notifyVenues', '/venues/notify', notifyVenues);
router.post('storeNotifyVenues', '/venues/notify/draft', storeNotifyVenues);
router.use(require('./benchmark_test_00691').routes());
router.use('/articles', require('./benchmark_test_00693').routes());
router.post('/contacts/settle', require('./benchmark_test_00694'));
router.use('/pickups', require('./benchmark_test_00695').routes());
router.use(require('./benchmark_test_00696').routes());
router.use(require('./benchmark_test_00697').routes());
router.post('/agreements/cancel', require('./benchmark_test_00698').cancelAgreements);
router.post('/portfolios/create', require('./benchmark_test_00699'));
router.post('rescheduleQuotes', '/quotes/reschedule', rescheduleQuotes);
router.use('/receipts', require('./benchmark_test_00701').routes());
router.post('submitCarts', '/carts/submit', submitCarts);
router.post('/returns/pause', require('./benchmark_test_00703'));
router.post('duplicateAccounts', '/accounts/duplicate', duplicateAccounts);
router.use('/tours', require('./benchmark_test_00705').routes());
router.post('/lessons/list', require('./benchmark_test_00706').listLessons);
router.post('updateTenants', '/tenants/update', updateTenants);
router.post('/branches/notify', require('./benchmark_test_00708'));
router.post('/trips/tally', require('./benchmark_test_00710').tallyTrips);
router.post('/visits/approve', require('./benchmark_test_00712'));
router.post('/deliveries/publish', require('./benchmark_test_00715'));
router.post('/deliveries/publish/draft', require('./benchmark_test_00715').storePublishDeliveries);
router.post('tallyRegistrations', '/registrations/tally', tallyRegistrations);
router.use('/warehouses', require('./benchmark_test_00719').routes());
router.use('/segments', require('./benchmark_test_00720').routes());
router.use('/visits', require('./benchmark_test_00721').routes());
router.post('/carriers/activate', require('./benchmark_test_00722').activateCarriers);
router.use(require('./benchmark_test_00723').routes());
router.use('/assets', require('./benchmark_test_00726').routes());
router.post('/positions/confirm', require('./benchmark_test_00727'));
router.post('/benefits/lock', require('./benchmark_test_00728'));
router.post('reviewRegistrations', '/registrations/review', reviewRegistrations);
router.post('/jobs/settle', require('./benchmark_test_00731').settleJobs);
router.post('restoreRefunds', '/refunds/restore', restoreRefunds);
router.post('notifyFacilities', '/facilities/notify', notifyFacilitiesModule.notifyFacilities);
router.use(require('./benchmark_test_00736').routes());
router.use('/leases', require('./benchmark_test_00737').routes());
router.use('/rentals', require('./benchmark_test_00738').routes());
router.post('/lessons/activate', require('./benchmark_test_00740').activateLessons);
router.post('/drivers/estimate', require('./benchmark_test_00741'));
router.use(require('./benchmark_test_00742').routes());
router.post('/collections/lock', require('./benchmark_test_00743'));
router.post('unlockBalances', '/balances/unlock', unlockBalances);
router.use(require('./benchmark_test_00746').routes());
router.post('unlockDispatches', '/dispatches/unlock', unlockDispatches);
router.post('storeUnlockDispatches', '/dispatches/unlock/draft', storeUnlockDispatches);
router.use('/payments', require('./benchmark_test_00748').routes());
router.post('/kits/settle', require('./benchmark_test_00749'));
router.use('/credits', require('./benchmark_test_00750').routes());
router.post('summarizeLessons', '/lessons/summarize', summarizeLessons);
router.post('/orders/plan', require('./benchmark_test_00754'));
router.post('/orders/plan/draft', require('./benchmark_test_00754').storePlanOrders);
router.post('/trips/activate', require('./benchmark_test_00755'));
router.use('/leads', require('./benchmark_test_00757').routes());
router.use('/jobs', require('./benchmark_test_00758').routes());
router.use('/ratings', require('./benchmark_test_00760').routes());
router.post('mergePeriods', '/periods/merge', mergePeriodsModule.mergePeriods);
router.post('createLessons', '/lessons/create', createLessonsModule.createLessons);
router.post('prioritizeForecasts', '/forecasts/prioritize', prioritizeForecastsModule.prioritizeForecasts);
router.use('/vehicles', require('./benchmark_test_00764').routes());
router.post('/lessons/cancel', require('./benchmark_test_00765').cancelLessons);
router.post('archiveVouchers', '/vouchers/archive', archiveVouchersModule.archiveVouchers);
router.post('pauseAllocations', '/allocations/pause/:id', pauseAllocationsModule.pauseAllocations);
router.post('/patients/reschedule/:id', require('./benchmark_test_00768').reschedulePatients);
router.post('/carts/update', require('./benchmark_test_00771'));
router.use('/estimates', require('./benchmark_test_00772').routes());
router.post('/transfers/notify', require('./benchmark_test_00773'));
router.post('/transfers/notify/draft', require('./benchmark_test_00773').storeNotifyTransfers);
router.use(require('./benchmark_test_00774').routes());
router.post('/tours/confirm', require('./benchmark_test_00776').confirmTours);
router.post('trackBalances', '/balances/track', trackBalances);
router.post('suspendLessons', '/lessons/suspend', suspendLessonsModule.suspendLessons);
router.post('scheduleTeams', '/teams/schedule', scheduleTeamsModule.scheduleTeams);
router.use('/departments', require('./benchmark_test_00780').routes());
router.post('listLocations', '/locations/list', listLocations);
router.post('restorePackages', '/packages/restore', restorePackagesModule.restorePackages);
const routeTable = [
  { path: '/periods/archive', handler: archivePeriodsModule.archivePeriods },
  { path: '/donations/transfer', handler: transferDonationsModule.transferDonations },
  { path: '/payments/notify', handler: notifyPaymentsModule.notifyPayments },
  { path: '/packages/track', handler: trackPackagesModule.trackPackages },
  { path: '/teams/suspend', handler: suspendTeamsModule.suspendTeams },
  { path: '/accounts/finalize', handler: finalizeAccountsModule.finalizeAccounts },
  { path: '/tours/schedule', handler: scheduleToursModule.scheduleTours },
  { path: '/vehicles/duplicate', handler: duplicateVehiclesModule.duplicateVehicles },
  { path: '/rewards/list', handler: listRewardsModule.listRewards },
  { path: '/collections/reconcile', handler: reconcileCollectionsModule.reconcileCollections },
  { path: '/partners/list', handler: listPartnersModule.listPartners },
  { path: '/partners/list/draft', handler: listPartnersModule.storeListPartners },
  { path: '/parcels/activate', handler: activateParcelsModule.activateParcels },
  { path: '/packages/hold', handler: holdPackagesModule.holdPackages },
  { path: '/plans/split', handler: splitPlansModule.splitPlans },
  { path: '/shifts/prioritize', handler: prioritizeShiftsModule.prioritizeShifts },
  { path: '/fleets/create', handler: createFleetsModule.createFleets },
  { path: '/segments/assign', handler: assignSegmentsModule.assignSegments },
  { path: '/workorders/create', handler: createWorkordersModule.createWorkorders },
  { path: '/shifts/batch', handler: batchShiftsModule.batchShifts },
  { path: '/shipments/pin', handler: pinShipmentsModule.pinShipments },
  { path: '/stores/reserve', handler: reserveStoresModule.reserveStores },
  { path: '/wishlists/settle', handler: settleWishlistsModule.settleWishlists },
  { path: '/kits/rate', handler: rateKitsModule.rateKits },
  { path: '/timesheets/rank', handler: rankTimesheetsModule.rankTimesheets },
  { path: '/collections/duplicate', handler: duplicateCollectionsModule.duplicateCollections },
  { path: '/tours/reserve', handler: reserveToursModule.reserveTours },
  { path: '/tasks/submit', handler: submitTasksModule.submitTasks },
  { path: '/budgets/create', handler: createBudgetsModule.createBudgets },
  { path: '/guests/tally', handler: tallyGuestsModule.tallyGuests },
  { path: '/subscriptions/archive/:id', handler: archiveSubscriptionsModule.archiveSubscriptions },
  { path: '/batches/reopen', handler: reopenBatchesModule.reopenBatches },
  { path: '/rewards/merge', handler: mergeRewardsModule.mergeRewards },
  { path: '/donations/publish', handler: publishDonationsModule.publishDonations },
  { path: '/timesheets/plan', handler: planTimesheetsModule.planTimesheets },
  { path: '/prices/approve', handler: approvePricesModule.approvePrices },
  { path: '/courses/prioritize', handler: prioritizeCoursesModule.prioritizeCourses },
  { path: '/courses/prioritize/draft', handler: prioritizeCoursesModule.storePrioritizeCourses },
  { path: '/seasons/merge', handler: mergeSeasonsModule.mergeSeasons },
  { path: '/badges/transfer', handler: transferBadgesModule.transferBadges },
  { path: '/payments/finalize', handler: finalizePaymentsModule.finalizePayments },
  { path: '/guests/reserve', handler: reserveGuestsModule.reserveGuests },
  { path: '/trips/publish', handler: publishTripsModule.publishTrips },
  { path: '/customers/approve', handler: approveCustomersModule.approveCustomers },
  { path: '/customers/approve/draft', handler: approveCustomersModule.storeApproveCustomers },
  { path: '/units/prioritize', handler: prioritizeUnitsModule.prioritizeUnits },
  { path: '/contracts/estimate', handler: estimateContractsModule.estimateContracts },
  { path: '/refunds/reconcile', handler: reconcileRefundsModule.reconcileRefunds },
  { path: '/customers/reschedule', handler: rescheduleCustomersModule.rescheduleCustomers },
  { path: '/leases/restore', handler: restoreLeasesModule.restoreLeases },
  { path: '/itineraries/archive', handler: archiveItinerariesModule.archiveItineraries },
  { path: '/claims/batch', handler: batchClaimsModule.batchClaims },
  { path: '/branches/tally', handler: tallyBranchesModule.tallyBranches },
  { path: '/parcels/finalize', handler: finalizeParcelsModule.finalizeParcels },
  { path: '/products/transfer', handler: transferProductsModule.transferProducts },
  { path: '/teams/split', handler: splitTeamsModule.splitTeams },
  { path: '/subscriptions/restore', handler: restoreSubscriptionsModule.restoreSubscriptions },
  { path: '/estimates/confirm', handler: confirmEstimatesModule.confirmEstimates },
  { path: '/articles/submit', handler: submitArticlesModule.submitArticles },
  { path: '/leases/transfer', handler: transferLeasesModule.transferLeases },
  { path: '/enrollments/estimate', handler: estimateEnrollmentsModule.estimateEnrollments },
  { path: '/badges/duplicate', handler: duplicateBadgesModule.duplicateBadges },
  { path: '/deliveries/detail', handler: detailDeliveriesModule.detailDeliveries },
  { path: '/warehouses/create', handler: createWarehousesModule.createWarehouses },
  { path: '/accounts/show', handler: showAccountsModule.showAccounts },
  { path: '/installments/tally', handler: tallyInstallmentsModule.tallyInstallments },
  { path: '/batches/price/:id', handler: priceBatchesModule.priceBatches },
  { path: '/plans/suspend', handler: suspendPlansModule.suspendPlans },
  { path: '/suppliers/tally', handler: tallySuppliersModule.tallySuppliers },
  { path: '/memberships/pin', handler: pinMembershipsModule.pinMemberships },
  { path: '/menus/finalize', handler: finalizeMenusModule.finalizeMenus },
  { path: '/coupons/reserve', handler: reserveCouponsModule.reserveCoupons },
  { path: '/channels/publish', handler: publishChannelsModule.publishChannels },
  { path: '/returns/tally', handler: tallyReturnsModule.tallyReturns },
  { path: '/portfolios/extend', handler: extendPortfoliosModule.extendPortfolios },
  { path: '/workorders/duplicate', handler: duplicateWorkordersModule.duplicateWorkorders },
  { path: '/pickups/merge', handler: mergePickupsModule.mergePickups },
  { path: '/benefits/create/:id', handler: createBenefitsModule.createBenefits },
  { path: '/batches/reconcile', handler: reconcileBatchesModule.reconcileBatches },
  { path: '/donations/reschedule', handler: rescheduleDonationsModule.rescheduleDonations },
  { path: '/suppliers/merge', handler: mergeSuppliersModule.mergeSuppliers },
  { path: '/packages/plan', handler: planPackagesModule.planPackages },
  { path: '/tenants/reopen', handler: reopenTenantsModule.reopenTenants },
  { path: '/terms/submit', handler: submitTermsModule.submitTerms },
  { path: '/coupons/transfer', handler: transferCouponsModule.transferCoupons },
  { path: '/departments/cancel', handler: cancelDepartmentsModule.cancelDepartments },
  { path: '/benefits/archive', handler: archiveBenefitsModule.archiveBenefits },
  { path: '/articles/create', handler: createArticlesModule.createArticles },
  { path: '/listings/tally', handler: tallyListingsModule.tallyListings },
  { path: '/surveys/plan', handler: planSurveysModule.planSurveys },
  { path: '/venues/rank', handler: rankVenuesModule.rankVenues },
  { path: '/addresses/reopen', handler: reopenAddressesModule.reopenAddresses },
  { path: '/clinics/assign', handler: assignClinicsModule.assignClinics },
  { path: '/clinics/assign/draft', handler: assignClinicsModule.storeAssignClinics },
  { path: '/loans/submit', handler: submitLoansModule.submitLoans },
  { path: '/clinics/resume', handler: resumeClinicsModule.resumeClinics },
  { path: '/bookings/schedule', handler: scheduleBookingsModule.scheduleBookings },
  { path: '/batches/show', handler: showBatchesModule.showBatches },
  { path: '/warranties/schedule', handler: scheduleWarrantiesModule.scheduleWarranties },
  { path: '/seasons/restore', handler: restoreSeasonsModule.restoreSeasons },
  { path: '/devices/reconcile', handler: reconcileDevicesModule.reconcileDevices },
  { path: '/pledges/tally', handler: tallyPledgesModule.tallyPledges },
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
