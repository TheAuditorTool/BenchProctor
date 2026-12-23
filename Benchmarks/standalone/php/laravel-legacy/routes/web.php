<?php

use Illuminate\Support\Facades\Route;

Route::prefix('clinics')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignClinicsController::class);
});
Route::controller(\App\Http\Controllers\SuspendTrainingsController::class)->group(function () {
    Route::post('/trainings/suspend', 'suspendTrainings');
});
Route::prefix('parcels')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailParcelsController::class);
});
Route::prefix('periods')->group(function () {
    Route::post('rate', \App\Http\Controllers\RatePeriodsController::class);
});
Route::controller(\App\Http\Controllers\UpdateRatingsController::class)->group(function () {
    Route::post('/ratings/update', 'updateRatings');
});
Route::controller(\App\Http\Controllers\SummarizePaymentsController::class)->group(function () {
    Route::post('/payments/summarize', 'summarizePayments');
});
Route::controller(\App\Http\Controllers\SplitSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/split', 'splitSubscriptions');
});
Route::prefix('periods')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankPeriodsController::class);
});
Route::match(['post'], '/projects/track', [\App\Http\Controllers\TrackProjectsController::class, 'trackProjects']);
Route::name('pickups.pause')->post('/pickups/pause', \App\Http\Controllers\PausePickupsController::class);
Route::prefix('grants')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyGrantsController::class);
});
Route::name('warehouses.submit')->post('/warehouses/submit/{id}', \App\Http\Controllers\SubmitWarehousesController::class)->where('id', '.*');
Route::prefix('channels')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchChannelsController::class);
});
Route::match(['post'], '/packages/confirm', [\App\Http\Controllers\ConfirmPackagesController::class, 'confirmPackages']);
Route::controller(\App\Http\Controllers\TransferAssetsController::class)->group(function () {
    Route::post('/assets/transfer', 'transferAssets');
});
Route::match(['post'], '/tours/cancel', [\App\Http\Controllers\CancelToursController::class, 'cancelTours']);
Route::prefix('registrations')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewRegistrationsController::class);
});
Route::match(['post'], '/patients/show', [\App\Http\Controllers\ShowPatientsController::class, 'showPatients']);
Route::name('events.finalize')->post('/events/finalize', \App\Http\Controllers\FinalizeEventsController::class);
Route::match(['post'], '/enrollments/activate', [\App\Http\Controllers\ActivateEnrollmentsController::class, 'activateEnrollments']);
Route::match(['post'], '/tickets/prioritize', [\App\Http\Controllers\PrioritizeTicketsController::class, 'prioritizeTickets']);
Route::name('accounts.schedule')->post('/accounts/schedule', \App\Http\Controllers\ScheduleAccountsController::class);
Route::name('vendors.settle')->post('/vendors/settle', \App\Http\Controllers\SettleVendorsController::class);
Route::match(['post'], '/lessons/summarize', [\App\Http\Controllers\SummarizeLessonsController::class, 'summarizeLessons']);
Route::name('refunds.list')->post('/refunds/list', \App\Http\Controllers\ListRefundsController::class);
Route::match(['post'], '/seasons/close', [\App\Http\Controllers\CloseSeasonsController::class, 'closeSeasons']);
Route::prefix('courses')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleCoursesController::class);
});
Route::name('bids.reassign')->post('/bids/reassign', \App\Http\Controllers\ReassignBidsController::class);
Route::prefix('vouchers')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreVouchersController::class);
});
Route::name('portfolios.reschedule')->post('/portfolios/reschedule/{id}', \App\Http\Controllers\ReschedulePortfoliosController::class)->where('id', '.*');
Route::match(['post'], '/payments/rate', [\App\Http\Controllers\RatePaymentsController::class, 'ratePayments']);
Route::prefix('allocations')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelAllocationsController::class);
});
Route::match(['post'], '/enrollments/prioritize', [\App\Http\Controllers\PrioritizeEnrollmentsController::class, 'prioritizeEnrollments']);
Route::name('fulfillments.publish')->post('/fulfillments/publish', \App\Http\Controllers\PublishFulfillmentsController::class);
Route::prefix('segments')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleSegmentsController::class);
});
Route::match(['post'], '/registrations/merge', [\App\Http\Controllers\MergeRegistrationsController::class, 'mergeRegistrations']);
Route::controller(\App\Http\Controllers\DetailVouchersController::class)->group(function () {
    Route::post('/vouchers/detail', 'detailVouchers');
});
Route::prefix('vendors')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateVendorsController::class);
});
Route::controller(\App\Http\Controllers\ResumeKitsController::class)->group(function () {
    Route::post('/kits/resume', 'resumeKits');
});
Route::controller(\App\Http\Controllers\ActivateVenuesController::class)->group(function () {
    Route::post('/venues/activate', 'activateVenues');
});
Route::match(['post'], '/tasks/duplicate', [\App\Http\Controllers\DuplicateTasksController::class, 'duplicateTasks']);
Route::controller(\App\Http\Controllers\SplitReturnsController::class)->group(function () {
    Route::post('/returns/split', 'splitReturns');
});
Route::name('lots.estimate')->post('/lots/estimate', \App\Http\Controllers\EstimateLotsController::class);
Route::match(['post'], '/timesheets/unlock/{id}', [\App\Http\Controllers\UnlockTimesheetsController::class, 'unlockTimesheets'])->where('id', '.*');
Route::match(['post'], '/leads/notify', [\App\Http\Controllers\NotifyLeadsController::class, 'notifyLeads']);
Route::name('terms.rank')->post('/terms/rank', \App\Http\Controllers\RankTermsController::class);
Route::match(['post'], '/payments/pin', [\App\Http\Controllers\PinPaymentsController::class, 'pinPayments']);
Route::prefix('vouchers')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveVouchersController::class);
});
Route::name('categories.duplicate')->post('/categories/duplicate', \App\Http\Controllers\DuplicateCategoriesController::class);
Route::match(['post'], '/portfolios/list', [\App\Http\Controllers\ListPortfoliosController::class, 'listPortfolios']);
Route::name('batches.confirm')->post('/batches/confirm', \App\Http\Controllers\ConfirmBatchesController::class);
Route::name('reviews.archive')->post('/reviews/archive', \App\Http\Controllers\ArchiveReviewsController::class);
Route::prefix('kits')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeKitsController::class);
});
Route::match(['post'], '/pickups/show', [\App\Http\Controllers\ShowPickupsController::class, 'showPickups']);
Route::controller(\App\Http\Controllers\PlanShiftsController::class)->group(function () {
    Route::post('/shifts/plan', 'planShifts');
});
Route::prefix('events')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleEventsController::class);
});
Route::name('vendors.price')->post('/vendors/price', \App\Http\Controllers\PriceVendorsController::class);
Route::name('leases.activate')->post('/leases/activate', \App\Http\Controllers\ActivateLeasesController::class);
Route::name('discounts.merge')->post('/discounts/merge', \App\Http\Controllers\MergeDiscountsController::class);
Route::match(['post'], '/devices/summarize', [\App\Http\Controllers\SummarizeDevicesController::class, 'summarizeDevices']);
Route::prefix('channels')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenChannelsController::class);
});
Route::prefix('loans')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyLoansController::class);
});
Route::match(['post'], '/promotions/transfer', [\App\Http\Controllers\TransferPromotionsController::class, 'transferPromotions']);
Route::prefix('wishlists')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeWishlistsController::class);
});
Route::controller(\App\Http\Controllers\ReassignDonationsController::class)->group(function () {
    Route::post('/donations/reassign', 'reassignDonations');
});
Route::prefix('pledges')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdatePledgesController::class);
});
Route::name('loans.rank')->post('/loans/rank', \App\Http\Controllers\RankLoansController::class);
Route::prefix('timesheets')->group(function () {
    Route::post('activate/{id}', \App\Http\Controllers\ActivateTimesheetsController::class)->where('id', '.*');
});
Route::match(['post'], '/warranties/hold', [\App\Http\Controllers\HoldWarrantiesController::class, 'holdWarranties']);
Route::controller(\App\Http\Controllers\EstimateAddressesController::class)->group(function () {
    Route::post('/addresses/estimate', 'estimateAddresses');
});
Route::name('payouts.split')->post('/payouts/split', \App\Http\Controllers\SplitPayoutsController::class);
Route::prefix('transfers')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleTransfersController::class);
});
Route::match(['post'], '/prescriptions/summarize', [\App\Http\Controllers\SummarizePrescriptionsController::class, 'summarizePrescriptions']);
Route::prefix('pledges')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchPledgesController::class);
});
Route::prefix('reviews')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileReviewsController::class);
});
Route::controller(\App\Http\Controllers\TallyDeliveriesController::class)->group(function () {
    Route::post('/deliveries/tally', 'tallyDeliveries');
});
Route::match(['post'], '/devices/lock', [\App\Http\Controllers\LockDevicesController::class, 'lockDevices']);
Route::prefix('deposits')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailDepositsController::class);
});
Route::match(['post'], '/benefits/tally', [\App\Http\Controllers\TallyBenefitsController::class, 'tallyBenefits']);
Route::controller(\App\Http\Controllers\RestorePromotionsController::class)->group(function () {
    Route::post('/promotions/restore/{id}', 'restorePromotions')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\LockBudgetsController::class)->group(function () {
    Route::post('/budgets/lock', 'lockBudgets');
});
Route::controller(\App\Http\Controllers\NotifyRostersController::class)->group(function () {
    Route::post('/rosters/notify', 'notifyRosters');
});
Route::match(['post'], '/warranties/summarize', [\App\Http\Controllers\SummarizeWarrantiesController::class, 'summarizeWarranties']);
Route::prefix('portfolios')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyPortfoliosController::class);
});
Route::name('suppliers.submit')->post('/suppliers/submit', \App\Http\Controllers\SubmitSuppliersController::class);
Route::controller(\App\Http\Controllers\SummarizeBalancesController::class)->group(function () {
    Route::post('/balances/summarize', 'summarizeBalances');
});
Route::prefix('milestones')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateMilestonesController::class);
});
Route::controller(\App\Http\Controllers\ApproveCampaignsController::class)->group(function () {
    Route::post('/campaigns/approve', 'approveCampaigns');
});
Route::name('tasks.restore')->post('/tasks/restore', \App\Http\Controllers\RestoreTasksController::class);
Route::match(['post'], '/tickets/restore', [\App\Http\Controllers\RestoreTicketsController::class, 'restoreTickets']);
Route::name('contracts.list')->post('/contracts/list', \App\Http\Controllers\ListContractsController::class);
Route::match(['post'], '/events/review', [\App\Http\Controllers\ReviewEventsController::class, 'reviewEvents']);
Route::match(['post'], '/segments/split', [\App\Http\Controllers\SplitSegmentsController::class, 'splitSegments']);
Route::controller(\App\Http\Controllers\MergeDepartmentsController::class)->group(function () {
    Route::post('/departments/merge', 'mergeDepartments');
});
Route::name('estimates.schedule')->post('/estimates/schedule', \App\Http\Controllers\ScheduleEstimatesController::class);
Route::prefix('allocations')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenAllocationsController::class);
});
Route::name('trainings.pin')->post('/trainings/pin/{id}', \App\Http\Controllers\PinTrainingsController::class)->where('id', '.*');
Route::prefix('reviews')->group(function () {
    Route::post('track/{id}', \App\Http\Controllers\TrackReviewsController::class)->where('id', '.*');
});
Route::prefix('tasks')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveTasksController::class);
});
Route::name('orders.merge')->post('/orders/merge', \App\Http\Controllers\MergeOrdersController::class);
Route::match(['post'], '/leases/extend', [\App\Http\Controllers\ExtendLeasesController::class, 'extendLeases']);
Route::controller(\App\Http\Controllers\LockListingsController::class)->group(function () {
    Route::post('/listings/lock', 'lockListings');
});
Route::name('teams.suspend')->post('/teams/suspend', \App\Http\Controllers\SuspendTeamsController::class);
Route::match(['post'], '/fulfillments/price', [\App\Http\Controllers\PriceFulfillmentsController::class, 'priceFulfillments']);
Route::name('receipts.unlock')->post('/receipts/unlock', \App\Http\Controllers\UnlockReceiptsController::class);
Route::match(['post'], '/teams/approve', [\App\Http\Controllers\ApproveTeamsController::class, 'approveTeams']);
Route::name('leads.rate')->post('/leads/rate', \App\Http\Controllers\RateLeadsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenDispatchesController::class);
});
Route::name('locations.prioritize')->post('/locations/prioritize', \App\Http\Controllers\PrioritizeLocationsController::class);
Route::match(['post'], '/shipments/transfer', [\App\Http\Controllers\TransferShipmentsController::class, 'transferShipments']);
Route::name('seasons.approve')->post('/seasons/approve', \App\Http\Controllers\ApproveSeasonsController::class);
Route::prefix('bookings')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendBookingsController::class);
});
Route::controller(\App\Http\Controllers\TrackCollectionsController::class)->group(function () {
    Route::post('/collections/track', 'trackCollections');
});
Route::prefix('deposits')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreDepositsController::class);
});
Route::controller(\App\Http\Controllers\ReassignBenefitsController::class)->group(function () {
    Route::post('/benefits/reassign', 'reassignBenefits');
});
Route::name('vendors.finalize')->post('/vendors/finalize', \App\Http\Controllers\FinalizeVendorsController::class);
Route::match(['post'], '/orders/suspend', [\App\Http\Controllers\SuspendOrdersController::class, 'suspendOrders']);
Route::controller(\App\Http\Controllers\ReconcileAccountsController::class)->group(function () {
    Route::post('/accounts/reconcile', 'reconcileAccounts');
});
Route::match(['post'], '/campaigns/summarize', [\App\Http\Controllers\SummarizeCampaignsController::class, 'summarizeCampaigns']);
Route::prefix('grants')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeGrantsController::class);
});
Route::controller(\App\Http\Controllers\ApproveAssetsController::class)->group(function () {
    Route::post('/assets/approve', 'approveAssets');
});
Route::name('packages.reconcile')->post('/packages/reconcile', \App\Http\Controllers\ReconcilePackagesController::class);
Route::name('benefits.archive')->post('/benefits/archive', \App\Http\Controllers\ArchiveBenefitsController::class);
Route::controller(\App\Http\Controllers\RestoreFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/restore', 'restoreFulfillments');
});
Route::prefix('budgets')->group(function () {
    Route::post('list', \App\Http\Controllers\ListBudgetsController::class);
});
Route::name('vouchers.resume')->post('/vouchers/resume', \App\Http\Controllers\ResumeVouchersController::class);
Route::controller(\App\Http\Controllers\FinalizeListingsController::class)->group(function () {
    Route::post('/listings/finalize', 'finalizeListings');
});
Route::controller(\App\Http\Controllers\ConfirmDeliveriesController::class)->group(function () {
    Route::post('/deliveries/confirm', 'confirmDeliveries');
});
Route::name('rosters.reschedule')->post('/rosters/reschedule', \App\Http\Controllers\RescheduleRostersController::class);
Route::match(['post'], '/clinics/prioritize', [\App\Http\Controllers\PrioritizeClinicsController::class, 'prioritizeClinics']);
Route::prefix('plans')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockPlansController::class);
});
Route::controller(\App\Http\Controllers\CloseBadgesController::class)->group(function () {
    Route::post('/badges/close', 'closeBadges');
});
Route::match(['post'], '/shifts/pin', [\App\Http\Controllers\PinShiftsController::class, 'pinShifts']);
Route::name('claims.show')->post('/claims/show', \App\Http\Controllers\ShowClaimsController::class);
Route::controller(\App\Http\Controllers\FinalizePatientsController::class)->group(function () {
    Route::post('/patients/finalize', 'finalizePatients');
});
Route::controller(\App\Http\Controllers\ConfirmWorkordersController::class)->group(function () {
    Route::post('/workorders/confirm', 'confirmWorkorders');
});
Route::prefix('kits')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockKitsController::class);
});
Route::match(['post'], '/rentals/rate', [\App\Http\Controllers\RateRentalsController::class, 'rateRentals']);
Route::name('expenses.estimate')->post('/expenses/estimate', \App\Http\Controllers\EstimateExpensesController::class);
Route::controller(\App\Http\Controllers\PrioritizeUnitsController::class)->group(function () {
    Route::post('/units/prioritize', 'prioritizeUnits');
});
Route::controller(\App\Http\Controllers\ReconcileSuppliersController::class)->group(function () {
    Route::post('/suppliers/reconcile', 'reconcileSuppliers');
});
Route::prefix('tickets')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignTicketsController::class);
});
Route::controller(\App\Http\Controllers\ReviewPatientsController::class)->group(function () {
    Route::post('/patients/review', 'reviewPatients');
});
Route::name('enrollments.approve')->post('/enrollments/approve', \App\Http\Controllers\ApproveEnrollmentsController::class);
Route::name('agreements.close')->post('/agreements/close', \App\Http\Controllers\CloseAgreementsController::class);
Route::match(['post'], '/jobs/rate', [\App\Http\Controllers\RateJobsController::class, 'rateJobs']);
Route::name('reservations.reschedule')->post('/reservations/reschedule', \App\Http\Controllers\RescheduleReservationsController::class);
Route::name('channels.estimate')->post('/channels/estimate', \App\Http\Controllers\EstimateChannelsController::class);
Route::match(['post'], '/jobs/resume', [\App\Http\Controllers\ResumeJobsController::class, 'resumeJobs']);
Route::name('plans.review')->post('/plans/review', \App\Http\Controllers\ReviewPlansController::class);
Route::controller(\App\Http\Controllers\SettleShiftsController::class)->group(function () {
    Route::post('/shifts/settle', 'settleShifts');
});
Route::prefix('allocations')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileAllocationsController::class);
});
Route::controller(\App\Http\Controllers\DuplicateRefundsController::class)->group(function () {
    Route::post('/refunds/duplicate', 'duplicateRefunds');
});
Route::match(['post'], '/budgets/reconcile', [\App\Http\Controllers\ReconcileBudgetsController::class, 'reconcileBudgets']);
Route::prefix('customers')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleCustomersController::class);
});
Route::match(['post'], '/teams/finalize', [\App\Http\Controllers\FinalizeTeamsController::class, 'finalizeTeams']);
Route::name('orders.reassign')->post('/orders/reassign', \App\Http\Controllers\ReassignOrdersController::class);
Route::prefix('branches')->group(function () {
    Route::post('transfer/{id}', \App\Http\Controllers\TransferBranchesController::class)->where('id', '.*');
});
Route::prefix('donations')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockDonationsController::class);
});
Route::name('accounts.split')->post('/accounts/split', \App\Http\Controllers\SplitAccountsController::class);
Route::controller(\App\Http\Controllers\SuspendListingsController::class)->group(function () {
    Route::post('/listings/suspend', 'suspendListings');
});
Route::name('prices.schedule')->post('/prices/schedule', \App\Http\Controllers\SchedulePricesController::class);
Route::name('shipments.lock')->post('/shipments/lock', \App\Http\Controllers\LockShipmentsController::class);
Route::match(['post'], '/partners/lock', [\App\Http\Controllers\LockPartnersController::class, 'lockPartners']);
Route::controller(\App\Http\Controllers\TransferLeadsController::class)->group(function () {
    Route::post('/leads/transfer', 'transferLeads');
});
Route::match(['post'], '/proposals/split', [\App\Http\Controllers\SplitProposalsController::class, 'splitProposals']);
Route::controller(\App\Http\Controllers\ListSeasonsController::class)->group(function () {
    Route::post('/seasons/list', 'listSeasons');
});
Route::name('rosters.estimate')->post('/rosters/estimate', \App\Http\Controllers\EstimateRostersController::class);
Route::match(['post'], '/reservations/reconcile', [\App\Http\Controllers\ReconcileReservationsController::class, 'reconcileReservations']);
Route::controller(\App\Http\Controllers\CreatePayoutsController::class)->group(function () {
    Route::post('/payouts/create', 'createPayouts');
});
Route::prefix('tenants')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendTenantsController::class);
});
Route::match(['post'], '/warranties/schedule', [\App\Http\Controllers\ScheduleWarrantiesController::class, 'scheduleWarranties']);
Route::prefix('prices')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePricesController::class);
});
Route::name('tickets.confirm')->post('/tickets/confirm', \App\Http\Controllers\ConfirmTicketsController::class);
Route::match(['post'], '/reviews/review', [\App\Http\Controllers\ReviewReviewsController::class, 'reviewReviews']);
Route::prefix('budgets')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveBudgetsController::class);
});
Route::prefix('leases')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseLeasesController::class);
});
Route::prefix('lots')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyLotsController::class);
});
Route::name('bids.show')->post('/bids/show', \App\Http\Controllers\ShowBidsController::class);
Route::name('products.approve')->post('/products/approve', \App\Http\Controllers\ApproveProductsController::class);
Route::match(['post'], '/articles/close', [\App\Http\Controllers\CloseArticlesController::class, 'closeArticles']);
Route::name('vendors.cancel')->post('/vendors/cancel', \App\Http\Controllers\CancelVendorsController::class);
Route::prefix('bookings')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelBookingsController::class);
});
Route::prefix('tasks')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeTasksController::class);
});
Route::prefix('campaigns')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseCampaignsController::class);
});
Route::match(['post'], '/itineraries/summarize/{id}', [\App\Http\Controllers\SummarizeItinerariesController::class, 'summarizeItineraries'])->where('id', '.*');
Route::match(['post'], '/packages/approve', [\App\Http\Controllers\ApprovePackagesController::class, 'approvePackages']);
Route::name('itineraries.resume')->post('/itineraries/resume', \App\Http\Controllers\ResumeItinerariesController::class);
Route::prefix('facilities')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendFacilitiesController::class);
});
Route::prefix('registrations')->group(function () {
    Route::post('list', \App\Http\Controllers\ListRegistrationsController::class);
});
Route::controller(\App\Http\Controllers\PauseReturnsController::class)->group(function () {
    Route::post('/returns/pause', 'pauseReturns');
});
Route::prefix('portfolios')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcilePortfoliosController::class);
});
Route::prefix('benefits')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateBenefitsController::class);
});
Route::name('quotes.finalize')->post('/quotes/finalize', \App\Http\Controllers\FinalizeQuotesController::class);
Route::prefix('estimates')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeEstimatesController::class);
});
Route::match(['post'], '/lessons/close', [\App\Http\Controllers\CloseLessonsController::class, 'closeLessons']);
Route::match(['post'], '/balances/track', [\App\Http\Controllers\TrackBalancesController::class, 'trackBalances']);
Route::name('drivers.split')->post('/drivers/split', \App\Http\Controllers\SplitDriversController::class);
Route::prefix('timesheets')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeTimesheetsController::class);
});
Route::match(['post'], '/balances/detail', [\App\Http\Controllers\DetailBalancesController::class, 'detailBalances']);
Route::prefix('timesheets')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveTimesheetsController::class);
});
Route::match(['post'], '/visits/lock', [\App\Http\Controllers\LockVisitsController::class, 'lockVisits']);
Route::prefix('seasons')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeSeasonsController::class);
});
Route::name('credits.detail')->post('/credits/detail', \App\Http\Controllers\DetailCreditsController::class);
Route::controller(\App\Http\Controllers\ReviewVenuesController::class)->group(function () {
    Route::post('/venues/review', 'reviewVenues');
});
Route::controller(\App\Http\Controllers\ArchiveFleetsController::class)->group(function () {
    Route::post('/fleets/archive', 'archiveFleets');
});
Route::name('bids.extend')->post('/bids/extend', \App\Http\Controllers\ExtendBidsController::class);
Route::name('plans.rate')->post('/plans/rate', \App\Http\Controllers\RatePlansController::class);
Route::match(['post'], '/coupons/assign', [\App\Http\Controllers\AssignCouponsController::class, 'assignCoupons']);
Route::match(['post'], '/discounts/schedule', [\App\Http\Controllers\ScheduleDiscountsController::class, 'scheduleDiscounts']);
Route::name('collections.price')->post('/collections/price/{id}', \App\Http\Controllers\PriceCollectionsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\RestoreTenantsController::class)->group(function () {
    Route::post('/tenants/restore', 'restoreTenants');
});
Route::controller(\App\Http\Controllers\ReconcileTransfersController::class)->group(function () {
    Route::post('/transfers/reconcile', 'reconcileTransfers');
});
Route::match(['post'], '/badges/list', [\App\Http\Controllers\ListBadgesController::class, 'listBadges']);
Route::name('prescriptions.plan')->post('/prescriptions/plan', \App\Http\Controllers\PlanPrescriptionsController::class);
Route::controller(\App\Http\Controllers\CancelArticlesController::class)->group(function () {
    Route::post('/articles/cancel', 'cancelArticles');
});
Route::name('contracts.merge')->post('/contracts/merge', \App\Http\Controllers\MergeContractsController::class);
Route::name('reviews.plan')->post('/reviews/plan', \App\Http\Controllers\PlanReviewsController::class);
Route::controller(\App\Http\Controllers\SubmitCouponsController::class)->group(function () {
    Route::post('/coupons/submit', 'submitCoupons');
});
Route::name('guests.batch')->post('/guests/batch', \App\Http\Controllers\BatchGuestsController::class);
Route::prefix('pickups')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishPickupsController::class);
});
Route::controller(\App\Http\Controllers\ShowVouchersController::class)->group(function () {
    Route::post('/vouchers/show', 'showVouchers');
});
Route::prefix('credits')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendCreditsController::class);
});
Route::match(['post'], '/memberships/submit', [\App\Http\Controllers\SubmitMembershipsController::class, 'submitMemberships']);
Route::controller(\App\Http\Controllers\PublishStoresController::class)->group(function () {
    Route::post('/stores/publish', 'publishStores');
});
Route::prefix('prescriptions')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmPrescriptionsController::class);
});
Route::name('discounts.notify')->post('/discounts/notify', \App\Http\Controllers\NotifyDiscountsController::class);
Route::controller(\App\Http\Controllers\ListSegmentsController::class)->group(function () {
    Route::post('/segments/list', 'listSegments');
});
Route::match(['post'], '/tenants/detail', [\App\Http\Controllers\DetailTenantsController::class, 'detailTenants']);
Route::prefix('teams')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldTeamsController::class);
});
Route::match(['post'], '/projects/show', [\App\Http\Controllers\ShowProjectsController::class, 'showProjects']);
Route::controller(\App\Http\Controllers\ReopenPositionsController::class)->group(function () {
    Route::post('/positions/reopen', 'reopenPositions');
});
Route::prefix('pickups')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenPickupsController::class);
});
Route::prefix('shifts')->group(function () {
    Route::post('list', \App\Http\Controllers\ListShiftsController::class);
});
Route::match(['post'], '/trips/split', [\App\Http\Controllers\SplitTripsController::class, 'splitTrips']);
Route::name('patients.update')->post('/patients/update', \App\Http\Controllers\UpdatePatientsController::class);
Route::name('deposits.reopen')->post('/deposits/reopen', \App\Http\Controllers\ReopenDepositsController::class);
Route::prefix('menus')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelMenusController::class);
});
Route::prefix('visits')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchVisitsController::class);
});
Route::controller(\App\Http\Controllers\ScheduleEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/schedule', 'scheduleEnrollments');
});
Route::name('orders.publish')->post('/orders/publish', \App\Http\Controllers\PublishOrdersController::class);
Route::name('branches.create')->post('/branches/create', \App\Http\Controllers\CreateBranchesController::class);
Route::prefix('facilities')->group(function () {
    Route::post('reschedule/{id}', \App\Http\Controllers\RescheduleFacilitiesController::class)->where('id', '.*');
});
Route::name('prices.show')->post('/prices/show', \App\Http\Controllers\ShowPricesController::class);
Route::name('memberships.merge')->post('/memberships/merge', \App\Http\Controllers\MergeMembershipsController::class);
Route::controller(\App\Http\Controllers\ReconcileQuotesController::class)->group(function () {
    Route::post('/quotes/reconcile', 'reconcileQuotes');
});
Route::controller(\App\Http\Controllers\ReservePickupsController::class)->group(function () {
    Route::post('/pickups/reserve/{id}', 'reservePickups')->where('id', '.*');
});
Route::name('loans.resume')->post('/loans/resume', \App\Http\Controllers\ResumeLoansController::class);
Route::name('invoices.hold')->post('/invoices/hold', \App\Http\Controllers\HoldInvoicesController::class);
Route::prefix('positions')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePositionsController::class);
});
Route::controller(\App\Http\Controllers\NotifyAppointmentsController::class)->group(function () {
    Route::post('/appointments/notify', 'notifyAppointments');
});
Route::controller(\App\Http\Controllers\PublishVisitsController::class)->group(function () {
    Route::post('/visits/publish', 'publishVisits');
});
Route::match(['post'], '/devices/tally', [\App\Http\Controllers\TallyDevicesController::class, 'tallyDevices']);
Route::match(['post'], '/badges/prioritize', [\App\Http\Controllers\PrioritizeBadgesController::class, 'prioritizeBadges']);
Route::controller(\App\Http\Controllers\MergeParcelsController::class)->group(function () {
    Route::post('/parcels/merge', 'mergeParcels');
});
Route::name('rewards.resume')->post('/rewards/resume', \App\Http\Controllers\ResumeRewardsController::class);
Route::name('purchases.close')->post('/purchases/close', \App\Http\Controllers\ClosePurchasesController::class);
Route::prefix('guests')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowGuestsController::class);
});
Route::prefix('products')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockProductsController::class);
});
Route::match(['post'], '/contracts/suspend', [\App\Http\Controllers\SuspendContractsController::class, 'suspendContracts']);
Route::prefix('facilities')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinFacilitiesController::class);
});
Route::controller(\App\Http\Controllers\TransferClinicsController::class)->group(function () {
    Route::post('/clinics/transfer', 'transferClinics');
});
Route::prefix('prescriptions')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivatePrescriptionsController::class);
});
Route::match(['post'], '/payouts/restore', [\App\Http\Controllers\RestorePayoutsController::class, 'restorePayouts']);
Route::match(['post'], '/carts/update', [\App\Http\Controllers\UpdateCartsController::class, 'updateCarts']);
Route::prefix('tasks')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseTasksController::class);
});
Route::name('allocations.archive')->post('/allocations/archive', \App\Http\Controllers\ArchiveAllocationsController::class);
Route::name('carts.prioritize')->post('/carts/prioritize', \App\Http\Controllers\PrioritizeCartsController::class);
Route::controller(\App\Http\Controllers\CreateOrdersController::class)->group(function () {
    Route::post('/orders/create', 'createOrders');
});
Route::controller(\App\Http\Controllers\PublishRatingsController::class)->group(function () {
    Route::post('/ratings/publish', 'publishRatings');
});
Route::name('leases.price')->post('/leases/price/{id}', \App\Http\Controllers\PriceLeasesController::class)->where('id', '.*');
Route::name('suppliers.show')->post('/suppliers/show', \App\Http\Controllers\ShowSuppliersController::class);
Route::controller(\App\Http\Controllers\RankBidsController::class)->group(function () {
    Route::post('/bids/rank/{id}', 'rankBids')->where('id', '.*');
});
Route::name('fulfillments.archive')->post('/fulfillments/archive', \App\Http\Controllers\ArchiveFulfillmentsController::class);
Route::match(['post'], '/promotions/pin', [\App\Http\Controllers\PinPromotionsController::class, 'pinPromotions']);
Route::name('contracts.price')->post('/contracts/price', \App\Http\Controllers\PriceContractsController::class);
Route::prefix('warranties')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyWarrantiesController::class);
});
Route::match(['post'], '/batches/reserve', [\App\Http\Controllers\ReserveBatchesController::class, 'reserveBatches']);
Route::controller(\App\Http\Controllers\ApproveTermsController::class)->group(function () {
    Route::post('/terms/approve', 'approveTerms');
});
Route::prefix('appointments')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileAppointmentsController::class);
});
Route::prefix('courses')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignCoursesController::class);
});
Route::name('refunds.extend')->post('/refunds/extend', \App\Http\Controllers\ExtendRefundsController::class);
Route::prefix('positions')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPositionsController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewItinerariesController::class);
});
Route::match(['post'], '/installments/review', [\App\Http\Controllers\ReviewInstallmentsController::class, 'reviewInstallments']);
Route::name('tenants.submit')->post('/tenants/submit', \App\Http\Controllers\SubmitTenantsController::class);
Route::match(['post'], '/leases/assign', [\App\Http\Controllers\AssignLeasesController::class, 'assignLeases']);
Route::name('quotes.close')->post('/quotes/close', \App\Http\Controllers\CloseQuotesController::class);
Route::controller(\App\Http\Controllers\RankRegistrationsController::class)->group(function () {
    Route::post('/registrations/rank', 'rankRegistrations');
});
Route::controller(\App\Http\Controllers\ResumeCampaignsController::class)->group(function () {
    Route::post('/campaigns/resume', 'resumeCampaigns');
});
Route::prefix('fulfillments')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveFulfillmentsController::class);
});
Route::match(['post'], '/categories/create', [\App\Http\Controllers\CreateCategoriesController::class, 'createCategories']);
Route::match(['post'], '/proposals/rank', [\App\Http\Controllers\RankProposalsController::class, 'rankProposals']);
Route::match(['post'], '/partners/update', [\App\Http\Controllers\UpdatePartnersController::class, 'updatePartners']);
Route::match(['post'], '/guests/review', [\App\Http\Controllers\ReviewGuestsController::class, 'reviewGuests']);
Route::controller(\App\Http\Controllers\FinalizeMilestonesController::class)->group(function () {
    Route::post('/milestones/finalize', 'finalizeMilestones');
});
Route::name('suppliers.rate')->post('/suppliers/rate', \App\Http\Controllers\RateSuppliersController::class);
Route::controller(\App\Http\Controllers\UnlockSeasonsController::class)->group(function () {
    Route::post('/seasons/unlock', 'unlockSeasons');
});
Route::name('badges.create')->post('/badges/create', \App\Http\Controllers\CreateBadgesController::class);
Route::prefix('surveys')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitSurveysController::class);
});
Route::name('installments.restore')->post('/installments/restore', \App\Http\Controllers\RestoreInstallmentsController::class);
Route::match(['post'], '/seasons/archive', [\App\Http\Controllers\ArchiveSeasonsController::class, 'archiveSeasons']);
Route::name('appointments.confirm')->post('/appointments/confirm', \App\Http\Controllers\ConfirmAppointmentsController::class);
Route::match(['post'], '/units/update', [\App\Http\Controllers\UpdateUnitsController::class, 'updateUnits']);
Route::match(['post'], '/coupons/notify', [\App\Http\Controllers\NotifyCouponsController::class, 'notifyCoupons']);
Route::prefix('parcels')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinParcelsController::class);
});
Route::match(['post'], '/addresses/price', [\App\Http\Controllers\PriceAddressesController::class, 'priceAddresses']);
Route::match(['post'], '/products/plan', [\App\Http\Controllers\PlanProductsController::class, 'planProducts']);
Route::match(['post'], '/positions/hold', [\App\Http\Controllers\HoldPositionsController::class, 'holdPositions']);
Route::name('receipts.price')->post('/receipts/price', \App\Http\Controllers\PriceReceiptsController::class);
Route::match(['post'], '/warehouses/duplicate', [\App\Http\Controllers\DuplicateWarehousesController::class, 'duplicateWarehouses']);
Route::prefix('rewards')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendRewardsController::class);
});
Route::controller(\App\Http\Controllers\NotifyArticlesController::class)->group(function () {
    Route::post('/articles/notify', 'notifyArticles');
});
Route::controller(\App\Http\Controllers\TransferTrainingsController::class)->group(function () {
    Route::post('/trainings/transfer', 'transferTrainings');
});
Route::controller(\App\Http\Controllers\ShowFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/show/{id}', 'showFulfillments')->where('id', '.*');
});
Route::prefix('purchases')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPurchasesController::class);
});
Route::prefix('benefits')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackBenefitsController::class);
});
Route::controller(\App\Http\Controllers\CancelFacilitiesController::class)->group(function () {
    Route::post('/facilities/cancel', 'cancelFacilities');
});
Route::prefix('reservations')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateReservationsController::class);
});
Route::prefix('partners')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelPartnersController::class);
});
Route::match(['post'], '/segments/batch', [\App\Http\Controllers\BatchSegmentsController::class, 'batchSegments']);
Route::match(['post'], '/budgets/resume', [\App\Http\Controllers\ResumeBudgetsController::class, 'resumeBudgets']);
Route::controller(\App\Http\Controllers\PublishCampaignsController::class)->group(function () {
    Route::post('/campaigns/publish', 'publishCampaigns');
});
Route::match(['post'], '/trips/cancel', [\App\Http\Controllers\CancelTripsController::class, 'cancelTrips']);
Route::match(['post'], '/registrations/tally', [\App\Http\Controllers\TallyRegistrationsController::class, 'tallyRegistrations']);
Route::prefix('courses')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendCoursesController::class);
});
Route::prefix('expenses')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenExpensesController::class);
});
Route::name('terms.summarize')->post('/terms/summarize', \App\Http\Controllers\SummarizeTermsController::class);
Route::controller(\App\Http\Controllers\ShowAccountsController::class)->group(function () {
    Route::post('/accounts/show', 'showAccounts');
});
Route::match(['post'], '/credits/approve', [\App\Http\Controllers\ApproveCreditsController::class, 'approveCredits']);
Route::name('appointments.plan')->post('/appointments/plan', \App\Http\Controllers\PlanAppointmentsController::class);
Route::prefix('terms')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelTermsController::class);
});
Route::prefix('jobs')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateJobsController::class);
});
Route::controller(\App\Http\Controllers\PauseSurveysController::class)->group(function () {
    Route::post('/surveys/pause', 'pauseSurveys');
});
Route::controller(\App\Http\Controllers\LockMenusController::class)->group(function () {
    Route::post('/menus/lock', 'lockMenus');
});
Route::name('products.show')->post('/products/show/{id}', \App\Http\Controllers\ShowProductsController::class)->where('id', '.*');
Route::match(['post'], '/itineraries/rank', [\App\Http\Controllers\RankItinerariesController::class, 'rankItineraries']);
Route::prefix('memberships')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitMembershipsController::class);
});
Route::match(['post'], '/events/merge', [\App\Http\Controllers\MergeEventsController::class, 'mergeEvents']);
Route::match(['post'], '/workorders/reconcile', [\App\Http\Controllers\ReconcileWorkordersController::class, 'reconcileWorkorders']);
Route::controller(\App\Http\Controllers\ActivatePledgesController::class)->group(function () {
    Route::post('/pledges/activate', 'activatePledges');
});
Route::match(['post'], '/purchases/notify', [\App\Http\Controllers\NotifyPurchasesController::class, 'notifyPurchases']);
Route::prefix('trips')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeTripsController::class);
});
Route::controller(\App\Http\Controllers\RankDiscountsController::class)->group(function () {
    Route::post('/discounts/rank', 'rankDiscounts');
});
Route::name('trips.reopen')->post('/trips/reopen', \App\Http\Controllers\ReopenTripsController::class);
Route::name('inspections.schedule')->post('/inspections/schedule', \App\Http\Controllers\ScheduleInspectionsController::class);
Route::name('installments.archive')->post('/installments/archive', \App\Http\Controllers\ArchiveInstallmentsController::class);
Route::prefix('carts')->group(function () {
    Route::post('list', \App\Http\Controllers\ListCartsController::class);
});
Route::name('departments.extend')->post('/departments/extend', \App\Http\Controllers\ExtendDepartmentsController::class);
Route::name('transfers.confirm')->post('/transfers/confirm', \App\Http\Controllers\ConfirmTransfersController::class);
Route::match(['post'], '/benefits/restore', [\App\Http\Controllers\RestoreBenefitsController::class, 'restoreBenefits']);
Route::match(['post'], '/terms/plan', [\App\Http\Controllers\PlanTermsController::class, 'planTerms']);
Route::prefix('carts')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileCartsController::class);
});
Route::controller(\App\Http\Controllers\PauseReviewsController::class)->group(function () {
    Route::post('/reviews/pause', 'pauseReviews');
});
Route::match(['post'], '/vehicles/summarize', [\App\Http\Controllers\SummarizeVehiclesController::class, 'summarizeVehicles']);
Route::controller(\App\Http\Controllers\ReopenAssetsController::class)->group(function () {
    Route::post('/assets/reopen/{id}', 'reopenAssets')->where('id', '.*');
});
Route::name('installments.publish')->post('/installments/publish', \App\Http\Controllers\PublishInstallmentsController::class);
Route::match(['post'], '/receipts/lock', [\App\Http\Controllers\LockReceiptsController::class, 'lockReceipts']);
Route::name('periods.assign')->post('/periods/assign', \App\Http\Controllers\AssignPeriodsController::class);
Route::name('categories.settle')->post('/categories/settle', \App\Http\Controllers\SettleCategoriesController::class);
Route::match(['post'], '/articles/prioritize', [\App\Http\Controllers\PrioritizeArticlesController::class, 'prioritizeArticles']);
Route::controller(\App\Http\Controllers\PlanPackagesController::class)->group(function () {
    Route::post('/packages/plan', 'planPackages');
});
Route::controller(\App\Http\Controllers\UpdatePayoutsController::class)->group(function () {
    Route::post('/payouts/update', 'updatePayouts');
});
Route::match(['post'], '/carriers/prioritize', [\App\Http\Controllers\PrioritizeCarriersController::class, 'prioritizeCarriers']);
Route::match(['post'], '/jobs/tally', [\App\Http\Controllers\TallyJobsController::class, 'tallyJobs']);
Route::name('quotes.submit')->post('/quotes/submit', \App\Http\Controllers\SubmitQuotesController::class);
Route::controller(\App\Http\Controllers\SuspendJobsController::class)->group(function () {
    Route::post('/jobs/suspend', 'suspendJobs');
});
Route::match(['post'], '/clinics/submit', [\App\Http\Controllers\SubmitClinicsController::class, 'submitClinics']);
Route::name('vendors.batch')->post('/vendors/batch', \App\Http\Controllers\BatchVendorsController::class);
Route::prefix('prescriptions')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignPrescriptionsController::class);
});
Route::match(['post'], '/prices/plan', [\App\Http\Controllers\PlanPricesController::class, 'planPrices']);
Route::match(['post'], '/agreements/publish/{id}', [\App\Http\Controllers\PublishAgreementsController::class, 'publishAgreements'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ReviewBatchesController::class)->group(function () {
    Route::post('/batches/review', 'reviewBatches');
});
Route::match(['post'], '/teams/restore', [\App\Http\Controllers\RestoreTeamsController::class, 'restoreTeams']);
Route::name('portfolios.merge')->post('/portfolios/merge', \App\Http\Controllers\MergePortfoliosController::class);
Route::prefix('portfolios')->group(function () {
    Route::post('price', \App\Http\Controllers\PricePortfoliosController::class);
});
Route::match(['post'], '/pledges/track', [\App\Http\Controllers\TrackPledgesController::class, 'trackPledges']);
Route::name('orders.hold')->post('/orders/hold', \App\Http\Controllers\HoldOrdersController::class);
Route::match(['post'], '/prices/rank/{id}', [\App\Http\Controllers\RankPricesController::class, 'rankPrices'])->where('id', '.*');
Route::prefix('wishlists')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateWishlistsController::class);
});
Route::match(['post'], '/partners/price', [\App\Http\Controllers\PricePartnersController::class, 'pricePartners']);
Route::prefix('addresses')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankAddressesController::class);
});
Route::controller(\App\Http\Controllers\SuspendVisitsController::class)->group(function () {
    Route::post('/visits/suspend', 'suspendVisits');
});
Route::name('invoices.transfer')->post('/invoices/transfer', \App\Http\Controllers\TransferInvoicesController::class);
Route::controller(\App\Http\Controllers\DetailOrdersController::class)->group(function () {
    Route::post('/orders/detail', 'detailOrders');
});
Route::controller(\App\Http\Controllers\HoldChannelsController::class)->group(function () {
    Route::post('/channels/hold', 'holdChannels');
});
Route::match(['post'], '/tenants/approve', [\App\Http\Controllers\ApproveTenantsController::class, 'approveTenants']);
Route::match(['post'], '/contacts/cancel', [\App\Http\Controllers\CancelContactsController::class, 'cancelContacts']);
Route::match(['post'], '/wishlists/pause/{id}', [\App\Http\Controllers\PauseWishlistsController::class, 'pauseWishlists'])->where('id', '.*');
Route::controller(\App\Http\Controllers\UnlockContractsController::class)->group(function () {
    Route::post('/contracts/unlock/{id}', 'unlockContracts')->where('id', '.*');
});
Route::prefix('packages')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignPackagesController::class);
});
Route::prefix('rentals')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceRentalsController::class);
});
Route::prefix('campaigns')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeCampaignsController::class);
});
Route::controller(\App\Http\Controllers\SettleRegistrationsController::class)->group(function () {
    Route::post('/registrations/settle', 'settleRegistrations');
});
Route::match(['post'], '/contacts/estimate/{id}', [\App\Http\Controllers\EstimateContactsController::class, 'estimateContacts'])->where('id', '.*');
Route::name('segments.duplicate')->post('/segments/duplicate', \App\Http\Controllers\DuplicateSegmentsController::class);
Route::name('kits.reconcile')->post('/kits/reconcile', \App\Http\Controllers\ReconcileKitsController::class);
Route::prefix('assets')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeAssetsController::class);
});
Route::match(['post'], '/pickups/approve', [\App\Http\Controllers\ApprovePickupsController::class, 'approvePickups']);
Route::controller(\App\Http\Controllers\ReschedulePlansController::class)->group(function () {
    Route::post('/plans/reschedule', 'reschedulePlans');
});
Route::prefix('batches')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowBatchesController::class);
});
Route::prefix('tenants')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeTenantsController::class);
});
Route::match(['post'], '/returns/resume', [\App\Http\Controllers\ResumeReturnsController::class, 'resumeReturns']);
Route::name('tours.duplicate')->post('/tours/duplicate', \App\Http\Controllers\DuplicateToursController::class);
Route::controller(\App\Http\Controllers\EstimateReceiptsController::class)->group(function () {
    Route::post('/receipts/estimate', 'estimateReceipts');
});
Route::name('contracts.duplicate')->post('/contracts/duplicate', \App\Http\Controllers\DuplicateContractsController::class);
Route::prefix('products')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileProductsController::class);
});
Route::match(['post'], '/benefits/show', [\App\Http\Controllers\ShowBenefitsController::class, 'showBenefits']);
Route::name('loans.pin')->post('/loans/pin', \App\Http\Controllers\PinLoansController::class);
Route::prefix('balances')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelBalancesController::class);
});
Route::match(['post'], '/deliveries/resume', [\App\Http\Controllers\ResumeDeliveriesController::class, 'resumeDeliveries']);
Route::name('prescriptions.settle')->post('/prescriptions/settle', \App\Http\Controllers\SettlePrescriptionsController::class);
Route::match(['post'], '/agreements/reschedule', [\App\Http\Controllers\RescheduleAgreementsController::class, 'rescheduleAgreements']);
Route::prefix('lessons')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockLessonsController::class);
});
Route::match(['post'], '/vouchers/summarize', [\App\Http\Controllers\SummarizeVouchersController::class, 'summarizeVouchers']);
Route::match(['post'], '/warranties/duplicate', [\App\Http\Controllers\DuplicateWarrantiesController::class, 'duplicateWarranties']);
Route::name('tickets.archive')->post('/tickets/archive', \App\Http\Controllers\ArchiveTicketsController::class);
Route::name('products.duplicate')->post('/products/duplicate', \App\Http\Controllers\DuplicateProductsController::class);
Route::match(['post'], '/kits/pin/{id}', [\App\Http\Controllers\PinKitsController::class, 'pinKits'])->where('id', '.*');
Route::name('orders.submit')->post('/orders/submit', \App\Http\Controllers\SubmitOrdersController::class);
Route::prefix('deposits')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendDepositsController::class);
});
Route::prefix('rentals')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignRentalsController::class);
});
Route::controller(\App\Http\Controllers\PinDonationsController::class)->group(function () {
    Route::post('/donations/pin', 'pinDonations');
});
Route::prefix('seasons')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeSeasonsController::class);
});
Route::match(['post'], '/reservations/settle', [\App\Http\Controllers\SettleReservationsController::class, 'settleReservations']);
Route::match(['post'], '/contracts/notify', [\App\Http\Controllers\NotifyContractsController::class, 'notifyContracts']);
Route::name('returns.rate')->post('/returns/rate', \App\Http\Controllers\RateReturnsController::class);
Route::name('stores.assign')->post('/stores/assign', \App\Http\Controllers\AssignStoresController::class);
Route::match(['post'], '/promotions/settle', [\App\Http\Controllers\SettlePromotionsController::class, 'settlePromotions']);
Route::controller(\App\Http\Controllers\PlanLoansController::class)->group(function () {
    Route::post('/loans/plan', 'planLoans');
});
Route::prefix('deposits')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockDepositsController::class);
});
Route::prefix('locations')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveLocationsController::class);
});
Route::controller(\App\Http\Controllers\SettleLessonsController::class)->group(function () {
    Route::post('/lessons/settle', 'settleLessons');
});
Route::name('teams.close')->post('/teams/close', \App\Http\Controllers\CloseTeamsController::class);
Route::controller(\App\Http\Controllers\ReassignProjectsController::class)->group(function () {
    Route::post('/projects/reassign', 'reassignProjects');
});
Route::match(['post'], '/channels/resume', [\App\Http\Controllers\ResumeChannelsController::class, 'resumeChannels']);
Route::prefix('fleets')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailFleetsController::class);
});
Route::prefix('milestones')->group(function () {
    Route::post('merge/{id}', \App\Http\Controllers\MergeMilestonesController::class)->where('id', '.*');
});
Route::match(['post'], '/subscriptions/prioritize', [\App\Http\Controllers\PrioritizeSubscriptionsController::class, 'prioritizeSubscriptions']);
Route::name('agreements.tally')->post('/agreements/tally', \App\Http\Controllers\TallyAgreementsController::class);
Route::prefix('jobs')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateJobsController::class);
});
Route::match(['post'], '/carts/plan', [\App\Http\Controllers\PlanCartsController::class, 'planCarts']);
Route::name('periods.pin')->post('/periods/pin', \App\Http\Controllers\PinPeriodsController::class);
Route::name('parcels.reconcile')->post('/parcels/reconcile', \App\Http\Controllers\ReconcileParcelsController::class);
Route::controller(\App\Http\Controllers\LockArticlesController::class)->group(function () {
    Route::post('/articles/lock', 'lockArticles');
});
Route::prefix('menus')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveMenusController::class);
});
Route::controller(\App\Http\Controllers\ShowInspectionsController::class)->group(function () {
    Route::post('/inspections/show', 'showInspections');
});
Route::controller(\App\Http\Controllers\RateTicketsController::class)->group(function () {
    Route::post('/tickets/rate', 'rateTickets');
});
Route::match(['post'], '/clinics/notify', [\App\Http\Controllers\NotifyClinicsController::class, 'notifyClinics']);
Route::name('trainings.schedule')->post('/trainings/schedule', \App\Http\Controllers\ScheduleTrainingsController::class);
Route::name('patients.reopen')->post('/patients/reopen', \App\Http\Controllers\ReopenPatientsController::class);
Route::name('shipments.reschedule')->post('/shipments/reschedule', \App\Http\Controllers\RescheduleShipmentsController::class);
Route::match(['post'], '/trainings/settle', [\App\Http\Controllers\SettleTrainingsController::class, 'settleTrainings']);
Route::prefix('contracts')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseContractsController::class);
});
Route::name('locations.list')->post('/locations/list', \App\Http\Controllers\ListLocationsController::class);
Route::name('invoices.tally')->post('/invoices/tally', \App\Http\Controllers\TallyInvoicesController::class);
Route::prefix('courses')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCoursesController::class);
});
Route::prefix('discounts')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleDiscountsController::class);
});
Route::match(['post'], '/products/rate', [\App\Http\Controllers\RateProductsController::class, 'rateProducts']);
Route::prefix('contracts')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanContractsController::class);
});
Route::prefix('balances')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeBalancesController::class);
});
Route::prefix('departments')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileDepartmentsController::class);
});
Route::name('categories.review')->post('/categories/review', \App\Http\Controllers\ReviewCategoriesController::class);
Route::match(['post'], '/branches/restore', [\App\Http\Controllers\RestoreBranchesController::class, 'restoreBranches']);
Route::name('vehicles.rank')->post('/vehicles/rank', \App\Http\Controllers\RankVehiclesController::class);
Route::name('lots.rate')->post('/lots/rate', \App\Http\Controllers\RateLotsController::class);
Route::match(['post'], '/loans/tally', [\App\Http\Controllers\TallyLoansController::class, 'tallyLoans']);
Route::prefix('claims')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitClaimsController::class);
});
Route::match(['post'], '/fulfillments/reschedule', [\App\Http\Controllers\RescheduleFulfillmentsController::class, 'rescheduleFulfillments']);
Route::name('prices.duplicate')->post('/prices/duplicate', \App\Http\Controllers\DuplicatePricesController::class);
Route::match(['post'], '/timesheets/estimate', [\App\Http\Controllers\EstimateTimesheetsController::class, 'estimateTimesheets']);
Route::name('categories.schedule')->post('/categories/schedule', \App\Http\Controllers\ScheduleCategoriesController::class);
Route::prefix('vendors')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishVendorsController::class);
});
Route::prefix('customers')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveCustomersController::class);
});
Route::match(['post'], '/parcels/estimate', [\App\Http\Controllers\EstimateParcelsController::class, 'estimateParcels']);
Route::prefix('lessons')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignLessonsController::class);
});
Route::prefix('expenses')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinExpensesController::class);
});
Route::prefix('workorders')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateWorkordersController::class);
});
Route::prefix('rosters')->group(function () {
    Route::post('reassign/{id}', \App\Http\Controllers\ReassignRostersController::class)->where('id', '.*');
});
Route::name('discounts.extend')->post('/discounts/extend', \App\Http\Controllers\ExtendDiscountsController::class);
Route::match(['post'], '/trainings/archive', [\App\Http\Controllers\ArchiveTrainingsController::class, 'archiveTrainings']);
Route::name('agreements.suspend')->post('/agreements/suspend', \App\Http\Controllers\SuspendAgreementsController::class);
Route::name('prescriptions.detail')->post('/prescriptions/detail', \App\Http\Controllers\DetailPrescriptionsController::class);
Route::prefix('reservations')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeReservationsController::class);
});
Route::name('teams.reconcile')->post('/teams/reconcile', \App\Http\Controllers\ReconcileTeamsController::class);
Route::match(['post'], '/patients/publish', [\App\Http\Controllers\PublishPatientsController::class, 'publishPatients']);
Route::name('positions.estimate')->post('/positions/estimate', \App\Http\Controllers\EstimatePositionsController::class);
Route::name('accounts.plan')->post('/accounts/plan', \App\Http\Controllers\PlanAccountsController::class);
Route::match(['post'], '/enrollments/review', [\App\Http\Controllers\ReviewEnrollmentsController::class, 'reviewEnrollments']);
Route::controller(\App\Http\Controllers\TransferVenuesController::class)->group(function () {
    Route::post('/venues/transfer', 'transferVenues');
});
Route::name('jobs.transfer')->post('/jobs/transfer', \App\Http\Controllers\TransferJobsController::class);
Route::name('warranties.plan')->post('/warranties/plan', \App\Http\Controllers\PlanWarrantiesController::class);
Route::match(['post'], '/venues/summarize/{id}', [\App\Http\Controllers\SummarizeVenuesController::class, 'summarizeVenues'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ResumeRegistrationsController::class)->group(function () {
    Route::post('/registrations/resume', 'resumeRegistrations');
});
Route::name('appointments.reserve')->post('/appointments/reserve', \App\Http\Controllers\ReserveAppointmentsController::class);
Route::name('inspections.rate')->post('/inspections/rate/{id}', \App\Http\Controllers\RateInspectionsController::class)->where('id', '.*');
Route::match(['post'], '/channels/create', [\App\Http\Controllers\CreateChannelsController::class, 'createChannels']);
Route::prefix('donations')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendDonationsController::class);
});
Route::name('workorders.estimate')->post('/workorders/estimate', \App\Http\Controllers\EstimateWorkordersController::class);
Route::controller(\App\Http\Controllers\LockTransfersController::class)->group(function () {
    Route::post('/transfers/lock', 'lockTransfers');
});
Route::prefix('projects')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewProjectsController::class);
});
Route::name('returns.archive')->post('/returns/archive', \App\Http\Controllers\ArchiveReturnsController::class);
Route::prefix('itineraries')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenItinerariesController::class);
});
Route::match(['post'], '/timesheets/finalize', [\App\Http\Controllers\FinalizeTimesheetsController::class, 'finalizeTimesheets']);
Route::prefix('promotions')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePromotionsController::class);
});
Route::prefix('suppliers')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishSuppliersController::class);
});
Route::name('segments.submit')->post('/segments/submit', \App\Http\Controllers\SubmitSegmentsController::class);
Route::controller(\App\Http\Controllers\PauseAllocationsController::class)->group(function () {
    Route::post('/allocations/pause', 'pauseAllocations');
});
Route::name('menus.track')->post('/menus/track', \App\Http\Controllers\TrackMenusController::class);
Route::match(['post'], '/kits/assign', [\App\Http\Controllers\AssignKitsController::class, 'assignKits']);
Route::name('installments.lock')->post('/installments/lock', \App\Http\Controllers\LockInstallmentsController::class);
Route::prefix('budgets')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinBudgetsController::class);
});
Route::name('quotes.batch')->post('/quotes/batch', \App\Http\Controllers\BatchQuotesController::class);
Route::prefix('ratings')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveRatingsController::class);
});
Route::prefix('events')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveEventsController::class);
});
Route::match(['post'], '/packages/schedule', [\App\Http\Controllers\SchedulePackagesController::class, 'schedulePackages']);
Route::prefix('seasons')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenSeasonsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleReviewsController::class)->group(function () {
    Route::post('/reviews/reschedule', 'rescheduleReviews');
});
Route::controller(\App\Http\Controllers\MergeFleetsController::class)->group(function () {
    Route::post('/fleets/merge', 'mergeFleets');
});
Route::prefix('segments')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleSegmentsController::class);
});
Route::name('rosters.resume')->post('/rosters/resume', \App\Http\Controllers\ResumeRostersController::class);
Route::name('proposals.archive')->post('/proposals/archive', \App\Http\Controllers\ArchiveProposalsController::class);
Route::controller(\App\Http\Controllers\TransferProductsController::class)->group(function () {
    Route::post('/products/transfer', 'transferProducts');
});
Route::prefix('shifts')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackShiftsController::class);
});
Route::match(['post'], '/reservations/track', [\App\Http\Controllers\TrackReservationsController::class, 'trackReservations']);
Route::match(['post'], '/forecasts/resume/{id}', [\App\Http\Controllers\ResumeForecastsController::class, 'resumeForecasts'])->where('id', '.*');
Route::controller(\App\Http\Controllers\MergeRewardsController::class)->group(function () {
    Route::post('/rewards/merge', 'mergeRewards');
});
Route::prefix('trainings')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeTrainingsController::class);
});
Route::name('tasks.review')->post('/tasks/review', \App\Http\Controllers\ReviewTasksController::class);
Route::match(['post'], '/deposits/transfer', [\App\Http\Controllers\TransferDepositsController::class, 'transferDeposits']);
Route::match(['post'], '/facilities/publish/{id}', [\App\Http\Controllers\PublishFacilitiesController::class, 'publishFacilities'])->where('id', '.*');
Route::prefix('warehouses')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeWarehousesController::class);
});
Route::name('proposals.update')->post('/proposals/update', \App\Http\Controllers\UpdateProposalsController::class);
Route::prefix('devices')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishDevicesController::class);
});
Route::prefix('payouts')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPayoutsController::class);
});
Route::match(['post'], '/guests/notify', [\App\Http\Controllers\NotifyGuestsController::class, 'notifyGuests']);
Route::match(['post'], '/departments/plan', [\App\Http\Controllers\PlanDepartmentsController::class, 'planDepartments']);
Route::prefix('proposals')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignProposalsController::class);
});
Route::prefix('seasons')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockSeasonsController::class);
});
Route::prefix('campaigns')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockCampaignsController::class);
});
Route::name('shifts.submit')->post('/shifts/submit', \App\Http\Controllers\SubmitShiftsController::class);
Route::controller(\App\Http\Controllers\FinalizeProposalsController::class)->group(function () {
    Route::post('/proposals/finalize', 'finalizeProposals');
});
Route::name('dispatches.reserve')->post('/dispatches/reserve', \App\Http\Controllers\ReserveDispatchesController::class);
Route::name('locations.detail')->post('/locations/detail', \App\Http\Controllers\DetailLocationsController::class);
Route::controller(\App\Http\Controllers\PausePricesController::class)->group(function () {
    Route::post('/prices/pause', 'pausePrices');
});
Route::name('clinics.summarize')->post('/clinics/summarize', \App\Http\Controllers\SummarizeClinicsController::class);
Route::prefix('prescriptions')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankPrescriptionsController::class);
});
Route::name('deliveries.pin')->post('/deliveries/pin', \App\Http\Controllers\PinDeliveriesController::class);
Route::name('budgets.prioritize')->post('/budgets/prioritize', \App\Http\Controllers\PrioritizeBudgetsController::class);
Route::match(['post'], '/subscriptions/list', [\App\Http\Controllers\ListSubscriptionsController::class, 'listSubscriptions']);
Route::prefix('lots')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferLotsController::class);
});
Route::prefix('warranties')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileWarrantiesController::class);
});
Route::match(['post'], '/orders/duplicate', [\App\Http\Controllers\DuplicateOrdersController::class, 'duplicateOrders']);
Route::match(['post'], '/venues/resume', [\App\Http\Controllers\ResumeVenuesController::class, 'resumeVenues']);
Route::prefix('inspections')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateInspectionsController::class);
});
Route::controller(\App\Http\Controllers\RestoreReviewsController::class)->group(function () {
    Route::post('/reviews/restore', 'restoreReviews');
});
Route::prefix('claims')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelClaimsController::class);
});
Route::name('proposals.summarize')->post('/proposals/summarize', \App\Http\Controllers\SummarizeProposalsController::class);
Route::prefix('facilities')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileFacilitiesController::class);
});
Route::prefix('articles')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitArticlesController::class);
});
Route::name('fleets.rate')->post('/fleets/rate', \App\Http\Controllers\RateFleetsController::class);
Route::name('claims.detail')->post('/claims/detail', \App\Http\Controllers\DetailClaimsController::class);
Route::prefix('suppliers')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreSuppliersController::class);
});
Route::name('enrollments.split')->post('/enrollments/split', \App\Http\Controllers\SplitEnrollmentsController::class);
Route::prefix('tenants')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateTenantsController::class);
});
Route::controller(\App\Http\Controllers\SplitCreditsController::class)->group(function () {
    Route::post('/credits/split', 'splitCredits');
});
Route::match(['post'], '/assets/batch', [\App\Http\Controllers\BatchAssetsController::class, 'batchAssets']);
Route::match(['post'], '/categories/unlock', [\App\Http\Controllers\UnlockCategoriesController::class, 'unlockCategories']);
Route::name('categories.pin')->post('/categories/pin/{id}', \App\Http\Controllers\PinCategoriesController::class)->where('id', '.*');
Route::match(['post'], '/reviews/cancel', [\App\Http\Controllers\CancelReviewsController::class, 'cancelReviews']);
Route::match(['post'], '/receipts/notify', [\App\Http\Controllers\NotifyReceiptsController::class, 'notifyReceipts']);
Route::match(['post'], '/branches/summarize', [\App\Http\Controllers\SummarizeBranchesController::class, 'summarizeBranches']);
Route::match(['post'], '/forecasts/reconcile', [\App\Http\Controllers\ReconcileForecastsController::class, 'reconcileForecasts']);
Route::match(['post'], '/prices/cancel', [\App\Http\Controllers\CancelPricesController::class, 'cancelPrices']);
Route::name('prescriptions.pause')->post('/prescriptions/pause', \App\Http\Controllers\PausePrescriptionsController::class);
Route::match(['post'], '/warranties/resume', [\App\Http\Controllers\ResumeWarrantiesController::class, 'resumeWarranties']);
Route::match(['post'], '/leases/unlock', [\App\Http\Controllers\UnlockLeasesController::class, 'unlockLeases']);
Route::name('bookings.pause')->post('/bookings/pause', \App\Http\Controllers\PauseBookingsController::class);
Route::controller(\App\Http\Controllers\TransferGrantsController::class)->group(function () {
    Route::post('/grants/transfer', 'transferGrants');
});
Route::prefix('enrollments')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeEnrollmentsController::class);
});
Route::controller(\App\Http\Controllers\RateDriversController::class)->group(function () {
    Route::post('/drivers/rate', 'rateDrivers');
});
Route::prefix('tenants')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferTenantsController::class);
});
Route::name('tours.close')->post('/tours/close', \App\Http\Controllers\CloseToursController::class);
Route::match(['post'], '/rewards/reassign', [\App\Http\Controllers\ReassignRewardsController::class, 'reassignRewards']);
Route::match(['post'], '/invoices/split', [\App\Http\Controllers\SplitInvoicesController::class, 'splitInvoices']);
Route::name('installments.settle')->post('/installments/settle', \App\Http\Controllers\SettleInstallmentsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeDispatchesController::class);
});
Route::controller(\App\Http\Controllers\DuplicateVouchersController::class)->group(function () {
    Route::post('/vouchers/duplicate', 'duplicateVouchers');
});
Route::name('pickups.activate')->post('/pickups/activate', \App\Http\Controllers\ActivatePickupsController::class);
Route::prefix('menus')->group(function () {
    Route::post('prioritize/{id}', \App\Http\Controllers\PrioritizeMenusController::class)->where('id', '.*');
});
Route::prefix('rewards')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyRewardsController::class);
});
Route::match(['post'], '/prescriptions/publish', [\App\Http\Controllers\PublishPrescriptionsController::class, 'publishPrescriptions']);
Route::controller(\App\Http\Controllers\DetailBatchesController::class)->group(function () {
    Route::post('/batches/detail', 'detailBatches');
});
Route::prefix('badges')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishBadgesController::class);
});
Route::controller(\App\Http\Controllers\NotifyDonationsController::class)->group(function () {
    Route::post('/donations/notify', 'notifyDonations');
});
Route::controller(\App\Http\Controllers\ConfirmArticlesController::class)->group(function () {
    Route::post('/articles/confirm', 'confirmArticles');
});
Route::controller(\App\Http\Controllers\NotifyTasksController::class)->group(function () {
    Route::post('/tasks/notify', 'notifyTasks');
});
Route::prefix('milestones')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleMilestonesController::class);
});
Route::name('memberships.price')->post('/memberships/price', \App\Http\Controllers\PriceMembershipsController::class);
Route::name('courses.unlock')->post('/courses/unlock', \App\Http\Controllers\UnlockCoursesController::class);
Route::prefix('assets')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldAssetsController::class);
});
Route::name('promotions.rank')->post('/promotions/rank', \App\Http\Controllers\RankPromotionsController::class);
Route::prefix('loans')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateLoansController::class);
});
Route::name('suppliers.activate')->post('/suppliers/activate', \App\Http\Controllers\ActivateSuppliersController::class);
Route::prefix('fulfillments')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenFulfillmentsController::class);
});
Route::name('memberships.settle')->post('/memberships/settle', \App\Http\Controllers\SettleMembershipsController::class);
Route::match(['post'], '/workorders/resume', [\App\Http\Controllers\ResumeWorkordersController::class, 'resumeWorkorders']);
Route::name('partners.split')->post('/partners/split', \App\Http\Controllers\SplitPartnersController::class);
Route::match(['post'], '/contracts/restore', [\App\Http\Controllers\RestoreContractsController::class, 'restoreContracts']);
Route::match(['post'], '/programs/duplicate', [\App\Http\Controllers\DuplicateProgramsController::class, 'duplicatePrograms']);
Route::name('products.activate')->post('/products/activate', \App\Http\Controllers\ActivateProductsController::class);
Route::controller(\App\Http\Controllers\ReopenVouchersController::class)->group(function () {
    Route::post('/vouchers/reopen', 'reopenVouchers');
});
Route::match(['post'], '/loans/transfer', [\App\Http\Controllers\TransferLoansController::class, 'transferLoans']);
Route::prefix('payments')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignPaymentsController::class);
});
Route::controller(\App\Http\Controllers\MergeWarrantiesController::class)->group(function () {
    Route::post('/warranties/merge', 'mergeWarranties');
});
Route::match(['post'], '/contracts/pin', [\App\Http\Controllers\PinContractsController::class, 'pinContracts']);
Route::controller(\App\Http\Controllers\CloseBudgetsController::class)->group(function () {
    Route::post('/budgets/close', 'closeBudgets');
});
Route::match(['post'], '/deliveries/price', [\App\Http\Controllers\PriceDeliveriesController::class, 'priceDeliveries']);
Route::prefix('grants')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishGrantsController::class);
});
Route::match(['post'], '/fulfillments/reserve', [\App\Http\Controllers\ReserveFulfillmentsController::class, 'reserveFulfillments']);
Route::controller(\App\Http\Controllers\EstimateReviewsController::class)->group(function () {
    Route::post('/reviews/estimate', 'estimateReviews');
});
Route::name('devices.pin')->post('/devices/pin', \App\Http\Controllers\PinDevicesController::class);
Route::controller(\App\Http\Controllers\ReviewReservationsController::class)->group(function () {
    Route::post('/reservations/review', 'reviewReservations');
});
Route::match(['post'], '/registrations/schedule', [\App\Http\Controllers\ScheduleRegistrationsController::class, 'scheduleRegistrations']);
Route::match(['post'], '/venues/batch', [\App\Http\Controllers\BatchVenuesController::class, 'batchVenues']);
Route::prefix('allocations')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyAllocationsController::class);
});
Route::controller(\App\Http\Controllers\TrackLoansController::class)->group(function () {
    Route::post('/loans/track', 'trackLoans');
});
Route::match(['post'], '/memberships/reassign', [\App\Http\Controllers\ReassignMembershipsController::class, 'reassignMemberships']);
Route::prefix('channels')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishChannelsController::class);
});
Route::match(['post'], '/courses/rate', [\App\Http\Controllers\RateCoursesController::class, 'rateCourses']);
Route::prefix('projects')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeProjectsController::class);
});
Route::match(['post'], '/kits/rank', [\App\Http\Controllers\RankKitsController::class, 'rankKits']);
Route::name('grants.approve')->post('/grants/approve', \App\Http\Controllers\ApproveGrantsController::class);
Route::match(['post'], '/categories/pause', [\App\Http\Controllers\PauseCategoriesController::class, 'pauseCategories']);
Route::prefix('shifts')->group(function () {
    Route::post('batch/{id}', \App\Http\Controllers\BatchShiftsController::class)->where('id', '.*');
});
Route::prefix('inspections')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeInspectionsController::class);
});
Route::name('expenses.plan')->post('/expenses/plan', \App\Http\Controllers\PlanExpensesController::class);
Route::controller(\App\Http\Controllers\RateVehiclesController::class)->group(function () {
    Route::post('/vehicles/rate', 'rateVehicles');
});
Route::controller(\App\Http\Controllers\PinReceiptsController::class)->group(function () {
    Route::post('/receipts/pin', 'pinReceipts');
});
Route::prefix('categories')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitCategoriesController::class);
});
Route::name('credits.archive')->post('/credits/archive', \App\Http\Controllers\ArchiveCreditsController::class);
Route::match(['post'], '/wishlists/merge', [\App\Http\Controllers\MergeWishlistsController::class, 'mergeWishlists']);
Route::name('plans.price')->post('/plans/price', \App\Http\Controllers\PricePlansController::class);
Route::prefix('assets')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateAssetsController::class);
});
Route::name('batches.finalize')->post('/batches/finalize', \App\Http\Controllers\FinalizeBatchesController::class);
Route::match(['post'], '/kits/activate', [\App\Http\Controllers\ActivateKitsController::class, 'activateKits']);
Route::match(['post'], '/campaigns/settle', [\App\Http\Controllers\SettleCampaignsController::class, 'settleCampaigns']);
Route::prefix('discounts')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitDiscountsController::class);
});
Route::name('fleets.suspend')->post('/fleets/suspend', \App\Http\Controllers\SuspendFleetsController::class);
Route::prefix('branches')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinBranchesController::class);
});
Route::prefix('badges')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreBadgesController::class);
});
Route::match(['post'], '/workorders/close', [\App\Http\Controllers\CloseWorkordersController::class, 'closeWorkorders']);
Route::prefix('surveys')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeSurveysController::class);
});
Route::match(['post'], '/memberships/lock', [\App\Http\Controllers\LockMembershipsController::class, 'lockMemberships']);
Route::prefix('plans')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePlansController::class);
});
Route::controller(\App\Http\Controllers\CancelItinerariesController::class)->group(function () {
    Route::post('/itineraries/cancel', 'cancelItineraries');
});
Route::name('surveys.transfer')->post('/surveys/transfer', \App\Http\Controllers\TransferSurveysController::class);
Route::match(['post'], '/agreements/pause', [\App\Http\Controllers\PauseAgreementsController::class, 'pauseAgreements']);
Route::controller(\App\Http\Controllers\RankEstimatesController::class)->group(function () {
    Route::post('/estimates/rank', 'rankEstimates');
});
Route::prefix('listings')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeListingsController::class);
});
Route::name('coupons.publish')->post('/coupons/publish', \App\Http\Controllers\PublishCouponsController::class);
Route::match(['post'], '/courses/update', [\App\Http\Controllers\UpdateCoursesController::class, 'updateCourses']);
Route::controller(\App\Http\Controllers\PauseLocationsController::class)->group(function () {
    Route::post('/locations/pause', 'pauseLocations');
});
Route::controller(\App\Http\Controllers\TallyLessonsController::class)->group(function () {
    Route::post('/lessons/tally', 'tallyLessons');
});
Route::controller(\App\Http\Controllers\CloseAccountsController::class)->group(function () {
    Route::post('/accounts/close', 'closeAccounts');
});
Route::match(['post'], '/kits/hold', [\App\Http\Controllers\HoldKitsController::class, 'holdKits']);
Route::name('carriers.finalize')->post('/carriers/finalize', \App\Http\Controllers\FinalizeCarriersController::class);
Route::controller(\App\Http\Controllers\ActivateToursController::class)->group(function () {
    Route::post('/tours/activate', 'activateTours');
});
Route::prefix('vouchers')->group(function () {
    Route::post('lock/{id}', \App\Http\Controllers\LockVouchersController::class)->where('id', '.*');
});
Route::name('receipts.detail')->post('/receipts/detail', \App\Http\Controllers\DetailReceiptsController::class);
Route::name('fulfillments.summarize')->post('/fulfillments/summarize', \App\Http\Controllers\SummarizeFulfillmentsController::class);
Route::prefix('wishlists')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeWishlistsController::class);
});
Route::prefix('vouchers')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitVouchersController::class);
});
Route::controller(\App\Http\Controllers\ReschedulePricesController::class)->group(function () {
    Route::post('/prices/reschedule', 'reschedulePrices');
});
Route::name('fulfillments.reconcile')->post('/fulfillments/reconcile', \App\Http\Controllers\ReconcileFulfillmentsController::class);
Route::controller(\App\Http\Controllers\SuspendTimesheetsController::class)->group(function () {
    Route::post('/timesheets/suspend', 'suspendTimesheets');
});
Route::controller(\App\Http\Controllers\RescheduleDispatchesController::class)->group(function () {
    Route::post('/dispatches/reschedule', 'rescheduleDispatches');
});
Route::controller(\App\Http\Controllers\ShowMembershipsController::class)->group(function () {
    Route::post('/memberships/show', 'showMemberships');
});
Route::controller(\App\Http\Controllers\SummarizeBudgetsController::class)->group(function () {
    Route::post('/budgets/summarize', 'summarizeBudgets');
});
Route::prefix('transfers')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignTransfersController::class);
});
Route::match(['post'], '/categories/estimate', [\App\Http\Controllers\EstimateCategoriesController::class, 'estimateCategories']);
Route::prefix('returns')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceReturnsController::class);
});
Route::controller(\App\Http\Controllers\RankCustomersController::class)->group(function () {
    Route::post('/customers/rank', 'rankCustomers');
});
Route::name('badges.show')->post('/badges/show', \App\Http\Controllers\ShowBadgesController::class);
Route::controller(\App\Http\Controllers\PauseProgramsController::class)->group(function () {
    Route::post('/programs/pause', 'pausePrograms');
});
Route::name('partners.close')->post('/partners/close', \App\Http\Controllers\ClosePartnersController::class);
Route::match(['post'], '/rewards/tally', [\App\Http\Controllers\TallyRewardsController::class, 'tallyRewards']);
Route::controller(\App\Http\Controllers\MergePricesController::class)->group(function () {
    Route::post('/prices/merge', 'mergePrices');
});
Route::prefix('tenants')->group(function () {
    Route::post('list', \App\Http\Controllers\ListTenantsController::class);
});
Route::prefix('stores')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanStoresController::class);
});
Route::match(['post'], '/estimates/notify', [\App\Http\Controllers\NotifyEstimatesController::class, 'notifyEstimates']);
Route::prefix('badges')->group(function () {
    Route::post('hold/{id}', \App\Http\Controllers\HoldBadgesController::class)->where('id', '.*');
});
Route::match(['post'], '/promotions/notify', [\App\Http\Controllers\NotifyPromotionsController::class, 'notifyPromotions']);
Route::controller(\App\Http\Controllers\ReassignAddressesController::class)->group(function () {
    Route::post('/addresses/reassign', 'reassignAddresses');
});
Route::prefix('trips')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleTripsController::class);
});
Route::name('kits.archive')->post('/kits/archive', \App\Http\Controllers\ArchiveKitsController::class);
Route::prefix('purchases')->group(function () {
    Route::post('create', \App\Http\Controllers\CreatePurchasesController::class);
});
Route::name('fleets.split')->post('/fleets/split', \App\Http\Controllers\SplitFleetsController::class);
Route::prefix('refunds')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateRefundsController::class);
});
Route::prefix('accounts')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitAccountsController::class);
});
Route::match(['post'], '/kits/estimate', [\App\Http\Controllers\EstimateKitsController::class, 'estimateKits']);
Route::controller(\App\Http\Controllers\SummarizeChannelsController::class)->group(function () {
    Route::post('/channels/summarize', 'summarizeChannels');
});
Route::controller(\App\Http\Controllers\CreateReceiptsController::class)->group(function () {
    Route::post('/receipts/create', 'createReceipts');
});
Route::controller(\App\Http\Controllers\DuplicateVisitsController::class)->group(function () {
    Route::post('/visits/duplicate', 'duplicateVisits');
});
Route::prefix('vendors')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenVendorsController::class);
});
Route::prefix('leads')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveLeadsController::class);
});
Route::name('orders.list')->post('/orders/list', \App\Http\Controllers\ListOrdersController::class);
Route::match(['post'], '/contacts/close', [\App\Http\Controllers\CloseContactsController::class, 'closeContacts']);
Route::name('milestones.publish')->post('/milestones/publish', \App\Http\Controllers\PublishMilestonesController::class);
Route::name('programs.suspend')->post('/programs/suspend', \App\Http\Controllers\SuspendProgramsController::class);
Route::prefix('collections')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignCollectionsController::class);
});
Route::prefix('wishlists')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyWishlistsController::class);
});
Route::name('jobs.batch')->post('/jobs/batch', \App\Http\Controllers\BatchJobsController::class);
Route::match(['post'], '/accounts/transfer', [\App\Http\Controllers\TransferAccountsController::class, 'transferAccounts']);
Route::name('quotes.approve')->post('/quotes/approve', \App\Http\Controllers\ApproveQuotesController::class);
Route::name('pledges.prioritize')->post('/pledges/prioritize', \App\Http\Controllers\PrioritizePledgesController::class);
Route::prefix('vendors')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleVendorsController::class);
});
Route::name('reviews.reserve')->post('/reviews/reserve', \App\Http\Controllers\ReserveReviewsController::class);
Route::match(['post'], '/programs/resume', [\App\Http\Controllers\ResumeProgramsController::class, 'resumePrograms']);
Route::controller(\App\Http\Controllers\PinLotsController::class)->group(function () {
    Route::post('/lots/pin', 'pinLots');
});
Route::match(['post'], '/reservations/publish/{id}', [\App\Http\Controllers\PublishReservationsController::class, 'publishReservations'])->where('id', '.*');
Route::match(['post'], '/prescriptions/approve', [\App\Http\Controllers\ApprovePrescriptionsController::class, 'approvePrescriptions']);
Route::name('pickups.tally')->post('/pickups/tally', \App\Http\Controllers\TallyPickupsController::class);
Route::prefix('packages')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyPackagesController::class);
});
Route::prefix('suppliers')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldSuppliersController::class);
});
Route::match(['post'], '/parcels/transfer', [\App\Http\Controllers\TransferParcelsController::class, 'transferParcels']);
Route::name('drivers.pin')->post('/drivers/pin', \App\Http\Controllers\PinDriversController::class);
Route::match(['post'], '/leads/unlock/{id}', [\App\Http\Controllers\UnlockLeadsController::class, 'unlockLeads'])->where('id', '.*');
Route::prefix('visits')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateVisitsController::class);
});
Route::name('deliveries.update')->post('/deliveries/update', \App\Http\Controllers\UpdateDeliveriesController::class);
Route::name('plans.rank')->post('/plans/rank', \App\Http\Controllers\RankPlansController::class);
Route::match(['post'], '/campaigns/schedule', [\App\Http\Controllers\ScheduleCampaignsController::class, 'scheduleCampaigns']);
Route::prefix('expenses')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockExpensesController::class);
});
Route::prefix('timesheets')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseTimesheetsController::class);
});
Route::controller(\App\Http\Controllers\TransferPackagesController::class)->group(function () {
    Route::post('/packages/transfer', 'transferPackages');
});
Route::match(['post'], '/allocations/transfer', [\App\Http\Controllers\TransferAllocationsController::class, 'transferAllocations']);
Route::controller(\App\Http\Controllers\ReviewCollectionsController::class)->group(function () {
    Route::post('/collections/review', 'reviewCollections');
});
Route::name('listings.extend')->post('/listings/extend', \App\Http\Controllers\ExtendListingsController::class);
Route::controller(\App\Http\Controllers\NotifyProjectsController::class)->group(function () {
    Route::post('/projects/notify', 'notifyProjects');
});
Route::match(['post'], '/customers/list', [\App\Http\Controllers\ListCustomersController::class, 'listCustomers']);
Route::match(['post'], '/rosters/activate', [\App\Http\Controllers\ActivateRostersController::class, 'activateRosters']);
Route::match(['post'], '/itineraries/list', [\App\Http\Controllers\ListItinerariesController::class, 'listItineraries']);
Route::controller(\App\Http\Controllers\RateChannelsController::class)->group(function () {
    Route::post('/channels/rate', 'rateChannels');
});
Route::name('purchases.plan')->post('/purchases/plan', \App\Http\Controllers\PlanPurchasesController::class);
Route::controller(\App\Http\Controllers\ResumeSuppliersController::class)->group(function () {
    Route::post('/suppliers/resume', 'resumeSuppliers');
});
Route::prefix('payments')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePaymentsController::class);
});
Route::controller(\App\Http\Controllers\SplitProductsController::class)->group(function () {
    Route::post('/products/split', 'splitProducts');
});
Route::controller(\App\Http\Controllers\ReviewSurveysController::class)->group(function () {
    Route::post('/surveys/review', 'reviewSurveys');
});
Route::match(['post'], '/milestones/duplicate', [\App\Http\Controllers\DuplicateMilestonesController::class, 'duplicateMilestones']);
Route::name('projects.close')->post('/projects/close', \App\Http\Controllers\CloseProjectsController::class);
Route::controller(\App\Http\Controllers\HoldMembershipsController::class)->group(function () {
    Route::post('/memberships/hold', 'holdMemberships');
});
Route::name('clinics.reopen')->post('/clinics/reopen', \App\Http\Controllers\ReopenClinicsController::class);
Route::match(['post'], '/grants/reopen/{id}', [\App\Http\Controllers\ReopenGrantsController::class, 'reopenGrants'])->where('id', '.*');
Route::name('partners.approve')->post('/partners/approve', \App\Http\Controllers\ApprovePartnersController::class);
Route::prefix('segments')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowSegmentsController::class);
});
Route::controller(\App\Http\Controllers\NotifyDevicesController::class)->group(function () {
    Route::post('/devices/notify', 'notifyDevices');
});
Route::prefix('timesheets')->group(function () {
    Route::post('reassign/{id}', \App\Http\Controllers\ReassignTimesheetsController::class)->where('id', '.*');
});
Route::prefix('donations')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelDonationsController::class);
});
Route::controller(\App\Http\Controllers\SuspendKitsController::class)->group(function () {
    Route::post('/kits/suspend', 'suspendKits');
});
Route::name('units.assign')->post('/units/assign', \App\Http\Controllers\AssignUnitsController::class);
Route::name('deposits.resume')->post('/deposits/resume', \App\Http\Controllers\ResumeDepositsController::class);
Route::name('transfers.close')->post('/transfers/close', \App\Http\Controllers\CloseTransfersController::class);
Route::prefix('workorders')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeWorkordersController::class);
});
Route::controller(\App\Http\Controllers\ShowPortfoliosController::class)->group(function () {
    Route::post('/portfolios/show', 'showPortfolios');
});
Route::name('payments.reopen')->post('/payments/reopen', \App\Http\Controllers\ReopenPaymentsController::class);
Route::name('memberships.publish')->post('/memberships/publish', \App\Http\Controllers\PublishMembershipsController::class);
Route::match(['post'], '/addresses/hold/{id}', [\App\Http\Controllers\HoldAddressesController::class, 'holdAddresses'])->where('id', '.*');
Route::prefix('purchases')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishPurchasesController::class);
});
Route::name('parcels.reopen')->post('/parcels/reopen', \App\Http\Controllers\ReopenParcelsController::class);
Route::name('drivers.detail')->post('/drivers/detail', \App\Http\Controllers\DetailDriversController::class);
Route::prefix('warehouses')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewWarehousesController::class);
});
Route::prefix('collections')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitCollectionsController::class);
});
Route::match(['post'], '/credits/update', [\App\Http\Controllers\UpdateCreditsController::class, 'updateCredits']);
Route::match(['post'], '/lessons/split', [\App\Http\Controllers\SplitLessonsController::class, 'splitLessons']);
Route::match(['post'], '/dispatches/price', [\App\Http\Controllers\PriceDispatchesController::class, 'priceDispatches']);
Route::name('payments.detail')->post('/payments/detail', \App\Http\Controllers\DetailPaymentsController::class);
Route::controller(\App\Http\Controllers\TrackListingsController::class)->group(function () {
    Route::post('/listings/track/{id}', 'trackListings')->where('id', '.*');
});
Route::prefix('menus')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewMenusController::class);
});
Route::controller(\App\Http\Controllers\SubmitEventsController::class)->group(function () {
    Route::post('/events/submit', 'submitEvents');
});
Route::prefix('shipments')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeShipmentsController::class);
});
Route::prefix('parcels')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewParcelsController::class);
});
Route::controller(\App\Http\Controllers\ReopenCustomersController::class)->group(function () {
    Route::post('/customers/reopen', 'reopenCustomers');
});
Route::controller(\App\Http\Controllers\EstimateFleetsController::class)->group(function () {
    Route::post('/fleets/estimate', 'estimateFleets');
});
Route::prefix('kits')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveKitsController::class);
});
Route::name('leases.plan')->post('/leases/plan', \App\Http\Controllers\PlanLeasesController::class);
Route::controller(\App\Http\Controllers\TransferCollectionsController::class)->group(function () {
    Route::post('/collections/transfer', 'transferCollections');
});
Route::match(['post'], '/badges/assign', [\App\Http\Controllers\AssignBadgesController::class, 'assignBadges']);
Route::prefix('wishlists')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendWishlistsController::class);
});
Route::match(['post'], '/channels/merge', [\App\Http\Controllers\MergeChannelsController::class, 'mergeChannels']);
Route::name('warranties.prioritize')->post('/warranties/prioritize/{id}', \App\Http\Controllers\PrioritizeWarrantiesController::class)->where('id', '.*');
Route::prefix('promotions')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimatePromotionsController::class);
});
Route::match(['post'], '/claims/confirm/{id}', [\App\Http\Controllers\ConfirmClaimsController::class, 'confirmClaims'])->where('id', '.*');
Route::match(['post'], '/tours/lock', [\App\Http\Controllers\LockToursController::class, 'lockTours']);
Route::controller(\App\Http\Controllers\PriceShiftsController::class)->group(function () {
    Route::post('/shifts/price', 'priceShifts');
});
Route::controller(\App\Http\Controllers\RestoreBidsController::class)->group(function () {
    Route::post('/bids/restore', 'restoreBids');
});
Route::controller(\App\Http\Controllers\RankWorkordersController::class)->group(function () {
    Route::post('/workorders/rank', 'rankWorkorders');
});
Route::name('inspections.notify')->post('/inspections/notify', \App\Http\Controllers\NotifyInspectionsController::class);
Route::controller(\App\Http\Controllers\ShowDriversController::class)->group(function () {
    Route::post('/drivers/show', 'showDrivers');
});
Route::name('trips.merge')->post('/trips/merge', \App\Http\Controllers\MergeTripsController::class);
Route::prefix('parcels')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelParcelsController::class);
});
Route::controller(\App\Http\Controllers\ShowLoansController::class)->group(function () {
    Route::post('/loans/show', 'showLoans');
});
Route::prefix('locations')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockLocationsController::class);
});
Route::prefix('bookings')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleBookingsController::class);
});
Route::prefix('shifts')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignShiftsController::class);
});
Route::name('positions.plan')->post('/positions/plan/{id}', \App\Http\Controllers\PlanPositionsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\TrackGrantsController::class)->group(function () {
    Route::post('/grants/track', 'trackGrants');
});
Route::controller(\App\Http\Controllers\ConfirmRewardsController::class)->group(function () {
    Route::post('/rewards/confirm/{id}', 'confirmRewards')->where('id', '.*');
});
Route::match(['post'], '/teams/notify', [\App\Http\Controllers\NotifyTeamsController::class, 'notifyTeams']);
Route::prefix('loans')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleLoansController::class);
});
Route::name('locations.review')->post('/locations/review', \App\Http\Controllers\ReviewLocationsController::class);
Route::match(['post'], '/quotes/pause/{id}', [\App\Http\Controllers\PauseQuotesController::class, 'pauseQuotes'])->where('id', '.*');
Route::prefix('tasks')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleTasksController::class);
});
Route::controller(\App\Http\Controllers\PrioritizeRentalsController::class)->group(function () {
    Route::post('/rentals/prioritize', 'prioritizeRentals');
});
Route::prefix('programs')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateProgramsController::class);
});
Route::name('orders.resume')->post('/orders/resume', \App\Http\Controllers\ResumeOrdersController::class);
Route::match(['post'], '/surveys/reserve', [\App\Http\Controllers\ReserveSurveysController::class, 'reserveSurveys']);
Route::name('receipts.submit')->post('/receipts/submit/{id}', \App\Http\Controllers\SubmitReceiptsController::class)->where('id', '.*');
Route::match(['post'], '/subscriptions/rate', [\App\Http\Controllers\RateSubscriptionsController::class, 'rateSubscriptions']);
Route::prefix('facilities')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenFacilitiesController::class);
});
Route::match(['post'], '/events/resume', [\App\Http\Controllers\ResumeEventsController::class, 'resumeEvents']);
Route::controller(\App\Http\Controllers\HoldTasksController::class)->group(function () {
    Route::post('/tasks/hold', 'holdTasks');
});
Route::prefix('workorders')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceWorkordersController::class);
});
Route::prefix('contracts')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenContractsController::class);
});
Route::controller(\App\Http\Controllers\ReopenEstimatesController::class)->group(function () {
    Route::post('/estimates/reopen/{id}', 'reopenEstimates')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\UpdateTeamsController::class)->group(function () {
    Route::post('/teams/update', 'updateTeams');
});
Route::name('milestones.pin')->post('/milestones/pin', \App\Http\Controllers\PinMilestonesController::class);
Route::name('subscriptions.batch')->post('/subscriptions/batch', \App\Http\Controllers\BatchSubscriptionsController::class);
Route::match(['post'], '/reviews/settle', [\App\Http\Controllers\SettleReviewsController::class, 'settleReviews']);
Route::prefix('leads')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateLeadsController::class);
});
Route::prefix('deliveries')->group(function () {
    Route::post('plan/{id}', \App\Http\Controllers\PlanDeliveriesController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ListPaymentsController::class)->group(function () {
    Route::post('/payments/list', 'listPayments');
});
Route::controller(\App\Http\Controllers\FinalizeForecastsController::class)->group(function () {
    Route::post('/forecasts/finalize', 'finalizeForecasts');
});
Route::name('forecasts.confirm')->post('/forecasts/confirm', \App\Http\Controllers\ConfirmForecastsController::class);
Route::name('fleets.approve')->post('/fleets/approve', \App\Http\Controllers\ApproveFleetsController::class);
Route::controller(\App\Http\Controllers\ReconcileEstimatesController::class)->group(function () {
    Route::post('/estimates/reconcile', 'reconcileEstimates');
});
Route::prefix('receipts')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackReceiptsController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeCarriersController::class);
});
Route::prefix('receipts')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeReceiptsController::class);
});
Route::controller(\App\Http\Controllers\ConfirmRatingsController::class)->group(function () {
    Route::post('/ratings/confirm', 'confirmRatings');
});
Route::match(['post'], '/projects/submit', [\App\Http\Controllers\SubmitProjectsController::class, 'submitProjects']);
Route::name('orders.notify')->post('/orders/notify', \App\Http\Controllers\NotifyOrdersController::class);
Route::prefix('trainings')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeTrainingsController::class);
});
Route::match(['post'], '/guests/publish', [\App\Http\Controllers\PublishGuestsController::class, 'publishGuests']);
Route::name('campaigns.duplicate')->post('/campaigns/duplicate', \App\Http\Controllers\DuplicateCampaignsController::class);
Route::controller(\App\Http\Controllers\TallyTeamsController::class)->group(function () {
    Route::post('/teams/tally', 'tallyTeams');
});
Route::match(['post'], '/accounts/merge', [\App\Http\Controllers\MergeAccountsController::class, 'mergeAccounts']);
Route::controller(\App\Http\Controllers\LockQuotesController::class)->group(function () {
    Route::post('/quotes/lock', 'lockQuotes');
});
Route::name('locations.restore')->post('/locations/restore', \App\Http\Controllers\RestoreLocationsController::class);
Route::name('allocations.publish')->post('/allocations/publish', \App\Http\Controllers\PublishAllocationsController::class);
Route::name('positions.unlock')->post('/positions/unlock', \App\Http\Controllers\UnlockPositionsController::class);
Route::name('pledges.schedule')->post('/pledges/schedule', \App\Http\Controllers\SchedulePledgesController::class);
Route::prefix('agreements')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelAgreementsController::class);
});
Route::controller(\App\Http\Controllers\ExtendRegistrationsController::class)->group(function () {
    Route::post('/registrations/extend', 'extendRegistrations');
});
Route::prefix('grants')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendGrantsController::class);
});
Route::name('drivers.transfer')->post('/drivers/transfer', \App\Http\Controllers\TransferDriversController::class);
Route::controller(\App\Http\Controllers\PrioritizeReceiptsController::class)->group(function () {
    Route::post('/receipts/prioritize', 'prioritizeReceipts');
});
Route::match(['post'], '/proposals/reserve', [\App\Http\Controllers\ReserveProposalsController::class, 'reserveProposals']);
Route::match(['post'], '/expenses/resume', [\App\Http\Controllers\ResumeExpensesController::class, 'resumeExpenses']);
Route::match(['post'], '/leads/settle', [\App\Http\Controllers\SettleLeadsController::class, 'settleLeads']);
Route::match(['post'], '/prescriptions/reconcile', [\App\Http\Controllers\ReconcilePrescriptionsController::class, 'reconcilePrescriptions']);
Route::prefix('menus')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleMenusController::class);
});
Route::controller(\App\Http\Controllers\ApproveOrdersController::class)->group(function () {
    Route::post('/orders/approve', 'approveOrders');
});
Route::name('events.restore')->post('/events/restore', \App\Http\Controllers\RestoreEventsController::class);
Route::controller(\App\Http\Controllers\ActivateReviewsController::class)->group(function () {
    Route::post('/reviews/activate', 'activateReviews');
});
Route::post('/vouchers/reserve/draft', [\App\Http\Controllers\ReserveVouchersController::class, 'storeDraft']);
Route::post('/portfolios/list/draft', [\App\Http\Controllers\ListPortfoliosController::class, 'storeDraft']);
Route::post('/prescriptions/summarize/draft', [\App\Http\Controllers\SummarizePrescriptionsController::class, 'storeDraft']);
Route::post('/pledges/batch/draft', [\App\Http\Controllers\BatchPledgesController::class, 'storeDraft']);
Route::post('/deposits/detail/draft', [\App\Http\Controllers\DetailDepositsController::class, 'storeDraft']);
Route::post('/departments/merge/draft', [\App\Http\Controllers\MergeDepartmentsController::class, 'storeDraft']);
Route::post('/vendors/finalize/draft', [\App\Http\Controllers\FinalizeVendorsController::class, 'storeDraft']);
Route::post('/plans/unlock/draft', [\App\Http\Controllers\UnlockPlansController::class, 'storeDraft']);
Route::post('/kits/lock/draft', [\App\Http\Controllers\LockKitsController::class, 'storeDraft']);
Route::post('/customers/schedule/draft', [\App\Http\Controllers\ScheduleCustomersController::class, 'storeDraft']);
Route::post('/teams/finalize/draft', [\App\Http\Controllers\FinalizeTeamsController::class, 'storeDraft']);
Route::post('/seasons/list/draft', [\App\Http\Controllers\ListSeasonsController::class, 'storeDraft']);
Route::post('/tenants/suspend/draft', [\App\Http\Controllers\SuspendTenantsController::class, 'storeDraft']);
Route::post('/balances/detail/draft', [\App\Http\Controllers\DetailBalancesController::class, 'storeDraft']);
Route::post('/timesheets/approve/draft', [\App\Http\Controllers\ApproveTimesheetsController::class, 'storeDraft']);
Route::post('/prescriptions/plan/draft', [\App\Http\Controllers\PlanPrescriptionsController::class, 'storeDraft']);
Route::post('/pickups/reopen/draft', [\App\Http\Controllers\ReopenPickupsController::class, 'storeDraft']);
Route::post('/memberships/merge/draft', [\App\Http\Controllers\MergeMembershipsController::class, 'storeDraft']);
Route::post('/contracts/price/draft', [\App\Http\Controllers\PriceContractsController::class, 'storeDraft']);
Route::post('/itineraries/review/draft', [\App\Http\Controllers\ReviewItinerariesController::class, 'storeDraft']);
Route::post('/fulfillments/approve/draft', [\App\Http\Controllers\ApproveFulfillmentsController::class, 'storeDraft']);
Route::post('/categories/create/draft', [\App\Http\Controllers\CreateCategoriesController::class, 'storeDraft']);
Route::post('/positions/hold/draft', [\App\Http\Controllers\HoldPositionsController::class, 'storeDraft']);
Route::post('/courses/extend/draft', [\App\Http\Controllers\ExtendCoursesController::class, 'storeDraft']);
Route::post('/installments/archive/draft', [\App\Http\Controllers\ArchiveInstallmentsController::class, 'storeDraft']);
Route::post('/carts/reconcile/draft', [\App\Http\Controllers\ReconcileCartsController::class, 'storeDraft']);
Route::post('/categories/settle/draft', [\App\Http\Controllers\SettleCategoriesController::class, 'storeDraft']);
Route::post('/agreements/reschedule/draft', [\App\Http\Controllers\RescheduleAgreementsController::class, 'storeDraft']);
Route::post('/subscriptions/prioritize/draft', [\App\Http\Controllers\PrioritizeSubscriptionsController::class, 'storeDraft']);
Route::post('/trainings/schedule/draft', [\App\Http\Controllers\ScheduleTrainingsController::class, 'storeDraft']);
Route::post('/contracts/pause/draft', [\App\Http\Controllers\PauseContractsController::class, 'storeDraft']);
Route::post('/fulfillments/reschedule/draft', [\App\Http\Controllers\RescheduleFulfillmentsController::class, 'storeDraft']);
Route::post('/donations/extend/draft', [\App\Http\Controllers\ExtendDonationsController::class, 'storeDraft']);
Route::post('/timesheets/finalize/draft', [\App\Http\Controllers\FinalizeTimesheetsController::class, 'storeDraft']);
Route::post('/tasks/review/draft', [\App\Http\Controllers\ReviewTasksController::class, 'storeDraft']);
Route::post('/warranties/reconcile/draft', [\App\Http\Controllers\ReconcileWarrantiesController::class, 'storeDraft']);
Route::post('/fleets/rate/draft', [\App\Http\Controllers\RateFleetsController::class, 'storeDraft']);
Route::post('/assets/hold/draft', [\App\Http\Controllers\HoldAssetsController::class, 'storeDraft']);
Route::post('/suppliers/activate/draft', [\App\Http\Controllers\ActivateSuppliersController::class, 'storeDraft']);
Route::post('/products/activate/draft', [\App\Http\Controllers\ActivateProductsController::class, 'storeDraft']);
Route::post('/reservations/review/draft', [\App\Http\Controllers\ReviewReservationsController::class, 'storeDraft']);
Route::post('/channels/publish/draft', [\App\Http\Controllers\PublishChannelsController::class, 'storeDraft']);
Route::post('/campaigns/settle/draft', [\App\Http\Controllers\SettleCampaignsController::class, 'storeDraft']);
Route::post('/plans/restore/draft', [\App\Http\Controllers\RestorePlansController::class, 'storeDraft']);
Route::post('/vouchers/split/draft', [\App\Http\Controllers\SplitVouchersController::class, 'storeDraft']);
Route::post('/returns/price/draft', [\App\Http\Controllers\PriceReturnsController::class, 'storeDraft']);
Route::post('/orders/list/draft', [\App\Http\Controllers\ListOrdersController::class, 'storeDraft']);
Route::post('/reviews/reserve/draft', [\App\Http\Controllers\ReserveReviewsController::class, 'storeDraft']);
Route::post('/drivers/pin/draft', [\App\Http\Controllers\PinDriversController::class, 'storeDraft']);
Route::post('/deliveries/update/draft', [\App\Http\Controllers\UpdateDeliveriesController::class, 'storeDraft']);
Route::post('/timesheets/close/draft', [\App\Http\Controllers\CloseTimesheetsController::class, 'storeDraft']);
Route::post('/dispatches/price/draft', [\App\Http\Controllers\PriceDispatchesController::class, 'storeDraft']);
Route::post('/collections/transfer/draft', [\App\Http\Controllers\TransferCollectionsController::class, 'storeDraft']);
Route::post('/grants/track/draft', [\App\Http\Controllers\TrackGrantsController::class, 'storeDraft']);
