<?php

use Illuminate\Support\Facades\Route;

Route::match(['post'], '/quotes/update', [\App\Http\Controllers\UpdateQuotesController::class, 'updateQuotes']);
Route::match(['post'], '/leases/estimate', [\App\Http\Controllers\EstimateLeasesController::class, 'estimateLeases']);
Route::match(['post'], '/lessons/estimate', [\App\Http\Controllers\EstimateLessonsController::class, 'estimateLessons']);
Route::match(['post'], '/kits/archive', [\App\Http\Controllers\ArchiveKitsController::class, 'archiveKits']);
Route::match(['post'], '/dispatches/merge/{id}', [\App\Http\Controllers\MergeDispatchesController::class, 'mergeDispatches'])->where('id', '.*');
Route::prefix('loans')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseLoansController::class);
});
Route::match(['post'], '/categories/reassign', [\App\Http\Controllers\ReassignCategoriesController::class, 'reassignCategories']);
Route::controller(\App\Http\Controllers\ReviewOrdersController::class)->group(function () {
    Route::post('/orders/review', 'reviewOrders');
});
Route::name('budgets.reschedule')->post('/budgets/reschedule', \App\Http\Controllers\RescheduleBudgetsController::class);
Route::name('invoices.estimate')->post('/invoices/estimate', \App\Http\Controllers\EstimateInvoicesController::class);
Route::name('coupons.rank')->post('/coupons/rank', \App\Http\Controllers\RankCouponsController::class);
Route::name('customers.list')->post('/customers/list', \App\Http\Controllers\ListCustomersController::class);
Route::controller(\App\Http\Controllers\ArchiveContactsController::class)->group(function () {
    Route::post('/contacts/archive', 'archiveContacts');
});
Route::prefix('reviews')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockReviewsController::class);
});
Route::match(['post'], '/ratings/transfer', [\App\Http\Controllers\TransferRatingsController::class, 'transferRatings']);
Route::controller(\App\Http\Controllers\NotifyClinicsController::class)->group(function () {
    Route::post('/clinics/notify', 'notifyClinics');
});
Route::prefix('allocations')->group(function () {
    Route::post('list', \App\Http\Controllers\ListAllocationsController::class);
});
Route::match(['post'], '/seasons/extend', [\App\Http\Controllers\ExtendSeasonsController::class, 'extendSeasons']);
Route::controller(\App\Http\Controllers\RescheduleLessonsController::class)->group(function () {
    Route::post('/lessons/reschedule', 'rescheduleLessons');
});
Route::controller(\App\Http\Controllers\ApprovePlansController::class)->group(function () {
    Route::post('/plans/approve', 'approvePlans');
});
Route::match(['post'], '/trainings/hold', [\App\Http\Controllers\HoldTrainingsController::class, 'holdTrainings']);
Route::name('reservations.pin')->post('/reservations/pin/{id}', \App\Http\Controllers\PinReservationsController::class)->where('id', '.*');
Route::match(['post'], '/categories/restore', [\App\Http\Controllers\RestoreCategoriesController::class, 'restoreCategories']);
Route::name('orders.pin')->post('/orders/pin', \App\Http\Controllers\PinOrdersController::class);
Route::match(['post'], '/subscriptions/create', [\App\Http\Controllers\CreateSubscriptionsController::class, 'createSubscriptions']);
Route::match(['post'], '/credits/extend', [\App\Http\Controllers\ExtendCreditsController::class, 'extendCredits']);
Route::name('payments.rate')->post('/payments/rate', \App\Http\Controllers\RatePaymentsController::class);
Route::prefix('grants')->group(function () {
    Route::post('tally/{id}', \App\Http\Controllers\TallyGrantsController::class)->where('id', '.*');
});
Route::prefix('positions')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivatePositionsController::class);
});
Route::prefix('bids')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldBidsController::class);
});
Route::controller(\App\Http\Controllers\SuspendRewardsController::class)->group(function () {
    Route::post('/rewards/suspend', 'suspendRewards');
});
Route::name('installments.prioritize')->post('/installments/prioritize', \App\Http\Controllers\PrioritizeInstallmentsController::class);
Route::controller(\App\Http\Controllers\ConfirmWarrantiesController::class)->group(function () {
    Route::post('/warranties/confirm/{id}', 'confirmWarranties')->where('id', '.*');
});
Route::match(['post'], '/visits/summarize', [\App\Http\Controllers\SummarizeVisitsController::class, 'summarizeVisits']);
Route::controller(\App\Http\Controllers\ActivateToursController::class)->group(function () {
    Route::post('/tours/activate', 'activateTours');
});
Route::name('warehouses.reschedule')->post('/warehouses/reschedule', \App\Http\Controllers\RescheduleWarehousesController::class);
Route::name('reviews.assign')->post('/reviews/assign', \App\Http\Controllers\AssignReviewsController::class);
Route::name('budgets.price')->post('/budgets/price', \App\Http\Controllers\PriceBudgetsController::class);
Route::prefix('rewards')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferRewardsController::class);
});
Route::controller(\App\Http\Controllers\LockDriversController::class)->group(function () {
    Route::post('/drivers/lock', 'lockDrivers');
});
Route::controller(\App\Http\Controllers\UnlockTeamsController::class)->group(function () {
    Route::post('/teams/unlock/{id}', 'unlockTeams')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\PrioritizeStoresController::class)->group(function () {
    Route::post('/stores/prioritize', 'prioritizeStores');
});
Route::controller(\App\Http\Controllers\PlanSegmentsController::class)->group(function () {
    Route::post('/segments/plan', 'planSegments');
});
Route::controller(\App\Http\Controllers\ApproveLocationsController::class)->group(function () {
    Route::post('/locations/approve', 'approveLocations');
});
Route::name('discounts.settle')->post('/discounts/settle', \App\Http\Controllers\SettleDiscountsController::class);
Route::name('rentals.price')->post('/rentals/price', \App\Http\Controllers\PriceRentalsController::class);
Route::prefix('promotions')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanPromotionsController::class);
});
Route::match(['post'], '/subscriptions/prioritize', [\App\Http\Controllers\PrioritizeSubscriptionsController::class, 'prioritizeSubscriptions']);
Route::match(['post'], '/programs/approve', [\App\Http\Controllers\ApproveProgramsController::class, 'approvePrograms']);
Route::match(['post'], '/addresses/review', [\App\Http\Controllers\ReviewAddressesController::class, 'reviewAddresses']);
Route::match(['post'], '/memberships/pin', [\App\Http\Controllers\PinMembershipsController::class, 'pinMemberships']);
Route::match(['post'], '/promotions/prioritize', [\App\Http\Controllers\PrioritizePromotionsController::class, 'prioritizePromotions']);
Route::name('departments.lock')->post('/departments/lock', \App\Http\Controllers\LockDepartmentsController::class);
Route::controller(\App\Http\Controllers\ReserveFacilitiesController::class)->group(function () {
    Route::post('/facilities/reserve', 'reserveFacilities');
});
Route::controller(\App\Http\Controllers\UpdateEstimatesController::class)->group(function () {
    Route::post('/estimates/update', 'updateEstimates');
});
Route::controller(\App\Http\Controllers\MergeSuppliersController::class)->group(function () {
    Route::post('/suppliers/merge', 'mergeSuppliers');
});
Route::controller(\App\Http\Controllers\MergeVouchersController::class)->group(function () {
    Route::post('/vouchers/merge', 'mergeVouchers');
});
Route::controller(\App\Http\Controllers\ReconcileRostersController::class)->group(function () {
    Route::post('/rosters/reconcile', 'reconcileRosters');
});
Route::prefix('reservations')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailReservationsController::class);
});
Route::prefix('customers')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCustomersController::class);
});
Route::name('facilities.close')->post('/facilities/close', \App\Http\Controllers\CloseFacilitiesController::class);
Route::name('grants.publish')->post('/grants/publish/{id}', \App\Http\Controllers\PublishGrantsController::class)->where('id', '.*');
Route::prefix('parcels')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitParcelsController::class);
});
Route::prefix('workorders')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveWorkordersController::class);
});
Route::name('donations.tally')->post('/donations/tally', \App\Http\Controllers\TallyDonationsController::class);
Route::controller(\App\Http\Controllers\PauseWishlistsController::class)->group(function () {
    Route::post('/wishlists/pause/{id}', 'pauseWishlists')->where('id', '.*');
});
Route::match(['post'], '/batches/pin', [\App\Http\Controllers\PinBatchesController::class, 'pinBatches']);
Route::prefix('orders')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateOrdersController::class);
});
Route::name('venues.summarize')->post('/venues/summarize', \App\Http\Controllers\SummarizeVenuesController::class);
Route::controller(\App\Http\Controllers\ReopenLeadsController::class)->group(function () {
    Route::post('/leads/reopen', 'reopenLeads');
});
Route::prefix('events')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailEventsController::class);
});
Route::name('bookings.pause')->post('/bookings/pause', \App\Http\Controllers\PauseBookingsController::class);
Route::match(['post'], '/accounts/list', [\App\Http\Controllers\ListAccountsController::class, 'listAccounts']);
Route::match(['post'], '/quotes/create', [\App\Http\Controllers\CreateQuotesController::class, 'createQuotes']);
Route::controller(\App\Http\Controllers\ResumeDepositsController::class)->group(function () {
    Route::post('/deposits/resume', 'resumeDeposits');
});
Route::controller(\App\Http\Controllers\ApproveDepartmentsController::class)->group(function () {
    Route::post('/departments/approve', 'approveDepartments');
});
Route::controller(\App\Http\Controllers\CancelCouponsController::class)->group(function () {
    Route::post('/coupons/cancel', 'cancelCoupons');
});
Route::name('dispatches.rate')->post('/dispatches/rate/{id}', \App\Http\Controllers\RateDispatchesController::class)->where('id', '.*');
Route::match(['post'], '/appointments/reopen/{id}', [\App\Http\Controllers\ReopenAppointmentsController::class, 'reopenAppointments'])->where('id', '.*');
Route::match(['post'], '/branches/extend', [\App\Http\Controllers\ExtendBranchesController::class, 'extendBranches']);
Route::match(['post'], '/campaigns/pause', [\App\Http\Controllers\PauseCampaignsController::class, 'pauseCampaigns']);
Route::prefix('milestones')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateMilestonesController::class);
});
Route::match(['post'], '/promotions/price', [\App\Http\Controllers\PricePromotionsController::class, 'pricePromotions']);
Route::match(['post'], '/trainings/batch', [\App\Http\Controllers\BatchTrainingsController::class, 'batchTrainings']);
Route::name('patients.submit')->post('/patients/submit/{id}', \App\Http\Controllers\SubmitPatientsController::class)->where('id', '.*');
Route::prefix('plans')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinPlansController::class);
});
Route::prefix('facilities')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailFacilitiesController::class);
});
Route::match(['post'], '/campaigns/batch', [\App\Http\Controllers\BatchCampaignsController::class, 'batchCampaigns']);
Route::name('reservations.rate')->post('/reservations/rate', \App\Http\Controllers\RateReservationsController::class);
Route::match(['post'], '/balances/merge', [\App\Http\Controllers\MergeBalancesController::class, 'mergeBalances']);
Route::match(['post'], '/vehicles/update', [\App\Http\Controllers\UpdateVehiclesController::class, 'updateVehicles']);
Route::match(['post'], '/warranties/reassign', [\App\Http\Controllers\ReassignWarrantiesController::class, 'reassignWarranties']);
Route::match(['post'], '/ratings/rate', [\App\Http\Controllers\RateRatingsController::class, 'rateRatings']);
Route::name('memberships.resume')->post('/memberships/resume', \App\Http\Controllers\ResumeMembershipsController::class);
Route::name('itineraries.cancel')->post('/itineraries/cancel', \App\Http\Controllers\CancelItinerariesController::class);
Route::name('payments.duplicate')->post('/payments/duplicate', \App\Http\Controllers\DuplicatePaymentsController::class);
Route::match(['post'], '/venues/cancel', [\App\Http\Controllers\CancelVenuesController::class, 'cancelVenues']);
Route::prefix('portfolios')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignPortfoliosController::class);
});
Route::name('milestones.resume')->post('/milestones/resume', \App\Http\Controllers\ResumeMilestonesController::class);
Route::name('parcels.show')->post('/parcels/show', \App\Http\Controllers\ShowParcelsController::class);
Route::controller(\App\Http\Controllers\ListReceiptsController::class)->group(function () {
    Route::post('/receipts/list', 'listReceipts');
});
Route::prefix('reservations')->group(function () {
    Route::post('restore/{id}', \App\Http\Controllers\RestoreReservationsController::class)->where('id', '.*');
});
Route::name('vehicles.split')->post('/vehicles/split', \App\Http\Controllers\SplitVehiclesController::class);
Route::name('plans.reassign')->post('/plans/reassign', \App\Http\Controllers\ReassignPlansController::class);
Route::controller(\App\Http\Controllers\PrioritizeLoansController::class)->group(function () {
    Route::post('/loans/prioritize', 'prioritizeLoans');
});
Route::name('partners.pin')->post('/partners/pin', \App\Http\Controllers\PinPartnersController::class);
Route::controller(\App\Http\Controllers\ListJobsController::class)->group(function () {
    Route::post('/jobs/list', 'listJobs');
});
Route::prefix('inspections')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeInspectionsController::class);
});
Route::prefix('budgets')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailBudgetsController::class);
});
Route::prefix('addresses')->group(function () {
    Route::post('reconcile/{id}', \App\Http\Controllers\ReconcileAddressesController::class)->where('id', '.*');
});
Route::name('warranties.reserve')->post('/warranties/reserve', \App\Http\Controllers\ReserveWarrantiesController::class);
Route::prefix('shifts')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveShiftsController::class);
});
Route::match(['post'], '/invoices/approve', [\App\Http\Controllers\ApproveInvoicesController::class, 'approveInvoices']);
Route::match(['post'], '/purchases/close', [\App\Http\Controllers\ClosePurchasesController::class, 'closePurchases']);
Route::controller(\App\Http\Controllers\SplitStoresController::class)->group(function () {
    Route::post('/stores/split', 'splitStores');
});
Route::controller(\App\Http\Controllers\SubmitQuotesController::class)->group(function () {
    Route::post('/quotes/submit', 'submitQuotes');
});
Route::controller(\App\Http\Controllers\EstimateEstimatesController::class)->group(function () {
    Route::post('/estimates/estimate', 'estimateEstimates');
});
Route::match(['post'], '/warranties/submit', [\App\Http\Controllers\SubmitWarrantiesController::class, 'submitWarranties']);
Route::name('courses.rank')->post('/courses/rank', \App\Http\Controllers\RankCoursesController::class);
Route::controller(\App\Http\Controllers\MergeStoresController::class)->group(function () {
    Route::post('/stores/merge', 'mergeStores');
});
Route::prefix('addresses')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockAddressesController::class);
});
Route::controller(\App\Http\Controllers\PublishReturnsController::class)->group(function () {
    Route::post('/returns/publish', 'publishReturns');
});
Route::controller(\App\Http\Controllers\FinalizeListingsController::class)->group(function () {
    Route::post('/listings/finalize', 'finalizeListings');
});
Route::match(['post'], '/shipments/merge', [\App\Http\Controllers\MergeShipmentsController::class, 'mergeShipments']);
Route::match(['post'], '/prices/estimate', [\App\Http\Controllers\EstimatePricesController::class, 'estimatePrices']);
Route::prefix('prescriptions')->group(function () {
    Route::post('list', \App\Http\Controllers\ListPrescriptionsController::class);
});
Route::match(['post'], '/courses/summarize', [\App\Http\Controllers\SummarizeCoursesController::class, 'summarizeCourses']);
Route::prefix('programs')->group(function () {
    Route::post('track/{id}', \App\Http\Controllers\TrackProgramsController::class)->where('id', '.*');
});
Route::match(['post'], '/installments/confirm', [\App\Http\Controllers\ConfirmInstallmentsController::class, 'confirmInstallments']);
Route::match(['post'], '/lots/archive', [\App\Http\Controllers\ArchiveLotsController::class, 'archiveLots']);
Route::name('ratings.rank')->post('/ratings/rank', \App\Http\Controllers\RankRatingsController::class);
Route::match(['post'], '/estimates/cancel', [\App\Http\Controllers\CancelEstimatesController::class, 'cancelEstimates']);
Route::controller(\App\Http\Controllers\SummarizeAllocationsController::class)->group(function () {
    Route::post('/allocations/summarize', 'summarizeAllocations');
});
Route::name('plans.confirm')->post('/plans/confirm', \App\Http\Controllers\ConfirmPlansController::class);
Route::name('patients.merge')->post('/patients/merge', \App\Http\Controllers\MergePatientsController::class);
Route::prefix('guests')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveGuestsController::class);
});
Route::name('prices.batch')->post('/prices/batch', \App\Http\Controllers\BatchPricesController::class);
Route::prefix('surveys')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseSurveysController::class);
});
Route::controller(\App\Http\Controllers\HoldRefundsController::class)->group(function () {
    Route::post('/refunds/hold', 'holdRefunds');
});
Route::name('shipments.extend')->post('/shipments/extend', \App\Http\Controllers\ExtendShipmentsController::class);
Route::match(['post'], '/rentals/assign', [\App\Http\Controllers\AssignRentalsController::class, 'assignRentals']);
Route::controller(\App\Http\Controllers\LockEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/lock', 'lockEnrollments');
});
Route::name('warehouses.notify')->post('/warehouses/notify', \App\Http\Controllers\NotifyWarehousesController::class);
Route::name('estimates.list')->post('/estimates/list', \App\Http\Controllers\ListEstimatesController::class);
Route::controller(\App\Http\Controllers\SplitMembershipsController::class)->group(function () {
    Route::post('/memberships/split', 'splitMemberships');
});
Route::controller(\App\Http\Controllers\BatchStoresController::class)->group(function () {
    Route::post('/stores/batch', 'batchStores');
});
Route::prefix('claims')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveClaimsController::class);
});
Route::controller(\App\Http\Controllers\PrioritizeLotsController::class)->group(function () {
    Route::post('/lots/prioritize', 'prioritizeLots');
});
Route::prefix('guests')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseGuestsController::class);
});
Route::name('packages.reassign')->post('/packages/reassign', \App\Http\Controllers\ReassignPackagesController::class);
Route::name('seasons.transfer')->post('/seasons/transfer/{id}', \App\Http\Controllers\TransferSeasonsController::class)->where('id', '.*');
Route::prefix('stores')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeStoresController::class);
});
Route::controller(\App\Http\Controllers\ReconcilePortfoliosController::class)->group(function () {
    Route::post('/portfolios/reconcile', 'reconcilePortfolios');
});
Route::match(['post'], '/orders/summarize', [\App\Http\Controllers\SummarizeOrdersController::class, 'summarizeOrders']);
Route::prefix('timesheets')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignTimesheetsController::class);
});
Route::prefix('trips')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankTripsController::class);
});
Route::name('budgets.list')->post('/budgets/list', \App\Http\Controllers\ListBudgetsController::class);
Route::prefix('orders')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleOrdersController::class);
});
Route::match(['post'], '/stores/cancel', [\App\Http\Controllers\CancelStoresController::class, 'cancelStores']);
Route::controller(\App\Http\Controllers\RestoreJobsController::class)->group(function () {
    Route::post('/jobs/restore', 'restoreJobs');
});
Route::match(['post'], '/refunds/notify', [\App\Http\Controllers\NotifyRefundsController::class, 'notifyRefunds']);
Route::name('receipts.confirm')->post('/receipts/confirm', \App\Http\Controllers\ConfirmReceiptsController::class);
Route::controller(\App\Http\Controllers\ReassignPeriodsController::class)->group(function () {
    Route::post('/periods/reassign', 'reassignPeriods');
});
Route::controller(\App\Http\Controllers\ShowRewardsController::class)->group(function () {
    Route::post('/rewards/show', 'showRewards');
});
Route::prefix('trips')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewTripsController::class);
});
Route::name('branches.merge')->post('/branches/merge', \App\Http\Controllers\MergeBranchesController::class);
Route::name('assets.estimate')->post('/assets/estimate', \App\Http\Controllers\EstimateAssetsController::class);
Route::name('lessons.detail')->post('/lessons/detail', \App\Http\Controllers\DetailLessonsController::class);
Route::match(['post'], '/reservations/show', [\App\Http\Controllers\ShowReservationsController::class, 'showReservations']);
Route::name('guests.pin')->post('/guests/pin', \App\Http\Controllers\PinGuestsController::class);
Route::name('claims.restore')->post('/claims/restore', \App\Http\Controllers\RestoreClaimsController::class);
Route::name('locations.archive')->post('/locations/archive', \App\Http\Controllers\ArchiveLocationsController::class);
Route::prefix('credits')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeCreditsController::class);
});
Route::match(['post'], '/accounts/detail', [\App\Http\Controllers\DetailAccountsController::class, 'detailAccounts']);
Route::controller(\App\Http\Controllers\ReschedulePatientsController::class)->group(function () {
    Route::post('/patients/reschedule', 'reschedulePatients');
});
Route::prefix('periods')->group(function () {
    Route::post('rate', \App\Http\Controllers\RatePeriodsController::class);
});
Route::prefix('jobs')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseJobsController::class);
});
Route::prefix('enrollments')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveEnrollmentsController::class);
});
Route::controller(\App\Http\Controllers\ScheduleBidsController::class)->group(function () {
    Route::post('/bids/schedule', 'scheduleBids');
});
Route::match(['post'], '/claims/schedule', [\App\Http\Controllers\ScheduleClaimsController::class, 'scheduleClaims']);
Route::name('reservations.prioritize')->post('/reservations/prioritize', \App\Http\Controllers\PrioritizeReservationsController::class);
Route::controller(\App\Http\Controllers\UnlockCategoriesController::class)->group(function () {
    Route::post('/categories/unlock', 'unlockCategories');
});
Route::controller(\App\Http\Controllers\PinVenuesController::class)->group(function () {
    Route::post('/venues/pin', 'pinVenues');
});
Route::name('badges.show')->post('/badges/show', \App\Http\Controllers\ShowBadgesController::class);
Route::name('transfers.tally')->post('/transfers/tally', \App\Http\Controllers\TallyTransfersController::class);
Route::prefix('deliveries')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferDeliveriesController::class);
});
Route::match(['post'], '/menus/rate', [\App\Http\Controllers\RateMenusController::class, 'rateMenus']);
Route::name('shifts.notify')->post('/shifts/notify', \App\Http\Controllers\NotifyShiftsController::class);
Route::match(['post'], '/portfolios/restore', [\App\Http\Controllers\RestorePortfoliosController::class, 'restorePortfolios']);
Route::prefix('partners')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenPartnersController::class);
});
Route::controller(\App\Http\Controllers\PublishListingsController::class)->group(function () {
    Route::post('/listings/publish/{id}', 'publishListings')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\MergeTasksController::class)->group(function () {
    Route::post('/tasks/merge', 'mergeTasks');
});
Route::match(['post'], '/fleets/plan', [\App\Http\Controllers\PlanFleetsController::class, 'planFleets']);
Route::prefix('forecasts')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateForecastsController::class);
});
Route::name('seasons.rate')->post('/seasons/rate', \App\Http\Controllers\RateSeasonsController::class);
Route::name('carriers.activate')->post('/carriers/activate', \App\Http\Controllers\ActivateCarriersController::class);
Route::controller(\App\Http\Controllers\ExtendShiftsController::class)->group(function () {
    Route::post('/shifts/extend', 'extendShifts');
});
Route::name('units.archive')->post('/units/archive', \App\Http\Controllers\ArchiveUnitsController::class);
Route::prefix('carts')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseCartsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleTripsController::class)->group(function () {
    Route::post('/trips/reschedule', 'rescheduleTrips');
});
Route::prefix('warehouses')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeWarehousesController::class);
});
Route::prefix('orders')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignOrdersController::class);
});
Route::prefix('events')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockEventsController::class);
});
Route::controller(\App\Http\Controllers\RestoreContractsController::class)->group(function () {
    Route::post('/contracts/restore', 'restoreContracts');
});
Route::controller(\App\Http\Controllers\SplitReviewsController::class)->group(function () {
    Route::post('/reviews/split', 'splitReviews');
});
Route::controller(\App\Http\Controllers\DuplicateTenantsController::class)->group(function () {
    Route::post('/tenants/duplicate', 'duplicateTenants');
});
Route::controller(\App\Http\Controllers\ReassignRatingsController::class)->group(function () {
    Route::post('/ratings/reassign', 'reassignRatings');
});
Route::name('ratings.hold')->post('/ratings/hold', \App\Http\Controllers\HoldRatingsController::class);
Route::prefix('estimates')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateEstimatesController::class);
});
Route::name('contracts.schedule')->post('/contracts/schedule/{id}', \App\Http\Controllers\ScheduleContractsController::class)->where('id', '.*');
Route::match(['post'], '/promotions/submit', [\App\Http\Controllers\SubmitPromotionsController::class, 'submitPromotions']);
Route::match(['post'], '/expenses/archive', [\App\Http\Controllers\ArchiveExpensesController::class, 'archiveExpenses']);
Route::controller(\App\Http\Controllers\BatchVehiclesController::class)->group(function () {
    Route::post('/vehicles/batch', 'batchVehicles');
});
Route::name('tours.assign')->post('/tours/assign', \App\Http\Controllers\AssignToursController::class);
Route::name('rewards.archive')->post('/rewards/archive', \App\Http\Controllers\ArchiveRewardsController::class);
Route::controller(\App\Http\Controllers\NotifySuppliersController::class)->group(function () {
    Route::post('/suppliers/notify', 'notifySuppliers');
});
Route::name('lessons.merge')->post('/lessons/merge', \App\Http\Controllers\MergeLessonsController::class);
Route::controller(\App\Http\Controllers\ReviewReviewsController::class)->group(function () {
    Route::post('/reviews/review', 'reviewReviews');
});
Route::controller(\App\Http\Controllers\PlanPortfoliosController::class)->group(function () {
    Route::post('/portfolios/plan', 'planPortfolios');
});
Route::controller(\App\Http\Controllers\UpdateTeamsController::class)->group(function () {
    Route::post('/teams/update', 'updateTeams');
});
Route::controller(\App\Http\Controllers\PrioritizeCategoriesController::class)->group(function () {
    Route::post('/categories/prioritize', 'prioritizeCategories');
});
Route::match(['post'], '/channels/approve', [\App\Http\Controllers\ApproveChannelsController::class, 'approveChannels']);
Route::match(['post'], '/expenses/extend', [\App\Http\Controllers\ExtendExpensesController::class, 'extendExpenses']);
Route::name('loans.show')->post('/loans/show', \App\Http\Controllers\ShowLoansController::class);
Route::name('contracts.reschedule')->post('/contracts/reschedule', \App\Http\Controllers\RescheduleContractsController::class);
Route::name('guests.duplicate')->post('/guests/duplicate', \App\Http\Controllers\DuplicateGuestsController::class);
Route::prefix('leases')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferLeasesController::class);
});
Route::controller(\App\Http\Controllers\ReviewVenuesController::class)->group(function () {
    Route::post('/venues/review', 'reviewVenues');
});
Route::controller(\App\Http\Controllers\PinLeadsController::class)->group(function () {
    Route::post('/leads/pin', 'pinLeads');
});
Route::match(['post'], '/bids/finalize', [\App\Http\Controllers\FinalizeBidsController::class, 'finalizeBids']);
Route::controller(\App\Http\Controllers\ReconcileCouponsController::class)->group(function () {
    Route::post('/coupons/reconcile/{id}', 'reconcileCoupons')->where('id', '.*');
});
Route::name('fulfillments.rank')->post('/fulfillments/rank', \App\Http\Controllers\RankFulfillmentsController::class);
Route::name('packages.reschedule')->post('/packages/reschedule', \App\Http\Controllers\ReschedulePackagesController::class);
Route::prefix('pledges')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivatePledgesController::class);
});
Route::match(['post'], '/installments/publish', [\App\Http\Controllers\PublishInstallmentsController::class, 'publishInstallments']);
Route::prefix('facilities')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeFacilitiesController::class);
});
Route::name('clinics.rank')->post('/clinics/rank', \App\Http\Controllers\RankClinicsController::class);
Route::name('leases.prioritize')->post('/leases/prioritize', \App\Http\Controllers\PrioritizeLeasesController::class);
Route::name('contacts.schedule')->post('/contacts/schedule', \App\Http\Controllers\ScheduleContactsController::class);
Route::controller(\App\Http\Controllers\DuplicateSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/duplicate/{id}', 'duplicateSubscriptions')->where('id', '.*');
});
Route::match(['post'], '/kits/reopen', [\App\Http\Controllers\ReopenKitsController::class, 'reopenKits']);
Route::name('payouts.transfer')->post('/payouts/transfer', \App\Http\Controllers\TransferPayoutsController::class);
Route::prefix('patients')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdatePatientsController::class);
});
Route::match(['post'], '/transfers/unlock', [\App\Http\Controllers\UnlockTransfersController::class, 'unlockTransfers']);
Route::prefix('rosters')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailRostersController::class);
});
Route::match(['post'], '/surveys/prioritize', [\App\Http\Controllers\PrioritizeSurveysController::class, 'prioritizeSurveys']);
Route::name('badges.reserve')->post('/badges/reserve', \App\Http\Controllers\ReserveBadgesController::class);
Route::controller(\App\Http\Controllers\ConfirmProgramsController::class)->group(function () {
    Route::post('/programs/confirm', 'confirmPrograms');
});
Route::prefix('positions')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdatePositionsController::class);
});
Route::match(['post'], '/segments/assign', [\App\Http\Controllers\AssignSegmentsController::class, 'assignSegments']);
Route::name('jobs.create')->post('/jobs/create', \App\Http\Controllers\CreateJobsController::class);
Route::match(['post'], '/positions/split', [\App\Http\Controllers\SplitPositionsController::class, 'splitPositions']);
Route::controller(\App\Http\Controllers\FinalizeChannelsController::class)->group(function () {
    Route::post('/channels/finalize', 'finalizeChannels');
});
Route::controller(\App\Http\Controllers\RankEventsController::class)->group(function () {
    Route::post('/events/rank', 'rankEvents');
});
Route::prefix('courses')->group(function () {
    Route::post('settle/{id}', \App\Http\Controllers\SettleCoursesController::class)->where('id', '.*');
});
Route::name('lessons.reconcile')->post('/lessons/reconcile', \App\Http\Controllers\ReconcileLessonsController::class);
Route::match(['post'], '/locations/assign', [\App\Http\Controllers\AssignLocationsController::class, 'assignLocations']);
Route::prefix('drivers')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileDriversController::class);
});
Route::controller(\App\Http\Controllers\ShowBookingsController::class)->group(function () {
    Route::post('/bookings/show', 'showBookings');
});
Route::match(['post'], '/receipts/assign', [\App\Http\Controllers\AssignReceiptsController::class, 'assignReceipts']);
Route::prefix('customers')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateCustomersController::class);
});
Route::controller(\App\Http\Controllers\RestoreReturnsController::class)->group(function () {
    Route::post('/returns/restore', 'restoreReturns');
});
Route::match(['post'], '/balances/batch', [\App\Http\Controllers\BatchBalancesController::class, 'batchBalances']);
Route::match(['post'], '/workorders/merge', [\App\Http\Controllers\MergeWorkordersController::class, 'mergeWorkorders']);
Route::controller(\App\Http\Controllers\SplitBadgesController::class)->group(function () {
    Route::post('/badges/split', 'splitBadges');
});
Route::name('trainings.pause')->post('/trainings/pause', \App\Http\Controllers\PauseTrainingsController::class);
Route::name('bids.transfer')->post('/bids/transfer', \App\Http\Controllers\TransferBidsController::class);
Route::match(['post'], '/inspections/detail', [\App\Http\Controllers\DetailInspectionsController::class, 'detailInspections']);
Route::controller(\App\Http\Controllers\CreateTeamsController::class)->group(function () {
    Route::post('/teams/create', 'createTeams');
});
Route::controller(\App\Http\Controllers\ReviewTransfersController::class)->group(function () {
    Route::post('/transfers/review', 'reviewTransfers');
});
Route::name('carts.restore')->post('/carts/restore', \App\Http\Controllers\RestoreCartsController::class);
Route::match(['post'], '/contracts/reserve', [\App\Http\Controllers\ReserveContractsController::class, 'reserveContracts']);
Route::match(['post'], '/subscriptions/transfer', [\App\Http\Controllers\TransferSubscriptionsController::class, 'transferSubscriptions']);
Route::name('payments.settle')->post('/payments/settle', \App\Http\Controllers\SettlePaymentsController::class);
Route::name('pledges.pause')->post('/pledges/pause', \App\Http\Controllers\PausePledgesController::class);
Route::match(['post'], '/benefits/restore', [\App\Http\Controllers\RestoreBenefitsController::class, 'restoreBenefits']);
Route::controller(\App\Http\Controllers\SummarizePaymentsController::class)->group(function () {
    Route::post('/payments/summarize', 'summarizePayments');
});
Route::name('balances.activate')->post('/balances/activate', \App\Http\Controllers\ActivateBalancesController::class);
Route::prefix('itineraries')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchItinerariesController::class);
});
Route::name('reviews.submit')->post('/reviews/submit', \App\Http\Controllers\SubmitReviewsController::class);
Route::prefix('segments')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleSegmentsController::class);
});
Route::controller(\App\Http\Controllers\CancelAgreementsController::class)->group(function () {
    Route::post('/agreements/cancel', 'cancelAgreements');
});
Route::match(['post'], '/deliveries/reschedule', [\App\Http\Controllers\RescheduleDeliveriesController::class, 'rescheduleDeliveries']);
Route::controller(\App\Http\Controllers\UnlockWarehousesController::class)->group(function () {
    Route::post('/warehouses/unlock', 'unlockWarehouses');
});
Route::name('tenants.extend')->post('/tenants/extend', \App\Http\Controllers\ExtendTenantsController::class);
Route::match(['post'], '/projects/price/{id}', [\App\Http\Controllers\PriceProjectsController::class, 'priceProjects'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ReassignDispatchesController::class)->group(function () {
    Route::post('/dispatches/reassign', 'reassignDispatches');
});
Route::match(['post'], '/timesheets/summarize', [\App\Http\Controllers\SummarizeTimesheetsController::class, 'summarizeTimesheets']);
Route::prefix('proposals')->group(function () {
    Route::post('schedule/{id}', \App\Http\Controllers\ScheduleProposalsController::class)->where('id', '.*');
});
Route::prefix('reservations')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmReservationsController::class);
});
Route::name('stores.extend')->post('/stores/extend', \App\Http\Controllers\ExtendStoresController::class);
Route::match(['post'], '/terms/reschedule', [\App\Http\Controllers\RescheduleTermsController::class, 'rescheduleTerms']);
Route::controller(\App\Http\Controllers\PriceParcelsController::class)->group(function () {
    Route::post('/parcels/price', 'priceParcels');
});
Route::match(['post'], '/parcels/reconcile', [\App\Http\Controllers\ReconcileParcelsController::class, 'reconcileParcels']);
Route::controller(\App\Http\Controllers\UpdateDepositsController::class)->group(function () {
    Route::post('/deposits/update', 'updateDeposits');
});
Route::prefix('customers')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeCustomersController::class);
});
Route::name('accounts.batch')->post('/accounts/batch', \App\Http\Controllers\BatchAccountsController::class);
Route::controller(\App\Http\Controllers\DuplicatePartnersController::class)->group(function () {
    Route::post('/partners/duplicate', 'duplicatePartners');
});
Route::controller(\App\Http\Controllers\ArchiveReviewsController::class)->group(function () {
    Route::post('/reviews/archive', 'archiveReviews');
});
Route::name('vendors.rank')->post('/vendors/rank', \App\Http\Controllers\RankVendorsController::class);
Route::prefix('leads')->group(function () {
    Route::post('pause/{id}', \App\Http\Controllers\PauseLeadsController::class)->where('id', '.*');
});
Route::name('segments.submit')->post('/segments/submit', \App\Http\Controllers\SubmitSegmentsController::class);
Route::name('invoices.rate')->post('/invoices/rate', \App\Http\Controllers\RateInvoicesController::class);
Route::name('quotes.show')->post('/quotes/show', \App\Http\Controllers\ShowQuotesController::class);
Route::name('partners.list')->post('/partners/list', \App\Http\Controllers\ListPartnersController::class);
Route::prefix('shipments')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateShipmentsController::class);
});
Route::match(['post'], '/pledges/extend', [\App\Http\Controllers\ExtendPledgesController::class, 'extendPledges']);
Route::name('courses.submit')->post('/courses/submit', \App\Http\Controllers\SubmitCoursesController::class);
Route::prefix('proposals')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankProposalsController::class);
});
Route::controller(\App\Http\Controllers\TransferReviewsController::class)->group(function () {
    Route::post('/reviews/transfer', 'transferReviews');
});
Route::prefix('milestones')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateMilestonesController::class);
});
Route::name('lots.plan')->post('/lots/plan', \App\Http\Controllers\PlanLotsController::class);
Route::prefix('branches')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateBranchesController::class);
});
Route::name('coupons.prioritize')->post('/coupons/prioritize', \App\Http\Controllers\PrioritizeCouponsController::class);
Route::match(['post'], '/inspections/suspend', [\App\Http\Controllers\SuspendInspectionsController::class, 'suspendInspections']);
Route::match(['post'], '/drivers/extend', [\App\Http\Controllers\ExtendDriversController::class, 'extendDrivers']);
Route::name('drivers.notify')->post('/drivers/notify', \App\Http\Controllers\NotifyDriversController::class);
Route::match(['post'], '/rewards/extend', [\App\Http\Controllers\ExtendRewardsController::class, 'extendRewards']);
Route::controller(\App\Http\Controllers\ReserveSeasonsController::class)->group(function () {
    Route::post('/seasons/reserve', 'reserveSeasons');
});
Route::prefix('discounts')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleDiscountsController::class);
});
Route::name('badges.duplicate')->post('/badges/duplicate', \App\Http\Controllers\DuplicateBadgesController::class);
Route::name('payouts.create')->post('/payouts/create/{id}', \App\Http\Controllers\CreatePayoutsController::class)->where('id', '.*');
Route::name('seasons.archive')->post('/seasons/archive', \App\Http\Controllers\ArchiveSeasonsController::class);
Route::prefix('milestones')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveMilestonesController::class);
});
Route::prefix('addresses')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferAddressesController::class);
});
Route::name('customers.prioritize')->post('/customers/prioritize', \App\Http\Controllers\PrioritizeCustomersController::class);
Route::prefix('jobs')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateJobsController::class);
});
Route::controller(\App\Http\Controllers\TallyPortfoliosController::class)->group(function () {
    Route::post('/portfolios/tally', 'tallyPortfolios');
});
Route::prefix('tasks')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceTasksController::class);
});
Route::name('quotes.assign')->post('/quotes/assign', \App\Http\Controllers\AssignQuotesController::class);
Route::name('projects.schedule')->post('/projects/schedule', \App\Http\Controllers\ScheduleProjectsController::class);
Route::name('claims.rank')->post('/claims/rank', \App\Http\Controllers\RankClaimsController::class);
Route::name('payments.list')->post('/payments/list', \App\Http\Controllers\ListPaymentsController::class);
Route::prefix('projects')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankProjectsController::class);
});
Route::match(['post'], '/wishlists/detail', [\App\Http\Controllers\DetailWishlistsController::class, 'detailWishlists']);
Route::name('proposals.reassign')->post('/proposals/reassign', \App\Http\Controllers\ReassignProposalsController::class);
Route::controller(\App\Http\Controllers\PriceEventsController::class)->group(function () {
    Route::post('/events/price', 'priceEvents');
});
Route::name('tasks.split')->post('/tasks/split/{id}', \App\Http\Controllers\SplitTasksController::class)->where('id', '.*');
Route::match(['post'], '/discounts/rate/{id}', [\App\Http\Controllers\RateDiscountsController::class, 'rateDiscounts'])->where('id', '.*');
Route::controller(\App\Http\Controllers\SettleRatingsController::class)->group(function () {
    Route::post('/ratings/settle', 'settleRatings');
});
Route::prefix('ratings')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleRatingsController::class);
});
Route::controller(\App\Http\Controllers\TallyJobsController::class)->group(function () {
    Route::post('/jobs/tally', 'tallyJobs');
});
Route::name('devices.update')->post('/devices/update', \App\Http\Controllers\UpdateDevicesController::class);
Route::match(['post'], '/loans/reschedule', [\App\Http\Controllers\RescheduleLoansController::class, 'rescheduleLoans']);
Route::name('terms.plan')->post('/terms/plan', \App\Http\Controllers\PlanTermsController::class);
Route::controller(\App\Http\Controllers\MergeQuotesController::class)->group(function () {
    Route::post('/quotes/merge', 'mergeQuotes');
});
Route::name('trips.restore')->post('/trips/restore/{id}', \App\Http\Controllers\RestoreTripsController::class)->where('id', '.*');
Route::name('subscriptions.detail')->post('/subscriptions/detail', \App\Http\Controllers\DetailSubscriptionsController::class);
Route::controller(\App\Http\Controllers\CreatePositionsController::class)->group(function () {
    Route::post('/positions/create', 'createPositions');
});
Route::match(['post'], '/seasons/settle', [\App\Http\Controllers\SettleSeasonsController::class, 'settleSeasons']);
Route::name('addresses.price')->post('/addresses/price', \App\Http\Controllers\PriceAddressesController::class);
Route::match(['post'], '/accounts/split', [\App\Http\Controllers\SplitAccountsController::class, 'splitAccounts']);
Route::controller(\App\Http\Controllers\ReviewAccountsController::class)->group(function () {
    Route::post('/accounts/review', 'reviewAccounts');
});
Route::controller(\App\Http\Controllers\ReviewPickupsController::class)->group(function () {
    Route::post('/pickups/review', 'reviewPickups');
});
Route::match(['post'], '/rosters/prioritize', [\App\Http\Controllers\PrioritizeRostersController::class, 'prioritizeRosters']);
Route::name('tickets.estimate')->post('/tickets/estimate', \App\Http\Controllers\EstimateTicketsController::class);
Route::prefix('visits')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeVisitsController::class);
});
Route::controller(\App\Http\Controllers\RateVendorsController::class)->group(function () {
    Route::post('/vendors/rate/{id}', 'rateVendors')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ListBadgesController::class)->group(function () {
    Route::post('/badges/list', 'listBadges');
});
Route::name('carts.track')->post('/carts/track', \App\Http\Controllers\TrackCartsController::class);
Route::prefix('quotes')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeQuotesController::class);
});
Route::match(['post'], '/rosters/notify', [\App\Http\Controllers\NotifyRostersController::class, 'notifyRosters']);
Route::name('suppliers.split')->post('/suppliers/split', \App\Http\Controllers\SplitSuppliersController::class);
Route::match(['post'], '/expenses/split', [\App\Http\Controllers\SplitExpensesController::class, 'splitExpenses']);
Route::name('wishlists.reconcile')->post('/wishlists/reconcile', \App\Http\Controllers\ReconcileWishlistsController::class);
Route::controller(\App\Http\Controllers\ShowForecastsController::class)->group(function () {
    Route::post('/forecasts/show', 'showForecasts');
});
Route::controller(\App\Http\Controllers\ReconcileAllocationsController::class)->group(function () {
    Route::post('/allocations/reconcile', 'reconcileAllocations');
});
Route::controller(\App\Http\Controllers\LockDonationsController::class)->group(function () {
    Route::post('/donations/lock', 'lockDonations');
});
Route::name('wishlists.reassign')->post('/wishlists/reassign', \App\Http\Controllers\ReassignWishlistsController::class);
Route::match(['post'], '/kits/publish', [\App\Http\Controllers\PublishKitsController::class, 'publishKits']);
Route::prefix('rosters')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreRostersController::class);
});
Route::prefix('prices')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApprovePricesController::class);
});
Route::match(['post'], '/surveys/activate', [\App\Http\Controllers\ActivateSurveysController::class, 'activateSurveys']);
Route::match(['post'], '/vendors/confirm', [\App\Http\Controllers\ConfirmVendorsController::class, 'confirmVendors']);
Route::name('warehouses.reassign')->post('/warehouses/reassign', \App\Http\Controllers\ReassignWarehousesController::class);
Route::match(['post'], '/enrollments/estimate', [\App\Http\Controllers\EstimateEnrollmentsController::class, 'estimateEnrollments']);
Route::prefix('trainings')->group(function () {
    Route::post('reopen/{id}', \App\Http\Controllers\ReopenTrainingsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ListClaimsController::class)->group(function () {
    Route::post('/claims/list', 'listClaims');
});
Route::match(['post'], '/rentals/schedule', [\App\Http\Controllers\ScheduleRentalsController::class, 'scheduleRentals']);
Route::match(['post'], '/menus/notify', [\App\Http\Controllers\NotifyMenusController::class, 'notifyMenus']);
Route::name('prices.publish')->post('/prices/publish', \App\Http\Controllers\PublishPricesController::class);
Route::name('reservations.reassign')->post('/reservations/reassign', \App\Http\Controllers\ReassignReservationsController::class);
Route::name('locations.activate')->post('/locations/activate', \App\Http\Controllers\ActivateLocationsController::class);
Route::name('installments.restore')->post('/installments/restore', \App\Http\Controllers\RestoreInstallmentsController::class);
Route::prefix('enrollments')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailEnrollmentsController::class);
});
Route::prefix('quotes')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferQuotesController::class);
});
Route::controller(\App\Http\Controllers\PinArticlesController::class)->group(function () {
    Route::post('/articles/pin', 'pinArticles');
});
Route::name('discounts.create')->post('/discounts/create', \App\Http\Controllers\CreateDiscountsController::class);
Route::prefix('visits')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveVisitsController::class);
});
Route::match(['post'], '/prescriptions/confirm', [\App\Http\Controllers\ConfirmPrescriptionsController::class, 'confirmPrescriptions']);
Route::match(['post'], '/segments/reassign', [\App\Http\Controllers\ReassignSegmentsController::class, 'reassignSegments']);
Route::controller(\App\Http\Controllers\RankAllocationsController::class)->group(function () {
    Route::post('/allocations/rank/{id}', 'rankAllocations')->where('id', '.*');
});
Route::prefix('fleets')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenFleetsController::class);
});
Route::match(['post'], '/carts/prioritize', [\App\Http\Controllers\PrioritizeCartsController::class, 'prioritizeCarts']);
Route::name('portfolios.detail')->post('/portfolios/detail', \App\Http\Controllers\DetailPortfoliosController::class);
Route::controller(\App\Http\Controllers\FinalizeDeliveriesController::class)->group(function () {
    Route::post('/deliveries/finalize/{id}', 'finalizeDeliveries')->where('id', '.*');
});
Route::match(['post'], '/receipts/merge', [\App\Http\Controllers\MergeReceiptsController::class, 'mergeReceipts']);
Route::controller(\App\Http\Controllers\TransferCategoriesController::class)->group(function () {
    Route::post('/categories/transfer', 'transferCategories');
});
Route::match(['post'], '/coupons/merge', [\App\Http\Controllers\MergeCouponsController::class, 'mergeCoupons']);
Route::controller(\App\Http\Controllers\ReserveClaimsController::class)->group(function () {
    Route::post('/claims/reserve', 'reserveClaims');
});
Route::match(['post'], '/itineraries/submit', [\App\Http\Controllers\SubmitItinerariesController::class, 'submitItineraries']);
Route::controller(\App\Http\Controllers\SplitLeasesController::class)->group(function () {
    Route::post('/leases/split', 'splitLeases');
});
Route::name('warranties.show')->post('/warranties/show', \App\Http\Controllers\ShowWarrantiesController::class);
Route::match(['post'], '/visits/transfer', [\App\Http\Controllers\TransferVisitsController::class, 'transferVisits']);
Route::controller(\App\Http\Controllers\LockGuestsController::class)->group(function () {
    Route::post('/guests/lock', 'lockGuests');
});
Route::name('portfolios.rank')->post('/portfolios/rank', \App\Http\Controllers\RankPortfoliosController::class);
Route::name('itineraries.tally')->post('/itineraries/tally', \App\Http\Controllers\TallyItinerariesController::class);
Route::controller(\App\Http\Controllers\CancelVisitsController::class)->group(function () {
    Route::post('/visits/cancel', 'cancelVisits');
});
Route::controller(\App\Http\Controllers\ActivateSeasonsController::class)->group(function () {
    Route::post('/seasons/activate', 'activateSeasons');
});
Route::match(['post'], '/kits/detail', [\App\Http\Controllers\DetailKitsController::class, 'detailKits']);
Route::match(['post'], '/addresses/hold', [\App\Http\Controllers\HoldAddressesController::class, 'holdAddresses']);
Route::controller(\App\Http\Controllers\SettleReviewsController::class)->group(function () {
    Route::post('/reviews/settle', 'settleReviews');
});
Route::controller(\App\Http\Controllers\ReconcileRefundsController::class)->group(function () {
    Route::post('/refunds/reconcile', 'reconcileRefunds');
});
Route::prefix('discounts')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignDiscountsController::class);
});
Route::controller(\App\Http\Controllers\RateAssetsController::class)->group(function () {
    Route::post('/assets/rate', 'rateAssets');
});
Route::controller(\App\Http\Controllers\ReopenInstallmentsController::class)->group(function () {
    Route::post('/installments/reopen', 'reopenInstallments');
});
Route::name('pledges.detail')->post('/pledges/detail', \App\Http\Controllers\DetailPledgesController::class);
Route::match(['post'], '/badges/create', [\App\Http\Controllers\CreateBadgesController::class, 'createBadges']);
Route::name('partners.reconcile')->post('/partners/reconcile', \App\Http\Controllers\ReconcilePartnersController::class);
Route::controller(\App\Http\Controllers\DetailWorkordersController::class)->group(function () {
    Route::post('/workorders/detail', 'detailWorkorders');
});
Route::name('addresses.extend')->post('/addresses/extend', \App\Http\Controllers\ExtendAddressesController::class);
Route::name('subscriptions.restore')->post('/subscriptions/restore', \App\Http\Controllers\RestoreSubscriptionsController::class);
Route::controller(\App\Http\Controllers\SuspendDeliveriesController::class)->group(function () {
    Route::post('/deliveries/suspend', 'suspendDeliveries');
});
Route::controller(\App\Http\Controllers\ResumeCoursesController::class)->group(function () {
    Route::post('/courses/resume', 'resumeCourses');
});
Route::match(['post'], '/expenses/list', [\App\Http\Controllers\ListExpensesController::class, 'listExpenses']);
Route::name('payouts.unlock')->post('/payouts/unlock/{id}', \App\Http\Controllers\UnlockPayoutsController::class)->where('id', '.*');
Route::prefix('vouchers')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmVouchersController::class);
});
Route::match(['post'], '/shifts/duplicate', [\App\Http\Controllers\DuplicateShiftsController::class, 'duplicateShifts']);
Route::controller(\App\Http\Controllers\SettlePeriodsController::class)->group(function () {
    Route::post('/periods/settle', 'settlePeriods');
});
Route::name('reviews.detail')->post('/reviews/detail', \App\Http\Controllers\DetailReviewsController::class);
Route::controller(\App\Http\Controllers\BatchSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/batch', 'batchSubscriptions');
});
Route::match(['post'], '/timesheets/review', [\App\Http\Controllers\ReviewTimesheetsController::class, 'reviewTimesheets']);
Route::match(['post'], '/campaigns/hold', [\App\Http\Controllers\HoldCampaignsController::class, 'holdCampaigns']);
Route::prefix('tasks')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeTasksController::class);
});
Route::prefix('claims')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseClaimsController::class);
});
Route::name('segments.review')->post('/segments/review', \App\Http\Controllers\ReviewSegmentsController::class);
Route::controller(\App\Http\Controllers\PrioritizeWishlistsController::class)->group(function () {
    Route::post('/wishlists/prioritize', 'prioritizeWishlists');
});
Route::prefix('lots')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceLotsController::class);
});
Route::name('memberships.summarize')->post('/memberships/summarize', \App\Http\Controllers\SummarizeMembershipsController::class);
Route::match(['post'], '/memberships/confirm', [\App\Http\Controllers\ConfirmMembershipsController::class, 'confirmMemberships']);
Route::match(['post'], '/memberships/restore', [\App\Http\Controllers\RestoreMembershipsController::class, 'restoreMemberships']);
Route::name('credits.settle')->post('/credits/settle', \App\Http\Controllers\SettleCreditsController::class);
Route::prefix('contacts')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockContactsController::class);
});
Route::controller(\App\Http\Controllers\PinUnitsController::class)->group(function () {
    Route::post('/units/pin', 'pinUnits');
});
Route::name('prescriptions.reassign')->post('/prescriptions/reassign', \App\Http\Controllers\ReassignPrescriptionsController::class);
Route::controller(\App\Http\Controllers\RankOrdersController::class)->group(function () {
    Route::post('/orders/rank', 'rankOrders');
});
Route::controller(\App\Http\Controllers\ConfirmVehiclesController::class)->group(function () {
    Route::post('/vehicles/confirm', 'confirmVehicles');
});
Route::controller(\App\Http\Controllers\ListTermsController::class)->group(function () {
    Route::post('/terms/list', 'listTerms');
});
Route::prefix('vehicles')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateVehiclesController::class);
});
Route::name('partners.summarize')->post('/partners/summarize', \App\Http\Controllers\SummarizePartnersController::class);
Route::name('enrollments.confirm')->post('/enrollments/confirm', \App\Http\Controllers\ConfirmEnrollmentsController::class);
Route::prefix('suppliers')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeSuppliersController::class);
});
Route::prefix('estimates')->group(function () {
    Route::post('suspend/{id}', \App\Http\Controllers\SuspendEstimatesController::class)->where('id', '.*');
});
Route::name('shipments.tally')->post('/shipments/tally', \App\Http\Controllers\TallyShipmentsController::class);
Route::name('lessons.cancel')->post('/lessons/cancel', \App\Http\Controllers\CancelLessonsController::class);
Route::match(['post'], '/tours/duplicate', [\App\Http\Controllers\DuplicateToursController::class, 'duplicateTours']);
Route::name('allocations.notify')->post('/allocations/notify', \App\Http\Controllers\NotifyAllocationsController::class);
Route::match(['post'], '/vehicles/show', [\App\Http\Controllers\ShowVehiclesController::class, 'showVehicles']);
Route::match(['post'], '/fleets/hold', [\App\Http\Controllers\HoldFleetsController::class, 'holdFleets']);
Route::controller(\App\Http\Controllers\SubmitBookingsController::class)->group(function () {
    Route::post('/bookings/submit', 'submitBookings');
});
Route::match(['post'], '/tenants/batch', [\App\Http\Controllers\BatchTenantsController::class, 'batchTenants']);
Route::name('badges.archive')->post('/badges/archive', \App\Http\Controllers\ArchiveBadgesController::class);
Route::prefix('events')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendEventsController::class);
});
Route::controller(\App\Http\Controllers\SubmitReservationsController::class)->group(function () {
    Route::post('/reservations/submit', 'submitReservations');
});
Route::name('rosters.activate')->post('/rosters/activate', \App\Http\Controllers\ActivateRostersController::class);
Route::prefix('rewards')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateRewardsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleDonationsController::class)->group(function () {
    Route::post('/donations/reschedule', 'rescheduleDonations');
});
Route::prefix('vendors')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenVendorsController::class);
});
Route::match(['post'], '/products/estimate', [\App\Http\Controllers\EstimateProductsController::class, 'estimateProducts']);
Route::name('vendors.pin')->post('/vendors/pin', \App\Http\Controllers\PinVendorsController::class);
Route::controller(\App\Http\Controllers\ReconcileSeasonsController::class)->group(function () {
    Route::post('/seasons/reconcile', 'reconcileSeasons');
});
Route::controller(\App\Http\Controllers\PinBookingsController::class)->group(function () {
    Route::post('/bookings/pin', 'pinBookings');
});
Route::match(['post'], '/devices/price', [\App\Http\Controllers\PriceDevicesController::class, 'priceDevices']);
Route::match(['post'], '/collections/settle', [\App\Http\Controllers\SettleCollectionsController::class, 'settleCollections']);
Route::match(['post'], '/partners/reserve', [\App\Http\Controllers\ReservePartnersController::class, 'reservePartners']);
Route::controller(\App\Http\Controllers\TransferPeriodsController::class)->group(function () {
    Route::post('/periods/transfer', 'transferPeriods');
});
Route::name('facilities.confirm')->post('/facilities/confirm/{id}', \App\Http\Controllers\ConfirmFacilitiesController::class)->where('id', '.*');
Route::name('categories.review')->post('/categories/review', \App\Http\Controllers\ReviewCategoriesController::class);
Route::prefix('periods')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenPeriodsController::class);
});
Route::match(['post'], '/transfers/list', [\App\Http\Controllers\ListTransfersController::class, 'listTransfers']);
Route::controller(\App\Http\Controllers\ShowCategoriesController::class)->group(function () {
    Route::post('/categories/show', 'showCategories');
});
Route::match(['post'], '/tenants/restore', [\App\Http\Controllers\RestoreTenantsController::class, 'restoreTenants']);
Route::name('loans.reserve')->post('/loans/reserve', \App\Http\Controllers\ReserveLoansController::class);
Route::match(['post'], '/estimates/hold', [\App\Http\Controllers\HoldEstimatesController::class, 'holdEstimates']);
Route::prefix('pickups')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitPickupsController::class);
});
Route::controller(\App\Http\Controllers\CreateLessonsController::class)->group(function () {
    Route::post('/lessons/create', 'createLessons');
});
Route::match(['post'], '/branches/review', [\App\Http\Controllers\ReviewBranchesController::class, 'reviewBranches']);
Route::controller(\App\Http\Controllers\UnlockForecastsController::class)->group(function () {
    Route::post('/forecasts/unlock', 'unlockForecasts');
});
Route::controller(\App\Http\Controllers\SuspendExpensesController::class)->group(function () {
    Route::post('/expenses/suspend', 'suspendExpenses');
});
Route::match(['post'], '/registrations/lock', [\App\Http\Controllers\LockRegistrationsController::class, 'lockRegistrations']);
Route::prefix('pickups')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldPickupsController::class);
});
Route::match(['post'], '/periods/publish', [\App\Http\Controllers\PublishPeriodsController::class, 'publishPeriods']);
Route::controller(\App\Http\Controllers\RankPromotionsController::class)->group(function () {
    Route::post('/promotions/rank', 'rankPromotions');
});
Route::match(['post'], '/courses/notify', [\App\Http\Controllers\NotifyCoursesController::class, 'notifyCourses']);
Route::match(['post'], '/listings/suspend', [\App\Http\Controllers\SuspendListingsController::class, 'suspendListings']);
Route::match(['post'], '/collections/reschedule', [\App\Http\Controllers\RescheduleCollectionsController::class, 'rescheduleCollections']);
Route::match(['post'], '/vendors/reconcile', [\App\Http\Controllers\ReconcileVendorsController::class, 'reconcileVendors']);
Route::match(['post'], '/surveys/assign', [\App\Http\Controllers\AssignSurveysController::class, 'assignSurveys']);
Route::name('courses.plan')->post('/courses/plan', \App\Http\Controllers\PlanCoursesController::class);
Route::match(['post'], '/devices/assign', [\App\Http\Controllers\AssignDevicesController::class, 'assignDevices']);
Route::prefix('vouchers')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenVouchersController::class);
});
Route::controller(\App\Http\Controllers\ApproveRefundsController::class)->group(function () {
    Route::post('/refunds/approve', 'approveRefunds');
});
Route::name('parcels.pin')->post('/parcels/pin', \App\Http\Controllers\PinParcelsController::class);
Route::match(['post'], '/articles/create', [\App\Http\Controllers\CreateArticlesController::class, 'createArticles']);
Route::match(['post'], '/stores/finalize', [\App\Http\Controllers\FinalizeStoresController::class, 'finalizeStores']);
Route::match(['post'], '/rentals/transfer', [\App\Http\Controllers\TransferRentalsController::class, 'transferRentals']);
Route::prefix('devices')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDevicesController::class);
});
Route::name('wishlists.price')->post('/wishlists/price', \App\Http\Controllers\PriceWishlistsController::class);
Route::name('coupons.list')->post('/coupons/list', \App\Http\Controllers\ListCouponsController::class);
Route::name('payments.cancel')->post('/payments/cancel', \App\Http\Controllers\CancelPaymentsController::class);
Route::controller(\App\Http\Controllers\MergeProductsController::class)->group(function () {
    Route::post('/products/merge', 'mergeProducts');
});
Route::match(['post'], '/articles/close', [\App\Http\Controllers\CloseArticlesController::class, 'closeArticles']);
Route::name('visits.tally')->post('/visits/tally', \App\Http\Controllers\TallyVisitsController::class);
Route::prefix('carriers')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleCarriersController::class);
});
Route::prefix('wishlists')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeWishlistsController::class);
});
Route::prefix('batches')->group(function () {
    Route::post('list', \App\Http\Controllers\ListBatchesController::class);
});
Route::match(['post'], '/programs/estimate', [\App\Http\Controllers\EstimateProgramsController::class, 'estimatePrograms']);
Route::controller(\App\Http\Controllers\FinalizeBatchesController::class)->group(function () {
    Route::post('/batches/finalize', 'finalizeBatches');
});
Route::prefix('terms')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockTermsController::class);
});
Route::controller(\App\Http\Controllers\SettleArticlesController::class)->group(function () {
    Route::post('/articles/settle', 'settleArticles');
});
Route::name('channels.activate')->post('/channels/activate/{id}', \App\Http\Controllers\ActivateChannelsController::class)->where('id', '.*');
Route::prefix('units')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeUnitsController::class);
});
Route::prefix('deposits')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitDepositsController::class);
});
Route::name('enrollments.extend')->post('/enrollments/extend', \App\Http\Controllers\ExtendEnrollmentsController::class);
Route::name('lessons.batch')->post('/lessons/batch', \App\Http\Controllers\BatchLessonsController::class);
Route::name('devices.rate')->post('/devices/rate', \App\Http\Controllers\RateDevicesController::class);
Route::prefix('menus')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignMenusController::class);
});
Route::match(['post'], '/tours/pause', [\App\Http\Controllers\PauseToursController::class, 'pauseTours']);
Route::name('tickets.settle')->post('/tickets/settle', \App\Http\Controllers\SettleTicketsController::class);
Route::name('vendors.suspend')->post('/vendors/suspend', \App\Http\Controllers\SuspendVendorsController::class);
Route::controller(\App\Http\Controllers\CreateDevicesController::class)->group(function () {
    Route::post('/devices/create', 'createDevices');
});
Route::name('budgets.update')->post('/budgets/update', \App\Http\Controllers\UpdateBudgetsController::class);
Route::prefix('lessons')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveLessonsController::class);
});
Route::name('projects.suspend')->post('/projects/suspend/{id}', \App\Http\Controllers\SuspendProjectsController::class)->where('id', '.*');
Route::name('trips.batch')->post('/trips/batch', \App\Http\Controllers\BatchTripsController::class);
Route::match(['post'], '/deliveries/schedule', [\App\Http\Controllers\ScheduleDeliveriesController::class, 'scheduleDeliveries']);
Route::prefix('clinics')->group(function () {
    Route::post('list', \App\Http\Controllers\ListClinicsController::class);
});
Route::prefix('enrollments')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewEnrollmentsController::class);
});
Route::match(['post'], '/pickups/update', [\App\Http\Controllers\UpdatePickupsController::class, 'updatePickups']);
Route::match(['post'], '/units/activate', [\App\Http\Controllers\ActivateUnitsController::class, 'activateUnits']);
Route::match(['post'], '/devices/reschedule', [\App\Http\Controllers\RescheduleDevicesController::class, 'rescheduleDevices']);
Route::prefix('purchases')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchivePurchasesController::class);
});
Route::controller(\App\Http\Controllers\RescheduleBranchesController::class)->group(function () {
    Route::post('/branches/reschedule', 'rescheduleBranches');
});
Route::name('accounts.assign')->post('/accounts/assign', \App\Http\Controllers\AssignAccountsController::class);
Route::match(['post'], '/credits/create', [\App\Http\Controllers\CreateCreditsController::class, 'createCredits']);
Route::name('drivers.finalize')->post('/drivers/finalize', \App\Http\Controllers\FinalizeDriversController::class);
Route::match(['post'], '/coupons/resume', [\App\Http\Controllers\ResumeCouponsController::class, 'resumeCoupons']);
Route::prefix('positions')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePositionsController::class);
});
Route::controller(\App\Http\Controllers\BatchReturnsController::class)->group(function () {
    Route::post('/returns/batch', 'batchReturns');
});
Route::prefix('locations')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileLocationsController::class);
});
Route::match(['post'], '/balances/settle', [\App\Http\Controllers\SettleBalancesController::class, 'settleBalances']);
Route::match(['post'], '/branches/hold/{id}', [\App\Http\Controllers\HoldBranchesController::class, 'holdBranches'])->where('id', '.*');
Route::match(['post'], '/vendors/summarize', [\App\Http\Controllers\SummarizeVendorsController::class, 'summarizeVendors']);
Route::prefix('appointments')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveAppointmentsController::class);
});
Route::name('packages.restore')->post('/packages/restore', \App\Http\Controllers\RestorePackagesController::class);
Route::controller(\App\Http\Controllers\ReassignClaimsController::class)->group(function () {
    Route::post('/claims/reassign', 'reassignClaims');
});
Route::name('installments.resume')->post('/installments/resume', \App\Http\Controllers\ResumeInstallmentsController::class);
Route::match(['post'], '/contacts/confirm', [\App\Http\Controllers\ConfirmContactsController::class, 'confirmContacts']);
Route::controller(\App\Http\Controllers\LockWishlistsController::class)->group(function () {
    Route::post('/wishlists/lock', 'lockWishlists');
});
Route::controller(\App\Http\Controllers\FinalizeToursController::class)->group(function () {
    Route::post('/tours/finalize', 'finalizeTours');
});
Route::name('allocations.approve')->post('/allocations/approve', \App\Http\Controllers\ApproveAllocationsController::class);
Route::name('locations.duplicate')->post('/locations/duplicate', \App\Http\Controllers\DuplicateLocationsController::class);
Route::name('pickups.reserve')->post('/pickups/reserve', \App\Http\Controllers\ReservePickupsController::class);
Route::name('quotes.activate')->post('/quotes/activate', \App\Http\Controllers\ActivateQuotesController::class);
Route::match(['post'], '/articles/tally', [\App\Http\Controllers\TallyArticlesController::class, 'tallyArticles']);
Route::prefix('tenants')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanTenantsController::class);
});
Route::controller(\App\Http\Controllers\ReassignCreditsController::class)->group(function () {
    Route::post('/credits/reassign', 'reassignCredits');
});
Route::name('grants.review')->post('/grants/review', \App\Http\Controllers\ReviewGrantsController::class);
Route::name('discounts.unlock')->post('/discounts/unlock', \App\Http\Controllers\UnlockDiscountsController::class);
Route::name('departments.extend')->post('/departments/extend', \App\Http\Controllers\ExtendDepartmentsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeDispatchesController::class);
});
Route::prefix('rosters')->group(function () {
    Route::post('duplicate/{id}', \App\Http\Controllers\DuplicateRostersController::class)->where('id', '.*');
});
Route::prefix('payouts')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettlePayoutsController::class);
});
Route::controller(\App\Http\Controllers\ReassignShipmentsController::class)->group(function () {
    Route::post('/shipments/reassign', 'reassignShipments');
});
Route::name('stores.estimate')->post('/stores/estimate', \App\Http\Controllers\EstimateStoresController::class);
Route::match(['post'], '/claims/create', [\App\Http\Controllers\CreateClaimsController::class, 'createClaims']);
Route::name('suppliers.hold')->post('/suppliers/hold', \App\Http\Controllers\HoldSuppliersController::class);
Route::prefix('partners')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePartnersController::class);
});
Route::match(['post'], '/customers/confirm', [\App\Http\Controllers\ConfirmCustomersController::class, 'confirmCustomers']);
Route::name('milestones.duplicate')->post('/milestones/duplicate', \App\Http\Controllers\DuplicateMilestonesController::class);
Route::match(['post'], '/tasks/extend', [\App\Http\Controllers\ExtendTasksController::class, 'extendTasks']);
Route::name('segments.track')->post('/segments/track', \App\Http\Controllers\TrackSegmentsController::class);
Route::controller(\App\Http\Controllers\RescheduleVendorsController::class)->group(function () {
    Route::post('/vendors/reschedule', 'rescheduleVendors');
});
Route::name('tours.tally')->post('/tours/tally', \App\Http\Controllers\TallyToursController::class);
Route::prefix('menus')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackMenusController::class);
});
Route::prefix('installments')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignInstallmentsController::class);
});
Route::controller(\App\Http\Controllers\PauseAppointmentsController::class)->group(function () {
    Route::post('/appointments/pause', 'pauseAppointments');
});
Route::name('drivers.hold')->post('/drivers/hold', \App\Http\Controllers\HoldDriversController::class);
Route::controller(\App\Http\Controllers\SettleUnitsController::class)->group(function () {
    Route::post('/units/settle', 'settleUnits');
});
Route::controller(\App\Http\Controllers\SummarizePromotionsController::class)->group(function () {
    Route::post('/promotions/summarize', 'summarizePromotions');
});
Route::name('contracts.price')->post('/contracts/price', \App\Http\Controllers\PriceContractsController::class);
Route::name('carriers.reopen')->post('/carriers/reopen', \App\Http\Controllers\ReopenCarriersController::class);
Route::match(['post'], '/campaigns/merge', [\App\Http\Controllers\MergeCampaignsController::class, 'mergeCampaigns']);
Route::prefix('bookings')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateBookingsController::class);
});
Route::match(['post'], '/trips/estimate', [\App\Http\Controllers\EstimateTripsController::class, 'estimateTrips']);
Route::match(['post'], '/fulfillments/update', [\App\Http\Controllers\UpdateFulfillmentsController::class, 'updateFulfillments']);
Route::name('programs.price')->post('/programs/price', \App\Http\Controllers\PriceProgramsController::class);
Route::match(['post'], '/contracts/hold', [\App\Http\Controllers\HoldContractsController::class, 'holdContracts']);
Route::name('tasks.settle')->post('/tasks/settle', \App\Http\Controllers\SettleTasksController::class);
Route::name('claims.reconcile')->post('/claims/reconcile', \App\Http\Controllers\ReconcileClaimsController::class);
Route::name('workorders.estimate')->post('/workorders/estimate/{id}', \App\Http\Controllers\EstimateWorkordersController::class)->where('id', '.*');
Route::name('trainings.assign')->post('/trainings/assign', \App\Http\Controllers\AssignTrainingsController::class);
Route::controller(\App\Http\Controllers\RankLoansController::class)->group(function () {
    Route::post('/loans/rank', 'rankLoans');
});
Route::prefix('leases')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileLeasesController::class);
});
Route::controller(\App\Http\Controllers\SettlePricesController::class)->group(function () {
    Route::post('/prices/settle', 'settlePrices');
});
Route::prefix('transfers')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateTransfersController::class);
});
Route::controller(\App\Http\Controllers\SettleListingsController::class)->group(function () {
    Route::post('/listings/settle', 'settleListings');
});
Route::prefix('leases')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeLeasesController::class);
});
Route::name('reviews.batch')->post('/reviews/batch/{id}', \App\Http\Controllers\BatchReviewsController::class)->where('id', '.*');
Route::match(['post'], '/prescriptions/activate', [\App\Http\Controllers\ActivatePrescriptionsController::class, 'activatePrescriptions']);
Route::match(['post'], '/channels/submit', [\App\Http\Controllers\SubmitChannelsController::class, 'submitChannels']);
Route::controller(\App\Http\Controllers\PriceGuestsController::class)->group(function () {
    Route::post('/guests/price', 'priceGuests');
});
Route::controller(\App\Http\Controllers\ArchiveDepositsController::class)->group(function () {
    Route::post('/deposits/archive', 'archiveDeposits');
});
Route::prefix('packages')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcilePackagesController::class);
});
Route::controller(\App\Http\Controllers\ScheduleSurveysController::class)->group(function () {
    Route::post('/surveys/schedule', 'scheduleSurveys');
});
Route::controller(\App\Http\Controllers\ArchivePricesController::class)->group(function () {
    Route::post('/prices/archive', 'archivePrices');
});
Route::prefix('tasks')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateTasksController::class);
});
Route::name('bookings.approve')->post('/bookings/approve', \App\Http\Controllers\ApproveBookingsController::class);
Route::controller(\App\Http\Controllers\PublishCampaignsController::class)->group(function () {
    Route::post('/campaigns/publish', 'publishCampaigns');
});
Route::name('dispatches.unlock')->post('/dispatches/unlock', \App\Http\Controllers\UnlockDispatchesController::class);
Route::name('campaigns.create')->post('/campaigns/create', \App\Http\Controllers\CreateCampaignsController::class);
Route::name('patients.batch')->post('/patients/batch', \App\Http\Controllers\BatchPatientsController::class);
Route::prefix('expenses')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreExpensesController::class);
});
Route::name('packages.duplicate')->post('/packages/duplicate', \App\Http\Controllers\DuplicatePackagesController::class);
Route::controller(\App\Http\Controllers\RankAppointmentsController::class)->group(function () {
    Route::post('/appointments/rank', 'rankAppointments');
});
Route::name('orders.update')->post('/orders/update', \App\Http\Controllers\UpdateOrdersController::class);
Route::prefix('positions')->group(function () {
    Route::post('list', \App\Http\Controllers\ListPositionsController::class);
});
Route::controller(\App\Http\Controllers\ArchiveTicketsController::class)->group(function () {
    Route::post('/tickets/archive', 'archiveTickets');
});
Route::controller(\App\Http\Controllers\ReopenReturnsController::class)->group(function () {
    Route::post('/returns/reopen', 'reopenReturns');
});
Route::prefix('jobs')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowJobsController::class);
});
Route::name('vouchers.pause')->post('/vouchers/pause', \App\Http\Controllers\PauseVouchersController::class);
Route::name('venues.reconcile')->post('/venues/reconcile', \App\Http\Controllers\ReconcileVenuesController::class);
Route::prefix('leads')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchLeadsController::class);
});
Route::prefix('partners')->group(function () {
    Route::post('close/{id}', \App\Http\Controllers\ClosePartnersController::class)->where('id', '.*');
});
Route::name('surveys.confirm')->post('/surveys/confirm/{id}', \App\Http\Controllers\ConfirmSurveysController::class)->where('id', '.*');
Route::prefix('wishlists')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyWishlistsController::class);
});
Route::match(['post'], '/segments/pause', [\App\Http\Controllers\PauseSegmentsController::class, 'pauseSegments']);
Route::prefix('claims')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenClaimsController::class);
});
Route::prefix('proposals')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleProposalsController::class);
});
Route::controller(\App\Http\Controllers\HoldCouponsController::class)->group(function () {
    Route::post('/coupons/hold', 'holdCoupons');
});
Route::match(['post'], '/branches/reassign', [\App\Http\Controllers\ReassignBranchesController::class, 'reassignBranches']);
Route::name('itineraries.assign')->post('/itineraries/assign/{id}', \App\Http\Controllers\AssignItinerariesController::class)->where('id', '.*');
Route::prefix('leases')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseLeasesController::class);
});
Route::match(['post'], '/segments/settle', [\App\Http\Controllers\SettleSegmentsController::class, 'settleSegments']);
Route::prefix('coupons')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeCouponsController::class);
});
Route::name('allocations.unlock')->post('/allocations/unlock', \App\Http\Controllers\UnlockAllocationsController::class);
Route::controller(\App\Http\Controllers\ArchiveReturnsController::class)->group(function () {
    Route::post('/returns/archive', 'archiveReturns');
});
Route::controller(\App\Http\Controllers\TransferRostersController::class)->group(function () {
    Route::post('/rosters/transfer', 'transferRosters');
});
Route::name('receipts.resume')->post('/receipts/resume', \App\Http\Controllers\ResumeReceiptsController::class);
Route::prefix('shifts')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitShiftsController::class);
});
Route::name('expenses.transfer')->post('/expenses/transfer', \App\Http\Controllers\TransferExpensesController::class);
Route::name('facilities.hold')->post('/facilities/hold', \App\Http\Controllers\HoldFacilitiesController::class);
Route::name('prices.create')->post('/prices/create', \App\Http\Controllers\CreatePricesController::class);
Route::match(['post'], '/enrollments/price', [\App\Http\Controllers\PriceEnrollmentsController::class, 'priceEnrollments']);
Route::prefix('vouchers')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateVouchersController::class);
});
Route::name('rewards.split')->post('/rewards/split', \App\Http\Controllers\SplitRewardsController::class);
Route::prefix('positions')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizePositionsController::class);
});
Route::name('projects.confirm')->post('/projects/confirm', \App\Http\Controllers\ConfirmProjectsController::class);
Route::name('quotes.cancel')->post('/quotes/cancel', \App\Http\Controllers\CancelQuotesController::class);
Route::name('shipments.unlock')->post('/shipments/unlock', \App\Http\Controllers\UnlockShipmentsController::class);
Route::prefix('discounts')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldDiscountsController::class);
});
Route::match(['post'], '/plans/batch', [\App\Http\Controllers\BatchPlansController::class, 'batchPlans']);
Route::match(['post'], '/credits/finalize', [\App\Http\Controllers\FinalizeCreditsController::class, 'finalizeCredits']);
Route::match(['post'], '/rewards/lock', [\App\Http\Controllers\LockRewardsController::class, 'lockRewards']);
Route::controller(\App\Http\Controllers\TallyContactsController::class)->group(function () {
    Route::post('/contacts/tally', 'tallyContacts');
});
Route::prefix('invoices')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockInvoicesController::class);
});
Route::name('carts.approve')->post('/carts/approve', \App\Http\Controllers\ApproveCartsController::class);
Route::match(['post'], '/batches/detail', [\App\Http\Controllers\DetailBatchesController::class, 'detailBatches']);
Route::name('devices.review')->post('/devices/review', \App\Http\Controllers\ReviewDevicesController::class);
Route::controller(\App\Http\Controllers\PublishLessonsController::class)->group(function () {
    Route::post('/lessons/publish', 'publishLessons');
});
Route::name('teams.reschedule')->post('/teams/reschedule', \App\Http\Controllers\RescheduleTeamsController::class);
Route::prefix('departments')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelDepartmentsController::class);
});
Route::name('teams.batch')->post('/teams/batch', \App\Http\Controllers\BatchTeamsController::class);
Route::name('purchases.rate')->post('/purchases/rate', \App\Http\Controllers\RatePurchasesController::class);
Route::prefix('pickups')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowPickupsController::class);
});
Route::name('carriers.rank')->post('/carriers/rank', \App\Http\Controllers\RankCarriersController::class);
Route::controller(\App\Http\Controllers\RankReturnsController::class)->group(function () {
    Route::post('/returns/rank', 'rankReturns');
});
Route::match(['post'], '/carts/rank', [\App\Http\Controllers\RankCartsController::class, 'rankCarts']);
Route::name('allocations.pause')->post('/allocations/pause', \App\Http\Controllers\PauseAllocationsController::class);
Route::match(['post'], '/pledges/reopen', [\App\Http\Controllers\ReopenPledgesController::class, 'reopenPledges']);
Route::controller(\App\Http\Controllers\SubmitLocationsController::class)->group(function () {
    Route::post('/locations/submit', 'submitLocations');
});
Route::name('payouts.cancel')->post('/payouts/cancel', \App\Http\Controllers\CancelPayoutsController::class);
Route::match(['post'], '/packages/reserve', [\App\Http\Controllers\ReservePackagesController::class, 'reservePackages']);
Route::name('loans.approve')->post('/loans/approve', \App\Http\Controllers\ApproveLoansController::class);
Route::match(['post'], '/teams/review', [\App\Http\Controllers\ReviewTeamsController::class, 'reviewTeams']);
Route::match(['post'], '/payouts/schedule', [\App\Http\Controllers\SchedulePayoutsController::class, 'schedulePayouts']);
Route::name('agreements.price')->post('/agreements/price', \App\Http\Controllers\PriceAgreementsController::class);
Route::match(['post'], '/trips/approve/{id}', [\App\Http\Controllers\ApproveTripsController::class, 'approveTrips'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ShowAssetsController::class)->group(function () {
    Route::post('/assets/show', 'showAssets');
});
Route::name('allocations.show')->post('/allocations/show', \App\Http\Controllers\ShowAllocationsController::class);
Route::prefix('installments')->group(function () {
    Route::post('settle/{id}', \App\Http\Controllers\SettleInstallmentsController::class)->where('id', '.*');
});
Route::name('forecasts.transfer')->post('/forecasts/transfer', \App\Http\Controllers\TransferForecastsController::class);
Route::prefix('donations')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferDonationsController::class);
});
Route::match(['post'], '/credits/cancel', [\App\Http\Controllers\CancelCreditsController::class, 'cancelCredits']);
Route::name('expenses.reopen')->post('/expenses/reopen', \App\Http\Controllers\ReopenExpensesController::class);
Route::match(['post'], '/locations/pause', [\App\Http\Controllers\PauseLocationsController::class, 'pauseLocations']);
Route::name('payments.review')->post('/payments/review', \App\Http\Controllers\ReviewPaymentsController::class);
Route::name('donations.estimate')->post('/donations/estimate', \App\Http\Controllers\EstimateDonationsController::class);
Route::controller(\App\Http\Controllers\ScheduleEstimatesController::class)->group(function () {
    Route::post('/estimates/schedule/{id}', 'scheduleEstimates')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\AssignCartsController::class)->group(function () {
    Route::post('/carts/assign', 'assignCarts');
});
Route::name('fleets.activate')->post('/fleets/activate', \App\Http\Controllers\ActivateFleetsController::class);
Route::name('deliveries.split')->post('/deliveries/split/{id}', \App\Http\Controllers\SplitDeliveriesController::class)->where('id', '.*');
Route::name('programs.show')->post('/programs/show', \App\Http\Controllers\ShowProgramsController::class);
Route::controller(\App\Http\Controllers\ShowToursController::class)->group(function () {
    Route::post('/tours/show', 'showTours');
});
Route::match(['post'], '/registrations/schedule', [\App\Http\Controllers\ScheduleRegistrationsController::class, 'scheduleRegistrations']);
Route::controller(\App\Http\Controllers\PinKitsController::class)->group(function () {
    Route::post('/kits/pin', 'pinKits');
});
Route::match(['post'], '/categories/reschedule', [\App\Http\Controllers\RescheduleCategoriesController::class, 'rescheduleCategories']);
Route::name('leads.assign')->post('/leads/assign', \App\Http\Controllers\AssignLeadsController::class);
Route::name('pickups.tally')->post('/pickups/tally', \App\Http\Controllers\TallyPickupsController::class);
Route::controller(\App\Http\Controllers\ReviewDispatchesController::class)->group(function () {
    Route::post('/dispatches/review/{id}', 'reviewDispatches')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\AssignPartnersController::class)->group(function () {
    Route::post('/partners/assign', 'assignPartners');
});
Route::name('drivers.list')->post('/drivers/list', \App\Http\Controllers\ListDriversController::class);
Route::name('payments.approve')->post('/payments/approve', \App\Http\Controllers\ApprovePaymentsController::class);
Route::name('tasks.tally')->post('/tasks/tally', \App\Http\Controllers\TallyTasksController::class);
Route::name('seasons.prioritize')->post('/seasons/prioritize', \App\Http\Controllers\PrioritizeSeasonsController::class);
Route::prefix('trips')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockTripsController::class);
});
Route::prefix('guests')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailGuestsController::class);
});
Route::match(['post'], '/discounts/publish', [\App\Http\Controllers\PublishDiscountsController::class, 'publishDiscounts']);
Route::name('transfers.transfer')->post('/transfers/transfer', \App\Http\Controllers\TransferTransfersController::class);
Route::name('payouts.estimate')->post('/payouts/estimate', \App\Http\Controllers\EstimatePayoutsController::class);
Route::name('quotes.reconcile')->post('/quotes/reconcile', \App\Http\Controllers\ReconcileQuotesController::class);
Route::name('trainings.cancel')->post('/trainings/cancel', \App\Http\Controllers\CancelTrainingsController::class);
Route::match(['post'], '/payments/close', [\App\Http\Controllers\ClosePaymentsController::class, 'closePayments']);
Route::prefix('campaigns')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCampaignsController::class);
});
Route::prefix('reviews')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockReviewsController::class);
});
Route::controller(\App\Http\Controllers\CancelContractsController::class)->group(function () {
    Route::post('/contracts/cancel', 'cancelContracts');
});
Route::controller(\App\Http\Controllers\MergeProposalsController::class)->group(function () {
    Route::post('/proposals/merge', 'mergeProposals');
});
Route::name('memberships.suspend')->post('/memberships/suspend', \App\Http\Controllers\SuspendMembershipsController::class);
Route::match(['post'], '/coupons/extend', [\App\Http\Controllers\ExtendCouponsController::class, 'extendCoupons']);
Route::prefix('discounts')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmDiscountsController::class);
});
Route::match(['post'], '/workorders/archive', [\App\Http\Controllers\ArchiveWorkordersController::class, 'archiveWorkorders']);
Route::match(['post'], '/promotions/schedule', [\App\Http\Controllers\SchedulePromotionsController::class, 'schedulePromotions']);
Route::name('guests.plan')->post('/guests/plan', \App\Http\Controllers\PlanGuestsController::class);
Route::controller(\App\Http\Controllers\ReopenDonationsController::class)->group(function () {
    Route::post('/donations/reopen', 'reopenDonations');
});
Route::prefix('wishlists')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateWishlistsController::class);
});
Route::prefix('badges')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmBadgesController::class);
});
Route::name('periods.pause')->post('/periods/pause', \App\Http\Controllers\PausePeriodsController::class);
Route::controller(\App\Http\Controllers\AssignDispatchesController::class)->group(function () {
    Route::post('/dispatches/assign', 'assignDispatches');
});
Route::name('batches.settle')->post('/batches/settle/{id}', \App\Http\Controllers\SettleBatchesController::class)->where('id', '.*');
Route::match(['post'], '/pickups/notify', [\App\Http\Controllers\NotifyPickupsController::class, 'notifyPickups']);
Route::name('reservations.plan')->post('/reservations/plan', \App\Http\Controllers\PlanReservationsController::class);
Route::name('contacts.estimate')->post('/contacts/estimate', \App\Http\Controllers\EstimateContactsController::class);
Route::prefix('branches')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyBranchesController::class);
});
Route::controller(\App\Http\Controllers\ApproveMembershipsController::class)->group(function () {
    Route::post('/memberships/approve', 'approveMemberships');
});
Route::prefix('deposits')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeDepositsController::class);
});
Route::match(['post'], '/rosters/suspend', [\App\Http\Controllers\SuspendRostersController::class, 'suspendRosters']);
Route::controller(\App\Http\Controllers\ClosePrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/close', 'closePrescriptions');
});
Route::prefix('programs')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeProgramsController::class);
});
Route::name('patients.create')->post('/patients/create', \App\Http\Controllers\CreatePatientsController::class);
Route::match(['post'], '/partners/approve', [\App\Http\Controllers\ApprovePartnersController::class, 'approvePartners']);
Route::name('parcels.finalize')->post('/parcels/finalize', \App\Http\Controllers\FinalizeParcelsController::class);
Route::match(['post'], '/forecasts/tally', [\App\Http\Controllers\TallyForecastsController::class, 'tallyForecasts']);
Route::prefix('facilities')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateFacilitiesController::class);
});
Route::prefix('quotes')->group(function () {
    Route::post('list', \App\Http\Controllers\ListQuotesController::class);
});
Route::name('articles.reassign')->post('/articles/reassign', \App\Http\Controllers\ReassignArticlesController::class);
Route::name('coupons.review')->post('/coupons/review', \App\Http\Controllers\ReviewCouponsController::class);
Route::prefix('budgets')->group(function () {
    Route::post('rank/{id}', \App\Http\Controllers\RankBudgetsController::class)->where('id', '.*');
});
Route::name('prescriptions.batch')->post('/prescriptions/batch', \App\Http\Controllers\BatchPrescriptionsController::class);
Route::name('inspections.publish')->post('/inspections/publish', \App\Http\Controllers\PublishInspectionsController::class);
Route::match(['post'], '/timesheets/approve', [\App\Http\Controllers\ApproveTimesheetsController::class, 'approveTimesheets']);
Route::controller(\App\Http\Controllers\ExtendBadgesController::class)->group(function () {
    Route::post('/badges/extend', 'extendBadges');
});
Route::match(['post'], '/rewards/rate', [\App\Http\Controllers\RateRewardsController::class, 'rateRewards']);
Route::match(['post'], '/venues/list', [\App\Http\Controllers\ListVenuesController::class, 'listVenues']);
Route::name('jobs.plan')->post('/jobs/plan', \App\Http\Controllers\PlanJobsController::class);
Route::name('transfers.plan')->post('/transfers/plan', \App\Http\Controllers\PlanTransfersController::class);
Route::name('teams.finalize')->post('/teams/finalize', \App\Http\Controllers\FinalizeTeamsController::class);
Route::match(['post'], '/assets/tally', [\App\Http\Controllers\TallyAssetsController::class, 'tallyAssets']);
Route::match(['post'], '/packages/submit', [\App\Http\Controllers\SubmitPackagesController::class, 'submitPackages']);
Route::match(['post'], '/memberships/review', [\App\Http\Controllers\ReviewMembershipsController::class, 'reviewMemberships']);
Route::match(['post'], '/portfolios/reschedule', [\App\Http\Controllers\ReschedulePortfoliosController::class, 'reschedulePortfolios']);
Route::name('proposals.price')->post('/proposals/price', \App\Http\Controllers\PriceProposalsController::class);
Route::name('invoices.suspend')->post('/invoices/suspend', \App\Http\Controllers\SuspendInvoicesController::class);
Route::match(['post'], '/surveys/finalize', [\App\Http\Controllers\FinalizeSurveysController::class, 'finalizeSurveys']);
Route::match(['post'], '/credits/rate', [\App\Http\Controllers\RateCreditsController::class, 'rateCredits']);
Route::prefix('addresses')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateAddressesController::class);
});
Route::name('itineraries.plan')->post('/itineraries/plan', \App\Http\Controllers\PlanItinerariesController::class);
Route::prefix('tours')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignToursController::class);
});
Route::prefix('fulfillments')->group(function () {
    Route::post('list', \App\Http\Controllers\ListFulfillmentsController::class);
});
Route::name('venues.publish')->post('/venues/publish', \App\Http\Controllers\PublishVenuesController::class);
Route::match(['post'], '/credits/reconcile', [\App\Http\Controllers\ReconcileCreditsController::class, 'reconcileCredits']);
Route::name('agreements.tally')->post('/agreements/tally', \App\Http\Controllers\TallyAgreementsController::class);
Route::match(['post'], '/milestones/close', [\App\Http\Controllers\CloseMilestonesController::class, 'closeMilestones']);
Route::name('partners.lock')->post('/partners/lock', \App\Http\Controllers\LockPartnersController::class);
Route::name('warehouses.suspend')->post('/warehouses/suspend', \App\Http\Controllers\SuspendWarehousesController::class);
Route::match(['post'], '/terms/assign', [\App\Http\Controllers\AssignTermsController::class, 'assignTerms']);
Route::prefix('grants')->group(function () {
    Route::post('batch/{id}', \App\Http\Controllers\BatchGrantsController::class)->where('id', '.*');
});
Route::name('budgets.reconcile')->post('/budgets/reconcile', \App\Http\Controllers\ReconcileBudgetsController::class);
Route::prefix('menus')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitMenusController::class);
});
Route::controller(\App\Http\Controllers\SplitFleetsController::class)->group(function () {
    Route::post('/fleets/split', 'splitFleets');
});
Route::name('pickups.transfer')->post('/pickups/transfer', \App\Http\Controllers\TransferPickupsController::class);
Route::match(['post'], '/credits/close', [\App\Http\Controllers\CloseCreditsController::class, 'closeCredits']);
Route::name('leases.cancel')->post('/leases/cancel', \App\Http\Controllers\CancelLeasesController::class);
Route::prefix('proposals')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockProposalsController::class);
});
Route::name('itineraries.resume')->post('/itineraries/resume/{id}', \App\Http\Controllers\ResumeItinerariesController::class)->where('id', '.*');
Route::match(['post'], '/lessons/plan', [\App\Http\Controllers\PlanLessonsController::class, 'planLessons']);
Route::match(['post'], '/campaigns/extend', [\App\Http\Controllers\ExtendCampaignsController::class, 'extendCampaigns']);
Route::name('teams.prioritize')->post('/teams/prioritize', \App\Http\Controllers\PrioritizeTeamsController::class);
Route::match(['post'], '/vendors/track', [\App\Http\Controllers\TrackVendorsController::class, 'trackVendors']);
Route::match(['post'], '/menus/list', [\App\Http\Controllers\ListMenusController::class, 'listMenus']);
Route::match(['post'], '/vehicles/pause', [\App\Http\Controllers\PauseVehiclesController::class, 'pauseVehicles']);
Route::match(['post'], '/positions/submit', [\App\Http\Controllers\SubmitPositionsController::class, 'submitPositions']);
Route::match(['post'], '/bookings/resume', [\App\Http\Controllers\ResumeBookingsController::class, 'resumeBookings']);
Route::controller(\App\Http\Controllers\ArchiveFacilitiesController::class)->group(function () {
    Route::post('/facilities/archive', 'archiveFacilities');
});
Route::name('pickups.unlock')->post('/pickups/unlock', \App\Http\Controllers\UnlockPickupsController::class);
Route::match(['post'], '/bids/unlock', [\App\Http\Controllers\UnlockBidsController::class, 'unlockBids']);
Route::name('returns.update')->post('/returns/update', \App\Http\Controllers\UpdateReturnsController::class);
Route::match(['post'], '/products/batch', [\App\Http\Controllers\BatchProductsController::class, 'batchProducts']);
Route::controller(\App\Http\Controllers\SettleTermsController::class)->group(function () {
    Route::post('/terms/settle/{id}', 'settleTerms')->where('id', '.*');
});
Route::prefix('devices')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitDevicesController::class);
});
Route::prefix('carts')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateCartsController::class);
});
Route::name('units.split')->post('/units/split', \App\Http\Controllers\SplitUnitsController::class);
Route::controller(\App\Http\Controllers\TrackItinerariesController::class)->group(function () {
    Route::post('/itineraries/track', 'trackItineraries');
});
Route::match(['post'], '/pledges/reschedule', [\App\Http\Controllers\ReschedulePledgesController::class, 'reschedulePledges']);
Route::name('assets.finalize')->post('/assets/finalize', \App\Http\Controllers\FinalizeAssetsController::class);
Route::name('customers.price')->post('/customers/price', \App\Http\Controllers\PriceCustomersController::class);
Route::match(['post'], '/trips/transfer', [\App\Http\Controllers\TransferTripsController::class, 'transferTrips']);
Route::post('/kits/archive/draft', [\App\Http\Controllers\ArchiveKitsController::class, 'storeDraft']);
Route::post('/categories/restore/draft', [\App\Http\Controllers\RestoreCategoriesController::class, 'storeDraft']);
Route::post('/segments/plan/draft', [\App\Http\Controllers\PlanSegmentsController::class, 'storeDraft']);
Route::post('/venues/cancel/draft', [\App\Http\Controllers\CancelVenuesController::class, 'storeDraft']);
Route::post('/shifts/reserve/draft', [\App\Http\Controllers\ReserveShiftsController::class, 'storeDraft']);
Route::post('/orders/summarize/draft', [\App\Http\Controllers\SummarizeOrdersController::class, 'storeDraft']);
Route::post('/refunds/notify/draft', [\App\Http\Controllers\NotifyRefundsController::class, 'storeDraft']);
Route::post('/enrollments/reserve/draft', [\App\Http\Controllers\ReserveEnrollmentsController::class, 'storeDraft']);
Route::post('/claims/schedule/draft', [\App\Http\Controllers\ScheduleClaimsController::class, 'storeDraft']);
Route::post('/portfolios/restore/draft', [\App\Http\Controllers\RestorePortfoliosController::class, 'storeDraft']);
Route::post('/stores/extend/draft', [\App\Http\Controllers\ExtendStoresController::class, 'storeDraft']);
Route::post('/vendors/rank/draft', [\App\Http\Controllers\RankVendorsController::class, 'storeDraft']);
Route::post('/invoices/rate/draft', [\App\Http\Controllers\RateInvoicesController::class, 'storeDraft']);
Route::post('/portfolios/tally/draft', [\App\Http\Controllers\TallyPortfoliosController::class, 'storeDraft']);
Route::post('/seasons/settle/draft', [\App\Http\Controllers\SettleSeasonsController::class, 'storeDraft']);
Route::post('/wishlists/reassign/draft', [\App\Http\Controllers\ReassignWishlistsController::class, 'storeDraft']);
Route::post('/memberships/restore/draft', [\App\Http\Controllers\RestoreMembershipsController::class, 'storeDraft']);
Route::post('/rosters/activate/draft', [\App\Http\Controllers\ActivateRostersController::class, 'storeDraft']);
Route::post('/courses/notify/draft', [\App\Http\Controllers\NotifyCoursesController::class, 'storeDraft']);
Route::post('/wishlists/resume/draft', [\App\Http\Controllers\ResumeWishlistsController::class, 'storeDraft']);
Route::post('/wishlists/lock/draft', [\App\Http\Controllers\LockWishlistsController::class, 'storeDraft']);
Route::post('/tickets/archive/draft', [\App\Http\Controllers\ArchiveTicketsController::class, 'storeDraft']);
Route::post('/coupons/hold/draft', [\App\Http\Controllers\HoldCouponsController::class, 'storeDraft']);
Route::post('/plans/batch/draft', [\App\Http\Controllers\BatchPlansController::class, 'storeDraft']);
Route::post('/assets/show/draft', [\App\Http\Controllers\ShowAssetsController::class, 'storeDraft']);
Route::post('/credits/cancel/draft', [\App\Http\Controllers\CancelCreditsController::class, 'storeDraft']);
Route::post('/dispatches/assign/draft', [\App\Http\Controllers\AssignDispatchesController::class, 'storeDraft']);
Route::post('/itineraries/track/draft', [\App\Http\Controllers\TrackItinerariesController::class, 'storeDraft']);
