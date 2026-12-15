<?php

use Illuminate\Support\Facades\Route;

Route::controller(\App\Http\Controllers\RateTeamsController::class)->group(function () {
    Route::post('/teams/rate', 'rateTeams');
});
Route::controller(\App\Http\Controllers\RankSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/rank', 'rankSubscriptions');
});
Route::controller(\App\Http\Controllers\ReopenContractsController::class)->group(function () {
    Route::post('/contracts/reopen', 'reopenContracts');
});
Route::controller(\App\Http\Controllers\ExtendLocationsController::class)->group(function () {
    Route::post('/locations/extend', 'extendLocations');
});
Route::controller(\App\Http\Controllers\PublishContactsController::class)->group(function () {
    Route::post('/contacts/publish', 'publishContacts');
});
Route::controller(\App\Http\Controllers\TallyReviewsController::class)->group(function () {
    Route::post('/reviews/tally', 'tallyReviews');
});
Route::controller(\App\Http\Controllers\ApproveSegmentsController::class)->group(function () {
    Route::post('/segments/approve', 'approveSegments');
});
Route::match(['post'], '/packages/tally', [\App\Http\Controllers\TallyPackagesController::class, 'tallyPackages']);
Route::name('tasks.assign')->post('/tasks/assign', \App\Http\Controllers\AssignTasksController::class);
Route::controller(\App\Http\Controllers\ReopenWarrantiesController::class)->group(function () {
    Route::post('/warranties/reopen', 'reopenWarranties');
});
Route::match(['post'], '/clinics/restore', [\App\Http\Controllers\RestoreClinicsController::class, 'restoreClinics']);
Route::prefix('quotes')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyQuotesController::class);
});
Route::prefix('devices')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankDevicesController::class);
});
Route::controller(\App\Http\Controllers\MergeRefundsController::class)->group(function () {
    Route::post('/refunds/merge', 'mergeRefunds');
});
Route::controller(\App\Http\Controllers\UnlockTermsController::class)->group(function () {
    Route::post('/terms/unlock', 'unlockTerms');
});
Route::match(['post'], '/orders/confirm', [\App\Http\Controllers\ConfirmOrdersController::class, 'confirmOrders']);
Route::prefix('leads')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeLeadsController::class);
});
Route::match(['post'], '/tenants/track/{id}', [\App\Http\Controllers\TrackTenantsController::class, 'trackTenants'])->where('id', '.*');
Route::controller(\App\Http\Controllers\UnlockEventsController::class)->group(function () {
    Route::post('/events/unlock', 'unlockEvents');
});
Route::prefix('locations')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewLocationsController::class);
});
Route::match(['post'], '/orders/track', [\App\Http\Controllers\TrackOrdersController::class, 'trackOrders']);
Route::controller(\App\Http\Controllers\LockLeadsController::class)->group(function () {
    Route::post('/leads/lock', 'lockLeads');
});
Route::controller(\App\Http\Controllers\ConfirmProposalsController::class)->group(function () {
    Route::post('/proposals/confirm', 'confirmProposals');
});
Route::controller(\App\Http\Controllers\PlanCategoriesController::class)->group(function () {
    Route::post('/categories/plan', 'planCategories');
});
Route::controller(\App\Http\Controllers\RateEventsController::class)->group(function () {
    Route::post('/events/rate', 'rateEvents');
});
Route::match(['post'], '/subscriptions/list', [\App\Http\Controllers\ListSubscriptionsController::class, 'listSubscriptions']);
Route::controller(\App\Http\Controllers\PrioritizeClinicsController::class)->group(function () {
    Route::post('/clinics/prioritize', 'prioritizeClinics');
});
Route::controller(\App\Http\Controllers\LockPeriodsController::class)->group(function () {
    Route::post('/periods/lock', 'lockPeriods');
});
Route::controller(\App\Http\Controllers\TransferCampaignsController::class)->group(function () {
    Route::post('/campaigns/transfer', 'transferCampaigns');
});
Route::controller(\App\Http\Controllers\HoldPackagesController::class)->group(function () {
    Route::post('/packages/hold', 'holdPackages');
});
Route::match(['post'], '/warehouses/review', [\App\Http\Controllers\ReviewWarehousesController::class, 'reviewWarehouses']);
Route::match(['post'], '/reservations/duplicate', [\App\Http\Controllers\DuplicateReservationsController::class, 'duplicateReservations']);
Route::name('credits.confirm')->post('/credits/confirm', \App\Http\Controllers\ConfirmCreditsController::class);
Route::match(['post'], '/tasks/lock', [\App\Http\Controllers\LockTasksController::class, 'lockTasks']);
Route::controller(\App\Http\Controllers\ShowCreditsController::class)->group(function () {
    Route::post('/credits/show/{id}', 'showCredits')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\PauseDiscountsController::class)->group(function () {
    Route::post('/discounts/pause', 'pauseDiscounts');
});
Route::controller(\App\Http\Controllers\LockWishlistsController::class)->group(function () {
    Route::post('/wishlists/lock', 'lockWishlists');
});
Route::controller(\App\Http\Controllers\ReserveCustomersController::class)->group(function () {
    Route::post('/customers/reserve', 'reserveCustomers');
});
Route::match(['post'], '/warranties/price', [\App\Http\Controllers\PriceWarrantiesController::class, 'priceWarranties']);
Route::controller(\App\Http\Controllers\HoldWarehousesController::class)->group(function () {
    Route::post('/warehouses/hold', 'holdWarehouses');
});
Route::prefix('drivers')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeDriversController::class);
});
Route::prefix('installments')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeInstallmentsController::class);
});
Route::controller(\App\Http\Controllers\FinalizeInstallmentsController::class)->group(function () {
    Route::post('/installments/finalize', 'finalizeInstallments');
});
Route::prefix('shifts')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceShiftsController::class);
});
Route::controller(\App\Http\Controllers\TransferPeriodsController::class)->group(function () {
    Route::post('/periods/transfer', 'transferPeriods');
});
Route::controller(\App\Http\Controllers\BatchMilestonesController::class)->group(function () {
    Route::post('/milestones/batch', 'batchMilestones');
});
Route::name('pickups.update')->post('/pickups/update', \App\Http\Controllers\UpdatePickupsController::class);
Route::match(['post'], '/estimates/merge', [\App\Http\Controllers\MergeEstimatesController::class, 'mergeEstimates']);
Route::name('rewards.suspend')->post('/rewards/suspend', \App\Http\Controllers\SuspendRewardsController::class);
Route::controller(\App\Http\Controllers\HoldChannelsController::class)->group(function () {
    Route::post('/channels/hold', 'holdChannels');
});
Route::prefix('wishlists')->group(function () {
    Route::post('list', \App\Http\Controllers\ListWishlistsController::class);
});
Route::controller(\App\Http\Controllers\ReassignTimesheetsController::class)->group(function () {
    Route::post('/timesheets/reassign', 'reassignTimesheets');
});
Route::match(['post'], '/accounts/publish', [\App\Http\Controllers\PublishAccountsController::class, 'publishAccounts']);
Route::prefix('units')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateUnitsController::class);
});
Route::prefix('expenses')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeExpensesController::class);
});
Route::match(['post'], '/products/close', [\App\Http\Controllers\CloseProductsController::class, 'closeProducts']);
Route::prefix('listings')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeListingsController::class);
});
Route::match(['post'], '/portfolios/assign', [\App\Http\Controllers\AssignPortfoliosController::class, 'assignPortfolios']);
Route::match(['post'], '/lots/hold', [\App\Http\Controllers\HoldLotsController::class, 'holdLots']);
Route::match(['post'], '/expenses/confirm', [\App\Http\Controllers\ConfirmExpensesController::class, 'confirmExpenses']);
Route::name('tenants.merge')->post('/tenants/merge', \App\Http\Controllers\MergeTenantsController::class);
Route::name('departments.activate')->post('/departments/activate', \App\Http\Controllers\ActivateDepartmentsController::class);
Route::name('discounts.reserve')->post('/discounts/reserve/{id}', \App\Http\Controllers\ReserveDiscountsController::class)->where('id', '.*');
Route::match(['post'], '/benefits/notify', [\App\Http\Controllers\NotifyBenefitsController::class, 'notifyBenefits']);
Route::match(['post'], '/pledges/list', [\App\Http\Controllers\ListPledgesController::class, 'listPledges']);
Route::controller(\App\Http\Controllers\NotifyLoansController::class)->group(function () {
    Route::post('/loans/notify', 'notifyLoans');
});
Route::controller(\App\Http\Controllers\DetailTermsController::class)->group(function () {
    Route::post('/terms/detail', 'detailTerms');
});
Route::name('claims.update')->post('/claims/update', \App\Http\Controllers\UpdateClaimsController::class);
Route::controller(\App\Http\Controllers\CreateRentalsController::class)->group(function () {
    Route::post('/rentals/create', 'createRentals');
});
Route::match(['post'], '/accounts/submit', [\App\Http\Controllers\SubmitAccountsController::class, 'submitAccounts']);
Route::match(['post'], '/donations/price', [\App\Http\Controllers\PriceDonationsController::class, 'priceDonations']);
Route::controller(\App\Http\Controllers\TrackPayoutsController::class)->group(function () {
    Route::post('/payouts/track/{id}', 'trackPayouts')->where('id', '.*');
});
Route::match(['post'], '/loans/reschedule', [\App\Http\Controllers\RescheduleLoansController::class, 'rescheduleLoans']);
Route::name('articles.reopen')->post('/articles/reopen', \App\Http\Controllers\ReopenArticlesController::class);
Route::match(['post'], '/registrations/settle', [\App\Http\Controllers\SettleRegistrationsController::class, 'settleRegistrations']);
Route::prefix('receipts')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockReceiptsController::class);
});
Route::controller(\App\Http\Controllers\ConfirmPickupsController::class)->group(function () {
    Route::post('/pickups/confirm', 'confirmPickups');
});
Route::prefix('expenses')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseExpensesController::class);
});
Route::match(['post'], '/bids/unlock', [\App\Http\Controllers\UnlockBidsController::class, 'unlockBids']);
Route::controller(\App\Http\Controllers\SummarizeMilestonesController::class)->group(function () {
    Route::post('/milestones/summarize', 'summarizeMilestones');
});
Route::name('teams.notify')->post('/teams/notify', \App\Http\Controllers\NotifyTeamsController::class);
Route::name('timesheets.approve')->post('/timesheets/approve', \App\Http\Controllers\ApproveTimesheetsController::class);
Route::name('tasks.estimate')->post('/tasks/estimate', \App\Http\Controllers\EstimateTasksController::class);
Route::controller(\App\Http\Controllers\SubmitRewardsController::class)->group(function () {
    Route::post('/rewards/submit', 'submitRewards');
});
Route::name('memberships.estimate')->post('/memberships/estimate', \App\Http\Controllers\EstimateMembershipsController::class);
Route::prefix('projects')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendProjectsController::class);
});
Route::prefix('fleets')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackFleetsController::class);
});
Route::match(['post'], '/ratings/resume', [\App\Http\Controllers\ResumeRatingsController::class, 'resumeRatings']);
Route::prefix('pickups')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignPickupsController::class);
});
Route::name('jobs.resume')->post('/jobs/resume', \App\Http\Controllers\ResumeJobsController::class);
Route::match(['post'], '/installments/price', [\App\Http\Controllers\PriceInstallmentsController::class, 'priceInstallments']);
Route::controller(\App\Http\Controllers\ReassignProductsController::class)->group(function () {
    Route::post('/products/reassign/{id}', 'reassignProducts')->where('id', '.*');
});
Route::name('pickups.track')->post('/pickups/track', \App\Http\Controllers\TrackPickupsController::class);
Route::prefix('patients')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcilePatientsController::class);
});
Route::prefix('listings')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignListingsController::class);
});
Route::prefix('visits')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVisitsController::class);
});
Route::prefix('agreements')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenAgreementsController::class);
});
Route::match(['post'], '/credits/restore', [\App\Http\Controllers\RestoreCreditsController::class, 'restoreCredits']);
Route::match(['post'], '/quotes/cancel', [\App\Http\Controllers\CancelQuotesController::class, 'cancelQuotes']);
Route::prefix('prescriptions')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendPrescriptionsController::class);
});
Route::prefix('loans')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmLoansController::class);
});
Route::prefix('wishlists')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanWishlistsController::class);
});
Route::prefix('proposals')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignProposalsController::class);
});
Route::match(['post'], '/articles/archive', [\App\Http\Controllers\ArchiveArticlesController::class, 'archiveArticles']);
Route::controller(\App\Http\Controllers\ActivateClinicsController::class)->group(function () {
    Route::post('/clinics/activate', 'activateClinics');
});
Route::name('appointments.rank')->post('/appointments/rank', \App\Http\Controllers\RankAppointmentsController::class);
Route::controller(\App\Http\Controllers\ConfirmMilestonesController::class)->group(function () {
    Route::post('/milestones/confirm', 'confirmMilestones');
});
Route::name('payouts.archive')->post('/payouts/archive', \App\Http\Controllers\ArchivePayoutsController::class);
Route::controller(\App\Http\Controllers\SubmitBookingsController::class)->group(function () {
    Route::post('/bookings/submit', 'submitBookings');
});
Route::prefix('deposits')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockDepositsController::class);
});
Route::prefix('projects')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelProjectsController::class);
});
Route::prefix('appointments')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleAppointmentsController::class);
});
Route::name('bids.lock')->post('/bids/lock', \App\Http\Controllers\LockBidsController::class);
Route::name('tenants.batch')->post('/tenants/batch', \App\Http\Controllers\BatchTenantsController::class);
Route::name('receipts.tally')->post('/receipts/tally', \App\Http\Controllers\TallyReceiptsController::class);
Route::controller(\App\Http\Controllers\ReserveRegistrationsController::class)->group(function () {
    Route::post('/registrations/reserve/{id}', 'reserveRegistrations')->where('id', '.*');
});
Route::prefix('inspections')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleInspectionsController::class);
});
Route::match(['post'], '/fulfillments/list', [\App\Http\Controllers\ListFulfillmentsController::class, 'listFulfillments']);
Route::name('drivers.plan')->post('/drivers/plan', \App\Http\Controllers\PlanDriversController::class);
Route::name('positions.split')->post('/positions/split', \App\Http\Controllers\SplitPositionsController::class);
Route::match(['post'], '/agreements/transfer', [\App\Http\Controllers\TransferAgreementsController::class, 'transferAgreements']);
Route::controller(\App\Http\Controllers\FinalizeClaimsController::class)->group(function () {
    Route::post('/claims/finalize', 'finalizeClaims');
});
Route::match(['post'], '/receipts/confirm', [\App\Http\Controllers\ConfirmReceiptsController::class, 'confirmReceipts']);
Route::prefix('venues')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeVenuesController::class);
});
Route::name('workorders.cancel')->post('/workorders/cancel', \App\Http\Controllers\CancelWorkordersController::class);
Route::name('vendors.pin')->post('/vendors/pin', \App\Http\Controllers\PinVendorsController::class);
Route::controller(\App\Http\Controllers\UpdateQuotesController::class)->group(function () {
    Route::post('/quotes/update', 'updateQuotes');
});
Route::match(['post'], '/periods/publish', [\App\Http\Controllers\PublishPeriodsController::class, 'publishPeriods']);
Route::name('programs.extend')->post('/programs/extend', \App\Http\Controllers\ExtendProgramsController::class);
Route::name('balances.update')->post('/balances/update', \App\Http\Controllers\UpdateBalancesController::class);
Route::prefix('proposals')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenProposalsController::class);
});
Route::prefix('categories')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenCategoriesController::class);
});
Route::controller(\App\Http\Controllers\PriceVendorsController::class)->group(function () {
    Route::post('/vendors/price', 'priceVendors');
});
Route::match(['post'], '/leases/split', [\App\Http\Controllers\SplitLeasesController::class, 'splitLeases']);
Route::prefix('forecasts')->group(function () {
    Route::post('list', \App\Http\Controllers\ListForecastsController::class);
});
Route::prefix('channels')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitChannelsController::class);
});
Route::controller(\App\Http\Controllers\DetailDispatchesController::class)->group(function () {
    Route::post('/dispatches/detail', 'detailDispatches');
});
Route::match(['post'], '/dispatches/track', [\App\Http\Controllers\TrackDispatchesController::class, 'trackDispatches']);
Route::match(['post'], '/pickups/finalize', [\App\Http\Controllers\FinalizePickupsController::class, 'finalizePickups']);
Route::prefix('agreements')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldAgreementsController::class);
});
Route::name('donations.resume')->post('/donations/resume', \App\Http\Controllers\ResumeDonationsController::class);
Route::prefix('orders')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeOrdersController::class);
});
Route::prefix('credits')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateCreditsController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseGrantsController::class);
});
Route::name('menus.review')->post('/menus/review', \App\Http\Controllers\ReviewMenusController::class);
Route::prefix('batches')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitBatchesController::class);
});
Route::prefix('categories')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyCategoriesController::class);
});
Route::name('projects.duplicate')->post('/projects/duplicate', \App\Http\Controllers\DuplicateProjectsController::class);
Route::name('pickups.activate')->post('/pickups/activate', \App\Http\Controllers\ActivatePickupsController::class);
Route::controller(\App\Http\Controllers\ConfirmBranchesController::class)->group(function () {
    Route::post('/branches/confirm', 'confirmBranches');
});
Route::match(['post'], '/stores/activate', [\App\Http\Controllers\ActivateStoresController::class, 'activateStores']);
Route::prefix('credits')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishCreditsController::class);
});
Route::match(['post'], '/payouts/publish', [\App\Http\Controllers\PublishPayoutsController::class, 'publishPayouts']);
Route::prefix('menus')->group(function () {
    Route::post('approve/{id}', \App\Http\Controllers\ApproveMenusController::class)->where('id', '.*');
});
Route::name('lots.restore')->post('/lots/restore', \App\Http\Controllers\RestoreLotsController::class);
Route::name('assets.reconcile')->post('/assets/reconcile', \App\Http\Controllers\ReconcileAssetsController::class);
Route::prefix('visits')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeVisitsController::class);
});
Route::controller(\App\Http\Controllers\MergeShiftsController::class)->group(function () {
    Route::post('/shifts/merge', 'mergeShifts');
});
Route::name('promotions.create')->post('/promotions/create', \App\Http\Controllers\CreatePromotionsController::class);
Route::prefix('customers')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateCustomersController::class);
});
Route::match(['post'], '/itineraries/pause', [\App\Http\Controllers\PauseItinerariesController::class, 'pauseItineraries']);
Route::match(['post'], '/addresses/resume', [\App\Http\Controllers\ResumeAddressesController::class, 'resumeAddresses']);
Route::name('returns.reconcile')->post('/returns/reconcile', \App\Http\Controllers\ReconcileReturnsController::class);
Route::prefix('products')->group(function () {
    Route::post('restore', \App\Http\Controllers\RestoreProductsController::class);
});
Route::controller(\App\Http\Controllers\UpdateContactsController::class)->group(function () {
    Route::post('/contacts/update', 'updateContacts');
});
Route::prefix('bids')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitBidsController::class);
});
Route::name('campaigns.pause')->post('/campaigns/pause', \App\Http\Controllers\PauseCampaignsController::class);
Route::match(['post'], '/deliveries/track', [\App\Http\Controllers\TrackDeliveriesController::class, 'trackDeliveries']);
Route::prefix('timesheets')->group(function () {
    Route::post('duplicate', \App\Http\Controllers\DuplicateTimesheetsController::class);
});
Route::match(['post'], '/rentals/reassign', [\App\Http\Controllers\ReassignRentalsController::class, 'reassignRentals']);
Route::prefix('accounts')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanAccountsController::class);
});
Route::match(['post'], '/seasons/plan', [\App\Http\Controllers\PlanSeasonsController::class, 'planSeasons']);
Route::controller(\App\Http\Controllers\ShowPositionsController::class)->group(function () {
    Route::post('/positions/show', 'showPositions');
});
Route::name('facilities.estimate')->post('/facilities/estimate', \App\Http\Controllers\EstimateFacilitiesController::class);
Route::prefix('channels')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockChannelsController::class);
});
Route::match(['post'], '/batches/lock', [\App\Http\Controllers\LockBatchesController::class, 'lockBatches']);
Route::name('carts.resume')->post('/carts/resume', \App\Http\Controllers\ResumeCartsController::class);
Route::match(['post'], '/prescriptions/reschedule', [\App\Http\Controllers\ReschedulePrescriptionsController::class, 'reschedulePrescriptions']);
Route::match(['post'], '/vendors/archive', [\App\Http\Controllers\ArchiveVendorsController::class, 'archiveVendors']);
Route::controller(\App\Http\Controllers\ArchiveLocationsController::class)->group(function () {
    Route::post('/locations/archive', 'archiveLocations');
});
Route::prefix('departments')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateDepartmentsController::class);
});
Route::prefix('leads')->group(function () {
    Route::post('list', \App\Http\Controllers\ListLeadsController::class);
});
Route::match(['post'], '/dispatches/finalize', [\App\Http\Controllers\FinalizeDispatchesController::class, 'finalizeDispatches']);
Route::name('lots.resume')->post('/lots/resume', \App\Http\Controllers\ResumeLotsController::class);
Route::match(['post'], '/seasons/price', [\App\Http\Controllers\PriceSeasonsController::class, 'priceSeasons']);
Route::name('channels.plan')->post('/channels/plan', \App\Http\Controllers\PlanChannelsController::class);
Route::prefix('appointments')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyAppointmentsController::class);
});
Route::controller(\App\Http\Controllers\SettleListingsController::class)->group(function () {
    Route::post('/listings/settle', 'settleListings');
});
Route::prefix('articles')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateArticlesController::class);
});
Route::match(['post'], '/pickups/schedule', [\App\Http\Controllers\SchedulePickupsController::class, 'schedulePickups']);
Route::name('accounts.unlock')->post('/accounts/unlock', \App\Http\Controllers\UnlockAccountsController::class);
Route::controller(\App\Http\Controllers\CloseRostersController::class)->group(function () {
    Route::post('/rosters/close', 'closeRosters');
});
Route::name('credits.summarize')->post('/credits/summarize', \App\Http\Controllers\SummarizeCreditsController::class);
Route::prefix('inspections')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateInspectionsController::class);
});
Route::match(['post'], '/leads/plan', [\App\Http\Controllers\PlanLeadsController::class, 'planLeads']);
Route::match(['post'], '/addresses/rank', [\App\Http\Controllers\RankAddressesController::class, 'rankAddresses']);
Route::match(['post'], '/contacts/resume', [\App\Http\Controllers\ResumeContactsController::class, 'resumeContacts']);
Route::name('estimates.reassign')->post('/estimates/reassign/{id}', \App\Http\Controllers\ReassignEstimatesController::class)->where('id', '.*');
Route::name('appointments.assign')->post('/appointments/assign', \App\Http\Controllers\AssignAppointmentsController::class);
Route::match(['post'], '/balances/submit', [\App\Http\Controllers\SubmitBalancesController::class, 'submitBalances']);
Route::name('departments.unlock')->post('/departments/unlock', \App\Http\Controllers\UnlockDepartmentsController::class);
Route::name('vouchers.finalize')->post('/vouchers/finalize', \App\Http\Controllers\FinalizeVouchersController::class);
Route::match(['post'], '/workorders/detail', [\App\Http\Controllers\DetailWorkordersController::class, 'detailWorkorders']);
Route::name('partners.activate')->post('/partners/activate', \App\Http\Controllers\ActivatePartnersController::class);
Route::prefix('itineraries')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockItinerariesController::class);
});
Route::name('partners.hold')->post('/partners/hold', \App\Http\Controllers\HoldPartnersController::class);
Route::match(['post'], '/facilities/review', [\App\Http\Controllers\ReviewFacilitiesController::class, 'reviewFacilities']);
Route::match(['post'], '/jobs/batch', [\App\Http\Controllers\BatchJobsController::class, 'batchJobs']);
Route::prefix('campaigns')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyCampaignsController::class);
});
Route::name('periods.plan')->post('/periods/plan', \App\Http\Controllers\PlanPeriodsController::class);
Route::name('expenses.detail')->post('/expenses/detail', \App\Http\Controllers\DetailExpensesController::class);
Route::prefix('products')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveProductsController::class);
});
Route::prefix('suppliers')->group(function () {
    Route::post('confirm/{id}', \App\Http\Controllers\ConfirmSuppliersController::class)->where('id', '.*');
});
Route::name('jobs.restore')->post('/jobs/restore', \App\Http\Controllers\RestoreJobsController::class);
Route::controller(\App\Http\Controllers\CancelKitsController::class)->group(function () {
    Route::post('/kits/cancel', 'cancelKits');
});
Route::prefix('rosters')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferRostersController::class);
});
Route::name('clinics.rate')->post('/clinics/rate', \App\Http\Controllers\RateClinicsController::class);
Route::prefix('fulfillments')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendFulfillmentsController::class);
});
Route::prefix('lessons')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateLessonsController::class);
});
Route::name('deposits.batch')->post('/deposits/batch', \App\Http\Controllers\BatchDepositsController::class);
Route::prefix('bookings')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockBookingsController::class);
});
Route::controller(\App\Http\Controllers\PublishAllocationsController::class)->group(function () {
    Route::post('/allocations/publish', 'publishAllocations');
});
Route::match(['post'], '/projects/unlock', [\App\Http\Controllers\UnlockProjectsController::class, 'unlockProjects']);
Route::match(['post'], '/drivers/split', [\App\Http\Controllers\SplitDriversController::class, 'splitDrivers']);
Route::name('payments.unlock')->post('/payments/unlock', \App\Http\Controllers\UnlockPaymentsController::class);
Route::match(['post'], '/suppliers/extend', [\App\Http\Controllers\ExtendSuppliersController::class, 'extendSuppliers']);
Route::match(['post'], '/terms/archive', [\App\Http\Controllers\ArchiveTermsController::class, 'archiveTerms']);
Route::controller(\App\Http\Controllers\SubmitSuppliersController::class)->group(function () {
    Route::post('/suppliers/submit', 'submitSuppliers');
});
Route::match(['post'], '/partners/approve/{id}', [\App\Http\Controllers\ApprovePartnersController::class, 'approvePartners'])->where('id', '.*');
Route::prefix('collections')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchCollectionsController::class);
});
Route::prefix('milestones')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateMilestonesController::class);
});
Route::name('agreements.lock')->post('/agreements/lock', \App\Http\Controllers\LockAgreementsController::class);
Route::match(['post'], '/lots/cancel', [\App\Http\Controllers\CancelLotsController::class, 'cancelLots']);
Route::name('rentals.submit')->post('/rentals/submit', \App\Http\Controllers\SubmitRentalsController::class);
Route::prefix('installments')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeInstallmentsController::class);
});
Route::name('collections.tally')->post('/collections/tally', \App\Http\Controllers\TallyCollectionsController::class);
Route::controller(\App\Http\Controllers\PrioritizeDispatchesController::class)->group(function () {
    Route::post('/dispatches/prioritize', 'prioritizeDispatches');
});
Route::prefix('pickups')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyPickupsController::class);
});
Route::name('trips.restore')->post('/trips/restore', \App\Http\Controllers\RestoreTripsController::class);
Route::name('grants.archive')->post('/grants/archive', \App\Http\Controllers\ArchiveGrantsController::class);
Route::match(['post'], '/portfolios/archive', [\App\Http\Controllers\ArchivePortfoliosController::class, 'archivePortfolios']);
Route::prefix('leases')->group(function () {
    Route::post('list', \App\Http\Controllers\ListLeasesController::class);
});
Route::name('balances.merge')->post('/balances/merge', \App\Http\Controllers\MergeBalancesController::class);
Route::name('budgets.transfer')->post('/budgets/transfer', \App\Http\Controllers\TransferBudgetsController::class);
Route::prefix('trips')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockTripsController::class);
});
Route::name('rentals.merge')->post('/rentals/merge', \App\Http\Controllers\MergeRentalsController::class);
Route::match(['post'], '/registrations/duplicate', [\App\Http\Controllers\DuplicateRegistrationsController::class, 'duplicateRegistrations']);
Route::name('deliveries.pin')->post('/deliveries/pin', \App\Http\Controllers\PinDeliveriesController::class);
Route::match(['post'], '/jobs/pause', [\App\Http\Controllers\PauseJobsController::class, 'pauseJobs']);
Route::prefix('timesheets')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileTimesheetsController::class);
});
Route::prefix('lots')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyLotsController::class);
});
Route::match(['post'], '/patients/lock/{id}', [\App\Http\Controllers\LockPatientsController::class, 'lockPatients'])->where('id', '.*');
Route::name('promotions.detail')->post('/promotions/detail', \App\Http\Controllers\DetailPromotionsController::class);
Route::prefix('coupons')->group(function () {
    Route::post('archive', \App\Http\Controllers\ArchiveCouponsController::class);
});
Route::name('inspections.reassign')->post('/inspections/reassign', \App\Http\Controllers\ReassignInspectionsController::class);
Route::name('inspections.transfer')->post('/inspections/transfer', \App\Http\Controllers\TransferInspectionsController::class);
Route::name('vouchers.summarize')->post('/vouchers/summarize', \App\Http\Controllers\SummarizeVouchersController::class);
Route::match(['post'], '/categories/merge', [\App\Http\Controllers\MergeCategoriesController::class, 'mergeCategories']);
Route::name('budgets.batch')->post('/budgets/batch', \App\Http\Controllers\BatchBudgetsController::class);
Route::match(['post'], '/prices/activate', [\App\Http\Controllers\ActivatePricesController::class, 'activatePrices']);
Route::controller(\App\Http\Controllers\SubmitCartsController::class)->group(function () {
    Route::post('/carts/submit', 'submitCarts');
});
Route::name('expenses.assign')->post('/expenses/assign/{id}', \App\Http\Controllers\AssignExpensesController::class)->where('id', '.*');
Route::prefix('budgets')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyBudgetsController::class);
});
Route::match(['post'], '/guests/update', [\App\Http\Controllers\UpdateGuestsController::class, 'updateGuests']);
Route::match(['post'], '/visits/detail/{id}', [\App\Http\Controllers\DetailVisitsController::class, 'detailVisits'])->where('id', '.*');
Route::prefix('articles')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitArticlesController::class);
});
Route::name('seasons.restore')->post('/seasons/restore', \App\Http\Controllers\RestoreSeasonsController::class);
Route::name('rewards.batch')->post('/rewards/batch/{id}', \App\Http\Controllers\BatchRewardsController::class)->where('id', '.*');
Route::match(['post'], '/leases/reconcile', [\App\Http\Controllers\ReconcileLeasesController::class, 'reconcileLeases']);
Route::prefix('deliveries')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseDeliveriesController::class);
});
Route::name('reservations.show')->post('/reservations/show', \App\Http\Controllers\ShowReservationsController::class);
Route::match(['post'], '/segments/pause', [\App\Http\Controllers\PauseSegmentsController::class, 'pauseSegments']);
Route::name('memberships.schedule')->post('/memberships/schedule', \App\Http\Controllers\ScheduleMembershipsController::class);
Route::match(['post'], '/fleets/summarize', [\App\Http\Controllers\SummarizeFleetsController::class, 'summarizeFleets']);
Route::prefix('rosters')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockRostersController::class);
});
Route::controller(\App\Http\Controllers\SplitLocationsController::class)->group(function () {
    Route::post('/locations/split', 'splitLocations');
});
Route::prefix('departments')->group(function () {
    Route::post('cancel', \App\Http\Controllers\CancelDepartmentsController::class);
});
Route::name('forecasts.review')->post('/forecasts/review', \App\Http\Controllers\ReviewForecastsController::class);
Route::prefix('tickets')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleTicketsController::class);
});
Route::match(['post'], '/devices/price', [\App\Http\Controllers\PriceDevicesController::class, 'priceDevices']);
Route::match(['post'], '/segments/resume', [\App\Http\Controllers\ResumeSegmentsController::class, 'resumeSegments']);
Route::controller(\App\Http\Controllers\ScheduleDevicesController::class)->group(function () {
    Route::post('/devices/schedule', 'scheduleDevices');
});
Route::controller(\App\Http\Controllers\ReassignSubscriptionsController::class)->group(function () {
    Route::post('/subscriptions/reassign', 'reassignSubscriptions');
});
Route::name('partners.restore')->post('/partners/restore', \App\Http\Controllers\RestorePartnersController::class);
Route::prefix('inspections')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyInspectionsController::class);
});
Route::name('grants.plan')->post('/grants/plan', \App\Http\Controllers\PlanGrantsController::class);
Route::prefix('invoices')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockInvoicesController::class);
});
Route::match(['post'], '/registrations/hold', [\App\Http\Controllers\HoldRegistrationsController::class, 'holdRegistrations']);
Route::name('tickets.reopen')->post('/tickets/reopen', \App\Http\Controllers\ReopenTicketsController::class);
Route::prefix('teams')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowTeamsController::class);
});
Route::match(['post'], '/departments/tally', [\App\Http\Controllers\TallyDepartmentsController::class, 'tallyDepartments']);
Route::prefix('agreements')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeAgreementsController::class);
});
Route::controller(\App\Http\Controllers\ConfirmForecastsController::class)->group(function () {
    Route::post('/forecasts/confirm', 'confirmForecasts');
});
Route::prefix('courses')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileCoursesController::class);
});
Route::match(['post'], '/terms/approve', [\App\Http\Controllers\ApproveTermsController::class, 'approveTerms']);
Route::prefix('bids')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldBidsController::class);
});
Route::prefix('workorders')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldWorkordersController::class);
});
Route::match(['post'], '/bids/create', [\App\Http\Controllers\CreateBidsController::class, 'createBids']);
Route::controller(\App\Http\Controllers\PublishPaymentsController::class)->group(function () {
    Route::post('/payments/publish/{id}', 'publishPayments')->where('id', '.*');
});
Route::match(['post'], '/prescriptions/split', [\App\Http\Controllers\SplitPrescriptionsController::class, 'splitPrescriptions']);
Route::match(['post'], '/vouchers/rate', [\App\Http\Controllers\RateVouchersController::class, 'rateVouchers']);
Route::prefix('devices')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateDevicesController::class);
});
Route::controller(\App\Http\Controllers\TransferReservationsController::class)->group(function () {
    Route::post('/reservations/transfer', 'transferReservations');
});
Route::controller(\App\Http\Controllers\RateGrantsController::class)->group(function () {
    Route::post('/grants/rate', 'rateGrants');
});
Route::name('parcels.merge')->post('/parcels/merge', \App\Http\Controllers\MergeParcelsController::class);
Route::match(['post'], '/subscriptions/assign', [\App\Http\Controllers\AssignSubscriptionsController::class, 'assignSubscriptions']);
Route::match(['post'], '/fulfillments/summarize', [\App\Http\Controllers\SummarizeFulfillmentsController::class, 'summarizeFulfillments']);
Route::controller(\App\Http\Controllers\ReserveCartsController::class)->group(function () {
    Route::post('/carts/reserve', 'reserveCarts');
});
Route::controller(\App\Http\Controllers\RestoreLoansController::class)->group(function () {
    Route::post('/loans/restore', 'restoreLoans');
});
Route::match(['post'], '/registrations/notify', [\App\Http\Controllers\NotifyRegistrationsController::class, 'notifyRegistrations']);
Route::name('carts.confirm')->post('/carts/confirm', \App\Http\Controllers\ConfirmCartsController::class);
Route::prefix('contracts')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeContractsController::class);
});
Route::name('refunds.finalize')->post('/refunds/finalize/{id}', \App\Http\Controllers\FinalizeRefundsController::class)->where('id', '.*');
Route::name('workorders.show')->post('/workorders/show', \App\Http\Controllers\ShowWorkordersController::class);
Route::controller(\App\Http\Controllers\ShowDepartmentsController::class)->group(function () {
    Route::post('/departments/show', 'showDepartments');
});
Route::name('warehouses.create')->post('/warehouses/create', \App\Http\Controllers\CreateWarehousesController::class);
Route::name('fleets.batch')->post('/fleets/batch', \App\Http\Controllers\BatchFleetsController::class);
Route::name('guests.reconcile')->post('/guests/reconcile', \App\Http\Controllers\ReconcileGuestsController::class);
Route::name('products.rank')->post('/products/rank', \App\Http\Controllers\RankProductsController::class);
Route::controller(\App\Http\Controllers\SummarizeProposalsController::class)->group(function () {
    Route::post('/proposals/summarize', 'summarizeProposals');
});
Route::prefix('campaigns')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenCampaignsController::class);
});
Route::match(['post'], '/lessons/pin', [\App\Http\Controllers\PinLessonsController::class, 'pinLessons']);
Route::match(['post'], '/allocations/reassign', [\App\Http\Controllers\ReassignAllocationsController::class, 'reassignAllocations']);
Route::match(['post'], '/vouchers/settle', [\App\Http\Controllers\SettleVouchersController::class, 'settleVouchers']);
Route::name('collections.create')->post('/collections/create', \App\Http\Controllers\CreateCollectionsController::class);
Route::prefix('segments')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailSegmentsController::class);
});
Route::name('accounts.tally')->post('/accounts/tally', \App\Http\Controllers\TallyAccountsController::class);
Route::name('enrollments.unlock')->post('/enrollments/unlock', \App\Http\Controllers\UnlockEnrollmentsController::class);
Route::name('donations.submit')->post('/donations/submit', \App\Http\Controllers\SubmitDonationsController::class);
Route::name('deposits.rank')->post('/deposits/rank', \App\Http\Controllers\RankDepositsController::class);
Route::name('prices.pin')->post('/prices/pin', \App\Http\Controllers\PinPricesController::class);
Route::name('visits.rank')->post('/visits/rank', \App\Http\Controllers\RankVisitsController::class);
Route::controller(\App\Http\Controllers\EstimateDevicesController::class)->group(function () {
    Route::post('/devices/estimate', 'estimateDevices');
});
Route::match(['post'], '/memberships/archive', [\App\Http\Controllers\ArchiveMembershipsController::class, 'archiveMemberships']);
Route::controller(\App\Http\Controllers\UpdateReturnsController::class)->group(function () {
    Route::post('/returns/update', 'updateReturns');
});
Route::match(['post'], '/clinics/track', [\App\Http\Controllers\TrackClinicsController::class, 'trackClinics']);
Route::match(['post'], '/carriers/price', [\App\Http\Controllers\PriceCarriersController::class, 'priceCarriers']);
Route::match(['post'], '/contracts/notify', [\App\Http\Controllers\NotifyContractsController::class, 'notifyContracts']);
Route::name('timesheets.confirm')->post('/timesheets/confirm', \App\Http\Controllers\ConfirmTimesheetsController::class);
Route::controller(\App\Http\Controllers\SummarizeDeliveriesController::class)->group(function () {
    Route::post('/deliveries/summarize', 'summarizeDeliveries');
});
Route::prefix('deliveries')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateDeliveriesController::class);
});
Route::prefix('addresses')->group(function () {
    Route::post('cancel/{id}', \App\Http\Controllers\CancelAddressesController::class)->where('id', '.*');
});
Route::controller(\App\Http\Controllers\ArchiveDeliveriesController::class)->group(function () {
    Route::post('/deliveries/archive', 'archiveDeliveries');
});
Route::prefix('rentals')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenRentalsController::class);
});
Route::controller(\App\Http\Controllers\SuspendListingsController::class)->group(function () {
    Route::post('/listings/suspend', 'suspendListings');
});
Route::match(['post'], '/donations/update', [\App\Http\Controllers\UpdateDonationsController::class, 'updateDonations']);
Route::match(['post'], '/projects/split/{id}', [\App\Http\Controllers\SplitProjectsController::class, 'splitProjects'])->where('id', '.*');
Route::match(['post'], '/tours/update', [\App\Http\Controllers\UpdateToursController::class, 'updateTours']);
Route::match(['post'], '/parcels/finalize', [\App\Http\Controllers\FinalizeParcelsController::class, 'finalizeParcels']);
Route::match(['post'], '/bookings/pause/{id}', [\App\Http\Controllers\PauseBookingsController::class, 'pauseBookings'])->where('id', '.*');
Route::name('pledges.reschedule')->post('/pledges/reschedule', \App\Http\Controllers\ReschedulePledgesController::class);
Route::match(['post'], '/contacts/pin', [\App\Http\Controllers\PinContactsController::class, 'pinContacts']);
Route::controller(\App\Http\Controllers\TrackAddressesController::class)->group(function () {
    Route::post('/addresses/track', 'trackAddresses');
});
Route::prefix('seasons')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitSeasonsController::class);
});
Route::prefix('lots')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignLotsController::class);
});
Route::match(['post'], '/leads/reserve', [\App\Http\Controllers\ReserveLeadsController::class, 'reserveLeads']);
Route::match(['post'], '/timesheets/detail', [\App\Http\Controllers\DetailTimesheetsController::class, 'detailTimesheets']);
Route::name('promotions.split')->post('/promotions/split', \App\Http\Controllers\SplitPromotionsController::class);
Route::name('departments.resume')->post('/departments/resume', \App\Http\Controllers\ResumeDepartmentsController::class);
Route::prefix('courses')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateCoursesController::class);
});
Route::match(['post'], '/credits/plan', [\App\Http\Controllers\PlanCreditsController::class, 'planCredits']);
Route::prefix('payments')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenPaymentsController::class);
});
Route::controller(\App\Http\Controllers\TransferPurchasesController::class)->group(function () {
    Route::post('/purchases/transfer', 'transferPurchases');
});
Route::match(['post'], '/plans/show/{id}', [\App\Http\Controllers\ShowPlansController::class, 'showPlans'])->where('id', '.*');
Route::name('rosters.resume')->post('/rosters/resume', \App\Http\Controllers\ResumeRostersController::class);
Route::name('forecasts.tally')->post('/forecasts/tally', \App\Http\Controllers\TallyForecastsController::class);
Route::match(['post'], '/reviews/merge/{id}', [\App\Http\Controllers\MergeReviewsController::class, 'mergeReviews'])->where('id', '.*');
Route::name('tickets.reconcile')->post('/tickets/reconcile', \App\Http\Controllers\ReconcileTicketsController::class);
Route::match(['post'], '/clinics/split', [\App\Http\Controllers\SplitClinicsController::class, 'splitClinics']);
Route::name('contacts.duplicate')->post('/contacts/duplicate', \App\Http\Controllers\DuplicateContactsController::class);
Route::match(['post'], '/visits/hold', [\App\Http\Controllers\HoldVisitsController::class, 'holdVisits']);
Route::match(['post'], '/carts/reschedule', [\App\Http\Controllers\RescheduleCartsController::class, 'rescheduleCarts']);
Route::controller(\App\Http\Controllers\TallyMembershipsController::class)->group(function () {
    Route::post('/memberships/tally', 'tallyMemberships');
});
Route::controller(\App\Http\Controllers\LockTeamsController::class)->group(function () {
    Route::post('/teams/lock', 'lockTeams');
});
Route::match(['post'], '/enrollments/prioritize', [\App\Http\Controllers\PrioritizeEnrollmentsController::class, 'prioritizeEnrollments']);
Route::match(['post'], '/units/plan', [\App\Http\Controllers\PlanUnitsController::class, 'planUnits']);
Route::prefix('portfolios')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizePortfoliosController::class);
});
Route::match(['post'], '/warehouses/rank', [\App\Http\Controllers\RankWarehousesController::class, 'rankWarehouses']);
Route::name('badges.reschedule')->post('/badges/reschedule', \App\Http\Controllers\RescheduleBadgesController::class);
Route::name('prescriptions.suspend')->post('/prescriptions/suspend', \App\Http\Controllers\SuspendPrescriptionsController::class);
Route::name('rentals.update')->post('/rentals/update', \App\Http\Controllers\UpdateRentalsController::class);
Route::prefix('parcels')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeParcelsController::class);
});
Route::prefix('courses')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignCoursesController::class);
});
Route::name('grants.review')->post('/grants/review', \App\Http\Controllers\ReviewGrantsController::class);
Route::match(['post'], '/plans/schedule', [\App\Http\Controllers\SchedulePlansController::class, 'schedulePlans']);
Route::name('enrollments.extend')->post('/enrollments/extend', \App\Http\Controllers\ExtendEnrollmentsController::class);
Route::name('surveys.plan')->post('/surveys/plan', \App\Http\Controllers\PlanSurveysController::class);
Route::prefix('periods')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizePeriodsController::class);
});
Route::name('plans.rank')->post('/plans/rank', \App\Http\Controllers\RankPlansController::class);
Route::controller(\App\Http\Controllers\ReserveRentalsController::class)->group(function () {
    Route::post('/rentals/reserve', 'reserveRentals');
});
Route::name('listings.split')->post('/listings/split', \App\Http\Controllers\SplitListingsController::class);
Route::prefix('jobs')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleJobsController::class);
});
Route::name('surveys.detail')->post('/surveys/detail', \App\Http\Controllers\DetailSurveysController::class);
Route::match(['post'], '/subscriptions/activate', [\App\Http\Controllers\ActivateSubscriptionsController::class, 'activateSubscriptions']);
Route::name('lots.reschedule')->post('/lots/reschedule', \App\Http\Controllers\RescheduleLotsController::class);
Route::controller(\App\Http\Controllers\HoldShiftsController::class)->group(function () {
    Route::post('/shifts/hold', 'holdShifts');
});
Route::prefix('events')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanEventsController::class);
});
Route::prefix('reservations')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankReservationsController::class);
});
Route::name('timesheets.lock')->post('/timesheets/lock', \App\Http\Controllers\LockTimesheetsController::class);
Route::controller(\App\Http\Controllers\ExtendArticlesController::class)->group(function () {
    Route::post('/articles/extend', 'extendArticles');
});
Route::prefix('expenses')->group(function () {
    Route::post('reassign', \App\Http\Controllers\ReassignExpensesController::class);
});
Route::prefix('discounts')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleDiscountsController::class);
});
Route::prefix('vehicles')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateVehiclesController::class);
});
Route::prefix('vouchers')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVouchersController::class);
});
Route::match(['post'], '/patients/schedule', [\App\Http\Controllers\SchedulePatientsController::class, 'schedulePatients']);
Route::prefix('proposals')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleProposalsController::class);
});
Route::prefix('grants')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignGrantsController::class);
});
Route::prefix('fleets')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeFleetsController::class);
});
Route::match(['post'], '/patients/pin', [\App\Http\Controllers\PinPatientsController::class, 'pinPatients']);
Route::name('coupons.reschedule')->post('/coupons/reschedule', \App\Http\Controllers\RescheduleCouponsController::class);
Route::match(['post'], '/channels/track', [\App\Http\Controllers\TrackChannelsController::class, 'trackChannels']);
Route::match(['post'], '/projects/finalize', [\App\Http\Controllers\FinalizeProjectsController::class, 'finalizeProjects']);
Route::name('menus.transfer')->post('/menus/transfer', \App\Http\Controllers\TransferMenusController::class);
Route::name('segments.show')->post('/segments/show', \App\Http\Controllers\ShowSegmentsController::class);
Route::name('terms.batch')->post('/terms/batch', \App\Http\Controllers\BatchTermsController::class);
Route::match(['post'], '/programs/track', [\App\Http\Controllers\TrackProgramsController::class, 'trackPrograms']);
Route::match(['post'], '/prices/show', [\App\Http\Controllers\ShowPricesController::class, 'showPrices']);
Route::name('locations.detail')->post('/locations/detail', \App\Http\Controllers\DetailLocationsController::class);
Route::match(['post'], '/agreements/track', [\App\Http\Controllers\TrackAgreementsController::class, 'trackAgreements']);
Route::prefix('installments')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenInstallmentsController::class);
});
Route::match(['post'], '/parcels/split', [\App\Http\Controllers\SplitParcelsController::class, 'splitParcels']);
Route::prefix('prescriptions')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettlePrescriptionsController::class);
});
Route::match(['post'], '/venues/estimate', [\App\Http\Controllers\EstimateVenuesController::class, 'estimateVenues']);
Route::controller(\App\Http\Controllers\ConfirmRostersController::class)->group(function () {
    Route::post('/rosters/confirm', 'confirmRosters');
});
Route::name('projects.create')->post('/projects/create', \App\Http\Controllers\CreateProjectsController::class);
Route::controller(\App\Http\Controllers\ReserveWorkordersController::class)->group(function () {
    Route::post('/workorders/reserve', 'reserveWorkorders');
});
Route::prefix('articles')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowArticlesController::class);
});
Route::match(['post'], '/vouchers/update', [\App\Http\Controllers\UpdateVouchersController::class, 'updateVouchers']);
Route::prefix('tenants')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenTenantsController::class);
});
Route::prefix('drivers')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveDriversController::class);
});
Route::prefix('bookings')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignBookingsController::class);
});
Route::prefix('pickups')->group(function () {
    Route::post('batch', \App\Http\Controllers\BatchPickupsController::class);
});
Route::name('appointments.hold')->post('/appointments/hold', \App\Http\Controllers\HoldAppointmentsController::class);
Route::match(['post'], '/assets/settle', [\App\Http\Controllers\SettleAssetsController::class, 'settleAssets']);
Route::match(['post'], '/parcels/reconcile', [\App\Http\Controllers\ReconcileParcelsController::class, 'reconcileParcels']);
Route::controller(\App\Http\Controllers\FinalizeAppointmentsController::class)->group(function () {
    Route::post('/appointments/finalize', 'finalizeAppointments');
});
Route::match(['post'], '/reviews/resume', [\App\Http\Controllers\ResumeReviewsController::class, 'resumeReviews']);
Route::match(['post'], '/articles/submit', [\App\Http\Controllers\SubmitArticlesController::class, 'submitArticles']);
Route::match(['post'], '/guests/resume', [\App\Http\Controllers\ResumeGuestsController::class, 'resumeGuests']);
Route::name('claims.merge')->post('/claims/merge', \App\Http\Controllers\MergeClaimsController::class);
Route::name('products.batch')->post('/products/batch', \App\Http\Controllers\BatchProductsController::class);
Route::prefix('discounts')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockDiscountsController::class);
});
Route::name('bids.price')->post('/bids/price/{id}', \App\Http\Controllers\PriceBidsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\SummarizeEventsController::class)->group(function () {
    Route::post('/events/summarize', 'summarizeEvents');
});
Route::match(['post'], '/parcels/duplicate/{id}', [\App\Http\Controllers\DuplicateParcelsController::class, 'duplicateParcels'])->where('id', '.*');
Route::prefix('warranties')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinWarrantiesController::class);
});
Route::match(['post'], '/positions/reopen', [\App\Http\Controllers\ReopenPositionsController::class, 'reopenPositions']);
Route::match(['post'], '/packages/track', [\App\Http\Controllers\TrackPackagesController::class, 'trackPackages']);
Route::name('grants.suspend')->post('/grants/suspend', \App\Http\Controllers\SuspendGrantsController::class);
Route::name('products.extend')->post('/products/extend', \App\Http\Controllers\ExtendProductsController::class);
Route::match(['post'], '/tasks/reserve', [\App\Http\Controllers\ReserveTasksController::class, 'reserveTasks']);
Route::match(['post'], '/warranties/close', [\App\Http\Controllers\CloseWarrantiesController::class, 'closeWarranties']);
Route::name('teams.publish')->post('/teams/publish', \App\Http\Controllers\PublishTeamsController::class);
Route::name('vouchers.split')->post('/vouchers/split', \App\Http\Controllers\SplitVouchersController::class);
Route::match(['post'], '/vendors/detail', [\App\Http\Controllers\DetailVendorsController::class, 'detailVendors']);
Route::controller(\App\Http\Controllers\CloseArticlesController::class)->group(function () {
    Route::post('/articles/close', 'closeArticles');
});
Route::prefix('segments')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackSegmentsController::class);
});
Route::name('donations.rank')->post('/donations/rank', \App\Http\Controllers\RankDonationsController::class);
Route::controller(\App\Http\Controllers\CreateKitsController::class)->group(function () {
    Route::post('/kits/create', 'createKits');
});
Route::match(['post'], '/drivers/submit', [\App\Http\Controllers\SubmitDriversController::class, 'submitDrivers']);
Route::name('teams.activate')->post('/teams/activate', \App\Http\Controllers\ActivateTeamsController::class);
Route::name('leases.activate')->post('/leases/activate', \App\Http\Controllers\ActivateLeasesController::class);
Route::match(['post'], '/enrollments/estimate/{id}', [\App\Http\Controllers\EstimateEnrollmentsController::class, 'estimateEnrollments'])->where('id', '.*');
Route::name('projects.settle')->post('/projects/settle', \App\Http\Controllers\SettleProjectsController::class);
Route::name('wishlists.archive')->post('/wishlists/archive', \App\Http\Controllers\ArchiveWishlistsController::class);
Route::name('expenses.lock')->post('/expenses/lock', \App\Http\Controllers\LockExpensesController::class);
Route::match(['post'], '/invoices/prioritize', [\App\Http\Controllers\PrioritizeInvoicesController::class, 'prioritizeInvoices']);
Route::name('channels.duplicate')->post('/channels/duplicate', \App\Http\Controllers\DuplicateChannelsController::class);
Route::match(['post'], '/estimates/tally', [\App\Http\Controllers\TallyEstimatesController::class, 'tallyEstimates']);
Route::prefix('inspections')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseInspectionsController::class);
});
Route::name('carriers.review')->post('/carriers/review', \App\Http\Controllers\ReviewCarriersController::class);
Route::name('dispatches.show')->post('/dispatches/show', \App\Http\Controllers\ShowDispatchesController::class);
Route::controller(\App\Http\Controllers\ConfirmAddressesController::class)->group(function () {
    Route::post('/addresses/confirm', 'confirmAddresses');
});
Route::match(['post'], '/rentals/price', [\App\Http\Controllers\PriceRentalsController::class, 'priceRentals']);
Route::prefix('portfolios')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergePortfoliosController::class);
});
Route::controller(\App\Http\Controllers\RestoreQuotesController::class)->group(function () {
    Route::post('/quotes/restore', 'restoreQuotes');
});
Route::prefix('bookings')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyBookingsController::class);
});
Route::prefix('devices')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmDevicesController::class);
});
Route::controller(\App\Http\Controllers\SummarizeTasksController::class)->group(function () {
    Route::post('/tasks/summarize', 'summarizeTasks');
});
Route::prefix('badges')->group(function () {
    Route::post('close', \App\Http\Controllers\CloseBadgesController::class);
});
Route::controller(\App\Http\Controllers\SubmitPromotionsController::class)->group(function () {
    Route::post('/promotions/submit', 'submitPromotions');
});
Route::match(['post'], '/estimates/close', [\App\Http\Controllers\CloseEstimatesController::class, 'closeEstimates']);
Route::name('branches.unlock')->post('/branches/unlock', \App\Http\Controllers\UnlockBranchesController::class);
Route::match(['post'], '/leads/merge', [\App\Http\Controllers\MergeLeadsController::class, 'mergeLeads']);
Route::match(['post'], '/claims/detail', [\App\Http\Controllers\DetailClaimsController::class, 'detailClaims']);
Route::match(['post'], '/proposals/rank', [\App\Http\Controllers\RankProposalsController::class, 'rankProposals']);
Route::name('pickups.unlock')->post('/pickups/unlock', \App\Http\Controllers\UnlockPickupsController::class);
Route::controller(\App\Http\Controllers\ReopenBadgesController::class)->group(function () {
    Route::post('/badges/reopen', 'reopenBadges');
});
Route::name('transfers.activate')->post('/transfers/activate', \App\Http\Controllers\ActivateTransfersController::class);
Route::match(['post'], '/batches/restore', [\App\Http\Controllers\RestoreBatchesController::class, 'restoreBatches']);
Route::controller(\App\Http\Controllers\CancelRegistrationsController::class)->group(function () {
    Route::post('/registrations/cancel', 'cancelRegistrations');
});
Route::prefix('workorders')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeWorkordersController::class);
});
Route::controller(\App\Http\Controllers\SplitPackagesController::class)->group(function () {
    Route::post('/packages/split', 'splitPackages');
});
Route::name('surveys.track')->post('/surveys/track', \App\Http\Controllers\TrackSurveysController::class);
Route::match(['post'], '/receipts/hold', [\App\Http\Controllers\HoldReceiptsController::class, 'holdReceipts']);
Route::controller(\App\Http\Controllers\RescheduleTransfersController::class)->group(function () {
    Route::post('/transfers/reschedule/{id}', 'rescheduleTransfers')->where('id', '.*');
});
Route::match(['post'], '/workorders/schedule', [\App\Http\Controllers\ScheduleWorkordersController::class, 'scheduleWorkorders']);
Route::prefix('bookings')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleBookingsController::class);
});
Route::controller(\App\Http\Controllers\SettleInstallmentsController::class)->group(function () {
    Route::post('/installments/settle', 'settleInstallments');
});
Route::controller(\App\Http\Controllers\MergeLoansController::class)->group(function () {
    Route::post('/loans/merge', 'mergeLoans');
});
Route::controller(\App\Http\Controllers\PinMembershipsController::class)->group(function () {
    Route::post('/memberships/pin', 'pinMemberships');
});
Route::match(['post'], '/deliveries/estimate', [\App\Http\Controllers\EstimateDeliveriesController::class, 'estimateDeliveries']);
Route::match(['post'], '/trainings/rank', [\App\Http\Controllers\RankTrainingsController::class, 'rankTrainings']);
Route::prefix('allocations')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldAllocationsController::class);
});
Route::name('vendors.close')->post('/vendors/close', \App\Http\Controllers\CloseVendorsController::class);
Route::controller(\App\Http\Controllers\DuplicateCustomersController::class)->group(function () {
    Route::post('/customers/duplicate', 'duplicateCustomers');
});
Route::controller(\App\Http\Controllers\ArchiveCoursesController::class)->group(function () {
    Route::post('/courses/archive', 'archiveCourses');
});
Route::match(['post'], '/warranties/archive', [\App\Http\Controllers\ArchiveWarrantiesController::class, 'archiveWarranties']);
Route::prefix('subscriptions')->group(function () {
    Route::post('pin', \App\Http\Controllers\PinSubscriptionsController::class);
});
Route::name('units.detail')->post('/units/detail', \App\Http\Controllers\DetailUnitsController::class);
Route::controller(\App\Http\Controllers\DetailReturnsController::class)->group(function () {
    Route::post('/returns/detail', 'detailReturns');
});
Route::controller(\App\Http\Controllers\PriceQuotesController::class)->group(function () {
    Route::post('/quotes/price', 'priceQuotes');
});
Route::controller(\App\Http\Controllers\TrackLessonsController::class)->group(function () {
    Route::post('/lessons/track', 'trackLessons');
});
Route::name('vendors.summarize')->post('/vendors/summarize', \App\Http\Controllers\SummarizeVendorsController::class);
Route::prefix('jobs')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveJobsController::class);
});
Route::name('periods.rate')->post('/periods/rate', \App\Http\Controllers\RatePeriodsController::class);
Route::name('vendors.rate')->post('/vendors/rate', \App\Http\Controllers\RateVendorsController::class);
Route::name('purchases.pin')->post('/purchases/pin', \App\Http\Controllers\PinPurchasesController::class);
Route::match(['post'], '/teams/review', [\App\Http\Controllers\ReviewTeamsController::class, 'reviewTeams']);
Route::prefix('tickets')->group(function () {
    Route::post('pin/{id}', \App\Http\Controllers\PinTicketsController::class)->where('id', '.*');
});
Route::match(['post'], '/orders/pause', [\App\Http\Controllers\PauseOrdersController::class, 'pauseOrders']);
Route::prefix('tickets')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailTicketsController::class);
});
Route::controller(\App\Http\Controllers\PublishPositionsController::class)->group(function () {
    Route::post('/positions/publish', 'publishPositions');
});
Route::prefix('workorders')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankWorkordersController::class);
});
Route::name('balances.activate')->post('/balances/activate', \App\Http\Controllers\ActivateBalancesController::class);
Route::match(['post'], '/branches/suspend', [\App\Http\Controllers\SuspendBranchesController::class, 'suspendBranches']);
Route::match(['post'], '/products/assign', [\App\Http\Controllers\AssignProductsController::class, 'assignProducts']);
Route::controller(\App\Http\Controllers\ExtendGrantsController::class)->group(function () {
    Route::post('/grants/extend', 'extendGrants');
});
Route::match(['post'], '/assets/assign', [\App\Http\Controllers\AssignAssetsController::class, 'assignAssets']);
Route::name('donations.approve')->post('/donations/approve', \App\Http\Controllers\ApproveDonationsController::class);
Route::name('warranties.reassign')->post('/warranties/reassign', \App\Http\Controllers\ReassignWarrantiesController::class);
Route::controller(\App\Http\Controllers\RestoreRefundsController::class)->group(function () {
    Route::post('/refunds/restore', 'restoreRefunds');
});
Route::name('locations.summarize')->post('/locations/summarize', \App\Http\Controllers\SummarizeLocationsController::class);
Route::name('receipts.duplicate')->post('/receipts/duplicate', \App\Http\Controllers\DuplicateReceiptsController::class);
Route::name('coupons.update')->post('/coupons/update', \App\Http\Controllers\UpdateCouponsController::class);
Route::name('balances.suspend')->post('/balances/suspend/{id}', \App\Http\Controllers\SuspendBalancesController::class)->where('id', '.*');
Route::name('categories.hold')->post('/categories/hold', \App\Http\Controllers\HoldCategoriesController::class);
Route::match(['post'], '/dispatches/batch', [\App\Http\Controllers\BatchDispatchesController::class, 'batchDispatches']);
Route::prefix('trainings')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergeTrainingsController::class);
});
Route::name('terms.rate')->post('/terms/rate', \App\Http\Controllers\RateTermsController::class);
Route::match(['post'], '/clinics/suspend', [\App\Http\Controllers\SuspendClinicsController::class, 'suspendClinics']);
Route::match(['post'], '/events/restore', [\App\Http\Controllers\RestoreEventsController::class, 'restoreEvents']);
Route::match(['post'], '/bookings/review', [\App\Http\Controllers\ReviewBookingsController::class, 'reviewBookings']);
Route::name('categories.duplicate')->post('/categories/duplicate', \App\Http\Controllers\DuplicateCategoriesController::class);
Route::name('customers.tally')->post('/customers/tally', \App\Http\Controllers\TallyCustomersController::class);
Route::name('periods.prioritize')->post('/periods/prioritize', \App\Http\Controllers\PrioritizePeriodsController::class);
Route::name('itineraries.cancel')->post('/itineraries/cancel', \App\Http\Controllers\CancelItinerariesController::class);
Route::controller(\App\Http\Controllers\EstimateWarrantiesController::class)->group(function () {
    Route::post('/warranties/estimate/{id}', 'estimateWarranties')->where('id', '.*');
});
Route::prefix('guests')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignGuestsController::class);
});
Route::match(['post'], '/parcels/plan', [\App\Http\Controllers\PlanParcelsController::class, 'planParcels']);
Route::name('wishlists.create')->post('/wishlists/create', \App\Http\Controllers\CreateWishlistsController::class);
Route::controller(\App\Http\Controllers\TransferInvoicesController::class)->group(function () {
    Route::post('/invoices/transfer', 'transferInvoices');
});
Route::prefix('vendors')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseVendorsController::class);
});
Route::name('categories.schedule')->post('/categories/schedule', \App\Http\Controllers\ScheduleCategoriesController::class);
Route::match(['post'], '/wishlists/hold', [\App\Http\Controllers\HoldWishlistsController::class, 'holdWishlists']);
Route::name('trainings.cancel')->post('/trainings/cancel', \App\Http\Controllers\CancelTrainingsController::class);
Route::controller(\App\Http\Controllers\BatchExpensesController::class)->group(function () {
    Route::post('/expenses/batch', 'batchExpenses');
});
Route::name('accounts.activate')->post('/accounts/activate', \App\Http\Controllers\ActivateAccountsController::class);
Route::name('balances.unlock')->post('/balances/unlock', \App\Http\Controllers\UnlockBalancesController::class);
Route::name('ratings.notify')->post('/ratings/notify/{id}', \App\Http\Controllers\NotifyRatingsController::class)->where('id', '.*');
Route::controller(\App\Http\Controllers\ReopenRatingsController::class)->group(function () {
    Route::post('/ratings/reopen', 'reopenRatings');
});
Route::match(['post'], '/batches/create', [\App\Http\Controllers\CreateBatchesController::class, 'createBatches']);
Route::name('shipments.schedule')->post('/shipments/schedule', \App\Http\Controllers\ScheduleShipmentsController::class);
Route::name('departments.prioritize')->post('/departments/prioritize', \App\Http\Controllers\PrioritizeDepartmentsController::class);
Route::controller(\App\Http\Controllers\ReviewLotsController::class)->group(function () {
    Route::post('/lots/review/{id}', 'reviewLots')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\SettleMembershipsController::class)->group(function () {
    Route::post('/memberships/settle', 'settleMemberships');
});
Route::name('portfolios.rank')->post('/portfolios/rank', \App\Http\Controllers\RankPortfoliosController::class);
Route::match(['post'], '/budgets/update', [\App\Http\Controllers\UpdateBudgetsController::class, 'updateBudgets']);
Route::match(['post'], '/jobs/extend', [\App\Http\Controllers\ExtendJobsController::class, 'extendJobs']);
Route::match(['post'], '/promotions/reserve', [\App\Http\Controllers\ReservePromotionsController::class, 'reservePromotions']);
Route::name('balances.transfer')->post('/balances/transfer', \App\Http\Controllers\TransferBalancesController::class);
Route::controller(\App\Http\Controllers\SplitForecastsController::class)->group(function () {
    Route::post('/forecasts/split', 'splitForecasts');
});
Route::match(['post'], '/events/approve', [\App\Http\Controllers\ApproveEventsController::class, 'approveEvents']);
Route::match(['post'], '/proposals/extend', [\App\Http\Controllers\ExtendProposalsController::class, 'extendProposals']);
Route::controller(\App\Http\Controllers\ListClinicsController::class)->group(function () {
    Route::post('/clinics/list', 'listClinics');
});
Route::prefix('timesheets')->group(function () {
    Route::post('list', \App\Http\Controllers\ListTimesheetsController::class);
});
Route::name('memberships.create')->post('/memberships/create', \App\Http\Controllers\CreateMembershipsController::class);
Route::match(['post'], '/warranties/unlock', [\App\Http\Controllers\UnlockWarrantiesController::class, 'unlockWarranties']);
Route::prefix('shipments')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceShipmentsController::class);
});
Route::name('partners.confirm')->post('/partners/confirm', \App\Http\Controllers\ConfirmPartnersController::class);
Route::controller(\App\Http\Controllers\PublishKitsController::class)->group(function () {
    Route::post('/kits/publish', 'publishKits');
});
Route::prefix('contacts')->group(function () {
    Route::post('reschedule', \App\Http\Controllers\RescheduleContactsController::class);
});
Route::controller(\App\Http\Controllers\ListBenefitsController::class)->group(function () {
    Route::post('/benefits/list', 'listBenefits');
});
Route::name('kits.estimate')->post('/kits/estimate/{id}', \App\Http\Controllers\EstimateKitsController::class)->where('id', '.*');
Route::name('receipts.reassign')->post('/receipts/reassign', \App\Http\Controllers\ReassignReceiptsController::class);
Route::match(['post'], '/subscriptions/transfer', [\App\Http\Controllers\TransferSubscriptionsController::class, 'transferSubscriptions']);
Route::prefix('discounts')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeDiscountsController::class);
});
Route::match(['post'], '/visits/schedule', [\App\Http\Controllers\ScheduleVisitsController::class, 'scheduleVisits']);
Route::controller(\App\Http\Controllers\PlanTripsController::class)->group(function () {
    Route::post('/trips/plan', 'planTrips');
});
Route::name('batches.price')->post('/batches/price/{id}', \App\Http\Controllers\PriceBatchesController::class)->where('id', '.*');
Route::match(['post'], '/tasks/list', [\App\Http\Controllers\ListTasksController::class, 'listTasks']);
Route::match(['post'], '/portfolios/reserve', [\App\Http\Controllers\ReservePortfoliosController::class, 'reservePortfolios']);
Route::prefix('registrations')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateRegistrationsController::class);
});
Route::name('facilities.create')->post('/facilities/create', \App\Http\Controllers\CreateFacilitiesController::class);
Route::name('tasks.confirm')->post('/tasks/confirm', \App\Http\Controllers\ConfirmTasksController::class);
Route::prefix('venues')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewVenuesController::class);
});
Route::match(['post'], '/claims/publish', [\App\Http\Controllers\PublishClaimsController::class, 'publishClaims']);
Route::match(['post'], '/customers/detail', [\App\Http\Controllers\DetailCustomersController::class, 'detailCustomers']);
Route::prefix('facilities')->group(function () {
    Route::post('finalize', \App\Http\Controllers\FinalizeFacilitiesController::class);
});
Route::match(['post'], '/badges/resume', [\App\Http\Controllers\ResumeBadgesController::class, 'resumeBadges']);
Route::prefix('contacts')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeContactsController::class);
});
Route::match(['post'], '/payouts/merge', [\App\Http\Controllers\MergePayoutsController::class, 'mergePayouts']);
Route::prefix('payments')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumePaymentsController::class);
});
Route::prefix('portfolios')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizePortfoliosController::class);
});
Route::controller(\App\Http\Controllers\ShowCategoriesController::class)->group(function () {
    Route::post('/categories/show', 'showCategories');
});
Route::name('projects.extend')->post('/projects/extend', \App\Http\Controllers\ExtendProjectsController::class);
Route::name('coupons.restore')->post('/coupons/restore', \App\Http\Controllers\RestoreCouponsController::class);
Route::name('branches.close')->post('/branches/close', \App\Http\Controllers\CloseBranchesController::class);
Route::controller(\App\Http\Controllers\CloseBookingsController::class)->group(function () {
    Route::post('/bookings/close', 'closeBookings');
});
Route::controller(\App\Http\Controllers\SplitGuestsController::class)->group(function () {
    Route::post('/guests/split', 'splitGuests');
});
Route::match(['post'], '/reservations/suspend', [\App\Http\Controllers\SuspendReservationsController::class, 'suspendReservations']);
Route::match(['post'], '/carriers/transfer', [\App\Http\Controllers\TransferCarriersController::class, 'transferCarriers']);
Route::match(['post'], '/workorders/batch', [\App\Http\Controllers\BatchWorkordersController::class, 'batchWorkorders']);
Route::name('discounts.summarize')->post('/discounts/summarize', \App\Http\Controllers\SummarizeDiscountsController::class);
Route::controller(\App\Http\Controllers\ApproveBenefitsController::class)->group(function () {
    Route::post('/benefits/approve', 'approveBenefits');
});
Route::name('clinics.review')->post('/clinics/review', \App\Http\Controllers\ReviewClinicsController::class);
Route::prefix('stores')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockStoresController::class);
});
Route::controller(\App\Http\Controllers\LockTicketsController::class)->group(function () {
    Route::post('/tickets/lock', 'lockTickets');
});
Route::prefix('invoices')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockInvoicesController::class);
});
Route::controller(\App\Http\Controllers\ExtendPositionsController::class)->group(function () {
    Route::post('/positions/extend', 'extendPositions');
});
Route::name('lessons.finalize')->post('/lessons/finalize', \App\Http\Controllers\FinalizeLessonsController::class);
Route::name('registrations.reopen')->post('/registrations/reopen', \App\Http\Controllers\ReopenRegistrationsController::class);
Route::controller(\App\Http\Controllers\PriceCreditsController::class)->group(function () {
    Route::post('/credits/price', 'priceCredits');
});
Route::match(['post'], '/installments/transfer', [\App\Http\Controllers\TransferInstallmentsController::class, 'transferInstallments']);
Route::match(['post'], '/branches/publish', [\App\Http\Controllers\PublishBranchesController::class, 'publishBranches']);
Route::controller(\App\Http\Controllers\EstimateTenantsController::class)->group(function () {
    Route::post('/tenants/estimate/{id}', 'estimateTenants')->where('id', '.*');
});
Route::controller(\App\Http\Controllers\CloseReturnsController::class)->group(function () {
    Route::post('/returns/close', 'closeReturns');
});
Route::match(['post'], '/promotions/rank', [\App\Http\Controllers\RankPromotionsController::class, 'rankPromotions']);
Route::name('allocations.list')->post('/allocations/list', \App\Http\Controllers\ListAllocationsController::class);
Route::name('channels.settle')->post('/channels/settle', \App\Http\Controllers\SettleChannelsController::class);
Route::name('pledges.estimate')->post('/pledges/estimate/{id}', \App\Http\Controllers\EstimatePledgesController::class)->where('id', '.*');
Route::match(['post'], '/trainings/archive', [\App\Http\Controllers\ArchiveTrainingsController::class, 'archiveTrainings']);
Route::prefix('branches')->group(function () {
    Route::post('settle', \App\Http\Controllers\SettleBranchesController::class);
});
Route::name('campaigns.split')->post('/campaigns/split', \App\Http\Controllers\SplitCampaignsController::class);
Route::name('workorders.summarize')->post('/workorders/summarize', \App\Http\Controllers\SummarizeWorkordersController::class);
Route::controller(\App\Http\Controllers\TrackLocationsController::class)->group(function () {
    Route::post('/locations/track', 'trackLocations');
});
Route::controller(\App\Http\Controllers\FinalizeAccountsController::class)->group(function () {
    Route::post('/accounts/finalize', 'finalizeAccounts');
});
Route::name('leases.cancel')->post('/leases/cancel', \App\Http\Controllers\CancelLeasesController::class);
Route::match(['post'], '/refunds/reserve', [\App\Http\Controllers\ReserveRefundsController::class, 'reserveRefunds']);
Route::name('orders.finalize')->post('/orders/finalize', \App\Http\Controllers\FinalizeOrdersController::class);
Route::match(['post'], '/appointments/batch/{id}', [\App\Http\Controllers\BatchAppointmentsController::class, 'batchAppointments'])->where('id', '.*');
Route::prefix('warranties')->group(function () {
    Route::post('create', \App\Http\Controllers\CreateWarrantiesController::class);
});
Route::prefix('partners')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenPartnersController::class);
});
Route::name('assets.reschedule')->post('/assets/reschedule', \App\Http\Controllers\RescheduleAssetsController::class);
Route::controller(\App\Http\Controllers\SubmitListingsController::class)->group(function () {
    Route::post('/listings/submit', 'submitListings');
});
Route::match(['post'], '/proposals/review', [\App\Http\Controllers\ReviewProposalsController::class, 'reviewProposals']);
Route::match(['post'], '/drivers/unlock', [\App\Http\Controllers\UnlockDriversController::class, 'unlockDrivers']);
Route::match(['post'], '/categories/track', [\App\Http\Controllers\TrackCategoriesController::class, 'trackCategories']);
Route::match(['post'], '/departments/plan', [\App\Http\Controllers\PlanDepartmentsController::class, 'planDepartments']);
Route::match(['post'], '/venues/notify', [\App\Http\Controllers\NotifyVenuesController::class, 'notifyVenues']);
Route::match(['post'], '/rosters/summarize', [\App\Http\Controllers\SummarizeRostersController::class, 'summarizeRosters']);
Route::name('listings.rate')->post('/listings/rate', \App\Http\Controllers\RateListingsController::class);
Route::name('quotes.archive')->post('/quotes/archive', \App\Http\Controllers\ArchiveQuotesController::class);
Route::match(['post'], '/registrations/lock', [\App\Http\Controllers\LockRegistrationsController::class, 'lockRegistrations']);
Route::match(['post'], '/projects/summarize', [\App\Http\Controllers\SummarizeProjectsController::class, 'summarizeProjects']);
Route::match(['post'], '/enrollments/reconcile', [\App\Http\Controllers\ReconcileEnrollmentsController::class, 'reconcileEnrollments']);
Route::controller(\App\Http\Controllers\LockArticlesController::class)->group(function () {
    Route::post('/articles/lock', 'lockArticles');
});
Route::match(['post'], '/expenses/duplicate', [\App\Http\Controllers\DuplicateExpensesController::class, 'duplicateExpenses']);
Route::prefix('periods')->group(function () {
    Route::post('price', \App\Http\Controllers\PricePeriodsController::class);
});
Route::name('parcels.transfer')->post('/parcels/transfer', \App\Http\Controllers\TransferParcelsController::class);
Route::prefix('allocations')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeAllocationsController::class);
});
Route::match(['post'], '/vehicles/lock', [\App\Http\Controllers\LockVehiclesController::class, 'lockVehicles']);
Route::controller(\App\Http\Controllers\RatePaymentsController::class)->group(function () {
    Route::post('/payments/rate', 'ratePayments');
});
Route::name('lessons.pause')->post('/lessons/pause', \App\Http\Controllers\PauseLessonsController::class);
Route::match(['post'], '/batches/notify', [\App\Http\Controllers\NotifyBatchesController::class, 'notifyBatches']);
Route::prefix('transfers')->group(function () {
    Route::post('update', \App\Http\Controllers\UpdateTransfersController::class);
});
Route::prefix('products')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowProductsController::class);
});
Route::prefix('donations')->group(function () {
    Route::post('list', \App\Http\Controllers\ListDonationsController::class);
});
Route::prefix('itineraries')->group(function () {
    Route::post('track', \App\Http\Controllers\TrackItinerariesController::class);
});
Route::name('budgets.reopen')->post('/budgets/reopen', \App\Http\Controllers\ReopenBudgetsController::class);
Route::prefix('orders')->group(function () {
    Route::post('estimate', \App\Http\Controllers\EstimateOrdersController::class);
});
Route::prefix('purchases')->group(function () {
    Route::post('split', \App\Http\Controllers\SplitPurchasesController::class);
});
Route::match(['post'], '/invoices/pin', [\App\Http\Controllers\PinInvoicesController::class, 'pinInvoices']);
Route::prefix('channels')->group(function () {
    Route::post('confirm', \App\Http\Controllers\ConfirmChannelsController::class);
});
Route::name('donations.hold')->post('/donations/hold', \App\Http\Controllers\HoldDonationsController::class);
Route::match(['post'], '/collections/pin', [\App\Http\Controllers\PinCollectionsController::class, 'pinCollections']);
Route::controller(\App\Http\Controllers\CancelPickupsController::class)->group(function () {
    Route::post('/pickups/cancel', 'cancelPickups');
});
Route::name('claims.split')->post('/claims/split', \App\Http\Controllers\SplitClaimsController::class);
Route::match(['post'], '/courses/prioritize', [\App\Http\Controllers\PrioritizeCoursesController::class, 'prioritizeCourses']);
Route::match(['post'], '/transfers/price', [\App\Http\Controllers\PriceTransfersController::class, 'priceTransfers']);
Route::controller(\App\Http\Controllers\TrackRefundsController::class)->group(function () {
    Route::post('/refunds/track/{id}', 'trackRefunds')->where('id', '.*');
});
Route::prefix('facilities')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateFacilitiesController::class);
});
Route::name('budgets.track')->post('/budgets/track', \App\Http\Controllers\TrackBudgetsController::class);
Route::match(['post'], '/estimates/price', [\App\Http\Controllers\PriceEstimatesController::class, 'priceEstimates']);
Route::name('bids.submit')->post('/bids/submit', \App\Http\Controllers\SubmitBidsController::class);
Route::name('partners.rank')->post('/partners/rank', \App\Http\Controllers\RankPartnersController::class);
Route::match(['post'], '/lots/duplicate', [\App\Http\Controllers\DuplicateLotsController::class, 'duplicateLots']);
Route::match(['post'], '/segments/review', [\App\Http\Controllers\ReviewSegmentsController::class, 'reviewSegments']);
Route::name('fulfillments.tally')->post('/fulfillments/tally', \App\Http\Controllers\TallyFulfillmentsController::class);
Route::name('prescriptions.notify')->post('/prescriptions/notify', \App\Http\Controllers\NotifyPrescriptionsController::class);
Route::controller(\App\Http\Controllers\ExtendDispatchesController::class)->group(function () {
    Route::post('/dispatches/extend', 'extendDispatches');
});
Route::match(['post'], '/segments/unlock', [\App\Http\Controllers\UnlockSegmentsController::class, 'unlockSegments']);
Route::name('badges.show')->post('/badges/show', \App\Http\Controllers\ShowBadgesController::class);
Route::controller(\App\Http\Controllers\SummarizeUnitsController::class)->group(function () {
    Route::post('/units/summarize', 'summarizeUnits');
});
Route::prefix('venues')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceVenuesController::class);
});
Route::controller(\App\Http\Controllers\ShowAccountsController::class)->group(function () {
    Route::post('/accounts/show', 'showAccounts');
});
Route::name('payouts.suspend')->post('/payouts/suspend', \App\Http\Controllers\SuspendPayoutsController::class);
Route::name('itineraries.detail')->post('/itineraries/detail', \App\Http\Controllers\DetailItinerariesController::class);
Route::controller(\App\Http\Controllers\ActivatePortfoliosController::class)->group(function () {
    Route::post('/portfolios/activate', 'activatePortfolios');
});
Route::prefix('wishlists')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeWishlistsController::class);
});
Route::match(['post'], '/kits/finalize', [\App\Http\Controllers\FinalizeKitsController::class, 'finalizeKits']);
Route::prefix('expenses')->group(function () {
    Route::post('plan', \App\Http\Controllers\PlanExpensesController::class);
});
Route::controller(\App\Http\Controllers\ConfirmGuestsController::class)->group(function () {
    Route::post('/guests/confirm', 'confirmGuests');
});
Route::name('menus.schedule')->post('/menus/schedule', \App\Http\Controllers\ScheduleMenusController::class);
Route::controller(\App\Http\Controllers\SubmitProgramsController::class)->group(function () {
    Route::post('/programs/submit', 'submitPrograms');
});
Route::match(['post'], '/prescriptions/merge', [\App\Http\Controllers\MergePrescriptionsController::class, 'mergePrescriptions']);
Route::name('inspections.schedule')->post('/inspections/schedule', \App\Http\Controllers\ScheduleInspectionsController::class);
Route::prefix('fulfillments')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendFulfillmentsController::class);
});
Route::match(['post'], '/bookings/duplicate', [\App\Http\Controllers\DuplicateBookingsController::class, 'duplicateBookings']);
Route::name('clinics.archive')->post('/clinics/archive', \App\Http\Controllers\ArchiveClinicsController::class);
Route::prefix('plans')->group(function () {
    Route::post('reserve', \App\Http\Controllers\ReservePlansController::class);
});
Route::match(['post'], '/workorders/duplicate', [\App\Http\Controllers\DuplicateWorkordersController::class, 'duplicateWorkorders']);
Route::prefix('credits')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseCreditsController::class);
});
Route::controller(\App\Http\Controllers\RankTripsController::class)->group(function () {
    Route::post('/trips/rank', 'rankTrips');
});
Route::match(['post'], '/badges/reserve', [\App\Http\Controllers\ReserveBadgesController::class, 'reserveBadges']);
Route::prefix('deposits')->group(function () {
    Route::post('price', \App\Http\Controllers\PriceDepositsController::class);
});
Route::controller(\App\Http\Controllers\FinalizeReceiptsController::class)->group(function () {
    Route::post('/receipts/finalize', 'finalizeReceipts');
});
Route::prefix('benefits')->group(function () {
    Route::post('prioritize', \App\Http\Controllers\PrioritizeBenefitsController::class);
});
Route::name('reviews.pin')->post('/reviews/pin', \App\Http\Controllers\PinReviewsController::class);
Route::prefix('programs')->group(function () {
    Route::post('notify', \App\Http\Controllers\NotifyProgramsController::class);
});
Route::name('pickups.rank')->post('/pickups/rank', \App\Http\Controllers\RankPickupsController::class);
Route::controller(\App\Http\Controllers\ReviewProgramsController::class)->group(function () {
    Route::post('/programs/review', 'reviewPrograms');
});
Route::name('refunds.estimate')->post('/refunds/estimate', \App\Http\Controllers\EstimateRefundsController::class);
Route::match(['post'], '/fleets/confirm', [\App\Http\Controllers\ConfirmFleetsController::class, 'confirmFleets']);
Route::match(['post'], '/warranties/cancel', [\App\Http\Controllers\CancelWarrantiesController::class, 'cancelWarranties']);
Route::match(['post'], '/discounts/create', [\App\Http\Controllers\CreateDiscountsController::class, 'createDiscounts']);
Route::name('milestones.rank')->post('/milestones/rank', \App\Http\Controllers\RankMilestonesController::class);
Route::match(['post'], '/invoices/publish', [\App\Http\Controllers\PublishInvoicesController::class, 'publishInvoices']);
Route::match(['post'], '/pledges/close', [\App\Http\Controllers\ClosePledgesController::class, 'closePledges']);
Route::name('rewards.approve')->post('/rewards/approve', \App\Http\Controllers\ApproveRewardsController::class);
Route::match(['post'], '/periods/suspend', [\App\Http\Controllers\SuspendPeriodsController::class, 'suspendPeriods']);
Route::name('budgets.summarize')->post('/budgets/summarize', \App\Http\Controllers\SummarizeBudgetsController::class);
Route::name('orders.extend')->post('/orders/extend', \App\Http\Controllers\ExtendOrdersController::class);
Route::name('warranties.extend')->post('/warranties/extend', \App\Http\Controllers\ExtendWarrantiesController::class);
Route::controller(\App\Http\Controllers\SubmitPricesController::class)->group(function () {
    Route::post('/prices/submit', 'submitPrices');
});
Route::controller(\App\Http\Controllers\LockVisitsController::class)->group(function () {
    Route::post('/visits/lock', 'lockVisits');
});
Route::name('purchases.close')->post('/purchases/close', \App\Http\Controllers\ClosePurchasesController::class);
Route::name('venues.hold')->post('/venues/hold', \App\Http\Controllers\HoldVenuesController::class);
Route::prefix('badges')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyBadgesController::class);
});
Route::match(['post'], '/workorders/pause/{id}', [\App\Http\Controllers\PauseWorkordersController::class, 'pauseWorkorders'])->where('id', '.*');
Route::match(['post'], '/customers/list', [\App\Http\Controllers\ListCustomersController::class, 'listCustomers']);
Route::controller(\App\Http\Controllers\CancelMenusController::class)->group(function () {
    Route::post('/menus/cancel', 'cancelMenus');
});
Route::name('timesheets.update')->post('/timesheets/update', \App\Http\Controllers\UpdateTimesheetsController::class);
Route::name('stores.confirm')->post('/stores/confirm', \App\Http\Controllers\ConfirmStoresController::class);
Route::prefix('positions')->group(function () {
    Route::post('create', \App\Http\Controllers\CreatePositionsController::class);
});
Route::match(['post'], '/packages/plan', [\App\Http\Controllers\PlanPackagesController::class, 'planPackages']);
Route::prefix('periods')->group(function () {
    Route::post('detail', \App\Http\Controllers\DetailPeriodsController::class);
});
Route::prefix('projects')->group(function () {
    Route::post('approve', \App\Http\Controllers\ApproveProjectsController::class);
});
Route::controller(\App\Http\Controllers\EstimateInstallmentsController::class)->group(function () {
    Route::post('/installments/estimate', 'estimateInstallments');
});
Route::match(['post'], '/suppliers/lock', [\App\Http\Controllers\LockSuppliersController::class, 'lockSuppliers']);
Route::match(['post'], '/memberships/reconcile', [\App\Http\Controllers\ReconcileMembershipsController::class, 'reconcileMemberships']);
Route::match(['post'], '/fulfillments/price', [\App\Http\Controllers\PriceFulfillmentsController::class, 'priceFulfillments']);
Route::name('timesheets.split')->post('/timesheets/split', \App\Http\Controllers\SplitTimesheetsController::class);
Route::prefix('jobs')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileJobsController::class);
});
Route::prefix('payments')->group(function () {
    Route::post('hold', \App\Http\Controllers\HoldPaymentsController::class);
});
Route::name('enrollments.hold')->post('/enrollments/hold', \App\Http\Controllers\HoldEnrollmentsController::class);
Route::match(['post'], '/categories/lock', [\App\Http\Controllers\LockCategoriesController::class, 'lockCategories']);
Route::match(['post'], '/workorders/notify', [\App\Http\Controllers\NotifyWorkordersController::class, 'notifyWorkorders']);
Route::name('milestones.pin')->post('/milestones/pin', \App\Http\Controllers\PinMilestonesController::class);
Route::name('warehouses.reschedule')->post('/warehouses/reschedule', \App\Http\Controllers\RescheduleWarehousesController::class);
Route::match(['post'], '/itineraries/estimate', [\App\Http\Controllers\EstimateItinerariesController::class, 'estimateItineraries']);
Route::name('vendors.suspend')->post('/vendors/suspend', \App\Http\Controllers\SuspendVendorsController::class);
Route::prefix('carriers')->group(function () {
    Route::post('resume', \App\Http\Controllers\ResumeCarriersController::class);
});
Route::prefix('seasons')->group(function () {
    Route::post('transfer', \App\Http\Controllers\TransferSeasonsController::class);
});
Route::match(['post'], '/partners/create', [\App\Http\Controllers\CreatePartnersController::class, 'createPartners']);
Route::match(['post'], '/fleets/restore/{id}', [\App\Http\Controllers\RestoreFleetsController::class, 'restoreFleets'])->where('id', '.*');
Route::name('shipments.restore')->post('/shipments/restore', \App\Http\Controllers\RestoreShipmentsController::class);
Route::name('suppliers.detail')->post('/suppliers/detail', \App\Http\Controllers\DetailSuppliersController::class);
Route::match(['post'], '/deliveries/finalize', [\App\Http\Controllers\FinalizeDeliveriesController::class, 'finalizeDeliveries']);
Route::match(['post'], '/fulfillments/reassign', [\App\Http\Controllers\ReassignFulfillmentsController::class, 'reassignFulfillments']);
Route::match(['post'], '/transfers/publish', [\App\Http\Controllers\PublishTransfersController::class, 'publishTransfers']);
Route::match(['post'], '/tenants/close', [\App\Http\Controllers\CloseTenantsController::class, 'closeTenants']);
Route::controller(\App\Http\Controllers\UnlockAgreementsController::class)->group(function () {
    Route::post('/agreements/unlock', 'unlockAgreements');
});
Route::name('leads.split')->post('/leads/split', \App\Http\Controllers\SplitLeadsController::class);
Route::prefix('menus')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenMenusController::class);
});
Route::match(['post'], '/quotes/confirm', [\App\Http\Controllers\ConfirmQuotesController::class, 'confirmQuotes']);
Route::prefix('promotions')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendPromotionsController::class);
});
Route::controller(\App\Http\Controllers\ReopenDepositsController::class)->group(function () {
    Route::post('/deposits/reopen', 'reopenDeposits');
});
Route::prefix('expenses')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateExpensesController::class);
});
Route::prefix('invoices')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewInvoicesController::class);
});
Route::name('timesheets.reschedule')->post('/timesheets/reschedule', \App\Http\Controllers\RescheduleTimesheetsController::class);
Route::prefix('coupons')->group(function () {
    Route::post('schedule', \App\Http\Controllers\ScheduleCouponsController::class);
});
Route::match(['post'], '/orders/batch', [\App\Http\Controllers\BatchOrdersController::class, 'batchOrders']);
Route::match(['post'], '/orders/summarize', [\App\Http\Controllers\SummarizeOrdersController::class, 'summarizeOrders']);
Route::name('agreements.list')->post('/agreements/list', \App\Http\Controllers\ListAgreementsController::class);
Route::name('assets.reserve')->post('/assets/reserve', \App\Http\Controllers\ReserveAssetsController::class);
Route::match(['post'], '/transfers/show', [\App\Http\Controllers\ShowTransfersController::class, 'showTransfers']);
Route::prefix('donations')->group(function () {
    Route::post('pause', \App\Http\Controllers\PauseDonationsController::class);
});
Route::name('reviews.track')->post('/reviews/track', \App\Http\Controllers\TrackReviewsController::class);
Route::match(['post'], '/warehouses/settle', [\App\Http\Controllers\SettleWarehousesController::class, 'settleWarehouses']);
Route::name('guests.review')->post('/guests/review', \App\Http\Controllers\ReviewGuestsController::class);
Route::controller(\App\Http\Controllers\PauseBudgetsController::class)->group(function () {
    Route::post('/budgets/pause', 'pauseBudgets');
});
Route::name('transfers.prioritize')->post('/transfers/prioritize', \App\Http\Controllers\PrioritizeTransfersController::class);
Route::match(['post'], '/visits/assign', [\App\Http\Controllers\AssignVisitsController::class, 'assignVisits']);
Route::controller(\App\Http\Controllers\CancelInspectionsController::class)->group(function () {
    Route::post('/inspections/cancel', 'cancelInspections');
});
Route::match(['post'], '/clinics/pin', [\App\Http\Controllers\PinClinicsController::class, 'pinClinics']);
Route::match(['post'], '/products/plan', [\App\Http\Controllers\PlanProductsController::class, 'planProducts']);
Route::match(['post'], '/prices/rank', [\App\Http\Controllers\RankPricesController::class, 'rankPrices']);
Route::controller(\App\Http\Controllers\TallyTicketsController::class)->group(function () {
    Route::post('/tickets/tally', 'tallyTickets');
});
Route::prefix('purchases')->group(function () {
    Route::post('suspend', \App\Http\Controllers\SuspendPurchasesController::class);
});
Route::prefix('agreements')->group(function () {
    Route::post('reconcile', \App\Http\Controllers\ReconcileAgreementsController::class);
});
Route::name('units.review')->post('/units/review', \App\Http\Controllers\ReviewUnitsController::class);
Route::controller(\App\Http\Controllers\RankPackagesController::class)->group(function () {
    Route::post('/packages/rank', 'rankPackages');
});
Route::controller(\App\Http\Controllers\RankProgramsController::class)->group(function () {
    Route::post('/programs/rank', 'rankPrograms');
});
Route::prefix('venues')->group(function () {
    Route::post('show', \App\Http\Controllers\ShowVenuesController::class);
});
Route::controller(\App\Http\Controllers\RescheduleItinerariesController::class)->group(function () {
    Route::post('/itineraries/reschedule', 'rescheduleItineraries');
});
Route::prefix('facilities')->group(function () {
    Route::post('summarize', \App\Http\Controllers\SummarizeFacilitiesController::class);
});
Route::controller(\App\Http\Controllers\UnlockPackagesController::class)->group(function () {
    Route::post('/packages/unlock', 'unlockPackages');
});
Route::prefix('trainings')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockTrainingsController::class);
});
Route::name('estimates.submit')->post('/estimates/submit', \App\Http\Controllers\SubmitEstimatesController::class);
Route::match(['post'], '/shifts/pin', [\App\Http\Controllers\PinShiftsController::class, 'pinShifts']);
Route::name('packages.show')->post('/packages/show', \App\Http\Controllers\ShowPackagesController::class);
Route::name('prescriptions.reconcile')->post('/prescriptions/reconcile', \App\Http\Controllers\ReconcilePrescriptionsController::class);
Route::match(['post'], '/shipments/update', [\App\Http\Controllers\UpdateShipmentsController::class, 'updateShipments']);
Route::match(['post'], '/badges/extend', [\App\Http\Controllers\ExtendBadgesController::class, 'extendBadges']);
Route::prefix('transfers')->group(function () {
    Route::post('extend', \App\Http\Controllers\ExtendTransfersController::class);
});
Route::controller(\App\Http\Controllers\RescheduleDispatchesController::class)->group(function () {
    Route::post('/dispatches/reschedule', 'rescheduleDispatches');
});
Route::prefix('rewards')->group(function () {
    Route::post('rate', \App\Http\Controllers\RateRewardsController::class);
});
Route::name('coupons.batch')->post('/coupons/batch', \App\Http\Controllers\BatchCouponsController::class);
Route::match(['post'], '/stores/pause', [\App\Http\Controllers\PauseStoresController::class, 'pauseStores']);
Route::match(['post'], '/prices/split', [\App\Http\Controllers\SplitPricesController::class, 'splitPrices']);
Route::match(['post'], '/vendors/finalize', [\App\Http\Controllers\FinalizeVendorsController::class, 'finalizeVendors']);
Route::prefix('programs')->group(function () {
    Route::post('activate', \App\Http\Controllers\ActivateProgramsController::class);
});
Route::prefix('periods')->group(function () {
    Route::post('merge', \App\Http\Controllers\MergePeriodsController::class);
});
Route::name('rentals.lock')->post('/rentals/lock', \App\Http\Controllers\LockRentalsController::class);
Route::match(['post'], '/loans/schedule', [\App\Http\Controllers\ScheduleLoansController::class, 'scheduleLoans']);
Route::match(['post'], '/segments/cancel', [\App\Http\Controllers\CancelSegmentsController::class, 'cancelSegments']);
Route::name('contacts.estimate')->post('/contacts/estimate', \App\Http\Controllers\EstimateContactsController::class);
Route::match(['post'], '/invoices/extend', [\App\Http\Controllers\ExtendInvoicesController::class, 'extendInvoices']);
Route::match(['post'], '/fulfillments/pin/{id}', [\App\Http\Controllers\PinFulfillmentsController::class, 'pinFulfillments'])->where('id', '.*');
Route::controller(\App\Http\Controllers\ConfirmTeamsController::class)->group(function () {
    Route::post('/teams/confirm', 'confirmTeams');
});
Route::prefix('shifts')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignShiftsController::class);
});
Route::name('rentals.review')->post('/rentals/review', \App\Http\Controllers\ReviewRentalsController::class);
Route::prefix('periods')->group(function () {
    Route::post('submit', \App\Http\Controllers\SubmitPeriodsController::class);
});
Route::name('listings.reschedule')->post('/listings/reschedule', \App\Http\Controllers\RescheduleListingsController::class);
Route::prefix('pledges')->group(function () {
    Route::post('review', \App\Http\Controllers\ReviewPledgesController::class);
});
Route::controller(\App\Http\Controllers\TrackContractsController::class)->group(function () {
    Route::post('/contracts/track', 'trackContracts');
});
Route::name('seasons.duplicate')->post('/seasons/duplicate', \App\Http\Controllers\DuplicateSeasonsController::class);
Route::match(['post'], '/contracts/unlock', [\App\Http\Controllers\UnlockContractsController::class, 'unlockContracts']);
Route::prefix('drivers')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockDriversController::class);
});
Route::prefix('patients')->group(function () {
    Route::post('tally', \App\Http\Controllers\TallyPatientsController::class);
});
Route::prefix('tours')->group(function () {
    Route::post('publish', \App\Http\Controllers\PublishToursController::class);
});
Route::match(['post'], '/timesheets/prioritize', [\App\Http\Controllers\PrioritizeTimesheetsController::class, 'prioritizeTimesheets']);
Route::match(['post'], '/forecasts/price', [\App\Http\Controllers\PriceForecastsController::class, 'priceForecasts']);
Route::prefix('promotions')->group(function () {
    Route::post('lock', \App\Http\Controllers\LockPromotionsController::class);
});
Route::prefix('collections')->group(function () {
    Route::post('assign', \App\Http\Controllers\AssignCollectionsController::class);
});
Route::name('assets.transfer')->post('/assets/transfer', \App\Http\Controllers\TransferAssetsController::class);
Route::controller(\App\Http\Controllers\ActivateTimesheetsController::class)->group(function () {
    Route::post('/timesheets/activate', 'activateTimesheets');
});
Route::name('pledges.transfer')->post('/pledges/transfer', \App\Http\Controllers\TransferPledgesController::class);
Route::controller(\App\Http\Controllers\ConfirmPlansController::class)->group(function () {
    Route::post('/plans/confirm', 'confirmPlans');
});
Route::match(['post'], '/bookings/rate', [\App\Http\Controllers\RateBookingsController::class, 'rateBookings']);
Route::prefix('listings')->group(function () {
    Route::post('unlock', \App\Http\Controllers\UnlockListingsController::class);
});
Route::prefix('inspections')->group(function () {
    Route::post('rank', \App\Http\Controllers\RankInspectionsController::class);
});
Route::match(['post'], '/accounts/duplicate', [\App\Http\Controllers\DuplicateAccountsController::class, 'duplicateAccounts']);
Route::name('lessons.submit')->post('/lessons/submit', \App\Http\Controllers\SubmitLessonsController::class);
Route::prefix('contacts')->group(function () {
    Route::post('reopen', \App\Http\Controllers\ReopenContactsController::class);
});
Route::controller(\App\Http\Controllers\NotifyPledgesController::class)->group(function () {
    Route::post('/pledges/notify', 'notifyPledges');
});
Route::name('installments.review')->post('/installments/review', \App\Http\Controllers\ReviewInstallmentsController::class);
Route::controller(\App\Http\Controllers\DetailAgreementsController::class)->group(function () {
    Route::post('/agreements/detail', 'detailAgreements');
});
Route::name('budgets.rank')->post('/budgets/rank', \App\Http\Controllers\RankBudgetsController::class);
Route::name('rosters.publish')->post('/rosters/publish', \App\Http\Controllers\PublishRostersController::class);
Route::name('promotions.approve')->post('/promotions/approve', \App\Http\Controllers\ApprovePromotionsController::class);
Route::controller(\App\Http\Controllers\BatchRentalsController::class)->group(function () {
    Route::post('/rentals/batch', 'batchRentals');
});
Route::name('payments.approve')->post('/payments/approve', \App\Http\Controllers\ApprovePaymentsController::class);
Route::post('/deposits/lock/draft', [\App\Http\Controllers\LockDepositsController::class, 'storeDraft']);
Route::post('/projects/cancel/draft', [\App\Http\Controllers\CancelProjectsController::class, 'storeDraft']);
Route::post('/leases/split/draft', [\App\Http\Controllers\SplitLeasesController::class, 'storeDraft']);
Route::post('/branches/confirm/draft', [\App\Http\Controllers\ConfirmBranchesController::class, 'storeDraft']);
Route::post('/seasons/plan/draft', [\App\Http\Controllers\PlanSeasonsController::class, 'storeDraft']);
Route::post('/allocations/publish/draft', [\App\Http\Controllers\PublishAllocationsController::class, 'storeDraft']);
Route::post('/trips/unlock/draft', [\App\Http\Controllers\UnlockTripsController::class, 'storeDraft']);
Route::post('/locations/split/draft', [\App\Http\Controllers\SplitLocationsController::class, 'storeDraft']);
Route::post('/registrations/hold/draft', [\App\Http\Controllers\HoldRegistrationsController::class, 'storeDraft']);
Route::post('/campaigns/reopen/draft', [\App\Http\Controllers\ReopenCampaignsController::class, 'storeDraft']);
Route::post('/prices/pin/draft', [\App\Http\Controllers\PinPricesController::class, 'storeDraft']);
Route::post('/carts/reschedule/draft', [\App\Http\Controllers\RescheduleCartsController::class, 'storeDraft']);
Route::post('/portfolios/prioritize/draft', [\App\Http\Controllers\PrioritizePortfoliosController::class, 'storeDraft']);
Route::post('/articles/extend/draft', [\App\Http\Controllers\ExtendArticlesController::class, 'storeDraft']);
Route::post('/projects/create/draft', [\App\Http\Controllers\CreateProjectsController::class, 'storeDraft']);
Route::post('/articles/close/draft', [\App\Http\Controllers\CloseArticlesController::class, 'storeDraft']);
Route::post('/badges/close/draft', [\App\Http\Controllers\CloseBadgesController::class, 'storeDraft']);
Route::post('/leads/merge/draft', [\App\Http\Controllers\MergeLeadsController::class, 'storeDraft']);
Route::post('/loans/merge/draft', [\App\Http\Controllers\MergeLoansController::class, 'storeDraft']);
Route::post('/warranties/unlock/draft', [\App\Http\Controllers\UnlockWarrantiesController::class, 'storeDraft']);
Route::post('/payouts/merge/draft', [\App\Http\Controllers\MergePayoutsController::class, 'storeDraft']);
Route::post('/channels/settle/draft', [\App\Http\Controllers\SettleChannelsController::class, 'storeDraft']);
Route::post('/assets/reschedule/draft', [\App\Http\Controllers\RescheduleAssetsController::class, 'storeDraft']);
Route::post('/badges/tally/draft', [\App\Http\Controllers\TallyBadgesController::class, 'storeDraft']);
Route::post('/reviews/track/draft', [\App\Http\Controllers\TrackReviewsController::class, 'storeDraft']);
Route::post('/shipments/update/draft', [\App\Http\Controllers\UpdateShipmentsController::class, 'storeDraft']);
Route::post('/rewards/rate/draft', [\App\Http\Controllers\RateRewardsController::class, 'storeDraft']);
Route::post('/contacts/estimate/draft', [\App\Http\Controllers\EstimateContactsController::class, 'storeDraft']);
Route::post('/invoices/extend/draft', [\App\Http\Controllers\ExtendInvoicesController::class, 'storeDraft']);
Route::post('/pledges/review/draft', [\App\Http\Controllers\ReviewPledgesController::class, 'storeDraft']);
Route::post('/contracts/unlock/draft', [\App\Http\Controllers\UnlockContractsController::class, 'storeDraft']);
Route::post('/agreements/detail/draft', [\App\Http\Controllers\DetailAgreementsController::class, 'storeDraft']);
