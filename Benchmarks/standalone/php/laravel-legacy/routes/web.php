<?php

use Illuminate\Support\Facades\Route;

Route::name('prices.show')->post('/prices/show', \App\Http\Controllers\ShowPricesController::class);
Route::prefix('contracts')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailContractsController::class);
});
Route::controller(\App\Http\Controllers\HoldDepartmentsController::class)->group(function () {
    Route::post('/departments/hold/{id}', 'holdDepartments')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\FinalizePlansController::class)->group(function () {
    Route::post('/plans/finalize', 'finalizePlans');
});
Route::match(['post'], '/contracts/show', [\App\Http\Controllers\ShowContractsController::class, 'showContracts']);
Route::name('assets.submit')->post('/assets/submit/{id}', \App\Http\Controllers\SubmitAssetsController::class)->where('id', '.*');
Route::name('prescriptions.lock')->post('/prescriptions/lock', \App\Http\Controllers\LockPrescriptionsController::class);
Route::match(['post'], '/returns/publish', [\App\Http\Controllers\PublishReturnsController::class, 'publishReturns']);
Route::name('deliveries.reconcile')->post('/deliveries/reconcile', \App\Http\Controllers\ReconcileDeliveriesController::class);
Route::match(['post'], '/products/schedule', [\App\Http\Controllers\ScheduleProductsController::class, 'scheduleProducts']);
Route::name('tickets.hold')->post('/tickets/hold', \App\Http\Controllers\HoldTicketsController::class);
Route::match(['post'], '/addresses/approve', [\App\Http\Controllers\ApproveAddressesController::class, 'approveAddresses']);
Route::prefix('forecasts')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldForecastsController::class);
});
Route::match(['post'], '/invoices/publish', [\App\Http\Controllers\PublishInvoicesController::class, 'publishInvoices']);
Route::match(['post'], '/rentals/cancel', [\App\Http\Controllers\CancelRentalsController::class, 'cancelRentals']);
Route::controller(\App\Http\Controllers\CancelForecastsController::class)->group(function () {
    Route::post('/forecasts/cancel', 'cancelForecasts');
});
Route::name('accounts.merge')->post('/accounts/merge', \App\Http\Controllers\MergeAccountsController::class);
Route::prefix('departments')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDepartmentsController::class);
});
Route::controller(\App\Http\Controllers\ResumeCreditsController::class)->group(function () {
    Route::post('/credits/resume', 'resumeCredits');
});
Route::match(['post'], '/lessons/tally', [\App\Http\Controllers\TallyLessonsController::class, 'tallyLessons']);
Route::controller(\App\Http\Controllers\HoldReviewsController::class)->group(function () {
    Route::post('/reviews/hold', 'holdReviews');
});
Route::prefix('payouts')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinPayoutsController::class);
});
Route::controller(\App\Http\Controllers\PlanReturnsController::class)->group(function () {
    Route::post('/returns/plan', 'planReturns');
});
Route::prefix('proposals')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanProposalsController::class);
});
Route::match(['post'], '/proposals/notify', [\App\Http\Controllers\NotifyProposalsController::class, 'notifyProposals']);
Route::controller(\App\Http\Controllers\CancelPurchasesController::class)->group(function () {
    Route::post('/purchases/cancel', 'cancelPurchases');
});
Route::name('projects.approve')->post('/projects/approve', \App\Http\Controllers\ApproveProjectsController::class);
Route::name('agreements.summarize')->post('/agreements/summarize', \App\Http\Controllers\SummarizeAgreementsController::class);
Route::match(['post'], '/warranties/pause', [\App\Http\Controllers\PauseWarrantiesController::class, 'pauseWarranties']);
Route::match(['post'], '/forecasts/finalize', [\App\Http\Controllers\FinalizeForecastsController::class, 'finalizeForecasts']);
Route::name('stores.submit')->post('/stores/submit', \App\Http\Controllers\SubmitStoresController::class);
Route::name('itineraries.pause')->post('/itineraries/pause', \App\Http\Controllers\PauseItinerariesController::class);
Route::prefix('batches')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeBatchesController::class);
});
Route::name('events.resume')->post('/events/resume', \App\Http\Controllers\ResumeEventsController::class);
Route::prefix('memberships')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceMembershipsController::class);
});
Route::name('fulfillments.publish')->post('/fulfillments/publish', \App\Http\Controllers\PublishFulfillmentsController::class);
Route::name('carriers.lock')->post('/carriers/lock', \App\Http\Controllers\LockCarriersController::class);
Route::match(['post'], '/categories/approve', [\App\Http\Controllers\ApproveCategoriesController::class, 'approveCategories']);
Route::prefix('trainings')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeTrainingsController::class);
});
Route::controller(\App\Http\Controllers\ReviewArticlesController::class)->group(function () {
    Route::post('/articles/review', 'reviewArticles');
});
Route::controller(\App\Http\Controllers\DuplicateAppointmentsController::class)->group(function () {
    Route::post('/appointments/duplicate', 'duplicateAppointments');
});
Route::match(['post'], '/addresses/rank', [\App\Http\Controllers\RankAddressesController::class, 'rankAddresses']);
Route::name('stores.reconcile')->post('/stores/reconcile', \App\Http\Controllers\ReconcileStoresController::class);
Route::prefix('refunds')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeRefundsController::class);
});
Route::match(['post'], '/shifts/activate', [\App\Http\Controllers\ActivateShiftsController::class, 'activateShifts']);
Route::prefix('fulfillments')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferFulfillmentsController::class);
});
Route::controller(\App\Http\Controllers\TransferDeliveriesController::class)->group(function () {
    Route::post('/deliveries/transfer', 'transferDeliveries');
});
Route::prefix('partners')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApprovePartnersController::class);
});
Route::controller(\App\Http\Controllers\ApproveQuotesController::class)->group(function () {
    Route::post('/quotes/approve', 'approveQuotes');
});
Route::match(['post'], '/tickets/confirm', [\App\Http\Controllers\ConfirmTicketsController::class, 'confirmTickets']);
Route::name('drivers.pause')->post('/drivers/pause', \App\Http\Controllers\PauseDriversController::class);
Route::prefix('collections')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeCollectionsController::class);
});
Route::name('inspections.prioritize')->post('/inspections/prioritize', \App\Http\Controllers\PrioritizeInspectionsController::class);
Route::controller(\App\Http\Controllers\UnlockRostersController::class)->group(function () {
    Route::post('/rosters/unlock', 'unlockRosters');
});
Route::match(['post'], '/listings/pin', [\App\Http\Controllers\PinListingsController::class, 'pinListings']);
Route::name('carts.track')->post('/carts/track', \App\Http\Controllers\TrackCartsController::class);
Route::match(['post'], '/trainings/create', [\App\Http\Controllers\CreateTrainingsController::class, 'createTrainings']);
Route::prefix('receipts')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyReceiptsController::class);
});
Route::prefix('trainings')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendTrainingsController::class);
});
Route::match(['post'], '/courses/review', [\App\Http\Controllers\ReviewCoursesController::class, 'reviewCourses']);
Route::prefix('teams')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseTeamsController::class);
});
Route::name('itineraries.tally')->post('/itineraries/tally', \App\Http\Controllers\TallyItinerariesController::class);
Route::match(['post'], '/bids/tally', [\App\Http\Controllers\TallyBidsController::class, 'tallyBids']);
Route::name('tickets.publish')->post('/tickets/publish', \App\Http\Controllers\PublishTicketsController::class);
Route::match(['post'], '/suppliers/transfer', [\App\Http\Controllers\TransferSuppliersController::class, 'transferSuppliers']);
Route::match(['post'], '/returns/review', [\App\Http\Controllers\ReviewReturnsController::class, 'reviewReturns']);
Route::prefix('bids')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreBidsController::class);
});
Route::controller(\App\Http\Controllers\ActivateProjectsController::class)->group(function () {
    Route::post('/projects/activate', 'activateProjects');
});
Route::prefix('guests')->group(function () {
    Route::post('hold/{id}', \App\Http\Controllers\HoldGuestsController::class)->where('id', '.*');
});
Route::name('refunds.lock')->post('/refunds/lock/{id}', \App\Http\Controllers\LockRefundsController::class)->where('id', '.*');
Route::match(['post'], '/ratings/review', [\App\Http\Controllers\ReviewRatingsController::class, 'reviewRatings']);
Route::name('batches.unlock')->post('/batches/unlock', \App\Http\Controllers\UnlockBatchesController::class);
Route::prefix('assets')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendAssetsController::class);
});
Route::match(['post'], '/vouchers/batch', [\App\Http\Controllers\BatchVouchersController::class, 'batchVouchers']);
Route::prefix('payouts')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPayoutsController::class);
});
Route::match(['post'], '/devices/summarize', [\App\Http\Controllers\SummarizeDevicesController::class, 'summarizeDevices']);
Route::prefix('prescriptions')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergePrescriptionsController::class);
});
Route::controller(\App\Http\Controllers\NotifyVisitsController::class)->group(function () {
    Route::post('/visits/notify', 'notifyVisits');
});
Route::prefix('shipments')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleShipmentsController::class);
});
Route::match(['post'], '/warehouses/tally/{id}', [\App\Http\Controllers\TallyWarehousesController::class, 'tallyWarehouses'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ActivateClaimsController::class)->group(function () {
    Route::post('/claims/activate', 'activateClaims');
});
Route::name('categories.reassign')->post('/categories/reassign', \App\Http\Controllers\ReassignCategoriesController::class);
Route::name('categories.pause')->post('/categories/pause', \App\Http\Controllers\PauseCategoriesController::class);
Route::match(['post'], '/departments/settle', [\App\Http\Controllers\SettleDepartmentsController::class, 'settleDepartments']);
Route::match(['post'], '/timesheets/submit', [\App\Http\Controllers\SubmitTimesheetsController::class, 'submitTimesheets']);
Route::prefix('addresses')->group(function () {
    Route::post('list', \App\Http\Controllers\ListAddressesController::class);
});
Route::match(['post'], '/facilities/close', [\App\Http\Controllers\CloseFacilitiesController::class, 'closeFacilities']);
Route::match(['post'], '/bookings/lock', [\App\Http\Controllers\LockBookingsController::class, 'lockBookings']);
Route::prefix('vehicles')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeVehiclesController::class);
});
Route::match(['post'], '/departments/confirm', [\App\Http\Controllers\ConfirmDepartmentsController::class, 'confirmDepartments']);
Route::match(['post'], '/tours/rank/{id}', [\App\Http\Controllers\RankToursController::class, 'rankTours'])->where('id', '.*');
Route::prefix('shipments')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateShipmentsController::class);
});
Route::prefix('campaigns')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignCampaignsController::class);
});
Route::name('rentals.reopen')->post('/rentals/reopen', \App\Http\Controllers\ReopenRentalsController::class);
Route::prefix('expenses')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitExpensesController::class);
});
Route::match(['post'], '/collections/tally', [\App\Http\Controllers\TallyCollectionsController::class, 'tallyCollections']);
Route::controller(\App\Http\Controllers\PlanPledgesController::class)->group(function () {
    Route::post('/pledges/plan', 'planPledges');
});
Route::match(['post'], '/proposals/duplicate', [\App\Http\Controllers\DuplicateProposalsController::class, 'duplicateProposals']);
Route::match(['post'], '/orders/tally', [\App\Http\Controllers\TallyOrdersController::class, 'tallyOrders']);
Route::name('prices.prioritize')->post('/prices/prioritize', \App\Http\Controllers\PrioritizePricesController::class);
Route::controller(\App\Http\Controllers\UpdateBudgetsController::class)->group(function () {
    Route::post('/budgets/update', 'updateBudgets');
});
Route::controller(\App\Http\Controllers\ResumeFleetsController::class)->group(function () {
    Route::post('/fleets/resume', 'resumeFleets');
});
Route::controller(\App\Http\Controllers\SplitReceiptsController::class)->group(function () {
    Route::post('/receipts/split', 'splitReceipts');
});
Route::controller(\App\Http\Controllers\ReviewInspectionsController::class)->group(function () {
    Route::post('/inspections/review', 'reviewInspections');
});
Route::match(['post'], '/warehouses/reschedule', [\App\Http\Controllers\RescheduleWarehousesController::class, 'rescheduleWarehouses']);
Route::controller(\App\Http\Controllers\ReassignInspectionsController::class)->group(function () {
    Route::post('/inspections/reassign', 'reassignInspections');
});
Route::controller(\App\Http\Controllers\UnlockPromotionsController::class)->group(function () {
    Route::post('/promotions/unlock', 'unlockPromotions');
});
Route::name('clinics.notify')->post('/clinics/notify', \App\Http\Controllers\NotifyClinicsController::class);
Route::controller(\App\Http\Controllers\ReassignFacilitiesController::class)->group(function () {
    Route::post('/facilities/reassign', 'reassignFacilities');
});
Route::prefix('agreements')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleAgreementsController::class);
});
Route::controller(\App\Http\Controllers\CloseBranchesController::class)->group(function () {
    Route::post('/branches/close', 'closeBranches');
});
Route::match(['post'], '/quotes/batch', [\App\Http\Controllers\BatchQuotesController::class, 'batchQuotes']);
Route::controller(\App\Http\Controllers\ConfirmParcelsController::class)->group(function () {
    Route::post('/parcels/confirm', 'confirmParcels');
});
Route::match(['post'], '/kits/hold', [\App\Http\Controllers\HoldKitsController::class, 'holdKits']);
Route::controller(\App\Http\Controllers\SplitDepositsController::class)->group(function () {
    Route::post('/deposits/split', 'splitDeposits');
});
Route::name('warranties.finalize')->post('/warranties/finalize', \App\Http\Controllers\FinalizeWarrantiesController::class);
Route::name('milestones.plan')->post('/milestones/plan', \App\Http\Controllers\PlanMilestonesController::class);
Route::controller(\App\Http\Controllers\SplitMilestonesController::class)->group(function () {
    Route::post('/milestones/split', 'splitMilestones');
});
Route::match(['post'], '/rewards/reopen', [\App\Http\Controllers\ReopenRewardsController::class, 'reopenRewards']);
Route::name('partners.merge')->post('/partners/merge', \App\Http\Controllers\MergePartnersController::class);
Route::name('budgets.hold')->post('/budgets/hold', \App\Http\Controllers\HoldBudgetsController::class);
Route::name('inspections.price')->post('/inspections/price', \App\Http\Controllers\PriceInspectionsController::class);
Route::controller(\App\Http\Controllers\ApproveSurveysController::class)->group(function () {
    Route::post('/surveys/approve', 'approveSurveys');
});
Route::prefix('teams')->group(function () {
    Route::post('duplicate/{id}', \App\Http\Controllers\DuplicateTeamsController::class)->where('id', '.*');
});
Route::prefix('shifts')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyShiftsController::class);
});
Route::controller(\App\Http\Controllers\PinWishlistsController::class)->group(function () {
    Route::post('/wishlists/pin', 'pinWishlists');
});
Route::match(['post'], '/batches/plan', [\App\Http\Controllers\PlanBatchesController::class, 'planBatches']);
Route::name('plans.reopen')->post('/plans/reopen', \App\Http\Controllers\ReopenPlansController::class);
Route::prefix('warranties')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateWarrantiesController::class);
});
Route::match(['post'], '/programs/summarize', [\App\Http\Controllers\SummarizeProgramsController::class, 'summarizePrograms']);
Route::name('payouts.hold')->post('/payouts/hold/{id}', \App\Http\Controllers\HoldPayoutsController::class)->where('id', '.*');
Route::name('payments.unlock')->post('/payments/unlock', \App\Http\Controllers\UnlockPaymentsController::class);
Route::controller(\App\Http\Controllers\PricePatientsController::class)->group(function () {
    Route::post('/patients/price', 'pricePatients');
});
Route::match(['post'], '/allocations/finalize', [\App\Http\Controllers\FinalizeAllocationsController::class, 'finalizeAllocations']);
Route::match(['post'], '/portfolios/confirm', [\App\Http\Controllers\ConfirmPortfoliosController::class, 'confirmPortfolios']);
Route::controller(\App\Http\Controllers\SuspendWishlistsController::class)->group(function () {
    Route::post('/wishlists/suspend', 'suspendWishlists');
});
Route::controller(\App\Http\Controllers\RescheduleInspectionsController::class)->group(function () {
    Route::post('/inspections/reschedule', 'rescheduleInspections');
});
Route::controller(\App\Http\Controllers\ExtendCreditsController::class)->group(function () {
    Route::post('/credits/extend', 'extendCredits');
});
Route::name('vehicles.pause')->post('/vehicles/pause', \App\Http\Controllers\PauseVehiclesController::class);
Route::match(['post'], '/plans/plan', [\App\Http\Controllers\PlanPlansController::class, 'planPlans']);
Route::controller(\App\Http\Controllers\CancelRefundsController::class)->group(function () {
    Route::post('/refunds/cancel', 'cancelRefunds');
});
Route::controller(\App\Http\Controllers\ReschedulePickupsController::class)->group(function () {
    Route::post('/pickups/reschedule', 'reschedulePickups');
});
Route::name('fulfillments.batch')->post('/fulfillments/batch', \App\Http\Controllers\BatchFulfillmentsController::class);
Route::name('projects.schedule')->post('/projects/schedule/{id}', \App\Http\Controllers\ScheduleProjectsController::class)->where('id', '.*');
Route::name('itineraries.archive')->post('/itineraries/archive', \App\Http\Controllers\ArchiveItinerariesController::class);
Route::prefix('units')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenUnitsController::class);
});
Route::prefix('forecasts')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmForecastsController::class);
});
Route::name('donations.reschedule')->post('/donations/reschedule', \App\Http\Controllers\RescheduleDonationsController::class);
Route::name('customers.duplicate')->post('/customers/duplicate', \App\Http\Controllers\DuplicateCustomersController::class);
Route::prefix('loans')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignLoansController::class);
});
Route::prefix('purchases')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailPurchasesController::class);
});
Route::prefix('parcels')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankParcelsController::class);
});
Route::name('stores.create')->post('/stores/create', \App\Http\Controllers\CreateStoresController::class);
Route::match(['post'], '/pickups/merge', [\App\Http\Controllers\MergePickupsController::class, 'mergePickups']);
Route::prefix('channels')->group(function () {
    Route::post('list', \App\Http\Controllers\ListChannelsController::class);
});
Route::prefix('patients')->group(function () {
    Route::post('plan/{id}', \App\Http\Controllers\PlanPatientsController::class)->where('id', '.*');
});
Route::prefix('courses')->group(function () {
    Route::post('reconcile/{id}', \App\Http\Controllers\ReconcileCoursesController::class)->where('id', '.*');
});
Route::match(['post'], '/contracts/pin', [\App\Http\Controllers\PinContractsController::class, 'pinContracts']);
Route::prefix('guests')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeGuestsController::class);
});
Route::name('refunds.reserve')->post('/refunds/reserve', \App\Http\Controllers\ReserveRefundsController::class);
Route::prefix('terms')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveTermsController::class);
});
Route::match(['post'], '/reviews/activate', [\App\Http\Controllers\ActivateReviewsController::class, 'activateReviews']);
Route::name('dispatches.approve')->post('/dispatches/approve', \App\Http\Controllers\ApproveDispatchesController::class);
Route::controller(\App\Http\Controllers\ResumeMilestonesController::class)->group(function () {
    Route::post('/milestones/resume', 'resumeMilestones');
});
Route::controller(\App\Http\Controllers\CreateMenusController::class)->group(function () {
    Route::post('/menus/create', 'createMenus');
});
Route::match(['post'], '/programs/merge', [\App\Http\Controllers\MergeProgramsController::class, 'mergePrograms']);
Route::match(['post'], '/warehouses/activate', [\App\Http\Controllers\ActivateWarehousesController::class, 'activateWarehouses']);
Route::prefix('promotions')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePromotionsController::class);
});
Route::match(['post'], '/vouchers/transfer', [\App\Http\Controllers\TransferVouchersController::class, 'transferVouchers']);
Route::prefix('assets')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanAssetsController::class);
});
Route::name('contacts.restore')->post('/contacts/restore', \App\Http\Controllers\RestoreContactsController::class);
Route::name('timesheets.reconcile')->post('/timesheets/reconcile', \App\Http\Controllers\ReconcileTimesheetsController::class);
Route::match(['post'], '/leads/estimate', [\App\Http\Controllers\EstimateLeadsController::class, 'estimateLeads']);
Route::match(['post'], '/refunds/schedule', [\App\Http\Controllers\ScheduleRefundsController::class, 'scheduleRefunds']);
Route::prefix('articles')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchArticlesController::class);
});
Route::match(['post'], '/channels/detail', [\App\Http\Controllers\DetailChannelsController::class, 'detailChannels']);
Route::match(['post'], '/plans/batch', [\App\Http\Controllers\BatchPlansController::class, 'batchPlans']);
Route::controller(\App\Http\Controllers\RescheduleTenantsController::class)->group(function () {
    Route::post('/tenants/reschedule', 'rescheduleTenants');
});
Route::controller(\App\Http\Controllers\TransferLocationsController::class)->group(function () {
    Route::post('/locations/transfer', 'transferLocations');
});
Route::prefix('pledges')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestorePledgesController::class);
});
Route::prefix('rentals')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanRentalsController::class);
});
Route::controller(\App\Http\Controllers\PinPricesController::class)->group(function () {
    Route::post('/prices/pin', 'pinPrices');
});
Route::match(['post'], '/timesheets/rate', [\App\Http\Controllers\RateTimesheetsController::class, 'rateTimesheets']);
Route::prefix('allocations')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateAllocationsController::class);
});
Route::prefix('fleets')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleFleetsController::class);
});
Route::name('positions.close')->post('/positions/close', \App\Http\Controllers\ClosePositionsController::class);
Route::match(['post'], '/payouts/track', [\App\Http\Controllers\TrackPayoutsController::class, 'trackPayouts']);
Route::match(['post'], '/clinics/finalize', [\App\Http\Controllers\FinalizeClinicsController::class, 'finalizeClinics']);
Route::match(['post'], '/orders/close', [\App\Http\Controllers\CloseOrdersController::class, 'closeOrders']);
Route::controller(\App\Http\Controllers\AssignDevicesController::class)->group(function () {
    Route::post('/devices/assign', 'assignDevices');
});
Route::name('packages.review')->post('/packages/review', \App\Http\Controllers\ReviewPackagesController::class);
Route::controller(\App\Http\Controllers\ResumeAddressesController::class)->group(function () {
    Route::post('/addresses/resume', 'resumeAddresses');
});
Route::name('discounts.resume')->post('/discounts/resume', \App\Http\Controllers\ResumeDiscountsController::class);
Route::name('donations.archive')->post('/donations/archive', \App\Http\Controllers\ArchiveDonationsController::class);
Route::prefix('claims')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailClaimsController::class);
});
Route::match(['post'], '/subscriptions/approve', [\App\Http\Controllers\ApproveSubscriptionsController::class, 'approveSubscriptions']);
Route::name('lessons.activate')->post('/lessons/activate', \App\Http\Controllers\ActivateLessonsController::class);
Route::name('addresses.reserve')->post('/addresses/reserve', \App\Http\Controllers\ReserveAddressesController::class);
Route::match(['post'], '/pledges/assign', [\App\Http\Controllers\AssignPledgesController::class, 'assignPledges']);
Route::match(['post'], '/reservations/lock', [\App\Http\Controllers\LockReservationsController::class, 'lockReservations']);
Route::name('collections.confirm')->post('/collections/confirm', \App\Http\Controllers\ConfirmCollectionsController::class);
Route::prefix('carts')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailCartsController::class);
});
Route::match(['post'], '/appointments/batch', [\App\Http\Controllers\BatchAppointmentsController::class, 'batchAppointments']);
Route::match(['post'], '/pledges/split', [\App\Http\Controllers\SplitPledgesController::class, 'splitPledges']);
Route::name('grants.activate')->post('/grants/activate', \App\Http\Controllers\ActivateGrantsController::class);
Route::match(['post'], '/listings/reassign', [\App\Http\Controllers\ReassignListingsController::class, 'reassignListings']);
Route::prefix('vendors')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateVendorsController::class);
});
Route::match(['post'], '/carriers/reassign', [\App\Http\Controllers\ReassignCarriersController::class, 'reassignCarriers']);
Route::controller(\App\Http\Controllers\UnlockSuppliersController::class)->group(function () {
    Route::post('/suppliers/unlock', 'unlockSuppliers');
});
Route::match(['post'], '/jobs/submit', [\App\Http\Controllers\SubmitJobsController::class, 'submitJobs']);
Route::name('returns.estimate')->post('/returns/estimate', \App\Http\Controllers\EstimateReturnsController::class);
Route::match(['post'], '/payments/show', [\App\Http\Controllers\ShowPaymentsController::class, 'showPayments']);
Route::name('campaigns.estimate')->post('/campaigns/estimate', \App\Http\Controllers\EstimateCampaignsController::class);
Route::controller(\App\Http\Controllers\NotifyMenusController::class)->group(function () {
    Route::post('/menus/notify/{id}', 'notifyMenus')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\PublishBookingsController::class)->group(function () {
    Route::post('/bookings/publish', 'publishBookings');
});
Route::prefix('positions')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockPositionsController::class);
});
Route::match(['post'], '/facilities/schedule', [\App\Http\Controllers\ScheduleFacilitiesController::class, 'scheduleFacilities']);
Route::prefix('enrollments')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateEnrollmentsController::class);
});
Route::prefix('memberships')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateMembershipsController::class);
});
Route::name('ratings.reconcile')->post('/ratings/reconcile', \App\Http\Controllers\ReconcileRatingsController::class);
Route::controller(\App\Http\Controllers\LockInvoicesController::class)->group(function () {
    Route::post('/invoices/lock', 'lockInvoices');
});
Route::match(['post'], '/assets/duplicate', [\App\Http\Controllers\DuplicateAssetsController::class, 'duplicateAssets']);
Route::name('warehouses.duplicate')->post('/warehouses/duplicate', \App\Http\Controllers\DuplicateWarehousesController::class);
Route::match(['post'], '/loans/publish', [\App\Http\Controllers\PublishLoansController::class, 'publishLoans']);
Route::name('milestones.show')->post('/milestones/show', \App\Http\Controllers\ShowMilestonesController::class);
Route::prefix('terms')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleTermsController::class);
});
Route::name('deposits.cancel')->post('/deposits/cancel/{id}', \App\Http\Controllers\CancelDepositsController::class)->where('id', '.*');
Route::prefix('vouchers')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVouchersController::class);
});
Route::name('periods.cancel')->post('/periods/cancel/{id}', \App\Http\Controllers\CancelPeriodsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\CreateInspectionsController::class)->group(function () {
    Route::post('/inspections/create', 'createInspections');
});
Route::controller(\App\Http\Controllers\SubmitFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/submit', 'submitFulfillments');
});
Route::prefix('trainings')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinTrainingsController::class);
});
Route::name('guests.extend')->post('/guests/extend', \App\Http\Controllers\ExtendGuestsController::class);
Route::name('promotions.lock')->post('/promotions/lock', \App\Http\Controllers\LockPromotionsController::class);
Route::match(['post'], '/trainings/summarize', [\App\Http\Controllers\SummarizeTrainingsController::class, 'summarizeTrainings']);
Route::match(['post'], '/milestones/tally', [\App\Http\Controllers\TallyMilestonesController::class, 'tallyMilestones']);
Route::match(['post'], '/quotes/close', [\App\Http\Controllers\CloseQuotesController::class, 'closeQuotes']);
Route::name('allocations.submit')->post('/allocations/submit', \App\Http\Controllers\SubmitAllocationsController::class);
Route::name('batches.extend')->post('/batches/extend', \App\Http\Controllers\ExtendBatchesController::class);
Route::name('appointments.publish')->post('/appointments/publish', \App\Http\Controllers\PublishAppointmentsController::class);
Route::name('tickets.archive')->post('/tickets/archive', \App\Http\Controllers\ArchiveTicketsController::class);
Route::prefix('proposals')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeProposalsController::class);
});
Route::name('clinics.suspend')->post('/clinics/suspend', \App\Http\Controllers\SuspendClinicsController::class);
Route::match(['post'], '/campaigns/notify', [\App\Http\Controllers\NotifyCampaignsController::class, 'notifyCampaigns']);
Route::controller(\App\Http\Controllers\TallyShipmentsController::class)->group(function () {
    Route::post('/shipments/tally', 'tallyShipments');
});
Route::name('parcels.duplicate')->post('/parcels/duplicate', \App\Http\Controllers\DuplicateParcelsController::class);
Route::match(['post'], '/parcels/submit', [\App\Http\Controllers\SubmitParcelsController::class, 'submitParcels']);
Route::name('tasks.reserve')->post('/tasks/reserve/{id}', \App\Http\Controllers\ReserveTasksController::class)->where('id', '.*');
Route::match(['post'], '/courses/reschedule', [\App\Http\Controllers\RescheduleCoursesController::class, 'rescheduleCourses']);
Route::match(['post'], '/forecasts/extend', [\App\Http\Controllers\ExtendForecastsController::class, 'extendForecasts']);
Route::prefix('returns')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeReturnsController::class);
});
Route::match(['post'], '/articles/update', [\App\Http\Controllers\UpdateArticlesController::class, 'updateArticles']);
Route::match(['post'], '/shipments/archive', [\App\Http\Controllers\ArchiveShipmentsController::class, 'archiveShipments']);
Route::name('tours.summarize')->post('/tours/summarize', \App\Http\Controllers\SummarizeToursController::class);
Route::match(['post'], '/fulfillments/detail', [\App\Http\Controllers\DetailFulfillmentsController::class, 'detailFulfillments']);
Route::name('memberships.track')->post('/memberships/track', \App\Http\Controllers\TrackMembershipsController::class);
Route::match(['post'], '/assets/show', [\App\Http\Controllers\ShowAssetsController::class, 'showAssets']);
Route::controller(\App\Http\Controllers\ReviewRentalsController::class)->group(function () {
    Route::post('/rentals/review', 'reviewRentals');
});
Route::name('customers.pin')->post('/customers/pin/{id}', \App\Http\Controllers\PinCustomersController::class)->where('id', '.*');
Route::prefix('batches')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveBatchesController::class);
});
Route::name('articles.duplicate')->post('/articles/duplicate', \App\Http\Controllers\DuplicateArticlesController::class);
Route::prefix('contracts')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateContractsController::class);
});
Route::controller(\App\Http\Controllers\ScheduleClinicsController::class)->group(function () {
    Route::post('/clinics/schedule', 'scheduleClinics');
});
Route::name('devices.restore')->post('/devices/restore', \App\Http\Controllers\RestoreDevicesController::class);
Route::prefix('prescriptions')->group(function () {
    Route::post('pause', \App\Http\Controllers\PausePrescriptionsController::class);
});
Route::prefix('leads')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleLeadsController::class);
});
Route::prefix('vouchers')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceVouchersController::class);
});
Route::controller(\App\Http\Controllers\ShowPackagesController::class)->group(function () {
    Route::post('/packages/show', 'showPackages');
});
Route::prefix('pledges')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockPledgesController::class);
});
Route::prefix('packages')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockPackagesController::class);
});
Route::controller(\App\Http\Controllers\TallyCarriersController::class)->group(function () {
    Route::post('/carriers/tally', 'tallyCarriers');
});
Route::prefix('warehouses')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishWarehousesController::class);
});
Route::prefix('suppliers')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmSuppliersController::class);
});
Route::prefix('seasons')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveSeasonsController::class);
});
Route::controller(\App\Http\Controllers\ReconcileTeamsController::class)->group(function () {
    Route::post('/teams/reconcile', 'reconcileTeams');
});
Route::prefix('packages')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApprovePackagesController::class);
});
Route::controller(\App\Http\Controllers\ExtendBudgetsController::class)->group(function () {
    Route::post('/budgets/extend', 'extendBudgets');
});
Route::prefix('deposits')->group(function () {
    Route::post('update/{id}', \App\Http\Controllers\UpdateDepositsController::class)->where('id', '.*');
});
Route::prefix('stores')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendStoresController::class);
});
Route::match(['post'], '/quotes/summarize', [\App\Http\Controllers\SummarizeQuotesController::class, 'summarizeQuotes']);
Route::prefix('batches')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateBatchesController::class);
});
Route::prefix('workorders')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinWorkordersController::class);
});
Route::controller(\App\Http\Controllers\RestoreLoansController::class)->group(function () {
    Route::post('/loans/restore', 'restoreLoans');
});
Route::name('donations.finalize')->post('/donations/finalize/{id}', \App\Http\Controllers\FinalizeDonationsController::class)->where('id', '.*');
Route::prefix('packages')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmPackagesController::class);
});
Route::prefix('estimates')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeEstimatesController::class);
});
Route::match(['post'], '/agreements/confirm', [\App\Http\Controllers\ConfirmAgreementsController::class, 'confirmAgreements']);
Route::prefix('pledges')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishPledgesController::class);
});
Route::controller(\App\Http\Controllers\ArchiveDispatchesController::class)->group(function () {
    Route::post('/dispatches/archive', 'archiveDispatches');
});
Route::controller(\App\Http\Controllers\ReviewClinicsController::class)->group(function () {
    Route::post('/clinics/review', 'reviewClinics');
});
Route::match(['post'], '/drivers/reschedule', [\App\Http\Controllers\RescheduleDriversController::class, 'rescheduleDrivers']);
Route::name('vendors.approve')->post('/vendors/approve', \App\Http\Controllers\ApproveVendorsController::class);
Route::prefix('quotes')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackQuotesController::class);
});
Route::controller(\App\Http\Controllers\EstimateVisitsController::class)->group(function () {
    Route::post('/visits/estimate', 'estimateVisits');
});
Route::match(['post'], '/rentals/prioritize/{id}', [\App\Http\Controllers\PrioritizeRentalsController::class, 'prioritizeRentals'])->where('id', '.*');
Route::match(['post'], '/articles/reopen', [\App\Http\Controllers\ReopenArticlesController::class, 'reopenArticles']);
Route::match(['post'], '/campaigns/plan', [\App\Http\Controllers\PlanCampaignsController::class, 'planCampaigns']);
Route::controller(\App\Http\Controllers\UnlockPickupsController::class)->group(function () {
    Route::post('/pickups/unlock', 'unlockPickups');
});
Route::prefix('orders')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveOrdersController::class);
});
Route::controller(\App\Http\Controllers\NotifyTeamsController::class)->group(function () {
    Route::post('/teams/notify', 'notifyTeams');
});
Route::controller(\App\Http\Controllers\ScheduleAssetsController::class)->group(function () {
    Route::post('/assets/schedule', 'scheduleAssets');
});
Route::controller(\App\Http\Controllers\ArchiveCouponsController::class)->group(function () {
    Route::post('/coupons/archive', 'archiveCoupons');
});
Route::match(['post'], '/prescriptions/finalize', [\App\Http\Controllers\FinalizePrescriptionsController::class, 'finalizePrescriptions']);
Route::controller(\App\Http\Controllers\RankInvoicesController::class)->group(function () {
    Route::post('/invoices/rank', 'rankInvoices');
});
Route::prefix('leads')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowLeadsController::class);
});
Route::controller(\App\Http\Controllers\RankVisitsController::class)->group(function () {
    Route::post('/visits/rank', 'rankVisits');
});
Route::name('expenses.rate')->post('/expenses/rate', \App\Http\Controllers\RateExpensesController::class);
Route::name('positions.batch')->post('/positions/batch', \App\Http\Controllers\BatchPositionsController::class);
Route::name('deposits.summarize')->post('/deposits/summarize', \App\Http\Controllers\SummarizeDepositsController::class);
Route::prefix('teams')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleTeamsController::class);
});
Route::controller(\App\Http\Controllers\CloseEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/close', 'closeEnrollments');
});
Route::name('assets.estimate')->post('/assets/estimate', \App\Http\Controllers\EstimateAssetsController::class);
Route::name('payments.pause')->post('/payments/pause', \App\Http\Controllers\PausePaymentsController::class);
Route::name('stores.transfer')->post('/stores/transfer', \App\Http\Controllers\TransferStoresController::class);
Route::prefix('coupons')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeCouponsController::class);
});
Route::match(['post'], '/segments/restore', [\App\Http\Controllers\RestoreSegmentsController::class, 'restoreSegments']);
Route::prefix('vendors')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeVendorsController::class);
});
Route::name('devices.close')->post('/devices/close', \App\Http\Controllers\CloseDevicesController::class);
Route::prefix('tours')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileToursController::class);
});
Route::match(['post'], '/deliveries/settle', [\App\Http\Controllers\SettleDeliveriesController::class, 'settleDeliveries']);
Route::name('contacts.schedule')->post('/contacts/schedule', \App\Http\Controllers\ScheduleContactsController::class);
Route::name('estimates.batch')->post('/estimates/batch', \App\Http\Controllers\BatchEstimatesController::class);
Route::name('forecasts.assign')->post('/forecasts/assign', \App\Http\Controllers\AssignForecastsController::class);
Route::match(['post'], '/segments/activate', [\App\Http\Controllers\ActivateSegmentsController::class, 'activateSegments']);
Route::name('wishlists.price')->post('/wishlists/price', \App\Http\Controllers\PriceWishlistsController::class);
Route::prefix('budgets')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanBudgetsController::class);
});
Route::match(['post'], '/appointments/reassign', [\App\Http\Controllers\ReassignAppointmentsController::class, 'reassignAppointments']);
Route::match(['post'], '/orders/unlock', [\App\Http\Controllers\UnlockOrdersController::class, 'unlockOrders']);
Route::match(['post'], '/enrollments/publish', [\App\Http\Controllers\PublishEnrollmentsController::class, 'publishEnrollments']);
Route::match(['post'], '/packages/resume', [\App\Http\Controllers\ResumePackagesController::class, 'resumePackages']);
Route::match(['post'], '/assets/reconcile', [\App\Http\Controllers\ReconcileAssetsController::class, 'reconcileAssets']);
Route::name('contacts.suspend')->post('/contacts/suspend', \App\Http\Controllers\SuspendContactsController::class);
Route::name('refunds.price')->post('/refunds/price/{id}', \App\Http\Controllers\PriceRefundsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\SuspendCreditsController::class)->group(function () {
    Route::post('/credits/suspend', 'suspendCredits');
});
Route::prefix('timesheets')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignTimesheetsController::class);
});
Route::controller(\App\Http\Controllers\ResumeTermsController::class)->group(function () {
    Route::post('/terms/resume', 'resumeTerms');
});
Route::prefix('claims')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyClaimsController::class);
});
Route::name('rentals.pin')->post('/rentals/pin/{id}', \App\Http\Controllers\PinRentalsController::class)->where('id', '.*');
Route::prefix('leases')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmLeasesController::class);
});
Route::name('tasks.show')->post('/tasks/show', \App\Http\Controllers\ShowTasksController::class);
Route::name('receipts.prioritize')->post('/receipts/prioritize', \App\Http\Controllers\PrioritizeReceiptsController::class);
Route::name('promotions.show')->post('/promotions/show', \App\Http\Controllers\ShowPromotionsController::class);
Route::name('workorders.rank')->post('/workorders/rank', \App\Http\Controllers\RankWorkordersController::class);
Route::controller(\App\Http\Controllers\BatchMenusController::class)->group(function () {
    Route::post('/menus/batch', 'batchMenus');
});
Route::name('packages.reassign')->post('/packages/reassign', \App\Http\Controllers\ReassignPackagesController::class);
Route::controller(\App\Http\Controllers\ReassignPickupsController::class)->group(function () {
    Route::post('/pickups/reassign', 'reassignPickups');
});
Route::prefix('menus')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileMenusController::class);
});
Route::prefix('purchases')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPurchasesController::class);
});
Route::match(['post'], '/listings/summarize', [\App\Http\Controllers\SummarizeListingsController::class, 'summarizeListings']);
Route::prefix('payouts')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcilePayoutsController::class);
});
Route::controller(\App\Http\Controllers\PublishProposalsController::class)->group(function () {
    Route::post('/proposals/publish', 'publishProposals');
});
Route::controller(\App\Http\Controllers\TransferClaimsController::class)->group(function () {
    Route::post('/claims/transfer', 'transferClaims');
});
Route::controller(\App\Http\Controllers\CancelItinerariesController::class)->group(function () {
    Route::post('/itineraries/cancel', 'cancelItineraries');
});
Route::prefix('bids')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateBidsController::class);
});
Route::name('refunds.reopen')->post('/refunds/reopen', \App\Http\Controllers\ReopenRefundsController::class);
Route::prefix('channels')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleChannelsController::class);
});
Route::controller(\App\Http\Controllers\ReopenReviewsController::class)->group(function () {
    Route::post('/reviews/reopen', 'reopenReviews');
});
Route::name('proposals.rank')->post('/proposals/rank', \App\Http\Controllers\RankProposalsController::class);
Route::controller(\App\Http\Controllers\RankPromotionsController::class)->group(function () {
    Route::post('/promotions/rank', 'rankPromotions');
});
Route::name('deposits.list')->post('/deposits/list', \App\Http\Controllers\ListDepositsController::class);
Route::match(['post'], '/partners/close', [\App\Http\Controllers\ClosePartnersController::class, 'closePartners']);
Route::prefix('shipments')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyShipmentsController::class);
});
Route::prefix('coupons')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockCouponsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleLotsController::class)->group(function () {
    Route::post('/lots/reschedule', 'rescheduleLots');
});
Route::match(['post'], '/venues/estimate', [\App\Http\Controllers\EstimateVenuesController::class, 'estimateVenues']);
Route::name('articles.tally')->post('/articles/tally', \App\Http\Controllers\TallyArticlesController::class);
Route::controller(\App\Http\Controllers\ArchiveCampaignsController::class)->group(function () {
    Route::post('/campaigns/archive', 'archiveCampaigns');
});
Route::name('discounts.unlock')->post('/discounts/unlock', \App\Http\Controllers\UnlockDiscountsController::class);
Route::prefix('shipments')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveShipmentsController::class);
});
Route::controller(\App\Http\Controllers\NotifyBenefitsController::class)->group(function () {
    Route::post('/benefits/notify', 'notifyBenefits');
});
Route::controller(\App\Http\Controllers\ReserveParcelsController::class)->group(function () {
    Route::post('/parcels/reserve', 'reserveParcels');
});
Route::name('purchases.merge')->post('/purchases/merge', \App\Http\Controllers\MergePurchasesController::class);
Route::prefix('reviews')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailReviewsController::class);
});
Route::match(['post'], '/budgets/reserve', [\App\Http\Controllers\ReserveBudgetsController::class, 'reserveBudgets']);
Route::name('segments.pin')->post('/segments/pin', \App\Http\Controllers\PinSegmentsController::class);
Route::prefix('milestones')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmMilestonesController::class);
});
Route::name('parcels.list')->post('/parcels/list', \App\Http\Controllers\ListParcelsController::class);
Route::controller(\App\Http\Controllers\EstimatePartnersController::class)->group(function () {
    Route::post('/partners/estimate', 'estimatePartners');
});
Route::name('venues.pin')->post('/venues/pin', \App\Http\Controllers\PinVenuesController::class);
Route::controller(\App\Http\Controllers\CloseTripsController::class)->group(function () {
    Route::post('/trips/close', 'closeTrips');
});
Route::name('trainings.detail')->post('/trainings/detail', \App\Http\Controllers\DetailTrainingsController::class);
Route::controller(\App\Http\Controllers\ApproveJobsController::class)->group(function () {
    Route::post('/jobs/approve', 'approveJobs');
});
Route::match(['post'], '/tasks/lock', [\App\Http\Controllers\LockTasksController::class, 'lockTasks']);
Route::name('dispatches.update')->post('/dispatches/update', \App\Http\Controllers\UpdateDispatchesController::class);
Route::match(['post'], '/timesheets/approve/{id}', [\App\Http\Controllers\ApproveTimesheetsController::class, 'approveTimesheets'])->where('id', '.*');
Route::match(['post'], '/deliveries/schedule', [\App\Http\Controllers\ScheduleDeliveriesController::class, 'scheduleDeliveries']);
Route::name('warehouses.unlock')->post('/warehouses/unlock', \App\Http\Controllers\UnlockWarehousesController::class);
Route::controller(\App\Http\Controllers\PrioritizeDiscountsController::class)->group(function () {
    Route::post('/discounts/prioritize', 'prioritizeDiscounts');
});
Route::controller(\App\Http\Controllers\PauseBookingsController::class)->group(function () {
    Route::post('/bookings/pause', 'pauseBookings');
});
Route::controller(\App\Http\Controllers\TallyClaimsController::class)->group(function () {
    Route::post('/claims/tally', 'tallyClaims');
});
Route::controller(\App\Http\Controllers\PauseDeliveriesController::class)->group(function () {
    Route::post('/deliveries/pause', 'pauseDeliveries');
});
Route::controller(\App\Http\Controllers\PrioritizeRostersController::class)->group(function () {
    Route::post('/rosters/prioritize', 'prioritizeRosters');
});
Route::prefix('rewards')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateRewardsController::class);
});
Route::controller(\App\Http\Controllers\CreatePurchasesController::class)->group(function () {
    Route::post('/purchases/create/{id}', 'createPurchases')->where('id', '.*');
});
Route::prefix('pledges')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimatePledgesController::class);
});
Route::name('appointments.review')->post('/appointments/review', \App\Http\Controllers\ReviewAppointmentsController::class);
Route::name('locations.suspend')->post('/locations/suspend', \App\Http\Controllers\SuspendLocationsController::class);
Route::name('milestones.merge')->post('/milestones/merge', \App\Http\Controllers\MergeMilestonesController::class);
Route::prefix('pledges')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApprovePledgesController::class);
});
Route::match(['post'], '/menus/prioritize', [\App\Http\Controllers\PrioritizeMenusController::class, 'prioritizeMenus']);
Route::prefix('subscriptions')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateSubscriptionsController::class);
});
Route::name('vendors.detail')->post('/vendors/detail/{id}', \App\Http\Controllers\DetailVendorsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\PlanAppointmentsController::class)->group(function () {
    Route::post('/appointments/plan', 'planAppointments');
});
Route::prefix('assets')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchAssetsController::class);
});
Route::prefix('credits')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileCreditsController::class);
});
Route::prefix('campaigns')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateCampaignsController::class);
});
Route::controller(\App\Http\Controllers\FinalizeTeamsController::class)->group(function () {
    Route::post('/teams/finalize', 'finalizeTeams');
});
Route::match(['post'], '/accounts/reserve', [\App\Http\Controllers\ReserveAccountsController::class, 'reserveAccounts']);
Route::controller(\App\Http\Controllers\RateCartsController::class)->group(function () {
    Route::post('/carts/rate', 'rateCarts');
});
Route::match(['post'], '/milestones/cancel', [\App\Http\Controllers\CancelMilestonesController::class, 'cancelMilestones']);
Route::match(['post'], '/guests/cancel', [\App\Http\Controllers\CancelGuestsController::class, 'cancelGuests']);
Route::prefix('plans')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockPlansController::class);
});
Route::prefix('categories')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitCategoriesController::class);
});
Route::controller(\App\Http\Controllers\RescheduleInstallmentsController::class)->group(function () {
    Route::post('/installments/reschedule', 'rescheduleInstallments');
});
Route::match(['post'], '/contracts/close', [\App\Http\Controllers\CloseContractsController::class, 'closeContracts']);
Route::name('promotions.batch')->post('/promotions/batch', \App\Http\Controllers\BatchPromotionsController::class);
Route::name('accounts.close')->post('/accounts/close', \App\Http\Controllers\CloseAccountsController::class);
Route::match(['post'], '/donations/merge', [\App\Http\Controllers\MergeDonationsController::class, 'mergeDonations']);
Route::name('articles.approve')->post('/articles/approve', \App\Http\Controllers\ApproveArticlesController::class);
Route::name('partners.duplicate')->post('/partners/duplicate', \App\Http\Controllers\DuplicatePartnersController::class);
Route::match(['post'], '/packages/finalize', [\App\Http\Controllers\FinalizePackagesController::class, 'finalizePackages']);
Route::name('stores.plan')->post('/stores/plan', \App\Http\Controllers\PlanStoresController::class);
Route::prefix('positions')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinPositionsController::class);
});
Route::prefix('parcels')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileParcelsController::class);
});
Route::name('visits.submit')->post('/visits/submit', \App\Http\Controllers\SubmitVisitsController::class);
Route::prefix('reservations')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyReservationsController::class);
});
Route::prefix('wishlists')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateWishlistsController::class);
});
Route::match(['post'], '/claims/pin', [\App\Http\Controllers\PinClaimsController::class, 'pinClaims']);
Route::name('customers.tally')->post('/customers/tally', \App\Http\Controllers\TallyCustomersController::class);
Route::name('stores.prioritize')->post('/stores/prioritize', \App\Http\Controllers\PrioritizeStoresController::class);
Route::name('claims.reschedule')->post('/claims/reschedule', \App\Http\Controllers\RescheduleClaimsController::class);
Route::match(['post'], '/courses/create', [\App\Http\Controllers\CreateCoursesController::class, 'createCourses']);
Route::name('deliveries.merge')->post('/deliveries/merge', \App\Http\Controllers\MergeDeliveriesController::class);
Route::prefix('branches')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenBranchesController::class);
});
Route::controller(\App\Http\Controllers\RankTermsController::class)->group(function () {
    Route::post('/terms/rank', 'rankTerms');
});
Route::match(['post'], '/returns/list', [\App\Http\Controllers\ListReturnsController::class, 'listReturns']);
Route::match(['post'], '/clinics/reconcile', [\App\Http\Controllers\ReconcileClinicsController::class, 'reconcileClinics']);
Route::name('purchases.restore')->post('/purchases/restore', \App\Http\Controllers\RestorePurchasesController::class);
Route::name('trainings.split')->post('/trainings/split', \App\Http\Controllers\SplitTrainingsController::class);
Route::match(['post'], '/subscriptions/update', [\App\Http\Controllers\UpdateSubscriptionsController::class, 'updateSubscriptions']);
Route::prefix('shipments')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewShipmentsController::class);
});
Route::prefix('loans')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchLoansController::class);
});
Route::match(['post'], '/bookings/resume', [\App\Http\Controllers\ResumeBookingsController::class, 'resumeBookings']);
Route::prefix('fleets')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenFleetsController::class);
});
Route::controller(\App\Http\Controllers\DuplicateRefundsController::class)->group(function () {
    Route::post('/refunds/duplicate', 'duplicateRefunds');
});
Route::name('itineraries.reconcile')->post('/itineraries/reconcile', \App\Http\Controllers\ReconcileItinerariesController::class);
Route::match(['post'], '/leases/reschedule', [\App\Http\Controllers\RescheduleLeasesController::class, 'rescheduleLeases']);
Route::name('invoices.finalize')->post('/invoices/finalize', \App\Http\Controllers\FinalizeInvoicesController::class);
Route::prefix('customers')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignCustomersController::class);
});
Route::name('facilities.rank')->post('/facilities/rank', \App\Http\Controllers\RankFacilitiesController::class);
Route::match(['post'], '/batches/reassign', [\App\Http\Controllers\ReassignBatchesController::class, 'reassignBatches']);
Route::match(['post'], '/enrollments/unlock', [\App\Http\Controllers\UnlockEnrollmentsController::class, 'unlockEnrollments']);
Route::name('trips.rank')->post('/trips/rank', \App\Http\Controllers\RankTripsController::class);
Route::controller(\App\Http\Controllers\NotifyUnitsController::class)->group(function () {
    Route::post('/units/notify', 'notifyUnits');
});
Route::name('positions.assign')->post('/positions/assign', \App\Http\Controllers\AssignPositionsController::class);
Route::match(['post'], '/pledges/suspend', [\App\Http\Controllers\SuspendPledgesController::class, 'suspendPledges']);
Route::prefix('portfolios')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPortfoliosController::class);
});
Route::prefix('appointments')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleAppointmentsController::class);
});
Route::name('promotions.price')->post('/promotions/price', \App\Http\Controllers\PricePromotionsController::class);
Route::prefix('carriers')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitCarriersController::class);
});
Route::controller(\App\Http\Controllers\ExtendCampaignsController::class)->group(function () {
    Route::post('/campaigns/extend', 'extendCampaigns');
});
Route::name('warehouses.rate')->post('/warehouses/rate', \App\Http\Controllers\RateWarehousesController::class);
Route::controller(\App\Http\Controllers\ApproveAccountsController::class)->group(function () {
    Route::post('/accounts/approve', 'approveAccounts');
});
Route::name('products.review')->post('/products/review', \App\Http\Controllers\ReviewProductsController::class);
Route::name('bookings.detail')->post('/bookings/detail', \App\Http\Controllers\DetailBookingsController::class);
Route::match(['post'], '/installments/track', [\App\Http\Controllers\TrackInstallmentsController::class, 'trackInstallments']);
Route::name('payouts.schedule')->post('/payouts/schedule', \App\Http\Controllers\SchedulePayoutsController::class);
Route::match(['post'], '/pickups/submit', [\App\Http\Controllers\SubmitPickupsController::class, 'submitPickups']);
Route::match(['post'], '/channels/reschedule', [\App\Http\Controllers\RescheduleChannelsController::class, 'rescheduleChannels']);
Route::controller(\App\Http\Controllers\PlanLotsController::class)->group(function () {
    Route::post('/lots/plan', 'planLots');
});
Route::prefix('packages')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyPackagesController::class);
});
Route::match(['post'], '/surveys/assign', [\App\Http\Controllers\AssignSurveysController::class, 'assignSurveys']);
Route::match(['post'], '/wishlists/list', [\App\Http\Controllers\ListWishlistsController::class, 'listWishlists']);
Route::prefix('guests')->group(function () {
    Route::post('confirm/{id}', \App\Http\Controllers\ConfirmGuestsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\RateFacilitiesController::class)->group(function () {
    Route::post('/facilities/rate', 'rateFacilities');
});
Route::controller(\App\Http\Controllers\CreateBadgesController::class)->group(function () {
    Route::post('/badges/create', 'createBadges');
});
Route::match(['post'], '/donations/reserve', [\App\Http\Controllers\ReserveDonationsController::class, 'reserveDonations']);
Route::name('vendors.summarize')->post('/vendors/summarize', \App\Http\Controllers\SummarizeVendorsController::class);
Route::match(['post'], '/contracts/batch', [\App\Http\Controllers\BatchContractsController::class, 'batchContracts']);
Route::match(['post'], '/vouchers/lock', [\App\Http\Controllers\LockVouchersController::class, 'lockVouchers']);
Route::controller(\App\Http\Controllers\PlanTripsController::class)->group(function () {
    Route::post('/trips/plan', 'planTrips');
});
Route::controller(\App\Http\Controllers\PauseRefundsController::class)->group(function () {
    Route::post('/refunds/pause', 'pauseRefunds');
});
Route::match(['post'], '/plans/rate', [\App\Http\Controllers\RatePlansController::class, 'ratePlans']);
Route::controller(\App\Http\Controllers\DetailEnrollmentsController::class)->group(function () {
    Route::post('/enrollments/detail', 'detailEnrollments');
});
Route::match(['post'], '/appointments/submit', [\App\Http\Controllers\SubmitAppointmentsController::class, 'submitAppointments']);
Route::controller(\App\Http\Controllers\SuspendEstimatesController::class)->group(function () {
    Route::post('/estimates/suspend', 'suspendEstimates');
});
Route::controller(\App\Http\Controllers\EstimatePackagesController::class)->group(function () {
    Route::post('/packages/estimate', 'estimatePackages');
});
Route::match(['post'], '/tasks/unlock', [\App\Http\Controllers\UnlockTasksController::class, 'unlockTasks']);
Route::prefix('appointments')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateAppointmentsController::class);
});
Route::match(['post'], '/customers/close', [\App\Http\Controllers\CloseCustomersController::class, 'closeCustomers']);
Route::name('locations.hold')->post('/locations/hold', \App\Http\Controllers\HoldLocationsController::class);
Route::controller(\App\Http\Controllers\RateTicketsController::class)->group(function () {
    Route::post('/tickets/rate', 'rateTickets');
});
Route::name('facilities.submit')->post('/facilities/submit/{id}', \App\Http\Controllers\SubmitFacilitiesController::class)->where('id', '.*');
Route::match(['post'], '/parcels/cancel', [\App\Http\Controllers\CancelParcelsController::class, 'cancelParcels']);
Route::match(['post'], '/rewards/extend', [\App\Http\Controllers\ExtendRewardsController::class, 'extendRewards']);
Route::controller(\App\Http\Controllers\ScheduleMenusController::class)->group(function () {
    Route::post('/menus/schedule', 'scheduleMenus');
});
Route::match(['post'], '/venues/lock', [\App\Http\Controllers\LockVenuesController::class, 'lockVenues']);
Route::name('deliveries.reserve')->post('/deliveries/reserve', \App\Http\Controllers\ReserveDeliveriesController::class);
Route::prefix('clinics')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignClinicsController::class);
});
Route::name('fleets.show')->post('/fleets/show', \App\Http\Controllers\ShowFleetsController::class);
Route::match(['post'], '/customers/rate', [\App\Http\Controllers\RateCustomersController::class, 'rateCustomers']);
Route::match(['post'], '/menus/close', [\App\Http\Controllers\CloseMenusController::class, 'closeMenus']);
Route::name('locations.track')->post('/locations/track', \App\Http\Controllers\TrackLocationsController::class);
Route::controller(\App\Http\Controllers\PrioritizeTimesheetsController::class)->group(function () {
    Route::post('/timesheets/prioritize', 'prioritizeTimesheets');
});
Route::name('credits.archive')->post('/credits/archive', \App\Http\Controllers\ArchiveCreditsController::class);
Route::controller(\App\Http\Controllers\ReopenPromotionsController::class)->group(function () {
    Route::post('/promotions/reopen/{id}', 'reopenPromotions')->where('id', '.*');
});
Route::name('reservations.show')->post('/reservations/show/{id}', \App\Http\Controllers\ShowReservationsController::class)->where('id', '.*');
Route::name('fleets.extend')->post('/fleets/extend', \App\Http\Controllers\ExtendFleetsController::class);
Route::controller(\App\Http\Controllers\PublishWishlistsController::class)->group(function () {
    Route::post('/wishlists/publish', 'publishWishlists');
});
Route::controller(\App\Http\Controllers\RankCartsController::class)->group(function () {
    Route::post('/carts/rank/{id}', 'rankCarts')->where('id', '.*');
});
Route::name('ratings.approve')->post('/ratings/approve', \App\Http\Controllers\ApproveRatingsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceDispatchesController::class);
});
Route::match(['post'], '/refunds/assign', [\App\Http\Controllers\AssignRefundsController::class, 'assignRefunds']);
Route::name('departments.transfer')->post('/departments/transfer', \App\Http\Controllers\TransferDepartmentsController::class);
Route::name('guests.reassign')->post('/guests/reassign', \App\Http\Controllers\ReassignGuestsController::class);
Route::prefix('refunds')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeRefundsController::class);
});
Route::controller(\App\Http\Controllers\ActivateBatchesController::class)->group(function () {
    Route::post('/batches/activate', 'activateBatches');
});
Route::controller(\App\Http\Controllers\PublishPayoutsController::class)->group(function () {
    Route::post('/payouts/publish', 'publishPayouts');
});
Route::match(['post'], '/lessons/plan', [\App\Http\Controllers\PlanLessonsController::class, 'planLessons']);
Route::prefix('leads')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeLeadsController::class);
});
Route::controller(\App\Http\Controllers\UnlockCarriersController::class)->group(function () {
    Route::post('/carriers/unlock', 'unlockCarriers');
});
Route::name('fleets.reschedule')->post('/fleets/reschedule', \App\Http\Controllers\RescheduleFleetsController::class);
Route::match(['post'], '/tours/tally', [\App\Http\Controllers\TallyToursController::class, 'tallyTours']);
Route::match(['post'], '/registrations/tally', [\App\Http\Controllers\TallyRegistrationsController::class, 'tallyRegistrations']);
Route::controller(\App\Http\Controllers\ExtendToursController::class)->group(function () {
    Route::post('/tours/extend/{id}', 'extendTours')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\LockPositionsController::class)->group(function () {
    Route::post('/positions/lock', 'lockPositions');
});
Route::match(['post'], '/lots/restore', [\App\Http\Controllers\RestoreLotsController::class, 'restoreLots']);
Route::prefix('pickups')->group(function () {
    Route::post('close', \App\Http\Controllers\ClosePickupsController::class);
});
Route::controller(\App\Http\Controllers\CancelChannelsController::class)->group(function () {
    Route::post('/channels/cancel', 'cancelChannels');
});
Route::match(['post'], '/budgets/assign', [\App\Http\Controllers\AssignBudgetsController::class, 'assignBudgets']);
Route::controller(\App\Http\Controllers\SchedulePaymentsController::class)->group(function () {
    Route::post('/payments/schedule', 'schedulePayments');
});
Route::controller(\App\Http\Controllers\ExtendCollectionsController::class)->group(function () {
    Route::post('/collections/extend', 'extendCollections');
});
Route::match(['post'], '/carriers/reschedule', [\App\Http\Controllers\RescheduleCarriersController::class, 'rescheduleCarriers']);
Route::prefix('leads')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenLeadsController::class);
});
Route::name('assets.hold')->post('/assets/hold', \App\Http\Controllers\HoldAssetsController::class);
Route::controller(\App\Http\Controllers\ReopenAllocationsController::class)->group(function () {
    Route::post('/allocations/reopen/{id}', 'reopenAllocations')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\SettlePortfoliosController::class)->group(function () {
    Route::post('/portfolios/settle', 'settlePortfolios');
});
Route::prefix('menus')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeMenusController::class);
});
Route::prefix('fulfillments')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleFulfillmentsController::class);
});
Route::name('teams.prioritize')->post('/teams/prioritize', \App\Http\Controllers\PrioritizeTeamsController::class);
Route::prefix('tenants')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeTenantsController::class);
});
Route::name('lots.prioritize')->post('/lots/prioritize', \App\Http\Controllers\PrioritizeLotsController::class);
Route::match(['post'], '/inspections/notify', [\App\Http\Controllers\NotifyInspectionsController::class, 'notifyInspections']);
Route::name('subscriptions.create')->post('/subscriptions/create', \App\Http\Controllers\CreateSubscriptionsController::class);
Route::controller(\App\Http\Controllers\PauseVisitsController::class)->group(function () {
    Route::post('/visits/pause', 'pauseVisits');
});
Route::prefix('coupons')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleCouponsController::class);
});
Route::match(['post'], '/units/cancel', [\App\Http\Controllers\CancelUnitsController::class, 'cancelUnits']);
Route::controller(\App\Http\Controllers\ExtendDispatchesController::class)->group(function () {
    Route::post('/dispatches/extend', 'extendDispatches');
});
Route::name('bookings.confirm')->post('/bookings/confirm', \App\Http\Controllers\ConfirmBookingsController::class);
Route::name('allocations.tally')->post('/allocations/tally', \App\Http\Controllers\TallyAllocationsController::class);
Route::name('payouts.plan')->post('/payouts/plan', \App\Http\Controllers\PlanPayoutsController::class);
Route::controller(\App\Http\Controllers\SubmitTicketsController::class)->group(function () {
    Route::post('/tickets/submit', 'submitTickets');
});
Route::match(['post'], '/fleets/batch', [\App\Http\Controllers\BatchFleetsController::class, 'batchFleets']);
Route::match(['post'], '/products/approve', [\App\Http\Controllers\ApproveProductsController::class, 'approveProducts']);
Route::match(['post'], '/departments/rate', [\App\Http\Controllers\RateDepartmentsController::class, 'rateDepartments']);
Route::prefix('claims')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeClaimsController::class);
});
Route::prefix('categories')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveCategoriesController::class);
});
Route::controller(\App\Http\Controllers\CloseTermsController::class)->group(function () {
    Route::post('/terms/close/{id}', 'closeTerms')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\AssignGrantsController::class)->group(function () {
    Route::post('/grants/assign', 'assignGrants');
});
Route::prefix('proposals')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowProposalsController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldItinerariesController::class);
});
Route::prefix('articles')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreArticlesController::class);
});
Route::match(['post'], '/units/update/{id}', [\App\Http\Controllers\UpdateUnitsController::class, 'updateUnits'])->where('id', '.*');
Route::prefix('installments')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankInstallmentsController::class);
});
Route::match(['post'], '/products/update', [\App\Http\Controllers\UpdateProductsController::class, 'updateProducts']);
Route::name('shipments.prioritize')->post('/shipments/prioritize', \App\Http\Controllers\PrioritizeShipmentsController::class);
Route::controller(\App\Http\Controllers\ReconcileTenantsController::class)->group(function () {
    Route::post('/tenants/reconcile', 'reconcileTenants');
});
Route::match(['post'], '/deliveries/confirm/{id}', [\App\Http\Controllers\ConfirmDeliveriesController::class, 'confirmDeliveries'])->where('id', '.*');
Route::controller(\App\Http\Controllers\SettleSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/settle', 'settleSubscriptions');
});
Route::name('lessons.rank')->post('/lessons/rank', \App\Http\Controllers\RankLessonsController::class);
Route::controller(\App\Http\Controllers\PauseSurveysController::class)->group(function () {
    Route::post('/surveys/pause', 'pauseSurveys');
});
Route::prefix('leads')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateLeadsController::class);
});
Route::name('claims.update')->post('/claims/update/{id}', \App\Http\Controllers\UpdateClaimsController::class)->where('id', '.*');
Route::name('carriers.archive')->post('/carriers/archive/{id}', \App\Http\Controllers\ArchiveCarriersController::class)->where('id', '.*');
Route::prefix('campaigns')->group(function () {
    Route::post('detail/{id}', \App\Http\Controllers\DetailCampaignsController::class)->where('id', '.*');
});
Route::prefix('categories')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateCategoriesController::class);
});
Route::prefix('venues')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitVenuesController::class);
});
Route::name('listings.reconcile')->post('/listings/reconcile', \App\Http\Controllers\ReconcileListingsController::class);
Route::name('jobs.schedule')->post('/jobs/schedule', \App\Http\Controllers\ScheduleJobsController::class);
Route::match(['post'], '/estimates/track', [\App\Http\Controllers\TrackEstimatesController::class, 'trackEstimates']);
Route::prefix('trips')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockTripsController::class);
});
Route::controller(\App\Http\Controllers\ExtendBidsController::class)->group(function () {
    Route::post('/bids/extend/{id}', 'extendBids')->where('id', '.*');
});
Route::match(['post'], '/kits/summarize', [\App\Http\Controllers\SummarizeKitsController::class, 'summarizeKits']);
Route::controller(\App\Http\Controllers\ListPromotionsController::class)->group(function () {
    Route::post('/promotions/list', 'listPromotions');
});
Route::name('departments.approve')->post('/departments/approve', \App\Http\Controllers\ApproveDepartmentsController::class);
Route::name('rentals.estimate')->post('/rentals/estimate', \App\Http\Controllers\EstimateRentalsController::class);
Route::name('courses.reopen')->post('/courses/reopen', \App\Http\Controllers\ReopenCoursesController::class);
Route::match(['post'], '/projects/resume', [\App\Http\Controllers\ResumeProjectsController::class, 'resumeProjects']);
Route::controller(\App\Http\Controllers\CreateExpensesController::class)->group(function () {
    Route::post('/expenses/create', 'createExpenses');
});
Route::prefix('venues')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchVenuesController::class);
});
Route::controller(\App\Http\Controllers\CloseMilestonesController::class)->group(function () {
    Route::post('/milestones/close', 'closeMilestones');
});
Route::prefix('loans')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateLoansController::class);
});
Route::name('grants.reconcile')->post('/grants/reconcile', \App\Http\Controllers\ReconcileGrantsController::class);
Route::controller(\App\Http\Controllers\ReopenRostersController::class)->group(function () {
    Route::post('/rosters/reopen', 'reopenRosters');
});
Route::prefix('kits')->group(function () {
    Route::post('extend/{id}', \App\Http\Controllers\ExtendKitsController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ReserveBadgesController::class)->group(function () {
    Route::post('/badges/reserve', 'reserveBadges');
});
Route::prefix('refunds')->group(function () {
    Route::post('update/{id}', \App\Http\Controllers\UpdateRefundsController::class)->where('id', '.*');
});
Route::prefix('positions')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePositionsController::class);
});
Route::match(['post'], '/payouts/price', [\App\Http\Controllers\PricePayoutsController::class, 'pricePayouts']);
Route::name('receipts.reserve')->post('/receipts/reserve', \App\Http\Controllers\ReserveReceiptsController::class);
Route::name('categories.price')->post('/categories/price', \App\Http\Controllers\PriceCategoriesController::class);
Route::prefix('addresses')->group(function () {
    Route::post('merge/{id}', \App\Http\Controllers\MergeAddressesController::class)->where('id', '.*');
});
Route::match(['post'], '/registrations/publish', [\App\Http\Controllers\PublishRegistrationsController::class, 'publishRegistrations']);
Route::match(['post'], '/coupons/hold', [\App\Http\Controllers\HoldCouponsController::class, 'holdCoupons']);
Route::controller(\App\Http\Controllers\PrioritizeShiftsController::class)->group(function () {
    Route::post('/shifts/prioritize', 'prioritizeShifts');
});
Route::match(['post'], '/prescriptions/create', [\App\Http\Controllers\CreatePrescriptionsController::class, 'createPrescriptions']);
Route::prefix('bookings')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitBookingsController::class);
});
Route::prefix('locations')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowLocationsController::class);
});
Route::name('warranties.unlock')->post('/warranties/unlock', \App\Http\Controllers\UnlockWarrantiesController::class);
Route::controller(\App\Http\Controllers\ActivateCreditsController::class)->group(function () {
    Route::post('/credits/activate/{id}', 'activateCredits')->where('id', '.*');
});
Route::name('prices.reconcile')->post('/prices/reconcile', \App\Http\Controllers\ReconcilePricesController::class);
Route::name('partners.suspend')->post('/partners/suspend', \App\Http\Controllers\SuspendPartnersController::class);
Route::controller(\App\Http\Controllers\AssignPurchasesController::class)->group(function () {
    Route::post('/purchases/assign', 'assignPurchases');
});
Route::controller(\App\Http\Controllers\TrackTransfersController::class)->group(function () {
    Route::post('/transfers/track/{id}', 'trackTransfers')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ShowBidsController::class)->group(function () {
    Route::post('/bids/show', 'showBids');
});
Route::prefix('purchases')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignPurchasesController::class);
});
Route::name('plans.notify')->post('/plans/notify', \App\Http\Controllers\NotifyPlansController::class);
Route::controller(\App\Http\Controllers\CreateCreditsController::class)->group(function () {
    Route::post('/credits/create', 'createCredits');
});
Route::name('subscriptions.archive')->post('/subscriptions/archive', \App\Http\Controllers\ArchiveSubscriptionsController::class);
Route::prefix('dispatches')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockDispatchesController::class);
});
Route::match(['post'], '/promotions/merge', [\App\Http\Controllers\MergePromotionsController::class, 'mergePromotions']);
Route::name('surveys.show')->post('/surveys/show', \App\Http\Controllers\ShowSurveysController::class);
Route::name('campaigns.merge')->post('/campaigns/merge', \App\Http\Controllers\MergeCampaignsController::class);
Route::name('tenants.close')->post('/tenants/close', \App\Http\Controllers\CloseTenantsController::class);
Route::controller(\App\Http\Controllers\PublishWarrantiesController::class)->group(function () {
    Route::post('/warranties/publish', 'publishWarranties');
});
Route::prefix('branches')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeBranchesController::class);
});
Route::prefix('carriers')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleCarriersController::class);
});
Route::name('subscriptions.batch')->post('/subscriptions/batch', \App\Http\Controllers\BatchSubscriptionsController::class);
Route::match(['post'], '/discounts/restore', [\App\Http\Controllers\RestoreDiscountsController::class, 'restoreDiscounts']);
Route::controller(\App\Http\Controllers\BatchLeadsController::class)->group(function () {
    Route::post('/leads/batch', 'batchLeads');
});
Route::controller(\App\Http\Controllers\RestoreCoursesController::class)->group(function () {
    Route::post('/courses/restore', 'restoreCourses');
});
Route::prefix('vehicles')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenVehiclesController::class);
});
Route::match(['post'], '/warranties/show', [\App\Http\Controllers\ShowWarrantiesController::class, 'showWarranties']);
Route::controller(\App\Http\Controllers\SuspendCategoriesController::class)->group(function () {
    Route::post('/categories/suspend', 'suspendCategories');
});
Route::prefix('appointments')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockAppointmentsController::class);
});
Route::prefix('leads')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignLeadsController::class);
});
Route::name('discounts.hold')->post('/discounts/hold', \App\Http\Controllers\HoldDiscountsController::class);
Route::name('estimates.restore')->post('/estimates/restore', \App\Http\Controllers\RestoreEstimatesController::class);
Route::name('allocations.hold')->post('/allocations/hold', \App\Http\Controllers\HoldAllocationsController::class);
Route::controller(\App\Http\Controllers\MergeGrantsController::class)->group(function () {
    Route::post('/grants/merge', 'mergeGrants');
});
Route::prefix('lots')->group(function () {
    Route::post('list', \App\Http\Controllers\ListLotsController::class);
});
Route::controller(\App\Http\Controllers\ReschedulePaymentsController::class)->group(function () {
    Route::post('/payments/reschedule', 'reschedulePayments');
});
Route::match(['post'], '/trips/estimate', [\App\Http\Controllers\EstimateTripsController::class, 'estimateTrips']);
Route::prefix('payments')->group(function () {
    Route::post('rate', \App\Http\Controllers\RatePaymentsController::class);
});
Route::prefix('balances')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveBalancesController::class);
});
Route::name('lots.extend')->post('/lots/extend', \App\Http\Controllers\ExtendLotsController::class);
Route::prefix('carts')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateCartsController::class);
});
Route::match(['post'], '/fulfillments/resume', [\App\Http\Controllers\ResumeFulfillmentsController::class, 'resumeFulfillments']);
Route::controller(\App\Http\Controllers\DetailBudgetsController::class)->group(function () {
    Route::post('/budgets/detail', 'detailBudgets');
});
Route::name('lots.notify')->post('/lots/notify', \App\Http\Controllers\NotifyLotsController::class);
Route::prefix('lots')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmLotsController::class);
});
Route::match(['post'], '/enrollments/track', [\App\Http\Controllers\TrackEnrollmentsController::class, 'trackEnrollments']);
Route::match(['post'], '/tasks/rank', [\App\Http\Controllers\RankTasksController::class, 'rankTasks']);
Route::match(['post'], '/expenses/split', [\App\Http\Controllers\SplitExpensesController::class, 'splitExpenses']);
Route::name('allocations.reschedule')->post('/allocations/reschedule', \App\Http\Controllers\RescheduleAllocationsController::class);
Route::match(['post'], '/donations/create/{id}', [\App\Http\Controllers\CreateDonationsController::class, 'createDonations'])->where('id', '.*');
Route::prefix('rewards')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockRewardsController::class);
});
Route::name('vouchers.publish')->post('/vouchers/publish', \App\Http\Controllers\PublishVouchersController::class);
Route::controller(\App\Http\Controllers\DetailClinicsController::class)->group(function () {
    Route::post('/clinics/detail', 'detailClinics');
});
Route::prefix('benefits')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateBenefitsController::class);
});
Route::match(['post'], '/rosters/suspend', [\App\Http\Controllers\SuspendRostersController::class, 'suspendRosters']);
Route::name('grants.update')->post('/grants/update', \App\Http\Controllers\UpdateGrantsController::class);
Route::prefix('payments')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferPaymentsController::class);
});
Route::match(['post'], '/venues/confirm', [\App\Http\Controllers\ConfirmVenuesController::class, 'confirmVenues']);
Route::match(['post'], '/segments/publish', [\App\Http\Controllers\PublishSegmentsController::class, 'publishSegments']);
Route::prefix('facilities')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeFacilitiesController::class);
});
Route::name('warranties.close')->post('/warranties/close', \App\Http\Controllers\CloseWarrantiesController::class);
Route::name('vehicles.price')->post('/vehicles/price', \App\Http\Controllers\PriceVehiclesController::class);
Route::name('discounts.review')->post('/discounts/review', \App\Http\Controllers\ReviewDiscountsController::class);
Route::name('tasks.list')->post('/tasks/list', \App\Http\Controllers\ListTasksController::class);
Route::prefix('patients')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPatientsController::class);
});
Route::controller(\App\Http\Controllers\SummarizeSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/summarize/{id}', 'summarizeSubscriptions')->where('id', '.*');
});
Route::match(['post'], '/trainings/pause', [\App\Http\Controllers\PauseTrainingsController::class, 'pauseTrainings']);
Route::name('listings.hold')->post('/listings/hold', \App\Http\Controllers\HoldListingsController::class);
Route::prefix('assets')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockAssetsController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseItinerariesController::class);
});
Route::match(['post'], '/visits/suspend', [\App\Http\Controllers\SuspendVisitsController::class, 'suspendVisits']);
Route::name('estimates.price')->post('/estimates/price', \App\Http\Controllers\PriceEstimatesController::class);
Route::prefix('memberships')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinMembershipsController::class);
});
Route::prefix('clinics')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateClinicsController::class);
});
Route::prefix('products')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanProductsController::class);
});
Route::match(['post'], '/memberships/approve', [\App\Http\Controllers\ApproveMembershipsController::class, 'approveMemberships']);
Route::prefix('receipts')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreReceiptsController::class);
});
Route::controller(\App\Http\Controllers\RankSurveysController::class)->group(function () {
    Route::post('/surveys/rank', 'rankSurveys');
});
Route::match(['post'], '/estimates/schedule', [\App\Http\Controllers\ScheduleEstimatesController::class, 'scheduleEstimates']);
Route::match(['post'], '/channels/extend', [\App\Http\Controllers\ExtendChannelsController::class, 'extendChannels']);
Route::name('badges.confirm')->post('/badges/confirm', \App\Http\Controllers\ConfirmBadgesController::class);
Route::name('pledges.pause')->post('/pledges/pause', \App\Http\Controllers\PausePledgesController::class);
Route::match(['post'], '/promotions/archive', [\App\Http\Controllers\ArchivePromotionsController::class, 'archivePromotions']);
Route::match(['post'], '/prescriptions/schedule', [\App\Http\Controllers\SchedulePrescriptionsController::class, 'schedulePrescriptions']);
Route::match(['post'], '/devices/duplicate', [\App\Http\Controllers\DuplicateDevicesController::class, 'duplicateDevices']);
Route::controller(\App\Http\Controllers\ExtendFulfillmentsController::class)->group(function () {
    Route::post('/fulfillments/extend', 'extendFulfillments');
});
Route::name('agreements.finalize')->post('/agreements/finalize', \App\Http\Controllers\FinalizeAgreementsController::class);
Route::name('programs.publish')->post('/programs/publish', \App\Http\Controllers\PublishProgramsController::class);
Route::controller(\App\Http\Controllers\ConfirmBidsController::class)->group(function () {
    Route::post('/bids/confirm', 'confirmBids');
});
Route::match(['post'], '/budgets/list', [\App\Http\Controllers\ListBudgetsController::class, 'listBudgets']);
Route::prefix('loans')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendLoansController::class);
});
Route::controller(\App\Http\Controllers\EstimateCartsController::class)->group(function () {
    Route::post('/carts/estimate', 'estimateCarts');
});
Route::prefix('loans')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeLoansController::class);
});
Route::name('bids.reserve')->post('/bids/reserve', \App\Http\Controllers\ReserveBidsController::class);
Route::name('expenses.approve')->post('/expenses/approve', \App\Http\Controllers\ApproveExpensesController::class);
Route::name('forecasts.tally')->post('/forecasts/tally', \App\Http\Controllers\TallyForecastsController::class);
Route::name('inspections.pin')->post('/inspections/pin', \App\Http\Controllers\PinInspectionsController::class);
Route::name('courses.submit')->post('/courses/submit', \App\Http\Controllers\SubmitCoursesController::class);
Route::match(['post'], '/benefits/rate/{id}', [\App\Http\Controllers\RateBenefitsController::class, 'rateBenefits'])->where('id', '.*');
Route::prefix('periods')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPeriodsController::class);
});
Route::match(['post'], '/benefits/reschedule', [\App\Http\Controllers\RescheduleBenefitsController::class, 'rescheduleBenefits']);
Route::match(['post'], '/collections/duplicate', [\App\Http\Controllers\DuplicateCollectionsController::class, 'duplicateCollections']);
Route::name('vehicles.suspend')->post('/vehicles/suspend', \App\Http\Controllers\SuspendVehiclesController::class);
Route::name('estimates.pause')->post('/estimates/pause', \App\Http\Controllers\PauseEstimatesController::class);
Route::match(['post'], '/suppliers/lock', [\App\Http\Controllers\LockSuppliersController::class, 'lockSuppliers']);
Route::name('deposits.reconcile')->post('/deposits/reconcile', \App\Http\Controllers\ReconcileDepositsController::class);
Route::prefix('purchases')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanPurchasesController::class);
});
Route::match(['post'], '/bids/rank', [\App\Http\Controllers\RankBidsController::class, 'rankBids']);
Route::controller(\App\Http\Controllers\PauseMembershipsController::class)->group(function () {
    Route::post('/memberships/pause', 'pauseMemberships');
});
Route::match(['post'], '/seasons/reassign', [\App\Http\Controllers\ReassignSeasonsController::class, 'reassignSeasons']);
Route::controller(\App\Http\Controllers\ConfirmPlansController::class)->group(function () {
    Route::post('/plans/confirm', 'confirmPlans');
});
Route::prefix('courses')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeCoursesController::class);
});
Route::name('products.publish')->post('/products/publish', \App\Http\Controllers\PublishProductsController::class);
Route::controller(\App\Http\Controllers\SuspendDiscountsController::class)->group(function () {
    Route::post('/discounts/suspend', 'suspendDiscounts');
});
Route::prefix('programs')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankProgramsController::class);
});
Route::match(['post'], '/terms/price', [\App\Http\Controllers\PriceTermsController::class, 'priceTerms']);
Route::prefix('deliveries')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseDeliveriesController::class);
});
Route::name('portfolios.archive')->post('/portfolios/archive', \App\Http\Controllers\ArchivePortfoliosController::class);
Route::prefix('prices')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackPricesController::class);
});
Route::name('forecasts.plan')->post('/forecasts/plan', \App\Http\Controllers\PlanForecastsController::class);
Route::controller(\App\Http\Controllers\SummarizeBookingsController::class)->group(function () {
    Route::post('/bookings/summarize', 'summarizeBookings');
});
Route::name('forecasts.close')->post('/forecasts/close', \App\Http\Controllers\CloseForecastsController::class);
Route::name('courses.update')->post('/courses/update', \App\Http\Controllers\UpdateCoursesController::class);
Route::match(['post'], '/courses/cancel', [\App\Http\Controllers\CancelCoursesController::class, 'cancelCourses']);
Route::prefix('proposals')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveProposalsController::class);
});
Route::match(['post'], '/clinics/pin', [\App\Http\Controllers\PinClinicsController::class, 'pinClinics']);
Route::name('wishlists.assign')->post('/wishlists/assign', \App\Http\Controllers\AssignWishlistsController::class);
Route::prefix('locations')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankLocationsController::class);
});
Route::match(['post'], '/surveys/hold', [\App\Http\Controllers\HoldSurveysController::class, 'holdSurveys']);
Route::match(['post'], '/coupons/plan', [\App\Http\Controllers\PlanCouponsController::class, 'planCoupons']);
Route::name('ratings.plan')->post('/ratings/plan', \App\Http\Controllers\PlanRatingsController::class);
Route::name('units.unlock')->post('/units/unlock', \App\Http\Controllers\UnlockUnitsController::class);
Route::name('locations.notify')->post('/locations/notify', \App\Http\Controllers\NotifyLocationsController::class);
Route::prefix('positions')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelPositionsController::class);
});
Route::match(['post'], '/wishlists/settle/{id}', [\App\Http\Controllers\SettleWishlistsController::class, 'settleWishlists'])->where('id', '.*');
Route::prefix('badges')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitBadgesController::class);
});
Route::prefix('prescriptions')->group(function () {
    Route::post('rate', \App\Http\Controllers\RatePrescriptionsController::class);
});
Route::controller(\App\Http\Controllers\LockShiftsController::class)->group(function () {
    Route::post('/shifts/lock', 'lockShifts');
});
Route::prefix('itineraries')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignItinerariesController::class);
});
Route::controller(\App\Http\Controllers\RestoreProjectsController::class)->group(function () {
    Route::post('/projects/restore', 'restoreProjects');
});
Route::prefix('refunds')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackRefundsController::class);
});
Route::name('budgets.reconcile')->post('/budgets/reconcile', \App\Http\Controllers\ReconcileBudgetsController::class);
Route::prefix('prices')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendPricesController::class);
});
Route::name('coupons.notify')->post('/coupons/notify/{id}', \App\Http\Controllers\NotifyCouponsController::class)->where('id', '.*');
Route::match(['post'], '/categories/split', [\App\Http\Controllers\SplitCategoriesController::class, 'splitCategories']);
Route::name('milestones.list')->post('/milestones/list', \App\Http\Controllers\ListMilestonesController::class);
Route::match(['post'], '/campaigns/hold/{id}', [\App\Http\Controllers\HoldCampaignsController::class, 'holdCampaigns'])->where('id', '.*');
Route::prefix('quotes')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitQuotesController::class);
});
Route::match(['post'], '/programs/activate', [\App\Http\Controllers\ActivateProgramsController::class, 'activatePrograms']);
Route::match(['post'], '/warranties/estimate', [\App\Http\Controllers\EstimateWarrantiesController::class, 'estimateWarranties']);
Route::name('products.resume')->post('/products/resume', \App\Http\Controllers\ResumeProductsController::class);
Route::prefix('contacts')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyContactsController::class);
});
Route::prefix('donations')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDonationsController::class);
});
Route::prefix('guests')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenGuestsController::class);
});
Route::prefix('tenants')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceTenantsController::class);
});
Route::match(['post'], '/reviews/reserve', [\App\Http\Controllers\ReserveReviewsController::class, 'reserveReviews']);
Route::name('projects.submit')->post('/projects/submit', \App\Http\Controllers\SubmitProjectsController::class);
Route::prefix('orders')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeOrdersController::class);
});
Route::name('parcels.price')->post('/parcels/price/{id}', \App\Http\Controllers\PriceParcelsController::class)->where('id', '.*');
Route::match(['post'], '/bids/archive', [\App\Http\Controllers\ArchiveBidsController::class, 'archiveBids']);
Route::name('periods.reschedule')->post('/periods/reschedule', \App\Http\Controllers\ReschedulePeriodsController::class);
Route::prefix('channels')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackChannelsController::class);
});
Route::name('branches.lock')->post('/branches/lock', \App\Http\Controllers\LockBranchesController::class);
Route::match(['post'], '/venues/archive', [\App\Http\Controllers\ArchiveVenuesController::class, 'archiveVenues']);
Route::name('payments.detail')->post('/payments/detail', \App\Http\Controllers\DetailPaymentsController::class);
Route::controller(\App\Http\Controllers\ScheduleSegmentsController::class)->group(function () {
    Route::post('/segments/schedule/{id}', 'scheduleSegments')->where('id', '.*');
});
Route::match(['post'], '/facilities/suspend', [\App\Http\Controllers\SuspendFacilitiesController::class, 'suspendFacilities']);
Route::name('discounts.reschedule')->post('/discounts/reschedule', \App\Http\Controllers\RescheduleDiscountsController::class);
Route::prefix('products')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateProductsController::class);
});
Route::prefix('transfers')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendTransfersController::class);
});
Route::match(['post'], '/transfers/cancel', [\App\Http\Controllers\CancelTransfersController::class, 'cancelTransfers']);
Route::controller(\App\Http\Controllers\MergeAppointmentsController::class)->group(function () {
    Route::post('/appointments/merge', 'mergeAppointments');
});
Route::controller(\App\Http\Controllers\ReviewItinerariesController::class)->group(function () {
    Route::post('/itineraries/review', 'reviewItineraries');
});
Route::prefix('fleets')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateFleetsController::class);
});
Route::name('collections.price')->post('/collections/price', \App\Http\Controllers\PriceCollectionsController::class);
Route::name('devices.reopen')->post('/devices/reopen', \App\Http\Controllers\ReopenDevicesController::class);
Route::match(['post'], '/inspections/update', [\App\Http\Controllers\UpdateInspectionsController::class, 'updateInspections']);
Route::name('lots.update')->post('/lots/update', \App\Http\Controllers\UpdateLotsController::class);
Route::name('menus.duplicate')->post('/menus/duplicate', \App\Http\Controllers\DuplicateMenusController::class);
Route::prefix('fleets')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldFleetsController::class);
});
Route::match(['post'], '/packages/suspend', [\App\Http\Controllers\SuspendPackagesController::class, 'suspendPackages']);
Route::name('claims.split')->post('/claims/split', \App\Http\Controllers\SplitClaimsController::class);
Route::prefix('portfolios')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdatePortfoliosController::class);
});
Route::controller(\App\Http\Controllers\RescheduleSuppliersController::class)->group(function () {
    Route::post('/suppliers/reschedule/{id}', 'rescheduleSuppliers')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\SplitAddressesController::class)->group(function () {
    Route::post('/addresses/split', 'splitAddresses');
});
Route::match(['post'], '/listings/rate', [\App\Http\Controllers\RateListingsController::class, 'rateListings']);
Route::name('subscriptions.review')->post('/subscriptions/review', \App\Http\Controllers\ReviewSubscriptionsController::class);
Route::match(['post'], '/bids/close', [\App\Http\Controllers\CloseBidsController::class, 'closeBids']);
Route::prefix('pickups')->group(function () {
    Route::post('list', \App\Http\Controllers\ListPickupsController::class);
});
Route::prefix('deliveries')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceDeliveriesController::class);
});
Route::controller(\App\Http\Controllers\FinalizeDepartmentsController::class)->group(function () {
    Route::post('/departments/finalize', 'finalizeDepartments');
});
Route::prefix('workorders')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleWorkordersController::class);
});
Route::name('lots.split')->post('/lots/split', \App\Http\Controllers\SplitLotsController::class);
Route::match(['post'], '/pickups/confirm/{id}', [\App\Http\Controllers\ConfirmPickupsController::class, 'confirmPickups'])->where('id', '.*');
Route::prefix('partners')->group(function () {
    Route::post('activate/{id}', \App\Http\Controllers\ActivatePartnersController::class)->where('id', '.*');
});
Route::name('units.assign')->post('/units/assign', \App\Http\Controllers\AssignUnitsController::class);
Route::controller(\App\Http\Controllers\ApproveVehiclesController::class)->group(function () {
    Route::post('/vehicles/approve', 'approveVehicles');
});
Route::controller(\App\Http\Controllers\TallyWarrantiesController::class)->group(function () {
    Route::post('/warranties/tally', 'tallyWarranties');
});
Route::controller(\App\Http\Controllers\CloseBadgesController::class)->group(function () {
    Route::post('/badges/close', 'closeBadges');
});
Route::match(['post'], '/plans/activate', [\App\Http\Controllers\ActivatePlansController::class, 'activatePlans']);
Route::prefix('warehouses')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateWarehousesController::class);
});
Route::controller(\App\Http\Controllers\RateRefundsController::class)->group(function () {
    Route::post('/refunds/rate', 'rateRefunds');
});
Route::match(['post'], '/lessons/detail', [\App\Http\Controllers\DetailLessonsController::class, 'detailLessons']);
Route::controller(\App\Http\Controllers\ActivatePledgesController::class)->group(function () {
    Route::post('/pledges/activate', 'activatePledges');
});
Route::prefix('warranties')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateWarrantiesController::class);
});
Route::prefix('allocations')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelAllocationsController::class);
});
Route::prefix('rosters')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowRostersController::class);
});
Route::controller(\App\Http\Controllers\CreateTicketsController::class)->group(function () {
    Route::post('/tickets/create', 'createTickets');
});
Route::name('pickups.extend')->post('/pickups/extend', \App\Http\Controllers\ExtendPickupsController::class);
Route::prefix('workorders')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReserveWorkordersController::class);
});
Route::name('deposits.extend')->post('/deposits/extend', \App\Http\Controllers\ExtendDepositsController::class);
Route::prefix('collections')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinCollectionsController::class);
});
Route::match(['post'], '/timesheets/notify', [\App\Http\Controllers\NotifyTimesheetsController::class, 'notifyTimesheets']);
Route::match(['post'], '/timesheets/show', [\App\Http\Controllers\ShowTimesheetsController::class, 'showTimesheets']);
Route::controller(\App\Http\Controllers\ListTicketsController::class)->group(function () {
    Route::post('/tickets/list', 'listTickets');
});
Route::match(['post'], '/proposals/pause', [\App\Http\Controllers\PauseProposalsController::class, 'pauseProposals']);
Route::match(['post'], '/categories/tally', [\App\Http\Controllers\TallyCategoriesController::class, 'tallyCategories']);
Route::prefix('budgets')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeBudgetsController::class);
});
Route::name('proposals.review')->post('/proposals/review', \App\Http\Controllers\ReviewProposalsController::class);
Route::match(['post'], '/deliveries/hold', [\App\Http\Controllers\HoldDeliveriesController::class, 'holdDeliveries']);
Route::name('proposals.reassign')->post('/proposals/reassign', \App\Http\Controllers\ReassignProposalsController::class);
Route::match(['post'], '/agreements/reassign', [\App\Http\Controllers\ReassignAgreementsController::class, 'reassignAgreements']);
Route::prefix('trainings')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreTrainingsController::class);
});
Route::name('carriers.hold')->post('/carriers/hold', \App\Http\Controllers\HoldCarriersController::class);
Route::match(['post'], '/events/prioritize', [\App\Http\Controllers\PrioritizeEventsController::class, 'prioritizeEvents']);
Route::name('vendors.archive')->post('/vendors/archive', \App\Http\Controllers\ArchiveVendorsController::class);
Route::name('benefits.cancel')->post('/benefits/cancel', \App\Http\Controllers\CancelBenefitsController::class);
Route::match(['post'], '/timesheets/extend', [\App\Http\Controllers\ExtendTimesheetsController::class, 'extendTimesheets']);
Route::match(['post'], '/batches/transfer', [\App\Http\Controllers\TransferBatchesController::class, 'transferBatches']);
Route::controller(\App\Http\Controllers\RescheduleAssetsController::class)->group(function () {
    Route::post('/assets/reschedule', 'rescheduleAssets');
});
Route::prefix('shipments')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanShipmentsController::class);
});
Route::prefix('registrations')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleRegistrationsController::class);
});
Route::controller(\App\Http\Controllers\RescheduleAccountsController::class)->group(function () {
    Route::post('/accounts/reschedule', 'rescheduleAccounts');
});
Route::controller(\App\Http\Controllers\SummarizeSegmentsController::class)->group(function () {
    Route::post('/segments/summarize', 'summarizeSegments');
});
Route::prefix('portfolios')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankPortfoliosController::class);
});
Route::controller(\App\Http\Controllers\SplitTasksController::class)->group(function () {
    Route::post('/tasks/split', 'splitTasks');
});
Route::name('allocations.split')->post('/allocations/split', \App\Http\Controllers\SplitAllocationsController::class);
Route::prefix('surveys')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateSurveysController::class);
});
Route::name('grants.extend')->post('/grants/extend', \App\Http\Controllers\ExtendGrantsController::class);
Route::controller(\App\Http\Controllers\NotifyExpensesController::class)->group(function () {
    Route::post('/expenses/notify', 'notifyExpenses');
});
Route::controller(\App\Http\Controllers\AssignParcelsController::class)->group(function () {
    Route::post('/parcels/assign', 'assignParcels');
});
Route::match(['post'], '/assets/transfer', [\App\Http\Controllers\TransferAssetsController::class, 'transferAssets']);
Route::controller(\App\Http\Controllers\ScheduleProposalsController::class)->group(function () {
    Route::post('/proposals/schedule', 'scheduleProposals');
});
Route::prefix('partners')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowPartnersController::class);
});
Route::controller(\App\Http\Controllers\NotifySeasonsController::class)->group(function () {
    Route::post('/seasons/notify', 'notifySeasons');
});
Route::prefix('addresses')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewAddressesController::class);
});
Route::match(['post'], '/benefits/rank', [\App\Http\Controllers\RankBenefitsController::class, 'rankBenefits']);
Route::controller(\App\Http\Controllers\FinalizeBadgesController::class)->group(function () {
    Route::post('/badges/finalize', 'finalizeBadges');
});
Route::match(['post'], '/courses/unlock', [\App\Http\Controllers\UnlockCoursesController::class, 'unlockCourses']);
Route::match(['post'], '/customers/transfer', [\App\Http\Controllers\TransferCustomersController::class, 'transferCustomers']);
Route::prefix('milestones')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchMilestonesController::class);
});
Route::match(['post'], '/proposals/extend', [\App\Http\Controllers\ExtendProposalsController::class, 'extendProposals']);
Route::controller(\App\Http\Controllers\SuspendInvoicesController::class)->group(function () {
    Route::post('/invoices/suspend', 'suspendInvoices');
});
Route::prefix('forecasts')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateForecastsController::class);
});
Route::controller(\App\Http\Controllers\CreateAssetsController::class)->group(function () {
    Route::post('/assets/create', 'createAssets');
});
Route::name('events.split')->post('/events/split', \App\Http\Controllers\SplitEventsController::class);
Route::name('tours.activate')->post('/tours/activate', \App\Http\Controllers\ActivateToursController::class);
Route::prefix('programs')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackProgramsController::class);
});
Route::post('/contracts/detail/draft', [\App\Http\Controllers\DetailContractsController::class, 'storeDraft']);
Route::post('/returns/plan/draft', [\App\Http\Controllers\PlanReturnsController::class, 'storeDraft']);
Route::post('/fulfillments/publish/draft', [\App\Http\Controllers\PublishFulfillmentsController::class, 'storeDraft']);
Route::post('/vouchers/batch/draft', [\App\Http\Controllers\BatchVouchersController::class, 'storeDraft']);
Route::post('/categories/pause/draft', [\App\Http\Controllers\PauseCategoriesController::class, 'storeDraft']);
Route::post('/vehicles/merge/draft', [\App\Http\Controllers\MergeVehiclesController::class, 'storeDraft']);
Route::post('/collections/tally/draft', [\App\Http\Controllers\TallyCollectionsController::class, 'storeDraft']);
Route::post('/branches/close/draft', [\App\Http\Controllers\CloseBranchesController::class, 'storeDraft']);
Route::post('/units/reopen/draft', [\App\Http\Controllers\ReopenUnitsController::class, 'storeDraft']);
Route::post('/vendors/estimate/draft', [\App\Http\Controllers\EstimateVendorsController::class, 'storeDraft']);
Route::post('/warehouses/duplicate/draft', [\App\Http\Controllers\DuplicateWarehousesController::class, 'storeDraft']);
Route::post('/milestones/show/draft', [\App\Http\Controllers\ShowMilestonesController::class, 'storeDraft']);
Route::post('/trainings/summarize/draft', [\App\Http\Controllers\SummarizeTrainingsController::class, 'storeDraft']);
Route::post('/tickets/archive/draft', [\App\Http\Controllers\ArchiveTicketsController::class, 'storeDraft']);
Route::post('/leads/settle/draft', [\App\Http\Controllers\SettleLeadsController::class, 'storeDraft']);
Route::post('/pledges/lock/draft', [\App\Http\Controllers\LockPledgesController::class, 'storeDraft']);
Route::post('/carriers/tally/draft', [\App\Http\Controllers\TallyCarriersController::class, 'storeDraft']);
Route::post('/warehouses/publish/draft', [\App\Http\Controllers\PublishWarehousesController::class, 'storeDraft']);
Route::post('/articles/reopen/draft', [\App\Http\Controllers\ReopenArticlesController::class, 'storeDraft']);
Route::post('/visits/rank/draft', [\App\Http\Controllers\RankVisitsController::class, 'storeDraft']);
Route::post('/devices/close/draft', [\App\Http\Controllers\CloseDevicesController::class, 'storeDraft']);
Route::post('/discounts/unlock/draft', [\App\Http\Controllers\UnlockDiscountsController::class, 'storeDraft']);
Route::post('/wishlists/activate/draft', [\App\Http\Controllers\ActivateWishlistsController::class, 'storeDraft']);
Route::post('/itineraries/reconcile/draft', [\App\Http\Controllers\ReconcileItinerariesController::class, 'storeDraft']);
Route::post('/portfolios/transfer/draft', [\App\Http\Controllers\TransferPortfoliosController::class, 'storeDraft']);
Route::post('/vouchers/lock/draft', [\App\Http\Controllers\LockVouchersController::class, 'storeDraft']);
Route::post('/refunds/pause/draft', [\App\Http\Controllers\PauseRefundsController::class, 'storeDraft']);
Route::post('/appointments/submit/draft', [\App\Http\Controllers\SubmitAppointmentsController::class, 'storeDraft']);
Route::post('/payouts/publish/draft', [\App\Http\Controllers\PublishPayoutsController::class, 'storeDraft']);
Route::post('/coupons/settle/draft', [\App\Http\Controllers\SettleCouponsController::class, 'storeDraft']);
Route::post('/fleets/batch/draft', [\App\Http\Controllers\BatchFleetsController::class, 'storeDraft']);
Route::post('/departments/approve/draft', [\App\Http\Controllers\ApproveDepartmentsController::class, 'storeDraft']);
Route::post('/courses/reopen/draft', [\App\Http\Controllers\ReopenCoursesController::class, 'storeDraft']);
Route::post('/registrations/publish/draft', [\App\Http\Controllers\PublishRegistrationsController::class, 'storeDraft']);
Route::post('/partners/suspend/draft', [\App\Http\Controllers\SuspendPartnersController::class, 'storeDraft']);
Route::post('/appointments/lock/draft', [\App\Http\Controllers\LockAppointmentsController::class, 'storeDraft']);
Route::post('/discounts/hold/draft', [\App\Http\Controllers\HoldDiscountsController::class, 'storeDraft']);
Route::post('/estimates/restore/draft', [\App\Http\Controllers\RestoreEstimatesController::class, 'storeDraft']);
Route::post('/fulfillments/resume/draft', [\App\Http\Controllers\ResumeFulfillmentsController::class, 'storeDraft']);
Route::post('/devices/duplicate/draft', [\App\Http\Controllers\DuplicateDevicesController::class, 'storeDraft']);
Route::post('/courses/submit/draft', [\App\Http\Controllers\SubmitCoursesController::class, 'storeDraft']);
Route::post('/portfolios/archive/draft', [\App\Http\Controllers\ArchivePortfoliosController::class, 'storeDraft']);
Route::post('/forecasts/plan/draft', [\App\Http\Controllers\PlanForecastsController::class, 'storeDraft']);
Route::post('/discounts/reschedule/draft', [\App\Http\Controllers\RescheduleDiscountsController::class, 'storeDraft']);
Route::post('/subscriptions/review/draft', [\App\Http\Controllers\ReviewSubscriptionsController::class, 'storeDraft']);
Route::post('/deliveries/price/draft', [\App\Http\Controllers\PriceDeliveriesController::class, 'storeDraft']);
Route::post('/tickets/create/draft', [\App\Http\Controllers\CreateTicketsController::class, 'storeDraft']);
Route::post('/workorders/reserve/draft', [\App\Http\Controllers\ReserveWorkordersController::class, 'storeDraft']);
Route::post('/carriers/hold/draft', [\App\Http\Controllers\HoldCarriersController::class, 'storeDraft']);
Route::post('/seasons/notify/draft', [\App\Http\Controllers\NotifySeasonsController::class, 'storeDraft']);
