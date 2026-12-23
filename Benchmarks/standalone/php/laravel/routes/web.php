<?php

use Illuminate\Support\Facades\Route;

Route::prefix('lessons')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenLessonsController::class);
});
Route::prefix('pickups')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePickupsController::class);
});
Route::name('subscriptions.settle')->post('/subscriptions/settle', \App\Http\Controllers\SettleSubscriptionsController::class);
Route::prefix('rosters')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignRostersController::class);
});
Route::match(['post'], '/leases/list', [\App\Http\Controllers\ListLeasesController::class, 'listLeases']);
Route::controller(\App\Http\Controllers\SettleStoresController::class)->group(function () {
    Route::post('/stores/settle/{id}', 'settleStores')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\UnlockFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/unlock', 'unlockFulfillments');
});
Route::match(['post'], '/purchases/review', [\App\Http\Controllers\ReviewPurchasesController::class, 'reviewPurchases']);
Route::controller(\App\Http\Controllers\ApproveBookingsController::class)->group(function () {
    Route::post('/bookings/approve', 'approveBookings');
});
Route::match(['post'], '/segments/schedule', [\App\Http\Controllers\ScheduleSegmentsController::class, 'scheduleSegments']);
Route::controller(\App\Http\Controllers\ShowGuestsController::class)->group(function () {
    Route::post('/guests/show', 'showGuests');
});
Route::match(['post'], '/subscriptions/restore', [\App\Http\Controllers\RestoreSubscriptionsController::class, 'restoreSubscriptions']);
Route::prefix('leases')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitLeasesController::class);
});
Route::match(['post'], '/warehouses/pin', [\App\Http\Controllers\PinWarehousesController::class, 'pinWarehouses']);
Route::controller(\App\Http\Controllers\SuspendCouponsController::class)->group(function () {
    Route::post('/coupons/suspend', 'suspendCoupons');
});
Route::controller(\App\Http\Controllers\PinDevicesController::class)->group(function () {
    Route::post('/devices/pin', 'pinDevices');
});
Route::name('accounts.show')->post('/accounts/show', \App\Http\Controllers\ShowAccountsController::class);
Route::prefix('drivers')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinDriversController::class);
});
Route::controller(\App\Http\Controllers\FinalizeQuotesController::class)->group(function () {
    Route::post('/quotes/finalize', 'finalizeQuotes');
});
Route::match(['post'], '/grants/review', [\App\Http\Controllers\ReviewGrantsController::class, 'reviewGrants']);
Route::controller(\App\Http\Controllers\CreateCreditsController::class)->group(function () {
    Route::post('/credits/create', 'createCredits');
});
Route::controller(\App\Http\Controllers\ReassignClaimsController::class)->group(function () {
    Route::post('/claims/reassign', 'reassignClaims');
});
Route::controller(\App\Http\Controllers\PinPickupsController::class)->group(function () {
    Route::post('/pickups/pin', 'pinPickups');
});
Route::name('balances.approve')->post('/balances/approve', \App\Http\Controllers\ApproveBalancesController::class);
Route::name('pickups.merge')->post('/pickups/merge', \App\Http\Controllers\MergePickupsController::class);
Route::controller(\App\Http\Controllers\PrioritizeSegmentsController::class)->group(function () {
    Route::post('/segments/prioritize', 'prioritizeSegments');
});
Route::name('periods.prioritize')->post('/periods/prioritize', \App\Http\Controllers\PrioritizePeriodsController::class);
Route::prefix('portfolios')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPortfoliosController::class);
});
Route::name('locations.summarize')->post('/locations/summarize', \App\Http\Controllers\SummarizeLocationsController::class);
Route::controller(\App\Http\Controllers\ReopenClaimsController::class)->group(function () {
    Route::post('/claims/reopen', 'reopenClaims');
});
Route::controller(\App\Http\Controllers\PublishPartnersController::class)->group(function () {
    Route::post('/partners/publish', 'publishPartners');
});
Route::prefix('suppliers')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackSuppliersController::class);
});
Route::name('locations.activate')->post('/locations/activate', \App\Http\Controllers\ActivateLocationsController::class);
Route::match(['post'], '/vendors/lock', [\App\Http\Controllers\LockVendorsController::class, 'lockVendors']);
Route::name('itineraries.schedule')->post('/itineraries/schedule', \App\Http\Controllers\ScheduleItinerariesController::class);
Route::prefix('products')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldProductsController::class);
});
Route::name('expenses.price')->post('/expenses/price', \App\Http\Controllers\PriceExpensesController::class);
Route::prefix('assets')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignAssetsController::class);
});
Route::controller(\App\Http\Controllers\RankBranchesController::class)->group(function () {
    Route::post('/branches/rank', 'rankBranches');
});
Route::name('forecasts.reserve')->post('/forecasts/reserve', \App\Http\Controllers\ReserveForecastsController::class);
Route::match(['post'], '/kits/update', [\App\Http\Controllers\UpdateKitsController::class, 'updateKits']);
Route::match(['post'], '/seasons/confirm', [\App\Http\Controllers\ConfirmSeasonsController::class, 'confirmSeasons']);
Route::prefix('bookings')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyBookingsController::class);
});
Route::prefix('segments')->group(function () {
    Route::post('unlock/{id}', \App\Http\Controllers\UnlockSegmentsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\DetailShipmentsController::class)->group(function () {
    Route::post('/shipments/detail', 'detailShipments');
});
Route::controller(\App\Http\Controllers\ApproveSuppliersController::class)->group(function () {
    Route::post('/suppliers/approve', 'approveSuppliers');
});
Route::match(['post'], '/transfers/reassign', [\App\Http\Controllers\ReassignTransfersController::class, 'reassignTransfers']);
Route::match(['post'], '/agreements/suspend', [\App\Http\Controllers\SuspendAgreementsController::class, 'suspendAgreements']);
Route::prefix('vendors')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVendorsController::class);
});
Route::match(['post'], '/discounts/extend', [\App\Http\Controllers\ExtendDiscountsController::class, 'extendDiscounts']);
Route::name('shifts.approve')->post('/shifts/approve', \App\Http\Controllers\ApproveShiftsController::class);
Route::prefix('grants')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendGrantsController::class);
});
Route::controller(\App\Http\Controllers\PriceDepositsController::class)->group(function () {
    Route::post('/deposits/price/{id}', 'priceDeposits')->where('id', '.*');
});
Route::match(['post'], '/grants/prioritize', [\App\Http\Controllers\PrioritizeGrantsController::class, 'prioritizeGrants']);
Route::controller(\App\Http\Controllers\SuspendPatientsController::class)->group(function () {
    Route::post('/patients/suspend', 'suspendPatients');
});
Route::match(['post'], '/rentals/cancel', [\App\Http\Controllers\CancelRentalsController::class, 'cancelRentals']);
Route::name('kits.plan')->post('/kits/plan', \App\Http\Controllers\PlanKitsController::class);
Route::match(['post'], '/assets/reschedule/{id}', [\App\Http\Controllers\RescheduleAssetsController::class, 'rescheduleAssets'])->where('id', '.*');
Route::controller(\App\Http\Controllers\LockFleetsController::class)->group(function () {
    Route::post('/fleets/lock', 'lockFleets');
});
Route::controller(\App\Http\Controllers\ApproveSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/approve', 'approveSubscriptions');
});
Route::match(['post'], '/returns/settle', [\App\Http\Controllers\SettleReturnsController::class, 'settleReturns']);
Route::match(['post'], '/leads/pin/{id}', [\App\Http\Controllers\PinLeadsController::class, 'pinLeads'])->where('id', '.*');
Route::match(['post'], '/courses/confirm', [\App\Http\Controllers\ConfirmCoursesController::class, 'confirmCourses']);
Route::name('shifts.estimate')->post('/shifts/estimate', \App\Http\Controllers\EstimateShiftsController::class);
Route::name('benefits.prioritize')->post('/benefits/prioritize', \App\Http\Controllers\PrioritizeBenefitsController::class);
Route::match(['post'], '/agreements/assign', [\App\Http\Controllers\AssignAgreementsController::class, 'assignAgreements']);
Route::prefix('accounts')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewAccountsController::class);
});
Route::controller(\App\Http\Controllers\ReserveExpensesController::class)->group(function () {
    Route::post('/expenses/reserve', 'reserveExpenses');
});
Route::match(['post'], '/loans/transfer', [\App\Http\Controllers\TransferLoansController::class, 'transferLoans']);
Route::name('payouts.tally')->post('/payouts/tally', \App\Http\Controllers\TallyPayoutsController::class);
Route::controller(\App\Http\Controllers\ResumeSuppliersController::class)->group(function () {
    Route::post('/suppliers/resume', 'resumeSuppliers');
});
Route::controller(\App\Http\Controllers\LockEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/lock', 'lockEnrollments');
});
Route::controller(\App\Http\Controllers\PlanPrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/plan', 'planPrescriptions');
});
Route::prefix('vehicles')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseVehiclesController::class);
});
Route::match(['post'], '/reviews/merge', [\App\Http\Controllers\MergeReviewsController::class, 'mergeReviews']);
Route::controller(\App\Http\Controllers\ArchivePricesController::class)->group(function () {
    Route::post('/prices/archive', 'archivePrices');
});
Route::match(['post'], '/invoices/batch', [\App\Http\Controllers\BatchInvoicesController::class, 'batchInvoices']);
Route::prefix('dispatches')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateDispatchesController::class);
});
Route::name('shifts.notify')->post('/shifts/notify', \App\Http\Controllers\NotifyShiftsController::class);
Route::controller(\App\Http\Controllers\HoldEstimatesController::class)->group(function () {
    Route::post('/estimates/hold', 'holdEstimates');
});
Route::name('portfolios.suspend')->post('/portfolios/suspend', \App\Http\Controllers\SuspendPortfoliosController::class);
Route::prefix('addresses')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldAddressesController::class);
});
Route::name('budgets.suspend')->post('/budgets/suspend', \App\Http\Controllers\SuspendBudgetsController::class);
Route::prefix('timesheets')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockTimesheetsController::class);
});
Route::controller(\App\Http\Controllers\FinalizeRatingsController::class)->group(function () {
    Route::post('/ratings/finalize', 'finalizeRatings');
});
Route::prefix('segments')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockSegmentsController::class);
});
Route::controller(\App\Http\Controllers\SummarizeReviewsController::class)->group(function () {
    Route::post('/reviews/summarize', 'summarizeReviews');
});
Route::match(['post'], '/purchases/estimate', [\App\Http\Controllers\EstimatePurchasesController::class, 'estimatePurchases']);
Route::prefix('promotions')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizePromotionsController::class);
});
Route::name('devices.resume')->post('/devices/resume/{id}', \App\Http\Controllers\ResumeDevicesController::class)->where('id', '.*');
Route::match(['post'], '/discounts/reserve', [\App\Http\Controllers\ReserveDiscountsController::class, 'reserveDiscounts']);
Route::match(['post'], '/proposals/create', [\App\Http\Controllers\CreateProposalsController::class, 'createProposals']);
Route::prefix('shipments')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyShipmentsController::class);
});
Route::match(['post'], '/locations/price', [\App\Http\Controllers\PriceLocationsController::class, 'priceLocations']);
Route::name('orders.transfer')->post('/orders/transfer', \App\Http\Controllers\TransferOrdersController::class);
Route::name('segments.submit')->post('/segments/submit', \App\Http\Controllers\SubmitSegmentsController::class);
Route::name('products.show')->post('/products/show', \App\Http\Controllers\ShowProductsController::class);
Route::match(['post'], '/suppliers/transfer', [\App\Http\Controllers\TransferSuppliersController::class, 'transferSuppliers']);
Route::controller(\App\Http\Controllers\SubmitProjectsController::class)->group(function () {
    Route::post('/projects/submit', 'submitProjects');
});
Route::controller(\App\Http\Controllers\ResumeProjectsController::class)->group(function () {
    Route::post('/projects/resume', 'resumeProjects');
});
Route::match(['post'], '/tasks/pin', [\App\Http\Controllers\PinTasksController::class, 'pinTasks']);
Route::prefix('teams')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeTeamsController::class);
});
Route::name('batches.reopen')->post('/batches/reopen', \App\Http\Controllers\ReopenBatchesController::class);
Route::name('branches.resume')->post('/branches/resume', \App\Http\Controllers\ResumeBranchesController::class);
Route::controller(\App\Http\Controllers\PriceAgreementsController::class)->group(function () {
    Route::post('/agreements/price', 'priceAgreements');
});
Route::name('vendors.create')->post('/vendors/create', \App\Http\Controllers\CreateVendorsController::class);
Route::controller(\App\Http\Controllers\UpdateDiscountsController::class)->group(function () {
    Route::post('/discounts/update', 'updateDiscounts');
});
Route::match(['post'], '/timesheets/unlock', [\App\Http\Controllers\UnlockTimesheetsController::class, 'unlockTimesheets']);
Route::match(['post'], '/contacts/activate/{id}', [\App\Http\Controllers\ActivateContactsController::class, 'activateContacts'])->where('id', '.*');
Route::match(['post'], '/fleets/notify/{id}', [\App\Http\Controllers\NotifyFleetsController::class, 'notifyFleets'])->where('id', '.*');
Route::name('contacts.restore')->post('/contacts/restore', \App\Http\Controllers\RestoreContactsController::class);
Route::match(['post'], '/vouchers/assign', [\App\Http\Controllers\AssignVouchersController::class, 'assignVouchers']);
Route::name('departments.pin')->post('/departments/pin', \App\Http\Controllers\PinDepartmentsController::class);
Route::name('pickups.summarize')->post('/pickups/summarize', \App\Http\Controllers\SummarizePickupsController::class);
Route::prefix('pledges')->group(function () {
    Route::post('pin/{id}', \App\Http\Controllers\PinPledgesController::class)->where('id', '.*');
});
Route::match(['post'], '/teams/hold', [\App\Http\Controllers\HoldTeamsController::class, 'holdTeams']);
Route::prefix('courses')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackCoursesController::class);
});
Route::name('appointments.plan')->post('/appointments/plan', \App\Http\Controllers\PlanAppointmentsController::class);
Route::controller(\App\Http\Controllers\PinDonationsController::class)->group(function () {
    Route::post('/donations/pin', 'pinDonations');
});
Route::match(['post'], '/drivers/update', [\App\Http\Controllers\UpdateDriversController::class, 'updateDrivers']);
Route::controller(\App\Http\Controllers\ActivateWarrantiesController::class)->group(function () {
    Route::post('/warranties/activate', 'activateWarranties');
});
Route::prefix('segments')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailSegmentsController::class);
});
Route::controller(\App\Http\Controllers\PlanEstimatesController::class)->group(function () {
    Route::post('/estimates/plan', 'planEstimates');
});
Route::name('events.list')->post('/events/list', \App\Http\Controllers\ListEventsController::class);
Route::controller(\App\Http\Controllers\PauseRentalsController::class)->group(function () {
    Route::post('/rentals/pause', 'pauseRentals');
});
Route::match(['post'], '/batches/reconcile', [\App\Http\Controllers\ReconcileBatchesController::class, 'reconcileBatches']);
Route::match(['post'], '/discounts/reassign', [\App\Http\Controllers\ReassignDiscountsController::class, 'reassignDiscounts']);
Route::name('rewards.merge')->post('/rewards/merge', \App\Http\Controllers\MergeRewardsController::class);
Route::controller(\App\Http\Controllers\ReviewJobsController::class)->group(function () {
    Route::post('/jobs/review', 'reviewJobs');
});
Route::controller(\App\Http\Controllers\NotifySuppliersController::class)->group(function () {
    Route::post('/suppliers/notify', 'notifySuppliers');
});
Route::match(['post'], '/addresses/update', [\App\Http\Controllers\UpdateAddressesController::class, 'updateAddresses']);
Route::prefix('prescriptions')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\ReschedulePrescriptionsController::class);
});
Route::match(['post'], '/milestones/reopen', [\App\Http\Controllers\ReopenMilestonesController::class, 'reopenMilestones']);
Route::name('categories.hold')->post('/categories/hold', \App\Http\Controllers\HoldCategoriesController::class);
Route::controller(\App\Http\Controllers\CreateLeadsController::class)->group(function () {
    Route::post('/leads/create/{id}', 'createLeads')->where('id', '.*');
});
Route::name('lessons.suspend')->post('/lessons/suspend', \App\Http\Controllers\SuspendLessonsController::class);
Route::prefix('wishlists')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceWishlistsController::class);
});
Route::name('contracts.split')->post('/contracts/split', \App\Http\Controllers\SplitContractsController::class);
Route::prefix('coupons')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelCouponsController::class);
});
Route::controller(\App\Http\Controllers\SplitBookingsController::class)->group(function () {
    Route::post('/bookings/split', 'splitBookings');
});
Route::prefix('credits')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchCreditsController::class);
});
Route::name('rentals.resume')->post('/rentals/resume', \App\Http\Controllers\ResumeRentalsController::class);
Route::prefix('trainings')->group(function () {
    Route::post('list', \App\Http\Controllers\ListTrainingsController::class);
});
Route::controller(\App\Http\Controllers\SettleCartsController::class)->group(function () {
    Route::post('/carts/settle', 'settleCarts');
});
Route::controller(\App\Http\Controllers\ArchiveClinicsController::class)->group(function () {
    Route::post('/clinics/archive', 'archiveClinics');
});
Route::prefix('contracts')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateContractsController::class);
});
Route::controller(\App\Http\Controllers\PrioritizePurchasesController::class)->group(function () {
    Route::post('/purchases/prioritize', 'prioritizePurchases');
});
Route::match(['post'], '/visits/archive', [\App\Http\Controllers\ArchiveVisitsController::class, 'archiveVisits']);
Route::prefix('articles')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveArticlesController::class);
});
Route::controller(\App\Http\Controllers\RankTimesheetsController::class)->group(function () {
    Route::post('/timesheets/rank', 'rankTimesheets');
});
Route::name('rosters.price')->post('/rosters/price', \App\Http\Controllers\PriceRostersController::class);
Route::name('workorders.assign')->post('/workorders/assign', \App\Http\Controllers\AssignWorkordersController::class);
Route::prefix('enrollments')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitEnrollmentsController::class);
});
Route::controller(\App\Http\Controllers\MergeAssetsController::class)->group(function () {
    Route::post('/assets/merge', 'mergeAssets');
});
Route::prefix('donations')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockDonationsController::class);
});
Route::prefix('carts')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateCartsController::class);
});
Route::name('leases.prioritize')->post('/leases/prioritize', \App\Http\Controllers\PrioritizeLeasesController::class);
Route::prefix('subscriptions')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankSubscriptionsController::class);
});
Route::name('receipts.lock')->post('/receipts/lock', \App\Http\Controllers\LockReceiptsController::class);
Route::prefix('shipments')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockShipmentsController::class);
});
Route::name('categories.estimate')->post('/categories/estimate', \App\Http\Controllers\EstimateCategoriesController::class);
Route::prefix('timesheets')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleTimesheetsController::class);
});
Route::controller(\App\Http\Controllers\FinalizeAllocationsController::class)->group(function () {
    Route::post('/allocations/finalize', 'finalizeAllocations');
});
Route::prefix('suppliers')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateSuppliersController::class);
});
Route::name('locations.update')->post('/locations/update', \App\Http\Controllers\UpdateLocationsController::class);
Route::match(['post'], '/venues/transfer', [\App\Http\Controllers\TransferVenuesController::class, 'transferVenues']);
Route::controller(\App\Http\Controllers\LockPrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/lock', 'lockPrescriptions');
});
Route::name('estimates.batch')->post('/estimates/batch', \App\Http\Controllers\BatchEstimatesController::class);
Route::name('agreements.reopen')->post('/agreements/reopen', \App\Http\Controllers\ReopenAgreementsController::class);
Route::match(['post'], '/appointments/activate', [\App\Http\Controllers\ActivateAppointmentsController::class, 'activateAppointments']);
Route::controller(\App\Http\Controllers\TrackRegistrationsController::class)->group(function () {
    Route::post('/registrations/track', 'trackRegistrations');
});
Route::name('branches.detail')->post('/branches/detail', \App\Http\Controllers\DetailBranchesController::class);
Route::match(['post'], '/trips/tally', [\App\Http\Controllers\TallyTripsController::class, 'tallyTrips']);
Route::name('bids.publish')->post('/bids/publish', \App\Http\Controllers\PublishBidsController::class);
Route::name('shifts.extend')->post('/shifts/extend', \App\Http\Controllers\ExtendShiftsController::class);
Route::match(['post'], '/venues/reschedule', [\App\Http\Controllers\RescheduleVenuesController::class, 'rescheduleVenues']);
Route::prefix('donations')->group(function () {
    Route::post('approve/{id}', \App\Http\Controllers\ApproveDonationsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ActivateClinicsController::class)->group(function () {
    Route::post('/clinics/activate', 'activateClinics');
});
Route::prefix('suppliers')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleSuppliersController::class);
});
Route::match(['post'], '/inspections/schedule', [\App\Http\Controllers\ScheduleInspectionsController::class, 'scheduleInspections']);
Route::name('events.merge')->post('/events/merge', \App\Http\Controllers\MergeEventsController::class);
Route::controller(\App\Http\Controllers\LockArticlesController::class)->group(function () {
    Route::post('/articles/lock', 'lockArticles');
});
Route::prefix('lots')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishLotsController::class);
});
Route::prefix('articles')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldArticlesController::class);
});
Route::name('deposits.transfer')->post('/deposits/transfer', \App\Http\Controllers\TransferDepositsController::class);
Route::match(['post'], '/enrollments/price', [\App\Http\Controllers\PriceEnrollmentsController::class, 'priceEnrollments']);
Route::controller(\App\Http\Controllers\ConfirmWishlistsController::class)->group(function () {
    Route::post('/wishlists/confirm', 'confirmWishlists');
});
Route::controller(\App\Http\Controllers\ArchiveDonationsController::class)->group(function () {
    Route::post('/donations/archive', 'archiveDonations');
});
Route::controller(\App\Http\Controllers\ActivateBalancesController::class)->group(function () {
    Route::post('/balances/activate', 'activateBalances');
});
Route::prefix('partners')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergePartnersController::class);
});
Route::name('positions.update')->post('/positions/update', \App\Http\Controllers\UpdatePositionsController::class);
Route::controller(\App\Http\Controllers\DuplicateContractsController::class)->group(function () {
    Route::post('/contracts/duplicate', 'duplicateContracts');
});
Route::prefix('shifts')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowShiftsController::class);
});
Route::prefix('shifts')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailShiftsController::class);
});
Route::name('packages.schedule')->post('/packages/schedule', \App\Http\Controllers\SchedulePackagesController::class);
Route::controller(\App\Http\Controllers\NotifyAgreementsController::class)->group(function () {
    Route::post('/agreements/notify', 'notifyAgreements');
});
Route::controller(\App\Http\Controllers\ReschedulePatientsController::class)->group(function () {
    Route::post('/patients/reschedule', 'reschedulePatients');
});
Route::name('coupons.unlock')->post('/coupons/unlock', \App\Http\Controllers\UnlockCouponsController::class);
Route::name('vehicles.approve')->post('/vehicles/approve', \App\Http\Controllers\ApproveVehiclesController::class);
Route::controller(\App\Http\Controllers\PinContactsController::class)->group(function () {
    Route::post('/contacts/pin', 'pinContacts');
});
Route::controller(\App\Http\Controllers\UpdateBranchesController::class)->group(function () {
    Route::post('/branches/update/{id}', 'updateBranches')->where('id', '.*');
});
Route::name('addresses.finalize')->post('/addresses/finalize', \App\Http\Controllers\FinalizeAddressesController::class);
Route::match(['post'], '/inspections/extend', [\App\Http\Controllers\ExtendInspectionsController::class, 'extendInspections']);
Route::name('products.pin')->post('/products/pin', \App\Http\Controllers\PinProductsController::class);
Route::controller(\App\Http\Controllers\TransferContractsController::class)->group(function () {
    Route::post('/contracts/transfer', 'transferContracts');
});
Route::name('programs.archive')->post('/programs/archive', \App\Http\Controllers\ArchiveProgramsController::class);
Route::match(['post'], '/surveys/detail', [\App\Http\Controllers\DetailSurveysController::class, 'detailSurveys']);
Route::match(['post'], '/orders/assign', [\App\Http\Controllers\AssignOrdersController::class, 'assignOrders']);
Route::controller(\App\Http\Controllers\ScheduleLeadsController::class)->group(function () {
    Route::post('/leads/schedule', 'scheduleLeads');
});
Route::prefix('categories')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewCategoriesController::class);
});
Route::controller(\App\Http\Controllers\ActivateSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/activate', 'activateSubscriptions');
});
Route::controller(\App\Http\Controllers\CancelMenusController::class)->group(function () {
    Route::post('/menus/cancel', 'cancelMenus');
});
Route::controller(\App\Http\Controllers\RestoreWishlistsController::class)->group(function () {
    Route::post('/wishlists/restore', 'restoreWishlists');
});
Route::match(['post'], '/returns/reserve', [\App\Http\Controllers\ReserveReturnsController::class, 'reserveReturns']);
Route::prefix('memberships')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeMembershipsController::class);
});
Route::name('articles.pause')->post('/articles/pause', \App\Http\Controllers\PauseArticlesController::class);
Route::prefix('stores')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreStoresController::class);
});
Route::prefix('installments')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchInstallmentsController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseCarriersController::class);
});
Route::controller(\App\Http\Controllers\CloseLeasesController::class)->group(function () {
    Route::post('/leases/close', 'closeLeases');
});
Route::name('invoices.unlock')->post('/invoices/unlock', \App\Http\Controllers\UnlockInvoicesController::class);
Route::name('products.merge')->post('/products/merge', \App\Http\Controllers\MergeProductsController::class);
Route::controller(\App\Http\Controllers\ArchiveAllocationsController::class)->group(function () {
    Route::post('/allocations/archive', 'archiveAllocations');
});
Route::name('carts.hold')->post('/carts/hold', \App\Http\Controllers\HoldCartsController::class);
Route::match(['post'], '/inspections/show', [\App\Http\Controllers\ShowInspectionsController::class, 'showInspections']);
Route::match(['post'], '/facilities/rate', [\App\Http\Controllers\RateFacilitiesController::class, 'rateFacilities']);
Route::name('reviews.archive')->post('/reviews/archive', \App\Http\Controllers\ArchiveReviewsController::class);
Route::prefix('payouts')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitPayoutsController::class);
});
Route::controller(\App\Http\Controllers\CloseBudgetsController::class)->group(function () {
    Route::post('/budgets/close', 'closeBudgets');
});
Route::prefix('leads')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyLeadsController::class);
});
Route::name('projects.activate')->post('/projects/activate', \App\Http\Controllers\ActivateProjectsController::class);
Route::match(['post'], '/receipts/transfer', [\App\Http\Controllers\TransferReceiptsController::class, 'transferReceipts']);
Route::prefix('wishlists')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateWishlistsController::class);
});
Route::prefix('bids')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeBidsController::class);
});
Route::prefix('tasks')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelTasksController::class);
});
Route::prefix('bids')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignBidsController::class);
});
Route::prefix('donations')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchDonationsController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseGrantsController::class);
});
Route::prefix('allocations')->group(function () {
    Route::post('extend/{id}', \App\Http\Controllers\ExtendAllocationsController::class)->where('id', '.*');
});
Route::match(['post'], '/benefits/activate', [\App\Http\Controllers\ActivateBenefitsController::class, 'activateBenefits']);
Route::name('locations.cancel')->post('/locations/cancel', \App\Http\Controllers\CancelLocationsController::class);
Route::match(['post'], '/subscriptions/assign', [\App\Http\Controllers\AssignSubscriptionsController::class, 'assignSubscriptions']);
Route::name('seasons.publish')->post('/seasons/publish', \App\Http\Controllers\PublishSeasonsController::class);
Route::controller(\App\Http\Controllers\RateReturnsController::class)->group(function () {
    Route::post('/returns/rate', 'rateReturns');
});
Route::name('segments.finalize')->post('/segments/finalize', \App\Http\Controllers\FinalizeSegmentsController::class);
Route::name('enrollments.cancel')->post('/enrollments/cancel', \App\Http\Controllers\CancelEnrollmentsController::class);
Route::controller(\App\Http\Controllers\ShowPurchasesController::class)->group(function () {
    Route::post('/purchases/show', 'showPurchases');
});
Route::match(['post'], '/categories/reschedule', [\App\Http\Controllers\RescheduleCategoriesController::class, 'rescheduleCategories']);
Route::name('customers.schedule')->post('/customers/schedule', \App\Http\Controllers\ScheduleCustomersController::class);
Route::match(['post'], '/ratings/reopen', [\App\Http\Controllers\ReopenRatingsController::class, 'reopenRatings']);
Route::controller(\App\Http\Controllers\SummarizePledgesController::class)->group(function () {
    Route::post('/pledges/summarize', 'summarizePledges');
});
Route::prefix('devices')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenDevicesController::class);
});
Route::match(['post'], '/channels/extend/{id}', [\App\Http\Controllers\ExtendChannelsController::class, 'extendChannels'])->where('id', '.*');
Route::name('memberships.notify')->post('/memberships/notify', \App\Http\Controllers\NotifyMembershipsController::class);
Route::name('rosters.plan')->post('/rosters/plan', \App\Http\Controllers\PlanRostersController::class);
Route::match(['post'], '/tasks/archive', [\App\Http\Controllers\ArchiveTasksController::class, 'archiveTasks']);
Route::controller(\App\Http\Controllers\ReopenContractsController::class)->group(function () {
    Route::post('/contracts/reopen', 'reopenContracts');
});
Route::controller(\App\Http\Controllers\NotifyEstimatesController::class)->group(function () {
    Route::post('/estimates/notify', 'notifyEstimates');
});
Route::name('courses.create')->post('/courses/create', \App\Http\Controllers\CreateCoursesController::class);
Route::controller(\App\Http\Controllers\PinKitsController::class)->group(function () {
    Route::post('/kits/pin/{id}', 'pinKits')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\CloseBookingsController::class)->group(function () {
    Route::post('/bookings/close/{id}', 'closeBookings')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ReviewRegistrationsController::class)->group(function () {
    Route::post('/registrations/review', 'reviewRegistrations');
});
Route::name('quotes.list')->post('/quotes/list', \App\Http\Controllers\ListQuotesController::class);
Route::prefix('installments')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowInstallmentsController::class);
});
Route::controller(\App\Http\Controllers\LockContractsController::class)->group(function () {
    Route::post('/contracts/lock', 'lockContracts');
});
Route::controller(\App\Http\Controllers\UnlockSurveysController::class)->group(function () {
    Route::post('/surveys/unlock', 'unlockSurveys');
});
Route::match(['post'], '/partners/unlock', [\App\Http\Controllers\UnlockPartnersController::class, 'unlockPartners']);
Route::controller(\App\Http\Controllers\TallyMilestonesController::class)->group(function () {
    Route::post('/milestones/tally', 'tallyMilestones');
});
Route::name('warranties.reserve')->post('/warranties/reserve', \App\Http\Controllers\ReserveWarrantiesController::class);
Route::controller(\App\Http\Controllers\TallyFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/tally/{id}', 'tallyFulfillments')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ReconcileTenantsController::class)->group(function () {
    Route::post('/tenants/reconcile', 'reconcileTenants');
});
Route::match(['post'], '/workorders/duplicate', [\App\Http\Controllers\DuplicateWorkordersController::class, 'duplicateWorkorders']);
Route::match(['post'], '/tenants/duplicate', [\App\Http\Controllers\DuplicateTenantsController::class, 'duplicateTenants']);
Route::controller(\App\Http\Controllers\CancelCollectionsController::class)->group(function () {
    Route::post('/collections/cancel', 'cancelCollections');
});
Route::name('coupons.extend')->post('/coupons/extend', \App\Http\Controllers\ExtendCouponsController::class);
Route::match(['post'], '/shifts/tally', [\App\Http\Controllers\TallyShiftsController::class, 'tallyShifts']);
Route::prefix('devices')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitDevicesController::class);
});
Route::controller(\App\Http\Controllers\PublishAssetsController::class)->group(function () {
    Route::post('/assets/publish', 'publishAssets');
});
Route::prefix('terms')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanTermsController::class);
});
Route::controller(\App\Http\Controllers\HoldTripsController::class)->group(function () {
    Route::post('/trips/hold', 'holdTrips');
});
Route::prefix('vehicles')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankVehiclesController::class);
});
Route::name('branches.reconcile')->post('/branches/reconcile', \App\Http\Controllers\ReconcileBranchesController::class);
Route::prefix('tenants')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmTenantsController::class);
});
Route::controller(\App\Http\Controllers\RankProgramsController::class)->group(function () {
    Route::post('/programs/rank', 'rankPrograms');
});
Route::match(['post'], '/guests/review', [\App\Http\Controllers\ReviewGuestsController::class, 'reviewGuests']);
Route::controller(\App\Http\Controllers\ExtendTransfersController::class)->group(function () {
    Route::post('/transfers/extend', 'extendTransfers');
});
Route::name('terms.assign')->post('/terms/assign', \App\Http\Controllers\AssignTermsController::class);
Route::match(['post'], '/deliveries/publish', [\App\Http\Controllers\PublishDeliveriesController::class, 'publishDeliveries']);
Route::prefix('kits')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitKitsController::class);
});
Route::match(['post'], '/collections/activate', [\App\Http\Controllers\ActivateCollectionsController::class, 'activateCollections']);
Route::match(['post'], '/invoices/rank', [\App\Http\Controllers\RankInvoicesController::class, 'rankInvoices']);
Route::match(['post'], '/tours/create', [\App\Http\Controllers\CreateToursController::class, 'createTours']);
Route::prefix('transfers')->group(function () {
    Route::post('finalize/{id}', \App\Http\Controllers\FinalizeTransfersController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\TallySurveysController::class)->group(function () {
    Route::post('/surveys/tally', 'tallySurveys');
});
Route::controller(\App\Http\Controllers\FinalizePurchasesController::class)->group(function () {
    Route::post('/purchases/finalize', 'finalizePurchases');
});
Route::controller(\App\Http\Controllers\SuspendInspectionsController::class)->group(function () {
    Route::post('/inspections/suspend', 'suspendInspections');
});
Route::name('receipts.pause')->post('/receipts/pause/{id}', \App\Http\Controllers\PauseReceiptsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\AssignSuppliersController::class)->group(function () {
    Route::post('/suppliers/assign', 'assignSuppliers');
});
Route::prefix('lessons')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishLessonsController::class);
});
Route::name('claims.assign')->post('/claims/assign', \App\Http\Controllers\AssignClaimsController::class);
Route::controller(\App\Http\Controllers\PublishVisitsController::class)->group(function () {
    Route::post('/visits/publish/{id}', 'publishVisits')->where('id', '.*');
});
Route::match(['post'], '/tasks/reconcile', [\App\Http\Controllers\ReconcileTasksController::class, 'reconcileTasks']);
Route::controller(\App\Http\Controllers\CancelCategoriesController::class)->group(function () {
    Route::post('/categories/cancel', 'cancelCategories');
});
Route::prefix('claims')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowClaimsController::class);
});
Route::name('lessons.plan')->post('/lessons/plan', \App\Http\Controllers\PlanLessonsController::class);
Route::name('benefits.hold')->post('/benefits/hold', \App\Http\Controllers\HoldBenefitsController::class);
Route::prefix('registrations')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendRegistrationsController::class);
});
Route::name('patients.merge')->post('/patients/merge', \App\Http\Controllers\MergePatientsController::class);
Route::name('carriers.archive')->post('/carriers/archive', \App\Http\Controllers\ArchiveCarriersController::class);
Route::match(['post'], '/returns/schedule', [\App\Http\Controllers\ScheduleReturnsController::class, 'scheduleReturns']);
Route::controller(\App\Http\Controllers\ActivateTransfersController::class)->group(function () {
    Route::post('/transfers/activate/{id}', 'activateTransfers')->where('id', '.*');
});
Route::prefix('addresses')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenAddressesController::class);
});
Route::name('ratings.split')->post('/ratings/split', \App\Http\Controllers\SplitRatingsController::class);
Route::match(['post'], '/memberships/reopen', [\App\Http\Controllers\ReopenMembershipsController::class, 'reopenMemberships']);
Route::match(['post'], '/projects/restore', [\App\Http\Controllers\RestoreProjectsController::class, 'restoreProjects']);
Route::prefix('teams')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenTeamsController::class);
});
Route::name('trips.activate')->post('/trips/activate', \App\Http\Controllers\ActivateTripsController::class);
Route::prefix('departments')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseDepartmentsController::class);
});
Route::name('grants.confirm')->post('/grants/confirm', \App\Http\Controllers\ConfirmGrantsController::class);
Route::controller(\App\Http\Controllers\SubmitVendorsController::class)->group(function () {
    Route::post('/vendors/submit', 'submitVendors');
});
Route::controller(\App\Http\Controllers\ShowPeriodsController::class)->group(function () {
    Route::post('/periods/show', 'showPeriods');
});
Route::controller(\App\Http\Controllers\ConfirmAddressesController::class)->group(function () {
    Route::post('/addresses/confirm', 'confirmAddresses');
});
Route::prefix('enrollments')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeEnrollmentsController::class);
});
Route::prefix('agreements')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateAgreementsController::class);
});
Route::controller(\App\Http\Controllers\ReviewVisitsController::class)->group(function () {
    Route::post('/visits/review', 'reviewVisits');
});
Route::name('departments.submit')->post('/departments/submit', \App\Http\Controllers\SubmitDepartmentsController::class);
Route::match(['post'], '/devices/hold', [\App\Http\Controllers\HoldDevicesController::class, 'holdDevices']);
Route::name('bids.tally')->post('/bids/tally', \App\Http\Controllers\TallyBidsController::class);
Route::name('drivers.finalize')->post('/drivers/finalize', \App\Http\Controllers\FinalizeDriversController::class);
Route::controller(\App\Http\Controllers\AssignReturnsController::class)->group(function () {
    Route::post('/returns/assign', 'assignReturns');
});
Route::match(['post'], '/discounts/track', [\App\Http\Controllers\TrackDiscountsController::class, 'trackDiscounts']);
Route::prefix('pledges')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPledgesController::class);
});
Route::name('customers.suspend')->post('/customers/suspend', \App\Http\Controllers\SuspendCustomersController::class);
Route::controller(\App\Http\Controllers\ArchiveAssetsController::class)->group(function () {
    Route::post('/assets/archive', 'archiveAssets');
});
Route::controller(\App\Http\Controllers\PauseVouchersController::class)->group(function () {
    Route::post('/vouchers/pause', 'pauseVouchers');
});
Route::controller(\App\Http\Controllers\SummarizeMilestonesController::class)->group(function () {
    Route::post('/milestones/summarize', 'summarizeMilestones');
});
Route::name('expenses.publish')->post('/expenses/publish', \App\Http\Controllers\PublishExpensesController::class);
Route::name('enrollments.confirm')->post('/enrollments/confirm', \App\Http\Controllers\ConfirmEnrollmentsController::class);
Route::controller(\App\Http\Controllers\RateAssetsController::class)->group(function () {
    Route::post('/assets/rate', 'rateAssets');
});
Route::name('reservations.cancel')->post('/reservations/cancel', \App\Http\Controllers\CancelReservationsController::class);
Route::prefix('purchases')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignPurchasesController::class);
});
Route::match(['post'], '/clinics/publish', [\App\Http\Controllers\PublishClinicsController::class, 'publishClinics']);
Route::match(['post'], '/tenants/settle', [\App\Http\Controllers\SettleTenantsController::class, 'settleTenants']);
Route::match(['post'], '/expenses/restore', [\App\Http\Controllers\RestoreExpensesController::class, 'restoreExpenses']);
Route::controller(\App\Http\Controllers\DuplicateReturnsController::class)->group(function () {
    Route::post('/returns/duplicate', 'duplicateReturns');
});
Route::match(['post'], '/lessons/lock', [\App\Http\Controllers\LockLessonsController::class, 'lockLessons']);
Route::name('inspections.notify')->post('/inspections/notify', \App\Http\Controllers\NotifyInspectionsController::class);
Route::match(['post'], '/itineraries/track', [\App\Http\Controllers\TrackItinerariesController::class, 'trackItineraries']);
Route::controller(\App\Http\Controllers\DuplicateSegmentsController::class)->group(function () {
    Route::post('/segments/duplicate', 'duplicateSegments');
});
Route::controller(\App\Http\Controllers\SubmitLoansController::class)->group(function () {
    Route::post('/loans/submit', 'submitLoans');
});
Route::controller(\App\Http\Controllers\ReopenPartnersController::class)->group(function () {
    Route::post('/partners/reopen', 'reopenPartners');
});
Route::name('leases.split')->post('/leases/split', \App\Http\Controllers\SplitLeasesController::class);
Route::name('benefits.finalize')->post('/benefits/finalize', \App\Http\Controllers\FinalizeBenefitsController::class);
Route::match(['post'], '/vendors/reschedule', [\App\Http\Controllers\RescheduleVendorsController::class, 'rescheduleVendors']);
Route::name('benefits.split')->post('/benefits/split', \App\Http\Controllers\SplitBenefitsController::class);
Route::prefix('stores')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinStoresController::class);
});
Route::match(['post'], '/parcels/show', [\App\Http\Controllers\ShowParcelsController::class, 'showParcels']);
Route::match(['post'], '/warehouses/reserve', [\App\Http\Controllers\ReserveWarehousesController::class, 'reserveWarehouses']);
Route::controller(\App\Http\Controllers\ExtendCategoriesController::class)->group(function () {
    Route::post('/categories/extend', 'extendCategories');
});
Route::name('carts.batch')->post('/carts/batch/{id}', \App\Http\Controllers\BatchCartsController::class)->where('id', '.*');
Route::name('assets.update')->post('/assets/update', \App\Http\Controllers\UpdateAssetsController::class);
Route::name('portfolios.close')->post('/portfolios/close', \App\Http\Controllers\ClosePortfoliosController::class);
Route::name('accounts.pause')->post('/accounts/pause', \App\Http\Controllers\PauseAccountsController::class);
Route::match(['post'], '/courses/archive', [\App\Http\Controllers\ArchiveCoursesController::class, 'archiveCourses']);
Route::controller(\App\Http\Controllers\ReserveRostersController::class)->group(function () {
    Route::post('/rosters/reserve', 'reserveRosters');
});
Route::name('categories.close')->post('/categories/close', \App\Http\Controllers\CloseCategoriesController::class);
Route::match(['post'], '/categories/notify', [\App\Http\Controllers\NotifyCategoriesController::class, 'notifyCategories']);
Route::prefix('assets')->group(function () {
    Route::post('finalize/{id}', \App\Http\Controllers\FinalizeAssetsController::class)->where('id', '.*');
});
Route::name('projects.update')->post('/projects/update', \App\Http\Controllers\UpdateProjectsController::class);
Route::prefix('carts')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseCartsController::class);
});
Route::name('promotions.create')->post('/promotions/create', \App\Http\Controllers\CreatePromotionsController::class);
Route::name('leads.archive')->post('/leads/archive/{id}', \App\Http\Controllers\ArchiveLeadsController::class)->where('id', '.*');
Route::match(['post'], '/segments/extend/{id}', [\App\Http\Controllers\ExtendSegmentsController::class, 'extendSegments'])->where('id', '.*');
Route::name('warehouses.review')->post('/warehouses/review', \App\Http\Controllers\ReviewWarehousesController::class);
Route::match(['post'], '/invoices/tally', [\App\Http\Controllers\TallyInvoicesController::class, 'tallyInvoices']);
Route::name('bookings.reassign')->post('/bookings/reassign', \App\Http\Controllers\ReassignBookingsController::class);
Route::match(['post'], '/listings/transfer', [\App\Http\Controllers\TransferListingsController::class, 'transferListings']);
Route::match(['post'], '/tickets/schedule/{id}', [\App\Http\Controllers\ScheduleTicketsController::class, 'scheduleTickets'])->where('id', '.*');
Route::prefix('jobs')->group(function () {
    Route::post('list', \App\Http\Controllers\ListJobsController::class);
});
Route::match(['post'], '/donations/cancel', [\App\Http\Controllers\CancelDonationsController::class, 'cancelDonations']);
Route::match(['post'], '/vehicles/reconcile', [\App\Http\Controllers\ReconcileVehiclesController::class, 'reconcileVehicles']);
Route::match(['post'], '/guests/approve', [\App\Http\Controllers\ApproveGuestsController::class, 'approveGuests']);
Route::controller(\App\Http\Controllers\SuspendCarriersController::class)->group(function () {
    Route::post('/carriers/suspend', 'suspendCarriers');
});
Route::prefix('allocations')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankAllocationsController::class);
});
Route::controller(\App\Http\Controllers\NotifyAllocationsController::class)->group(function () {
    Route::post('/allocations/notify', 'notifyAllocations');
});
Route::name('seasons.unlock')->post('/seasons/unlock', \App\Http\Controllers\UnlockSeasonsController::class);
Route::controller(\App\Http\Controllers\PublishDevicesController::class)->group(function () {
    Route::post('/devices/publish', 'publishDevices');
});
Route::prefix('badges')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignBadgesController::class);
});
Route::name('terms.cancel')->post('/terms/cancel', \App\Http\Controllers\CancelTermsController::class);
Route::match(['post'], '/lots/notify', [\App\Http\Controllers\NotifyLotsController::class, 'notifyLots']);
Route::name('payouts.finalize')->post('/payouts/finalize', \App\Http\Controllers\FinalizePayoutsController::class);
Route::controller(\App\Http\Controllers\SplitChannelsController::class)->group(function () {
    Route::post('/channels/split', 'splitChannels');
});
Route::match(['post'], '/kits/assign', [\App\Http\Controllers\AssignKitsController::class, 'assignKits']);
Route::prefix('venues')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVenuesController::class);
});
Route::match(['post'], '/positions/unlock/{id}', [\App\Http\Controllers\UnlockPositionsController::class, 'unlockPositions'])->where('id', '.*');
Route::name('departments.plan')->post('/departments/plan', \App\Http\Controllers\PlanDepartmentsController::class);
Route::prefix('quotes')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleQuotesController::class);
});
Route::match(['post'], '/tours/cancel', [\App\Http\Controllers\CancelToursController::class, 'cancelTours']);
Route::match(['post'], '/segments/update', [\App\Http\Controllers\UpdateSegmentsController::class, 'updateSegments']);
Route::name('channels.finalize')->post('/channels/finalize', \App\Http\Controllers\FinalizeChannelsController::class);
Route::controller(\App\Http\Controllers\CloseLotsController::class)->group(function () {
    Route::post('/lots/close', 'closeLots');
});
Route::match(['post'], '/guests/pin', [\App\Http\Controllers\PinGuestsController::class, 'pinGuests']);
Route::match(['post'], '/periods/reassign', [\App\Http\Controllers\ReassignPeriodsController::class, 'reassignPeriods']);
Route::controller(\App\Http\Controllers\ReopenMenusController::class)->group(function () {
    Route::post('/menus/reopen', 'reopenMenus');
});
Route::controller(\App\Http\Controllers\LockExpensesController::class)->group(function () {
    Route::post('/expenses/lock', 'lockExpenses');
});
Route::controller(\App\Http\Controllers\RescheduleDepositsController::class)->group(function () {
    Route::post('/deposits/reschedule', 'rescheduleDeposits');
});
Route::controller(\App\Http\Controllers\PrioritizeOrdersController::class)->group(function () {
    Route::post('/orders/prioritize', 'prioritizeOrders');
});
Route::name('installments.pause')->post('/installments/pause', \App\Http\Controllers\PauseInstallmentsController::class);
Route::controller(\App\Http\Controllers\ReopenEventsController::class)->group(function () {
    Route::post('/events/reopen', 'reopenEvents');
});
Route::controller(\App\Http\Controllers\PublishBranchesController::class)->group(function () {
    Route::post('/branches/publish/{id}', 'publishBranches')->where('id', '.*');
});
Route::name('discounts.archive')->post('/discounts/archive', \App\Http\Controllers\ArchiveDiscountsController::class);
Route::prefix('customers')->group(function () {
    Route::post('list', \App\Http\Controllers\ListCustomersController::class);
});
Route::match(['post'], '/products/rate', [\App\Http\Controllers\RateProductsController::class, 'rateProducts']);
Route::controller(\App\Http\Controllers\SettleDispatchesController::class)->group(function () {
    Route::post('/dispatches/settle', 'settleDispatches');
});
Route::match(['post'], '/reviews/cancel', [\App\Http\Controllers\CancelReviewsController::class, 'cancelReviews']);
Route::match(['post'], '/contacts/detail', [\App\Http\Controllers\DetailContactsController::class, 'detailContacts']);
Route::match(['post'], '/venues/suspend', [\App\Http\Controllers\SuspendVenuesController::class, 'suspendVenues']);
Route::controller(\App\Http\Controllers\RestorePatientsController::class)->group(function () {
    Route::post('/patients/restore', 'restorePatients');
});
Route::controller(\App\Http\Controllers\ApproveExpensesController::class)->group(function () {
    Route::post('/expenses/approve', 'approveExpenses');
});
Route::match(['post'], '/orders/unlock', [\App\Http\Controllers\UnlockOrdersController::class, 'unlockOrders']);
Route::match(['post'], '/agreements/activate', [\App\Http\Controllers\ActivateAgreementsController::class, 'activateAgreements']);
Route::name('trainings.split')->post('/trainings/split/{id}', \App\Http\Controllers\SplitTrainingsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\ResumeAllocationsController::class)->group(function () {
    Route::post('/allocations/resume', 'resumeAllocations');
});
Route::prefix('units')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeUnitsController::class);
});
Route::controller(\App\Http\Controllers\RateRefundsController::class)->group(function () {
    Route::post('/refunds/rate', 'rateRefunds');
});
Route::controller(\App\Http\Controllers\UnlockCoursesController::class)->group(function () {
    Route::post('/courses/unlock/{id}', 'unlockCourses')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\TrackCreditsController::class)->group(function () {
    Route::post('/credits/track', 'trackCredits');
});
Route::match(['post'], '/prescriptions/cancel/{id}', [\App\Http\Controllers\CancelPrescriptionsController::class, 'cancelPrescriptions'])->where('id', '.*');
Route::prefix('leads')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleLeadsController::class);
});
Route::controller(\App\Http\Controllers\MergeAddressesController::class)->group(function () {
    Route::post('/addresses/merge', 'mergeAddresses');
});
Route::prefix('wishlists')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyWishlistsController::class);
});
Route::controller(\App\Http\Controllers\ShowLessonsController::class)->group(function () {
    Route::post('/lessons/show', 'showLessons');
});
Route::prefix('warranties')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileWarrantiesController::class);
});
Route::prefix('terms')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateTermsController::class);
});
Route::prefix('receipts')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockReceiptsController::class);
});
Route::match(['post'], '/reviews/duplicate', [\App\Http\Controllers\DuplicateReviewsController::class, 'duplicateReviews']);
Route::name('balances.settle')->post('/balances/settle', \App\Http\Controllers\SettleBalancesController::class);
Route::controller(\App\Http\Controllers\PublishParcelsController::class)->group(function () {
    Route::post('/parcels/publish', 'publishParcels');
});
Route::controller(\App\Http\Controllers\ScheduleCreditsController::class)->group(function () {
    Route::post('/credits/schedule', 'scheduleCredits');
});
Route::prefix('products')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateProductsController::class);
});
Route::name('locations.batch')->post('/locations/batch', \App\Http\Controllers\BatchLocationsController::class);
Route::prefix('tours')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeToursController::class);
});
Route::name('categories.submit')->post('/categories/submit', \App\Http\Controllers\SubmitCategoriesController::class);
Route::prefix('budgets')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateBudgetsController::class);
});
Route::prefix('ratings')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmRatingsController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankGrantsController::class);
});
Route::prefix('balances')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignBalancesController::class);
});
Route::controller(\App\Http\Controllers\AssignBenefitsController::class)->group(function () {
    Route::post('/benefits/assign', 'assignBenefits');
});
Route::match(['post'], '/balances/confirm', [\App\Http\Controllers\ConfirmBalancesController::class, 'confirmBalances']);
Route::name('subscriptions.resume')->post('/subscriptions/resume', \App\Http\Controllers\ResumeSubscriptionsController::class);
Route::name('pledges.show')->post('/pledges/show', \App\Http\Controllers\ShowPledgesController::class);
Route::name('bids.price')->post('/bids/price/{id}', \App\Http\Controllers\PriceBidsController::class)->where('id', '.*');
Route::prefix('forecasts')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeForecastsController::class);
});
Route::prefix('expenses')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelExpensesController::class);
});
Route::name('trainings.archive')->post('/trainings/archive', \App\Http\Controllers\ArchiveTrainingsController::class);
Route::controller(\App\Http\Controllers\ReconcileCoursesController::class)->group(function () {
    Route::post('/courses/reconcile', 'reconcileCourses');
});
Route::controller(\App\Http\Controllers\CloseReceiptsController::class)->group(function () {
    Route::post('/receipts/close', 'closeReceipts');
});
Route::controller(\App\Http\Controllers\TransferDispatchesController::class)->group(function () {
    Route::post('/dispatches/transfer', 'transferDispatches');
});
Route::prefix('rosters')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitRostersController::class);
});
Route::name('tasks.price')->post('/tasks/price', \App\Http\Controllers\PriceTasksController::class);
Route::match(['post'], '/lots/reserve', [\App\Http\Controllers\ReserveLotsController::class, 'reserveLots']);
Route::name('packages.list')->post('/packages/list', \App\Http\Controllers\ListPackagesController::class);
Route::name('allocations.settle')->post('/allocations/settle', \App\Http\Controllers\SettleAllocationsController::class);
Route::name('orders.lock')->post('/orders/lock', \App\Http\Controllers\LockOrdersController::class);
Route::name('itineraries.create')->post('/itineraries/create', \App\Http\Controllers\CreateItinerariesController::class);
Route::controller(\App\Http\Controllers\PrioritizeBookingsController::class)->group(function () {
    Route::post('/bookings/prioritize', 'prioritizeBookings');
});
Route::prefix('departments')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileDepartmentsController::class);
});
Route::name('patients.unlock')->post('/patients/unlock', \App\Http\Controllers\UnlockPatientsController::class);
Route::match(['post'], '/tasks/finalize', [\App\Http\Controllers\FinalizeTasksController::class, 'finalizeTasks']);
Route::name('bids.lock')->post('/bids/lock', \App\Http\Controllers\LockBidsController::class);
Route::controller(\App\Http\Controllers\CreateShiftsController::class)->group(function () {
    Route::post('/shifts/create', 'createShifts');
});
Route::name('segments.reserve')->post('/segments/reserve', \App\Http\Controllers\ReserveSegmentsController::class);
Route::match(['post'], '/leases/reschedule', [\App\Http\Controllers\RescheduleLeasesController::class, 'rescheduleLeases']);
Route::name('contracts.archive')->post('/contracts/archive', \App\Http\Controllers\ArchiveContractsController::class);
Route::name('lots.reopen')->post('/lots/reopen/{id}', \App\Http\Controllers\ReopenLotsController::class)->where('id', '.*');
Route::match(['post'], '/drivers/detail', [\App\Http\Controllers\DetailDriversController::class, 'detailDrivers']);
Route::prefix('registrations')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateRegistrationsController::class);
});
Route::match(['post'], '/products/transfer', [\App\Http\Controllers\TransferProductsController::class, 'transferProducts']);
Route::prefix('contacts')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveContactsController::class);
});
Route::name('enrollments.pin')->post('/enrollments/pin', \App\Http\Controllers\PinEnrollmentsController::class);
Route::controller(\App\Http\Controllers\NotifyEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/notify', 'notifyEnrollments');
});
Route::name('contracts.restore')->post('/contracts/restore/{id}', \App\Http\Controllers\RestoreContractsController::class)->where('id', '.*');
Route::prefix('timesheets')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateTimesheetsController::class);
});
Route::prefix('promotions')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdatePromotionsController::class);
});
Route::match(['post'], '/channels/price', [\App\Http\Controllers\PriceChannelsController::class, 'priceChannels']);
Route::match(['post'], '/tours/notify', [\App\Http\Controllers\NotifyToursController::class, 'notifyTours']);
Route::name('channels.approve')->post('/channels/approve', \App\Http\Controllers\ApproveChannelsController::class);
Route::controller(\App\Http\Controllers\TallyAccountsController::class)->group(function () {
    Route::post('/accounts/tally', 'tallyAccounts');
});
Route::controller(\App\Http\Controllers\UnlockRefundsController::class)->group(function () {
    Route::post('/refunds/unlock', 'unlockRefunds');
});
Route::controller(\App\Http\Controllers\TransferSurveysController::class)->group(function () {
    Route::post('/surveys/transfer', 'transferSurveys');
});
Route::name('programs.reschedule')->post('/programs/reschedule', \App\Http\Controllers\RescheduleProgramsController::class);
Route::controller(\App\Http\Controllers\RateLocationsController::class)->group(function () {
    Route::post('/locations/rate', 'rateLocations');
});
Route::name('devices.submit')->post('/devices/submit', \App\Http\Controllers\SubmitDevicesController::class);
Route::prefix('grants')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockGrantsController::class);
});
Route::name('branches.list')->post('/branches/list', \App\Http\Controllers\ListBranchesController::class);
Route::controller(\App\Http\Controllers\SubmitBookingsController::class)->group(function () {
    Route::post('/bookings/submit', 'submitBookings');
});
Route::controller(\App\Http\Controllers\ArchiveAgreementsController::class)->group(function () {
    Route::post('/agreements/archive/{id}', 'archiveAgreements')->where('id', '.*');
});
Route::prefix('donations')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDonationsController::class);
});
Route::match(['post'], '/branches/finalize', [\App\Http\Controllers\FinalizeBranchesController::class, 'finalizeBranches']);
Route::prefix('rewards')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenRewardsController::class);
});
Route::match(['post'], '/units/detail', [\App\Http\Controllers\DetailUnitsController::class, 'detailUnits']);
Route::match(['post'], '/clinics/reschedule', [\App\Http\Controllers\RescheduleClinicsController::class, 'rescheduleClinics']);
Route::match(['post'], '/devices/unlock', [\App\Http\Controllers\UnlockDevicesController::class, 'unlockDevices']);
Route::name('rosters.create')->post('/rosters/create', \App\Http\Controllers\CreateRostersController::class);
Route::name('courses.restore')->post('/courses/restore', \App\Http\Controllers\RestoreCoursesController::class);
Route::prefix('subscriptions')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveSubscriptionsController::class);
});
Route::prefix('subscriptions')->group(function () {
    Route::post('prioritize/{id}', \App\Http\Controllers\PrioritizeSubscriptionsController::class)->where('id', '.*');
});
Route::name('refunds.estimate')->post('/refunds/estimate', \App\Http\Controllers\EstimateRefundsController::class);
Route::controller(\App\Http\Controllers\MergePromotionsController::class)->group(function () {
    Route::post('/promotions/merge/{id}', 'mergePromotions')->where('id', '.*');
});
Route::match(['post'], '/payouts/reassign', [\App\Http\Controllers\ReassignPayoutsController::class, 'reassignPayouts']);
Route::controller(\App\Http\Controllers\FinalizeVehiclesController::class)->group(function () {
    Route::post('/vehicles/finalize', 'finalizeVehicles');
});
Route::name('programs.cancel')->post('/programs/cancel', \App\Http\Controllers\CancelProgramsController::class);
Route::prefix('collections')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewCollectionsController::class);
});
Route::prefix('clinics')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailClinicsController::class);
});
Route::name('tenants.pin')->post('/tenants/pin', \App\Http\Controllers\PinTenantsController::class);
Route::controller(\App\Http\Controllers\TrackPeriodsController::class)->group(function () {
    Route::post('/periods/track', 'trackPeriods');
});
Route::controller(\App\Http\Controllers\HoldPlansController::class)->group(function () {
    Route::post('/plans/hold', 'holdPlans');
});
Route::match(['post'], '/benefits/update', [\App\Http\Controllers\UpdateBenefitsController::class, 'updateBenefits']);
Route::prefix('memberships')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseMembershipsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleRewardsController::class)->group(function () {
    Route::post('/rewards/reschedule', 'rescheduleRewards');
});
Route::prefix('bids')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreBidsController::class);
});
Route::prefix('batches')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchBatchesController::class);
});
Route::controller(\App\Http\Controllers\EstimateSeasonsController::class)->group(function () {
    Route::post('/seasons/estimate', 'estimateSeasons');
});
Route::controller(\App\Http\Controllers\AssignPositionsController::class)->group(function () {
    Route::post('/positions/assign', 'assignPositions');
});
Route::name('parcels.suspend')->post('/parcels/suspend', \App\Http\Controllers\SuspendParcelsController::class);
Route::match(['post'], '/transfers/summarize', [\App\Http\Controllers\SummarizeTransfersController::class, 'summarizeTransfers']);
Route::name('trainings.estimate')->post('/trainings/estimate', \App\Http\Controllers\EstimateTrainingsController::class);
Route::prefix('orders')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseOrdersController::class);
});
Route::prefix('surveys')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendSurveysController::class);
});
Route::prefix('batches')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockBatchesController::class);
});
Route::name('carriers.estimate')->post('/carriers/estimate', \App\Http\Controllers\EstimateCarriersController::class);
Route::prefix('locations')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateLocationsController::class);
});
Route::prefix('transfers')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendTransfersController::class);
});
Route::controller(\App\Http\Controllers\PinAppointmentsController::class)->group(function () {
    Route::post('/appointments/pin', 'pinAppointments');
});
Route::name('locations.reserve')->post('/locations/reserve', \App\Http\Controllers\ReserveLocationsController::class);
Route::name('fulfillments.extend')->post('/fulfillments/extend', \App\Http\Controllers\ExtendFulfillmentsController::class);
Route::prefix('pledges')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivatePledgesController::class);
});
Route::name('carriers.summarize')->post('/carriers/summarize', \App\Http\Controllers\SummarizeCarriersController::class);
Route::controller(\App\Http\Controllers\ShowSurveysController::class)->group(function () {
    Route::post('/surveys/show', 'showSurveys');
});
Route::name('timesheets.show')->post('/timesheets/show', \App\Http\Controllers\ShowTimesheetsController::class);
Route::match(['post'], '/appointments/resume', [\App\Http\Controllers\ResumeAppointmentsController::class, 'resumeAppointments']);
Route::match(['post'], '/events/prioritize', [\App\Http\Controllers\PrioritizeEventsController::class, 'prioritizeEvents']);
Route::prefix('wishlists')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleWishlistsController::class);
});
Route::match(['post'], '/campaigns/reopen', [\App\Http\Controllers\ReopenCampaignsController::class, 'reopenCampaigns']);
Route::match(['post'], '/memberships/rank', [\App\Http\Controllers\RankMembershipsController::class, 'rankMemberships']);
Route::controller(\App\Http\Controllers\PlanLoansController::class)->group(function () {
    Route::post('/loans/plan', 'planLoans');
});
Route::controller(\App\Http\Controllers\SuspendTicketsController::class)->group(function () {
    Route::post('/tickets/suspend', 'suspendTickets');
});
Route::prefix('carts')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockCartsController::class);
});
Route::name('fleets.rate')->post('/fleets/rate', \App\Http\Controllers\RateFleetsController::class);
Route::controller(\App\Http\Controllers\AssignTenantsController::class)->group(function () {
    Route::post('/tenants/assign', 'assignTenants');
});
Route::match(['post'], '/quotes/merge', [\App\Http\Controllers\MergeQuotesController::class, 'mergeQuotes']);
Route::prefix('patients')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmPatientsController::class);
});
Route::controller(\App\Http\Controllers\HoldCarriersController::class)->group(function () {
    Route::post('/carriers/hold', 'holdCarriers');
});
Route::prefix('departments')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseDepartmentsController::class);
});
Route::name('budgets.track')->post('/budgets/track', \App\Http\Controllers\TrackBudgetsController::class);
Route::prefix('rewards')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishRewardsController::class);
});
Route::match(['post'], '/vouchers/approve', [\App\Http\Controllers\ApproveVouchersController::class, 'approveVouchers']);
Route::name('accounts.cancel')->post('/accounts/cancel', \App\Http\Controllers\CancelAccountsController::class);
Route::name('ratings.suspend')->post('/ratings/suspend', \App\Http\Controllers\SuspendRatingsController::class);
Route::controller(\App\Http\Controllers\ReserveLoansController::class)->group(function () {
    Route::post('/loans/reserve', 'reserveLoans');
});
Route::controller(\App\Http\Controllers\CreatePortfoliosController::class)->group(function () {
    Route::post('/portfolios/create', 'createPortfolios');
});
Route::match(['post'], '/forecasts/rate', [\App\Http\Controllers\RateForecastsController::class, 'rateForecasts']);
Route::match(['post'], '/leases/approve', [\App\Http\Controllers\ApproveLeasesController::class, 'approveLeases']);
Route::prefix('courses')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelCoursesController::class);
});
Route::name('carts.prioritize')->post('/carts/prioritize', \App\Http\Controllers\PrioritizeCartsController::class);
Route::prefix('reservations')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmReservationsController::class);
});
Route::prefix('kits')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishKitsController::class);
});
Route::match(['post'], '/credits/reserve', [\App\Http\Controllers\ReserveCreditsController::class, 'reserveCredits']);
Route::name('surveys.archive')->post('/surveys/archive', \App\Http\Controllers\ArchiveSurveysController::class);
Route::match(['post'], '/tickets/reopen', [\App\Http\Controllers\ReopenTicketsController::class, 'reopenTickets']);
Route::match(['post'], '/tenants/create', [\App\Http\Controllers\CreateTenantsController::class, 'createTenants']);
Route::name('contracts.extend')->post('/contracts/extend', \App\Http\Controllers\ExtendContractsController::class);
Route::name('shifts.publish')->post('/shifts/publish', \App\Http\Controllers\PublishShiftsController::class);
Route::name('assets.review')->post('/assets/review', \App\Http\Controllers\ReviewAssetsController::class);
Route::match(['post'], '/kits/restore', [\App\Http\Controllers\RestoreKitsController::class, 'restoreKits']);
Route::name('departments.cancel')->post('/departments/cancel', \App\Http\Controllers\CancelDepartmentsController::class);
Route::controller(\App\Http\Controllers\TransferProgramsController::class)->group(function () {
    Route::post('/programs/transfer', 'transferPrograms');
});
Route::match(['post'], '/memberships/plan', [\App\Http\Controllers\PlanMembershipsController::class, 'planMemberships']);
Route::match(['post'], '/portfolios/reassign', [\App\Http\Controllers\ReassignPortfoliosController::class, 'reassignPortfolios']);
Route::controller(\App\Http\Controllers\ReassignProgramsController::class)->group(function () {
    Route::post('/programs/reassign', 'reassignPrograms');
});
Route::name('courses.tally')->post('/courses/tally', \App\Http\Controllers\TallyCoursesController::class);
Route::controller(\App\Http\Controllers\PublishCarriersController::class)->group(function () {
    Route::post('/carriers/publish', 'publishCarriers');
});
Route::name('positions.estimate')->post('/positions/estimate', \App\Http\Controllers\EstimatePositionsController::class);
Route::prefix('seasons')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeSeasonsController::class);
});
Route::name('timesheets.activate')->post('/timesheets/activate', \App\Http\Controllers\ActivateTimesheetsController::class);
Route::name('trainings.hold')->post('/trainings/hold', \App\Http\Controllers\HoldTrainingsController::class);
Route::match(['post'], '/credits/publish/{id}', [\App\Http\Controllers\PublishCreditsController::class, 'publishCredits'])->where('id', '.*');
Route::name('warranties.plan')->post('/warranties/plan', \App\Http\Controllers\PlanWarrantiesController::class);
Route::prefix('milestones')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleMilestonesController::class);
});
Route::controller(\App\Http\Controllers\PauseAppointmentsController::class)->group(function () {
    Route::post('/appointments/pause', 'pauseAppointments');
});
Route::controller(\App\Http\Controllers\PriceMembershipsController::class)->group(function () {
    Route::post('/memberships/price', 'priceMemberships');
});
Route::controller(\App\Http\Controllers\BatchPurchasesController::class)->group(function () {
    Route::post('/purchases/batch/{id}', 'batchPurchases')->where('id', '.*');
});
Route::name('collections.duplicate')->post('/collections/duplicate', \App\Http\Controllers\DuplicateCollectionsController::class);
Route::prefix('packages')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPackagesController::class);
});
Route::name('loans.reassign')->post('/loans/reassign', \App\Http\Controllers\ReassignLoansController::class);
Route::match(['post'], '/timesheets/settle', [\App\Http\Controllers\SettleTimesheetsController::class, 'settleTimesheets']);
Route::match(['post'], '/expenses/reconcile', [\App\Http\Controllers\ReconcileExpensesController::class, 'reconcileExpenses']);
Route::prefix('credits')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseCreditsController::class);
});
Route::match(['post'], '/orders/duplicate/{id}', [\App\Http\Controllers\DuplicateOrdersController::class, 'duplicateOrders'])->where('id', '.*');
Route::controller(\App\Http\Controllers\SummarizeEstimatesController::class)->group(function () {
    Route::post('/estimates/summarize', 'summarizeEstimates');
});
Route::match(['post'], '/events/close', [\App\Http\Controllers\CloseEventsController::class, 'closeEvents']);
Route::prefix('tours')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateToursController::class);
});
Route::controller(\App\Http\Controllers\ReviewTasksController::class)->group(function () {
    Route::post('/tasks/review', 'reviewTasks');
});
Route::prefix('bookings')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateBookingsController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinItinerariesController::class);
});
Route::controller(\App\Http\Controllers\ReviewPatientsController::class)->group(function () {
    Route::post('/patients/review', 'reviewPatients');
});
Route::controller(\App\Http\Controllers\PublishSegmentsController::class)->group(function () {
    Route::post('/segments/publish', 'publishSegments');
});
Route::match(['post'], '/fleets/unlock', [\App\Http\Controllers\UnlockFleetsController::class, 'unlockFleets']);
Route::match(['post'], '/rentals/split', [\App\Http\Controllers\SplitRentalsController::class, 'splitRentals']);
Route::match(['post'], '/portfolios/rank', [\App\Http\Controllers\RankPortfoliosController::class, 'rankPortfolios']);
Route::prefix('accounts')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackAccountsController::class);
});
Route::name('guests.prioritize')->post('/guests/prioritize', \App\Http\Controllers\PrioritizeGuestsController::class);
Route::controller(\App\Http\Controllers\TallyAddressesController::class)->group(function () {
    Route::post('/addresses/tally', 'tallyAddresses');
});
Route::prefix('campaigns')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelCampaignsController::class);
});
Route::prefix('appointments')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailAppointmentsController::class);
});
Route::prefix('fleets')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleFleetsController::class);
});
Route::prefix('portfolios')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\ReschedulePortfoliosController::class);
});
Route::prefix('rewards')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignRewardsController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('list', \App\Http\Controllers\ListCarriersController::class);
});
Route::name('returns.prioritize')->post('/returns/prioritize', \App\Http\Controllers\PrioritizeReturnsController::class);
Route::name('rentals.reassign')->post('/rentals/reassign', \App\Http\Controllers\ReassignRentalsController::class);
Route::prefix('forecasts')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceForecastsController::class);
});
Route::match(['post'], '/tenants/archive', [\App\Http\Controllers\ArchiveTenantsController::class, 'archiveTenants']);
Route::match(['post'], '/forecasts/suspend', [\App\Http\Controllers\SuspendForecastsController::class, 'suspendForecasts']);
Route::name('orders.approve')->post('/orders/approve', \App\Http\Controllers\ApproveOrdersController::class);
Route::prefix('milestones')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseMilestonesController::class);
});
Route::match(['post'], '/carts/restore', [\App\Http\Controllers\RestoreCartsController::class, 'restoreCarts']);
Route::controller(\App\Http\Controllers\MergeVisitsController::class)->group(function () {
    Route::post('/visits/merge', 'mergeVisits');
});
Route::name('payments.tally')->post('/payments/tally', \App\Http\Controllers\TallyPaymentsController::class);
Route::controller(\App\Http\Controllers\EstimatePromotionsController::class)->group(function () {
    Route::post('/promotions/estimate', 'estimatePromotions');
});
Route::controller(\App\Http\Controllers\RescheduleDevicesController::class)->group(function () {
    Route::post('/devices/reschedule', 'rescheduleDevices');
});
Route::match(['post'], '/rentals/estimate', [\App\Http\Controllers\EstimateRentalsController::class, 'estimateRentals']);
Route::name('donations.detail')->post('/donations/detail', \App\Http\Controllers\DetailDonationsController::class);
Route::match(['post'], '/deposits/schedule', [\App\Http\Controllers\ScheduleDepositsController::class, 'scheduleDeposits']);
Route::controller(\App\Http\Controllers\DetailPayoutsController::class)->group(function () {
    Route::post('/payouts/detail', 'detailPayouts');
});
Route::name('budgets.publish')->post('/budgets/publish/{id}', \App\Http\Controllers\PublishBudgetsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\TallyBudgetsController::class)->group(function () {
    Route::post('/budgets/tally', 'tallyBudgets');
});
Route::prefix('customers')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeCustomersController::class);
});
Route::name('transfers.track')->post('/transfers/track', \App\Http\Controllers\TrackTransfersController::class);
Route::prefix('tenants')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanTenantsController::class);
});
Route::controller(\App\Http\Controllers\ReconcileWarehousesController::class)->group(function () {
    Route::post('/warehouses/reconcile', 'reconcileWarehouses');
});
Route::controller(\App\Http\Controllers\ActivateLoansController::class)->group(function () {
    Route::post('/loans/activate/{id}', 'activateLoans')->where('id', '.*');
});
Route::name('trainings.update')->post('/trainings/update', \App\Http\Controllers\UpdateTrainingsController::class);
Route::controller(\App\Http\Controllers\RatePricesController::class)->group(function () {
    Route::post('/prices/rate', 'ratePrices');
});
Route::prefix('categories')->group(function () {
    Route::post('assign/{id}', \App\Http\Controllers\AssignCategoriesController::class)->where('id', '.*');
});
Route::match(['post'], '/kits/batch', [\App\Http\Controllers\BatchKitsController::class, 'batchKits']);
Route::name('plans.tally')->post('/plans/tally', \App\Http\Controllers\TallyPlansController::class);
Route::prefix('agreements')->group(function () {
    Route::post('list', \App\Http\Controllers\ListAgreementsController::class);
});
Route::match(['post'], '/payouts/publish', [\App\Http\Controllers\PublishPayoutsController::class, 'publishPayouts']);
Route::controller(\App\Http\Controllers\RateLessonsController::class)->group(function () {
    Route::post('/lessons/rate', 'rateLessons');
});
Route::match(['post'], '/departments/detail', [\App\Http\Controllers\DetailDepartmentsController::class, 'detailDepartments']);
Route::name('branches.duplicate')->post('/branches/duplicate', \App\Http\Controllers\DuplicateBranchesController::class);
Route::match(['post'], '/payments/price', [\App\Http\Controllers\PricePaymentsController::class, 'pricePayments']);
Route::controller(\App\Http\Controllers\TransferChannelsController::class)->group(function () {
    Route::post('/channels/transfer', 'transferChannels');
});
Route::controller(\App\Http\Controllers\RankProjectsController::class)->group(function () {
    Route::post('/projects/rank', 'rankProjects');
});
Route::prefix('lessons')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferLessonsController::class);
});
Route::name('kits.notify')->post('/kits/notify', \App\Http\Controllers\NotifyKitsController::class);
Route::match(['post'], '/articles/price', [\App\Http\Controllers\PriceArticlesController::class, 'priceArticles']);
Route::match(['post'], '/guests/reopen', [\App\Http\Controllers\ReopenGuestsController::class, 'reopenGuests']);
Route::prefix('registrations')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateRegistrationsController::class);
});
Route::prefix('visits')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceVisitsController::class);
});
Route::controller(\App\Http\Controllers\ReserveSuppliersController::class)->group(function () {
    Route::post('/suppliers/reserve', 'reserveSuppliers');
});
Route::controller(\App\Http\Controllers\PublishWorkordersController::class)->group(function () {
    Route::post('/workorders/publish', 'publishWorkorders');
});
Route::controller(\App\Http\Controllers\HoldPeriodsController::class)->group(function () {
    Route::post('/periods/hold', 'holdPeriods');
});
Route::match(['post'], '/fulfillments/detail', [\App\Http\Controllers\DetailFulfillmentsController::class, 'detailFulfillments']);
Route::prefix('departments')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeDepartmentsController::class);
});
Route::controller(\App\Http\Controllers\LockTripsController::class)->group(function () {
    Route::post('/trips/lock', 'lockTrips');
});
Route::name('quotes.reassign')->post('/quotes/reassign', \App\Http\Controllers\ReassignQuotesController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignDispatchesController::class);
});
Route::prefix('departments')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewDepartmentsController::class);
});
Route::match(['post'], '/collections/schedule', [\App\Http\Controllers\ScheduleCollectionsController::class, 'scheduleCollections']);
Route::controller(\App\Http\Controllers\DuplicateParcelsController::class)->group(function () {
    Route::post('/parcels/duplicate', 'duplicateParcels');
});
Route::prefix('forecasts')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishForecastsController::class);
});
Route::prefix('balances')->group(function () {
    Route::post('unlock/{id}', \App\Http\Controllers\UnlockBalancesController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\TrackCouponsController::class)->group(function () {
    Route::post('/coupons/track', 'trackCoupons');
});
Route::name('prices.price')->post('/prices/price', \App\Http\Controllers\PricePricesController::class);
Route::match(['post'], '/wishlists/extend', [\App\Http\Controllers\ExtendWishlistsController::class, 'extendWishlists']);
Route::prefix('badges')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveBadgesController::class);
});
Route::controller(\App\Http\Controllers\ListDonationsController::class)->group(function () {
    Route::post('/donations/list', 'listDonations');
});
Route::prefix('patients')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReservePatientsController::class);
});
Route::controller(\App\Http\Controllers\UnlockArticlesController::class)->group(function () {
    Route::post('/articles/unlock', 'unlockArticles');
});
Route::prefix('campaigns')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateCampaignsController::class);
});
Route::controller(\App\Http\Controllers\RateTasksController::class)->group(function () {
    Route::post('/tasks/rate', 'rateTasks');
});
Route::prefix('suppliers')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldSuppliersController::class);
});
Route::name('devices.archive')->post('/devices/archive', \App\Http\Controllers\ArchiveDevicesController::class);
Route::match(['post'], '/patients/reopen', [\App\Http\Controllers\ReopenPatientsController::class, 'reopenPatients']);
Route::controller(\App\Http\Controllers\ReassignPledgesController::class)->group(function () {
    Route::post('/pledges/reassign', 'reassignPledges');
});
Route::match(['post'], '/kits/tally', [\App\Http\Controllers\TallyKitsController::class, 'tallyKits']);
Route::prefix('courses')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferCoursesController::class);
});
Route::name('segments.rank')->post('/segments/rank', \App\Http\Controllers\RankSegmentsController::class);
Route::controller(\App\Http\Controllers\RestoreDepositsController::class)->group(function () {
    Route::post('/deposits/restore', 'restoreDeposits');
});
Route::prefix('memberships')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyMembershipsController::class);
});
Route::name('benefits.track')->post('/benefits/track', \App\Http\Controllers\TrackBenefitsController::class);
Route::prefix('clinics')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchClinicsController::class);
});
Route::controller(\App\Http\Controllers\AssignPaymentsController::class)->group(function () {
    Route::post('/payments/assign', 'assignPayments');
});
Route::controller(\App\Http\Controllers\AssignPayoutsController::class)->group(function () {
    Route::post('/payouts/assign', 'assignPayouts');
});
Route::prefix('guests')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleGuestsController::class);
});
Route::controller(\App\Http\Controllers\ConfirmDeliveriesController::class)->group(function () {
    Route::post('/deliveries/confirm', 'confirmDeliveries');
});
Route::match(['post'], '/seasons/duplicate', [\App\Http\Controllers\DuplicateSeasonsController::class, 'duplicateSeasons']);
Route::prefix('deliveries')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleDeliveriesController::class);
});
Route::controller(\App\Http\Controllers\CreateTermsController::class)->group(function () {
    Route::post('/terms/create', 'createTerms');
});
Route::prefix('purchases')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockPurchasesController::class);
});
Route::prefix('rosters')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeRostersController::class);
});
Route::prefix('facilities')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinFacilitiesController::class);
});
Route::controller(\App\Http\Controllers\ShowVisitsController::class)->group(function () {
    Route::post('/visits/show', 'showVisits');
});
Route::match(['post'], '/claims/notify', [\App\Http\Controllers\NotifyClaimsController::class, 'notifyClaims']);
Route::name('deposits.merge')->post('/deposits/merge', \App\Http\Controllers\MergeDepositsController::class);
Route::match(['post'], '/credits/archive', [\App\Http\Controllers\ArchiveCreditsController::class, 'archiveCredits']);
Route::controller(\App\Http\Controllers\PublishAllocationsController::class)->group(function () {
    Route::post('/allocations/publish', 'publishAllocations');
});
Route::match(['post'], '/enrollments/reserve', [\App\Http\Controllers\ReserveEnrollmentsController::class, 'reserveEnrollments']);
Route::controller(\App\Http\Controllers\ShowBalancesController::class)->group(function () {
    Route::post('/balances/show', 'showBalances');
});
Route::prefix('positions')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitPositionsController::class);
});
Route::match(['post'], '/articles/show', [\App\Http\Controllers\ShowArticlesController::class, 'showArticles']);
Route::match(['post'], '/warranties/notify', [\App\Http\Controllers\NotifyWarrantiesController::class, 'notifyWarranties']);
Route::match(['post'], '/carriers/unlock', [\App\Http\Controllers\UnlockCarriersController::class, 'unlockCarriers']);
Route::match(['post'], '/lessons/reconcile', [\App\Http\Controllers\ReconcileLessonsController::class, 'reconcileLessons']);
Route::match(['post'], '/credits/estimate', [\App\Http\Controllers\EstimateCreditsController::class, 'estimateCredits']);
Route::prefix('vendors')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyVendorsController::class);
});
Route::match(['post'], '/carriers/rate', [\App\Http\Controllers\RateCarriersController::class, 'rateCarriers']);
Route::name('discounts.finalize')->post('/discounts/finalize', \App\Http\Controllers\FinalizeDiscountsController::class);
Route::controller(\App\Http\Controllers\SettleEstimatesController::class)->group(function () {
    Route::post('/estimates/settle', 'settleEstimates');
});
Route::prefix('coupons')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateCouponsController::class);
});
Route::match(['post'], '/teams/merge', [\App\Http\Controllers\MergeTeamsController::class, 'mergeTeams']);
Route::prefix('expenses')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateExpensesController::class);
});
Route::name('seasons.restore')->post('/seasons/restore', \App\Http\Controllers\RestoreSeasonsController::class);
Route::name('donations.show')->post('/donations/show', \App\Http\Controllers\ShowDonationsController::class);
Route::name('menus.notify')->post('/menus/notify', \App\Http\Controllers\NotifyMenusController::class);
Route::controller(\App\Http\Controllers\PinTransfersController::class)->group(function () {
    Route::post('/transfers/pin', 'pinTransfers');
});
Route::name('teams.restore')->post('/teams/restore', \App\Http\Controllers\RestoreTeamsController::class);
Route::match(['post'], '/proposals/resume', [\App\Http\Controllers\ResumeProposalsController::class, 'resumeProposals']);
Route::controller(\App\Http\Controllers\ReassignLeasesController::class)->group(function () {
    Route::post('/leases/reassign', 'reassignLeases');
});
Route::prefix('tours')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankToursController::class);
});
Route::prefix('appointments')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowAppointmentsController::class);
});
Route::name('clinics.restore')->post('/clinics/restore', \App\Http\Controllers\RestoreClinicsController::class);
Route::match(['post'], '/visits/plan', [\App\Http\Controllers\PlanVisitsController::class, 'planVisits']);
Route::controller(\App\Http\Controllers\ReconcileFacilitiesController::class)->group(function () {
    Route::post('/facilities/reconcile', 'reconcileFacilities');
});
Route::controller(\App\Http\Controllers\RateDonationsController::class)->group(function () {
    Route::post('/donations/rate', 'rateDonations');
});
Route::name('units.track')->post('/units/track', \App\Http\Controllers\TrackUnitsController::class);
Route::prefix('surveys')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateSurveysController::class);
});
Route::controller(\App\Http\Controllers\PauseTermsController::class)->group(function () {
    Route::post('/terms/pause', 'pauseTerms');
});
Route::prefix('listings')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeListingsController::class);
});
Route::controller(\App\Http\Controllers\DuplicateReceiptsController::class)->group(function () {
    Route::post('/receipts/duplicate', 'duplicateReceipts');
});
Route::match(['post'], '/vendors/batch', [\App\Http\Controllers\BatchVendorsController::class, 'batchVendors']);
Route::prefix('warranties')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleWarrantiesController::class);
});
Route::match(['post'], '/promotions/pause', [\App\Http\Controllers\PausePromotionsController::class, 'pausePromotions']);
Route::prefix('balances')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldBalancesController::class);
});
Route::controller(\App\Http\Controllers\ExtendInstallmentsController::class)->group(function () {
    Route::post('/installments/extend', 'extendInstallments');
});
Route::controller(\App\Http\Controllers\SubmitStoresController::class)->group(function () {
    Route::post('/stores/submit', 'submitStores');
});
Route::controller(\App\Http\Controllers\ResumeAccountsController::class)->group(function () {
    Route::post('/accounts/resume', 'resumeAccounts');
});
Route::name('timesheets.schedule')->post('/timesheets/schedule', \App\Http\Controllers\ScheduleTimesheetsController::class);
Route::controller(\App\Http\Controllers\SplitPrescriptionsController::class)->group(function () {
    Route::post('/prescriptions/split', 'splitPrescriptions');
});
Route::name('locations.tally')->post('/locations/tally', \App\Http\Controllers\TallyLocationsController::class);
Route::controller(\App\Http\Controllers\CancelPledgesController::class)->group(function () {
    Route::post('/pledges/cancel', 'cancelPledges');
});
Route::match(['post'], '/appointments/submit', [\App\Http\Controllers\SubmitAppointmentsController::class, 'submitAppointments']);
Route::controller(\App\Http\Controllers\ApproveReceiptsController::class)->group(function () {
    Route::post('/receipts/approve', 'approveReceipts');
});
Route::name('courses.reassign')->post('/courses/reassign', \App\Http\Controllers\ReassignCoursesController::class);
Route::match(['post'], '/itineraries/show', [\App\Http\Controllers\ShowItinerariesController::class, 'showItineraries']);
Route::name('parcels.summarize')->post('/parcels/summarize', \App\Http\Controllers\SummarizeParcelsController::class);
Route::prefix('fleets')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileFleetsController::class);
});
Route::name('stores.suspend')->post('/stores/suspend', \App\Http\Controllers\SuspendStoresController::class);
Route::prefix('vouchers')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseVouchersController::class);
});
Route::match(['post'], '/warehouses/cancel', [\App\Http\Controllers\CancelWarehousesController::class, 'cancelWarehouses']);
Route::match(['post'], '/payments/confirm', [\App\Http\Controllers\ConfirmPaymentsController::class, 'confirmPayments']);
Route::match(['post'], '/wishlists/resume/{id}', [\App\Http\Controllers\ResumeWishlistsController::class, 'resumeWishlists'])->where('id', '.*');
Route::controller(\App\Http\Controllers\SubmitProgramsController::class)->group(function () {
    Route::post('/programs/submit', 'submitPrograms');
});
Route::match(['post'], '/batches/restore', [\App\Http\Controllers\RestoreBatchesController::class, 'restoreBatches']);
Route::prefix('payouts')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockPayoutsController::class);
});
Route::match(['post'], '/categories/resume', [\App\Http\Controllers\ResumeCategoriesController::class, 'resumeCategories']);
Route::controller(\App\Http\Controllers\BatchPlansController::class)->group(function () {
    Route::post('/plans/batch', 'batchPlans');
});
Route::name('clinics.reserve')->post('/clinics/reserve', \App\Http\Controllers\ReserveClinicsController::class);
Route::prefix('credits')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockCreditsController::class);
});
Route::prefix('vouchers')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeVouchersController::class);
});
Route::controller(\App\Http\Controllers\DetailLessonsController::class)->group(function () {
    Route::post('/lessons/detail/{id}', 'detailLessons')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ConfirmInvoicesController::class)->group(function () {
    Route::post('/invoices/confirm', 'confirmInvoices');
});
Route::name('surveys.price')->post('/surveys/price', \App\Http\Controllers\PriceSurveysController::class);
Route::prefix('refunds')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeRefundsController::class);
});
Route::match(['post'], '/channels/publish', [\App\Http\Controllers\PublishChannelsController::class, 'publishChannels']);
Route::prefix('balances')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeBalancesController::class);
});
Route::match(['post'], '/wishlists/hold', [\App\Http\Controllers\HoldWishlistsController::class, 'holdWishlists']);
Route::name('grants.pause')->post('/grants/pause', \App\Http\Controllers\PauseGrantsController::class);
Route::prefix('budgets')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockBudgetsController::class);
});
Route::match(['post'], '/stores/merge', [\App\Http\Controllers\MergeStoresController::class, 'mergeStores']);
Route::name('pickups.archive')->post('/pickups/archive', \App\Http\Controllers\ArchivePickupsController::class);
Route::match(['post'], '/installments/restore', [\App\Http\Controllers\RestoreInstallmentsController::class, 'restoreInstallments']);
Route::name('loans.show')->post('/loans/show', \App\Http\Controllers\ShowLoansController::class);
Route::match(['post'], '/badges/pause', [\App\Http\Controllers\PauseBadgesController::class, 'pauseBadges']);
Route::controller(\App\Http\Controllers\EstimatePaymentsController::class)->group(function () {
    Route::post('/payments/estimate', 'estimatePayments');
});
Route::name('warranties.pin')->post('/warranties/pin', \App\Http\Controllers\PinWarrantiesController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailDispatchesController::class);
});
Route::match(['post'], '/carts/archive', [\App\Http\Controllers\ArchiveCartsController::class, 'archiveCarts']);
Route::prefix('plans')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePlansController::class);
});
Route::name('agreements.create')->post('/agreements/create', \App\Http\Controllers\CreateAgreementsController::class);
Route::match(['post'], '/tenants/notify', [\App\Http\Controllers\NotifyTenantsController::class, 'notifyTenants']);
Route::controller(\App\Http\Controllers\SummarizeRatingsController::class)->group(function () {
    Route::post('/ratings/summarize', 'summarizeRatings');
});
Route::name('invoices.price')->post('/invoices/price', \App\Http\Controllers\PriceInvoicesController::class);
Route::name('inspections.summarize')->post('/inspections/summarize', \App\Http\Controllers\SummarizeInspectionsController::class);
Route::controller(\App\Http\Controllers\ReviewProductsController::class)->group(function () {
    Route::post('/products/review', 'reviewProducts');
});
Route::prefix('surveys')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleSurveysController::class);
});
Route::controller(\App\Http\Controllers\LockDepositsController::class)->group(function () {
    Route::post('/deposits/lock', 'lockDeposits');
});
Route::controller(\App\Http\Controllers\SubmitExpensesController::class)->group(function () {
    Route::post('/expenses/submit', 'submitExpenses');
});
Route::name('teams.batch')->post('/teams/batch', \App\Http\Controllers\BatchTeamsController::class);
Route::prefix('credits')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendCreditsController::class);
});
Route::match(['post'], '/rewards/list', [\App\Http\Controllers\ListRewardsController::class, 'listRewards']);
Route::prefix('promotions')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowPromotionsController::class);
});
Route::name('tasks.duplicate')->post('/tasks/duplicate', \App\Http\Controllers\DuplicateTasksController::class);
Route::controller(\App\Http\Controllers\EstimateToursController::class)->group(function () {
    Route::post('/tours/estimate', 'estimateTours');
});
Route::controller(\App\Http\Controllers\SplitPromotionsController::class)->group(function () {
    Route::post('/promotions/split', 'splitPromotions');
});
Route::prefix('discounts')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanDiscountsController::class);
});
Route::prefix('customers')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateCustomersController::class);
});
Route::prefix('ratings')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveRatingsController::class);
});
Route::prefix('pledges')->group(function () {
    Route::post('list', \App\Http\Controllers\ListPledgesController::class);
});
Route::controller(\App\Http\Controllers\RankVisitsController::class)->group(function () {
    Route::post('/visits/rank', 'rankVisits');
});
Route::name('portfolios.restore')->post('/portfolios/restore', \App\Http\Controllers\RestorePortfoliosController::class);
Route::match(['post'], '/timesheets/reconcile', [\App\Http\Controllers\ReconcileTimesheetsController::class, 'reconcileTimesheets']);
Route::controller(\App\Http\Controllers\RankLeasesController::class)->group(function () {
    Route::post('/leases/rank', 'rankLeases');
});
Route::match(['post'], '/parcels/close', [\App\Http\Controllers\CloseParcelsController::class, 'closeParcels']);
Route::post('/bookings/approve/draft', [\App\Http\Controllers\ApproveBookingsController::class, 'storeDraft']);
Route::post('/pickups/pin/draft', [\App\Http\Controllers\PinPickupsController::class, 'storeDraft']);
Route::post('/claims/reopen/draft', [\App\Http\Controllers\ReopenClaimsController::class, 'storeDraft']);
Route::post('/orders/transfer/draft', [\App\Http\Controllers\TransferOrdersController::class, 'storeDraft']);
Route::post('/suppliers/transfer/draft', [\App\Http\Controllers\TransferSuppliersController::class, 'storeDraft']);
Route::post('/vouchers/assign/draft', [\App\Http\Controllers\AssignVouchersController::class, 'storeDraft']);
Route::post('/pickups/summarize/draft', [\App\Http\Controllers\SummarizePickupsController::class, 'storeDraft']);
Route::post('/rentals/pause/draft', [\App\Http\Controllers\PauseRentalsController::class, 'storeDraft']);
Route::post('/categories/hold/draft', [\App\Http\Controllers\HoldCategoriesController::class, 'storeDraft']);
Route::post('/carts/duplicate/draft', [\App\Http\Controllers\DuplicateCartsController::class, 'storeDraft']);
Route::post('/timesheets/reschedule/draft', [\App\Http\Controllers\RescheduleTimesheetsController::class, 'storeDraft']);
Route::post('/articles/lock/draft', [\App\Http\Controllers\LockArticlesController::class, 'storeDraft']);
Route::post('/positions/update/draft', [\App\Http\Controllers\UpdatePositionsController::class, 'storeDraft']);
Route::post('/contracts/lock/draft', [\App\Http\Controllers\LockContractsController::class, 'storeDraft']);
Route::post('/assets/publish/draft', [\App\Http\Controllers\PublishAssetsController::class, 'storeDraft']);
Route::post('/trips/hold/draft', [\App\Http\Controllers\HoldTripsController::class, 'storeDraft']);
Route::post('/guests/review/draft', [\App\Http\Controllers\ReviewGuestsController::class, 'storeDraft']);
Route::post('/benefits/hold/draft', [\App\Http\Controllers\HoldBenefitsController::class, 'storeDraft']);
Route::post('/warehouses/review/draft', [\App\Http\Controllers\ReviewWarehousesController::class, 'storeDraft']);
Route::post('/vehicles/reconcile/draft', [\App\Http\Controllers\ReconcileVehiclesController::class, 'storeDraft']);
Route::post('/badges/reassign/draft', [\App\Http\Controllers\ReassignBadgesController::class, 'storeDraft']);
Route::post('/lessons/show/draft', [\App\Http\Controllers\ShowLessonsController::class, 'storeDraft']);
Route::post('/budgets/rate/draft', [\App\Http\Controllers\RateBudgetsController::class, 'storeDraft']);
Route::post('/receipts/close/draft', [\App\Http\Controllers\CloseReceiptsController::class, 'storeDraft']);
Route::post('/departments/reconcile/draft', [\App\Http\Controllers\ReconcileDepartmentsController::class, 'storeDraft']);
Route::post('/timesheets/show/draft', [\App\Http\Controllers\ShowTimesheetsController::class, 'storeDraft']);
Route::post('/events/prioritize/draft', [\App\Http\Controllers\PrioritizeEventsController::class, 'storeDraft']);
Route::post('/quotes/merge/draft', [\App\Http\Controllers\MergeQuotesController::class, 'storeDraft']);
Route::post('/timesheets/activate/draft', [\App\Http\Controllers\ActivateTimesheetsController::class, 'storeDraft']);
Route::post('/fleets/unlock/draft', [\App\Http\Controllers\UnlockFleetsController::class, 'storeDraft']);
Route::post('/accounts/track/draft', [\App\Http\Controllers\TrackAccountsController::class, 'storeDraft']);
Route::post('/plans/tally/draft', [\App\Http\Controllers\TallyPlansController::class, 'storeDraft']);
Route::post('/fulfillments/detail/draft', [\App\Http\Controllers\DetailFulfillmentsController::class, 'storeDraft']);
Route::post('/trips/lock/draft', [\App\Http\Controllers\LockTripsController::class, 'storeDraft']);
Route::post('/departments/review/draft', [\App\Http\Controllers\ReviewDepartmentsController::class, 'storeDraft']);
Route::post('/badges/reserve/draft', [\App\Http\Controllers\ReserveBadgesController::class, 'storeDraft']);
Route::post('/articles/unlock/draft', [\App\Http\Controllers\UnlockArticlesController::class, 'storeDraft']);
Route::post('/plans/batch/draft', [\App\Http\Controllers\BatchPlansController::class, 'storeDraft']);
Route::post('/installments/restore/draft', [\App\Http\Controllers\RestoreInstallmentsController::class, 'storeDraft']);
Route::post('/inspections/summarize/draft', [\App\Http\Controllers\SummarizeInspectionsController::class, 'storeDraft']);
