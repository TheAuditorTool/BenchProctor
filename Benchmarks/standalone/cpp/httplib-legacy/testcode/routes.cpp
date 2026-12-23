#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

void price_kits(const httplib::Request &, httplib::Response &);
struct ListProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_suppliers(const httplib::Request &, httplib::Response &);
void register_update_devices(httplib::Server &);
struct ReconcileLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_tickets(const httplib::Request &, httplib::Response &);
struct CloseProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_pickups(httplib::Server &);
void submit_coupons(const httplib::Request &, httplib::Response &);
void register_assign_leases(httplib::Server &);
void rate_events(const httplib::Request &, httplib::Response &);
void register_rank_listings(httplib::Server &);
void lock_segments(const httplib::Request &, httplib::Response &);
void reschedule_rentals(const httplib::Request &, httplib::Response &);
void close_venues(const httplib::Request &, httplib::Response &);
void cancel_transfers(const httplib::Request &, httplib::Response &);
void show_projects(const httplib::Request &, httplib::Response &);
struct TransferAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_restore_rentals(httplib::Server &);
void transfer_rentals(const httplib::Request &, httplib::Response &);
void register_tally_units(httplib::Server &);
struct ReservePurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_loans(const httplib::Request &, httplib::Response &);
void resume_accounts(const httplib::Request &, httplib::Response &);
void close_locations(const httplib::Request &, httplib::Response &);
void activate_pickups(const httplib::Request &, httplib::Response &);
void list_agreements(const httplib::Request &, httplib::Response &);
void plan_facilities(const httplib::Request &, httplib::Response &);
void reopen_proposals(const httplib::Request &, httplib::Response &);
struct ExtendParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_balances(const httplib::Request &, httplib::Response &);
void split_grants(const httplib::Request &, httplib::Response &);
void archive_tours(const httplib::Request &, httplib::Response &);
void merge_batches(const httplib::Request &, httplib::Response &);
void register_prioritize_fleets(httplib::Server &);
struct EstimatePlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_pledges(httplib::Server &);
struct ShowUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_grants(const httplib::Request &, httplib::Response &);
void duplicate_collections(const httplib::Request &, httplib::Response &);
struct ResumeDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_prices(const httplib::Request &, httplib::Response &);
struct UpdateForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyPurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_prescriptions(const httplib::Request &, httplib::Response &);
void hold_programs(const httplib::Request &, httplib::Response &);
struct RescheduleTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_vehicles(const httplib::Request &, httplib::Response &);
void register_reconcile_facilities(httplib::Server &);
struct SuspendSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_listings(const httplib::Request &, httplib::Response &);
struct SummarizeCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_installments(const httplib::Request &, httplib::Response &);
void update_contracts(const httplib::Request &, httplib::Response &);
void register_reconcile_expenses(httplib::Server &);
struct ReopenBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_suspend_contacts(httplib::Server &);
void resume_periods(const httplib::Request &, httplib::Response &);
struct SubmitInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_agreements(const httplib::Request &, httplib::Response &);
struct DuplicateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_rentals(const httplib::Request &, httplib::Response &);
void archive_appointments(const httplib::Request &, httplib::Response &);
void register_schedule_contracts(httplib::Server &);
void notify_campaigns(const httplib::Request &, httplib::Response &);
struct SettleContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_receipts(const httplib::Request &, httplib::Response &);
void register_list_kits(httplib::Server &);
struct LockBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_trips(const httplib::Request &, httplib::Response &);
struct SplitTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_terms(httplib::Server &);
void activate_receipts(const httplib::Request &, httplib::Response &);
void extend_promotions(const httplib::Request &, httplib::Response &);
struct BatchAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApproveVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_rentals(const httplib::Request &, httplib::Response &);
void register_transfer_itineraries(httplib::Server &);
void update_coupons(const httplib::Request &, httplib::Response &);
void estimate_patients(const httplib::Request &, httplib::Response &);
void assign_seasons(const httplib::Request &, httplib::Response &);
void track_deposits(const httplib::Request &, httplib::Response &);
void register_update_quotes(httplib::Server &);
void archive_positions(const httplib::Request &, httplib::Response &);
struct FinalizePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RateSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_promotions(httplib::Server &);
void archive_tasks(const httplib::Request &, httplib::Response &);
struct TransferAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_suppliers(const httplib::Request &, httplib::Response &);
void track_drivers(const httplib::Request &, httplib::Response &);
void lock_invoices(const httplib::Request &, httplib::Response &);
void schedule_tenants(const httplib::Request &, httplib::Response &);
struct CloseBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_suppliers(const httplib::Request &, httplib::Response &);
void register_tally_payments(httplib::Server &);
void finalize_deliveries(const httplib::Request &, httplib::Response &);
struct MergeLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_agreements(httplib::Server &);
void reassign_assets(const httplib::Request &, httplib::Response &);
void reopen_addresses(const httplib::Request &, httplib::Response &);
void register_show_coupons(httplib::Server &);
void register_restore_milestones(httplib::Server &);
struct ExtendTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_trainings(const httplib::Request &, httplib::Response &);
struct FinalizeToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_facilities(const httplib::Request &, httplib::Response &);
void reassign_fulfillments(const httplib::Request &, httplib::Response &);
void finalize_products(const httplib::Request &, httplib::Response &);
void register_pause_deposits(httplib::Server &);
void rate_trainings(const httplib::Request &, httplib::Response &);
struct ResumeTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_pickups(httplib::Server &);
void register_review_partners(httplib::Server &);
void register_reserve_lots(httplib::Server &);
struct PublishProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_products(httplib::Server &);
void prioritize_pickups(const httplib::Request &, httplib::Response &);
struct ReassignCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_itineraries(const httplib::Request &, httplib::Response &);
void pause_teams(const httplib::Request &, httplib::Response &);
void tally_forecasts(const httplib::Request &, httplib::Response &);
struct DuplicatePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_teams(httplib::Server &);
void register_approve_dispatches(httplib::Server &);
void prioritize_accounts(const httplib::Request &, httplib::Response &);
struct ListBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_tenants(const httplib::Request &, httplib::Response &);
void finalize_kits(const httplib::Request &, httplib::Response &);
void register_pin_rentals(httplib::Server &);
void reassign_benefits(const httplib::Request &, httplib::Response &);
void cancel_categories(const httplib::Request &, httplib::Response &);
void register_cancel_customers(httplib::Server &);
struct ConfirmPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_kits(httplib::Server &);
struct TrackPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApprovePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_patients(const httplib::Request &, httplib::Response &);
void register_schedule_kits(httplib::Server &);
void detail_inspections(const httplib::Request &, httplib::Response &);
struct PinLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_channels(const httplib::Request &, httplib::Response &);
void merge_orders(const httplib::Request &, httplib::Response &);
void hold_prices(const httplib::Request &, httplib::Response &);
struct UpdateTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_bookings(const httplib::Request &, httplib::Response &);
struct PublishEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_quotes(const httplib::Request &, httplib::Response &);
void summarize_locations(const httplib::Request &, httplib::Response &);
void review_receipts(const httplib::Request &, httplib::Response &);
struct RankVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_lessons(const httplib::Request &, httplib::Response &);
void archive_leases(const httplib::Request &, httplib::Response &);
void show_periods(const httplib::Request &, httplib::Response &);
void submit_reservations(const httplib::Request &, httplib::Response &);
struct SplitRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_trips(const httplib::Request &, httplib::Response &);
void transfer_coupons(const httplib::Request &, httplib::Response &);
void assign_products(const httplib::Request &, httplib::Response &);
void close_jobs(const httplib::Request &, httplib::Response &);
void suspend_jobs(const httplib::Request &, httplib::Response &);
void approve_payouts(const httplib::Request &, httplib::Response &);
void reconcile_workorders(const httplib::Request &, httplib::Response &);
struct FinalizeMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_shifts(const httplib::Request &, httplib::Response &);
void archive_venues(const httplib::Request &, httplib::Response &);
void register_reschedule_departments(httplib::Server &);
struct ReopenCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_prices(const httplib::Request &, httplib::Response &);
struct ReservePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_inspections(httplib::Server &);
void register_settle_assets(httplib::Server &);
void transfer_forecasts(const httplib::Request &, httplib::Response &);
struct UnlockPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_trips(const httplib::Request &, httplib::Response &);
void register_notify_rosters(httplib::Server &);
void reserve_tenants(const httplib::Request &, httplib::Response &);
struct ConfirmTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_agreements(const httplib::Request &, httplib::Response &);
struct TallyFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_parcels(const httplib::Request &, httplib::Response &);
void register_reschedule_visits(httplib::Server &);
struct ReopenPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivateTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_shifts(const httplib::Request &, httplib::Response &);
struct TrackDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_patients(httplib::Server &);
struct CloseShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_timesheets(httplib::Server &);
void confirm_proposals(const httplib::Request &, httplib::Response &);
void pin_registrations(const httplib::Request &, httplib::Response &);
struct ReservePortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_pledges(const httplib::Request &, httplib::Response &);
void settle_listings(const httplib::Request &, httplib::Response &);
struct TransferCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_rosters(httplib::Server &);
void summarize_menus(const httplib::Request &, httplib::Response &);
struct LockQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_jobs(const httplib::Request &, httplib::Response &);
void transfer_campaigns(const httplib::Request &, httplib::Response &);
void finalize_allocations(const httplib::Request &, httplib::Response &);
void register_submit_memberships(httplib::Server &);
struct CloseLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_tours(const httplib::Request &, httplib::Response &);
void reserve_payments(const httplib::Request &, httplib::Response &);
void register_split_programs(httplib::Server &);
void register_track_workorders(httplib::Server &);
void archive_agreements(const httplib::Request &, httplib::Response &);
void register_create_patients(httplib::Server &);
void prioritize_stores(const httplib::Request &, httplib::Response &);
void register_submit_tenants(httplib::Server &);
void suspend_vendors(const httplib::Request &, httplib::Response &);
void register_list_accounts(httplib::Server &);
void activate_leads(const httplib::Request &, httplib::Response &);
void register_publish_subscriptions(httplib::Server &);
struct PublishClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reconcile_milestones(httplib::Server &);
struct ArchivePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_teams(httplib::Server &);
void finalize_drivers(const httplib::Request &, httplib::Response &);
void register_track_payments(httplib::Server &);
void register_price_parcels(httplib::Server &);
void notify_shifts(const httplib::Request &, httplib::Response &);
void register_update_credits(httplib::Server &);
void register_suspend_warehouses(httplib::Server &);
struct RescheduleRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_wishlists(httplib::Server &);
struct RankMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_ratings(httplib::Server &);
void register_reschedule_warranties(httplib::Server &);
void finalize_promotions(const httplib::Request &, httplib::Response &);
struct SuspendLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_discounts(const httplib::Request &, httplib::Response &);
struct CancelShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_proposals(const httplib::Request &, httplib::Response &);
void rank_deliveries(const httplib::Request &, httplib::Response &);
void register_assign_coupons(httplib::Server &);
void price_reservations(const httplib::Request &, httplib::Response &);
void transfer_timesheets(const httplib::Request &, httplib::Response &);
void rate_quotes(const httplib::Request &, httplib::Response &);
struct PriceRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_vouchers(const httplib::Request &, httplib::Response &);
void notify_carriers(const httplib::Request &, httplib::Response &);
void register_price_programs(httplib::Server &);
struct FinalizeReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_enrollments(httplib::Server &);
void confirm_itineraries(const httplib::Request &, httplib::Response &);
struct FinalizeCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_shipments(httplib::Server &);
struct EstimateGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_plans(const httplib::Request &, httplib::Response &);
void prioritize_periods(const httplib::Request &, httplib::Response &);
struct ReassignMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_deliveries(const httplib::Request &, httplib::Response &);
struct PlanVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_vouchers(const httplib::Request &, httplib::Response &);
void extend_coupons(const httplib::Request &, httplib::Response &);
struct ReconcileChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_loans(const httplib::Request &, httplib::Response &);
struct FinalizeStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_trainings(const httplib::Request &, httplib::Response &);
struct PinExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_quotes(const httplib::Request &, httplib::Response &);
void notify_vouchers(const httplib::Request &, httplib::Response &);
void reserve_listings(const httplib::Request &, httplib::Response &);
struct MergeCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_tasks(const httplib::Request &, httplib::Response &);
void register_archive_parcels(httplib::Server &);
void register_settle_visits(httplib::Server &);
void resume_departments(const httplib::Request &, httplib::Response &);
void register_show_locations(httplib::Server &);
struct RestorePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_programs(const httplib::Request &, httplib::Response &);
void register_review_accounts(httplib::Server &);
struct ExtendReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_carts(const httplib::Request &, httplib::Response &);
void register_prioritize_prices(httplib::Server &);
void register_submit_seasons(httplib::Server &);
struct DetailUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_grants(const httplib::Request &, httplib::Response &);
struct CloseQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_customers(const httplib::Request &, httplib::Response &);
void duplicate_venues(const httplib::Request &, httplib::Response &);
void show_guests(const httplib::Request &, httplib::Response &);
struct TransferSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_inspections(httplib::Server &);
void merge_allocations(const httplib::Request &, httplib::Response &);
void plan_ratings(const httplib::Request &, httplib::Response &);
struct ReassignForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_tenants(const httplib::Request &, httplib::Response &);
void batch_shipments(const httplib::Request &, httplib::Response &);
void hold_stores(const httplib::Request &, httplib::Response &);
struct PinBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_articles(httplib::Server &);
void archive_batches(const httplib::Request &, httplib::Response &);
void split_devices(const httplib::Request &, httplib::Response &);
void register_list_tours(httplib::Server &);
void register_settle_devices(httplib::Server &);
void register_reschedule_tasks(httplib::Server &);
void pause_vouchers(const httplib::Request &, httplib::Response &);
void submit_badges(const httplib::Request &, httplib::Response &);
void register_estimate_portfolios(httplib::Server &);
void finalize_departments(const httplib::Request &, httplib::Response &);
void register_reassign_estimates(httplib::Server &);
void transfer_leads(const httplib::Request &, httplib::Response &);
void review_appointments(const httplib::Request &, httplib::Response &);
void register_summarize_vouchers(httplib::Server &);
void register_reserve_balances(httplib::Server &);
struct ExtendEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_inspections(const httplib::Request &, httplib::Response &);
struct ReassignInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_merge_proposals(httplib::Server &);
void pin_credits(const httplib::Request &, httplib::Response &);
void transfer_kits(const httplib::Request &, httplib::Response &);
struct PriceArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_quotes(const httplib::Request &, httplib::Response &);
void hold_reservations(const httplib::Request &, httplib::Response &);
void schedule_donations(const httplib::Request &, httplib::Response &);
struct ActivateClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_contracts(const httplib::Request &, httplib::Response &);
void duplicate_fulfillments(const httplib::Request &, httplib::Response &);
void list_returns(const httplib::Request &, httplib::Response &);
struct PrioritizeChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_partners(httplib::Server &);
void resume_events(const httplib::Request &, httplib::Response &);
void reschedule_drivers(const httplib::Request &, httplib::Response &);
void pause_subscriptions(const httplib::Request &, httplib::Response &);
void schedule_lessons(const httplib::Request &, httplib::Response &);
void schedule_allocations(const httplib::Request &, httplib::Response &);
void activate_rentals(const httplib::Request &, httplib::Response &);
void register_plan_periods(httplib::Server &);
struct TransferCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_invoices(const httplib::Request &, httplib::Response &);
void approve_campaigns(const httplib::Request &, httplib::Response &);
void create_segments(const httplib::Request &, httplib::Response &);
void review_fulfillments(const httplib::Request &, httplib::Response &);
void register_activate_drivers(httplib::Server &);
void pin_trips(const httplib::Request &, httplib::Response &);
void pause_receipts(const httplib::Request &, httplib::Response &);
void register_suspend_timesheets(httplib::Server &);
void resume_discounts(const httplib::Request &, httplib::Response &);
void register_duplicate_devices(httplib::Server &);
struct CloseBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_units(httplib::Server &);
struct ReopenProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ScheduleVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_menus(const httplib::Request &, httplib::Response &);
struct RankReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_loans(const httplib::Request &, httplib::Response &);
void restore_jobs(const httplib::Request &, httplib::Response &);
void detail_visits(const httplib::Request &, httplib::Response &);
struct SummarizeInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_bookings(const httplib::Request &, httplib::Response &);
void confirm_wishlists(const httplib::Request &, httplib::Response &);
void track_badges(const httplib::Request &, httplib::Response &);
struct RateReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_coupons(const httplib::Request &, httplib::Response &);
void resume_listings(const httplib::Request &, httplib::Response &);
struct RestoreSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_resume_drivers(httplib::Server &);
void schedule_estimates(const httplib::Request &, httplib::Response &);
struct ApprovePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_assets(const httplib::Request &, httplib::Response &);
void register_hold_refunds(httplib::Server &);
void register_prioritize_deliveries(httplib::Server &);
void reschedule_channels(const httplib::Request &, httplib::Response &);
struct NotifyLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_estimates(httplib::Server &);
void register_price_shifts(httplib::Server &);
void summarize_assets(const httplib::Request &, httplib::Response &);
void resume_programs(const httplib::Request &, httplib::Response &);
struct RescheduleRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_promotions(httplib::Server &);
struct CloseTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_teams(const httplib::Request &, httplib::Response &);
void reassign_orders(const httplib::Request &, httplib::Response &);
void register_close_terms(httplib::Server &);
struct ReviewTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_quotes(const httplib::Request &, httplib::Response &);
void batch_returns(const httplib::Request &, httplib::Response &);
struct PauseLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_courses(const httplib::Request &, httplib::Response &);
void estimate_units(const httplib::Request &, httplib::Response &);
struct FinalizeProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_lessons(const httplib::Request &, httplib::Response &);
void track_departments(const httplib::Request &, httplib::Response &);
void track_allocations(const httplib::Request &, httplib::Response &);
void register_rate_loans(httplib::Server &);
void approve_registrations(const httplib::Request &, httplib::Response &);
void finalize_tasks(const httplib::Request &, httplib::Response &);
struct SubmitItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_leases(const httplib::Request &, httplib::Response &);
struct MergeTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_deliveries(httplib::Server &);
struct ActivatePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_tickets(httplib::Server &);
struct PauseFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_reviews(httplib::Server &);
void schedule_batches(const httplib::Request &, httplib::Response &);
void archive_seasons(const httplib::Request &, httplib::Response &);
void batch_benefits(const httplib::Request &, httplib::Response &);
void approve_jobs(const httplib::Request &, httplib::Response &);
void create_programs(const httplib::Request &, httplib::Response &);
void create_forecasts(const httplib::Request &, httplib::Response &);
void pin_balances(const httplib::Request &, httplib::Response &);
struct CancelCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_reservations(httplib::Server &);
void unlock_registrations(const httplib::Request &, httplib::Response &);
void extend_contacts(const httplib::Request &, httplib::Response &);
void register_reassign_menus(httplib::Server &);
void pause_accounts(const httplib::Request &, httplib::Response &);
void schedule_installments(const httplib::Request &, httplib::Response &);
struct UpdateKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_carriers(const httplib::Request &, httplib::Response &);
void register_submit_tours(httplib::Server &);
struct FinalizeSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_fleets(const httplib::Request &, httplib::Response &);
void publish_vehicles(const httplib::Request &, httplib::Response &);
void pause_dispatches(const httplib::Request &, httplib::Response &);
struct SettleWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_suppliers(httplib::Server &);
struct SettleTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_patients(const httplib::Request &, httplib::Response &);
void register_restore_branches(httplib::Server &);
struct RescheduleForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_dispatches(httplib::Server &);
void register_reassign_rentals(httplib::Server &);
void register_show_bookings(httplib::Server &);
void cancel_venues(const httplib::Request &, httplib::Response &);
void finalize_purchases(const httplib::Request &, httplib::Response &);
struct ListInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivateDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_leases(httplib::Server &);
void cancel_devices(const httplib::Request &, httplib::Response &);
void confirm_forecasts(const httplib::Request &, httplib::Response &);
void extend_purchases(const httplib::Request &, httplib::Response &);
void estimate_vouchers(const httplib::Request &, httplib::Response &);
void register_duplicate_forecasts(httplib::Server &);
void activate_appointments(const httplib::Request &, httplib::Response &);
void register_close_timesheets(httplib::Server &);
void lock_batches(const httplib::Request &, httplib::Response &);
void resume_deposits(const httplib::Request &, httplib::Response &);
void pause_products(const httplib::Request &, httplib::Response &);
void settle_pledges(const httplib::Request &, httplib::Response &);
void batch_grants(const httplib::Request &, httplib::Response &);
void cancel_parcels(const httplib::Request &, httplib::Response &);
void prioritize_subscriptions(const httplib::Request &, httplib::Response &);
void register_pin_segments(httplib::Server &);
void reopen_campaigns(const httplib::Request &, httplib::Response &);
struct ConfirmJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_assets(const httplib::Request &, httplib::Response &);
void register_reserve_refunds(httplib::Server &);
struct DetailAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_milestones(httplib::Server &);
void register_estimate_products(httplib::Server &);
void show_plans(const httplib::Request &, httplib::Response &);
void show_kits(const httplib::Request &, httplib::Response &);
void assign_carts(const httplib::Request &, httplib::Response &);
struct CreateArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_payouts(httplib::Server &);
void duplicate_leases(const httplib::Request &, httplib::Response &);
void register_rank_lessons(httplib::Server &);
void estimate_quotes(const httplib::Request &, httplib::Response &);
struct SuspendInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_estimates(httplib::Server &);
void batch_fleets(const httplib::Request &, httplib::Response &);
void archive_carriers(const httplib::Request &, httplib::Response &);
void unlock_categories(const httplib::Request &, httplib::Response &);
void register_cancel_carts(httplib::Server &);
struct PrioritizeCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_credits(const httplib::Request &, httplib::Response &);
struct PriceCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_categories(const httplib::Request &, httplib::Response &);
void create_suppliers(const httplib::Request &, httplib::Response &);
struct PublishContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_listings(httplib::Server &);
void register_activate_branches(httplib::Server &);
void register_split_discounts(httplib::Server &);
struct RankFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_courses(const httplib::Request &, httplib::Response &);
struct PublishWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_tickets(const httplib::Request &, httplib::Response &);
void register_list_jobs(httplib::Server &);
void rate_contracts(const httplib::Request &, httplib::Response &);
void register_pin_menus(httplib::Server &);
void register_track_fulfillments(httplib::Server &);
void settle_contracts(const httplib::Request &, httplib::Response &);
void register_notify_stores(httplib::Server &);
void unlock_warranties(const httplib::Request &, httplib::Response &);
struct PlanPurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_jobs(const httplib::Request &, httplib::Response &);
void submit_carts(const httplib::Request &, httplib::Response &);
void register_lock_facilities(httplib::Server &);
struct ListEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_appointments(const httplib::Request &, httplib::Response &);
void reschedule_categories(const httplib::Request &, httplib::Response &);
struct TrackEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_fulfillments(const httplib::Request &, httplib::Response &);
void track_claims(const httplib::Request &, httplib::Response &);
void track_periods(const httplib::Request &, httplib::Response &);
struct SettleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TrackBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_locations(const httplib::Request &, httplib::Response &);
void tally_rentals(const httplib::Request &, httplib::Response &);
void confirm_departments(const httplib::Request &, httplib::Response &);
void register_summarize_donations(httplib::Server &);
void plan_parcels(const httplib::Request &, httplib::Response &);
void register_schedule_packages(httplib::Server &);
void register_unlock_expenses(httplib::Server &);
struct PrioritizeLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_milestones(const httplib::Request &, httplib::Response &);
struct ArchiveWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_coupons(const httplib::Request &, httplib::Response &);
void create_prices(const httplib::Request &, httplib::Response &);
void rate_guests(const httplib::Request &, httplib::Response &);
void register_review_menus(httplib::Server &);
void archive_periods(const httplib::Request &, httplib::Response &);
void reserve_parcels(const httplib::Request &, httplib::Response &);
void register_close_installments(httplib::Server &);
void reserve_milestones(const httplib::Request &, httplib::Response &);
void price_lessons(const httplib::Request &, httplib::Response &);
struct AssignLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_contracts(httplib::Server &);
struct ExtendAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_promotions(const httplib::Request &, httplib::Response &);
void pause_rewards(const httplib::Request &, httplib::Response &);
void estimate_listings(const httplib::Request &, httplib::Response &);
void reserve_itineraries(const httplib::Request &, httplib::Response &);
struct ReopenPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_reservations(const httplib::Request &, httplib::Response &);
struct RankInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_estimates(const httplib::Request &, httplib::Response &);
void hold_suppliers(const httplib::Request &, httplib::Response &);
void register_rank_carts(httplib::Server &);
void activate_workorders(const httplib::Request &, httplib::Response &);
void unlock_payments(const httplib::Request &, httplib::Response &);
struct TrackGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_vehicles(const httplib::Request &, httplib::Response &);
void assign_courses(const httplib::Request &, httplib::Response &);
void unlock_devices(const httplib::Request &, httplib::Response &);
struct NotifyJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_receipts(httplib::Server &);
void register_merge_subscriptions(httplib::Server &);
void hold_surveys(const httplib::Request &, httplib::Response &);
void register_assign_donations(httplib::Server &);
void show_quotes(const httplib::Request &, httplib::Response &);
void activate_surveys(const httplib::Request &, httplib::Response &);
void resume_surveys(const httplib::Request &, httplib::Response &);
void track_leads(const httplib::Request &, httplib::Response &);
void register_settle_seasons(httplib::Server &);
void schedule_categories(const httplib::Request &, httplib::Response &);
void price_vouchers(const httplib::Request &, httplib::Response &);
void submit_loans(const httplib::Request &, httplib::Response &);
void assign_contracts(const httplib::Request &, httplib::Response &);
void register_cancel_positions(httplib::Server &);
void estimate_inspections(const httplib::Request &, httplib::Response &);
struct ReserveCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_promotions(httplib::Server &);
struct NotifyDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_installments(const httplib::Request &, httplib::Response &);
void suspend_reviews(const httplib::Request &, httplib::Response &);
void archive_rentals(const httplib::Request &, httplib::Response &);
void transfer_rewards(const httplib::Request &, httplib::Response &);
struct SuspendVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_orders(httplib::Server &);
struct ShowDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_contacts(const httplib::Request &, httplib::Response &);
struct DuplicateVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_stores(const httplib::Request &, httplib::Response &);
void register_close_promotions(httplib::Server &);
struct PriceInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_grants(const httplib::Request &, httplib::Response &);
void suspend_categories(const httplib::Request &, httplib::Response &);
void register_detail_channels(httplib::Server &);
void rank_plans(const httplib::Request &, httplib::Response &);
struct TransferInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_shifts(const httplib::Request &, httplib::Response &);
void pin_channels(const httplib::Request &, httplib::Response &);
struct CreateRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_carts(const httplib::Request &, httplib::Response &);
void register_archive_expenses(httplib::Server &);
void reconcile_loans(const httplib::Request &, httplib::Response &);
struct ListReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_purchases(const httplib::Request &, httplib::Response &);
void show_discounts(const httplib::Request &, httplib::Response &);
void summarize_carts(const httplib::Request &, httplib::Response &);
void register_unlock_carriers(httplib::Server &);
void register_rank_reviews(httplib::Server &);
struct ReconcileVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_teams(const httplib::Request &, httplib::Response &);
void register_transfer_warranties(httplib::Server &);
void register_batch_periods(httplib::Server &);
void track_programs(const httplib::Request &, httplib::Response &);
struct ListDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_balances(const httplib::Request &, httplib::Response &);
void transfer_addresses(const httplib::Request &, httplib::Response &);
struct PriceSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_menus(const httplib::Request &, httplib::Response &);
struct LockRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_bids(httplib::Server &);
void register_reassign_tasks(httplib::Server &);
void register_merge_products(httplib::Server &);
void rank_deposits(const httplib::Request &, httplib::Response &);
void register_archive_inspections(httplib::Server &);
void list_clinics(const httplib::Request &, httplib::Response &);
struct SummarizeBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_tasks(const httplib::Request &, httplib::Response &);
void register_hold_quotes(httplib::Server &);
void register_tally_coupons(httplib::Server &);
void register_merge_donations(httplib::Server &);
void register_reconcile_claims(httplib::Server &);
void review_tickets(const httplib::Request &, httplib::Response &);
void review_transfers(const httplib::Request &, httplib::Response &);
void close_estimates(const httplib::Request &, httplib::Response &);
struct DetailCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_visits(const httplib::Request &, httplib::Response &);
void register_update_channels(httplib::Server &);
struct ScheduleFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_terms(const httplib::Request &, httplib::Response &);
void pin_orders(const httplib::Request &, httplib::Response &);
void rate_segments(const httplib::Request &, httplib::Response &);
void suspend_listings(const httplib::Request &, httplib::Response &);
struct PrioritizeContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_carts(const httplib::Request &, httplib::Response &);
struct BatchPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_itineraries(httplib::Server &);
void register_settle_segments(httplib::Server &);
void extend_listings(const httplib::Request &, httplib::Response &);
void review_carts(const httplib::Request &, httplib::Response &);
struct ReviewPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_branches(const httplib::Request &, httplib::Response &);
struct PauseParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_tickets(httplib::Server &);
void transfer_reservations(const httplib::Request &, httplib::Response &);
struct ConfirmDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_tickets(const httplib::Request &, httplib::Response &);
void register_lock_lots(httplib::Server &);
void list_forecasts(const httplib::Request &, httplib::Response &);
void price_guests(const httplib::Request &, httplib::Response &);
void register_track_proposals(httplib::Server &);
void schedule_positions(const httplib::Request &, httplib::Response &);
struct ReserveAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchivePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_menus(httplib::Server &);
struct AssignPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_customers(const httplib::Request &, httplib::Response &);
struct TransferDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_devices(httplib::Server &);
struct DuplicateChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_ratings(const httplib::Request &, httplib::Response &);
void split_prices(const httplib::Request &, httplib::Response &);
struct SummarizeStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_segments(httplib::Server &);
void extend_warehouses(const httplib::Request &, httplib::Response &);
void unlock_products(const httplib::Request &, httplib::Response &);
void hold_warranties(const httplib::Request &, httplib::Response &);
void register_plan_channels(httplib::Server &);
void register_track_warranties(httplib::Server &);
void register_cancel_benefits(httplib::Server &);
struct DetailWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_loans(const httplib::Request &, httplib::Response &);
void finalize_packages(const httplib::Request &, httplib::Response &);
void reserve_fleets(const httplib::Request &, httplib::Response &);
void publish_seasons(const httplib::Request &, httplib::Response &);
void reopen_lessons(const httplib::Request &, httplib::Response &);
void hold_warehouses(const httplib::Request &, httplib::Response &);
struct DetailCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_proposals(const httplib::Request &, httplib::Response &);
struct EstimateShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApprovePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_bookings(const httplib::Request &, httplib::Response &);
void unlock_trainings(const httplib::Request &, httplib::Response &);
void submit_packages(const httplib::Request &, httplib::Response &);
struct MergeReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_quotes(const httplib::Request &, httplib::Response &);
void plan_timesheets(const httplib::Request &, httplib::Response &);
void reassign_wishlists(const httplib::Request &, httplib::Response &);
void reschedule_reviews(const httplib::Request &, httplib::Response &);
void register_activate_parcels(httplib::Server &);
void lock_appointments(const httplib::Request &, httplib::Response &);
void notify_promotions(const httplib::Request &, httplib::Response &);
void update_lessons(const httplib::Request &, httplib::Response &);
void finalize_enrollments(const httplib::Request &, httplib::Response &);
void tally_partners(const httplib::Request &, httplib::Response &);
void register_transfer_carts(httplib::Server &);
struct NotifyEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_proposals(httplib::Server &);
struct ReconcileContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_expenses(const httplib::Request &, httplib::Response &);
void cancel_clinics(const httplib::Request &, httplib::Response &);
void extend_categories(const httplib::Request &, httplib::Response &);
struct DetailProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_vehicles(httplib::Server &);
void reconcile_bids(const httplib::Request &, httplib::Response &);
void merge_reviews(const httplib::Request &, httplib::Response &);
void activate_grants(const httplib::Request &, httplib::Response &);
void create_portfolios(const httplib::Request &, httplib::Response &);
struct PricePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_orders(const httplib::Request &, httplib::Response &);
void hold_units(const httplib::Request &, httplib::Response &);
void price_balances(const httplib::Request &, httplib::Response &);
struct PublishPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_campaigns(const httplib::Request &, httplib::Response &);
struct ReservePlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_tenants(const httplib::Request &, httplib::Response &);
void unlock_collections(const httplib::Request &, httplib::Response &);
void register_close_tickets(httplib::Server &);
struct TransferLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_ratings(const httplib::Request &, httplib::Response &);
void prioritize_allocations(const httplib::Request &, httplib::Response &);
struct ActivateClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_itineraries(const httplib::Request &, httplib::Response &);
void register_reconcile_deposits(httplib::Server &);
struct ShowFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_purchases(const httplib::Request &, httplib::Response &);
void update_terms(const httplib::Request &, httplib::Response &);
void register_rate_addresses(httplib::Server &);
void resume_reservations(const httplib::Request &, httplib::Response &);
void register_split_visits(httplib::Server &);
void merge_leads(const httplib::Request &, httplib::Response &);
struct ActivatePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApprovePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_plans(const httplib::Request &, httplib::Response &);
void restore_dispatches(const httplib::Request &, httplib::Response &);
void register_review_suppliers(httplib::Server &);
struct SummarizeKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_lessons(const httplib::Request &, httplib::Response &);
void rate_locations(const httplib::Request &, httplib::Response &);
void register_review_orders(httplib::Server &);
void register_list_milestones(httplib::Server &);
struct SuspendDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_leads(const httplib::Request &, httplib::Response &);
void duplicate_deliveries(const httplib::Request &, httplib::Response &);
void register_rate_suppliers(httplib::Server &);
void reserve_forecasts(const httplib::Request &, httplib::Response &);
void lock_deliveries(const httplib::Request &, httplib::Response &);
void lock_trainings(const httplib::Request &, httplib::Response &);
void register_duplicate_payments(httplib::Server &);
void merge_jobs(const httplib::Request &, httplib::Response &);
void register_schedule_tasks(httplib::Server &);
void summarize_proposals(const httplib::Request &, httplib::Response &);
void register_confirm_stores(httplib::Server &);
void settle_registrations(const httplib::Request &, httplib::Response &);
struct ReviewLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_locations(httplib::Server &);
void cancel_expenses(const httplib::Request &, httplib::Response &);
void pause_appointments(const httplib::Request &, httplib::Response &);
void hold_purchases(const httplib::Request &, httplib::Response &);
void register_prioritize_guests(httplib::Server &);
void hold_carts(const httplib::Request &, httplib::Response &);
void tally_projects(const httplib::Request &, httplib::Response &);
struct SplitAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_subscriptions(httplib::Server &);
struct SuspendAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_reservations(httplib::Server &);
struct NotifyQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_events(const httplib::Request &, httplib::Response &);
struct SettlePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_categories(httplib::Server &);
struct AssignClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_installments(const httplib::Request &, httplib::Response &);
void suspend_promotions(const httplib::Request &, httplib::Response &);
void prioritize_vouchers(const httplib::Request &, httplib::Response &);
struct CancelCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_memberships(const httplib::Request &, httplib::Response &);
void settle_packages(const httplib::Request &, httplib::Response &);
void cancel_deliveries(const httplib::Request &, httplib::Response &);
void reschedule_bookings(const httplib::Request &, httplib::Response &);
struct PublishTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_payouts(const httplib::Request &, httplib::Response &);
void notify_installments(const httplib::Request &, httplib::Response &);
struct ScheduleToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_leads(const httplib::Request &, httplib::Response &);
void list_facilities(const httplib::Request &, httplib::Response &);
void register_pause_patients(httplib::Server &);
struct MergeAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_promotions(const httplib::Request &, httplib::Response &);
void settle_guests(const httplib::Request &, httplib::Response &);
struct RankAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_rosters(httplib::Server &);
void submit_accounts(const httplib::Request &, httplib::Response &);
void tally_agreements(const httplib::Request &, httplib::Response &);
struct CloseEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_fulfillments(httplib::Server &);
void suspend_lessons(const httplib::Request &, httplib::Response &);
void register_restore_carriers(httplib::Server &);
void estimate_grants(const httplib::Request &, httplib::Response &);
void resume_claims(const httplib::Request &, httplib::Response &);
void register_resume_categories(httplib::Server &);
void detail_vouchers(const httplib::Request &, httplib::Response &);
struct UnlockLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_restore_prescriptions(httplib::Server &);
void register_archive_reviews(httplib::Server &);
void register_submit_batches(httplib::Server &);
struct SettleBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_payments(const httplib::Request &, httplib::Response &);
struct SubmitTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_warehouses(const httplib::Request &, httplib::Response &);
struct RateBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_reservations(httplib::Server &);
void activate_segments(const httplib::Request &, httplib::Response &);
void register_detail_contracts(httplib::Server &);
void create_departments(const httplib::Request &, httplib::Response &);
void summarize_plans(const httplib::Request &, httplib::Response &);
void register_rank_menus(httplib::Server &);
void hold_forecasts(const httplib::Request &, httplib::Response &);
void register_duplicate_tours(httplib::Server &);
void merge_grants(const httplib::Request &, httplib::Response &);
void approve_agreements(const httplib::Request &, httplib::Response &);
struct BatchListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_leases(const httplib::Request &, httplib::Response &);
void reschedule_plans(const httplib::Request &, httplib::Response &);
void settle_transfers(const httplib::Request &, httplib::Response &);
void register_rate_categories(httplib::Server &);
void register_archive_contracts(httplib::Server &);
void submit_tasks(const httplib::Request &, httplib::Response &);
void submit_transfers(const httplib::Request &, httplib::Response &);
struct RankPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_payouts(const httplib::Request &, httplib::Response &);
void lock_purchases(const httplib::Request &, httplib::Response &);
void extend_plans(const httplib::Request &, httplib::Response &);
void register_pin_drivers(httplib::Server &);
struct MergeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_contacts(const httplib::Request &, httplib::Response &);
struct MergeParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_tasks(const httplib::Request &, httplib::Response &);
struct PlanClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_subscriptions(const httplib::Request &, httplib::Response &);
void cancel_itineraries(const httplib::Request &, httplib::Response &);
void split_orders(const httplib::Request &, httplib::Response &);
void register_suspend_invoices(httplib::Server &);
struct HoldTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_campaigns(httplib::Server &);
struct AssignArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_stores(const httplib::Request &, httplib::Response &);
struct UpdateWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_categories(const httplib::Request &, httplib::Response &);
struct UnlockArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_venues(const httplib::Request &, httplib::Response &);
void assign_menus(const httplib::Request &, httplib::Response &);
void register_prioritize_claims(httplib::Server &);
struct TallyTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_assets(const httplib::Request &, httplib::Response &);
void resume_deliveries(const httplib::Request &, httplib::Response &);
struct LockVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_reservations(httplib::Server &);
void update_prescriptions(const httplib::Request &, httplib::Response &);
struct PauseSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_shifts(const httplib::Request &, httplib::Response &);
struct SettlePortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_channels(const httplib::Request &, httplib::Response &);
void prioritize_tenants(const httplib::Request &, httplib::Response &);
void price_benefits(const httplib::Request &, httplib::Response &);
struct ReserveCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_leases(httplib::Server &);
struct LockAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_deliveries(const httplib::Request &, httplib::Response &);
void reassign_registrations(const httplib::Request &, httplib::Response &);
struct TrackRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_carts(httplib::Server &);
void archive_categories(const httplib::Request &, httplib::Response &);
void list_pledges(const httplib::Request &, httplib::Response &);
void register_notify_forecasts(httplib::Server &);
void extend_forecasts(const httplib::Request &, httplib::Response &);
void detail_listings(const httplib::Request &, httplib::Response &);
struct ReopenVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_appointments(const httplib::Request &, httplib::Response &);
void register_notify_rentals(httplib::Server &);
void register_create_bookings(httplib::Server &);
void register_extend_venues(httplib::Server &);
void batch_refunds(const httplib::Request &, httplib::Response &);
struct TallyRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_visits(const httplib::Request &, httplib::Response &);
void register_schedule_balances(httplib::Server &);
void suspend_kits(const httplib::Request &, httplib::Response &);
struct FinalizeSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_articles(httplib::Server &);
void reserve_subscriptions(const httplib::Request &, httplib::Response &);
void register_confirm_budgets(httplib::Server &);
void track_shifts(const httplib::Request &, httplib::Response &);
void confirm_segments(const httplib::Request &, httplib::Response &);
struct HoldBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_discounts(const httplib::Request &, httplib::Response &);
void confirm_refunds(const httplib::Request &, httplib::Response &);
struct DuplicateVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_shifts(const httplib::Request &, httplib::Response &);
void show_rentals(const httplib::Request &, httplib::Response &);
void register_review_seasons(httplib::Server &);
void close_badges(const httplib::Request &, httplib::Response &);
void reopen_tenants(const httplib::Request &, httplib::Response &);
void unlock_programs(const httplib::Request &, httplib::Response &);
void rank_suppliers(const httplib::Request &, httplib::Response &);
void assign_refunds(const httplib::Request &, httplib::Response &);
void merge_seasons(const httplib::Request &, httplib::Response &);
struct ExtendInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_pledges(const httplib::Request &, httplib::Response &);
void submit_pickups(const httplib::Request &, httplib::Response &);
void duplicate_surveys(const httplib::Request &, httplib::Response &);
void reconcile_timesheets(const httplib::Request &, httplib::Response &);
void pause_returns(const httplib::Request &, httplib::Response &);
void register_activate_enrollments(httplib::Server &);
void lock_terms(const httplib::Request &, httplib::Response &);
void register_merge_returns(httplib::Server &);
void register_batch_payments(httplib::Server &);
void reschedule_claims(const httplib::Request &, httplib::Response &);
struct SettlePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_grants(const httplib::Request &, httplib::Response &);
struct CloseLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_timesheets(const httplib::Request &, httplib::Response &);
struct ConfirmGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_parcels(httplib::Server &);
void reserve_grants(const httplib::Request &, httplib::Response &);
struct NotifySegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_timesheets(const httplib::Request &, httplib::Response &);
void update_payouts(const httplib::Request &, httplib::Response &);
void rate_venues(const httplib::Request &, httplib::Response &);
void reconcile_surveys(const httplib::Request &, httplib::Response &);
void price_pickups(const httplib::Request &, httplib::Response &);
struct ExtendPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_registrations(httplib::Server &);
void cancel_promotions(const httplib::Request &, httplib::Response &);
void extend_claims(const httplib::Request &, httplib::Response &);
struct DetailVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_quotes(const httplib::Request &, httplib::Response &);
void register_restore_lots(httplib::Server &);
struct SuspendSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_fleets(const httplib::Request &, httplib::Response &);
void merge_trainings(const httplib::Request &, httplib::Response &);
void hold_vehicles(const httplib::Request &, httplib::Response &);
struct NotifySurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_events(const httplib::Request &, httplib::Response &);
void reschedule_donations(const httplib::Request &, httplib::Response &);
struct ListPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_shipments(httplib::Server &);
void register_batch_collections(httplib::Server &);
struct TransferProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_ratings(const httplib::Request &, httplib::Response &);
struct SettleQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PinWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_warehouses(const httplib::Request &, httplib::Response &);
void register_pause_plans(httplib::Server &);
struct HoldLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_discounts(const httplib::Request &, httplib::Response &);
void register_rate_lessons(httplib::Server &);
struct PrioritizeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_shipments(const httplib::Request &, httplib::Response &);
void register_approve_expenses(httplib::Server &);
void unlock_estimates(const httplib::Request &, httplib::Response &);
struct DetailParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_campaigns(const httplib::Request &, httplib::Response &);
void reassign_loans(const httplib::Request &, httplib::Response &);
void plan_shifts(const httplib::Request &, httplib::Response &);
void tally_listings(const httplib::Request &, httplib::Response &);
struct ExtendDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reconcile_seasons(httplib::Server &);
void register_review_drivers(httplib::Server &);
void cancel_branches(const httplib::Request &, httplib::Response &);
void show_menus(const httplib::Request &, httplib::Response &);
void update_grants(const httplib::Request &, httplib::Response &);
void unlock_leads(const httplib::Request &, httplib::Response &);
void register_assign_segments(httplib::Server &);
void price_contracts(const httplib::Request &, httplib::Response &);
struct EstimateBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_registrations(const httplib::Request &, httplib::Response &);
void register_summarize_carriers(httplib::Server &);
void track_loans(const httplib::Request &, httplib::Response &);
struct ConfirmWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_reservations(const httplib::Request &, httplib::Response &);
void reserve_events(const httplib::Request &, httplib::Response &);
void register_confirm_periods(httplib::Server &);
void pin_suppliers(const httplib::Request &, httplib::Response &);
void register_list_subscriptions(httplib::Server &);
void estimate_kits(const httplib::Request &, httplib::Response &);
struct PinCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_milestones(const httplib::Request &, httplib::Response &);
struct PauseToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_budgets(const httplib::Request &, httplib::Response &);
void resume_partners(const httplib::Request &, httplib::Response &);
void register_reschedule_clinics(httplib::Server &);
void register_pause_workorders(httplib::Server &);
void register_reconcile_bookings(httplib::Server &);
void plan_partners(const httplib::Request &, httplib::Response &);
void finalize_prices(const httplib::Request &, httplib::Response &);
void register_tally_lots(httplib::Server &);
void plan_plans(const httplib::Request &, httplib::Response &);
void estimate_forecasts(const httplib::Request &, httplib::Response &);
void reassign_packages(const httplib::Request &, httplib::Response &);
void assign_appointments(const httplib::Request &, httplib::Response &);
struct ExtendStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_coupons(httplib::Server &);
void schedule_dispatches(const httplib::Request &, httplib::Response &);
void register_plan_warranties(httplib::Server &);
void assign_installments(const httplib::Request &, httplib::Response &);
struct TransferDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_grants(const httplib::Request &, httplib::Response &);
void register_archive_fleets(httplib::Server &);
struct LockLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_projects(const httplib::Request &, httplib::Response &);
struct FinalizeClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_pledges(const httplib::Request &, httplib::Response &);
void register_suspend_guests(httplib::Server &);
void reopen_promotions(const httplib::Request &, httplib::Response &);
void register_reassign_batches(httplib::Server &);
struct ReassignFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_positions(httplib::Server &);
void hold_ratings(const httplib::Request &, httplib::Response &);
struct ReconcilePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_wishlists(httplib::Server &);

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/kits/price", price_kits},
    {"/coupons/submit", submit_coupons},
    {"/events/rate", rate_events},
    {"/rentals/reschedule", reschedule_rentals},
    {"/venues/close", close_venues},
    {"/locations/close", close_locations},
    {"/facilities/plan", plan_facilities},
    {"/grants/split", split_grants},
    {"/batches/merge", merge_batches},
    {"/prescriptions/tally", tally_prescriptions},
    {"/vehicles/close", close_vehicles},
    {"/listings/reschedule", reschedule_listings},
    {"/periods/resume", resume_periods},
    {"/rentals/track", track_rentals},
    {"/appointments/archive", archive_appointments},
    {"/coupons/update", update_coupons},
    {"/seasons/assign", assign_seasons},
    {"/deposits/track", track_deposits},
    {"/positions/archive", archive_positions},
    {"/tasks/archive", archive_tasks},
    {"/suppliers/duplicate", duplicate_suppliers},
    {"/drivers/track", track_drivers},
    {"/invoices/lock", lock_invoices},
    {"/tenants/schedule", schedule_tenants},
    {"/suppliers/merge", merge_suppliers},
    {"/deliveries/finalize", finalize_deliveries},
    {"/assets/reassign", reassign_assets},
    {"/addresses/reopen", reopen_addresses},
    {"/facilities/notify", notify_facilities},
    {"/fulfillments/reassign", reassign_fulfillments},
    {"/products/finalize", finalize_products},
    {"/trainings/rate", rate_trainings},
    {"/itineraries/review/(.+)", review_itineraries},
    {"/forecasts/tally", tally_forecasts},
    {"/accounts/prioritize", prioritize_accounts},
    {"/kits/finalize", finalize_kits},
    {"/benefits/reassign", reassign_benefits},
    {"/inspections/detail", detail_inspections},
    {"/channels/create", create_channels},
    {"/orders/merge", merge_orders},
    {"/prices/hold", hold_prices},
    {"/bookings/resume", resume_bookings},
    {"/receipts/review", review_receipts},
    {"/lessons/cancel", cancel_lessons},
    {"/periods/show", show_periods},
    {"/coupons/transfer", transfer_coupons},
    {"/jobs/suspend", suspend_jobs},
    {"/payouts/approve", approve_payouts},
    {"/workorders/reconcile", reconcile_workorders},
    {"/parcels/reassign", reassign_parcels},
    {"/shifts/submit", submit_shifts},
    {"/registrations/pin", pin_registrations},
    {"/jobs/reopen", reopen_jobs},
    {"/allocations/finalize", finalize_allocations},
    {"/stores/prioritize", prioritize_stores},
    {"/shifts/notify", notify_shifts},
    {"/promotions/finalize", finalize_promotions},
    {"/discounts/review", review_discounts},
    {"/proposals/prioritize", prioritize_proposals},
    {"/deliveries/rank", rank_deliveries},
    {"/reservations/price", price_reservations},
    {"/timesheets/transfer", transfer_timesheets},
    {"/quotes/rate", rate_quotes},
    {"/vouchers/assign", assign_vouchers},
    {"/itineraries/confirm", confirm_itineraries},
    {"/deliveries/reserve", reserve_deliveries},
    {"/vouchers/activate", activate_vouchers},
    {"/coupons/extend", extend_coupons},
    {"/trainings/summarize/(.+)", summarize_trainings},
    {"/listings/reserve", reserve_listings},
    {"/tasks/publish", publish_tasks},
    {"/programs/reassign", reassign_programs},
    {"/carts/finalize", finalize_carts},
    {"/grants/hold", hold_grants},
    {"/customers/suspend", suspend_customers},
    {"/venues/duplicate/(.+)", duplicate_venues},
    {"/batches/archive", archive_batches},
    {"/badges/submit", submit_badges},
    {"/departments/finalize", finalize_departments},
    {"/leads/transfer", transfer_leads},
    {"/inspections/lock", lock_inspections},
    {"/credits/pin", pin_credits},
    {"/reservations/hold", hold_reservations},
    {"/donations/schedule", schedule_donations},
    {"/fulfillments/duplicate", duplicate_fulfillments},
    {"/returns/list", list_returns},
    {"/events/resume", resume_events},
    {"/drivers/reschedule", reschedule_drivers},
    {"/allocations/schedule", schedule_allocations},
    {"/campaigns/approve", approve_campaigns},
    {"/receipts/pause", pause_receipts},
    {"/discounts/resume", resume_discounts},
    {"/menus/update", update_menus},
    {"/jobs/restore", restore_jobs},
    {"/visits/detail", detail_visits},
    {"/bookings/update", update_bookings},
    {"/wishlists/confirm", confirm_wishlists},
    {"/badges/track/(.+)", track_badges},
    {"/programs/resume", resume_programs},
    {"/teams/merge", merge_teams},
    {"/lessons/publish", publish_lessons},
    {"/allocations/track", track_allocations},
    {"/batches/schedule", schedule_batches},
    {"/seasons/archive", archive_seasons},
    {"/programs/create", create_programs},
    {"/forecasts/create", create_forecasts},
    {"/contacts/extend", extend_contacts},
    {"/accounts/pause", pause_accounts},
    {"/vehicles/publish", publish_vehicles},
    {"/patients/review", review_patients},
    {"/forecasts/confirm", confirm_forecasts},
    {"/purchases/extend", extend_purchases},
    {"/appointments/activate", activate_appointments},
    {"/products/pause", pause_products},
    {"/grants/batch", batch_grants},
    {"/subscriptions/prioritize", prioritize_subscriptions},
    {"/campaigns/reopen", reopen_campaigns},
    {"/plans/show", show_plans},
    {"/carts/assign", assign_carts},
    {"/fleets/batch", batch_fleets},
    {"/carriers/archive", archive_carriers},
    {"/categories/unlock", unlock_categories},
    {"/categories/list", list_categories},
    {"/suppliers/create", create_suppliers},
    {"/tickets/finalize", finalize_tickets},
    {"/contracts/rate", rate_contracts},
    {"/contracts/settle", settle_contracts},
    {"/warranties/unlock", unlock_warranties},
    {"/carts/submit", submit_carts},
    {"/rentals/tally", tally_rentals},
    {"/coupons/reserve", reserve_coupons},
    {"/prices/create", create_prices},
    {"/guests/rate", rate_guests},
    {"/parcels/reserve", reserve_parcels},
    {"/lessons/price", price_lessons},
    {"/promotions/update", update_promotions},
    {"/itineraries/reserve", reserve_itineraries},
    {"/suppliers/hold", hold_suppliers},
    {"/payments/unlock", unlock_payments},
    {"/courses/assign", assign_courses},
    {"/devices/unlock", unlock_devices},
    {"/surveys/resume/(.+)", resume_surveys},
    {"/inspections/estimate", estimate_inspections},
    {"/rewards/transfer", transfer_rewards},
    {"/contacts/pause/(.+)", pause_contacts},
    {"/plans/rank", rank_plans},
    {"/shifts/update", update_shifts},
    {"/channels/pin", pin_channels},
    {"/carts/extend", extend_carts},
    {"/programs/track", track_programs},
    {"/addresses/transfer", transfer_addresses},
    {"/menus/close", close_menus},
    {"/deposits/rank", rank_deposits},
    {"/clinics/list", list_clinics},
    {"/tasks/unlock", unlock_tasks},
    {"/tickets/review", review_tickets},
    {"/estimates/close", close_estimates},
    {"/segments/rate", rate_segments},
    {"/listings/suspend", suspend_listings},
    {"/carts/review", review_carts},
    {"/reservations/transfer", transfer_reservations},
    {"/forecasts/list", list_forecasts},
    {"/products/unlock", unlock_products},
    {"/warranties/hold", hold_warranties},
    {"/loans/assign", assign_loans},
    {"/warehouses/hold", hold_warehouses},
    {"/proposals/reassign", reassign_proposals},
    {"/bookings/reopen", reopen_bookings},
    {"/trainings/unlock", unlock_trainings},
    {"/quotes/tally", tally_quotes},
    {"/reviews/reschedule", reschedule_reviews},
    {"/appointments/lock", lock_appointments},
    {"/lessons/update", update_lessons},
    {"/categories/extend/(.+)", extend_categories},
    {"/portfolios/create", create_portfolios},
    {"/orders/rank", rank_orders},
    {"/units/hold", hold_units},
    {"/itineraries/finalize", finalize_itineraries},
    {"/purchases/split", split_purchases},
    {"/terms/update", update_terms},
    {"/plans/split", split_plans},
    {"/dispatches/restore", restore_dispatches},
    {"/lessons/notify/(.+)", notify_lessons},
    {"/locations/rate", rate_locations},
    {"/leads/detail", detail_leads},
    {"/trainings/lock", lock_trainings},
    {"/jobs/merge", merge_jobs},
    {"/proposals/summarize", summarize_proposals},
    {"/expenses/cancel", cancel_expenses},
    {"/purchases/hold/(.+)", hold_purchases},
    {"/projects/tally", tally_projects},
    {"/leads/rate", rate_leads},
    {"/promotions/submit", submit_promotions},
    {"/guests/settle", settle_guests},
    {"/accounts/submit", submit_accounts},
    {"/grants/estimate", estimate_grants},
    {"/vouchers/detail", detail_vouchers},
    {"/segments/activate", activate_segments},
    {"/departments/create", create_departments},
    {"/forecasts/hold", hold_forecasts},
    {"/agreements/approve", approve_agreements},
    {"/transfers/settle", settle_transfers},
    {"/tasks/submit", submit_tasks},
    {"/transfers/submit", submit_transfers},
    {"/payouts/estimate", estimate_payouts},
    {"/contacts/notify", notify_contacts},
    {"/tasks/summarize", summarize_tasks},
    {"/stores/lock", lock_stores},
    {"/categories/restore", restore_categories},
    {"/venues/merge", merge_venues},
    {"/assets/reconcile", reconcile_assets},
    {"/deliveries/resume", resume_deliveries},
    {"/shifts/assign", assign_shifts},
    {"/channels/rate", rate_channels},
    {"/benefits/price", price_benefits},
    {"/registrations/reassign", reassign_registrations},
    {"/appointments/estimate", estimate_appointments},
    {"/refunds/batch", batch_refunds},
    {"/subscriptions/reserve", reserve_subscriptions},
    {"/shifts/track", track_shifts},
    {"/segments/confirm", confirm_segments},
    {"/badges/close", close_badges},
    {"/tenants/reopen", reopen_tenants},
    {"/programs/unlock", unlock_programs},
    {"/seasons/merge", merge_seasons},
    {"/surveys/duplicate", duplicate_surveys},
    {"/timesheets/reconcile", reconcile_timesheets},
    {"/returns/pause", pause_returns},
    {"/claims/reschedule", reschedule_claims},
    {"/grants/notify/(.+)", notify_grants},
    {"/payouts/update", update_payouts},
    {"/surveys/reconcile", reconcile_surveys},
    {"/pickups/price", price_pickups},
    {"/promotions/cancel", cancel_promotions},
    {"/claims/extend", extend_claims},
    {"/quotes/finalize", finalize_quotes},
    {"/fleets/track", track_fleets},
    {"/vehicles/hold", hold_vehicles},
    {"/donations/reschedule", reschedule_donations},
    {"/warehouses/schedule", schedule_warehouses},
    {"/estimates/unlock", unlock_estimates},
    {"/loans/reassign", reassign_loans},
    {"/grants/update", update_grants},
    {"/leads/unlock", unlock_leads},
    {"/contracts/price", price_contracts},
    {"/registrations/suspend", suspend_registrations},
    {"/loans/track", track_loans},
    {"/reservations/settle", settle_reservations},
    {"/events/reserve", reserve_events},
    {"/suppliers/pin", pin_suppliers},
    {"/kits/estimate", estimate_kits},
    {"/budgets/rank/(.+)", rank_budgets},
    {"/partners/plan", plan_partners},
    {"/prices/finalize", finalize_prices},
    {"/forecasts/estimate/(.+)", estimate_forecasts},
    {"/dispatches/schedule", schedule_dispatches},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/products/list", ListProductsHandler{});
    server->Post("/lessons/reconcile", ReconcileLessonsHandler{});
    server->Post("/reviews/submit", SubmitReviewsHandler{});
    server->Post("/customers/assign", AssignCustomersHandler{});
    server->Post("/products/close", CloseProductsHandler{});
    server->Post("/accounts/transfer", TransferAccountsHandler{});
    server->Post("/tenants/publish", PublishTenantsHandler{});
    server->Post("/purchases/reserve", ReservePurchasesHandler{});
    server->Post("/inspections/hold", HoldInspectionsHandler{});
    server->Post("/parcels/extend", ExtendParcelsHandler{});
    server->Post("/plans/estimate", EstimatePlansHandler{});
    server->Post("/units/show", ShowUnitsHandler{});
    server->Post("/devices/resume", ResumeDevicesHandler{});
    server->Post("/forecasts/update", UpdateForecastsHandler{});
    server->Post("/purchases/tally/(.+)", TallyPurchasesHandler{});
    server->Post("/timesheets/reschedule", RescheduleTimesheetsHandler{});
    server->Post("/segments/suspend", SuspendSegmentsHandler{});
    server->Post("/customers/summarize", SummarizeCustomersHandler{});
    server->Post("/budgets/reopen", ReopenBudgetsHandler{});
    server->Post("/installments/submit", SubmitInstallmentsHandler{});
    server->Post("/registrations/duplicate", DuplicateRegistrationsHandler{});
    server->Post("/contacts/settle", SettleContactsHandler{});
    server->Post("/branches/lock/(.+)", LockBranchesHandler{});
    server->Post("/tasks/split", SplitTasksHandler{});
    server->Post("/subscriptions/submit", SubmitSubscriptionsHandler{});
    server->Post("/assets/batch", BatchAssetsHandler{});
    server->Post("/vendors/approve", ApproveVendorsHandler{});
    server->Post("/payouts/finalize", FinalizePayoutsHandler{});
    server->Post("/seasons/rate", RateSeasonsHandler{});
    server->Post("/courses/unlock", UnlockCoursesHandler{});
    server->Post("/agreements/transfer", TransferAgreementsHandler{});
    server->Post("/branches/close", CloseBranchesHandler{});
    server->Post("/lessons/merge", MergeLessonsHandler{});
    server->Post("/tenants/extend", ExtendTenantsHandler{});
    server->Post("/tours/finalize", FinalizeToursHandler{});
    server->Post("/trainings/resume/(.+)", ResumeTrainingsHandler{});
    server->Post("/products/publish", PublishProductsHandler{});
    server->Post("/deliveries/archive", ArchiveDeliveriesHandler{});
    server->Post("/carts/reassign", ReassignCartsHandler{});
    server->Post("/pledges/duplicate", DuplicatePledgesHandler{});
    server->Post("/balances/list", ListBalancesHandler{});
    server->Post("/partners/confirm", ConfirmPartnersHandler{});
    server->Post("/discounts/extend", ExtendDiscountsHandler{});
    server->Post("/positions/track", TrackPositionsHandler{});
    server->Post("/patients/approve", ApprovePatientsHandler{});
    server->Post("/locations/pin", PinLocationsHandler{});
    server->Post("/tickets/update", UpdateTicketsHandler{});
    server->Post("/estimates/publish", PublishEstimatesHandler{});
    server->Post("/venues/rank", RankVenuesHandler{});
    server->Post("/bids/hold", HoldBidsHandler{});
    server->Post("/shifts/publish", PublishShiftsHandler{});
    server->Post("/rewards/split", SplitRewardsHandler{});
    server->Post("/menus/finalize", FinalizeMenusHandler{});
    server->Post("/carts/reopen", ReopenCartsHandler{});
    server->Post("/packages/reserve/(.+)", ReservePackagesHandler{});
    server->Post("/facilities/assign", AssignFacilitiesHandler{});
    server->Post("/pickups/unlock", UnlockPickupsHandler{});
    server->Post("/trips/confirm/(.+)", ConfirmTripsHandler{});
    server->Post("/facilities/tally", TallyFacilitiesHandler{});
    server->Post("/lots/estimate", EstimateLotsHandler{});
    server->Post("/agreements/reserve", ReserveAgreementsHandler{});
    server->Post("/prescriptions/reopen", ReopenPrescriptionsHandler{});
    server->Post("/segments/finalize", FinalizeSegmentsHandler{});
    server->Post("/tickets/activate", ActivateTicketsHandler{});
    server->Post("/deliveries/track", TrackDeliveriesHandler{});
    server->Post("/shifts/close", CloseShiftsHandler{});
    server->Post("/portfolios/reserve", ReservePortfoliosHandler{});
    server->Post("/customers/transfer/(.+)", TransferCustomersHandler{});
    server->Post("/quotes/lock", LockQuotesHandler{});
    server->Post("/leases/close", CloseLeasesHandler{});
    server->Post("/deposits/assign", AssignDepositsHandler{});
    server->Post("/claims/publish", PublishClaimsHandler{});
    server->Post("/patients/archive", ArchivePatientsHandler{});
    server->Post("/registrations/reschedule", RescheduleRegistrationsHandler{});
    server->Post("/milestones/rank", RankMilestonesHandler{});
    server->Post("/leads/suspend", SuspendLeadsHandler{});
    server->Post("/shipments/cancel", CancelShipmentsHandler{});
    server->Post("/facilities/close/(.+)", CloseFacilitiesHandler{});
    server->Post("/invoices/extend/(.+)", ExtendInvoicesHandler{});
    server->Post("/registrations/price", PriceRegistrationsHandler{});
    server->Post("/reviews/finalize", FinalizeReviewsHandler{});
    server->Post("/shifts/restore", RestoreShiftsHandler{});
    server->Post("/customers/finalize", FinalizeCustomersHandler{});
    server->Post("/guests/estimate", EstimateGuestsHandler{});
    server->Post("/memberships/reassign", ReassignMembershipsHandler{});
    server->Post("/vehicles/plan/(.+)", PlanVehiclesHandler{});
    server->Post("/channels/reconcile", ReconcileChannelsHandler{});
    server->Post("/stores/finalize", FinalizeStoresHandler{});
    server->Post("/expenses/pin", PinExpensesHandler{});
    server->Post("/collections/merge", MergeCollectionsHandler{});
    server->Post("/packages/restore/(.+)", RestorePackagesHandler{});
    server->Post("/returns/extend", ExtendReturnsHandler{});
    server->Post("/units/detail/(.+)", DetailUnitsHandler{});
    server->Post("/quotes/close", CloseQuotesHandler{});
    server->Post("/fulfillments/merge", MergeFulfillmentsHandler{});
    server->Post("/suppliers/transfer", TransferSuppliersHandler{});
    server->Post("/events/update", UpdateEventsHandler{});
    server->Post("/forecasts/reassign", ReassignForecastsHandler{});
    server->Post("/campaigns/reschedule", RescheduleCampaignsHandler{});
    server->Post("/subscriptions/transfer", TransferSubscriptionsHandler{});
    server->Post("/bids/pin", PinBidsHandler{});
    server->Post("/products/detail", DetailProductsHandler{});
    server->Post("/events/tally", TallyEventsHandler{});
    server->Post("/parcels/split", SplitParcelsHandler{});
    server->Post("/estimates/extend", ExtendEstimatesHandler{});
    server->Post("/installments/reassign", ReassignInstallmentsHandler{});
    server->Post("/articles/price", PriceArticlesHandler{});
    server->Post("/clinics/activate", ActivateClinicsHandler{});
    server->Post("/grants/unlock", UnlockGrantsHandler{});
    server->Post("/channels/prioritize", PrioritizeChannelsHandler{});
    server->Post("/collections/transfer/(.+)", TransferCollectionsHandler{});
    server->Post("/bookings/close", CloseBookingsHandler{});
    server->Post("/programs/reopen", ReopenProgramsHandler{});
    server->Post("/suppliers/resume", ResumeSuppliersHandler{});
    server->Post("/tenants/show", ShowTenantsHandler{});
    server->Post("/vehicles/schedule", ScheduleVehiclesHandler{});
    server->Post("/wishlists/publish", PublishWishlistsHandler{});
    server->Post("/returns/rank", RankReturnsHandler{});
    server->Post("/subscriptions/show", ShowSubscriptionsHandler{});
    server->Post("/listings/finalize", FinalizeListingsHandler{});
    server->Post("/invoices/summarize", SummarizeInvoicesHandler{});
    server->Post("/returns/rate/(.+)", RateReturnsHandler{});
    server->Post("/subscriptions/restore", RestoreSubscriptionsHandler{});
    server->Post("/pickups/approve", ApprovePickupsHandler{});
    server->Post("/rosters/reconcile", ReconcileRostersHandler{});
    server->Post("/locations/notify", NotifyLocationsHandler{});
    server->Post("/dispatches/reassign/(.+)", ReassignDispatchesHandler{});
    server->Post("/rewards/reschedule", RescheduleRewardsHandler{});
    server->Post("/deposits/unlock", UnlockDepositsHandler{});
    server->Post("/tenants/close", CloseTenantsHandler{});
    server->Post("/trips/review", ReviewTripsHandler{});
    server->Post("/leases/pause", PauseLeasesHandler{});
    server->Post("/programs/finalize", FinalizeProgramsHandler{});
    server->Post("/itineraries/submit", SubmitItinerariesHandler{});
    server->Post("/trips/merge", MergeTripsHandler{});
    server->Post("/periods/activate", ActivatePeriodsHandler{});
    server->Post("/fulfillments/pause", PauseFulfillmentsHandler{});
    server->Post("/courses/cancel", CancelCoursesHandler{});
    server->Post("/kits/update", UpdateKitsHandler{});
    server->Post("/subscriptions/finalize", FinalizeSubscriptionsHandler{});
    server->Post("/rosters/rank", RankRostersHandler{});
    server->Post("/warehouses/settle", SettleWarehousesHandler{});
    server->Post("/timesheets/update", UpdateTimesheetsHandler{});
    server->Post("/tenants/settle", SettleTenantsHandler{});
    server->Post("/forecasts/reschedule", RescheduleForecastsHandler{});
    server->Post("/invoices/list", ListInvoicesHandler{});
    server->Post("/dispatches/activate", ActivateDispatchesHandler{});
    server->Post("/jobs/confirm", ConfirmJobsHandler{});
    server->Post("/accounts/detail", DetailAccountsHandler{});
    server->Post("/articles/create", CreateArticlesHandler{});
    server->Post("/inspections/suspend", SuspendInspectionsHandler{});
    server->Post("/categories/prioritize", PrioritizeCategoriesHandler{});
    server->Post("/categories/price", PriceCategoriesHandler{});
    server->Post("/contacts/publish", PublishContactsHandler{});
    server->Post("/fleets/rank", RankFleetsHandler{});
    server->Post("/donations/split", SplitDonationsHandler{});
    server->Post("/workorders/publish", PublishWorkordersHandler{});
    server->Post("/reviews/notify", NotifyReviewsHandler{});
    server->Post("/purchases/plan", PlanPurchasesHandler{});
    server->Post("/trips/rank", RankTripsHandler{});
    server->Post("/expenses/estimate", EstimateExpensesHandler{});
    server->Post("/allocations/close", CloseAllocationsHandler{});
    server->Post("/milestones/reopen", ReopenMilestonesHandler{});
    server->Post("/suppliers/pause", PauseSuppliersHandler{});
    server->Post("/events/list", ListEventsHandler{});
    server->Post("/estimates/track", TrackEstimatesHandler{});
    server->Post("/rentals/settle", SettleRentalsHandler{});
    server->Post("/tenants/rank", RankTenantsHandler{});
    server->Post("/branches/track", TrackBranchesHandler{});
    server->Post("/locations/prioritize", PrioritizeLocationsHandler{});
    server->Post("/warehouses/archive", ArchiveWarehousesHandler{});
    server->Post("/locations/assign", AssignLocationsHandler{});
    server->Post("/accounts/extend", ExtendAccountsHandler{});
    server->Post("/vouchers/show", ShowVouchersHandler{});
    server->Post("/patients/reopen", ReopenPatientsHandler{});
    server->Post("/installments/rank", RankInstallmentsHandler{});
    server->Post("/grants/track/(.+)", TrackGrantsHandler{});
    server->Post("/assets/split", SplitAssetsHandler{});
    server->Post("/jobs/notify", NotifyJobsHandler{});
    server->Post("/customers/reserve", ReserveCustomersHandler{});
    server->Post("/deposits/notify", NotifyDepositsHandler{});
    server->Post("/vouchers/suspend", SuspendVouchersHandler{});
    server->Post("/deposits/show", ShowDepositsHandler{});
    server->Post("/visits/duplicate", DuplicateVisitsHandler{});
    server->Post("/inspections/price", PriceInspectionsHandler{});
    server->Post("/inspections/transfer", TransferInspectionsHandler{});
    server->Post("/rosters/create", CreateRostersHandler{});
    server->Post("/reservations/list", ListReservationsHandler{});
    server->Post("/dispatches/merge", MergeDispatchesHandler{});
    server->Post("/visits/reconcile/(.+)", ReconcileVisitsHandler{});
    server->Post("/drivers/list", ListDriversHandler{});
    server->Post("/stores/submit/(.+)", SubmitStoresHandler{});
    server->Post("/suppliers/price", PriceSuppliersHandler{});
    server->Post("/rosters/lock", LockRostersHandler{});
    server->Post("/projects/update", UpdateProjectsHandler{});
    server->Post("/venues/unlock", UnlockVenuesHandler{});
    server->Post("/batches/summarize", SummarizeBatchesHandler{});
    server->Post("/customers/detail", DetailCustomersHandler{});
    server->Post("/registrations/assign", AssignRegistrationsHandler{});
    server->Post("/fulfillments/schedule", ScheduleFulfillmentsHandler{});
    server->Post("/credits/summarize", SummarizeCreditsHandler{});
    server->Post("/returns/reopen", ReopenReturnsHandler{});
    server->Post("/loans/review", ReviewLoansHandler{});
    server->Post("/contacts/prioritize", PrioritizeContactsHandler{});
    server->Post("/patients/batch", BatchPatientsHandler{});
    server->Post("/packages/review", ReviewPackagesHandler{});
    server->Post("/leads/reopen", ReopenLeadsHandler{});
    server->Post("/parcels/pause", PauseParcelsHandler{});
    server->Post("/discounts/confirm", ConfirmDiscountsHandler{});
    server->Post("/appointments/reserve", ReserveAppointmentsHandler{});
    server->Post("/prescriptions/archive", ArchivePrescriptionsHandler{});
    server->Post("/portfolios/assign", AssignPortfoliosHandler{});
    server->Post("/dispatches/transfer", TransferDispatchesHandler{});
    server->Post("/channels/duplicate", DuplicateChannelsHandler{});
    server->Post("/stores/summarize", SummarizeStoresHandler{});
    server->Post("/warranties/detail/(.+)", DetailWarrantiesHandler{});
    server->Post("/courses/detail", DetailCoursesHandler{});
    server->Post("/shifts/estimate", EstimateShiftsHandler{});
    server->Post("/promotions/approve", ApprovePromotionsHandler{});
    server->Post("/receipts/merge", MergeReceiptsHandler{});
    server->Post("/events/notify", NotifyEventsHandler{});
    server->Post("/contacts/reconcile", ReconcileContactsHandler{});
    server->Post("/programs/detail", DetailProgramsHandler{});
    server->Post("/prescriptions/price", PricePrescriptionsHandler{});
    server->Post("/agreements/summarize", SummarizeAgreementsHandler{});
    server->Post("/positions/publish/(.+)", PublishPositionsHandler{});
    server->Post("/plans/reserve", ReservePlansHandler{});
    server->Post("/lessons/transfer", TransferLessonsHandler{});
    server->Post("/claims/activate", ActivateClaimsHandler{});
    server->Post("/venues/transfer", TransferVenuesHandler{});
    server->Post("/facilities/show", ShowFacilitiesHandler{});
    server->Post("/promotions/activate", ActivatePromotionsHandler{});
    server->Post("/payments/approve", ApprovePaymentsHandler{});
    server->Post("/kits/summarize", SummarizeKitsHandler{});
    server->Post("/donations/suspend", SuspendDonationsHandler{});
    server->Post("/leads/review", ReviewLeadsHandler{});
    server->Post("/dispatches/reserve", ReserveDispatchesHandler{});
    server->Post("/appointments/split", SplitAppointmentsHandler{});
    server->Post("/allocations/suspend/(.+)", SuspendAllocationsHandler{});
    server->Post("/quotes/notify", NotifyQuotesHandler{});
    server->Post("/prescriptions/settle", SettlePrescriptionsHandler{});
    server->Post("/claims/assign", AssignClaimsHandler{});
    server->Post("/teams/lock", LockTeamsHandler{});
    server->Post("/guests/rank", RankGuestsHandler{});
    server->Post("/carriers/cancel", CancelCarriersHandler{});
    server->Post("/tickets/publish", PublishTicketsHandler{});
    server->Post("/tours/schedule", ScheduleToursHandler{});
    server->Post("/addresses/merge", MergeAddressesHandler{});
    server->Post("/addresses/rank", RankAddressesHandler{});
    server->Post("/courses/estimate", EstimateCoursesHandler{});
    server->Post("/events/close", CloseEventsHandler{});
    server->Post("/leases/unlock", UnlockLeasesHandler{});
    server->Post("/balances/settle", SettleBalancesHandler{});
    server->Post("/deliveries/hold", HoldDeliveriesHandler{});
    server->Post("/warehouses/resume", ResumeWarehousesHandler{});
    server->Post("/timesheets/submit", SubmitTimesheetsHandler{});
    server->Post("/benefits/rate", RateBenefitsHandler{});
    server->Post("/listings/batch", BatchListingsHandler{});
    server->Post("/forecasts/merge", MergeForecastsHandler{});
    server->Post("/pledges/rank", RankPledgesHandler{});
    server->Post("/itineraries/merge", MergeItinerariesHandler{});
    server->Post("/parcels/merge", MergeParcelsHandler{});
    server->Post("/claims/plan", PlanClaimsHandler{});
    server->Post("/teams/hold", HoldTeamsHandler{});
    server->Post("/articles/assign", AssignArticlesHandler{});
    server->Post("/workorders/update", UpdateWorkordersHandler{});
    server->Post("/articles/unlock", UnlockArticlesHandler{});
    server->Post("/benefits/update", UpdateBenefitsHandler{});
    server->Post("/tickets/tally", TallyTicketsHandler{});
    server->Post("/ratings/confirm", ConfirmRatingsHandler{});
    server->Post("/vendors/lock", LockVendorsHandler{});
    server->Post("/seasons/pause", PauseSeasonsHandler{});
    server->Post("/portfolios/settle", SettlePortfoliosHandler{});
    server->Post("/collections/reserve", ReserveCollectionsHandler{});
    server->Post("/guests/reopen", ReopenGuestsHandler{});
    server->Post("/accounts/lock", LockAccountsHandler{});
    server->Post("/leads/reassign", ReassignLeadsHandler{});
    server->Post("/refunds/track", TrackRefundsHandler{});
    server->Post("/venues/reopen", ReopenVenuesHandler{});
    server->Post("/refunds/tally", TallyRefundsHandler{});
    server->Post("/surveys/finalize", FinalizeSurveysHandler{});
    server->Post("/badges/hold", HoldBadgesHandler{});
    server->Post("/vendors/duplicate", DuplicateVendorsHandler{});
    server->Post("/inspections/extend", ExtendInspectionsHandler{});
    server->Post("/patients/settle", SettlePatientsHandler{});
    server->Post("/lots/close", CloseLotsHandler{});
    server->Post("/guests/confirm", ConfirmGuestsHandler{});
    server->Post("/segments/notify", NotifySegmentsHandler{});
    server->Post("/portfolios/extend", ExtendPortfoliosHandler{});
    server->Post("/venues/detail", DetailVenuesHandler{});
    server->Post("/surveys/suspend", SuspendSurveysHandler{});
    server->Post("/surveys/notify", NotifySurveysHandler{});
    server->Post("/expenses/reopen", ReopenExpensesHandler{});
    server->Post("/prescriptions/list", ListPrescriptionsHandler{});
    server->Post("/projects/transfer", TransferProjectsHandler{});
    server->Post("/quotes/settle", SettleQuotesHandler{});
    server->Post("/warranties/pin", PinWarrantiesHandler{});
    server->Post("/locations/hold", HoldLocationsHandler{});
    server->Post("/itineraries/prioritize", PrioritizeItinerariesHandler{});
    server->Post("/parcels/detail", DetailParcelsHandler{});
    server->Post("/drivers/extend", ExtendDriversHandler{});
    server->Post("/balances/estimate", EstimateBalancesHandler{});
    server->Post("/workorders/confirm", ConfirmWorkordersHandler{});
    server->Post("/campaigns/pin", PinCampaignsHandler{});
    server->Post("/tours/pause", PauseToursHandler{});
    server->Post("/invoices/confirm", ConfirmInvoicesHandler{});
    server->Post("/stores/extend", ExtendStoresHandler{});
    server->Post("/devices/transfer", TransferDevicesHandler{});
    server->Post("/expenses/reassign", ReassignExpensesHandler{});
    server->Post("/shifts/list", ListShiftsHandler{});
    server->Post("/leads/lock", LockLeadsHandler{});
    server->Post("/claims/finalize/(.+)", FinalizeClaimsHandler{});
    server->Post("/facilities/reassign", ReassignFacilitiesHandler{});
    server->Post("/prescriptions/reconcile", ReconcilePrescriptionsHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    svr.Post("/suppliers/estimate", &estimate_suppliers);
    register_update_devices(svr);
    svr.Post("/tickets/detail", &detail_tickets);
    register_tally_pickups(svr);
    register_assign_leases(svr);
    register_rank_listings(svr);
    svr.Post("/segments/lock", &lock_segments);
    svr.Post("/transfers/cancel", &cancel_transfers);
    svr.Post("/projects/show", &show_projects);
    register_restore_rentals(svr);
    svr.Post("/rentals/transfer", &transfer_rentals);
    register_tally_units(svr);
    svr.Post("/loans/publish", &publish_loans);
    svr.Post("/accounts/resume", &resume_accounts);
    svr.Post("/pickups/activate", &activate_pickups);
    svr.Post("/agreements/list", &list_agreements);
    svr.Post("/proposals/reopen", &reopen_proposals);
    svr.Post("/balances/archive", &archive_balances);
    svr.Post("/tours/archive", &archive_tours);
    register_prioritize_fleets(svr);
    register_assign_pledges(svr);
    svr.Post("/grants/reschedule", &reschedule_grants);
    svr.Post("/collections/duplicate/(.+)", &duplicate_collections);
    svr.Post("/prices/pause", &pause_prices);
    svr.Post("/programs/hold", &hold_programs);
    register_reconcile_facilities(svr);
    svr.Post("/installments/split", &split_installments);
    svr.Post("/contracts/update", &update_contracts);
    register_reconcile_expenses(svr);
    register_suspend_contacts(svr);
    svr.Post("/agreements/cancel", &cancel_agreements);
    register_schedule_contracts(svr);
    svr.Post("/campaigns/notify", &notify_campaigns);
    svr.Post("/receipts/price", &price_receipts);
    register_list_kits(svr);
    svr.Post("/trips/lock", &lock_trips);
    register_plan_terms(svr);
    svr.Post("/receipts/activate", &activate_receipts);
    svr.Post("/promotions/extend", &extend_promotions);
    svr.Post("/rentals/rate", &rate_rentals);
    register_transfer_itineraries(svr);
    svr.Post("/patients/estimate", &estimate_patients);
    register_update_quotes(svr);
    register_pin_promotions(svr);
    register_tally_payments(svr);
    register_close_agreements(svr);
    register_show_coupons(svr);
    register_restore_milestones(svr);
    svr.Post("/trainings/review", &review_trainings);
    register_pause_deposits(svr);
    register_archive_pickups(svr);
    register_review_partners(svr);
    register_reserve_lots(svr);
    register_hold_products(svr);
    svr.Post("/pickups/prioritize", &prioritize_pickups);
    svr.Post("/teams/pause", &pause_teams);
    register_publish_teams(svr);
    register_approve_dispatches(svr);
    svr.Post("/tenants/restore", &restore_tenants);
    register_pin_rentals(svr);
    svr.Post("/categories/cancel", &cancel_categories);
    register_cancel_customers(svr);
    register_reschedule_kits(svr);
    svr.Post("/patients/publish", &publish_patients);
    register_schedule_kits(svr);
    svr.Post("/quotes/rank", &rank_quotes);
    svr.Post("/locations/summarize/(.+)", &summarize_locations);
    svr.Post("/leases/archive", &archive_leases);
    svr.Post("/reservations/submit", &submit_reservations);
    svr.Post("/trips/show", &show_trips);
    svr.Post("/products/assign", &assign_products);
    svr.Post("/jobs/close", &close_jobs);
    svr.Post("/shifts/tally", &tally_shifts);
    svr.Post("/venues/archive", &archive_venues);
    register_reschedule_departments(svr);
    svr.Post("/prices/cancel", &cancel_prices);
    register_finalize_inspections(svr);
    register_settle_assets(svr);
    svr.Post("/forecasts/transfer", &transfer_forecasts);
    svr.Post("/trips/batch", &batch_trips);
    register_notify_rosters(svr);
    svr.Post("/tenants/reserve", &reserve_tenants);
    svr.Post("/agreements/reassign", &reassign_agreements);
    register_reschedule_visits(svr);
    register_price_patients(svr);
    register_track_timesheets(svr);
    svr.Post("/proposals/confirm", &confirm_proposals);
    svr.Post("/pledges/schedule", &schedule_pledges);
    svr.Post("/listings/settle", &settle_listings);
    register_list_rosters(svr);
    svr.Post("/menus/summarize", &summarize_menus);
    svr.Post("/campaigns/transfer", &transfer_campaigns);
    register_submit_memberships(svr);
    svr.Post("/tours/transfer", &transfer_tours);
    svr.Post("/payments/reserve/(.+)", &reserve_payments);
    register_split_programs(svr);
    register_track_workorders(svr);
    svr.Post("/agreements/archive", &archive_agreements);
    register_create_patients(svr);
    register_submit_tenants(svr);
    svr.Post("/vendors/suspend", &suspend_vendors);
    register_list_accounts(svr);
    svr.Post("/leads/activate", &activate_leads);
    register_publish_subscriptions(svr);
    register_reconcile_milestones(svr);
    register_reserve_teams(svr);
    svr.Post("/drivers/finalize", &finalize_drivers);
    register_track_payments(svr);
    register_price_parcels(svr);
    register_update_credits(svr);
    register_suspend_warehouses(svr);
    register_batch_wishlists(svr);
    register_list_ratings(svr);
    register_reschedule_warranties(svr);
    register_assign_coupons(svr);
    svr.Post("/carriers/notify", &notify_carriers);
    register_price_programs(svr);
    register_approve_enrollments(svr);
    register_notify_shipments(svr);
    svr.Post("/plans/list", &list_plans);
    svr.Post("/periods/prioritize", &prioritize_periods);
    svr.Post("/loans/settle", &settle_loans);
    svr.Post("/quotes/split", &split_quotes);
    svr.Post("/vouchers/notify", &notify_vouchers);
    register_archive_parcels(svr);
    register_settle_visits(svr);
    svr.Post("/departments/resume", &resume_departments);
    register_show_locations(svr);
    register_review_accounts(svr);
    register_prioritize_prices(svr);
    register_submit_seasons(svr);
    svr.Post("/guests/show", &show_guests);
    register_split_inspections(svr);
    svr.Post("/allocations/merge", &merge_allocations);
    svr.Post("/ratings/plan", &plan_ratings);
    svr.Post("/tenants/create", &create_tenants);
    svr.Post("/shipments/batch", &batch_shipments);
    svr.Post("/stores/hold", &hold_stores);
    register_estimate_articles(svr);
    svr.Post("/devices/split", &split_devices);
    register_list_tours(svr);
    register_settle_devices(svr);
    register_reschedule_tasks(svr);
    svr.Post("/vouchers/pause", &pause_vouchers);
    register_estimate_portfolios(svr);
    register_reassign_estimates(svr);
    svr.Post("/appointments/review", &review_appointments);
    register_summarize_vouchers(svr);
    register_reserve_balances(svr);
    register_merge_proposals(svr);
    svr.Post("/kits/transfer", &transfer_kits);
    svr.Post("/quotes/reopen", &reopen_quotes);
    svr.Post("/contracts/reserve/(.+)", &reserve_contracts);
    register_rank_partners(svr);
    svr.Post("/subscriptions/pause/(.+)", &pause_subscriptions);
    svr.Post("/lessons/schedule", &schedule_lessons);
    svr.Post("/rentals/activate", &activate_rentals);
    register_plan_periods(svr);
    svr.Post("/invoices/approve", &approve_invoices);
    svr.Post("/segments/create", &create_segments);
    svr.Post("/fulfillments/review", &review_fulfillments);
    register_activate_drivers(svr);
    svr.Post("/trips/pin", &pin_trips);
    register_suspend_timesheets(svr);
    register_duplicate_devices(svr);
    register_batch_units(svr);
    svr.Post("/loans/batch", &batch_loans);
    svr.Post("/coupons/price", &price_coupons);
    svr.Post("/listings/resume", &resume_listings);
    register_resume_drivers(svr);
    svr.Post("/estimates/schedule", &schedule_estimates);
    svr.Post("/assets/pause", &pause_assets);
    register_hold_refunds(svr);
    register_prioritize_deliveries(svr);
    svr.Post("/channels/reschedule", &reschedule_channels);
    register_price_estimates(svr);
    register_price_shifts(svr);
    svr.Post("/assets/summarize", &summarize_assets);
    register_price_promotions(svr);
    svr.Post("/orders/reassign", &reassign_orders);
    register_close_terms(svr);
    svr.Post("/quotes/detail", &detail_quotes);
    svr.Post("/returns/batch/(.+)", &batch_returns);
    svr.Post("/courses/suspend", &suspend_courses);
    svr.Post("/units/estimate", &estimate_units);
    svr.Post("/departments/track", &track_departments);
    register_rate_loans(svr);
    svr.Post("/registrations/approve", &approve_registrations);
    svr.Post("/tasks/finalize", &finalize_tasks);
    svr.Post("/leases/update", &update_leases);
    register_assign_deliveries(svr);
    register_create_tickets(svr);
    register_split_reviews(svr);
    svr.Post("/benefits/batch", &batch_benefits);
    svr.Post("/jobs/approve", &approve_jobs);
    svr.Post("/balances/pin/(.+)", &pin_balances);
    register_unlock_reservations(svr);
    svr.Post("/registrations/unlock", &unlock_registrations);
    register_reassign_menus(svr);
    svr.Post("/installments/schedule", &schedule_installments);
    svr.Post("/carriers/estimate", &estimate_carriers);
    register_submit_tours(svr);
    svr.Post("/fleets/merge", &merge_fleets);
    svr.Post("/dispatches/pause", &pause_dispatches);
    register_plan_suppliers(svr);
    register_restore_branches(svr);
    register_create_dispatches(svr);
    register_reassign_rentals(svr);
    register_show_bookings(svr);
    svr.Post("/venues/cancel", &cancel_venues);
    svr.Post("/purchases/finalize", &finalize_purchases);
    register_confirm_leases(svr);
    svr.Post("/devices/cancel", &cancel_devices);
    svr.Post("/vouchers/estimate/(.+)", &estimate_vouchers);
    register_duplicate_forecasts(svr);
    register_close_timesheets(svr);
    svr.Post("/batches/lock", &lock_batches);
    svr.Post("/deposits/resume", &resume_deposits);
    svr.Post("/pledges/settle", &settle_pledges);
    svr.Post("/parcels/cancel", &cancel_parcels);
    register_pin_segments(svr);
    svr.Post("/assets/submit", &submit_assets);
    register_reserve_refunds(svr);
    register_settle_milestones(svr);
    register_estimate_products(svr);
    svr.Post("/kits/show", &show_kits);
    register_price_payouts(svr);
    svr.Post("/leases/duplicate", &duplicate_leases);
    register_rank_lessons(svr);
    svr.Post("/quotes/estimate", &estimate_quotes);
    register_approve_estimates(svr);
    register_cancel_carts(svr);
    svr.Post("/credits/resume", &resume_credits);
    register_hold_listings(svr);
    register_activate_branches(svr);
    register_split_discounts(svr);
    svr.Post("/courses/reopen", &reopen_courses);
    register_list_jobs(svr);
    register_pin_menus(svr);
    register_track_fulfillments(svr);
    register_notify_stores(svr);
    svr.Post("/jobs/pause", &pause_jobs);
    register_lock_facilities(svr);
    svr.Post("/appointments/track", &track_appointments);
    svr.Post("/categories/reschedule", &reschedule_categories);
    svr.Post("/fulfillments/price", &price_fulfillments);
    svr.Post("/claims/track", &track_claims);
    svr.Post("/periods/track", &track_periods);
    svr.Post("/locations/lock", &lock_locations);
    svr.Post("/departments/confirm", &confirm_departments);
    register_summarize_donations(svr);
    svr.Post("/parcels/plan", &plan_parcels);
    register_schedule_packages(svr);
    register_unlock_expenses(svr);
    svr.Post("/milestones/show", &show_milestones);
    register_review_menus(svr);
    svr.Post("/periods/archive", &archive_periods);
    register_close_installments(svr);
    svr.Post("/milestones/reserve/(.+)", &reserve_milestones);
    register_hold_contracts(svr);
    svr.Post("/rewards/pause", &pause_rewards);
    svr.Post("/listings/estimate", &estimate_listings);
    svr.Post("/reservations/merge", &merge_reservations);
    svr.Post("/estimates/confirm", &confirm_estimates);
    register_rank_carts(svr);
    svr.Post("/workorders/activate", &activate_workorders);
    svr.Post("/vehicles/pin", &pin_vehicles);
    register_unlock_receipts(svr);
    register_merge_subscriptions(svr);
    svr.Post("/surveys/hold", &hold_surveys);
    register_assign_donations(svr);
    svr.Post("/quotes/show", &show_quotes);
    svr.Post("/surveys/activate", &activate_surveys);
    svr.Post("/leads/track", &track_leads);
    register_settle_seasons(svr);
    svr.Post("/categories/schedule", &schedule_categories);
    svr.Post("/vouchers/price", &price_vouchers);
    svr.Post("/loans/submit", &submit_loans);
    svr.Post("/contracts/assign/(.+)", &assign_contracts);
    register_cancel_positions(svr);
    register_publish_promotions(svr);
    svr.Post("/installments/show", &show_installments);
    svr.Post("/reviews/suspend/(.+)", &suspend_reviews);
    svr.Post("/rentals/archive", &archive_rentals);
    register_notify_orders(svr);
    svr.Post("/stores/track/(.+)", &track_stores);
    register_close_promotions(svr);
    svr.Post("/grants/lock", &lock_grants);
    svr.Post("/categories/suspend", &suspend_categories);
    register_detail_channels(svr);
    register_archive_expenses(svr);
    svr.Post("/loans/reconcile", &reconcile_loans);
    svr.Post("/purchases/activate", &activate_purchases);
    svr.Post("/discounts/show", &show_discounts);
    svr.Post("/carts/summarize", &summarize_carts);
    register_unlock_carriers(svr);
    register_rank_reviews(svr);
    svr.Post("/teams/settle", &settle_teams);
    register_transfer_warranties(svr);
    register_batch_periods(svr);
    svr.Post("/balances/rate", &rate_balances);
    register_create_bids(svr);
    register_reassign_tasks(svr);
    register_merge_products(svr);
    register_archive_inspections(svr);
    register_hold_quotes(svr);
    register_tally_coupons(svr);
    register_merge_donations(svr);
    register_reconcile_claims(svr);
    svr.Post("/transfers/review", &review_transfers);
    svr.Post("/visits/reassign", &reassign_visits);
    register_update_channels(svr);
    svr.Post("/terms/price", &price_terms);
    svr.Post("/orders/pin", &pin_orders);
    svr.Post("/carts/duplicate", &duplicate_carts);
    register_show_itineraries(svr);
    register_settle_segments(svr);
    svr.Post("/listings/extend", &extend_listings);
    svr.Post("/branches/pin", &pin_branches);
    register_lock_tickets(svr);
    svr.Post("/tickets/settle", &settle_tickets);
    register_lock_lots(svr);
    svr.Post("/guests/price", &price_guests);
    register_track_proposals(svr);
    svr.Post("/positions/schedule", &schedule_positions);
    register_price_menus(svr);
    svr.Post("/customers/schedule", &schedule_customers);
    register_list_devices(svr);
    svr.Post("/ratings/split", &split_ratings);
    svr.Post("/prices/split", &split_prices);
    register_reserve_segments(svr);
    svr.Post("/warehouses/extend", &extend_warehouses);
    register_plan_channels(svr);
    register_track_warranties(svr);
    register_cancel_benefits(svr);
    svr.Post("/packages/finalize", &finalize_packages);
    svr.Post("/fleets/reserve", &reserve_fleets);
    svr.Post("/seasons/publish", &publish_seasons);
    svr.Post("/lessons/reopen", &reopen_lessons);
    svr.Post("/packages/submit/(.+)", &submit_packages);
    svr.Post("/timesheets/plan", &plan_timesheets);
    svr.Post("/wishlists/reassign", &reassign_wishlists);
    register_activate_parcels(svr);
    svr.Post("/promotions/notify", &notify_promotions);
    svr.Post("/enrollments/finalize", &finalize_enrollments);
    svr.Post("/partners/tally", &tally_partners);
    register_transfer_carts(svr);
    register_pin_proposals(svr);
    svr.Post("/expenses/assign", &assign_expenses);
    svr.Post("/clinics/cancel", &cancel_clinics);
    register_track_vehicles(svr);
    svr.Post("/bids/reconcile", &reconcile_bids);
    svr.Post("/reviews/merge", &merge_reviews);
    svr.Post("/grants/activate", &activate_grants);
    svr.Post("/balances/price", &price_balances);
    svr.Post("/campaigns/hold", &hold_campaigns);
    svr.Post("/tenants/confirm", &confirm_tenants);
    svr.Post("/collections/unlock", &unlock_collections);
    register_close_tickets(svr);
    svr.Post("/ratings/review", &review_ratings);
    svr.Post("/allocations/prioritize", &prioritize_allocations);
    register_reconcile_deposits(svr);
    register_rate_addresses(svr);
    svr.Post("/reservations/resume", &resume_reservations);
    register_split_visits(svr);
    svr.Post("/leads/merge/(.+)", &merge_leads);
    register_review_suppliers(svr);
    register_review_orders(svr);
    register_list_milestones(svr);
    svr.Post("/deliveries/duplicate", &duplicate_deliveries);
    register_rate_suppliers(svr);
    svr.Post("/forecasts/reserve", &reserve_forecasts);
    svr.Post("/deliveries/lock", &lock_deliveries);
    register_duplicate_payments(svr);
    register_schedule_tasks(svr);
    register_confirm_stores(svr);
    svr.Post("/registrations/settle", &settle_registrations);
    register_price_locations(svr);
    svr.Post("/appointments/pause", &pause_appointments);
    register_prioritize_guests(svr);
    svr.Post("/carts/hold", &hold_carts);
    register_duplicate_subscriptions(svr);
    register_estimate_reservations(svr);
    svr.Post("/events/lock", &lock_events);
    register_split_categories(svr);
    svr.Post("/installments/extend", &extend_installments);
    svr.Post("/promotions/suspend", &suspend_promotions);
    svr.Post("/vouchers/prioritize", &prioritize_vouchers);
    svr.Post("/memberships/activate", &activate_memberships);
    svr.Post("/packages/settle", &settle_packages);
    svr.Post("/deliveries/cancel", &cancel_deliveries);
    svr.Post("/bookings/reschedule", &reschedule_bookings);
    svr.Post("/payouts/reassign", &reassign_payouts);
    svr.Post("/installments/notify", &notify_installments);
    svr.Post("/facilities/list", &list_facilities);
    register_pause_patients(svr);
    register_duplicate_rosters(svr);
    svr.Post("/agreements/tally/(.+)", &tally_agreements);
    register_assign_fulfillments(svr);
    svr.Post("/lessons/suspend", &suspend_lessons);
    register_restore_carriers(svr);
    svr.Post("/claims/resume/(.+)", &resume_claims);
    register_resume_categories(svr);
    register_restore_prescriptions(svr);
    register_archive_reviews(svr);
    register_submit_batches(svr);
    svr.Post("/payments/reopen", &reopen_payments);
    svr.Post("/warehouses/assign/(.+)", &assign_warehouses);
    register_show_reservations(svr);
    register_detail_contracts(svr);
    svr.Post("/plans/summarize", &summarize_plans);
    register_rank_menus(svr);
    register_duplicate_tours(svr);
    svr.Post("/grants/merge", &merge_grants);
    svr.Post("/leases/submit", &submit_leases);
    svr.Post("/plans/reschedule", &reschedule_plans);
    register_rate_categories(svr);
    register_archive_contracts(svr);
    svr.Post("/purchases/lock", &lock_purchases);
    svr.Post("/plans/extend", &extend_plans);
    register_pin_drivers(svr);
    svr.Post("/subscriptions/unlock", &unlock_subscriptions);
    svr.Post("/itineraries/cancel", &cancel_itineraries);
    svr.Post("/orders/split/(.+)", &split_orders);
    register_suspend_invoices(svr);
    register_submit_campaigns(svr);
    svr.Post("/menus/assign", &assign_menus);
    register_prioritize_claims(svr);
    register_tally_reservations(svr);
    svr.Post("/prescriptions/update", &update_prescriptions);
    svr.Post("/tenants/prioritize", &prioritize_tenants);
    register_publish_leases(svr);
    svr.Post("/deliveries/create", &create_deliveries);
    register_show_carts(svr);
    svr.Post("/categories/archive/(.+)", &archive_categories);
    svr.Post("/pledges/list/(.+)", &list_pledges);
    register_notify_forecasts(svr);
    svr.Post("/forecasts/extend/(.+)", &extend_forecasts);
    svr.Post("/listings/detail", &detail_listings);
    register_notify_rentals(svr);
    register_create_bookings(svr);
    register_extend_venues(svr);
    svr.Post("/visits/finalize", &finalize_visits);
    register_schedule_balances(svr);
    svr.Post("/kits/suspend", &suspend_kits);
    register_pin_articles(svr);
    register_confirm_budgets(svr);
    svr.Post("/discounts/summarize", &summarize_discounts);
    svr.Post("/refunds/confirm", &confirm_refunds);
    svr.Post("/shifts/reopen", &reopen_shifts);
    svr.Post("/rentals/show", &show_rentals);
    register_review_seasons(svr);
    svr.Post("/suppliers/rank", &rank_suppliers);
    svr.Post("/refunds/assign", &assign_refunds);
    svr.Post("/pledges/review", &review_pledges);
    svr.Post("/pickups/submit", &submit_pickups);
    register_activate_enrollments(svr);
    svr.Post("/terms/lock", &lock_terms);
    register_merge_returns(svr);
    register_batch_payments(svr);
    svr.Post("/timesheets/reopen", &reopen_timesheets);
    register_list_parcels(svr);
    svr.Post("/grants/reserve", &reserve_grants);
    svr.Post("/timesheets/assign/(.+)", &assign_timesheets);
    svr.Post("/venues/rate", &rate_venues);
    register_publish_registrations(svr);
    register_restore_lots(svr);
    svr.Post("/trainings/merge", &merge_trainings);
    svr.Post("/events/duplicate", &duplicate_events);
    register_approve_shipments(svr);
    register_batch_collections(svr);
    svr.Post("/ratings/update", &update_ratings);
    register_pause_plans(svr);
    svr.Post("/discounts/batch", &batch_discounts);
    register_rate_lessons(svr);
    svr.Post("/shipments/submit", &submit_shipments);
    register_approve_expenses(svr);
    svr.Post("/campaigns/restore", &restore_campaigns);
    svr.Post("/shifts/plan", &plan_shifts);
    svr.Post("/listings/tally", &tally_listings);
    register_reconcile_seasons(svr);
    register_review_drivers(svr);
    svr.Post("/branches/cancel", &cancel_branches);
    svr.Post("/menus/show", &show_menus);
    register_assign_segments(svr);
    register_summarize_carriers(svr);
    register_confirm_periods(svr);
    register_list_subscriptions(svr);
    svr.Post("/milestones/pin", &pin_milestones);
    svr.Post("/partners/resume", &resume_partners);
    register_reschedule_clinics(svr);
    register_pause_workorders(svr);
    register_reconcile_bookings(svr);
    register_tally_lots(svr);
    svr.Post("/plans/plan", &plan_plans);
    svr.Post("/packages/reassign", &reassign_packages);
    svr.Post("/appointments/assign", &assign_appointments);
    register_activate_coupons(svr);
    register_plan_warranties(svr);
    svr.Post("/installments/assign", &assign_installments);
    svr.Post("/grants/list", &list_grants);
    register_archive_fleets(svr);
    svr.Post("/projects/batch", &batch_projects);
    svr.Post("/pledges/hold", &hold_pledges);
    register_suspend_guests(svr);
    svr.Post("/promotions/reopen", &reopen_promotions);
    register_reassign_batches(svr);
    register_extend_positions(svr);
    svr.Post("/ratings/hold/(.+)", &hold_ratings);
    register_duplicate_wishlists(svr);
}
