const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const session = require('express-session');
const { duplicateSegments } = require('./benchmark_test_00004');
const rateVisitsModule = require('./benchmark_test_00005');
const estimateItinerariesModule = require('./benchmark_test_00007');
const { pauseParcels } = require('./benchmark_test_00011');
const reopenInvoicesModule = require('./benchmark_test_00013');
const { rescheduleWarehouses } = require('./benchmark_test_00014');
const closeExpensesModule = require('./benchmark_test_00017');
const submitPackagesModule = require('./benchmark_test_00019');
const listSuppliersModule = require('./benchmark_test_00020');
const prioritizeArticlesModule = require('./benchmark_test_00022');
const publishPrescriptionsModule = require('./benchmark_test_00023');
const { tallyCategories } = require('./benchmark_test_00031');
const showBookingsModule = require('./benchmark_test_00033');
const { updateReviews } = require('./benchmark_test_00034');
const assignTicketsModule = require('./benchmark_test_00039');
const tallyProjectsModule = require('./benchmark_test_00045');
const splitPricesModule = require('./benchmark_test_00050');
const reschedulePartnersModule = require('./benchmark_test_00051');
const finalizeKitsModule = require('./benchmark_test_00054');
const { scheduleSubscriptions } = require('./benchmark_test_00055');
const pauseWishlistsModule = require('./benchmark_test_00057');
const { notifySubscriptions } = require('./benchmark_test_00068');
const { resumeDeliveries } = require('./benchmark_test_00073');
const summarizeLeadsModule = require('./benchmark_test_00074');
const { finalizeProjects } = require('./benchmark_test_00076');
const { reopenEstimates } = require('./benchmark_test_00078');
const { cancelJobs } = require('./benchmark_test_00081');
const closeDispatchesModule = require('./benchmark_test_00083');
const archiveDepartmentsModule = require('./benchmark_test_00086');
const { estimatePledges } = require('./benchmark_test_00093');
const unlockAppointmentsModule = require('./benchmark_test_00098');
const planProjectsModule = require('./benchmark_test_00102');
const { detailAllocations } = require('./benchmark_test_00108');
const planRefundsModule = require('./benchmark_test_00111');
const { batchPeriods } = require('./benchmark_test_00113');
const rateTeamsModule = require('./benchmark_test_00114');
const submitRewardsModule = require('./benchmark_test_00116');
const submitFulfillmentsModule = require('./benchmark_test_00118');
const summarizeAssetsModule = require('./benchmark_test_00119');
const pauseAgreementsModule = require('./benchmark_test_00124');
const pauseDiscountsModule = require('./benchmark_test_00136');
const assignBadgesModule = require('./benchmark_test_00140');
const approvePaymentsModule = require('./benchmark_test_00142');
const lockToursModule = require('./benchmark_test_00143');
const { showRatings } = require('./benchmark_test_00144');
const pinSubscriptionsModule = require('./benchmark_test_00145');
const { planTimesheets } = require('./benchmark_test_00152');
const { showTransfers } = require('./benchmark_test_00153');
const settleChannelsModule = require('./benchmark_test_00156');
const finalizeCreditsModule = require('./benchmark_test_00160');
const tallyTrainingsModule = require('./benchmark_test_00161');
const suspendTicketsModule = require('./benchmark_test_00176');
const finalizeWishlistsModule = require('./benchmark_test_00178');
const { scheduleEnrollments } = require('./benchmark_test_00180');
const rateKitsModule = require('./benchmark_test_00187');
const { transferInstallments } = require('./benchmark_test_00191');
const closePackagesModule = require('./benchmark_test_00193');
const approveBudgetsModule = require('./benchmark_test_00194');
const activateDonationsModule = require('./benchmark_test_00195');
const transferRatingsModule = require('./benchmark_test_00197');
const { transferJobs } = require('./benchmark_test_00200');
const { settleItineraries } = require('./benchmark_test_00203');
const reserveAgreementsModule = require('./benchmark_test_00204');
const pauseAllocationsModule = require('./benchmark_test_00205');
const settleJobsModule = require('./benchmark_test_00206');
const cancelWarrantiesModule = require('./benchmark_test_00207');
const reservePromotionsModule = require('./benchmark_test_00208');
const batchLoansModule = require('./benchmark_test_00210');
const rankTrainingsModule = require('./benchmark_test_00216');
const resumePrescriptionsModule = require('./benchmark_test_00217');
const { lockUnits } = require('./benchmark_test_00219');
const { cancelPrescriptions } = require('./benchmark_test_00220');
const { createWarehouses } = require('./benchmark_test_00226');
const priceForecastsModule = require('./benchmark_test_00227');
const { updateFulfillments } = require('./benchmark_test_00230');
const { pauseRefunds, storePauseRefunds } = require('./benchmark_test_00244');
const publishContractsModule = require('./benchmark_test_00246');
const listKitsModule = require('./benchmark_test_00254');
const { closeClinics } = require('./benchmark_test_00257');
const closeRostersModule = require('./benchmark_test_00258');
const summarizeArticlesModule = require('./benchmark_test_00261');
const extendShiftsModule = require('./benchmark_test_00263');
const { trackPlans } = require('./benchmark_test_00268');
const tallyBenefitsModule = require('./benchmark_test_00271');
const { closeJobs } = require('./benchmark_test_00276');
const assignPayoutsModule = require('./benchmark_test_00277');
const showVehiclesModule = require('./benchmark_test_00281');
const { lockRefunds } = require('./benchmark_test_00286');
const assignVendorsModule = require('./benchmark_test_00291');
const reviewTicketsModule = require('./benchmark_test_00295');
const reassignPromotionsModule = require('./benchmark_test_00296');
const pinUnitsModule = require('./benchmark_test_00298');
const finalizeWorkordersModule = require('./benchmark_test_00301');
const { createSegments } = require('./benchmark_test_00307');
const assignMilestonesModule = require('./benchmark_test_00308');
const transferReturnsModule = require('./benchmark_test_00309');
const { rankBalances } = require('./benchmark_test_00312');
const { confirmItineraries, storeConfirmItineraries } = require('./benchmark_test_00313');
const { mergeRosters } = require('./benchmark_test_00316');
const { rescheduleDepartments } = require('./benchmark_test_00318');
const trackDiscountsModule = require('./benchmark_test_00319');
const settleAddressesModule = require('./benchmark_test_00320');
const closeRefundsModule = require('./benchmark_test_00321');
const activateTasksModule = require('./benchmark_test_00324');
const { rankCarriers } = require('./benchmark_test_00325');
const approveWishlistsModule = require('./benchmark_test_00327');
const mergeGuestsModule = require('./benchmark_test_00332');
const settleExpensesModule = require('./benchmark_test_00333');
const confirmProjectsModule = require('./benchmark_test_00337');
const showProductsModule = require('./benchmark_test_00338');
const { extendLocations } = require('./benchmark_test_00340');
const resumePromotionsModule = require('./benchmark_test_00341');
const { cancelPackages } = require('./benchmark_test_00345');
const detailPeriodsModule = require('./benchmark_test_00357');
const suspendClinicsModule = require('./benchmark_test_00358');
const confirmRewardsModule = require('./benchmark_test_00359');
const { reopenBalances } = require('./benchmark_test_00360');
const duplicateMenusModule = require('./benchmark_test_00362');
const planTrainingsModule = require('./benchmark_test_00369');
const activateTrainingsModule = require('./benchmark_test_00372');
const reopenAccountsModule = require('./benchmark_test_00374');
const unlockPlansModule = require('./benchmark_test_00377');
const duplicateProductsModule = require('./benchmark_test_00383');
const reschedulePledgesModule = require('./benchmark_test_00393');
const { finalizeChannels } = require('./benchmark_test_00396');
const restoreDonationsModule = require('./benchmark_test_00397');
const lockTasksModule = require('./benchmark_test_00399');
const assignFleetsModule = require('./benchmark_test_00400');
const summarizeBadgesModule = require('./benchmark_test_00404');
const unlockPatientsModule = require('./benchmark_test_00405');
const { estimateRosters } = require('./benchmark_test_00409');
const finalizeCampaignsModule = require('./benchmark_test_00410');
const planForecastsModule = require('./benchmark_test_00412');
const extendClaimsModule = require('./benchmark_test_00413');
const approveLotsModule = require('./benchmark_test_00417');
const estimateDeliveriesModule = require('./benchmark_test_00418');
const { restoreLoans } = require('./benchmark_test_00420');
const mergeTrainingsModule = require('./benchmark_test_00422');
const { rateFulfillments } = require('./benchmark_test_00423');
const rankKitsModule = require('./benchmark_test_00429');
const reconcileInspectionsModule = require('./benchmark_test_00431');
const { trackProposals } = require('./benchmark_test_00434');
const pauseDeliveriesModule = require('./benchmark_test_00438');
const { reconcilePrescriptions } = require('./benchmark_test_00444');
const { mergeJobs } = require('./benchmark_test_00449');
const { settleRatings } = require('./benchmark_test_00452');
const activateDevicesModule = require('./benchmark_test_00454');
const { updateAssets } = require('./benchmark_test_00456');
const { estimateCarts } = require('./benchmark_test_00458');
const reviewContractsModule = require('./benchmark_test_00462');
const cancelPaymentsModule = require('./benchmark_test_00469');
const transferFacilitiesModule = require('./benchmark_test_00470');
const lockAppointmentsModule = require('./benchmark_test_00472');
const pinPayoutsModule = require('./benchmark_test_00473');
const rateUnitsModule = require('./benchmark_test_00474');
const planClaimsModule = require('./benchmark_test_00477');
const rankSeasonsModule = require('./benchmark_test_00478');
const activatePayoutsModule = require('./benchmark_test_00480');
const estimateFulfillmentsModule = require('./benchmark_test_00481');
const trackRentalsModule = require('./benchmark_test_00491');
const createProductsModule = require('./benchmark_test_00492');
const settlePledgesModule = require('./benchmark_test_00493');
const settleContractsModule = require('./benchmark_test_00501');
const extendVenuesModule = require('./benchmark_test_00504');
const splitSubscriptionsModule = require('./benchmark_test_00507');
const closeRewardsModule = require('./benchmark_test_00510');
const extendRentalsModule = require('./benchmark_test_00513');
const { archiveTerms } = require('./benchmark_test_00515');
const pauseVenuesModule = require('./benchmark_test_00516');
const reserveClaimsModule = require('./benchmark_test_00520');
const tallyDiscountsModule = require('./benchmark_test_00522');
const unlockMenusModule = require('./benchmark_test_00524');
const prioritizePledgesModule = require('./benchmark_test_00527');
const reassignBidsModule = require('./benchmark_test_00529');
const { notifyRegistrations } = require('./benchmark_test_00533');
const { lockTerms } = require('./benchmark_test_00535');
const reopenTermsModule = require('./benchmark_test_00543');
const reviewOrdersModule = require('./benchmark_test_00544');
const { mergePurchases } = require('./benchmark_test_00549');
const { scheduleWarranties } = require('./benchmark_test_00551');
const extendKitsModule = require('./benchmark_test_00557');
const { trackFulfillments } = require('./benchmark_test_00559');
const { holdVendors } = require('./benchmark_test_00561');
const { finalizeParcels } = require('./benchmark_test_00565');
const lockBudgetsModule = require('./benchmark_test_00568');
const submitDeliveriesModule = require('./benchmark_test_00572');
const rescheduleParcelsModule = require('./benchmark_test_00573');
const updateVehiclesModule = require('./benchmark_test_00574');
const { suspendParcels, storeSuspendParcels } = require('./benchmark_test_00575');
const { confirmDevices } = require('./benchmark_test_00577');
const archiveWarrantiesModule = require('./benchmark_test_00580');
const holdVehiclesModule = require('./benchmark_test_00587');
const detailTenantsModule = require('./benchmark_test_00588');
const summarizeOrdersModule = require('./benchmark_test_00589');
const scheduleGuestsModule = require('./benchmark_test_00592');
const confirmAccountsModule = require('./benchmark_test_00596');
const rescheduleClaimsModule = require('./benchmark_test_00597');
const { prioritizeCoupons } = require('./benchmark_test_00599');
const splitSuppliersModule = require('./benchmark_test_00604');
const { updateParcels } = require('./benchmark_test_00608');
const { pauseTickets } = require('./benchmark_test_00609');
const restoreDispatchesModule = require('./benchmark_test_00610');
const holdCoursesModule = require('./benchmark_test_00613');
const publishJobsModule = require('./benchmark_test_00617');
const ratePackagesModule = require('./benchmark_test_00619');
const { cancelForecasts } = require('./benchmark_test_00620');
const confirmToursModule = require('./benchmark_test_00627');
const rateCouponsModule = require('./benchmark_test_00629');
const resumeTripsModule = require('./benchmark_test_00634');
const batchOrdersModule = require('./benchmark_test_00635');
const { reopenListings } = require('./benchmark_test_00642');
const settleDepositsModule = require('./benchmark_test_00645');
const { holdClaims } = require('./benchmark_test_00646');
const detailFulfillmentsModule = require('./benchmark_test_00652');
const publishTasksModule = require('./benchmark_test_00659');
const pinDispatchesModule = require('./benchmark_test_00661');
const { cancelVehicles } = require('./benchmark_test_00662');
const transferContactsModule = require('./benchmark_test_00664');
const { prioritizeCarriers } = require('./benchmark_test_00665');
const { detailPortfolios } = require('./benchmark_test_00669');
const { restoreTransfers } = require('./benchmark_test_00670');
const summarizeRostersModule = require('./benchmark_test_00671');
const resumeEnrollmentsModule = require('./benchmark_test_00673');
const prioritizeForecastsModule = require('./benchmark_test_00682');
const submitVouchersModule = require('./benchmark_test_00683');
const { prioritizeAddresses } = require('./benchmark_test_00686');
const reviewFacilitiesModule = require('./benchmark_test_00687');
const settleDiscountsModule = require('./benchmark_test_00692');
const activateListingsModule = require('./benchmark_test_00697');
const summarizeTasksModule = require('./benchmark_test_00699');
const priceCarriersModule = require('./benchmark_test_00700');
const { duplicatePatients } = require('./benchmark_test_00703');
const { settleLots } = require('./benchmark_test_00708');
const detailVenuesModule = require('./benchmark_test_00714');
const { summarizeSuppliers } = require('./benchmark_test_00716');
const finalizeJobsModule = require('./benchmark_test_00718');
const resumeAccountsModule = require('./benchmark_test_00720');
const reopenItinerariesModule = require('./benchmark_test_00725');
const resumeWarrantiesModule = require('./benchmark_test_00729');
const submitReviewsModule = require('./benchmark_test_00734');
const notifyLeadsModule = require('./benchmark_test_00745');
const extendReviewsModule = require('./benchmark_test_00748');
const detailPickupsModule = require('./benchmark_test_00749');
const transferOrdersModule = require('./benchmark_test_00751');
const pauseAssetsModule = require('./benchmark_test_00756');
const { reopenContracts } = require('./benchmark_test_00757');
const duplicateDriversModule = require('./benchmark_test_00759');
const reconcileTermsModule = require('./benchmark_test_00762');
const confirmPatientsModule = require('./benchmark_test_00763');
const archiveDriversModule = require('./benchmark_test_00764');
const holdCouponsModule = require('./benchmark_test_00769');
const mergeBadgesModule = require('./benchmark_test_00770');
const priceWarehousesModule = require('./benchmark_test_00773');
const tallyDonationsModule = require('./benchmark_test_00775');
const planCampaignsModule = require('./benchmark_test_00780');
const showGrantsModule = require('./benchmark_test_00781');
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
require('./benchmark_test_00002')(app);
app.use('/quotes', require('./benchmark_test_00003'));
app.route('/segments/duplicate').post(duplicateSegments);
require('./benchmark_test_00006')(app);
app.use('/shifts', require('./benchmark_test_00008'));
require('./benchmark_test_00009')(app);
app.route('/parcels/pause').post(pauseParcels);
app.post('/payments/transfer', require('./benchmark_test_00012').transferPayments);
app.post('/payments/transfer/draft', require('./benchmark_test_00012').storeTransferPayments);
app.route('/warehouses/reschedule/:id').post(rescheduleWarehouses);
app.route('/expenses/close').post(closeExpensesModule.closeExpenses);
app.route('/expenses/close/draft').post(closeExpensesModule.storeCloseExpenses);
require('./benchmark_test_00018')(app);
app.route('/packages/submit').post(submitPackagesModule.submitPackages);
app.route('/suppliers/list').post(listSuppliersModule.listSuppliers);
app.post('/listings/plan', require('./benchmark_test_00021'));
app.route('/articles/prioritize/:id').post(prioritizeArticlesModule.prioritizeArticles);
app.route('/prescriptions/publish').post(publishPrescriptionsModule.publishPrescriptions);
app.post('/departments/pause', require('./benchmark_test_00028'));
app.post('/batches/submit/:id', require('./benchmark_test_00029').submitBatches);
app.use('/units', require('./benchmark_test_00030'));
app.route('/categories/tally').post(tallyCategories);
app.post('/warehouses/notify', require('./benchmark_test_00032'));
app.route('/bookings/show').post(showBookingsModule.showBookings);
app.route('/reviews/update').post(updateReviews);
app.post('/enrollments/archive', require('./benchmark_test_00037'));
app.post('/appointments/resume', require('./benchmark_test_00038'));
require('./benchmark_test_00041')(app);
app.use('/timesheets', require('./benchmark_test_00042'));
app.post('/prices/create', require('./benchmark_test_00043'));
app.post('/surveys/reschedule', require('./benchmark_test_00044').rescheduleSurveys);
app.post('/surveys/reschedule/draft', require('./benchmark_test_00044').storeRescheduleSurveys);
app.use('/vouchers', require('./benchmark_test_00046'));
app.post('/rentals/reopen', require('./benchmark_test_00047'));
require('./benchmark_test_00048')(app);
app.route('/prices/split').post(splitPricesModule.splitPrices);
app.route('/partners/reschedule').post(reschedulePartnersModule.reschedulePartners);
app.post('/tenants/pin', require('./benchmark_test_00052').pinTenants);
app.post('/patients/reconcile', require('./benchmark_test_00053').reconcilePatients);
app.route('/kits/finalize').post(finalizeKitsModule.finalizeKits);
app.route('/subscriptions/schedule').post(scheduleSubscriptions);
require('./benchmark_test_00056')(app);
require('./benchmark_test_00059')(app);
app.use('/budgets', require('./benchmark_test_00060'));
app.post('/parcels/review', require('./benchmark_test_00061').reviewParcels);
app.post('/customers/duplicate', require('./benchmark_test_00062').duplicateCustomers);
app.post('/expenses/extend', require('./benchmark_test_00063').extendExpenses);
app.post('/kits/transfer', require('./benchmark_test_00064').transferKits);
app.post('/kits/transfer/draft', require('./benchmark_test_00064').storeTransferKits);
app.post('/prices/duplicate', require('./benchmark_test_00067'));
app.route('/subscriptions/notify').post(notifySubscriptions);
app.use('/positions', require('./benchmark_test_00069'));
require('./benchmark_test_00071')(app);
app.route('/deliveries/resume').post(resumeDeliveries);
app.route('/projects/finalize').post(finalizeProjects);
require('./benchmark_test_00077')(app);
app.route('/estimates/reopen').post(reopenEstimates);
app.use('/donations', require('./benchmark_test_00079'));
require('./benchmark_test_00080')(app);
app.route('/jobs/cancel').post(cancelJobs);
app.use('/appointments', require('./benchmark_test_00082'));
require('./benchmark_test_00084')(app);
app.use('/reviews', require('./benchmark_test_00085'));
app.route('/departments/archive/:id').post(archiveDepartmentsModule.archiveDepartments);
app.use('/packages', require('./benchmark_test_00088'));
app.post('/itineraries/suspend', require('./benchmark_test_00089'));
app.post('/claims/price', require('./benchmark_test_00090').priceClaims);
app.use('/customers', require('./benchmark_test_00091'));
app.use('/badges', require('./benchmark_test_00092'));
app.route('/pledges/estimate').post(estimatePledges);
app.post('/invoices/transfer', require('./benchmark_test_00094').transferInvoices);
app.use('/payouts', require('./benchmark_test_00095'));
app.use('/customers', require('./benchmark_test_00096'));
app.post('/warranties/batch', require('./benchmark_test_00097'));
app.post('/warranties/batch/draft', require('./benchmark_test_00097').storeBatchWarranties);
app.post('/products/merge', require('./benchmark_test_00099'));
app.post('/tickets/notify', require('./benchmark_test_00100').notifyTickets);
require('./benchmark_test_00101')(app);
app.use('/budgets', require('./benchmark_test_00103'));
app.use('/agreements', require('./benchmark_test_00105'));
app.use('/segments', require('./benchmark_test_00106'));
app.use('/forecasts', require('./benchmark_test_00107'));
app.route('/allocations/detail').post(detailAllocations);
require('./benchmark_test_00109')(app);
app.post('/deposits/update', require('./benchmark_test_00110'));
app.post('/patients/publish', require('./benchmark_test_00112').publishPatients);
app.route('/periods/batch').post(batchPeriods);
app.route('/rewards/submit').post(submitRewardsModule.submitRewards);
app.route('/rewards/submit/draft').post(submitRewardsModule.storeSubmitRewards);
app.post('/addresses/restore', require('./benchmark_test_00117'));
app.route('/fulfillments/submit').post(submitFulfillmentsModule.submitFulfillments);
app.use('/rentals', require('./benchmark_test_00120'));
require('./benchmark_test_00125')(app);
app.post('/refunds/finalize', require('./benchmark_test_00127').finalizeRefunds);
app.post('/periods/update', require('./benchmark_test_00128'));
app.use('/programs', require('./benchmark_test_00129'));
app.post('/invoices/restore', require('./benchmark_test_00130'));
require('./benchmark_test_00131')(app);
app.use('/segments', require('./benchmark_test_00132'));
app.use('/teams', require('./benchmark_test_00133'));
app.use('/prices', require('./benchmark_test_00134'));
app.post('/carriers/unlock', require('./benchmark_test_00135').unlockCarriers);
app.route('/discounts/pause').post(pauseDiscountsModule.pauseDiscounts);
app.post('/donations/suspend', require('./benchmark_test_00137'));
app.use('/estimates', require('./benchmark_test_00138'));
app.use('/products', require('./benchmark_test_00139'));
app.route('/badges/assign').post(assignBadgesModule.assignBadges);
app.route('/tours/lock').post(lockToursModule.lockTours);
app.route('/ratings/show').post(showRatings);
app.use('/contacts', require('./benchmark_test_00146'));
app.use('/promotions', require('./benchmark_test_00150'));
app.route('/timesheets/plan').post(planTimesheets);
app.route('/transfers/show').post(showTransfers);
app.post('/quotes/reserve', require('./benchmark_test_00154').reserveQuotes);
app.use('/allocations', require('./benchmark_test_00155'));
app.route('/channels/settle').post(settleChannelsModule.settleChannels);
require('./benchmark_test_00157')(app);
require('./benchmark_test_00158')(app);
app.use('/plans', require('./benchmark_test_00159'));
app.route('/credits/finalize').post(finalizeCreditsModule.finalizeCredits);
app.use('/forecasts', require('./benchmark_test_00164'));
require('./benchmark_test_00165')(app);
app.post('/deposits/rank', require('./benchmark_test_00167').rankDeposits);
app.post('/branches/transfer', require('./benchmark_test_00168'));
require('./benchmark_test_00169')(app);
app.post('/invoices/close', require('./benchmark_test_00170'));
app.post('/tasks/hold', require('./benchmark_test_00173').holdTasks);
app.use('/tickets', require('./benchmark_test_00175'));
app.route('/enrollments/schedule').post(scheduleEnrollments);
app.use('/inspections', require('./benchmark_test_00181'));
app.post('/forecasts/rank', require('./benchmark_test_00182').rankForecasts);
app.use('/plans', require('./benchmark_test_00183'));
app.use('/visits', require('./benchmark_test_00184'));
app.post('/grants/extend', require('./benchmark_test_00185').extendGrants);
app.route('/kits/rate').post(rateKitsModule.rateKits);
require('./benchmark_test_00188')(app);
require('./benchmark_test_00189')(app);
app.use('/prices', require('./benchmark_test_00190'));
app.route('/installments/transfer/:id').post(transferInstallments);
require('./benchmark_test_00192')(app);
app.route('/packages/close').post(closePackagesModule.closePackages);
app.route('/budgets/approve').post(approveBudgetsModule.approveBudgets);
app.route('/donations/activate').post(activateDonationsModule.activateDonations);
app.route('/ratings/transfer').post(transferRatingsModule.transferRatings);
require('./benchmark_test_00198')(app);
app.post('/terms/activate', require('./benchmark_test_00199').activateTerms);
app.route('/jobs/transfer').post(transferJobs);
app.post('/refunds/approve', require('./benchmark_test_00201'));
app.post('/inspections/schedule', require('./benchmark_test_00202'));
app.route('/itineraries/settle').post(settleItineraries);
app.route('/allocations/pause').post(pauseAllocationsModule.pauseAllocations);
app.route('/warranties/cancel').post(cancelWarrantiesModule.cancelWarranties);
app.route('/promotions/reserve').post(reservePromotionsModule.reservePromotions);
app.post('/budgets/price', require('./benchmark_test_00209').priceBudgets);
app.route('/loans/batch').post(batchLoansModule.batchLoans);
app.route('/loans/batch/draft').post(batchLoansModule.storeBatchLoans);
app.use('/quotes', require('./benchmark_test_00211'));
app.use('/portfolios', require('./benchmark_test_00212'));
app.use('/contracts', require('./benchmark_test_00214'));
app.route('/prescriptions/resume/:id').post(resumePrescriptionsModule.resumePrescriptions);
require('./benchmark_test_00218')(app);
app.route('/units/lock').post(lockUnits);
app.route('/prescriptions/cancel/:id').post(cancelPrescriptions);
app.use('/vouchers', require('./benchmark_test_00221'));
require('./benchmark_test_00222')(app);
app.use('/tickets', require('./benchmark_test_00223'));
app.post('/allocations/resume/:id', require('./benchmark_test_00224'));
app.use('/categories', require('./benchmark_test_00225'));
app.route('/warehouses/create').post(createWarehouses);
app.use('/positions', require('./benchmark_test_00228'));
app.post('/products/prioritize', require('./benchmark_test_00229'));
app.route('/fulfillments/update').post(updateFulfillments);
app.use('/subscriptions', require('./benchmark_test_00232'));
app.use('/carts', require('./benchmark_test_00233'));
app.post('/partners/pin', require('./benchmark_test_00234'));
app.use('/collections', require('./benchmark_test_00235'));
app.use('/memberships', require('./benchmark_test_00236'));
app.post('/parcels/hold', require('./benchmark_test_00237'));
app.post('/stores/rank', require('./benchmark_test_00238').rankStores);
app.post('/memberships/close', require('./benchmark_test_00239').closeMemberships);
app.post('/contacts/restore', require('./benchmark_test_00240'));
require('./benchmark_test_00241')(app);
app.route('/refunds/pause').post(pauseRefunds);
app.route('/refunds/pause/draft').post(storePauseRefunds);
app.route('/contracts/publish').post(publishContractsModule.publishContracts);
app.post('/terms/submit', require('./benchmark_test_00247'));
app.post('/periods/approve', require('./benchmark_test_00248'));
app.use('/carts', require('./benchmark_test_00249'));
app.post('/payouts/cancel/:id', require('./benchmark_test_00250').cancelPayouts);
app.use('/trainings', require('./benchmark_test_00251'));
app.use('/ratings', require('./benchmark_test_00252'));
app.post('/pickups/activate', require('./benchmark_test_00253'));
app.route('/clinics/close').post(closeClinics);
app.route('/rosters/close').post(closeRostersModule.closeRosters);
app.route('/shifts/extend').post(extendShiftsModule.extendShifts);
app.post('/fulfillments/publish/:id', require('./benchmark_test_00264'));
require('./benchmark_test_00266')(app);
app.use('/forecasts', require('./benchmark_test_00267'));
app.route('/plans/track').post(trackPlans);
require('./benchmark_test_00270')(app);
require('./benchmark_test_00272')(app);
app.post('/articles/activate', require('./benchmark_test_00273').activateArticles);
require('./benchmark_test_00274')(app);
app.route('/jobs/close').post(closeJobs);
app.post('/installments/detail/:id', require('./benchmark_test_00278').detailInstallments);
app.post('/benefits/reassign', require('./benchmark_test_00280'));
require('./benchmark_test_00282')(app);
app.post('/payments/reassign', require('./benchmark_test_00284').reassignPayments);
app.route('/refunds/lock').post(lockRefunds);
app.post('/invoices/create', require('./benchmark_test_00287').createInvoices);
require('./benchmark_test_00288')(app);
app.post('/vendors/submit', require('./benchmark_test_00289').submitVendors);
require('./benchmark_test_00294')(app);
app.route('/units/pin').post(pinUnitsModule.pinUnits);
require('./benchmark_test_00300')(app);
app.post('/tours/reconcile', require('./benchmark_test_00302').reconcileTours);
app.post('/tours/reconcile/draft', require('./benchmark_test_00302').storeReconcileTours);
app.use('/deliveries', require('./benchmark_test_00303'));
require('./benchmark_test_00305')(app);
app.use('/guests', require('./benchmark_test_00306'));
app.route('/segments/create').post(createSegments);
require('./benchmark_test_00310')(app);
app.post('/tours/schedule/:id', require('./benchmark_test_00311').scheduleTours);
app.route('/balances/rank').post(rankBalances);
app.route('/itineraries/confirm').post(confirmItineraries);
app.route('/itineraries/confirm/draft').post(storeConfirmItineraries);
app.use('/donations', require('./benchmark_test_00314'));
app.post('/seasons/publish', require('./benchmark_test_00315'));
app.route('/rosters/merge').post(mergeRosters);
app.use('/donations', require('./benchmark_test_00317'));
app.route('/departments/reschedule').post(rescheduleDepartments);
app.route('/discounts/track').post(trackDiscountsModule.trackDiscounts);
app.route('/discounts/track/draft').post(trackDiscountsModule.storeTrackDiscounts);
app.route('/refunds/close').post(closeRefundsModule.closeRefunds);
app.post('/leases/reconcile', require('./benchmark_test_00322'));
app.route('/carriers/rank').post(rankCarriers);
app.post('/enrollments/tally/:id', require('./benchmark_test_00326').tallyEnrollments);
app.post('/terms/finalize', require('./benchmark_test_00328'));
app.use('/timesheets', require('./benchmark_test_00329'));
require('./benchmark_test_00330')(app);
app.route('/guests/merge').post(mergeGuestsModule.mergeGuests);
app.route('/expenses/settle').post(settleExpensesModule.settleExpenses);
app.use('/refunds', require('./benchmark_test_00335'));
app.post('/visits/activate', require('./benchmark_test_00336'));
app.post('/visits/activate/draft', require('./benchmark_test_00336').storeActivateVisits);
app.route('/projects/confirm').post(confirmProjectsModule.confirmProjects);
app.route('/locations/extend').post(extendLocations);
app.post('/jobs/duplicate', require('./benchmark_test_00343'));
app.post('/articles/tally', require('./benchmark_test_00344'));
app.route('/packages/cancel').post(cancelPackages);
app.post('/warranties/merge', require('./benchmark_test_00346').mergeWarranties);
app.use('/returns', require('./benchmark_test_00347'));
require('./benchmark_test_00348')(app);
require('./benchmark_test_00349')(app);
app.post('/drivers/approve', require('./benchmark_test_00350').approveDrivers);
app.post('/segments/split', require('./benchmark_test_00351'));
app.post('/segments/split/draft', require('./benchmark_test_00351').storeSplitSegments);
app.post('/promotions/notify', require('./benchmark_test_00352').notifyPromotions);
app.post('/campaigns/confirm', require('./benchmark_test_00353').confirmCampaigns);
app.post('/programs/cancel', require('./benchmark_test_00354'));
app.route('/periods/detail').post(detailPeriodsModule.detailPeriods);
app.route('/clinics/suspend').post(suspendClinicsModule.suspendClinics);
app.route('/rewards/confirm/:id').post(confirmRewardsModule.confirmRewards);
app.route('/balances/reopen').post(reopenBalances);
app.post('/grants/notify', require('./benchmark_test_00361').notifyGrants);
app.use('/addresses', require('./benchmark_test_00364'));
app.post('/categories/restore', require('./benchmark_test_00365').restoreCategories);
app.post('/vendors/create', require('./benchmark_test_00366'));
app.post('/payments/reschedule', require('./benchmark_test_00367'));
app.use('/discounts', require('./benchmark_test_00370'));
require('./benchmark_test_00371')(app);
app.post('/registrations/batch', require('./benchmark_test_00373').batchRegistrations);
app.route('/accounts/reopen').post(reopenAccountsModule.reopenAccounts);
app.route('/plans/unlock').post(unlockPlansModule.unlockPlans);
app.post('/units/reserve', require('./benchmark_test_00378'));
app.post('/vouchers/track', require('./benchmark_test_00380'));
app.post('/carriers/tally/:id', require('./benchmark_test_00382').tallyCarriers);
app.route('/products/duplicate').post(duplicateProductsModule.duplicateProducts);
app.post('/deposits/lock', require('./benchmark_test_00384').lockDeposits);
app.post('/wishlists/confirm', require('./benchmark_test_00385').confirmWishlists);
app.post('/expenses/price', require('./benchmark_test_00386').priceExpenses);
app.post('/prescriptions/assign', require('./benchmark_test_00387').assignPrescriptions);
app.post('/badges/reserve', require('./benchmark_test_00389').reserveBadges);
require('./benchmark_test_00390')(app);
require('./benchmark_test_00391')(app);
app.use('/rosters', require('./benchmark_test_00392'));
app.post('/vehicles/rank', require('./benchmark_test_00395').rankVehicles);
app.route('/channels/finalize').post(finalizeChannels);
app.post('/bids/prioritize', require('./benchmark_test_00398'));
app.route('/tasks/lock').post(lockTasksModule.lockTasks);
app.route('/fleets/assign').post(assignFleetsModule.assignFleets);
app.route('/fleets/assign/draft').post(assignFleetsModule.storeAssignFleets);
app.use('/units', require('./benchmark_test_00401'));
app.route('/badges/summarize').post(summarizeBadgesModule.summarizeBadges);
app.route('/patients/unlock').post(unlockPatientsModule.unlockPatients);
app.post('/kits/plan', require('./benchmark_test_00408').planKits);
app.route('/rosters/estimate').post(estimateRosters);
require('./benchmark_test_00411')(app);
app.post('/contacts/cancel', require('./benchmark_test_00414').cancelContacts);
require('./benchmark_test_00415')(app);
require('./benchmark_test_00416')(app);
app.route('/lots/approve').post(approveLotsModule.approveLots);
app.route('/loans/restore').post(restoreLoans);
app.route('/fulfillments/rate').post(rateFulfillments);
app.post('/channels/prioritize', require('./benchmark_test_00425'));
app.use('/clinics', require('./benchmark_test_00427'));
app.post('/grants/hold', require('./benchmark_test_00428').holdGrants);
app.post('/seasons/resume', require('./benchmark_test_00430'));
app.route('/inspections/reconcile').post(reconcileInspectionsModule.reconcileInspections);
app.use('/deposits', require('./benchmark_test_00432'));
app.route('/proposals/track').post(trackProposals);
require('./benchmark_test_00435')(app);
require('./benchmark_test_00436')(app);
app.route('/deliveries/pause').post(pauseDeliveriesModule.pauseDeliveries);
app.post('/terms/update', require('./benchmark_test_00439').updateTerms);
require('./benchmark_test_00440')(app);
app.use('/estimates', require('./benchmark_test_00441'));
app.post('/venues/reserve', require('./benchmark_test_00442'));
require('./benchmark_test_00443')(app);
app.route('/prescriptions/reconcile').post(reconcilePrescriptions);
app.post('/segments/track', require('./benchmark_test_00445'));
app.post('/batches/reassign', require('./benchmark_test_00446'));
app.post('/collections/hold', require('./benchmark_test_00447'));
app.use('/lessons', require('./benchmark_test_00448'));
app.route('/jobs/merge').post(mergeJobs);
app.post('/deliveries/rank', require('./benchmark_test_00450'));
require('./benchmark_test_00451')(app);
app.route('/ratings/settle').post(settleRatings);
app.use('/parcels', require('./benchmark_test_00453'));
app.route('/assets/update').post(updateAssets);
require('./benchmark_test_00457')(app);
app.route('/carts/estimate').post(estimateCarts);
require('./benchmark_test_00459')(app);
require('./benchmark_test_00460')(app);
app.route('/contracts/review').post(reviewContractsModule.reviewContracts);
app.post('/kits/suspend', require('./benchmark_test_00464').suspendKits);
require('./benchmark_test_00466')(app);
app.use('/venues', require('./benchmark_test_00468'));
app.route('/payments/cancel/:id').post(cancelPaymentsModule.cancelPayments);
app.route('/appointments/lock').post(lockAppointmentsModule.lockAppointments);
app.route('/payouts/pin').post(pinPayoutsModule.pinPayouts);
app.route('/units/rate/:id').post(rateUnitsModule.rateUnits);
app.use('/rosters', require('./benchmark_test_00475'));
app.use('/receipts', require('./benchmark_test_00476'));
app.route('/claims/plan').post(planClaimsModule.planClaims);
app.route('/seasons/rank').post(rankSeasonsModule.rankSeasons);
app.route('/seasons/rank/draft').post(rankSeasonsModule.storeRankSeasons);
app.route('/fulfillments/estimate/:id').post(estimateFulfillmentsModule.estimateFulfillments);
app.post('/forecasts/pin', require('./benchmark_test_00482'));
app.use('/itineraries', require('./benchmark_test_00483'));
app.use('/dispatches', require('./benchmark_test_00485'));
app.use('/devices', require('./benchmark_test_00489'));
app.post('/events/merge', require('./benchmark_test_00490').mergeEvents);
app.route('/rentals/track').post(trackRentalsModule.trackRentals);
app.route('/pledges/settle').post(settlePledgesModule.settlePledges);
app.post('/benefits/schedule', require('./benchmark_test_00494').scheduleBenefits);
app.use('/partners', require('./benchmark_test_00495'));
app.post('/addresses/notify', require('./benchmark_test_00496').notifyAddresses);
app.post('/clinics/plan', require('./benchmark_test_00499'));
require('./benchmark_test_00500')(app);
require('./benchmark_test_00502')(app);
app.use('/itineraries', require('./benchmark_test_00503'));
app.use('/departments', require('./benchmark_test_00505'));
app.use('/prices', require('./benchmark_test_00509'));
app.post('/leases/settle', require('./benchmark_test_00511').settleLeases);
app.post('/vehicles/summarize', require('./benchmark_test_00512').summarizeVehicles);
app.route('/terms/archive').post(archiveTerms);
app.route('/venues/pause').post(pauseVenuesModule.pauseVenues);
app.use('/plans', require('./benchmark_test_00518'));
app.use('/campaigns', require('./benchmark_test_00519'));
require('./benchmark_test_00521')(app);
app.route('/menus/unlock').post(unlockMenusModule.unlockMenus);
require('./benchmark_test_00525')(app);
app.use('/registrations', require('./benchmark_test_00526'));
app.use('/branches', require('./benchmark_test_00528'));
app.post('/collections/unlock', require('./benchmark_test_00530'));
app.post('/prescriptions/lock', require('./benchmark_test_00531'));
app.route('/registrations/notify').post(notifyRegistrations);
require('./benchmark_test_00534')(app);
app.route('/terms/lock').post(lockTerms);
app.use('/warranties', require('./benchmark_test_00536'));
app.use('/leads', require('./benchmark_test_00537'));
app.post('/prices/review', require('./benchmark_test_00538'));
app.use('/channels', require('./benchmark_test_00539'));
require('./benchmark_test_00540')(app);
app.post('/bids/suspend', require('./benchmark_test_00541'));
app.use('/discounts', require('./benchmark_test_00542'));
app.route('/terms/reopen').post(reopenTermsModule.reopenTerms);
app.route('/orders/review').post(reviewOrdersModule.reviewOrders);
require('./benchmark_test_00545')(app);
app.use('/suppliers', require('./benchmark_test_00546'));
require('./benchmark_test_00548')(app);
app.route('/purchases/merge').post(mergePurchases);
app.post('/customers/hold', require('./benchmark_test_00550'));
app.route('/warranties/schedule').post(scheduleWarranties);
app.post('/collections/split', require('./benchmark_test_00552'));
app.use('/wishlists', require('./benchmark_test_00554'));
app.use('/branches', require('./benchmark_test_00555'));
app.route('/kits/extend').post(extendKitsModule.extendKits);
require('./benchmark_test_00558')(app);
app.route('/fulfillments/track').post(trackFulfillments);
app.route('/vendors/hold').post(holdVendors);
app.post('/programs/schedule', require('./benchmark_test_00562').schedulePrograms);
app.post('/bids/reserve', require('./benchmark_test_00564'));
app.route('/parcels/finalize').post(finalizeParcels);
require('./benchmark_test_00566')(app);
app.use('/partners', require('./benchmark_test_00567'));
app.post('/balances/split', require('./benchmark_test_00570').splitBalances);
app.use('/allocations', require('./benchmark_test_00571'));
app.route('/deliveries/submit').post(submitDeliveriesModule.submitDeliveries);
app.route('/parcels/reschedule').post(rescheduleParcelsModule.rescheduleParcels);
app.route('/parcels/suspend').post(suspendParcels);
app.route('/parcels/suspend/draft').post(storeSuspendParcels);
require('./benchmark_test_00576')(app);
app.route('/devices/confirm/:id').post(confirmDevices);
app.use('/vendors', require('./benchmark_test_00578'));
app.post('/estimates/track', require('./benchmark_test_00579').trackEstimates);
app.route('/warranties/archive').post(archiveWarrantiesModule.archiveWarranties);
app.use('/deposits', require('./benchmark_test_00581'));
app.post('/rewards/approve', require('./benchmark_test_00584').approveRewards);
app.post('/rewards/approve/draft', require('./benchmark_test_00584').storeApproveRewards);
app.post('/categories/publish/:id', require('./benchmark_test_00585'));
require('./benchmark_test_00586')(app);
app.route('/tenants/detail').post(detailTenantsModule.detailTenants);
app.route('/orders/summarize').post(summarizeOrdersModule.summarizeOrders);
app.use('/shipments', require('./benchmark_test_00590'));
require('./benchmark_test_00591')(app);
app.use('/invoices', require('./benchmark_test_00593'));
app.use('/units', require('./benchmark_test_00595'));
app.use('/memberships', require('./benchmark_test_00598'));
app.route('/coupons/prioritize').post(prioritizeCoupons);
app.post('/carriers/merge', require('./benchmark_test_00602').mergeCarriers);
app.post('/returns/show', require('./benchmark_test_00603').showReturns);
app.post('/teams/batch', require('./benchmark_test_00605'));
app.use('/milestones', require('./benchmark_test_00606'));
app.post('/collections/archive', require('./benchmark_test_00607'));
app.route('/parcels/update').post(updateParcels);
app.route('/tickets/pause').post(pauseTickets);
app.route('/dispatches/restore').post(restoreDispatchesModule.restoreDispatches);
require('./benchmark_test_00611')(app);
app.use('/promotions', require('./benchmark_test_00615'));
app.use('/deliveries', require('./benchmark_test_00618'));
app.route('/packages/rate').post(ratePackagesModule.ratePackages);
app.route('/forecasts/cancel').post(cancelForecasts);
app.post('/appointments/price', require('./benchmark_test_00621').priceAppointments);
require('./benchmark_test_00622')(app);
app.use('/enrollments', require('./benchmark_test_00625'));
require('./benchmark_test_00626')(app);
require('./benchmark_test_00628')(app);
require('./benchmark_test_00630')(app);
app.use('/tickets', require('./benchmark_test_00631'));
app.post('/transfers/price', require('./benchmark_test_00632'));
app.post('/workorders/show', require('./benchmark_test_00633').showWorkorders);
app.route('/trips/resume').post(resumeTripsModule.resumeTrips);
app.post('/trips/merge', require('./benchmark_test_00636'));
app.post('/trips/merge/draft', require('./benchmark_test_00636').storeMergeTrips);
app.use('/fulfillments', require('./benchmark_test_00637'));
app.use('/loans', require('./benchmark_test_00638'));
app.use('/itineraries', require('./benchmark_test_00639'));
app.use('/units', require('./benchmark_test_00640'));
app.route('/listings/reopen').post(reopenListings);
app.use('/estimates', require('./benchmark_test_00644'));
app.route('/deposits/settle').post(settleDepositsModule.settleDeposits);
app.route('/claims/hold').post(holdClaims);
app.post('/appointments/transfer', require('./benchmark_test_00647'));
app.use('/facilities', require('./benchmark_test_00648'));
app.post('/campaigns/resume', require('./benchmark_test_00649'));
app.use('/wishlists', require('./benchmark_test_00650'));
app.route('/fulfillments/detail').post(detailFulfillmentsModule.detailFulfillments);
app.post('/prescriptions/review', require('./benchmark_test_00654'));
app.post('/devices/plan', require('./benchmark_test_00655').planDevices);
app.use('/pledges', require('./benchmark_test_00656'));
app.use('/milestones', require('./benchmark_test_00657'));
app.post('/memberships/resume', require('./benchmark_test_00658'));
require('./benchmark_test_00660')(app);
app.route('/vehicles/cancel').post(cancelVehicles);
app.route('/carriers/prioritize').post(prioritizeCarriers);
app.use('/discounts', require('./benchmark_test_00666'));
app.use('/surveys', require('./benchmark_test_00667'));
app.use('/enrollments', require('./benchmark_test_00668'));
app.route('/portfolios/detail').post(detailPortfolios);
app.route('/transfers/restore').post(restoreTransfers);
app.route('/rosters/summarize').post(summarizeRostersModule.summarizeRosters);
app.route('/enrollments/resume').post(resumeEnrollmentsModule.resumeEnrollments);
require('./benchmark_test_00675')(app);
app.use('/subscriptions', require('./benchmark_test_00676'));
app.post('/leases/unlock', require('./benchmark_test_00677').unlockLeases);
app.use('/wishlists', require('./benchmark_test_00678'));
app.post('/patients/reschedule', require('./benchmark_test_00679'));
app.use('/teams', require('./benchmark_test_00680'));
app.use('/estimates', require('./benchmark_test_00681'));
app.route('/forecasts/prioritize').post(prioritizeForecastsModule.prioritizeForecasts);
app.route('/vouchers/submit').post(submitVouchersModule.submitVouchers);
require('./benchmark_test_00684')(app);
require('./benchmark_test_00685')(app);
app.route('/addresses/prioritize').post(prioritizeAddresses);
app.use('/suppliers', require('./benchmark_test_00688'));
app.use('/registrations', require('./benchmark_test_00689'));
app.use('/allocations', require('./benchmark_test_00690'));
require('./benchmark_test_00691')(app);
app.post('/badges/archive', require('./benchmark_test_00693').archiveBadges);
app.use('/contacts', require('./benchmark_test_00694'));
app.post('/patients/pin', require('./benchmark_test_00695').pinPatients);
app.post('/customers/suspend', require('./benchmark_test_00696'));
app.post('/contacts/resume', require('./benchmark_test_00698'));
app.route('/tasks/summarize').post(summarizeTasksModule.summarizeTasks);
app.route('/carriers/price').post(priceCarriersModule.priceCarriers);
app.use('/vendors', require('./benchmark_test_00701'));
app.post('/lots/publish', require('./benchmark_test_00702').publishLots);
app.route('/patients/duplicate').post(duplicatePatients);
app.post('/reservations/archive', require('./benchmark_test_00704'));
app.use('/addresses', require('./benchmark_test_00706'));
app.post('/categories/reschedule', require('./benchmark_test_00707').rescheduleCategories);
app.route('/lots/settle').post(settleLots);
app.post('/assets/archive', require('./benchmark_test_00710').archiveAssets);
require('./benchmark_test_00712')(app);
app.post('/channels/archive', require('./benchmark_test_00713').archiveChannels);
app.route('/venues/detail').post(detailVenuesModule.detailVenues);
app.post('/balances/suspend/:id', require('./benchmark_test_00715').suspendBalances);
app.route('/suppliers/summarize').post(summarizeSuppliers);
require('./benchmark_test_00717')(app);
app.route('/jobs/finalize').post(finalizeJobsModule.finalizeJobs);
app.use('/tasks', require('./benchmark_test_00719'));
app.post('/segments/prioritize', require('./benchmark_test_00721'));
require('./benchmark_test_00723')(app);
require('./benchmark_test_00724')(app);
app.use('/suppliers', require('./benchmark_test_00726'));
app.use('/inspections', require('./benchmark_test_00728'));
app.route('/warranties/resume').post(resumeWarrantiesModule.resumeWarranties);
app.route('/warranties/resume/draft').post(resumeWarrantiesModule.storeResumeWarranties);
require('./benchmark_test_00730')(app);
app.post('/addresses/resume', require('./benchmark_test_00732').resumeAddresses);
app.use('/vendors', require('./benchmark_test_00733'));
app.use('/fleets', require('./benchmark_test_00735'));
app.post('/surveys/pause', require('./benchmark_test_00736'));
app.use('/orders', require('./benchmark_test_00737'));
app.post('/leads/hold', require('./benchmark_test_00739'));
app.post('/grants/archive', require('./benchmark_test_00740'));
require('./benchmark_test_00741')(app);
require('./benchmark_test_00742')(app);
app.post('/subscriptions/extend', require('./benchmark_test_00743'));
app.post('/shifts/pause', require('./benchmark_test_00744'));
app.route('/leads/notify').post(notifyLeadsModule.notifyLeads);
app.post('/itineraries/track', require('./benchmark_test_00746'));
app.use('/vehicles', require('./benchmark_test_00747'));
app.route('/reviews/extend').post(extendReviewsModule.extendReviews);
app.use('/jobs', require('./benchmark_test_00750'));
require('./benchmark_test_00755')(app);
app.route('/contracts/reopen').post(reopenContracts);
app.use('/allocations', require('./benchmark_test_00758'));
app.route('/drivers/duplicate').post(duplicateDriversModule.duplicateDrivers);
require('./benchmark_test_00761')(app);
app.route('/patients/confirm').post(confirmPatientsModule.confirmPatients);
app.post('/rosters/extend', require('./benchmark_test_00765').extendRosters);
app.post('/prices/list', require('./benchmark_test_00767').listPrices);
app.post('/portfolios/rate', require('./benchmark_test_00768').ratePortfolios);
app.use('/quotes', require('./benchmark_test_00771'));
app.post('/reviews/publish', require('./benchmark_test_00772'));
app.route('/warehouses/price').post(priceWarehousesModule.priceWarehouses);
app.post('/deposits/prioritize', require('./benchmark_test_00776'));
app.use('/transfers', require('./benchmark_test_00777'));
require('./benchmark_test_00778')(app);
require('./benchmark_test_00779')(app);
app.route('/campaigns/plan').post(planCampaignsModule.planCampaigns);
app.route('/grants/show').post(showGrantsModule.showGrants);
app.post('/devices/summarize/:id', require('./benchmark_test_00782'));
const routeTable = [
  { path: '/visits/rate', handler: rateVisitsModule.rateVisits },
  { path: '/itineraries/estimate', handler: estimateItinerariesModule.estimateItineraries },
  { path: '/invoices/reopen', handler: reopenInvoicesModule.reopenInvoices },
  { path: '/tickets/assign', handler: assignTicketsModule.assignTickets },
  { path: '/tickets/assign/draft', handler: assignTicketsModule.storeAssignTickets },
  { path: '/projects/tally', handler: tallyProjectsModule.tallyProjects },
  { path: '/wishlists/pause/:id', handler: pauseWishlistsModule.pauseWishlists },
  { path: '/leads/summarize', handler: summarizeLeadsModule.summarizeLeads },
  { path: '/dispatches/close', handler: closeDispatchesModule.closeDispatches },
  { path: '/appointments/unlock', handler: unlockAppointmentsModule.unlockAppointments },
  { path: '/projects/plan', handler: planProjectsModule.planProjects },
  { path: '/refunds/plan', handler: planRefundsModule.planRefunds },
  { path: '/teams/rate', handler: rateTeamsModule.rateTeams },
  { path: '/assets/summarize', handler: summarizeAssetsModule.summarizeAssets },
  { path: '/agreements/pause', handler: pauseAgreementsModule.pauseAgreements },
  { path: '/payments/approve', handler: approvePaymentsModule.approvePayments },
  { path: '/subscriptions/pin', handler: pinSubscriptionsModule.pinSubscriptions },
  { path: '/trainings/tally', handler: tallyTrainingsModule.tallyTrainings },
  { path: '/tickets/suspend', handler: suspendTicketsModule.suspendTickets },
  { path: '/wishlists/finalize', handler: finalizeWishlistsModule.finalizeWishlists },
  { path: '/agreements/reserve', handler: reserveAgreementsModule.reserveAgreements },
  { path: '/jobs/settle', handler: settleJobsModule.settleJobs },
  { path: '/trainings/rank', handler: rankTrainingsModule.rankTrainings },
  { path: '/forecasts/price', handler: priceForecastsModule.priceForecasts },
  { path: '/kits/list', handler: listKitsModule.listKits },
  { path: '/articles/summarize', handler: summarizeArticlesModule.summarizeArticles },
  { path: '/benefits/tally', handler: tallyBenefitsModule.tallyBenefits },
  { path: '/payouts/assign/:id', handler: assignPayoutsModule.assignPayouts },
  { path: '/vehicles/show', handler: showVehiclesModule.showVehicles },
  { path: '/vendors/assign', handler: assignVendorsModule.assignVendors },
  { path: '/tickets/review', handler: reviewTicketsModule.reviewTickets },
  { path: '/promotions/reassign', handler: reassignPromotionsModule.reassignPromotions },
  { path: '/workorders/finalize', handler: finalizeWorkordersModule.finalizeWorkorders },
  { path: '/milestones/assign', handler: assignMilestonesModule.assignMilestones },
  { path: '/returns/transfer', handler: transferReturnsModule.transferReturns },
  { path: '/addresses/settle', handler: settleAddressesModule.settleAddresses },
  { path: '/tasks/activate', handler: activateTasksModule.activateTasks },
  { path: '/wishlists/approve', handler: approveWishlistsModule.approveWishlists },
  { path: '/products/show', handler: showProductsModule.showProducts },
  { path: '/promotions/resume', handler: resumePromotionsModule.resumePromotions },
  { path: '/menus/duplicate', handler: duplicateMenusModule.duplicateMenus },
  { path: '/trainings/plan', handler: planTrainingsModule.planTrainings },
  { path: '/trainings/activate', handler: activateTrainingsModule.activateTrainings },
  { path: '/trainings/activate/draft', handler: activateTrainingsModule.storeActivateTrainings },
  { path: '/pledges/reschedule', handler: reschedulePledgesModule.reschedulePledges },
  { path: '/donations/restore', handler: restoreDonationsModule.restoreDonations },
  { path: '/campaigns/finalize', handler: finalizeCampaignsModule.finalizeCampaigns },
  { path: '/forecasts/plan', handler: planForecastsModule.planForecasts },
  { path: '/forecasts/plan/draft', handler: planForecastsModule.storePlanForecasts },
  { path: '/claims/extend', handler: extendClaimsModule.extendClaims },
  { path: '/deliveries/estimate', handler: estimateDeliveriesModule.estimateDeliveries },
  { path: '/trainings/merge', handler: mergeTrainingsModule.mergeTrainings },
  { path: '/kits/rank', handler: rankKitsModule.rankKits },
  { path: '/devices/activate', handler: activateDevicesModule.activateDevices },
  { path: '/facilities/transfer', handler: transferFacilitiesModule.transferFacilities },
  { path: '/payouts/activate', handler: activatePayoutsModule.activatePayouts },
  { path: '/products/create', handler: createProductsModule.createProducts },
  { path: '/contracts/settle', handler: settleContractsModule.settleContracts },
  { path: '/venues/extend', handler: extendVenuesModule.extendVenues },
  { path: '/subscriptions/split/:id', handler: splitSubscriptionsModule.splitSubscriptions },
  { path: '/rewards/close', handler: closeRewardsModule.closeRewards },
  { path: '/rentals/extend/:id', handler: extendRentalsModule.extendRentals },
  { path: '/claims/reserve', handler: reserveClaimsModule.reserveClaims },
  { path: '/discounts/tally', handler: tallyDiscountsModule.tallyDiscounts },
  { path: '/pledges/prioritize', handler: prioritizePledgesModule.prioritizePledges },
  { path: '/bids/reassign', handler: reassignBidsModule.reassignBids },
  { path: '/budgets/lock', handler: lockBudgetsModule.lockBudgets },
  { path: '/vehicles/update', handler: updateVehiclesModule.updateVehicles },
  { path: '/vehicles/hold', handler: holdVehiclesModule.holdVehicles },
  { path: '/guests/schedule', handler: scheduleGuestsModule.scheduleGuests },
  { path: '/accounts/confirm', handler: confirmAccountsModule.confirmAccounts },
  { path: '/claims/reschedule', handler: rescheduleClaimsModule.rescheduleClaims },
  { path: '/suppliers/split', handler: splitSuppliersModule.splitSuppliers },
  { path: '/courses/hold/:id', handler: holdCoursesModule.holdCourses },
  { path: '/jobs/publish', handler: publishJobsModule.publishJobs },
  { path: '/tours/confirm', handler: confirmToursModule.confirmTours },
  { path: '/coupons/rate', handler: rateCouponsModule.rateCoupons },
  { path: '/orders/batch', handler: batchOrdersModule.batchOrders },
  { path: '/tasks/publish', handler: publishTasksModule.publishTasks },
  { path: '/dispatches/pin', handler: pinDispatchesModule.pinDispatches },
  { path: '/contacts/transfer', handler: transferContactsModule.transferContacts },
  { path: '/contacts/transfer/draft', handler: transferContactsModule.storeTransferContacts },
  { path: '/facilities/review', handler: reviewFacilitiesModule.reviewFacilities },
  { path: '/discounts/settle', handler: settleDiscountsModule.settleDiscounts },
  { path: '/listings/activate', handler: activateListingsModule.activateListings },
  { path: '/accounts/resume', handler: resumeAccountsModule.resumeAccounts },
  { path: '/itineraries/reopen', handler: reopenItinerariesModule.reopenItineraries },
  { path: '/reviews/submit', handler: submitReviewsModule.submitReviews },
  { path: '/pickups/detail', handler: detailPickupsModule.detailPickups },
  { path: '/orders/transfer', handler: transferOrdersModule.transferOrders },
  { path: '/assets/pause', handler: pauseAssetsModule.pauseAssets },
  { path: '/terms/reconcile', handler: reconcileTermsModule.reconcileTerms },
  { path: '/drivers/archive', handler: archiveDriversModule.archiveDrivers },
  { path: '/coupons/hold', handler: holdCouponsModule.holdCoupons },
  { path: '/badges/merge', handler: mergeBadgesModule.mergeBadges },
  { path: '/donations/tally', handler: tallyDonationsModule.tallyDonations },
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
