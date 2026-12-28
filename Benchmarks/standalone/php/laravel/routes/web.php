<?php

use Illuminate\Support\Facades\Route;

Route::name('appointments.summarize')->post('/appointments/summarize', \App\Http\Controllers\SummarizeAppointmentsController::class);
Route::match(['post'], '/orders/extend', [\App\Http\Controllers\ExtendOrdersController::class, 'extendOrders']);
Route::match(['post'], '/memberships/tally', [\App\Http\Controllers\TallyMembershipsController::class, 'tallyMemberships']);
Route::prefix('programs')->group(function () {
    Route::post('list', \App\Http\Controllers\ListProgramsController::class);
});
Route::prefix('tours')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateToursController::class);
});
Route::controller(\App\Http\Controllers\CreateJobsController::class)->group(function () {
    Route::post('/jobs/create', 'createJobs');
});
Route::name('registrations.confirm')->post('/registrations/confirm', \App\Http\Controllers\ConfirmRegistrationsController::class);
Route::match(['post'], '/milestones/summarize', [\App\Http\Controllers\SummarizeMilestonesController::class, 'summarizeMilestones']);
Route::prefix('orders')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeOrdersController::class);
});
Route::prefix('vehicles')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateVehiclesController::class);
});
Route::match(['post'], '/tenants/pin', [\App\Http\Controllers\PinTenantsController::class, 'pinTenants']);
Route::name('devices.list')->post('/devices/list', \App\Http\Controllers\ListDevicesController::class);
Route::name('registrations.schedule')->post('/registrations/schedule', \App\Http\Controllers\ScheduleRegistrationsController::class);
Route::match(['post'], '/coupons/confirm', [\App\Http\Controllers\ConfirmCouponsController::class, 'confirmCoupons']);
Route::match(['post'], '/trips/transfer', [\App\Http\Controllers\TransferTripsController::class, 'transferTrips']);
Route::match(['post'], '/events/list', [\App\Http\Controllers\ListEventsController::class, 'listEvents']);
Route::controller(\App\Http\Controllers\SuspendAllocationsController::class)->group(function () {
    Route::post('/allocations/suspend', 'suspendAllocations');
});
Route::controller(\App\Http\Controllers\CreateTimesheetsController::class)->group(function () {
    Route::post('/timesheets/create', 'createTimesheets');
});
Route::name('subscriptions.review')->post('/subscriptions/review/{id}', \App\Http\Controllers\ReviewSubscriptionsController::class)->where('id', '.*');
Route::prefix('coupons')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceCouponsController::class);
});
Route::prefix('forecasts')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleForecastsController::class);
});
Route::name('grants.resume')->post('/grants/resume', \App\Http\Controllers\ResumeGrantsController::class);
Route::match(['post'], '/teams/settle', [\App\Http\Controllers\SettleTeamsController::class, 'settleTeams']);
Route::controller(\App\Http\Controllers\SettleArticlesController::class)->group(function () {
    Route::post('/articles/settle', 'settleArticles');
});
Route::controller(\App\Http\Controllers\SettleWarehousesController::class)->group(function () {
    Route::post('/warehouses/settle', 'settleWarehouses');
});
Route::match(['post'], '/bids/assign', [\App\Http\Controllers\AssignBidsController::class, 'assignBids']);
Route::match(['post'], '/visits/pin', [\App\Http\Controllers\PinVisitsController::class, 'pinVisits']);
Route::controller(\App\Http\Controllers\CancelAssetsController::class)->group(function () {
    Route::post('/assets/cancel', 'cancelAssets');
});
Route::name('products.review')->post('/products/review', \App\Http\Controllers\ReviewProductsController::class);
Route::match(['post'], '/venues/batch', [\App\Http\Controllers\BatchVenuesController::class, 'batchVenues']);
Route::controller(\App\Http\Controllers\SubmitProgramsController::class)->group(function () {
    Route::post('/programs/submit', 'submitPrograms');
});
Route::name('warehouses.plan')->post('/warehouses/plan', \App\Http\Controllers\PlanWarehousesController::class);
Route::match(['post'], '/expenses/track', [\App\Http\Controllers\TrackExpensesController::class, 'trackExpenses']);
Route::name('bids.detail')->post('/bids/detail', \App\Http\Controllers\DetailBidsController::class);
Route::controller(\App\Http\Controllers\EstimateInspectionsController::class)->group(function () {
    Route::post('/inspections/estimate', 'estimateInspections');
});
Route::controller(\App\Http\Controllers\AssignLoansController::class)->group(function () {
    Route::post('/loans/assign', 'assignLoans');
});
Route::prefix('warranties')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanWarrantiesController::class);
});
Route::controller(\App\Http\Controllers\ConfirmJobsController::class)->group(function () {
    Route::post('/jobs/confirm', 'confirmJobs');
});
Route::controller(\App\Http\Controllers\TallyDonationsController::class)->group(function () {
    Route::post('/donations/tally', 'tallyDonations');
});
Route::name('purchases.assign')->post('/purchases/assign', \App\Http\Controllers\AssignPurchasesController::class);
Route::name('loans.approve')->post('/loans/approve', \App\Http\Controllers\ApproveLoansController::class);
Route::controller(\App\Http\Controllers\TrackVouchersController::class)->group(function () {
    Route::post('/vouchers/track', 'trackVouchers');
});
Route::prefix('devices')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleDevicesController::class);
});
Route::controller(\App\Http\Controllers\EstimateSeasonsController::class)->group(function () {
    Route::post('/seasons/estimate', 'estimateSeasons');
});
Route::prefix('listings')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewListingsController::class);
});
Route::controller(\App\Http\Controllers\PauseTrainingsController::class)->group(function () {
    Route::post('/trainings/pause', 'pauseTrainings');
});
Route::controller(\App\Http\Controllers\TransferPackagesController::class)->group(function () {
    Route::post('/packages/transfer', 'transferPackages');
});
Route::name('dispatches.assign')->post('/dispatches/assign/{id}', \App\Http\Controllers\AssignDispatchesController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\UpdateLessonsController::class)->group(function () {
    Route::post('/lessons/update', 'updateLessons');
});
Route::controller(\App\Http\Controllers\DetailProposalsController::class)->group(function () {
    Route::post('/proposals/detail', 'detailProposals');
});
Route::name('warehouses.pause')->post('/warehouses/pause', \App\Http\Controllers\PauseWarehousesController::class);
Route::name('campaigns.pause')->post('/campaigns/pause', \App\Http\Controllers\PauseCampaignsController::class);
Route::match(['post'], '/appointments/reserve', [\App\Http\Controllers\ReserveAppointmentsController::class, 'reserveAppointments']);
Route::name('receipts.plan')->post('/receipts/plan', \App\Http\Controllers\PlanReceiptsController::class);
Route::prefix('facilities')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankFacilitiesController::class);
});
Route::prefix('rewards')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldRewardsController::class);
});
Route::prefix('drivers')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleDriversController::class);
});
Route::name('carts.archive')->post('/carts/archive', \App\Http\Controllers\ArchiveCartsController::class);
Route::prefix('fulfillments')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishFulfillmentsController::class);
});
Route::match(['post'], '/terms/assign', [\App\Http\Controllers\AssignTermsController::class, 'assignTerms']);
Route::controller(\App\Http\Controllers\TrackTasksController::class)->group(function () {
    Route::post('/tasks/track', 'trackTasks');
});
Route::prefix('reservations')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeReservationsController::class);
});
Route::prefix('branches')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowBranchesController::class);
});
Route::match(['post'], '/deliveries/review', [\App\Http\Controllers\ReviewDeliveriesController::class, 'reviewDeliveries']);
Route::match(['post'], '/pickups/reassign', [\App\Http\Controllers\ReassignPickupsController::class, 'reassignPickups']);
Route::controller(\App\Http\Controllers\RateDriversController::class)->group(function () {
    Route::post('/drivers/rate', 'rateDrivers');
});
Route::match(['post'], '/visits/plan', [\App\Http\Controllers\PlanVisitsController::class, 'planVisits']);
Route::controller(\App\Http\Controllers\EstimateProposalsController::class)->group(function () {
    Route::post('/proposals/estimate', 'estimateProposals');
});
Route::prefix('stores')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishStoresController::class);
});
Route::prefix('pickups')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinPickupsController::class);
});
Route::match(['post'], '/wishlists/review', [\App\Http\Controllers\ReviewWishlistsController::class, 'reviewWishlists']);
Route::controller(\App\Http\Controllers\ListPricesController::class)->group(function () {
    Route::post('/prices/list', 'listPrices');
});
Route::controller(\App\Http\Controllers\TrackPricesController::class)->group(function () {
    Route::post('/prices/track', 'trackPrices');
});
Route::name('products.reopen')->post('/products/reopen', \App\Http\Controllers\ReopenProductsController::class);
Route::match(['post'], '/teams/activate', [\App\Http\Controllers\ActivateTeamsController::class, 'activateTeams']);
Route::name('campaigns.settle')->post('/campaigns/settle', \App\Http\Controllers\SettleCampaignsController::class);
Route::name('transfers.list')->post('/transfers/list', \App\Http\Controllers\ListTransfersController::class);
Route::controller(\App\Http\Controllers\ExtendSegmentsController::class)->group(function () {
    Route::post('/segments/extend', 'extendSegments');
});
Route::name('shipments.batch')->post('/shipments/batch', \App\Http\Controllers\BatchShipmentsController::class);
Route::name('packages.hold')->post('/packages/hold', \App\Http\Controllers\HoldPackagesController::class);
Route::prefix('positions')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizePositionsController::class);
});
Route::match(['post'], '/carriers/notify', [\App\Http\Controllers\NotifyCarriersController::class, 'notifyCarriers']);
Route::name('vendors.extend')->post('/vendors/extend', \App\Http\Controllers\ExtendVendorsController::class);
Route::name('budgets.split')->post('/budgets/split/{id}', \App\Http\Controllers\SplitBudgetsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\ScheduleTenantsController::class)->group(function () {
    Route::post('/tenants/schedule', 'scheduleTenants');
});
Route::match(['post'], '/partners/approve/{id}', [\App\Http\Controllers\ApprovePartnersController::class, 'approvePartners'])->where('id', '.*');
Route::name('menus.show')->post('/menus/show', \App\Http\Controllers\ShowMenusController::class);
Route::controller(\App\Http\Controllers\NotifyLotsController::class)->group(function () {
    Route::post('/lots/notify', 'notifyLots');
});
Route::controller(\App\Http\Controllers\PauseToursController::class)->group(function () {
    Route::post('/tours/pause', 'pauseTours');
});
Route::prefix('promotions')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailPromotionsController::class);
});
Route::prefix('vendors')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelVendorsController::class);
});
Route::prefix('warranties')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitWarrantiesController::class);
});
Route::name('badges.finalize')->post('/badges/finalize', \App\Http\Controllers\FinalizeBadgesController::class);
Route::name('carts.reconcile')->post('/carts/reconcile', \App\Http\Controllers\ReconcileCartsController::class);
Route::match(['post'], '/dispatches/unlock', [\App\Http\Controllers\UnlockDispatchesController::class, 'unlockDispatches']);
Route::prefix('deposits')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewDepositsController::class);
});
Route::match(['post'], '/trips/show', [\App\Http\Controllers\ShowTripsController::class, 'showTrips']);
Route::match(['post'], '/warranties/approve', [\App\Http\Controllers\ApproveWarrantiesController::class, 'approveWarranties']);
Route::prefix('subscriptions')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveSubscriptionsController::class);
});
Route::controller(\App\Http\Controllers\ReopenTransfersController::class)->group(function () {
    Route::post('/transfers/reopen', 'reopenTransfers');
});
Route::controller(\App\Http\Controllers\SettleMembershipsController::class)->group(function () {
    Route::post('/memberships/settle', 'settleMemberships');
});
Route::prefix('drivers')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockDriversController::class);
});
Route::name('shipments.reserve')->post('/shipments/reserve', \App\Http\Controllers\ReserveShipmentsController::class);
Route::controller(\App\Http\Controllers\LockCustomersController::class)->group(function () {
    Route::post('/customers/lock', 'lockCustomers');
});
Route::controller(\App\Http\Controllers\DuplicateTasksController::class)->group(function () {
    Route::post('/tasks/duplicate', 'duplicateTasks');
});
Route::controller(\App\Http\Controllers\PauseTripsController::class)->group(function () {
    Route::post('/trips/pause', 'pauseTrips');
});
Route::name('expenses.hold')->post('/expenses/hold', \App\Http\Controllers\HoldExpensesController::class);
Route::controller(\App\Http\Controllers\TrackLeasesController::class)->group(function () {
    Route::post('/leases/track', 'trackLeases');
});
Route::match(['post'], '/discounts/schedule', [\App\Http\Controllers\ScheduleDiscountsController::class, 'scheduleDiscounts']);
Route::controller(\App\Http\Controllers\ReconcileTenantsController::class)->group(function () {
    Route::post('/tenants/reconcile', 'reconcileTenants');
});
Route::controller(\App\Http\Controllers\RateWishlistsController::class)->group(function () {
    Route::post('/wishlists/rate/{id}', 'rateWishlists')->where('id', '.*');
});
Route::match(['post'], '/periods/rank', [\App\Http\Controllers\RankPeriodsController::class, 'rankPeriods']);
Route::prefix('inspections')->group(function () {
    Route::post('reopen/{id}', \App\Http\Controllers\ReopenInspectionsController::class)->where('id', '.*');
});
Route::name('partners.hold')->post('/partners/hold', \App\Http\Controllers\HoldPartnersController::class);
Route::name('tenants.transfer')->post('/tenants/transfer', \App\Http\Controllers\TransferTenantsController::class);
Route::name('fleets.tally')->post('/fleets/tally', \App\Http\Controllers\TallyFleetsController::class);
Route::match(['post'], '/proposals/reschedule', [\App\Http\Controllers\RescheduleProposalsController::class, 'rescheduleProposals']);
Route::name('fulfillments.resume')->post('/fulfillments/resume', \App\Http\Controllers\ResumeFulfillmentsController::class);
Route::match(['post'], '/branches/archive/{id}', [\App\Http\Controllers\ArchiveBranchesController::class, 'archiveBranches'])->where('id', '.*');
Route::prefix('vouchers')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateVouchersController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyItinerariesController::class);
});
Route::prefix('balances')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitBalancesController::class);
});
Route::name('shifts.assign')->post('/shifts/assign', \App\Http\Controllers\AssignShiftsController::class);
Route::prefix('accounts')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveAccountsController::class);
});
Route::match(['post'], '/warranties/finalize', [\App\Http\Controllers\FinalizeWarrantiesController::class, 'finalizeWarranties']);
Route::match(['post'], '/lessons/duplicate', [\App\Http\Controllers\DuplicateLessonsController::class, 'duplicateLessons']);
Route::controller(\App\Http\Controllers\CancelGrantsController::class)->group(function () {
    Route::post('/grants/cancel', 'cancelGrants');
});
Route::controller(\App\Http\Controllers\LockBookingsController::class)->group(function () {
    Route::post('/bookings/lock', 'lockBookings');
});
Route::controller(\App\Http\Controllers\FinalizeEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/finalize', 'finalizeEnrollments');
});
Route::prefix('credits')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewCreditsController::class);
});
Route::name('rentals.cancel')->post('/rentals/cancel', \App\Http\Controllers\CancelRentalsController::class);
Route::name('devices.activate')->post('/devices/activate', \App\Http\Controllers\ActivateDevicesController::class);
Route::controller(\App\Http\Controllers\UpdateExpensesController::class)->group(function () {
    Route::post('/expenses/update', 'updateExpenses');
});
Route::prefix('forecasts')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockForecastsController::class);
});
Route::match(['post'], '/tenants/prioritize', [\App\Http\Controllers\PrioritizeTenantsController::class, 'prioritizeTenants']);
Route::prefix('contracts')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignContractsController::class);
});
Route::match(['post'], '/trainings/schedule', [\App\Http\Controllers\ScheduleTrainingsController::class, 'scheduleTrainings']);
Route::match(['post'], '/products/finalize', [\App\Http\Controllers\FinalizeProductsController::class, 'finalizeProducts']);
Route::match(['post'], '/carriers/cancel', [\App\Http\Controllers\CancelCarriersController::class, 'cancelCarriers']);
Route::prefix('leases')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferLeasesController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseCarriersController::class);
});
Route::prefix('receipts')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateReceiptsController::class);
});
Route::controller(\App\Http\Controllers\MergeClaimsController::class)->group(function () {
    Route::post('/claims/merge', 'mergeClaims');
});
Route::match(['post'], '/listings/rank', [\App\Http\Controllers\RankListingsController::class, 'rankListings']);
Route::match(['post'], '/vouchers/extend', [\App\Http\Controllers\ExtendVouchersController::class, 'extendVouchers']);
Route::prefix('jobs')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitJobsController::class);
});
Route::name('units.resume')->post('/units/resume', \App\Http\Controllers\ResumeUnitsController::class);
Route::match(['post'], '/prescriptions/submit', [\App\Http\Controllers\SubmitPrescriptionsController::class, 'submitPrescriptions']);
Route::name('wishlists.activate')->post('/wishlists/activate', \App\Http\Controllers\ActivateWishlistsController::class);
Route::prefix('shipments')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockShipmentsController::class);
});
Route::controller(\App\Http\Controllers\BatchStoresController::class)->group(function () {
    Route::post('/stores/batch', 'batchStores');
});
Route::prefix('plans')->group(function () {
    Route::post('list', \App\Http\Controllers\ListPlansController::class);
});
Route::controller(\App\Http\Controllers\ActivateReturnsController::class)->group(function () {
    Route::post('/returns/activate', 'activateReturns');
});
Route::controller(\App\Http\Controllers\TallyEventsController::class)->group(function () {
    Route::post('/events/tally', 'tallyEvents');
});
Route::match(['post'], '/transfers/settle', [\App\Http\Controllers\SettleTransfersController::class, 'settleTransfers']);
Route::controller(\App\Http\Controllers\TallyTrainingsController::class)->group(function () {
    Route::post('/trainings/tally', 'tallyTrainings');
});
Route::name('allocations.schedule')->post('/allocations/schedule', \App\Http\Controllers\ScheduleAllocationsController::class);
Route::name('products.plan')->post('/products/plan', \App\Http\Controllers\PlanProductsController::class);
Route::match(['post'], '/wishlists/finalize', [\App\Http\Controllers\FinalizeWishlistsController::class, 'finalizeWishlists']);
Route::prefix('periods')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumePeriodsController::class);
});
Route::controller(\App\Http\Controllers\ScheduleBenefitsController::class)->group(function () {
    Route::post('/benefits/schedule', 'scheduleBenefits');
});
Route::controller(\App\Http\Controllers\PriceBidsController::class)->group(function () {
    Route::post('/bids/price', 'priceBids');
});
Route::name('fleets.close')->post('/fleets/close', \App\Http\Controllers\CloseFleetsController::class);
Route::controller(\App\Http\Controllers\PauseLessonsController::class)->group(function () {
    Route::post('/lessons/pause', 'pauseLessons');
});
Route::name('prices.resume')->post('/prices/resume', \App\Http\Controllers\ResumePricesController::class);
Route::prefix('estimates')->group(function () {
    Route::post('suspend/{id}', \App\Http\Controllers\SuspendEstimatesController::class)->where('id', '.*');
});
Route::name('shifts.lock')->post('/shifts/lock', \App\Http\Controllers\LockShiftsController::class);
Route::match(['post'], '/warehouses/estimate', [\App\Http\Controllers\EstimateWarehousesController::class, 'estimateWarehouses']);
Route::match(['post'], '/subscriptions/show', [\App\Http\Controllers\ShowSubscriptionsController::class, 'showSubscriptions']);
Route::controller(\App\Http\Controllers\RankLoansController::class)->group(function () {
    Route::post('/loans/rank', 'rankLoans');
});
Route::controller(\App\Http\Controllers\ReschedulePricesController::class)->group(function () {
    Route::post('/prices/reschedule', 'reschedulePrices');
});
Route::prefix('promotions')->group(function () {
    Route::post('prioritize/{id}', \App\Http\Controllers\PrioritizePromotionsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\BatchDriversController::class)->group(function () {
    Route::post('/drivers/batch', 'batchDrivers');
});
Route::name('warranties.suspend')->post('/warranties/suspend', \App\Http\Controllers\SuspendWarrantiesController::class);
Route::name('teams.rank')->post('/teams/rank', \App\Http\Controllers\RankTeamsController::class);
Route::name('pledges.review')->post('/pledges/review', \App\Http\Controllers\ReviewPledgesController::class);
Route::name('programs.track')->post('/programs/track', \App\Http\Controllers\TrackProgramsController::class);
Route::name('wishlists.pause')->post('/wishlists/pause', \App\Http\Controllers\PauseWishlistsController::class);
Route::name('deposits.rank')->post('/deposits/rank', \App\Http\Controllers\RankDepositsController::class);
Route::controller(\App\Http\Controllers\ActivateInstallmentsController::class)->group(function () {
    Route::post('/installments/activate', 'activateInstallments');
});
Route::prefix('installments')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateInstallmentsController::class);
});
Route::match(['post'], '/lots/reschedule', [\App\Http\Controllers\RescheduleLotsController::class, 'rescheduleLots']);
Route::controller(\App\Http\Controllers\CloseExpensesController::class)->group(function () {
    Route::post('/expenses/close', 'closeExpenses');
});
Route::name('devices.prioritize')->post('/devices/prioritize', \App\Http\Controllers\PrioritizeDevicesController::class);
Route::match(['post'], '/vouchers/transfer', [\App\Http\Controllers\TransferVouchersController::class, 'transferVouchers']);
Route::match(['post'], '/tours/split', [\App\Http\Controllers\SplitToursController::class, 'splitTours']);
Route::prefix('discounts')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishDiscountsController::class);
});
Route::name('positions.notify')->post('/positions/notify', \App\Http\Controllers\NotifyPositionsController::class);
Route::prefix('products')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateProductsController::class);
});
Route::match(['post'], '/ratings/schedule', [\App\Http\Controllers\ScheduleRatingsController::class, 'scheduleRatings']);
Route::controller(\App\Http\Controllers\BatchPatientsController::class)->group(function () {
    Route::post('/patients/batch', 'batchPatients');
});
Route::prefix('pickups')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPickupsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleProductsController::class)->group(function () {
    Route::post('/products/reschedule', 'rescheduleProducts');
});
Route::prefix('quotes')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveQuotesController::class);
});
Route::prefix('articles')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignArticlesController::class);
});
Route::match(['post'], '/vendors/activate', [\App\Http\Controllers\ActivateVendorsController::class, 'activateVendors']);
Route::name('prescriptions.extend')->post('/prescriptions/extend', \App\Http\Controllers\ExtendPrescriptionsController::class);
Route::controller(\App\Http\Controllers\ReconcileContactsController::class)->group(function () {
    Route::post('/contacts/reconcile', 'reconcileContacts');
});
Route::name('grants.unlock')->post('/grants/unlock', \App\Http\Controllers\UnlockGrantsController::class);
Route::name('grants.price')->post('/grants/price', \App\Http\Controllers\PriceGrantsController::class);
Route::match(['post'], '/drivers/publish', [\App\Http\Controllers\PublishDriversController::class, 'publishDrivers']);
Route::name('menus.resume')->post('/menus/resume', \App\Http\Controllers\ResumeMenusController::class);
Route::match(['post'], '/projects/pause', [\App\Http\Controllers\PauseProjectsController::class, 'pauseProjects']);
Route::match(['post'], '/credits/assign', [\App\Http\Controllers\AssignCreditsController::class, 'assignCredits']);
Route::name('transfers.review')->post('/transfers/review', \App\Http\Controllers\ReviewTransfersController::class);
Route::prefix('payments')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPaymentsController::class);
});
Route::controller(\App\Http\Controllers\NotifyBadgesController::class)->group(function () {
    Route::post('/badges/notify', 'notifyBadges');
});
Route::controller(\App\Http\Controllers\PublishTransfersController::class)->group(function () {
    Route::post('/transfers/publish', 'publishTransfers');
});
Route::match(['post'], '/budgets/lock', [\App\Http\Controllers\LockBudgetsController::class, 'lockBudgets']);
Route::controller(\App\Http\Controllers\ExtendDonationsController::class)->group(function () {
    Route::post('/donations/extend', 'extendDonations');
});
Route::prefix('refunds')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceRefundsController::class);
});
Route::prefix('vouchers')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitVouchersController::class);
});
Route::name('coupons.restore')->post('/coupons/restore', \App\Http\Controllers\RestoreCouponsController::class);
Route::controller(\App\Http\Controllers\ConfirmCategoriesController::class)->group(function () {
    Route::post('/categories/confirm', 'confirmCategories');
});
Route::match(['post'], '/allocations/review', [\App\Http\Controllers\ReviewAllocationsController::class, 'reviewAllocations']);
Route::name('leases.batch')->post('/leases/batch', \App\Http\Controllers\BatchLeasesController::class);
Route::controller(\App\Http\Controllers\ShowContractsController::class)->group(function () {
    Route::post('/contracts/show', 'showContracts');
});
Route::prefix('facilities')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockFacilitiesController::class);
});
Route::controller(\App\Http\Controllers\DuplicateCampaignsController::class)->group(function () {
    Route::post('/campaigns/duplicate', 'duplicateCampaigns');
});
Route::controller(\App\Http\Controllers\ReassignLocationsController::class)->group(function () {
    Route::post('/locations/reassign', 'reassignLocations');
});
Route::prefix('discounts')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceDiscountsController::class);
});
Route::controller(\App\Http\Controllers\SubmitMenusController::class)->group(function () {
    Route::post('/menus/submit', 'submitMenus');
});
Route::name('purchases.pin')->post('/purchases/pin', \App\Http\Controllers\PinPurchasesController::class);
Route::controller(\App\Http\Controllers\SuspendDeliveriesController::class)->group(function () {
    Route::post('/deliveries/suspend', 'suspendDeliveries');
});
Route::controller(\App\Http\Controllers\RateBenefitsController::class)->group(function () {
    Route::post('/benefits/rate', 'rateBenefits');
});
Route::match(['post'], '/payouts/close', [\App\Http\Controllers\ClosePayoutsController::class, 'closePayouts']);
Route::match(['post'], '/badges/prioritize', [\App\Http\Controllers\PrioritizeBadgesController::class, 'prioritizeBadges']);
Route::controller(\App\Http\Controllers\ReopenLoansController::class)->group(function () {
    Route::post('/loans/reopen', 'reopenLoans');
});
Route::prefix('fulfillments')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferFulfillmentsController::class);
});
Route::prefix('reservations')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeReservationsController::class);
});
Route::name('bookings.reserve')->post('/bookings/reserve/{id}', \App\Http\Controllers\ReserveBookingsController::class)->where('id', '.*');
Route::prefix('jobs')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateJobsController::class);
});
Route::match(['post'], '/tours/reassign', [\App\Http\Controllers\ReassignToursController::class, 'reassignTours']);
Route::prefix('pickups')->group(function () {
    Route::post('create', \App\Http\Controllers\CreatePickupsController::class);
});
Route::controller(\App\Http\Controllers\ListAccountsController::class)->group(function () {
    Route::post('/accounts/list', 'listAccounts');
});
Route::prefix('leases')->group(function () {
    Route::post('hold/{id}', \App\Http\Controllers\HoldLeasesController::class)->where('id', '.*');
});
Route::match(['post'], '/reviews/assign', [\App\Http\Controllers\AssignReviewsController::class, 'assignReviews']);
Route::controller(\App\Http\Controllers\RateBookingsController::class)->group(function () {
    Route::post('/bookings/rate', 'rateBookings');
});
Route::controller(\App\Http\Controllers\ShowAddressesController::class)->group(function () {
    Route::post('/addresses/show', 'showAddresses');
});
Route::name('transfers.track')->post('/transfers/track', \App\Http\Controllers\TrackTransfersController::class);
Route::match(['post'], '/batches/transfer', [\App\Http\Controllers\TransferBatchesController::class, 'transferBatches']);
Route::controller(\App\Http\Controllers\RateJobsController::class)->group(function () {
    Route::post('/jobs/rate', 'rateJobs');
});
Route::match(['post'], '/discounts/notify', [\App\Http\Controllers\NotifyDiscountsController::class, 'notifyDiscounts']);
Route::match(['post'], '/milestones/notify', [\App\Http\Controllers\NotifyMilestonesController::class, 'notifyMilestones']);
Route::controller(\App\Http\Controllers\ConfirmPatientsController::class)->group(function () {
    Route::post('/patients/confirm', 'confirmPatients');
});
Route::match(['post'], '/vehicles/estimate', [\App\Http\Controllers\EstimateVehiclesController::class, 'estimateVehicles']);
Route::controller(\App\Http\Controllers\NotifyWorkordersController::class)->group(function () {
    Route::post('/workorders/notify', 'notifyWorkorders');
});
Route::controller(\App\Http\Controllers\SplitBranchesController::class)->group(function () {
    Route::post('/branches/split', 'splitBranches');
});
Route::name('addresses.lock')->post('/addresses/lock', \App\Http\Controllers\LockAddressesController::class);
Route::name('fulfillments.price')->post('/fulfillments/price', \App\Http\Controllers\PriceFulfillmentsController::class);
Route::controller(\App\Http\Controllers\RateCustomersController::class)->group(function () {
    Route::post('/customers/rate', 'rateCustomers');
});
Route::controller(\App\Http\Controllers\SplitCouponsController::class)->group(function () {
    Route::post('/coupons/split', 'splitCoupons');
});
Route::controller(\App\Http\Controllers\PublishPartnersController::class)->group(function () {
    Route::post('/partners/publish', 'publishPartners');
});
Route::name('surveys.transfer')->post('/surveys/transfer', \App\Http\Controllers\TransferSurveysController::class);
Route::controller(\App\Http\Controllers\PinPaymentsController::class)->group(function () {
    Route::post('/payments/pin', 'pinPayments');
});
Route::match(['post'], '/locations/pause', [\App\Http\Controllers\PauseLocationsController::class, 'pauseLocations']);
Route::match(['post'], '/rewards/list', [\App\Http\Controllers\ListRewardsController::class, 'listRewards']);
Route::prefix('refunds')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackRefundsController::class);
});
Route::name('transfers.merge')->post('/transfers/merge', \App\Http\Controllers\MergeTransfersController::class);
Route::controller(\App\Http\Controllers\LockPurchasesController::class)->group(function () {
    Route::post('/purchases/lock', 'lockPurchases');
});
Route::match(['post'], '/shifts/reassign', [\App\Http\Controllers\ReassignShiftsController::class, 'reassignShifts']);
Route::controller(\App\Http\Controllers\FinalizeProposalsController::class)->group(function () {
    Route::post('/proposals/finalize', 'finalizeProposals');
});
Route::controller(\App\Http\Controllers\ApproveClinicsController::class)->group(function () {
    Route::post('/clinics/approve', 'approveClinics');
});
Route::name('patients.assign')->post('/patients/assign', \App\Http\Controllers\AssignPatientsController::class);
Route::prefix('timesheets')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldTimesheetsController::class);
});
Route::match(['post'], '/locations/list', [\App\Http\Controllers\ListLocationsController::class, 'listLocations']);
Route::prefix('registrations')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeRegistrationsController::class);
});
Route::name('suppliers.pause')->post('/suppliers/pause', \App\Http\Controllers\PauseSuppliersController::class);
Route::controller(\App\Http\Controllers\PinListingsController::class)->group(function () {
    Route::post('/listings/pin', 'pinListings');
});
Route::match(['post'], '/accounts/reserve', [\App\Http\Controllers\ReserveAccountsController::class, 'reserveAccounts']);
Route::controller(\App\Http\Controllers\ResumeCartsController::class)->group(function () {
    Route::post('/carts/resume', 'resumeCarts');
});
Route::prefix('registrations')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseRegistrationsController::class);
});
Route::match(['post'], '/refunds/update', [\App\Http\Controllers\UpdateRefundsController::class, 'updateRefunds']);
Route::match(['post'], '/rentals/confirm', [\App\Http\Controllers\ConfirmRentalsController::class, 'confirmRentals']);
Route::controller(\App\Http\Controllers\ConfirmWishlistsController::class)->group(function () {
    Route::post('/wishlists/confirm', 'confirmWishlists');
});
Route::name('menus.estimate')->post('/menus/estimate', \App\Http\Controllers\EstimateMenusController::class);
Route::prefix('campaigns')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleCampaignsController::class);
});
Route::controller(\App\Http\Controllers\PublishPledgesController::class)->group(function () {
    Route::post('/pledges/publish', 'publishPledges');
});
Route::match(['post'], '/shifts/archive', [\App\Http\Controllers\ArchiveShiftsController::class, 'archiveShifts']);
Route::prefix('loans')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateLoansController::class);
});
Route::name('loans.detail')->post('/loans/detail', \App\Http\Controllers\DetailLoansController::class);
Route::prefix('inspections')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeInspectionsController::class);
});
Route::name('memberships.notify')->post('/memberships/notify', \App\Http\Controllers\NotifyMembershipsController::class);
Route::controller(\App\Http\Controllers\EstimateBenefitsController::class)->group(function () {
    Route::post('/benefits/estimate', 'estimateBenefits');
});
Route::prefix('units')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveUnitsController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitCarriersController::class);
});
Route::match(['post'], '/jobs/publish', [\App\Http\Controllers\PublishJobsController::class, 'publishJobs']);
Route::prefix('shipments')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeShipmentsController::class);
});
Route::name('menus.reopen')->post('/menus/reopen', \App\Http\Controllers\ReopenMenusController::class);
Route::name('departments.reassign')->post('/departments/reassign', \App\Http\Controllers\ReassignDepartmentsController::class);
Route::match(['post'], '/badges/estimate', [\App\Http\Controllers\EstimateBadgesController::class, 'estimateBadges']);
Route::controller(\App\Http\Controllers\PrioritizeAccountsController::class)->group(function () {
    Route::post('/accounts/prioritize', 'prioritizeAccounts');
});
Route::prefix('invoices')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignInvoicesController::class);
});
Route::match(['post'], '/bookings/detail', [\App\Http\Controllers\DetailBookingsController::class, 'detailBookings']);
Route::prefix('transfers')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchTransfersController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('settle/{id}', \App\Http\Controllers\SettleCarriersController::class)->where('id', '.*');
});
Route::match(['post'], '/courses/lock', [\App\Http\Controllers\LockCoursesController::class, 'lockCourses']);
Route::match(['post'], '/branches/transfer', [\App\Http\Controllers\TransferBranchesController::class, 'transferBranches']);
Route::name('warranties.pause')->post('/warranties/pause', \App\Http\Controllers\PauseWarrantiesController::class);
Route::prefix('payouts')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignPayoutsController::class);
});
Route::controller(\App\Http\Controllers\ExtendBranchesController::class)->group(function () {
    Route::post('/branches/extend', 'extendBranches');
});
Route::match(['post'], '/refunds/publish', [\App\Http\Controllers\PublishRefundsController::class, 'publishRefunds']);
Route::match(['post'], '/partners/reschedule', [\App\Http\Controllers\ReschedulePartnersController::class, 'reschedulePartners']);
Route::name('plans.close')->post('/plans/close', \App\Http\Controllers\ClosePlansController::class);
Route::controller(\App\Http\Controllers\ReopenChannelsController::class)->group(function () {
    Route::post('/channels/reopen', 'reopenChannels');
});
Route::name('transfers.extend')->post('/transfers/extend', \App\Http\Controllers\ExtendTransfersController::class);
Route::prefix('trainings')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateTrainingsController::class);
});
Route::match(['post'], '/forecasts/publish', [\App\Http\Controllers\PublishForecastsController::class, 'publishForecasts']);
Route::prefix('itineraries')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishItinerariesController::class);
});
Route::prefix('collections')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeCollectionsController::class);
});
Route::match(['post'], '/channels/submit', [\App\Http\Controllers\SubmitChannelsController::class, 'submitChannels']);
Route::match(['post'], '/visits/price', [\App\Http\Controllers\PriceVisitsController::class, 'priceVisits']);
Route::prefix('shifts')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceShiftsController::class);
});
Route::match(['post'], '/lessons/reopen', [\App\Http\Controllers\ReopenLessonsController::class, 'reopenLessons']);
Route::controller(\App\Http\Controllers\FinalizeTicketsController::class)->group(function () {
    Route::post('/tickets/finalize', 'finalizeTickets');
});
Route::controller(\App\Http\Controllers\NotifyBookingsController::class)->group(function () {
    Route::post('/bookings/notify', 'notifyBookings');
});
Route::name('contracts.list')->post('/contracts/list', \App\Http\Controllers\ListContractsController::class);
Route::name('reservations.suspend')->post('/reservations/suspend', \App\Http\Controllers\SuspendReservationsController::class);
Route::name('agreements.resume')->post('/agreements/resume', \App\Http\Controllers\ResumeAgreementsController::class);
Route::prefix('seasons')->group(function () {
    Route::post('hold/{id}', \App\Http\Controllers\HoldSeasonsController::class)->where('id', '.*');
});
Route::prefix('allocations')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateAllocationsController::class);
});
Route::prefix('allocations')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeAllocationsController::class);
});
Route::controller(\App\Http\Controllers\SummarizePayoutsController::class)->group(function () {
    Route::post('/payouts/summarize', 'summarizePayouts');
});
Route::name('fleets.unlock')->post('/fleets/unlock', \App\Http\Controllers\UnlockFleetsController::class);
Route::name('prescriptions.plan')->post('/prescriptions/plan', \App\Http\Controllers\PlanPrescriptionsController::class);
Route::controller(\App\Http\Controllers\NotifyEventsController::class)->group(function () {
    Route::post('/events/notify', 'notifyEvents');
});
Route::match(['post'], '/receipts/rate', [\App\Http\Controllers\RateReceiptsController::class, 'rateReceipts']);
Route::name('workorders.close')->post('/workorders/close', \App\Http\Controllers\CloseWorkordersController::class);
Route::match(['post'], '/benefits/pause', [\App\Http\Controllers\PauseBenefitsController::class, 'pauseBenefits']);
Route::controller(\App\Http\Controllers\ReviewRentalsController::class)->group(function () {
    Route::post('/rentals/review', 'reviewRentals');
});
Route::name('addresses.resume')->post('/addresses/resume', \App\Http\Controllers\ResumeAddressesController::class);
Route::prefix('terms')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleTermsController::class);
});
Route::match(['post'], '/receipts/suspend/{id}', [\App\Http\Controllers\SuspendReceiptsController::class, 'suspendReceipts'])->where('id', '.*');
Route::name('terms.settle')->post('/terms/settle', \App\Http\Controllers\SettleTermsController::class);
Route::controller(\App\Http\Controllers\PlanBudgetsController::class)->group(function () {
    Route::post('/budgets/plan', 'planBudgets');
});
Route::match(['post'], '/proposals/close', [\App\Http\Controllers\CloseProposalsController::class, 'closeProposals']);
Route::name('receipts.duplicate')->post('/receipts/duplicate', \App\Http\Controllers\DuplicateReceiptsController::class);
Route::name('categories.publish')->post('/categories/publish', \App\Http\Controllers\PublishCategoriesController::class);
Route::prefix('addresses')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendAddressesController::class);
});
Route::prefix('warehouses')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeWarehousesController::class);
});
Route::prefix('surveys')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldSurveysController::class);
});
Route::name('tickets.prioritize')->post('/tickets/prioritize', \App\Http\Controllers\PrioritizeTicketsController::class);
Route::name('orders.split')->post('/orders/split', \App\Http\Controllers\SplitOrdersController::class);
Route::controller(\App\Http\Controllers\PauseClaimsController::class)->group(function () {
    Route::post('/claims/pause', 'pauseClaims');
});
Route::match(['post'], '/grants/transfer', [\App\Http\Controllers\TransferGrantsController::class, 'transferGrants']);
Route::controller(\App\Http\Controllers\ArchiveMilestonesController::class)->group(function () {
    Route::post('/milestones/archive', 'archiveMilestones');
});
Route::match(['post'], '/purchases/resume', [\App\Http\Controllers\ResumePurchasesController::class, 'resumePurchases']);
Route::controller(\App\Http\Controllers\ShowParcelsController::class)->group(function () {
    Route::post('/parcels/show', 'showParcels');
});
Route::match(['post'], '/ratings/activate', [\App\Http\Controllers\ActivateRatingsController::class, 'activateRatings']);
Route::name('segments.lock')->post('/segments/lock', \App\Http\Controllers\LockSegmentsController::class);
Route::prefix('contracts')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileContractsController::class);
});
Route::match(['post'], '/vouchers/plan', [\App\Http\Controllers\PlanVouchersController::class, 'planVouchers']);
Route::match(['post'], '/budgets/unlock', [\App\Http\Controllers\UnlockBudgetsController::class, 'unlockBudgets']);
Route::prefix('registrations')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockRegistrationsController::class);
});
Route::prefix('terms')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleTermsController::class);
});
Route::match(['post'], '/budgets/suspend', [\App\Http\Controllers\SuspendBudgetsController::class, 'suspendBudgets']);
Route::name('stores.rank')->post('/stores/rank', \App\Http\Controllers\RankStoresController::class);
Route::name('listings.show')->post('/listings/show', \App\Http\Controllers\ShowListingsController::class);
Route::controller(\App\Http\Controllers\AssignLessonsController::class)->group(function () {
    Route::post('/lessons/assign', 'assignLessons');
});
Route::name('programs.transfer')->post('/programs/transfer', \App\Http\Controllers\TransferProgramsController::class);
Route::name('payouts.confirm')->post('/payouts/confirm', \App\Http\Controllers\ConfirmPayoutsController::class);
Route::match(['post'], '/products/submit', [\App\Http\Controllers\SubmitProductsController::class, 'submitProducts']);
Route::prefix('events')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveEventsController::class);
});
Route::controller(\App\Http\Controllers\PinDonationsController::class)->group(function () {
    Route::post('/donations/pin', 'pinDonations');
});
Route::name('trips.update')->post('/trips/update', \App\Http\Controllers\UpdateTripsController::class);
Route::name('badges.close')->post('/badges/close', \App\Http\Controllers\CloseBadgesController::class);
Route::match(['post'], '/installments/review', [\App\Http\Controllers\ReviewInstallmentsController::class, 'reviewInstallments']);
Route::controller(\App\Http\Controllers\PrioritizeTeamsController::class)->group(function () {
    Route::post('/teams/prioritize', 'prioritizeTeams');
});
Route::match(['post'], '/wishlists/create', [\App\Http\Controllers\CreateWishlistsController::class, 'createWishlists']);
Route::prefix('reservations')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateReservationsController::class);
});
Route::match(['post'], '/payouts/resume', [\App\Http\Controllers\ResumePayoutsController::class, 'resumePayouts']);
Route::match(['post'], '/deliveries/extend', [\App\Http\Controllers\ExtendDeliveriesController::class, 'extendDeliveries']);
Route::prefix('purchases')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPurchasesController::class);
});
Route::name('customers.reassign')->post('/customers/reassign', \App\Http\Controllers\ReassignCustomersController::class);
Route::name('suppliers.unlock')->post('/suppliers/unlock', \App\Http\Controllers\UnlockSuppliersController::class);
Route::controller(\App\Http\Controllers\ReassignReceiptsController::class)->group(function () {
    Route::post('/receipts/reassign', 'reassignReceipts');
});
Route::name('projects.show')->post('/projects/show', \App\Http\Controllers\ShowProjectsController::class);
Route::controller(\App\Http\Controllers\PlanProgramsController::class)->group(function () {
    Route::post('/programs/plan', 'planPrograms');
});
Route::name('devices.create')->post('/devices/create', \App\Http\Controllers\CreateDevicesController::class);
Route::controller(\App\Http\Controllers\ShowRostersController::class)->group(function () {
    Route::post('/rosters/show', 'showRosters');
});
Route::match(['post'], '/reviews/submit', [\App\Http\Controllers\SubmitReviewsController::class, 'submitReviews']);
Route::name('contacts.reschedule')->post('/contacts/reschedule', \App\Http\Controllers\RescheduleContactsController::class);
Route::prefix('vehicles')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignVehiclesController::class);
});
Route::match(['post'], '/parcels/reconcile', [\App\Http\Controllers\ReconcileParcelsController::class, 'reconcileParcels']);
Route::match(['post'], '/seasons/submit', [\App\Http\Controllers\SubmitSeasonsController::class, 'submitSeasons']);
Route::prefix('carriers')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitCarriersController::class);
});
Route::match(['post'], '/contacts/pin', [\App\Http\Controllers\PinContactsController::class, 'pinContacts']);
Route::match(['post'], '/rentals/merge', [\App\Http\Controllers\MergeRentalsController::class, 'mergeRentals']);
Route::controller(\App\Http\Controllers\ScheduleBranchesController::class)->group(function () {
    Route::post('/branches/schedule', 'scheduleBranches');
});
Route::prefix('guests')->group(function () {
    Route::post('extend/{id}', \App\Http\Controllers\ExtendGuestsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\UnlockProgramsController::class)->group(function () {
    Route::post('/programs/unlock', 'unlockPrograms');
});
Route::prefix('carriers')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailCarriersController::class);
});
Route::match(['post'], '/batches/review', [\App\Http\Controllers\ReviewBatchesController::class, 'reviewBatches']);
Route::prefix('positions')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizePositionsController::class);
});
Route::prefix('ratings')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreRatingsController::class);
});
Route::name('articles.suspend')->post('/articles/suspend', \App\Http\Controllers\SuspendArticlesController::class);
Route::match(['post'], '/warranties/reschedule', [\App\Http\Controllers\RescheduleWarrantiesController::class, 'rescheduleWarranties']);
Route::name('trips.unlock')->post('/trips/unlock', \App\Http\Controllers\UnlockTripsController::class);
Route::name('clinics.transfer')->post('/clinics/transfer', \App\Http\Controllers\TransferClinicsController::class);
Route::name('surveys.approve')->post('/surveys/approve', \App\Http\Controllers\ApproveSurveysController::class);
Route::match(['post'], '/registrations/extend', [\App\Http\Controllers\ExtendRegistrationsController::class, 'extendRegistrations']);
Route::controller(\App\Http\Controllers\DetailMilestonesController::class)->group(function () {
    Route::post('/milestones/detail', 'detailMilestones');
});
Route::match(['post'], '/kits/detail', [\App\Http\Controllers\DetailKitsController::class, 'detailKits']);
Route::controller(\App\Http\Controllers\HoldShipmentsController::class)->group(function () {
    Route::post('/shipments/hold', 'holdShipments');
});
Route::controller(\App\Http\Controllers\BatchFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/batch', 'batchFulfillments');
});
Route::name('addresses.settle')->post('/addresses/settle', \App\Http\Controllers\SettleAddressesController::class);
Route::controller(\App\Http\Controllers\EstimateJobsController::class)->group(function () {
    Route::post('/jobs/estimate', 'estimateJobs');
});
Route::controller(\App\Http\Controllers\TransferAssetsController::class)->group(function () {
    Route::post('/assets/transfer', 'transferAssets');
});
Route::controller(\App\Http\Controllers\ConfirmForecastsController::class)->group(function () {
    Route::post('/forecasts/confirm', 'confirmForecasts');
});
Route::prefix('listings')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleListingsController::class);
});
Route::prefix('orders')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceOrdersController::class);
});
Route::match(['post'], '/packages/tally', [\App\Http\Controllers\TallyPackagesController::class, 'tallyPackages']);
Route::match(['post'], '/vehicles/transfer/{id}', [\App\Http\Controllers\TransferVehiclesController::class, 'transferVehicles'])->where('id', '.*');
Route::controller(\App\Http\Controllers\RankWarehousesController::class)->group(function () {
    Route::post('/warehouses/rank', 'rankWarehouses');
});
Route::match(['post'], '/partners/batch', [\App\Http\Controllers\BatchPartnersController::class, 'batchPartners']);
Route::prefix('pledges')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicatePledgesController::class);
});
Route::controller(\App\Http\Controllers\UnlockSeasonsController::class)->group(function () {
    Route::post('/seasons/unlock', 'unlockSeasons');
});
Route::name('portfolios.notify')->post('/portfolios/notify', \App\Http\Controllers\NotifyPortfoliosController::class);
Route::match(['post'], '/agreements/archive', [\App\Http\Controllers\ArchiveAgreementsController::class, 'archiveAgreements']);
Route::name('venues.tally')->post('/venues/tally', \App\Http\Controllers\TallyVenuesController::class);
Route::name('itineraries.summarize')->post('/itineraries/summarize', \App\Http\Controllers\SummarizeItinerariesController::class);
Route::match(['post'], '/stores/merge', [\App\Http\Controllers\MergeStoresController::class, 'mergeStores']);
Route::name('channels.list')->post('/channels/list', \App\Http\Controllers\ListChannelsController::class);
Route::controller(\App\Http\Controllers\ApprovePledgesController::class)->group(function () {
    Route::post('/pledges/approve', 'approvePledges');
});
Route::controller(\App\Http\Controllers\TallySegmentsController::class)->group(function () {
    Route::post('/segments/tally', 'tallySegments');
});
Route::name('stores.assign')->post('/stores/assign', \App\Http\Controllers\AssignStoresController::class);
Route::match(['post'], '/listings/reconcile', [\App\Http\Controllers\ReconcileListingsController::class, 'reconcileListings']);
Route::name('facilities.list')->post('/facilities/list', \App\Http\Controllers\ListFacilitiesController::class);
Route::name('batches.activate')->post('/batches/activate', \App\Http\Controllers\ActivateBatchesController::class);
Route::name('appointments.list')->post('/appointments/list', \App\Http\Controllers\ListAppointmentsController::class);
Route::prefix('visits')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenVisitsController::class);
});
Route::name('refunds.merge')->post('/refunds/merge', \App\Http\Controllers\MergeRefundsController::class);
Route::controller(\App\Http\Controllers\PlanCreditsController::class)->group(function () {
    Route::post('/credits/plan', 'planCredits');
});
Route::name('locations.reconcile')->post('/locations/reconcile', \App\Http\Controllers\ReconcileLocationsController::class);
Route::controller(\App\Http\Controllers\BatchCouponsController::class)->group(function () {
    Route::post('/coupons/batch', 'batchCoupons');
});
Route::controller(\App\Http\Controllers\UpdateLotsController::class)->group(function () {
    Route::post('/lots/update', 'updateLots');
});
Route::name('fulfillments.close')->post('/fulfillments/close', \App\Http\Controllers\CloseFulfillmentsController::class);
Route::name('plans.assign')->post('/plans/assign', \App\Http\Controllers\AssignPlansController::class);
Route::controller(\App\Http\Controllers\ActivateLocationsController::class)->group(function () {
    Route::post('/locations/activate', 'activateLocations');
});
Route::prefix('rewards')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackRewardsController::class);
});
Route::match(['post'], '/estimates/lock', [\App\Http\Controllers\LockEstimatesController::class, 'lockEstimates']);
Route::prefix('courses')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmCoursesController::class);
});
Route::name('forecasts.detail')->post('/forecasts/detail', \App\Http\Controllers\DetailForecastsController::class);
Route::match(['post'], '/orders/reassign', [\App\Http\Controllers\ReassignOrdersController::class, 'reassignOrders']);
Route::controller(\App\Http\Controllers\SettleSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/settle', 'settleSubscriptions');
});
Route::name('channels.reschedule')->post('/channels/reschedule', \App\Http\Controllers\RescheduleChannelsController::class);
Route::prefix('quotes')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileQuotesController::class);
});
Route::name('units.cancel')->post('/units/cancel', \App\Http\Controllers\CancelUnitsController::class);
Route::match(['post'], '/pledges/update', [\App\Http\Controllers\UpdatePledgesController::class, 'updatePledges']);
Route::name('memberships.pause')->post('/memberships/pause', \App\Http\Controllers\PauseMembershipsController::class);
Route::controller(\App\Http\Controllers\SummarizeSeasonsController::class)->group(function () {
    Route::post('/seasons/summarize', 'summarizeSeasons');
});
Route::controller(\App\Http\Controllers\ScheduleCreditsController::class)->group(function () {
    Route::post('/credits/schedule', 'scheduleCredits');
});
Route::prefix('purchases')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailPurchasesController::class);
});
Route::match(['post'], '/carriers/reopen', [\App\Http\Controllers\ReopenCarriersController::class, 'reopenCarriers']);
Route::match(['post'], '/departments/lock', [\App\Http\Controllers\LockDepartmentsController::class, 'lockDepartments']);
Route::controller(\App\Http\Controllers\TransferDriversController::class)->group(function () {
    Route::post('/drivers/transfer', 'transferDrivers');
});
Route::match(['post'], '/listings/prioritize', [\App\Http\Controllers\PrioritizeListingsController::class, 'prioritizeListings']);
Route::prefix('badges')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanBadgesController::class);
});
Route::controller(\App\Http\Controllers\DetailLotsController::class)->group(function () {
    Route::post('/lots/detail/{id}', 'detailLots')->where('id', '.*');
});
Route::match(['post'], '/appointments/show', [\App\Http\Controllers\ShowAppointmentsController::class, 'showAppointments']);
Route::controller(\App\Http\Controllers\ResumeSeasonsController::class)->group(function () {
    Route::post('/seasons/resume', 'resumeSeasons');
});
Route::match(['post'], '/estimates/prioritize', [\App\Http\Controllers\PrioritizeEstimatesController::class, 'prioritizeEstimates']);
Route::match(['post'], '/dispatches/pause', [\App\Http\Controllers\PauseDispatchesController::class, 'pauseDispatches']);
Route::match(['post'], '/shipments/create', [\App\Http\Controllers\CreateShipmentsController::class, 'createShipments']);
Route::prefix('orders')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackOrdersController::class);
});
Route::controller(\App\Http\Controllers\SummarizeDonationsController::class)->group(function () {
    Route::post('/donations/summarize', 'summarizeDonations');
});
Route::match(['post'], '/terms/split', [\App\Http\Controllers\SplitTermsController::class, 'splitTerms']);
Route::prefix('deliveries')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyDeliveriesController::class);
});
Route::prefix('coupons')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyCouponsController::class);
});
Route::name('trips.list')->post('/trips/list', \App\Http\Controllers\ListTripsController::class);
Route::name('trips.assign')->post('/trips/assign', \App\Http\Controllers\AssignTripsController::class);
Route::match(['post'], '/bids/close', [\App\Http\Controllers\CloseBidsController::class, 'closeBids']);
Route::controller(\App\Http\Controllers\ReassignWarehousesController::class)->group(function () {
    Route::post('/warehouses/reassign', 'reassignWarehouses');
});
Route::name('trainings.publish')->post('/trainings/publish', \App\Http\Controllers\PublishTrainingsController::class);
Route::prefix('devices')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateDevicesController::class);
});
Route::match(['post'], '/reservations/resume', [\App\Http\Controllers\ResumeReservationsController::class, 'resumeReservations']);
Route::match(['post'], '/contacts/unlock', [\App\Http\Controllers\UnlockContactsController::class, 'unlockContacts']);
Route::name('events.price')->post('/events/price', \App\Http\Controllers\PriceEventsController::class);
Route::controller(\App\Http\Controllers\ConfirmDriversController::class)->group(function () {
    Route::post('/drivers/confirm', 'confirmDrivers');
});
Route::name('installments.schedule')->post('/installments/schedule', \App\Http\Controllers\ScheduleInstallmentsController::class);
Route::controller(\App\Http\Controllers\ApproveTermsController::class)->group(function () {
    Route::post('/terms/approve', 'approveTerms');
});
Route::controller(\App\Http\Controllers\CloseCartsController::class)->group(function () {
    Route::post('/carts/close', 'closeCarts');
});
Route::controller(\App\Http\Controllers\TransferDepositsController::class)->group(function () {
    Route::post('/deposits/transfer', 'transferDeposits');
});
Route::match(['post'], '/collections/estimate', [\App\Http\Controllers\EstimateCollectionsController::class, 'estimateCollections']);
Route::match(['post'], '/jobs/price', [\App\Http\Controllers\PriceJobsController::class, 'priceJobs']);
Route::name('listings.merge')->post('/listings/merge', \App\Http\Controllers\MergeListingsController::class);
Route::controller(\App\Http\Controllers\PriceRentalsController::class)->group(function () {
    Route::post('/rentals/price', 'priceRentals');
});
Route::match(['post'], '/enrollments/archive', [\App\Http\Controllers\ArchiveEnrollmentsController::class, 'archiveEnrollments']);
Route::match(['post'], '/packages/review/{id}', [\App\Http\Controllers\ReviewPackagesController::class, 'reviewPackages'])->where('id', '.*');
Route::name('articles.rate')->post('/articles/rate', \App\Http\Controllers\RateArticlesController::class);
Route::name('trips.lock')->post('/trips/lock', \App\Http\Controllers\LockTripsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDispatchesController::class);
});
Route::match(['post'], '/reservations/activate', [\App\Http\Controllers\ActivateReservationsController::class, 'activateReservations']);
Route::prefix('refunds')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankRefundsController::class);
});
Route::controller(\App\Http\Controllers\CancelAppointmentsController::class)->group(function () {
    Route::post('/appointments/cancel', 'cancelAppointments');
});
Route::prefix('leads')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateLeadsController::class);
});
Route::match(['post'], '/channels/transfer', [\App\Http\Controllers\TransferChannelsController::class, 'transferChannels']);
Route::match(['post'], '/grants/detail', [\App\Http\Controllers\DetailGrantsController::class, 'detailGrants']);
Route::prefix('leases')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmLeasesController::class);
});
Route::name('segments.rank')->post('/segments/rank', \App\Http\Controllers\RankSegmentsController::class);
Route::controller(\App\Http\Controllers\DuplicateTenantsController::class)->group(function () {
    Route::post('/tenants/duplicate', 'duplicateTenants');
});
Route::prefix('rewards')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewRewardsController::class);
});
Route::prefix('expenses')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinExpensesController::class);
});
Route::match(['post'], '/vouchers/submit', [\App\Http\Controllers\SubmitVouchersController::class, 'submitVouchers']);
Route::prefix('listings')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendListingsController::class);
});
Route::prefix('leases')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewLeasesController::class);
});
Route::match(['post'], '/carriers/tally', [\App\Http\Controllers\TallyCarriersController::class, 'tallyCarriers']);
Route::match(['post'], '/departments/schedule', [\App\Http\Controllers\ScheduleDepartmentsController::class, 'scheduleDepartments']);
Route::name('itineraries.pin')->post('/itineraries/pin', \App\Http\Controllers\PinItinerariesController::class);
Route::prefix('customers')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCustomersController::class);
});
Route::name('contracts.rank')->post('/contracts/rank', \App\Http\Controllers\RankContractsController::class);
Route::controller(\App\Http\Controllers\TransferUnitsController::class)->group(function () {
    Route::post('/units/transfer', 'transferUnits');
});
Route::controller(\App\Http\Controllers\BatchCarriersController::class)->group(function () {
    Route::post('/carriers/batch', 'batchCarriers');
});
Route::match(['post'], '/receipts/transfer', [\App\Http\Controllers\TransferReceiptsController::class, 'transferReceipts']);
Route::controller(\App\Http\Controllers\PublishTimesheetsController::class)->group(function () {
    Route::post('/timesheets/publish', 'publishTimesheets');
});
Route::prefix('deposits')->group(function () {
    Route::post('list', \App\Http\Controllers\ListDepositsController::class);
});
Route::controller(\App\Http\Controllers\SettleMenusController::class)->group(function () {
    Route::post('/menus/settle', 'settleMenus');
});
Route::match(['post'], '/drivers/resume', [\App\Http\Controllers\ResumeDriversController::class, 'resumeDrivers']);
Route::controller(\App\Http\Controllers\HoldDepartmentsController::class)->group(function () {
    Route::post('/departments/hold', 'holdDepartments');
});
Route::controller(\App\Http\Controllers\RestorePrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/restore', 'restorePrescriptions');
});
Route::match(['post'], '/contacts/review', [\App\Http\Controllers\ReviewContactsController::class, 'reviewContacts']);
Route::name('agreements.track')->post('/agreements/track', \App\Http\Controllers\TrackAgreementsController::class);
Route::prefix('claims')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreClaimsController::class);
});
Route::name('patients.summarize')->post('/patients/summarize', \App\Http\Controllers\SummarizePatientsController::class);
Route::match(['post'], '/carts/create', [\App\Http\Controllers\CreateCartsController::class, 'createCarts']);
Route::name('vendors.restore')->post('/vendors/restore', \App\Http\Controllers\RestoreVendorsController::class);
Route::match(['post'], '/positions/activate', [\App\Http\Controllers\ActivatePositionsController::class, 'activatePositions']);
Route::name('pickups.reopen')->post('/pickups/reopen', \App\Http\Controllers\ReopenPickupsController::class);
Route::controller(\App\Http\Controllers\DuplicatePatientsController::class)->group(function () {
    Route::post('/patients/duplicate', 'duplicatePatients');
});
Route::match(['post'], '/workorders/detail', [\App\Http\Controllers\DetailWorkordersController::class, 'detailWorkorders']);
Route::name('proposals.reserve')->post('/proposals/reserve/{id}', \App\Http\Controllers\ReserveProposalsController::class)->where('id', '.*');
Route::name('categories.reconcile')->post('/categories/reconcile', \App\Http\Controllers\ReconcileCategoriesController::class);
Route::name('jobs.transfer')->post('/jobs/transfer', \App\Http\Controllers\TransferJobsController::class);
Route::prefix('pledges')->group(function () {
    Route::post('submit/{id}', \App\Http\Controllers\SubmitPledgesController::class)->where('id', '.*');
});
Route::match(['post'], '/deliveries/reopen', [\App\Http\Controllers\ReopenDeliveriesController::class, 'reopenDeliveries']);
Route::match(['post'], '/rosters/activate', [\App\Http\Controllers\ActivateRostersController::class, 'activateRosters']);
Route::name('teams.cancel')->post('/teams/cancel', \App\Http\Controllers\CancelTeamsController::class);
Route::prefix('budgets')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleBudgetsController::class);
});
Route::controller(\App\Http\Controllers\ConfirmPackagesController::class)->group(function () {
    Route::post('/packages/confirm', 'confirmPackages');
});
Route::prefix('kits')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankKitsController::class);
});
Route::controller(\App\Http\Controllers\RateTicketsController::class)->group(function () {
    Route::post('/tickets/rate', 'rateTickets');
});
Route::match(['post'], '/stores/confirm', [\App\Http\Controllers\ConfirmStoresController::class, 'confirmStores']);
Route::prefix('projects')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeProjectsController::class);
});
Route::match(['post'], '/locations/close', [\App\Http\Controllers\CloseLocationsController::class, 'closeLocations']);
Route::match(['post'], '/accounts/reopen', [\App\Http\Controllers\ReopenAccountsController::class, 'reopenAccounts']);
Route::prefix('receipts')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveReceiptsController::class);
});
Route::match(['post'], '/campaigns/pin', [\App\Http\Controllers\PinCampaignsController::class, 'pinCampaigns']);
Route::controller(\App\Http\Controllers\UpdateOrdersController::class)->group(function () {
    Route::post('/orders/update', 'updateOrders');
});
Route::name('rosters.transfer')->post('/rosters/transfer', \App\Http\Controllers\TransferRostersController::class);
Route::controller(\App\Http\Controllers\ScheduleBatchesController::class)->group(function () {
    Route::post('/batches/schedule', 'scheduleBatches');
});
Route::controller(\App\Http\Controllers\EstimateStoresController::class)->group(function () {
    Route::post('/stores/estimate', 'estimateStores');
});
Route::prefix('shipments')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateShipmentsController::class);
});
Route::controller(\App\Http\Controllers\CreateRentalsController::class)->group(function () {
    Route::post('/rentals/create', 'createRentals');
});
Route::name('projects.update')->post('/projects/update', \App\Http\Controllers\UpdateProjectsController::class);
Route::prefix('programs')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseProgramsController::class);
});
Route::prefix('periods')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicatePeriodsController::class);
});
Route::prefix('periods')->group(function () {
    Route::post('schedule', \App\Http\Controllers\SchedulePeriodsController::class);
});
Route::controller(\App\Http\Controllers\PinSeasonsController::class)->group(function () {
    Route::post('/seasons/pin', 'pinSeasons');
});
Route::match(['post'], '/prices/pin', [\App\Http\Controllers\PinPricesController::class, 'pinPrices']);
Route::prefix('coupons')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleCouponsController::class);
});
Route::match(['post'], '/contracts/cancel', [\App\Http\Controllers\CancelContractsController::class, 'cancelContracts']);
Route::name('categories.archive')->post('/categories/archive', \App\Http\Controllers\ArchiveCategoriesController::class);
Route::name('contacts.plan')->post('/contacts/plan', \App\Http\Controllers\PlanContactsController::class);
Route::controller(\App\Http\Controllers\ConfirmVenuesController::class)->group(function () {
    Route::post('/venues/confirm', 'confirmVenues');
});
Route::controller(\App\Http\Controllers\TransferDeliveriesController::class)->group(function () {
    Route::post('/deliveries/transfer/{id}', 'transferDeliveries')->where('id', '.*');
});
Route::prefix('courses')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeCoursesController::class);
});
Route::match(['post'], '/accounts/notify', [\App\Http\Controllers\NotifyAccountsController::class, 'notifyAccounts']);
Route::match(['post'], '/campaigns/show/{id}', [\App\Http\Controllers\ShowCampaignsController::class, 'showCampaigns'])->where('id', '.*');
Route::match(['post'], '/locations/rank', [\App\Http\Controllers\RankLocationsController::class, 'rankLocations']);
Route::match(['post'], '/segments/confirm', [\App\Http\Controllers\ConfirmSegmentsController::class, 'confirmSegments']);
Route::name('deliveries.resume')->post('/deliveries/resume', \App\Http\Controllers\ResumeDeliveriesController::class);
Route::controller(\App\Http\Controllers\CancelToursController::class)->group(function () {
    Route::post('/tours/cancel', 'cancelTours');
});
Route::match(['post'], '/leases/merge', [\App\Http\Controllers\MergeLeasesController::class, 'mergeLeases']);
Route::match(['post'], '/stores/settle', [\App\Http\Controllers\SettleStoresController::class, 'settleStores']);
Route::match(['post'], '/rentals/summarize', [\App\Http\Controllers\SummarizeRentalsController::class, 'summarizeRentals']);
Route::prefix('inspections')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateInspectionsController::class);
});
Route::prefix('events')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockEventsController::class);
});
Route::name('orders.create')->post('/orders/create', \App\Http\Controllers\CreateOrdersController::class);
Route::prefix('fleets')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateFleetsController::class);
});
Route::prefix('subscriptions')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishSubscriptionsController::class);
});
Route::controller(\App\Http\Controllers\PriceListingsController::class)->group(function () {
    Route::post('/listings/price', 'priceListings');
});
Route::name('memberships.list')->post('/memberships/list', \App\Http\Controllers\ListMembershipsController::class);
Route::name('claims.reassign')->post('/claims/reassign', \App\Http\Controllers\ReassignClaimsController::class);
Route::prefix('prices')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPricesController::class);
});
Route::prefix('coupons')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanCouponsController::class);
});
Route::match(['post'], '/registrations/tally', [\App\Http\Controllers\TallyRegistrationsController::class, 'tallyRegistrations']);
Route::match(['post'], '/branches/pause', [\App\Http\Controllers\PauseBranchesController::class, 'pauseBranches']);
Route::controller(\App\Http\Controllers\LockEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/lock', 'lockEnrollments');
});
Route::match(['post'], '/events/show', [\App\Http\Controllers\ShowEventsController::class, 'showEvents']);
Route::prefix('shifts')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseShiftsController::class);
});
Route::controller(\App\Http\Controllers\ListWorkordersController::class)->group(function () {
    Route::post('/workorders/list', 'listWorkorders');
});
Route::prefix('payouts')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcilePayoutsController::class);
});
Route::controller(\App\Http\Controllers\ReassignProductsController::class)->group(function () {
    Route::post('/products/reassign', 'reassignProducts');
});
Route::controller(\App\Http\Controllers\HoldMilestonesController::class)->group(function () {
    Route::post('/milestones/hold', 'holdMilestones');
});
Route::match(['post'], '/surveys/publish', [\App\Http\Controllers\PublishSurveysController::class, 'publishSurveys']);
Route::match(['post'], '/packages/rank', [\App\Http\Controllers\RankPackagesController::class, 'rankPackages']);
Route::name('trainings.lock')->post('/trainings/lock', \App\Http\Controllers\LockTrainingsController::class);
Route::controller(\App\Http\Controllers\TallyWorkordersController::class)->group(function () {
    Route::post('/workorders/tally', 'tallyWorkorders');
});
Route::match(['post'], '/prescriptions/summarize', [\App\Http\Controllers\SummarizePrescriptionsController::class, 'summarizePrescriptions']);
Route::name('courses.assign')->post('/courses/assign', \App\Http\Controllers\AssignCoursesController::class);
Route::prefix('registrations')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinRegistrationsController::class);
});
Route::controller(\App\Http\Controllers\BatchFleetsController::class)->group(function () {
    Route::post('/fleets/batch', 'batchFleets');
});
Route::prefix('vendors')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldVendorsController::class);
});
Route::controller(\App\Http\Controllers\ScheduleTeamsController::class)->group(function () {
    Route::post('/teams/schedule', 'scheduleTeams');
});
Route::controller(\App\Http\Controllers\ActivateLessonsController::class)->group(function () {
    Route::post('/lessons/activate', 'activateLessons');
});
Route::prefix('wishlists')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendWishlistsController::class);
});
Route::controller(\App\Http\Controllers\ResumeRatingsController::class)->group(function () {
    Route::post('/ratings/resume', 'resumeRatings');
});
Route::name('discounts.pin')->post('/discounts/pin', \App\Http\Controllers\PinDiscountsController::class);
Route::prefix('listings')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitListingsController::class);
});
Route::controller(\App\Http\Controllers\PrioritizeSeasonsController::class)->group(function () {
    Route::post('/seasons/prioritize', 'prioritizeSeasons');
});
Route::prefix('agreements')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowAgreementsController::class);
});
Route::name('fleets.extend')->post('/fleets/extend', \App\Http\Controllers\ExtendFleetsController::class);
Route::name('forecasts.price')->post('/forecasts/price', \App\Http\Controllers\PriceForecastsController::class);
Route::name('donations.lock')->post('/donations/lock', \App\Http\Controllers\LockDonationsController::class);
Route::match(['post'], '/prescriptions/reserve', [\App\Http\Controllers\ReservePrescriptionsController::class, 'reservePrescriptions']);
Route::name('campaigns.publish')->post('/campaigns/publish', \App\Http\Controllers\PublishCampaignsController::class);
Route::name('leases.rank')->post('/leases/rank', \App\Http\Controllers\RankLeasesController::class);
Route::controller(\App\Http\Controllers\ReassignWishlistsController::class)->group(function () {
    Route::post('/wishlists/reassign', 'reassignWishlists');
});
Route::match(['post'], '/carts/detail', [\App\Http\Controllers\DetailCartsController::class, 'detailCarts']);
Route::controller(\App\Http\Controllers\FinalizePeriodsController::class)->group(function () {
    Route::post('/periods/finalize', 'finalizePeriods');
});
Route::match(['post'], '/tenants/lock', [\App\Http\Controllers\LockTenantsController::class, 'lockTenants']);
Route::name('prices.finalize')->post('/prices/finalize', \App\Http\Controllers\FinalizePricesController::class);
Route::prefix('partners')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailPartnersController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinGrantsController::class);
});
Route::controller(\App\Http\Controllers\MergeShiftsController::class)->group(function () {
    Route::post('/shifts/merge', 'mergeShifts');
});
Route::match(['post'], '/shipments/cancel', [\App\Http\Controllers\CancelShipmentsController::class, 'cancelShipments']);
Route::controller(\App\Http\Controllers\CreatePromotionsController::class)->group(function () {
    Route::post('/promotions/create', 'createPromotions');
});
Route::name('pickups.rate')->post('/pickups/rate', \App\Http\Controllers\RatePickupsController::class);
Route::name('installments.close')->post('/installments/close', \App\Http\Controllers\CloseInstallmentsController::class);
Route::prefix('bookings')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendBookingsController::class);
});
Route::match(['post'], '/positions/extend', [\App\Http\Controllers\ExtendPositionsController::class, 'extendPositions']);
Route::name('workorders.prioritize')->post('/workorders/prioritize', \App\Http\Controllers\PrioritizeWorkordersController::class);
Route::match(['post'], '/bids/review', [\App\Http\Controllers\ReviewBidsController::class, 'reviewBids']);
Route::controller(\App\Http\Controllers\ReconcileReviewsController::class)->group(function () {
    Route::post('/reviews/reconcile', 'reconcileReviews');
});
Route::controller(\App\Http\Controllers\ActivateSuppliersController::class)->group(function () {
    Route::post('/suppliers/activate', 'activateSuppliers');
});
Route::match(['post'], '/devices/plan', [\App\Http\Controllers\PlanDevicesController::class, 'planDevices']);
Route::controller(\App\Http\Controllers\ReservePlansController::class)->group(function () {
    Route::post('/plans/reserve/{id}', 'reservePlans')->where('id', '.*');
});
Route::prefix('rentals')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanRentalsController::class);
});
Route::controller(\App\Http\Controllers\SplitPackagesController::class)->group(function () {
    Route::post('/packages/split', 'splitPackages');
});
Route::match(['post'], '/devices/pin', [\App\Http\Controllers\PinDevicesController::class, 'pinDevices']);
Route::prefix('inspections')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyInspectionsController::class);
});
Route::prefix('coupons')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignCouponsController::class);
});
Route::name('devices.assign')->post('/devices/assign', \App\Http\Controllers\AssignDevicesController::class);
Route::match(['post'], '/donations/hold', [\App\Http\Controllers\HoldDonationsController::class, 'holdDonations']);
Route::name('expenses.schedule')->post('/expenses/schedule', \App\Http\Controllers\ScheduleExpensesController::class);
Route::match(['post'], '/loans/pause', [\App\Http\Controllers\PauseLoansController::class, 'pauseLoans']);
Route::prefix('vouchers')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeVouchersController::class);
});
Route::name('forecasts.prioritize')->post('/forecasts/prioritize', \App\Http\Controllers\PrioritizeForecastsController::class);
Route::name('tenants.show')->post('/tenants/show', \App\Http\Controllers\ShowTenantsController::class);
Route::controller(\App\Http\Controllers\SettleLoansController::class)->group(function () {
    Route::post('/loans/settle', 'settleLoans');
});
Route::name('pickups.cancel')->post('/pickups/cancel/{id}', \App\Http\Controllers\CancelPickupsController::class)->where('id', '.*');
Route::name('listings.extend')->post('/listings/extend', \App\Http\Controllers\ExtendListingsController::class);
Route::controller(\App\Http\Controllers\NotifyDepartmentsController::class)->group(function () {
    Route::post('/departments/notify', 'notifyDepartments');
});
Route::prefix('reservations')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitReservationsController::class);
});
Route::controller(\App\Http\Controllers\TransferAddressesController::class)->group(function () {
    Route::post('/addresses/transfer', 'transferAddresses');
});
Route::name('tenants.close')->post('/tenants/close', \App\Http\Controllers\CloseTenantsController::class);
Route::match(['post'], '/carriers/rate', [\App\Http\Controllers\RateCarriersController::class, 'rateCarriers']);
Route::prefix('vouchers')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldVouchersController::class);
});
Route::match(['post'], '/terms/review', [\App\Http\Controllers\ReviewTermsController::class, 'reviewTerms']);
Route::match(['post'], '/lots/tally', [\App\Http\Controllers\TallyLotsController::class, 'tallyLots']);
Route::name('guests.pause')->post('/guests/pause', \App\Http\Controllers\PauseGuestsController::class);
Route::match(['post'], '/deliveries/prioritize', [\App\Http\Controllers\PrioritizeDeliveriesController::class, 'prioritizeDeliveries']);
Route::name('loans.cancel')->post('/loans/cancel', \App\Http\Controllers\CancelLoansController::class);
Route::match(['post'], '/partners/duplicate', [\App\Http\Controllers\DuplicatePartnersController::class, 'duplicatePartners']);
Route::name('plans.detail')->post('/plans/detail', \App\Http\Controllers\DetailPlansController::class);
Route::name('balances.pin')->post('/balances/pin', \App\Http\Controllers\PinBalancesController::class);
Route::controller(\App\Http\Controllers\ExtendParcelsController::class)->group(function () {
    Route::post('/parcels/extend', 'extendParcels');
});
Route::match(['post'], '/products/archive', [\App\Http\Controllers\ArchiveProductsController::class, 'archiveProducts']);
Route::prefix('packages')->group(function () {
    Route::post('close', \App\Http\Controllers\ClosePackagesController::class);
});
Route::name('segments.assign')->post('/segments/assign', \App\Http\Controllers\AssignSegmentsController::class);
Route::match(['post'], '/allocations/price', [\App\Http\Controllers\PriceAllocationsController::class, 'priceAllocations']);
Route::name('batches.list')->post('/batches/list', \App\Http\Controllers\ListBatchesController::class);
Route::controller(\App\Http\Controllers\CreateInvoicesController::class)->group(function () {
    Route::post('/invoices/create', 'createInvoices');
});
Route::name('benefits.notify')->post('/benefits/notify', \App\Http\Controllers\NotifyBenefitsController::class);
Route::controller(\App\Http\Controllers\ConfirmInvoicesController::class)->group(function () {
    Route::post('/invoices/confirm', 'confirmInvoices');
});
Route::name('installments.pin')->post('/installments/pin', \App\Http\Controllers\PinInstallmentsController::class);
Route::match(['post'], '/ratings/rate', [\App\Http\Controllers\RateRatingsController::class, 'rateRatings']);
Route::name('prescriptions.publish')->post('/prescriptions/publish', \App\Http\Controllers\PublishPrescriptionsController::class);
Route::controller(\App\Http\Controllers\RankRewardsController::class)->group(function () {
    Route::post('/rewards/rank', 'rankRewards');
});
Route::name('accounts.merge')->post('/accounts/merge', \App\Http\Controllers\MergeAccountsController::class);
Route::match(['post'], '/locations/unlock', [\App\Http\Controllers\UnlockLocationsController::class, 'unlockLocations']);
Route::name('courses.cancel')->post('/courses/cancel', \App\Http\Controllers\CancelCoursesController::class);
Route::prefix('fulfillments')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenFulfillmentsController::class);
});
Route::prefix('milestones')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateMilestonesController::class);
});
Route::match(['post'], '/guests/lock', [\App\Http\Controllers\LockGuestsController::class, 'lockGuests']);
Route::controller(\App\Http\Controllers\LockTasksController::class)->group(function () {
    Route::post('/tasks/lock/{id}', 'lockTasks')->where('id', '.*');
});
Route::prefix('carts')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateCartsController::class);
});
Route::match(['post'], '/bookings/reassign', [\App\Http\Controllers\ReassignBookingsController::class, 'reassignBookings']);
Route::prefix('jobs')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyJobsController::class);
});
Route::prefix('courses')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinCoursesController::class);
});
Route::name('transfers.suspend')->post('/transfers/suspend', \App\Http\Controllers\SuspendTransfersController::class);
Route::name('proposals.confirm')->post('/proposals/confirm', \App\Http\Controllers\ConfirmProposalsController::class);
Route::controller(\App\Http\Controllers\RateVouchersController::class)->group(function () {
    Route::post('/vouchers/rate', 'rateVouchers');
});
Route::controller(\App\Http\Controllers\RescheduleRostersController::class)->group(function () {
    Route::post('/rosters/reschedule', 'rescheduleRosters');
});
Route::name('pledges.detail')->post('/pledges/detail', \App\Http\Controllers\DetailPledgesController::class);
Route::controller(\App\Http\Controllers\ActivateBidsController::class)->group(function () {
    Route::post('/bids/activate', 'activateBids');
});
Route::match(['post'], '/teams/finalize', [\App\Http\Controllers\FinalizeTeamsController::class, 'finalizeTeams']);
Route::controller(\App\Http\Controllers\BatchSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/batch', 'batchSubscriptions');
});
Route::prefix('contracts')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateContractsController::class);
});
Route::name('channels.extend')->post('/channels/extend', \App\Http\Controllers\ExtendChannelsController::class);
Route::controller(\App\Http\Controllers\RestoreDispatchesController::class)->group(function () {
    Route::post('/dispatches/restore', 'restoreDispatches');
});
Route::prefix('enrollments')->group(function () {
    Route::post('review/{id}', \App\Http\Controllers\ReviewEnrollmentsController::class)->where('id', '.*');
});
Route::match(['post'], '/terms/estimate', [\App\Http\Controllers\EstimateTermsController::class, 'estimateTerms']);
Route::name('locations.reserve')->post('/locations/reserve', \App\Http\Controllers\ReserveLocationsController::class);
Route::prefix('teams')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishTeamsController::class);
});
Route::name('installments.cancel')->post('/installments/cancel', \App\Http\Controllers\CancelInstallmentsController::class);
Route::name('seasons.create')->post('/seasons/create', \App\Http\Controllers\CreateSeasonsController::class);
Route::controller(\App\Http\Controllers\SettleTripsController::class)->group(function () {
    Route::post('/trips/settle', 'settleTrips');
});
Route::controller(\App\Http\Controllers\DetailReturnsController::class)->group(function () {
    Route::post('/returns/detail', 'detailReturns');
});
Route::controller(\App\Http\Controllers\PauseReceiptsController::class)->group(function () {
    Route::post('/receipts/pause', 'pauseReceipts');
});
Route::prefix('tasks')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewTasksController::class);
});
Route::controller(\App\Http\Controllers\CancelCampaignsController::class)->group(function () {
    Route::post('/campaigns/cancel', 'cancelCampaigns');
});
Route::name('memberships.hold')->post('/memberships/hold', \App\Http\Controllers\HoldMembershipsController::class);
Route::match(['post'], '/branches/reschedule', [\App\Http\Controllers\RescheduleBranchesController::class, 'rescheduleBranches']);
Route::prefix('carriers')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeCarriersController::class);
});
Route::match(['post'], '/balances/suspend', [\App\Http\Controllers\SuspendBalancesController::class, 'suspendBalances']);
Route::name('memberships.assign')->post('/memberships/assign', \App\Http\Controllers\AssignMembershipsController::class);
Route::name('contracts.tally')->post('/contracts/tally', \App\Http\Controllers\TallyContractsController::class);
Route::match(['post'], '/donations/settle', [\App\Http\Controllers\SettleDonationsController::class, 'settleDonations']);
Route::match(['post'], '/bids/rank', [\App\Http\Controllers\RankBidsController::class, 'rankBids']);
Route::match(['post'], '/coupons/merge', [\App\Http\Controllers\MergeCouponsController::class, 'mergeCoupons']);
Route::prefix('devices')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockDevicesController::class);
});
Route::match(['post'], '/locations/plan', [\App\Http\Controllers\PlanLocationsController::class, 'planLocations']);
Route::name('shipments.detail')->post('/shipments/detail', \App\Http\Controllers\DetailShipmentsController::class);
Route::prefix('contacts')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockContactsController::class);
});
Route::name('coupons.resume')->post('/coupons/resume/{id}', \App\Http\Controllers\ResumeCouponsController::class)->where('id', '.*');
Route::name('claims.unlock')->post('/claims/unlock', \App\Http\Controllers\UnlockClaimsController::class);
Route::name('campaigns.prioritize')->post('/campaigns/prioritize', \App\Http\Controllers\PrioritizeCampaignsController::class);
Route::controller(\App\Http\Controllers\PlanCoursesController::class)->group(function () {
    Route::post('/courses/plan', 'planCourses');
});
Route::name('warranties.reopen')->post('/warranties/reopen', \App\Http\Controllers\ReopenWarrantiesController::class);
Route::controller(\App\Http\Controllers\EstimateTrainingsController::class)->group(function () {
    Route::post('/trainings/estimate', 'estimateTrainings');
});
Route::match(['post'], '/units/reserve', [\App\Http\Controllers\ReserveUnitsController::class, 'reserveUnits']);
Route::match(['post'], '/wishlists/close/{id}', [\App\Http\Controllers\CloseWishlistsController::class, 'closeWishlists'])->where('id', '.*');
Route::match(['post'], '/seasons/finalize', [\App\Http\Controllers\FinalizeSeasonsController::class, 'finalizeSeasons']);
Route::prefix('categories')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelCategoriesController::class);
});
Route::controller(\App\Http\Controllers\PrioritizeLotsController::class)->group(function () {
    Route::post('/lots/prioritize', 'prioritizeLots');
});
Route::match(['post'], '/warehouses/update', [\App\Http\Controllers\UpdateWarehousesController::class, 'updateWarehouses']);
Route::controller(\App\Http\Controllers\LockCarriersController::class)->group(function () {
    Route::post('/carriers/lock', 'lockCarriers');
});
Route::prefix('fleets')->group(function () {
    Route::post('list', \App\Http\Controllers\ListFleetsController::class);
});
Route::name('units.approve')->post('/units/approve', \App\Http\Controllers\ApproveUnitsController::class);
Route::prefix('tasks')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendTasksController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyGrantsController::class);
});
Route::name('forecasts.archive')->post('/forecasts/archive', \App\Http\Controllers\ArchiveForecastsController::class);
Route::prefix('badges')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowBadgesController::class);
});
Route::prefix('surveys')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendSurveysController::class);
});
Route::controller(\App\Http\Controllers\EstimateSegmentsController::class)->group(function () {
    Route::post('/segments/estimate', 'estimateSegments');
});
Route::prefix('teams')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseTeamsController::class);
});
Route::match(['post'], '/tenants/list/{id}', [\App\Http\Controllers\ListTenantsController::class, 'listTenants'])->where('id', '.*');
Route::match(['post'], '/channels/suspend', [\App\Http\Controllers\SuspendChannelsController::class, 'suspendChannels']);
Route::controller(\App\Http\Controllers\ArchiveContactsController::class)->group(function () {
    Route::post('/contacts/archive', 'archiveContacts');
});
Route::match(['post'], '/contacts/detail', [\App\Http\Controllers\DetailContactsController::class, 'detailContacts']);
Route::name('venues.pin')->post('/venues/pin', \App\Http\Controllers\PinVenuesController::class);
Route::name('collections.list')->post('/collections/list', \App\Http\Controllers\ListCollectionsController::class);
Route::name('dispatches.lock')->post('/dispatches/lock', \App\Http\Controllers\LockDispatchesController::class);
Route::match(['post'], '/vouchers/review', [\App\Http\Controllers\ReviewVouchersController::class, 'reviewVouchers']);
Route::controller(\App\Http\Controllers\ActivateClinicsController::class)->group(function () {
    Route::post('/clinics/activate', 'activateClinics');
});
Route::controller(\App\Http\Controllers\SplitInspectionsController::class)->group(function () {
    Route::post('/inspections/split', 'splitInspections');
});
Route::name('milestones.close')->post('/milestones/close', \App\Http\Controllers\CloseMilestonesController::class);
Route::match(['post'], '/patients/show', [\App\Http\Controllers\ShowPatientsController::class, 'showPatients']);
Route::controller(\App\Http\Controllers\RescheduleVouchersController::class)->group(function () {
    Route::post('/vouchers/reschedule', 'rescheduleVouchers');
});
Route::controller(\App\Http\Controllers\ShowTransfersController::class)->group(function () {
    Route::post('/transfers/show', 'showTransfers');
});
Route::match(['post'], '/departments/restore', [\App\Http\Controllers\RestoreDepartmentsController::class, 'restoreDepartments']);
Route::match(['post'], '/campaigns/list', [\App\Http\Controllers\ListCampaignsController::class, 'listCampaigns']);
Route::match(['post'], '/promotions/confirm', [\App\Http\Controllers\ConfirmPromotionsController::class, 'confirmPromotions']);
Route::match(['post'], '/balances/publish', [\App\Http\Controllers\PublishBalancesController::class, 'publishBalances']);
Route::match(['post'], '/seasons/price', [\App\Http\Controllers\PriceSeasonsController::class, 'priceSeasons']);
Route::name('rewards.create')->post('/rewards/create', \App\Http\Controllers\CreateRewardsController::class);
Route::match(['post'], '/refunds/settle', [\App\Http\Controllers\SettleRefundsController::class, 'settleRefunds']);
Route::prefix('plans')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchPlansController::class);
});
Route::name('contacts.show')->post('/contacts/show', \App\Http\Controllers\ShowContactsController::class);
Route::controller(\App\Http\Controllers\PublishDevicesController::class)->group(function () {
    Route::post('/devices/publish', 'publishDevices');
});
Route::controller(\App\Http\Controllers\TransferCarriersController::class)->group(function () {
    Route::post('/carriers/transfer', 'transferCarriers');
});
Route::controller(\App\Http\Controllers\RestoreBudgetsController::class)->group(function () {
    Route::post('/budgets/restore', 'restoreBudgets');
});
Route::name('teams.detail')->post('/teams/detail', \App\Http\Controllers\DetailTeamsController::class);
Route::match(['post'], '/articles/pin', [\App\Http\Controllers\PinArticlesController::class, 'pinArticles']);
Route::name('dispatches.detail')->post('/dispatches/detail', \App\Http\Controllers\DetailDispatchesController::class);
Route::controller(\App\Http\Controllers\PauseReviewsController::class)->group(function () {
    Route::post('/reviews/pause', 'pauseReviews');
});
Route::match(['post'], '/courses/pause', [\App\Http\Controllers\PauseCoursesController::class, 'pauseCourses']);
Route::controller(\App\Http\Controllers\ReconcileToursController::class)->group(function () {
    Route::post('/tours/reconcile', 'reconcileTours');
});
Route::controller(\App\Http\Controllers\PinRatingsController::class)->group(function () {
    Route::post('/ratings/pin', 'pinRatings');
});
Route::name('rentals.reserve')->post('/rentals/reserve/{id}', \App\Http\Controllers\ReserveRentalsController::class)->where('id', '.*');
Route::match(['post'], '/receipts/lock', [\App\Http\Controllers\LockReceiptsController::class, 'lockReceipts']);
Route::controller(\App\Http\Controllers\RankSeasonsController::class)->group(function () {
    Route::post('/seasons/rank', 'rankSeasons');
});
Route::match(['post'], '/projects/lock', [\App\Http\Controllers\LockProjectsController::class, 'lockProjects']);
Route::controller(\App\Http\Controllers\TrackShiftsController::class)->group(function () {
    Route::post('/shifts/track', 'trackShifts');
});
Route::match(['post'], '/inspections/update/{id}', [\App\Http\Controllers\UpdateInspectionsController::class, 'updateInspections'])->where('id', '.*');
Route::controller(\App\Http\Controllers\HoldBudgetsController::class)->group(function () {
    Route::post('/budgets/hold', 'holdBudgets');
});
Route::prefix('listings')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchListingsController::class);
});
Route::controller(\App\Http\Controllers\NotifyForecastsController::class)->group(function () {
    Route::post('/forecasts/notify', 'notifyForecasts');
});
Route::match(['post'], '/addresses/close', [\App\Http\Controllers\CloseAddressesController::class, 'closeAddresses']);
Route::controller(\App\Http\Controllers\TrackWorkordersController::class)->group(function () {
    Route::post('/workorders/track', 'trackWorkorders');
});
Route::match(['post'], '/timesheets/price', [\App\Http\Controllers\PriceTimesheetsController::class, 'priceTimesheets']);
Route::name('shifts.activate')->post('/shifts/activate', \App\Http\Controllers\ActivateShiftsController::class);
Route::name('lessons.submit')->post('/lessons/submit', \App\Http\Controllers\SubmitLessonsController::class);
Route::match(['post'], '/customers/approve/{id}', [\App\Http\Controllers\ApproveCustomersController::class, 'approveCustomers'])->where('id', '.*');
Route::controller(\App\Http\Controllers\UpdateReturnsController::class)->group(function () {
    Route::post('/returns/update', 'updateReturns');
});
Route::match(['post'], '/collections/publish', [\App\Http\Controllers\PublishCollectionsController::class, 'publishCollections']);
Route::prefix('contacts')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeContactsController::class);
});
Route::name('suppliers.lock')->post('/suppliers/lock', \App\Http\Controllers\LockSuppliersController::class);
Route::name('contacts.batch')->post('/contacts/batch', \App\Http\Controllers\BatchContactsController::class);
Route::controller(\App\Http\Controllers\UpdateRatingsController::class)->group(function () {
    Route::post('/ratings/update', 'updateRatings');
});
Route::prefix('estimates')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeEstimatesController::class);
});
Route::controller(\App\Http\Controllers\RescheduleLoansController::class)->group(function () {
    Route::post('/loans/reschedule', 'rescheduleLoans');
});
Route::name('balances.reconcile')->post('/balances/reconcile', \App\Http\Controllers\ReconcileBalancesController::class);
Route::match(['post'], '/timesheets/submit', [\App\Http\Controllers\SubmitTimesheetsController::class, 'submitTimesheets']);
Route::controller(\App\Http\Controllers\RestoreAllocationsController::class)->group(function () {
    Route::post('/allocations/restore', 'restoreAllocations');
});
Route::controller(\App\Http\Controllers\PinSuppliersController::class)->group(function () {
    Route::post('/suppliers/pin', 'pinSuppliers');
});
Route::controller(\App\Http\Controllers\SplitPrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/split', 'splitPrescriptions');
});
Route::name('transfers.prioritize')->post('/transfers/prioritize', \App\Http\Controllers\PrioritizeTransfersController::class);
Route::controller(\App\Http\Controllers\ShowPaymentsController::class)->group(function () {
    Route::post('/payments/show', 'showPayments');
});
Route::prefix('warranties')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmWarrantiesController::class);
});
Route::prefix('collections')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCollectionsController::class);
});
Route::prefix('fleets')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitFleetsController::class);
});
Route::prefix('portfolios')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPortfoliosController::class);
});
Route::match(['post'], '/positions/reschedule', [\App\Http\Controllers\ReschedulePositionsController::class, 'reschedulePositions']);
Route::prefix('positions')->group(function () {
    Route::post('rate', \App\Http\Controllers\RatePositionsController::class);
});
Route::post('/inspections/estimate/draft', [\App\Http\Controllers\EstimateInspectionsController::class, 'storeDraft']);
Route::post('/donations/tally/draft', [\App\Http\Controllers\TallyDonationsController::class, 'storeDraft']);
Route::post('/devices/reschedule/draft', [\App\Http\Controllers\RescheduleDevicesController::class, 'storeDraft']);
Route::post('/branches/show/draft', [\App\Http\Controllers\ShowBranchesController::class, 'storeDraft']);
Route::post('/deliveries/review/draft', [\App\Http\Controllers\ReviewDeliveriesController::class, 'storeDraft']);
Route::post('/dispatches/unlock/draft', [\App\Http\Controllers\UnlockDispatchesController::class, 'storeDraft']);
Route::post('/prescriptions/submit/draft', [\App\Http\Controllers\SubmitPrescriptionsController::class, 'storeDraft']);
Route::post('/plans/list/draft', [\App\Http\Controllers\ListPlansController::class, 'storeDraft']);
Route::post('/benefits/schedule/draft', [\App\Http\Controllers\ScheduleBenefitsController::class, 'storeDraft']);
Route::post('/discounts/price/draft', [\App\Http\Controllers\PriceDiscountsController::class, 'storeDraft']);
Route::post('/menus/submit/draft', [\App\Http\Controllers\SubmitMenusController::class, 'storeDraft']);
Route::post('/benefits/rate/draft', [\App\Http\Controllers\RateBenefitsController::class, 'storeDraft']);
Route::post('/wishlists/confirm/draft', [\App\Http\Controllers\ConfirmWishlistsController::class, 'storeDraft']);
Route::post('/transfers/batch/draft', [\App\Http\Controllers\BatchTransfersController::class, 'storeDraft']);
Route::post('/transfers/extend/draft', [\App\Http\Controllers\ExtendTransfersController::class, 'storeDraft']);
Route::post('/segments/lock/draft', [\App\Http\Controllers\LockSegmentsController::class, 'storeDraft']);
Route::post('/wishlists/create/draft', [\App\Http\Controllers\CreateWishlistsController::class, 'storeDraft']);
Route::post('/seasons/submit/draft', [\App\Http\Controllers\SubmitSeasonsController::class, 'storeDraft']);
Route::post('/branches/schedule/draft', [\App\Http\Controllers\ScheduleBranchesController::class, 'storeDraft']);
Route::post('/warehouses/rank/draft', [\App\Http\Controllers\RankWarehousesController::class, 'storeDraft']);
Route::post('/subscriptions/settle/draft', [\App\Http\Controllers\SettleSubscriptionsController::class, 'storeDraft']);
Route::post('/carriers/reopen/draft', [\App\Http\Controllers\ReopenCarriersController::class, 'storeDraft']);
Route::post('/drivers/transfer/draft', [\App\Http\Controllers\TransferDriversController::class, 'storeDraft']);
Route::post('/devices/rate/draft', [\App\Http\Controllers\RateDevicesController::class, 'storeDraft']);
Route::post('/leases/confirm/draft', [\App\Http\Controllers\ConfirmLeasesController::class, 'storeDraft']);
Route::post('/departments/schedule/draft', [\App\Http\Controllers\ScheduleDepartmentsController::class, 'storeDraft']);
Route::post('/receipts/transfer/draft', [\App\Http\Controllers\TransferReceiptsController::class, 'storeDraft']);
Route::post('/prescriptions/restore/draft', [\App\Http\Controllers\RestorePrescriptionsController::class, 'storeDraft']);
Route::post('/patients/summarize/draft', [\App\Http\Controllers\SummarizePatientsController::class, 'storeDraft']);
Route::post('/patients/duplicate/draft', [\App\Http\Controllers\DuplicatePatientsController::class, 'storeDraft']);
Route::post('/packages/confirm/draft', [\App\Http\Controllers\ConfirmPackagesController::class, 'storeDraft']);
Route::post('/seasons/pin/draft', [\App\Http\Controllers\PinSeasonsController::class, 'storeDraft']);
Route::post('/orders/create/draft', [\App\Http\Controllers\CreateOrdersController::class, 'storeDraft']);
Route::post('/payouts/reconcile/draft', [\App\Http\Controllers\ReconcilePayoutsController::class, 'storeDraft']);
Route::post('/listings/submit/draft', [\App\Http\Controllers\SubmitListingsController::class, 'storeDraft']);
Route::post('/shipments/cancel/draft', [\App\Http\Controllers\CancelShipmentsController::class, 'storeDraft']);
Route::post('/promotions/create/draft', [\App\Http\Controllers\CreatePromotionsController::class, 'storeDraft']);
Route::post('/tenants/close/draft', [\App\Http\Controllers\CloseTenantsController::class, 'storeDraft']);
Route::post('/categories/cancel/draft', [\App\Http\Controllers\CancelCategoriesController::class, 'storeDraft']);
Route::post('/vouchers/review/draft', [\App\Http\Controllers\ReviewVouchersController::class, 'storeDraft']);
Route::post('/milestones/close/draft', [\App\Http\Controllers\CloseMilestonesController::class, 'storeDraft']);
Route::post('/balances/publish/draft', [\App\Http\Controllers\PublishBalancesController::class, 'storeDraft']);
Route::post('/ratings/pin/draft', [\App\Http\Controllers\PinRatingsController::class, 'storeDraft']);
Route::post('/returns/update/draft', [\App\Http\Controllers\UpdateReturnsController::class, 'storeDraft']);
