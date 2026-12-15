#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

void rate_enrollments(const httplib::Request &, httplib::Response &);
struct AssignPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_visits(const httplib::Request &, httplib::Response &);
void transfer_bids(const httplib::Request &, httplib::Response &);
struct ApproveTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_rewards(const httplib::Request &, httplib::Response &);
void pause_accounts(const httplib::Request &, httplib::Response &);
void close_fleets(const httplib::Request &, httplib::Response &);
struct UpdateOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_facilities(const httplib::Request &, httplib::Response &);
void summarize_tasks(const httplib::Request &, httplib::Response &);
void activate_vendors(const httplib::Request &, httplib::Response &);
void pause_categories(const httplib::Request &, httplib::Response &);
struct AssignPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_inspections(httplib::Server &);
struct SplitEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_deposits(const httplib::Request &, httplib::Response &);
void resume_plans(const httplib::Request &, httplib::Response &);
void reserve_discounts(const httplib::Request &, httplib::Response &);
void submit_purchases(const httplib::Request &, httplib::Response &);
void suspend_prescriptions(const httplib::Request &, httplib::Response &);
void pin_grants(const httplib::Request &, httplib::Response &);
void hold_discounts(const httplib::Request &, httplib::Response &);
void assign_bookings(const httplib::Request &, httplib::Response &);
void register_batch_budgets(httplib::Server &);
void register_cancel_ratings(httplib::Server &);
void settle_ratings(const httplib::Request &, httplib::Response &);
void prioritize_invoices(const httplib::Request &, httplib::Response &);
struct AssignExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_payouts(const httplib::Request &, httplib::Response &);
void lock_orders(const httplib::Request &, httplib::Response &);
void register_transfer_shifts(httplib::Server &);
struct FinalizeSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_portfolios(const httplib::Request &, httplib::Response &);
void reschedule_warranties(const httplib::Request &, httplib::Response &);
void submit_coupons(const httplib::Request &, httplib::Response &);
void close_trips(const httplib::Request &, httplib::Response &);
void pin_patients(const httplib::Request &, httplib::Response &);
void merge_jobs(const httplib::Request &, httplib::Response &);
void register_split_portfolios(httplib::Server &);
struct HoldGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_locations(const httplib::Request &, httplib::Response &);
void rank_guests(const httplib::Request &, httplib::Response &);
void merge_accounts(const httplib::Request &, httplib::Response &);
void reconcile_articles(const httplib::Request &, httplib::Response &);
struct LockCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_periods(const httplib::Request &, httplib::Response &);
struct SummarizeCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_donations(const httplib::Request &, httplib::Response &);
void register_settle_dispatches(httplib::Server &);
void register_update_shifts(httplib::Server &);
void extend_forecasts(const httplib::Request &, httplib::Response &);
void approve_lots(const httplib::Request &, httplib::Response &);
void register_hold_badges(httplib::Server &);
struct PriceTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_collections(httplib::Server &);
void summarize_drivers(const httplib::Request &, httplib::Response &);
struct TrackVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_devices(const httplib::Request &, httplib::Response &);
void settle_invoices(const httplib::Request &, httplib::Response &);
void register_update_payouts(httplib::Server &);
struct CloseInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ScheduleCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_drivers(const httplib::Request &, httplib::Response &);
void notify_jobs(const httplib::Request &, httplib::Response &);
void hold_projects(const httplib::Request &, httplib::Response &);
void register_finalize_installments(httplib::Server &);
void register_confirm_allocations(httplib::Server &);
struct EstimateForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_warranties(httplib::Server &);
struct CancelSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_bookings(const httplib::Request &, httplib::Response &);
void detail_quotes(const httplib::Request &, httplib::Response &);
struct ActivateWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_parcels(httplib::Server &);
void register_assign_refunds(httplib::Server &);
struct PriceDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_itineraries(httplib::Server &);
void approve_donations(const httplib::Request &, httplib::Response &);
void approve_reviews(const httplib::Request &, httplib::Response &);
void register_close_balances(httplib::Server &);
void register_batch_programs(httplib::Server &);
void suspend_enrollments(const httplib::Request &, httplib::Response &);
void archive_tenants(const httplib::Request &, httplib::Response &);
void merge_reservations(const httplib::Request &, httplib::Response &);
struct ArchiveVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_prescriptions(httplib::Server &);
void track_itineraries(const httplib::Request &, httplib::Response &);
void create_lots(const httplib::Request &, httplib::Response &);
void list_workorders(const httplib::Request &, httplib::Response &);
struct RestoreDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_tasks(const httplib::Request &, httplib::Response &);
struct ReassignEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_balances(httplib::Server &);
void activate_departments(const httplib::Request &, httplib::Response &);
void register_settle_returns(httplib::Server &);
struct PinCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_lessons(const httplib::Request &, httplib::Response &);
void register_finalize_grants(httplib::Server &);
void restore_tasks(const httplib::Request &, httplib::Response &);
struct LockReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_devices(httplib::Server &);
void batch_deposits(const httplib::Request &, httplib::Response &);
void register_reassign_kits(httplib::Server &);
struct ShowAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_addresses(const httplib::Request &, httplib::Response &);
void prioritize_visits(const httplib::Request &, httplib::Response &);
void merge_purchases(const httplib::Request &, httplib::Response &);
void tally_reviews(const httplib::Request &, httplib::Response &);
void schedule_contacts(const httplib::Request &, httplib::Response &);
void duplicate_allocations(const httplib::Request &, httplib::Response &);
void suspend_prices(const httplib::Request &, httplib::Response &);
struct CancelBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PinVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_proposals(httplib::Server &);
struct ScheduleAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_packages(httplib::Server &);
void register_settle_proposals(httplib::Server &);
void duplicate_refunds(const httplib::Request &, httplib::Response &);
void cancel_articles(const httplib::Request &, httplib::Response &);
struct ShowDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_warehouses(const httplib::Request &, httplib::Response &);
void unlock_installments(const httplib::Request &, httplib::Response &);
void register_resume_carts(httplib::Server &);
struct ScheduleWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_quotes(const httplib::Request &, httplib::Response &);
void register_create_milestones(httplib::Server &);
struct DetailProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_claims(httplib::Server &);
void register_plan_estimates(httplib::Server &);
struct ShowQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_loans(const httplib::Request &, httplib::Response &);
struct MergeLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_tours(const httplib::Request &, httplib::Response &);
struct FinalizeArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_parcels(httplib::Server &);
void restore_donations(const httplib::Request &, httplib::Response &);
struct ReconcileParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_badges(const httplib::Request &, httplib::Response &);
struct SplitInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_contacts(httplib::Server &);
struct ReopenEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_benefits(httplib::Server &);
struct SuspendPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_credits(const httplib::Request &, httplib::Response &);
void register_plan_packages(httplib::Server &);
void lock_rewards(const httplib::Request &, httplib::Response &);
void reserve_trips(const httplib::Request &, httplib::Response &);
void register_prioritize_fulfillments(httplib::Server &);
void detail_articles(const httplib::Request &, httplib::Response &);
struct SuspendPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_portfolios(const httplib::Request &, httplib::Response &);
struct PinToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_promotions(const httplib::Request &, httplib::Response &);
void register_settle_memberships(httplib::Server &);
void reserve_batches(const httplib::Request &, httplib::Response &);
void review_reviews(const httplib::Request &, httplib::Response &);
void register_rank_tickets(httplib::Server &);
void register_prioritize_courses(httplib::Server &);
struct ReconcilePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_portfolios(const httplib::Request &, httplib::Response &);
void register_cancel_prescriptions(httplib::Server &);
void track_menus(const httplib::Request &, httplib::Response &);
struct ReserveLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_rentals(const httplib::Request &, httplib::Response &);
struct DetailWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_discounts(const httplib::Request &, httplib::Response &);
void estimate_customers(const httplib::Request &, httplib::Response &);
struct TallyTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_enrollments(const httplib::Request &, httplib::Response &);
void register_reassign_projects(httplib::Server &);
struct DetailMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_categories(httplib::Server &);
struct PauseReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_products(const httplib::Request &, httplib::Response &);
void approve_loans(const httplib::Request &, httplib::Response &);
void cancel_assets(const httplib::Request &, httplib::Response &);
struct UnlockBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_payments(httplib::Server &);
struct DuplicateVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_tasks(httplib::Server &);
void plan_lots(const httplib::Request &, httplib::Response &);
void reserve_payments(const httplib::Request &, httplib::Response &);
void assign_reservations(const httplib::Request &, httplib::Response &);
void register_lock_patients(httplib::Server &);
void reopen_accounts(const httplib::Request &, httplib::Response &);
void archive_prescriptions(const httplib::Request &, httplib::Response &);
void close_articles(const httplib::Request &, httplib::Response &);
void publish_jobs(const httplib::Request &, httplib::Response &);
struct SuspendPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_venues(const httplib::Request &, httplib::Response &);
void restore_grants(const httplib::Request &, httplib::Response &);
void batch_guests(const httplib::Request &, httplib::Response &);
void rate_rentals(const httplib::Request &, httplib::Response &);
struct ApproveBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_claims(httplib::Server &);
void suspend_stores(const httplib::Request &, httplib::Response &);
void lock_leads(const httplib::Request &, httplib::Response &);
void confirm_units(const httplib::Request &, httplib::Response &);
void register_cancel_venues(httplib::Server &);
void suspend_tickets(const httplib::Request &, httplib::Response &);
void finalize_memberships(const httplib::Request &, httplib::Response &);
struct LockVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reconcile_periods(httplib::Server &);
void confirm_discounts(const httplib::Request &, httplib::Response &);
struct UnlockDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ScheduleTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_benefits(const httplib::Request &, httplib::Response &);
void finalize_workorders(const httplib::Request &, httplib::Response &);
void assign_fleets(const httplib::Request &, httplib::Response &);
struct ExtendTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_purchases(const httplib::Request &, httplib::Response &);
void assign_discounts(const httplib::Request &, httplib::Response &);
void summarize_milestones(const httplib::Request &, httplib::Response &);
void register_price_categories(httplib::Server &);
struct DuplicateCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_lessons(const httplib::Request &, httplib::Response &);
void register_rate_payouts(httplib::Server &);
void register_restore_batches(httplib::Server &);
void register_close_courses(httplib::Server &);
void register_pause_channels(httplib::Server &);
void list_departments(const httplib::Request &, httplib::Response &);
void register_estimate_tasks(httplib::Server &);
void resume_enrollments(const httplib::Request &, httplib::Response &);
void register_finalize_campaigns(httplib::Server &);
void register_reconcile_stores(httplib::Server &);
struct NotifyPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_prices(httplib::Server &);
void transfer_addresses(const httplib::Request &, httplib::Response &);
void create_budgets(const httplib::Request &, httplib::Response &);
void register_update_memberships(httplib::Server &);
struct SummarizeParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_contacts(const httplib::Request &, httplib::Response &);
void confirm_subscriptions(const httplib::Request &, httplib::Response &);
void register_activate_trainings(httplib::Server &);
void archive_invoices(const httplib::Request &, httplib::Response &);
void register_rate_benefits(httplib::Server &);
void summarize_collections(const httplib::Request &, httplib::Response &);
void notify_lessons(const httplib::Request &, httplib::Response &);
void rate_clinics(const httplib::Request &, httplib::Response &);
void settle_purchases(const httplib::Request &, httplib::Response &);
void split_kits(const httplib::Request &, httplib::Response &);
void notify_vendors(const httplib::Request &, httplib::Response &);
void reserve_segments(const httplib::Request &, httplib::Response &);
struct UnlockProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_reviews(const httplib::Request &, httplib::Response &);
void archive_discounts(const httplib::Request &, httplib::Response &);
void register_unlock_wishlists(httplib::Server &);
void plan_credits(const httplib::Request &, httplib::Response &);
void split_reviews(const httplib::Request &, httplib::Response &);
void register_summarize_benefits(httplib::Server &);
void register_settle_surveys(httplib::Server &);
void price_carriers(const httplib::Request &, httplib::Response &);
void register_assign_deliveries(httplib::Server &);
void schedule_shipments(const httplib::Request &, httplib::Response &);
void settle_prescriptions(const httplib::Request &, httplib::Response &);
void confirm_positions(const httplib::Request &, httplib::Response &);
void register_schedule_subscriptions(httplib::Server &);
void register_resume_rewards(httplib::Server &);
struct ScheduleReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_coupons(const httplib::Request &, httplib::Response &);
struct TransferVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_venues(httplib::Server &);
void approve_inspections(const httplib::Request &, httplib::Response &);
void register_update_enrollments(httplib::Server &);
void show_forecasts(const httplib::Request &, httplib::Response &);
struct ExtendProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_donations(const httplib::Request &, httplib::Response &);
struct PublishSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_trips(const httplib::Request &, httplib::Response &);
void create_transfers(const httplib::Request &, httplib::Response &);
void rank_deliveries(const httplib::Request &, httplib::Response &);
void price_enrollments(const httplib::Request &, httplib::Response &);
void transfer_positions(const httplib::Request &, httplib::Response &);
struct DetailDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_memberships(httplib::Server &);
void register_unlock_benefits(httplib::Server &);
struct ScheduleBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_tours(httplib::Server &);
struct ReviewProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_lessons(const httplib::Request &, httplib::Response &);
void activate_claims(const httplib::Request &, httplib::Response &);
void update_deliveries(const httplib::Request &, httplib::Response &);
struct PriceInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_reviews(httplib::Server &);
void transfer_balances(const httplib::Request &, httplib::Response &);
void register_update_transfers(httplib::Server &);
void register_merge_bookings(httplib::Server &);
void unlock_campaigns(const httplib::Request &, httplib::Response &);
void register_batch_payouts(httplib::Server &);
struct DuplicateEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_fleets(const httplib::Request &, httplib::Response &);
struct TransferRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_balances(const httplib::Request &, httplib::Response &);
void cancel_tours(const httplib::Request &, httplib::Response &);
struct LockEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_trips(httplib::Server &);
void activate_vehicles(const httplib::Request &, httplib::Response &);
void reopen_units(const httplib::Request &, httplib::Response &);
void settle_locations(const httplib::Request &, httplib::Response &);
void rank_bids(const httplib::Request &, httplib::Response &);
void extend_patients(const httplib::Request &, httplib::Response &);
struct ReassignClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_courses(const httplib::Request &, httplib::Response &);
struct ReassignFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_listings(const httplib::Request &, httplib::Response &);
void reconcile_balances(const httplib::Request &, httplib::Response &);
struct ListTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_articles(const httplib::Request &, httplib::Response &);
void reopen_warranties(const httplib::Request &, httplib::Response &);
void register_update_kits(httplib::Server &);
void cancel_prices(const httplib::Request &, httplib::Response &);
void rate_returns(const httplib::Request &, httplib::Response &);
void pin_clinics(const httplib::Request &, httplib::Response &);
void register_pause_plans(httplib::Server &);
struct ArchivePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_stores(const httplib::Request &, httplib::Response &);
void lock_rentals(const httplib::Request &, httplib::Response &);
void register_price_workorders(httplib::Server &);
void publish_listings(const httplib::Request &, httplib::Response &);
void register_show_budgets(httplib::Server &);
void register_create_packages(httplib::Server &);
struct UnlockDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_positions(const httplib::Request &, httplib::Response &);
void create_carts(const httplib::Request &, httplib::Response &);
void duplicate_periods(const httplib::Request &, httplib::Response &);
struct MergeProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_leads(const httplib::Request &, httplib::Response &);
void register_rate_bids(httplib::Server &);
void reopen_ratings(const httplib::Request &, httplib::Response &);
struct ScheduleRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_deliveries(httplib::Server &);
void tally_positions(const httplib::Request &, httplib::Response &);
void pause_ratings(const httplib::Request &, httplib::Response &);
void register_create_subscriptions(httplib::Server &);
void notify_deposits(const httplib::Request &, httplib::Response &);
void register_pause_leases(httplib::Server &);
struct SuspendDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_estimates(const httplib::Request &, httplib::Response &);
void submit_assets(const httplib::Request &, httplib::Response &);
struct PublishWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_resume_courses(httplib::Server &);
void reassign_articles(const httplib::Request &, httplib::Response &);
void register_activate_budgets(httplib::Server &);
struct ScheduleProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_leads(const httplib::Request &, httplib::Response &);
void register_price_memberships(httplib::Server &);
void merge_memberships(const httplib::Request &, httplib::Response &);
void update_milestones(const httplib::Request &, httplib::Response &);
void detail_trips(const httplib::Request &, httplib::Response &);
void reassign_tasks(const httplib::Request &, httplib::Response &);
void approve_visits(const httplib::Request &, httplib::Response &);
void detail_events(const httplib::Request &, httplib::Response &);
struct BatchVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_coupons(const httplib::Request &, httplib::Response &);
void show_departments(const httplib::Request &, httplib::Response &);
void confirm_fleets(const httplib::Request &, httplib::Response &);
void reserve_wishlists(const httplib::Request &, httplib::Response &);
void approve_memberships(const httplib::Request &, httplib::Response &);
struct SubmitFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_clinics(const httplib::Request &, httplib::Response &);
void transfer_contracts(const httplib::Request &, httplib::Response &);
void register_transfer_listings(httplib::Server &);
struct DetailTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_batches(const httplib::Request &, httplib::Response &);
void register_reschedule_timesheets(httplib::Server &);
void submit_itineraries(const httplib::Request &, httplib::Response &);
void publish_campaigns(const httplib::Request &, httplib::Response &);
void estimate_vouchers(const httplib::Request &, httplib::Response &);
struct ReassignAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_menus(httplib::Server &);
void notify_stores(const httplib::Request &, httplib::Response &);
struct ReserveVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_payouts(const httplib::Request &, httplib::Response &);
struct CloseBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_teams(const httplib::Request &, httplib::Response &);
void register_batch_categories(httplib::Server &);
void duplicate_appointments(const httplib::Request &, httplib::Response &);
void register_reserve_tours(httplib::Server &);
void reconcile_programs(const httplib::Request &, httplib::Response &);
struct ListInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_workorders(const httplib::Request &, httplib::Response &);
struct ActivateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_campaigns(const httplib::Request &, httplib::Response &);
void tally_transfers(const httplib::Request &, httplib::Response &);
void reschedule_packages(const httplib::Request &, httplib::Response &);
struct LockChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_categories(const httplib::Request &, httplib::Response &);
struct ConfirmAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_customers(httplib::Server &);
void track_invoices(const httplib::Request &, httplib::Response &);
void price_portfolios(const httplib::Request &, httplib::Response &);
void pause_badges(const httplib::Request &, httplib::Response &);
void summarize_allocations(const httplib::Request &, httplib::Response &);
void prioritize_categories(const httplib::Request &, httplib::Response &);
void submit_tours(const httplib::Request &, httplib::Response &);
struct ReserveExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_terms(const httplib::Request &, httplib::Response &);
void review_stores(const httplib::Request &, httplib::Response &);
void cancel_memberships(const httplib::Request &, httplib::Response &);
struct ScheduleReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_rentals(const httplib::Request &, httplib::Response &);
struct PinRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_credits(httplib::Server &);
void register_hold_tasks(httplib::Server &);
void confirm_timesheets(const httplib::Request &, httplib::Response &);
struct RankVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_courses(httplib::Server &);
struct RestoreMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CreateReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pause_coupons(httplib::Server &);
struct EstimateBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_facilities(httplib::Server &);
void duplicate_lessons(const httplib::Request &, httplib::Response &);
void register_transfer_departments(httplib::Server &);
struct FinalizeWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_guests(const httplib::Request &, httplib::Response &);
struct ReviewTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_purchases(const httplib::Request &, httplib::Response &);
struct TransferSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_drivers(const httplib::Request &, httplib::Response &);
void duplicate_tenants(const httplib::Request &, httplib::Response &);
void suspend_trips(const httplib::Request &, httplib::Response &);
void register_create_reviews(httplib::Server &);
void resume_tickets(const httplib::Request &, httplib::Response &);
void schedule_deposits(const httplib::Request &, httplib::Response &);
void archive_segments(const httplib::Request &, httplib::Response &);
void settle_visits(const httplib::Request &, httplib::Response &);
void register_restore_guests(httplib::Server &);
void lock_trainings(const httplib::Request &, httplib::Response &);
void plan_benefits(const httplib::Request &, httplib::Response &);
struct PriceBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PinFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_appointments(const httplib::Request &, httplib::Response &);
void assign_benefits(const httplib::Request &, httplib::Response &);
struct ReassignDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_lots(const httplib::Request &, httplib::Response &);
void reserve_ratings(const httplib::Request &, httplib::Response &);
void register_resume_discounts(httplib::Server &);
void reschedule_transfers(const httplib::Request &, httplib::Response &);
void register_summarize_balances(httplib::Server &);
struct ReassignLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_dispatches(httplib::Server &);
void register_activate_milestones(httplib::Server &);
void restore_portfolios(const httplib::Request &, httplib::Response &);
struct MergeSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_reservations(const httplib::Request &, httplib::Response &);
void pin_subscriptions(const httplib::Request &, httplib::Response &);
void update_ratings(const httplib::Request &, httplib::Response &);
void review_contracts(const httplib::Request &, httplib::Response &);
void tally_workorders(const httplib::Request &, httplib::Response &);
struct DuplicateShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reconcile_promotions(httplib::Server &);
struct LockCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_programs(httplib::Server &);
void register_detail_tickets(httplib::Server &);
struct ReserveInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CreateContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_returns(httplib::Server &);
struct RankExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_events(httplib::Server &);
void register_close_transfers(httplib::Server &);
struct DetailRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_prices(httplib::Server &);
void register_estimate_shifts(httplib::Server &);
void register_show_purchases(httplib::Server &);
struct ReconcileItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_shifts(const httplib::Request &, httplib::Response &);
struct SplitContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_terms(httplib::Server &);
void register_summarize_dispatches(httplib::Server &);
void notify_units(const httplib::Request &, httplib::Response &);
struct CloseClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_products(const httplib::Request &, httplib::Response &);
struct BatchTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_carts(const httplib::Request &, httplib::Response &);
struct ReopenContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_dispatches(const httplib::Request &, httplib::Response &);
struct BatchAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_projects(const httplib::Request &, httplib::Response &);
struct UnlockTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_proposals(const httplib::Request &, httplib::Response &);
void lock_proposals(const httplib::Request &, httplib::Response &);
struct PrioritizeBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_leases(const httplib::Request &, httplib::Response &);
void finalize_discounts(const httplib::Request &, httplib::Response &);
struct TallyJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_fleets(const httplib::Request &, httplib::Response &);
struct ApproveSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_milestones(httplib::Server &);
struct ResumeFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_prescriptions(const httplib::Request &, httplib::Response &);
struct ExtendDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_leads(httplib::Server &);
void transfer_payments(const httplib::Request &, httplib::Response &);
struct PriceToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_carriers(httplib::Server &);
void split_venues(const httplib::Request &, httplib::Response &);
void estimate_tickets(const httplib::Request &, httplib::Response &);
void schedule_courses(const httplib::Request &, httplib::Response &);
struct MergeBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApproveFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_positions(const httplib::Request &, httplib::Response &);
void notify_bookings(const httplib::Request &, httplib::Response &);
void price_positions(const httplib::Request &, httplib::Response &);
void price_reviews(const httplib::Request &, httplib::Response &);
struct ListBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_balances(const httplib::Request &, httplib::Response &);
void restore_listings(const httplib::Request &, httplib::Response &);
struct SuspendTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_promotions(const httplib::Request &, httplib::Response &);
struct ListCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_listings(const httplib::Request &, httplib::Response &);
void settle_receipts(const httplib::Request &, httplib::Response &);
void register_reschedule_trainings(httplib::Server &);
void reserve_vendors(const httplib::Request &, httplib::Response &);
struct ConfirmWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_allocations(httplib::Server &);
void resume_transfers(const httplib::Request &, httplib::Response &);
struct MergeProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_leads(const httplib::Request &, httplib::Response &);
struct LockCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_menus(const httplib::Request &, httplib::Response &);
void hold_drivers(const httplib::Request &, httplib::Response &);
void finalize_pickups(const httplib::Request &, httplib::Response &);
struct DetailFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_memberships(const httplib::Request &, httplib::Response &);
void track_prices(const httplib::Request &, httplib::Response &);
void resume_trips(const httplib::Request &, httplib::Response &);
struct LockStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_portfolios(const httplib::Request &, httplib::Response &);
void track_reviews(const httplib::Request &, httplib::Response &);
void register_publish_proposals(httplib::Server &);
void archive_devices(const httplib::Request &, httplib::Response &);
void register_reconcile_refunds(httplib::Server &);
struct LockRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_drivers(httplib::Server &);
void show_branches(const httplib::Request &, httplib::Response &);
void prioritize_tours(const httplib::Request &, httplib::Response &);
void register_reserve_promotions(httplib::Server &);
struct SubmitBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_listings(httplib::Server &);
void register_activate_tenants(httplib::Server &);
void notify_invoices(const httplib::Request &, httplib::Response &);
struct SubmitChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_positions(const httplib::Request &, httplib::Response &);
struct SuspendProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_programs(const httplib::Request &, httplib::Response &);
void resume_patients(const httplib::Request &, httplib::Response &);
void show_rewards(const httplib::Request &, httplib::Response &);
void register_tally_purchases(httplib::Server &);
void cancel_projects(const httplib::Request &, httplib::Response &);
void register_resume_channels(httplib::Server &);
struct MergeAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ClosePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_courses(httplib::Server &);
void register_reopen_venues(httplib::Server &);
void summarize_events(const httplib::Request &, httplib::Response &);
void rank_appointments(const httplib::Request &, httplib::Response &);
struct PrioritizeFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_positions(const httplib::Request &, httplib::Response &);
void lock_pickups(const httplib::Request &, httplib::Response &);
void pause_partners(const httplib::Request &, httplib::Response &);
struct PublishInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_projects(const httplib::Request &, httplib::Response &);
void activate_contracts(const httplib::Request &, httplib::Response &);
struct TransferBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_credits(const httplib::Request &, httplib::Response &);
struct SubmitBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_reviews(const httplib::Request &, httplib::Response &);
void register_plan_drivers(httplib::Server &);
struct ConfirmTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_dispatches(const httplib::Request &, httplib::Response &);
void register_resume_badges(httplib::Server &);
struct ApproveDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_badges(httplib::Server &);
void register_transfer_pledges(httplib::Server &);
void register_submit_batches(httplib::Server &);
void review_partners(const httplib::Request &, httplib::Response &);
struct UpdateAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_bids(const httplib::Request &, httplib::Response &);
void create_bookings(const httplib::Request &, httplib::Response &);
void transfer_products(const httplib::Request &, httplib::Response &);
void create_jobs(const httplib::Request &, httplib::Response &);
struct TransferCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_returns(const httplib::Request &, httplib::Response &);
struct SuspendChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_registrations(const httplib::Request &, httplib::Response &);
void prioritize_transfers(const httplib::Request &, httplib::Response &);
struct FinalizeBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_customers(const httplib::Request &, httplib::Response &);
struct HoldCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_discounts(const httplib::Request &, httplib::Response &);
void plan_projects(const httplib::Request &, httplib::Response &);
struct CreateWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_tickets(const httplib::Request &, httplib::Response &);
void transfer_rewards(const httplib::Request &, httplib::Response &);
void reopen_agreements(const httplib::Request &, httplib::Response &);
struct AssignTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_dispatches(httplib::Server &);
void register_notify_addresses(httplib::Server &);
void summarize_kits(const httplib::Request &, httplib::Response &);
void suspend_benefits(const httplib::Request &, httplib::Response &);
struct ResumeVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_units(const httplib::Request &, httplib::Response &);
struct ReassignCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_carriers(const httplib::Request &, httplib::Response &);
struct RateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_invoices(const httplib::Request &, httplib::Response &);
struct SummarizeInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CancelKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_bids(const httplib::Request &, httplib::Response &);
void reschedule_leads(const httplib::Request &, httplib::Response &);
struct ReviewWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_customers(const httplib::Request &, httplib::Response &);
void settle_articles(const httplib::Request &, httplib::Response &);
void restore_tours(const httplib::Request &, httplib::Response &);
void register_plan_patients(httplib::Server &);
void price_suppliers(const httplib::Request &, httplib::Response &);
void suspend_allocations(const httplib::Request &, httplib::Response &);
void lock_devices(const httplib::Request &, httplib::Response &);
void review_deliveries(const httplib::Request &, httplib::Response &);
struct TallyRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_visits(const httplib::Request &, httplib::Response &);
void register_rank_stores(httplib::Server &);
void cancel_estimates(const httplib::Request &, httplib::Response &);
void close_warranties(const httplib::Request &, httplib::Response &);
struct RescheduleGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_orders(const httplib::Request &, httplib::Response &);
struct ReviewDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_registrations(const httplib::Request &, httplib::Response &);
void reconcile_branches(const httplib::Request &, httplib::Response &);
void register_reopen_lots(httplib::Server &);
void split_projects(const httplib::Request &, httplib::Response &);
void register_reserve_guests(httplib::Server &);
void submit_shifts(const httplib::Request &, httplib::Response &);
struct PauseAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_payouts(const httplib::Request &, httplib::Response &);
void archive_reviews(const httplib::Request &, httplib::Response &);
struct ActivateGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RatePartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_tenants(httplib::Server &);
struct PauseWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_promotions(const httplib::Request &, httplib::Response &);
void register_notify_visits(httplib::Server &);
struct ArchiveCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_leases(const httplib::Request &, httplib::Response &);
void activate_bids(const httplib::Request &, httplib::Response &);
void submit_clinics(const httplib::Request &, httplib::Response &);
struct ReserveClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_carts(const httplib::Request &, httplib::Response &);
struct AssignDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_shipments(const httplib::Request &, httplib::Response &);
void register_cancel_inspections(httplib::Server &);
struct ExtendPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_rosters(const httplib::Request &, httplib::Response &);
struct CancelSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_contacts(const httplib::Request &, httplib::Response &);
struct EstimateVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_reviews(const httplib::Request &, httplib::Response &);
void close_workorders(const httplib::Request &, httplib::Response &);
struct TallyUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_categories(const httplib::Request &, httplib::Response &);
void update_lots(const httplib::Request &, httplib::Response &);
void reopen_purchases(const httplib::Request &, httplib::Response &);
void lock_bids(const httplib::Request &, httplib::Response &);
void reassign_deposits(const httplib::Request &, httplib::Response &);
void archive_vendors(const httplib::Request &, httplib::Response &);
void hold_quotes(const httplib::Request &, httplib::Response &);
void transfer_itineraries(const httplib::Request &, httplib::Response &);
void tally_expenses(const httplib::Request &, httplib::Response &);
struct PlanCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_dispatches(const httplib::Request &, httplib::Response &);
void rate_vendors(const httplib::Request &, httplib::Response &);
void register_reopen_wishlists(httplib::Server &);
struct PauseSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_expenses(httplib::Server &);
void register_review_carriers(httplib::Server &);
struct RescheduleListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_periods(const httplib::Request &, httplib::Response &);
void close_deliveries(const httplib::Request &, httplib::Response &);
void duplicate_positions(const httplib::Request &, httplib::Response &);
void register_suspend_courses(httplib::Server &);
void plan_promotions(const httplib::Request &, httplib::Response &);
void batch_forecasts(const httplib::Request &, httplib::Response &);
void register_tally_enrollments(httplib::Server &);
struct TransferLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_customers(const httplib::Request &, httplib::Response &);
void reassign_tenants(const httplib::Request &, httplib::Response &);
void reconcile_grants(const httplib::Request &, httplib::Response &);
void resume_contracts(const httplib::Request &, httplib::Response &);
void register_reconcile_menus(httplib::Server &);
void reassign_receipts(const httplib::Request &, httplib::Response &);
struct EstimatePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_budgets(const httplib::Request &, httplib::Response &);
void confirm_returns(const httplib::Request &, httplib::Response &);
struct ActivateTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_fleets(httplib::Server &);
void update_courses(const httplib::Request &, httplib::Response &);
void register_price_rewards(httplib::Server &);
void close_visits(const httplib::Request &, httplib::Response &);
void batch_tasks(const httplib::Request &, httplib::Response &);
void register_suspend_categories(httplib::Server &);
void register_estimate_events(httplib::Server &);
void reassign_installments(const httplib::Request &, httplib::Response &);
void register_create_plans(httplib::Server &);
void register_estimate_surveys(httplib::Server &);
void register_rate_inspections(httplib::Server &);
void register_merge_claims(httplib::Server &);
struct SummarizeReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_units(httplib::Server &);
void register_pause_devices(httplib::Server &);
void detail_deliveries(const httplib::Request &, httplib::Response &);
void price_menus(const httplib::Request &, httplib::Response &);
void activate_payments(const httplib::Request &, httplib::Response &);
void hold_fulfillments(const httplib::Request &, httplib::Response &);
void register_duplicate_orders(httplib::Server &);
void archive_quotes(const httplib::Request &, httplib::Response &);
void reconcile_quotes(const httplib::Request &, httplib::Response &);
void register_transfer_categories(httplib::Server &);
void reconcile_packages(const httplib::Request &, httplib::Response &);
void reopen_timesheets(const httplib::Request &, httplib::Response &);
struct ApprovePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_proposals(const httplib::Request &, httplib::Response &);
void cancel_terms(const httplib::Request &, httplib::Response &);
void cancel_channels(const httplib::Request &, httplib::Response &);
void confirm_stores(const httplib::Request &, httplib::Response &);
void reserve_returns(const httplib::Request &, httplib::Response &);
void notify_allocations(const httplib::Request &, httplib::Response &);
void review_batches(const httplib::Request &, httplib::Response &);
struct SuspendParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_vendors(const httplib::Request &, httplib::Response &);
void register_activate_events(httplib::Server &);
void merge_deliveries(const httplib::Request &, httplib::Response &);
void price_lots(const httplib::Request &, httplib::Response &);
void summarize_positions(const httplib::Request &, httplib::Response &);
void rank_warehouses(const httplib::Request &, httplib::Response &);
void estimate_prices(const httplib::Request &, httplib::Response &);
void register_publish_timesheets(httplib::Server &);
void confirm_itineraries(const httplib::Request &, httplib::Response &);
void summarize_rewards(const httplib::Request &, httplib::Response &);
void schedule_invoices(const httplib::Request &, httplib::Response &);
void batch_leases(const httplib::Request &, httplib::Response &);
struct TrackForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_inspections(httplib::Server &);
void register_assign_warehouses(httplib::Server &);
struct RescheduleProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_estimates(const httplib::Request &, httplib::Response &);
void register_transfer_programs(httplib::Server &);
void reopen_expenses(const httplib::Request &, httplib::Response &);
void duplicate_reviews(const httplib::Request &, httplib::Response &);
struct ReassignTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_trips(const httplib::Request &, httplib::Response &);
void cancel_proposals(const httplib::Request &, httplib::Response &);
struct ReviewPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_agreements(const httplib::Request &, httplib::Response &);
struct NotifyPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_tasks(const httplib::Request &, httplib::Response &);
struct ReserveRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_invoices(httplib::Server &);
struct ReservePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_suppliers(httplib::Server &);
void extend_quotes(const httplib::Request &, httplib::Response &);
struct RescheduleRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_listings(httplib::Server &);
struct ReopenProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimatePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_facilities(const httplib::Request &, httplib::Response &);
struct MergeCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_courses(const httplib::Request &, httplib::Response &);
struct HoldArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_credits(const httplib::Request &, httplib::Response &);
void approve_pledges(const httplib::Request &, httplib::Response &);
void approve_itineraries(const httplib::Request &, httplib::Response &);
struct ReserveForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_allocations(const httplib::Request &, httplib::Response &);
struct SubmitCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_menus(httplib::Server &);
struct MergeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_addresses(const httplib::Request &, httplib::Response &);
void settle_addresses(const httplib::Request &, httplib::Response &);
void register_rate_promotions(httplib::Server &);
struct SuspendProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_workorders(httplib::Server &);
void pin_leases(const httplib::Request &, httplib::Response &);
void list_credits(const httplib::Request &, httplib::Response &);
struct DuplicateCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_shifts(const httplib::Request &, httplib::Response &);
void restore_rewards(const httplib::Request &, httplib::Response &);
struct PlanWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_departments(const httplib::Request &, httplib::Response &);
void suspend_subscriptions(const httplib::Request &, httplib::Response &);
void reassign_coupons(const httplib::Request &, httplib::Response &);
void create_itineraries(const httplib::Request &, httplib::Response &);
struct BatchVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_warehouses(const httplib::Request &, httplib::Response &);
void register_finalize_returns(httplib::Server &);
void register_price_accounts(httplib::Server &);
void reschedule_patients(const httplib::Request &, httplib::Response &);
struct ReserveClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_estimates(const httplib::Request &, httplib::Response &);
struct ReserveQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_pickups(const httplib::Request &, httplib::Response &);
struct PauseSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_reviews(const httplib::Request &, httplib::Response &);
void register_prioritize_warehouses(httplib::Server &);
struct PauseWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_batches(httplib::Server &);
void rank_invoices(const httplib::Request &, httplib::Response &);
void register_publish_enrollments(httplib::Server &);
void register_batch_orders(httplib::Server &);
void register_schedule_grants(httplib::Server &);
void approve_kits(const httplib::Request &, httplib::Response &);
void prioritize_reservations(const httplib::Request &, httplib::Response &);
struct DuplicateVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_cancel_installments(httplib::Server &);
struct SettleBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_rewards(const httplib::Request &, httplib::Response &);
void reopen_courses(const httplib::Request &, httplib::Response &);
void reserve_coupons(const httplib::Request &, httplib::Response &);
void reserve_deliveries(const httplib::Request &, httplib::Response &);
void update_plans(const httplib::Request &, httplib::Response &);
void list_refunds(const httplib::Request &, httplib::Response &);
struct ReviewTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_inspections(const httplib::Request &, httplib::Response &);
void update_warehouses(const httplib::Request &, httplib::Response &);
void rank_locations(const httplib::Request &, httplib::Response &);
void estimate_batches(const httplib::Request &, httplib::Response &);
struct PlanDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_locations(httplib::Server &);
void summarize_forecasts(const httplib::Request &, httplib::Response &);
struct ResumeInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ClosePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_subscriptions(httplib::Server &);
void batch_stores(const httplib::Request &, httplib::Response &);
struct ArchiveProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_trainings(const httplib::Request &, httplib::Response &);
void submit_venues(const httplib::Request &, httplib::Response &);
struct PrioritizeKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_locations(const httplib::Request &, httplib::Response &);
void prioritize_prescriptions(const httplib::Request &, httplib::Response &);
void reopen_rentals(const httplib::Request &, httplib::Response &);
struct MergePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_locations(const httplib::Request &, httplib::Response &);
struct SettleInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_enrollments(const httplib::Request &, httplib::Response &);
struct LockClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestorePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_deposits(const httplib::Request &, httplib::Response &);
void prioritize_donations(const httplib::Request &, httplib::Response &);
void assign_patients(const httplib::Request &, httplib::Response &);
void assign_kits(const httplib::Request &, httplib::Response &);
void list_units(const httplib::Request &, httplib::Response &);
void cancel_facilities(const httplib::Request &, httplib::Response &);
void approve_campaigns(const httplib::Request &, httplib::Response &);
struct ReconcileTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_rewards(const httplib::Request &, httplib::Response &);
void register_price_promotions(httplib::Server &);
void restore_facilities(const httplib::Request &, httplib::Response &);
void register_merge_events(httplib::Server &);
void prioritize_vehicles(const httplib::Request &, httplib::Response &);
void notify_projects(const httplib::Request &, httplib::Response &);
void confirm_prices(const httplib::Request &, httplib::Response &);
void reschedule_prescriptions(const httplib::Request &, httplib::Response &);
void create_discounts(const httplib::Request &, httplib::Response &);
void assign_projects(const httplib::Request &, httplib::Response &);
struct ClosePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_drivers(const httplib::Request &, httplib::Response &);
void merge_stores(const httplib::Request &, httplib::Response &);
struct SummarizeSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_returns(const httplib::Request &, httplib::Response &);
void register_approve_subscriptions(httplib::Server &);
void duplicate_forecasts(const httplib::Request &, httplib::Response &);
void track_enrollments(const httplib::Request &, httplib::Response &);
void price_channels(const httplib::Request &, httplib::Response &);
void reassign_collections(const httplib::Request &, httplib::Response &);
void schedule_leads(const httplib::Request &, httplib::Response &);
void register_archive_channels(httplib::Server &);
struct MergeShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_purchases(const httplib::Request &, httplib::Response &);
struct DuplicatePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_deposits(const httplib::Request &, httplib::Response &);
void merge_rewards(const httplib::Request &, httplib::Response &);
void duplicate_tickets(const httplib::Request &, httplib::Response &);
void show_tenants(const httplib::Request &, httplib::Response &);
void extend_fleets(const httplib::Request &, httplib::Response &);
struct RestoreTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_registrations(httplib::Server &);
void register_duplicate_estimates(httplib::Server &);
void cancel_coupons(const httplib::Request &, httplib::Response &);
void tally_quotes(const httplib::Request &, httplib::Response &);
struct SubmitRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_carriers(const httplib::Request &, httplib::Response &);
void register_archive_units(httplib::Server &);
void register_notify_credits(httplib::Server &);
void pin_articles(const httplib::Request &, httplib::Response &);
void register_duplicate_accounts(httplib::Server &);
struct FinalizePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_estimates(const httplib::Request &, httplib::Response &);
void extend_promotions(const httplib::Request &, httplib::Response &);
void tally_shipments(const httplib::Request &, httplib::Response &);
struct RescheduleBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_packages(const httplib::Request &, httplib::Response &);
void price_parcels(const httplib::Request &, httplib::Response &);
void reassign_quotes(const httplib::Request &, httplib::Response &);
void estimate_deliveries(const httplib::Request &, httplib::Response &);
struct TransferParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_bookings(const httplib::Request &, httplib::Response &);
void hold_warehouses(const httplib::Request &, httplib::Response &);
void hold_expenses(const httplib::Request &, httplib::Response &);
void register_transfer_fulfillments(httplib::Server &);
struct BatchFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_claims(const httplib::Request &, httplib::Response &);
void restore_proposals(const httplib::Request &, httplib::Response &);
struct UpdateProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_collections(const httplib::Request &, httplib::Response &);
void confirm_pickups(const httplib::Request &, httplib::Response &);
void register_duplicate_jobs(httplib::Server &);
void reschedule_milestones(const httplib::Request &, httplib::Response &);
void reserve_products(const httplib::Request &, httplib::Response &);
void unlock_appointments(const httplib::Request &, httplib::Response &);
void register_list_discounts(httplib::Server &);
struct RateAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_projects(httplib::Server &);
struct LockContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_wishlists(const httplib::Request &, httplib::Response &);
void register_plan_prices(httplib::Server &);
void batch_bookings(const httplib::Request &, httplib::Response &);
void merge_tenants(const httplib::Request &, httplib::Response &);
void reconcile_reviews(const httplib::Request &, httplib::Response &);
void reconcile_payouts(const httplib::Request &, httplib::Response &);
void restore_periods(const httplib::Request &, httplib::Response &);
void tally_batches(const httplib::Request &, httplib::Response &);
void register_prioritize_loans(httplib::Server &);
void register_detail_installments(httplib::Server &);
void tally_inspections(const httplib::Request &, httplib::Response &);
void register_duplicate_wishlists(httplib::Server &);
void register_unlock_shifts(httplib::Server &);
struct ReserveLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_bookings(const httplib::Request &, httplib::Response &);
void lock_subscriptions(const httplib::Request &, httplib::Response &);
void create_branches(const httplib::Request &, httplib::Response &);
void cancel_lessons(const httplib::Request &, httplib::Response &);
void prioritize_bids(const httplib::Request &, httplib::Response &);
void register_cancel_plans(httplib::Server &);
void summarize_memberships(const httplib::Request &, httplib::Response &);

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/visits/plan", plan_visits},
    {"/bids/transfer/(.+)", transfer_bids},
    {"/rewards/hold", hold_rewards},
    {"/accounts/pause", pause_accounts},
    {"/fleets/close/(.+)", close_fleets},
    {"/facilities/submit", submit_facilities},
    {"/tasks/summarize", summarize_tasks},
    {"/vendors/activate", activate_vendors},
    {"/categories/pause", pause_categories},
    {"/deposits/cancel", cancel_deposits},
    {"/plans/resume", resume_plans},
    {"/discounts/reserve", reserve_discounts},
    {"/purchases/submit", submit_purchases},
    {"/prescriptions/suspend", suspend_prescriptions},
    {"/grants/pin", pin_grants},
    {"/discounts/hold", hold_discounts},
    {"/bookings/assign", assign_bookings},
    {"/ratings/settle", settle_ratings},
    {"/invoices/prioritize", prioritize_invoices},
    {"/payouts/estimate", estimate_payouts},
    {"/orders/lock", lock_orders},
    {"/portfolios/suspend", suspend_portfolios},
    {"/warranties/reschedule/(.+)", reschedule_warranties},
    {"/coupons/submit", submit_coupons},
    {"/trips/close", close_trips},
    {"/patients/pin", pin_patients},
    {"/locations/restore", restore_locations},
    {"/guests/rank", rank_guests},
    {"/accounts/merge", merge_accounts},
    {"/periods/prioritize", prioritize_periods},
    {"/donations/batch", batch_donations},
    {"/forecasts/extend", extend_forecasts},
    {"/lots/approve", approve_lots},
    {"/drivers/summarize", summarize_drivers},
    {"/invoices/settle", settle_invoices},
    {"/drivers/finalize", finalize_drivers},
    {"/projects/hold", hold_projects},
    {"/bookings/submit", submit_bookings},
    {"/donations/approve", approve_donations},
    {"/reviews/approve", approve_reviews},
    {"/enrollments/suspend", suspend_enrollments},
    {"/reservations/merge", merge_reservations},
    {"/itineraries/track", track_itineraries},
    {"/lessons/activate", activate_lessons},
    {"/deposits/batch", batch_deposits},
    {"/addresses/update", update_addresses},
    {"/visits/prioritize", prioritize_visits},
    {"/reviews/tally", tally_reviews},
    {"/prices/suspend", suspend_prices},
    {"/refunds/duplicate", duplicate_refunds},
    {"/warehouses/show", show_warehouses},
    {"/quotes/schedule", schedule_quotes},
    {"/tours/reopen", reopen_tours},
    {"/credits/update", update_credits},
    {"/batches/reserve", reserve_batches},
    {"/reviews/review", review_reviews},
    {"/portfolios/unlock/(.+)", unlock_portfolios},
    {"/menus/track", track_menus},
    {"/loans/approve", approve_loans},
    {"/payments/reserve", reserve_payments},
    {"/venues/suspend", suspend_venues},
    {"/grants/restore", restore_grants},
    {"/tickets/suspend", suspend_tickets},
    {"/discounts/confirm", confirm_discounts},
    {"/workorders/finalize", finalize_workorders},
    {"/purchases/batch", batch_purchases},
    {"/milestones/summarize", summarize_milestones},
    {"/lessons/pin", pin_lessons},
    {"/contacts/plan/(.+)", plan_contacts},
    {"/clinics/rate", rate_clinics},
    {"/kits/split", split_kits},
    {"/discounts/archive/(.+)", archive_discounts},
    {"/credits/plan", plan_credits},
    {"/forecasts/show", show_forecasts},
    {"/donations/track", track_donations},
    {"/enrollments/price", price_enrollments},
    {"/claims/activate", activate_claims},
    {"/balances/transfer", transfer_balances},
    {"/balances/hold", hold_balances},
    {"/vehicles/activate", activate_vehicles},
    {"/bids/rank", rank_bids},
    {"/patients/extend", extend_patients},
    {"/balances/reconcile", reconcile_balances},
    {"/warranties/reopen", reopen_warranties},
    {"/clinics/pin", pin_clinics},
    {"/listings/publish", publish_listings},
    {"/carts/create", create_carts},
    {"/ratings/pause", pause_ratings},
    {"/deposits/notify/(.+)", notify_deposits},
    {"/leads/reopen", reopen_leads},
    {"/trips/detail", detail_trips},
    {"/visits/approve", approve_visits},
    {"/coupons/resume", resume_coupons},
    {"/fleets/confirm", confirm_fleets},
    {"/stores/notify", notify_stores},
    {"/teams/archive", archive_teams},
    {"/programs/reconcile", reconcile_programs},
    {"/workorders/duplicate", duplicate_workorders},
    {"/transfers/tally", tally_transfers},
    {"/packages/reschedule", reschedule_packages},
    {"/invoices/track", track_invoices},
    {"/categories/prioritize", prioritize_categories},
    {"/tours/submit", submit_tours},
    {"/memberships/cancel", cancel_memberships},
    {"/timesheets/confirm/(.+)", confirm_timesheets},
    {"/lessons/duplicate/(.+)", duplicate_lessons},
    {"/guests/settle", settle_guests},
    {"/drivers/merge", merge_drivers},
    {"/tenants/duplicate", duplicate_tenants},
    {"/trips/suspend", suspend_trips},
    {"/trainings/lock", lock_trainings},
    {"/portfolios/restore", restore_portfolios},
    {"/reservations/restore", restore_reservations},
    {"/subscriptions/pin", pin_subscriptions},
    {"/ratings/update", update_ratings},
    {"/shifts/batch/(.+)", batch_shifts},
    {"/products/notify", notify_products},
    {"/carts/extend/(.+)", extend_carts},
    {"/dispatches/publish/(.+)", publish_dispatches},
    {"/leases/review", review_leases},
    {"/payments/transfer", transfer_payments},
    {"/tickets/estimate", estimate_tickets},
    {"/positions/reassign", reassign_positions},
    {"/bookings/notify/(.+)", notify_bookings},
    {"/positions/price/(.+)", price_positions},
    {"/listings/suspend", suspend_listings},
    {"/transfers/resume", resume_transfers},
    {"/menus/resume", resume_menus},
    {"/trips/resume/(.+)", resume_trips},
    {"/portfolios/lock", lock_portfolios},
    {"/reviews/track", track_reviews},
    {"/devices/archive", archive_devices},
    {"/branches/show", show_branches},
    {"/tours/prioritize", prioritize_tours},
    {"/positions/suspend/(.+)", suspend_positions},
    {"/programs/create", create_programs},
    {"/patients/resume", resume_patients},
    {"/rewards/show", show_rewards},
    {"/appointments/rank", rank_appointments},
    {"/partners/pause", pause_partners},
    {"/projects/list", list_projects},
    {"/contracts/activate", activate_contracts},
    {"/credits/activate", activate_credits},
    {"/partners/review", review_partners},
    {"/products/transfer", transfer_products},
    {"/returns/suspend", suspend_returns},
    {"/kits/summarize", summarize_kits},
    {"/units/transfer", transfer_units},
    {"/invoices/duplicate", duplicate_invoices},
    {"/bids/hold", hold_bids},
    {"/customers/assign", assign_customers},
    {"/articles/settle", settle_articles},
    {"/devices/lock", lock_devices},
    {"/visits/cancel", cancel_visits},
    {"/estimates/cancel", cancel_estimates},
    {"/projects/split", split_projects},
    {"/payouts/confirm", confirm_payouts},
    {"/bids/activate", activate_bids},
    {"/shipments/price", price_shipments},
    {"/contacts/update", update_contacts},
    {"/reviews/plan", plan_reviews},
    {"/purchases/reopen", reopen_purchases},
    {"/bids/lock", lock_bids},
    {"/vendors/archive", archive_vendors},
    {"/itineraries/transfer", transfer_itineraries},
    {"/expenses/tally", tally_expenses},
    {"/dispatches/pin", pin_dispatches},
    {"/periods/reserve", reserve_periods},
    {"/deliveries/close", close_deliveries},
    {"/positions/duplicate", duplicate_positions},
    {"/customers/archive", archive_customers},
    {"/grants/reconcile", reconcile_grants},
    {"/returns/confirm", confirm_returns},
    {"/courses/update", update_courses},
    {"/visits/close", close_visits},
    {"/tasks/batch/(.+)", batch_tasks},
    {"/installments/reassign", reassign_installments},
    {"/menus/price", price_menus},
    {"/payments/activate", activate_payments},
    {"/channels/cancel", cancel_channels},
    {"/returns/reserve", reserve_returns},
    {"/batches/review", review_batches},
    {"/lots/price", price_lots},
    {"/rewards/summarize", summarize_rewards},
    {"/invoices/schedule", schedule_invoices},
    {"/estimates/create", create_estimates},
    {"/proposals/cancel", cancel_proposals},
    {"/quotes/extend", extend_quotes},
    {"/facilities/notify", notify_facilities},
    {"/courses/assign", assign_courses},
    {"/credits/cancel/(.+)", cancel_credits},
    {"/pledges/approve", approve_pledges},
    {"/itineraries/approve", approve_itineraries},
    {"/allocations/list", list_allocations},
    {"/addresses/price", price_addresses},
    {"/leases/pin", pin_leases},
    {"/credits/list", list_credits},
    {"/shifts/detail", detail_shifts},
    {"/rewards/restore", restore_rewards},
    {"/subscriptions/suspend", suspend_subscriptions},
    {"/warehouses/settle/(.+)", settle_warehouses},
    {"/estimates/batch", batch_estimates},
    {"/pickups/settle", settle_pickups},
    {"/reviews/restore", restore_reviews},
    {"/invoices/rank", rank_invoices},
    {"/kits/approve", approve_kits},
    {"/reservations/prioritize", prioritize_reservations},
    {"/rewards/detail", detail_rewards},
    {"/courses/reopen", reopen_courses},
    {"/coupons/reserve", reserve_coupons},
    {"/warehouses/update", update_warehouses},
    {"/stores/batch", batch_stores},
    {"/venues/submit", submit_venues},
    {"/locations/merge", merge_locations},
    {"/rentals/reopen", reopen_rentals},
    {"/deposits/submit", submit_deposits},
    {"/patients/assign", assign_patients},
    {"/units/list", list_units},
    {"/facilities/cancel/(.+)", cancel_facilities},
    {"/campaigns/approve", approve_campaigns},
    {"/vehicles/prioritize", prioritize_vehicles},
    {"/prices/confirm", confirm_prices},
    {"/discounts/create", create_discounts},
    {"/stores/merge", merge_stores},
    {"/returns/estimate", estimate_returns},
    {"/forecasts/duplicate", duplicate_forecasts},
    {"/channels/price", price_channels},
    {"/fleets/extend", extend_fleets},
    {"/coupons/cancel/(.+)", cancel_coupons},
    {"/quotes/tally", tally_quotes},
    {"/articles/pin", pin_articles},
    {"/estimates/settle", settle_estimates},
    {"/promotions/extend", extend_promotions},
    {"/packages/confirm", confirm_packages},
    {"/parcels/price", price_parcels},
    {"/deliveries/estimate", estimate_deliveries},
    {"/bookings/cancel", cancel_bookings},
    {"/claims/notify", notify_claims},
    {"/collections/finalize", finalize_collections},
    {"/products/reserve", reserve_products},
    {"/wishlists/restore", restore_wishlists},
    {"/payouts/reconcile", reconcile_payouts},
    {"/batches/tally/(.+)", tally_batches},
    {"/bookings/approve", approve_bookings},
    {"/lessons/cancel/(.+)", cancel_lessons},
    {"/bids/prioritize", prioritize_bids},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/packages/assign", AssignPackagesHandler{});
    server->Post("/transfers/approve", ApproveTransfersHandler{});
    server->Post("/orders/update", UpdateOrdersHandler{});
    server->Post("/kits/publish", PublishKitsHandler{});
    server->Post("/payouts/assign", AssignPayoutsHandler{});
    server->Post("/events/split", SplitEventsHandler{});
    server->Post("/credits/submit", SubmitCreditsHandler{});
    server->Post("/expenses/assign", AssignExpensesHandler{});
    server->Post("/menus/plan", PlanMenusHandler{});
    server->Post("/surveys/finalize", FinalizeSurveysHandler{});
    server->Post("/guests/hold", HoldGuestsHandler{});
    server->Post("/carts/lock", LockCartsHandler{});
    server->Post("/carts/summarize", SummarizeCartsHandler{});
    server->Post("/teams/price", PriceTeamsHandler{});
    server->Post("/visits/track", TrackVisitsHandler{});
    server->Post("/invoices/close", CloseInvoicesHandler{});
    server->Post("/carriers/schedule/(.+)", ScheduleCarriersHandler{});
    server->Post("/forecasts/estimate", EstimateForecastsHandler{});
    server->Post("/subscriptions/cancel", CancelSubscriptionsHandler{});
    server->Post("/warehouses/activate", ActivateWarehousesHandler{});
    server->Post("/carriers/show", ShowCarriersHandler{});
    server->Post("/dispatches/price", PriceDispatchesHandler{});
    server->Post("/vouchers/archive/(.+)", ArchiveVouchersHandler{});
    server->Post("/dispatches/restore", RestoreDispatchesHandler{});
    server->Post("/events/reassign", ReassignEventsHandler{});
    server->Post("/collections/pin", PinCollectionsHandler{});
    server->Post("/receipts/lock", LockReceiptsHandler{});
    server->Post("/allocations/show", ShowAllocationsHandler{});
    server->Post("/benefits/cancel", CancelBenefitsHandler{});
    server->Post("/visits/pin/(.+)", PinVisitsHandler{});
    server->Post("/rentals/summarize", SummarizeRentalsHandler{});
    server->Post("/appointments/schedule", ScheduleAppointmentsHandler{});
    server->Post("/budgets/lock", LockBudgetsHandler{});
    server->Post("/devices/show", ShowDevicesHandler{});
    server->Post("/warranties/schedule", ScheduleWarrantiesHandler{});
    server->Post("/programs/detail", DetailProgramsHandler{});
    server->Post("/quotes/show", ShowQuotesHandler{});
    server->Post("/devices/reconcile", ReconcileDevicesHandler{});
    server->Post("/lessons/merge", MergeLessonsHandler{});
    server->Post("/events/plan", PlanEventsHandler{});
    server->Post("/articles/finalize", FinalizeArticlesHandler{});
    server->Post("/parcels/reconcile", ReconcileParcelsHandler{});
    server->Post("/invoices/split", SplitInvoicesHandler{});
    server->Post("/customers/reassign", ReassignCustomersHandler{});
    server->Post("/events/reopen", ReopenEventsHandler{});
    server->Post("/payouts/suspend", SuspendPayoutsHandler{});
    server->Post("/teams/restore", RestoreTeamsHandler{});
    server->Post("/packages/suspend/(.+)", SuspendPackagesHandler{});
    server->Post("/tours/pin", PinToursHandler{});
    server->Post("/patients/reconcile", ReconcilePatientsHandler{});
    server->Post("/leases/reserve", ReserveLeasesHandler{});
    server->Post("/warranties/detail", DetailWarrantiesHandler{});
    server->Post("/trainings/tally", TallyTrainingsHandler{});
    server->Post("/memberships/detail", DetailMembershipsHandler{});
    server->Post("/reviews/pause", PauseReviewsHandler{});
    server->Post("/badges/unlock", UnlockBadgesHandler{});
    server->Post("/vouchers/duplicate", DuplicateVouchersHandler{});
    server->Post("/pickups/suspend", SuspendPickupsHandler{});
    server->Post("/branches/approve", ApproveBranchesHandler{});
    server->Post("/vendors/lock", LockVendorsHandler{});
    server->Post("/appointments/pause", PauseAppointmentsHandler{});
    server->Post("/shifts/plan", PlanShiftsHandler{});
    server->Post("/dispatches/unlock", UnlockDispatchesHandler{});
    server->Post("/jobs/confirm", ConfirmJobsHandler{});
    server->Post("/teams/schedule", ScheduleTeamsHandler{});
    server->Post("/transfers/extend/(.+)", ExtendTransfersHandler{});
    server->Post("/campaigns/duplicate", DuplicateCampaignsHandler{});
    server->Post("/plans/notify", NotifyPlansHandler{});
    server->Post("/parcels/summarize", SummarizeParcelsHandler{});
    server->Post("/products/unlock", UnlockProductsHandler{});
    server->Post("/reservations/schedule/(.+)", ScheduleReservationsHandler{});
    server->Post("/visits/transfer", TransferVisitsHandler{});
    server->Post("/products/extend", ExtendProductsHandler{});
    server->Post("/surveys/publish", PublishSurveysHandler{});
    server->Post("/donations/detail", DetailDonationsHandler{});
    server->Post("/batches/schedule", ScheduleBatchesHandler{});
    server->Post("/proposals/review", ReviewProposalsHandler{});
    server->Post("/channels/assign", AssignChannelsHandler{});
    server->Post("/inspections/price", PriceInspectionsHandler{});
    server->Post("/enrollments/duplicate", DuplicateEnrollmentsHandler{});
    server->Post("/registrations/transfer", TransferRegistrationsHandler{});
    server->Post("/enrollments/lock", LockEnrollmentsHandler{});
    server->Post("/claims/reassign", ReassignClaimsHandler{});
    server->Post("/facilities/reassign", ReassignFacilitiesHandler{});
    server->Post("/timesheets/list", ListTimesheetsHandler{});
    server->Post("/trainings/reconcile", ReconcileTrainingsHandler{});
    server->Post("/pickups/archive", ArchivePickupsHandler{});
    server->Post("/drivers/unlock", UnlockDriversHandler{});
    server->Post("/products/merge", MergeProductsHandler{});
    server->Post("/rosters/schedule", ScheduleRostersHandler{});
    server->Post("/dispatches/merge", MergeDispatchesHandler{});
    server->Post("/carriers/rank", RankCarriersHandler{});
    server->Post("/drivers/suspend", SuspendDriversHandler{});
    server->Post("/warehouses/publish", PublishWarehousesHandler{});
    server->Post("/enrollments/settle", SettleEnrollmentsHandler{});
    server->Post("/teams/update", UpdateTeamsHandler{});
    server->Post("/projects/schedule", ScheduleProjectsHandler{});
    server->Post("/venues/batch", BatchVenuesHandler{});
    server->Post("/fleets/submit", SubmitFleetsHandler{});
    server->Post("/products/summarize", SummarizeProductsHandler{});
    server->Post("/tenants/detail", DetailTenantsHandler{});
    server->Post("/inspections/lock", LockInspectionsHandler{});
    server->Post("/addresses/reassign", ReassignAddressesHandler{});
    server->Post("/venues/reserve", ReserveVenuesHandler{});
    server->Post("/branches/close", CloseBranchesHandler{});
    server->Post("/installments/list", ListInstallmentsHandler{});
    server->Post("/registrations/activate/(.+)", ActivateRegistrationsHandler{});
    server->Post("/batches/unlock", UnlockBatchesHandler{});
    server->Post("/warranties/batch", BatchWarrantiesHandler{});
    server->Post("/partners/lock", LockPartnersHandler{});
    server->Post("/channels/lock", LockChannelsHandler{});
    server->Post("/proposals/update", UpdateProposalsHandler{});
    server->Post("/agreements/confirm", ConfirmAgreementsHandler{});
    server->Post("/expenses/reserve", ReserveExpensesHandler{});
    server->Post("/installments/split", SplitInstallmentsHandler{});
    server->Post("/rosters/transfer", TransferRostersHandler{});
    server->Post("/receipts/schedule", ScheduleReceiptsHandler{});
    server->Post("/rewards/pin", PinRewardsHandler{});
    server->Post("/vouchers/rank", RankVouchersHandler{});
    server->Post("/memberships/restore", RestoreMembershipsHandler{});
    server->Post("/guests/summarize", SummarizeGuestsHandler{});
    server->Post("/returns/create", CreateReturnsHandler{});
    server->Post("/budgets/estimate", EstimateBudgetsHandler{});
    server->Post("/warehouses/finalize", FinalizeWarehousesHandler{});
    server->Post("/transfers/review", ReviewTransfersHandler{});
    server->Post("/surveys/transfer", TransferSurveysHandler{});
    server->Post("/balances/price", PriceBalancesHandler{});
    server->Post("/facilities/pin", PinFacilitiesHandler{});
    server->Post("/dispatches/reassign", ReassignDispatchesHandler{});
    server->Post("/loans/reassign", ReassignLoansHandler{});
    server->Post("/seasons/merge", MergeSeasonsHandler{});
    server->Post("/shipments/duplicate", DuplicateShipmentsHandler{});
    server->Post("/drivers/reschedule", RescheduleDriversHandler{});
    server->Post("/carriers/lock", LockCarriersHandler{});
    server->Post("/channels/restore", RestoreChannelsHandler{});
    server->Post("/inspections/reserve", ReserveInspectionsHandler{});
    server->Post("/contracts/unlock", UnlockContractsHandler{});
    server->Post("/contacts/create", CreateContactsHandler{});
    server->Post("/expenses/rank", RankExpensesHandler{});
    server->Post("/collections/pause", PauseCollectionsHandler{});
    server->Post("/ratings/detail", DetailRatingsHandler{});
    server->Post("/itineraries/reconcile", ReconcileItinerariesHandler{});
    server->Post("/contacts/split", SplitContactsHandler{});
    server->Post("/claims/close", CloseClaimsHandler{});
    server->Post("/expenses/finalize", FinalizeExpensesHandler{});
    server->Post("/terms/batch/(.+)", BatchTermsHandler{});
    server->Post("/contracts/reopen", ReopenContractsHandler{});
    server->Post("/appointments/batch", BatchAppointmentsHandler{});
    server->Post("/transfers/unlock", UnlockTransfersHandler{});
    server->Post("/bookings/prioritize", PrioritizeBookingsHandler{});
    server->Post("/coupons/merge", MergeCouponsHandler{});
    server->Post("/jobs/tally", TallyJobsHandler{});
    server->Post("/seasons/approve", ApproveSeasonsHandler{});
    server->Post("/fulfillments/resume", ResumeFulfillmentsHandler{});
    server->Post("/discounts/extend", ExtendDiscountsHandler{});
    server->Post("/tours/price", PriceToursHandler{});
    server->Post("/warranties/settle", SettleWarrantiesHandler{});
    server->Post("/branches/merge", MergeBranchesHandler{});
    server->Post("/fulfillments/approve", ApproveFulfillmentsHandler{});
    server->Post("/budgets/list", ListBudgetsHandler{});
    server->Post("/timesheets/suspend", SuspendTimesheetsHandler{});
    server->Post("/customers/summarize", SummarizeCustomersHandler{});
    server->Post("/collections/list", ListCollectionsHandler{});
    server->Post("/warranties/confirm", ConfirmWarrantiesHandler{});
    server->Post("/projects/merge", MergeProjectsHandler{});
    server->Post("/vendors/assign", AssignVendorsHandler{});
    server->Post("/coupons/lock/(.+)", LockCouponsHandler{});
    server->Post("/fulfillments/detail", DetailFulfillmentsHandler{});
    server->Post("/stores/lock", LockStoresHandler{});
    server->Post("/rosters/lock", LockRostersHandler{});
    server->Post("/bids/submit", SubmitBidsHandler{});
    server->Post("/positions/rank", RankPositionsHandler{});
    server->Post("/channels/submit", SubmitChannelsHandler{});
    server->Post("/agreements/close", CloseAgreementsHandler{});
    server->Post("/proposals/suspend", SuspendProposalsHandler{});
    server->Post("/rosters/list", ListRostersHandler{});
    server->Post("/addresses/merge", MergeAddressesHandler{});
    server->Post("/payments/close", ClosePaymentsHandler{});
    server->Post("/fleets/prioritize", PrioritizeFleetsHandler{});
    server->Post("/invoices/publish", PublishInvoicesHandler{});
    server->Post("/bookings/transfer", TransferBookingsHandler{});
    server->Post("/branches/submit/(.+)", SubmitBranchesHandler{});
    server->Post("/tasks/confirm", ConfirmTasksHandler{});
    server->Post("/deliveries/approve", ApproveDeliveriesHandler{});
    server->Post("/allocations/update", UpdateAllocationsHandler{});
    server->Post("/contracts/list", ListContractsHandler{});
    server->Post("/campaigns/transfer", TransferCampaignsHandler{});
    server->Post("/channels/suspend", SuspendChannelsHandler{});
    server->Post("/badges/finalize", FinalizeBadgesHandler{});
    server->Post("/collections/hold/(.+)", HoldCollectionsHandler{});
    server->Post("/warranties/create", CreateWarrantiesHandler{});
    server->Post("/tenants/assign", AssignTenantsHandler{});
    server->Post("/vehicles/resume", ResumeVehiclesHandler{});
    server->Post("/credits/reassign/(.+)", ReassignCreditsHandler{});
    server->Post("/subscriptions/split", SplitSubscriptionsHandler{});
    server->Post("/expenses/rate", RateExpensesHandler{});
    server->Post("/installments/summarize/(.+)", SummarizeInstallmentsHandler{});
    server->Post("/kits/cancel", CancelKitsHandler{});
    server->Post("/workorders/review", ReviewWorkordersHandler{});
    server->Post("/registrations/tally", TallyRegistrationsHandler{});
    server->Post("/grants/reschedule", RescheduleGrantsHandler{});
    server->Post("/discounts/review/(.+)", ReviewDiscountsHandler{});
    server->Post("/donations/publish", PublishDonationsHandler{});
    server->Post("/tickets/finalize", FinalizeTicketsHandler{});
    server->Post("/allocations/pause", PauseAllocationsHandler{});
    server->Post("/guests/activate", ActivateGuestsHandler{});
    server->Post("/partners/rate", RatePartnersHandler{});
    server->Post("/workorders/pause/(.+)", PauseWorkordersHandler{});
    server->Post("/categories/archive", ArchiveCategoriesHandler{});
    server->Post("/claims/reserve/(.+)", ReserveClaimsHandler{});
    server->Post("/devices/assign", AssignDevicesHandler{});
    server->Post("/shifts/summarize", SummarizeShiftsHandler{});
    server->Post("/portfolios/extend", ExtendPortfoliosHandler{});
    server->Post("/segments/cancel", CancelSegmentsHandler{});
    server->Post("/invoices/list", ListInvoicesHandler{});
    server->Post("/vendors/estimate/(.+)", EstimateVendorsHandler{});
    server->Post("/units/tally", TallyUnitsHandler{});
    server->Post("/menus/finalize", FinalizeMenusHandler{});
    server->Post("/categories/plan", PlanCategoriesHandler{});
    server->Post("/seasons/pause", PauseSeasonsHandler{});
    server->Post("/listings/reschedule", RescheduleListingsHandler{});
    server->Post("/shipments/hold", HoldShipmentsHandler{});
    server->Post("/locations/transfer", TransferLocationsHandler{});
    server->Post("/dispatches/lock/(.+)", LockDispatchesHandler{});
    server->Post("/packages/estimate", EstimatePackagesHandler{});
    server->Post("/transfers/activate", ActivateTransfersHandler{});
    server->Post("/returns/summarize", SummarizeReturnsHandler{});
    server->Post("/positions/approve", ApprovePositionsHandler{});
    server->Post("/parcels/suspend", SuspendParcelsHandler{});
    server->Post("/forecasts/track", TrackForecastsHandler{});
    server->Post("/returns/lock", LockReturnsHandler{});
    server->Post("/products/reschedule", RescheduleProductsHandler{});
    server->Post("/donations/reschedule", RescheduleDonationsHandler{});
    server->Post("/units/pause", PauseUnitsHandler{});
    server->Post("/tickets/reassign", ReassignTicketsHandler{});
    server->Post("/plans/review", ReviewPlansHandler{});
    server->Post("/partners/notify", NotifyPartnersHandler{});
    server->Post("/rewards/reserve", ReserveRewardsHandler{});
    server->Post("/pledges/reserve/(.+)", ReservePledgesHandler{});
    server->Post("/itineraries/reopen", ReopenItinerariesHandler{});
    server->Post("/rewards/reschedule", RescheduleRewardsHandler{});
    server->Post("/proposals/reopen", ReopenProposalsHandler{});
    server->Post("/vouchers/reserve", ReserveVouchersHandler{});
    server->Post("/promotions/estimate", EstimatePromotionsHandler{});
    server->Post("/courses/merge", MergeCoursesHandler{});
    server->Post("/articles/hold", HoldArticlesHandler{});
    server->Post("/vendors/suspend", SuspendVendorsHandler{});
    server->Post("/wishlists/submit", SubmitWishlistsHandler{});
    server->Post("/events/reconcile", ReconcileEventsHandler{});
    server->Post("/forecasts/reserve", ReserveForecastsHandler{});
    server->Post("/collections/submit", SubmitCollectionsHandler{});
    server->Post("/itineraries/merge", MergeItinerariesHandler{});
    server->Post("/enrollments/finalize", FinalizeEnrollmentsHandler{});
    server->Post("/products/suspend", SuspendProductsHandler{});
    server->Post("/carts/duplicate", DuplicateCartsHandler{});
    server->Post("/batches/finalize", FinalizeBatchesHandler{});
    server->Post("/credits/hold", HoldCreditsHandler{});
    server->Post("/wishlists/plan/(.+)", PlanWishlistsHandler{});
    server->Post("/visits/batch", BatchVisitsHandler{});
    server->Post("/balances/suspend", SuspendBalancesHandler{});
    server->Post("/clinics/reserve", ReserveClinicsHandler{});
    server->Post("/seasons/extend", ExtendSeasonsHandler{});
    server->Post("/quotes/reserve", ReserveQuotesHandler{});
    server->Post("/surveys/pause", PauseSurveysHandler{});
    server->Post("/wishlists/pause", PauseWishlistsHandler{});
    server->Post("/customers/update", UpdateCustomersHandler{});
    server->Post("/vendors/duplicate", DuplicateVendorsHandler{});
    server->Post("/returns/reassign", ReassignReturnsHandler{});
    server->Post("/budgets/settle", SettleBudgetsHandler{});
    server->Post("/teams/review", ReviewTeamsHandler{});
    server->Post("/devices/plan", PlanDevicesHandler{});
    server->Post("/installments/resume", ResumeInstallmentsHandler{});
    server->Post("/positions/close", ClosePositionsHandler{});
    server->Post("/programs/archive", ArchiveProgramsHandler{});
    server->Post("/kits/prioritize", PrioritizeKitsHandler{});
    server->Post("/units/update", UpdateUnitsHandler{});
    server->Post("/memberships/close", CloseMembershipsHandler{});
    server->Post("/promotions/merge/(.+)", MergePromotionsHandler{});
    server->Post("/installments/settle", SettleInstallmentsHandler{});
    server->Post("/clinics/lock", LockClinicsHandler{});
    server->Post("/customers/reschedule", RescheduleCustomersHandler{});
    server->Post("/packages/restore", RestorePackagesHandler{});
    server->Post("/forecasts/assign", AssignForecastsHandler{});
    server->Post("/tickets/reconcile", ReconcileTicketsHandler{});
    server->Post("/packages/close", ClosePackagesHandler{});
    server->Post("/seasons/summarize", SummarizeSeasonsHandler{});
    server->Post("/shipments/merge", MergeShipmentsHandler{});
    server->Post("/proposals/merge", MergeProposalsHandler{});
    server->Post("/reservations/pause", PauseReservationsHandler{});
    server->Post("/payments/duplicate", DuplicatePaymentsHandler{});
    server->Post("/trainings/restore", RestoreTrainingsHandler{});
    server->Post("/registrations/submit", SubmitRegistrationsHandler{});
    server->Post("/positions/finalize", FinalizePositionsHandler{});
    server->Post("/balances/reschedule", RescheduleBalancesHandler{});
    server->Post("/parcels/transfer", TransferParcelsHandler{});
    server->Post("/quotes/summarize", SummarizeQuotesHandler{});
    server->Post("/segments/confirm", ConfirmSegmentsHandler{});
    server->Post("/facilities/batch", BatchFacilitiesHandler{});
    server->Post("/programs/update", UpdateProgramsHandler{});
    server->Post("/addresses/rate", RateAddressesHandler{});
    server->Post("/leases/show", ShowLeasesHandler{});
    server->Post("/plans/tally", TallyPlansHandler{});
    server->Post("/contracts/lock", LockContractsHandler{});
    server->Post("/leads/reserve", ReserveLeadsHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    svr.Post("/enrollments/rate", &rate_enrollments);
    register_show_inspections(svr);
    register_batch_budgets(svr);
    register_cancel_ratings(svr);
    register_transfer_shifts(svr);
    svr.Post("/jobs/merge", &merge_jobs);
    register_split_portfolios(svr);
    svr.Post("/articles/reconcile", &reconcile_articles);
    register_settle_dispatches(svr);
    register_update_shifts(svr);
    register_hold_badges(svr);
    register_plan_collections(svr);
    svr.Post("/devices/duplicate", &duplicate_devices);
    register_update_payouts(svr);
    svr.Post("/jobs/notify", &notify_jobs);
    register_finalize_installments(svr);
    register_confirm_allocations(svr);
    register_activate_warranties(svr);
    svr.Post("/quotes/detail", &detail_quotes);
    register_finalize_parcels(svr);
    register_assign_refunds(svr);
    register_lock_itineraries(svr);
    register_close_balances(svr);
    register_batch_programs(svr);
    svr.Post("/tenants/archive", &archive_tenants);
    register_create_prescriptions(svr);
    svr.Post("/lots/create", &create_lots);
    svr.Post("/workorders/list", &list_workorders);
    svr.Post("/tasks/price", &price_tasks);
    register_notify_balances(svr);
    svr.Post("/departments/activate", &activate_departments);
    register_settle_returns(svr);
    register_finalize_grants(svr);
    svr.Post("/tasks/restore", &restore_tasks);
    register_rank_devices(svr);
    register_reassign_kits(svr);
    svr.Post("/purchases/merge/(.+)", &merge_purchases);
    svr.Post("/contacts/schedule", &schedule_contacts);
    svr.Post("/allocations/duplicate", &duplicate_allocations);
    register_pin_proposals(svr);
    register_review_packages(svr);
    register_settle_proposals(svr);
    svr.Post("/articles/cancel", &cancel_articles);
    svr.Post("/installments/unlock", &unlock_installments);
    register_resume_carts(svr);
    register_create_milestones(svr);
    register_archive_claims(svr);
    register_plan_estimates(svr);
    svr.Post("/loans/show", &show_loans);
    register_reserve_parcels(svr);
    svr.Post("/donations/restore", &restore_donations);
    svr.Post("/badges/plan", &plan_badges);
    register_track_contacts(svr);
    register_extend_benefits(svr);
    register_plan_packages(svr);
    svr.Post("/rewards/lock", &lock_rewards);
    svr.Post("/trips/reserve", &reserve_trips);
    register_prioritize_fulfillments(svr);
    svr.Post("/articles/detail", &detail_articles);
    svr.Post("/portfolios/prioritize", &prioritize_portfolios);
    svr.Post("/promotions/rank", &rank_promotions);
    register_settle_memberships(svr);
    register_rank_tickets(svr);
    register_prioritize_courses(svr);
    register_cancel_prescriptions(svr);
    svr.Post("/rentals/duplicate/(.+)", &duplicate_rentals);
    svr.Post("/discounts/update", &update_discounts);
    svr.Post("/customers/estimate", &estimate_customers);
    svr.Post("/enrollments/reassign", &reassign_enrollments);
    register_reassign_projects(svr);
    register_update_categories(svr);
    svr.Post("/products/plan", &plan_products);
    svr.Post("/assets/cancel", &cancel_assets);
    register_prioritize_payments(svr);
    register_close_tasks(svr);
    svr.Post("/lots/plan/(.+)", &plan_lots);
    svr.Post("/reservations/assign", &assign_reservations);
    register_lock_patients(svr);
    svr.Post("/accounts/reopen", &reopen_accounts);
    svr.Post("/prescriptions/archive", &archive_prescriptions);
    svr.Post("/articles/close", &close_articles);
    svr.Post("/jobs/publish", &publish_jobs);
    svr.Post("/guests/batch", &batch_guests);
    svr.Post("/rentals/rate", &rate_rentals);
    register_submit_claims(svr);
    svr.Post("/stores/suspend", &suspend_stores);
    svr.Post("/leads/lock", &lock_leads);
    svr.Post("/units/confirm", &confirm_units);
    register_cancel_venues(svr);
    svr.Post("/memberships/finalize/(.+)", &finalize_memberships);
    register_reconcile_periods(svr);
    svr.Post("/benefits/reopen", &reopen_benefits);
    svr.Post("/fleets/assign/(.+)", &assign_fleets);
    svr.Post("/discounts/assign", &assign_discounts);
    register_price_categories(svr);
    register_rate_payouts(svr);
    register_restore_batches(svr);
    register_close_courses(svr);
    register_pause_channels(svr);
    svr.Post("/departments/list", &list_departments);
    register_estimate_tasks(svr);
    svr.Post("/enrollments/resume", &resume_enrollments);
    register_finalize_campaigns(svr);
    register_reconcile_stores(svr);
    register_detail_prices(svr);
    svr.Post("/addresses/transfer", &transfer_addresses);
    svr.Post("/budgets/create", &create_budgets);
    register_update_memberships(svr);
    svr.Post("/subscriptions/confirm", &confirm_subscriptions);
    register_activate_trainings(svr);
    svr.Post("/invoices/archive", &archive_invoices);
    register_rate_benefits(svr);
    svr.Post("/collections/summarize", &summarize_collections);
    svr.Post("/lessons/notify", &notify_lessons);
    svr.Post("/purchases/settle", &settle_purchases);
    svr.Post("/vendors/notify", &notify_vendors);
    svr.Post("/segments/reserve", &reserve_segments);
    svr.Post("/reviews/update", &update_reviews);
    register_unlock_wishlists(svr);
    svr.Post("/reviews/split", &split_reviews);
    register_summarize_benefits(svr);
    register_settle_surveys(svr);
    svr.Post("/carriers/price", &price_carriers);
    register_assign_deliveries(svr);
    svr.Post("/shipments/schedule", &schedule_shipments);
    svr.Post("/prescriptions/settle", &settle_prescriptions);
    svr.Post("/positions/confirm", &confirm_positions);
    register_schedule_subscriptions(svr);
    register_resume_rewards(svr);
    svr.Post("/coupons/price", &price_coupons);
    register_detail_venues(svr);
    svr.Post("/inspections/approve", &approve_inspections);
    register_update_enrollments(svr);
    svr.Post("/trips/plan", &plan_trips);
    svr.Post("/transfers/create", &create_transfers);
    svr.Post("/deliveries/rank", &rank_deliveries);
    svr.Post("/positions/transfer", &transfer_positions);
    register_reschedule_memberships(svr);
    register_unlock_benefits(svr);
    register_show_tours(svr);
    svr.Post("/lessons/publish", &publish_lessons);
    svr.Post("/deliveries/update", &update_deliveries);
    register_confirm_reviews(svr);
    register_update_transfers(svr);
    register_merge_bookings(svr);
    svr.Post("/campaigns/unlock", &unlock_campaigns);
    register_batch_payouts(svr);
    svr.Post("/fleets/price", &price_fleets);
    svr.Post("/tours/cancel", &cancel_tours);
    register_show_trips(svr);
    svr.Post("/units/reopen", &reopen_units);
    svr.Post("/locations/settle", &settle_locations);
    svr.Post("/courses/show", &show_courses);
    svr.Post("/listings/finalize", &finalize_listings);
    svr.Post("/articles/approve", &approve_articles);
    register_update_kits(svr);
    svr.Post("/prices/cancel", &cancel_prices);
    svr.Post("/returns/rate", &rate_returns);
    register_pause_plans(svr);
    svr.Post("/stores/transfer", &transfer_stores);
    svr.Post("/rentals/lock", &lock_rentals);
    register_price_workorders(svr);
    register_show_budgets(svr);
    register_create_packages(svr);
    svr.Post("/positions/lock", &lock_positions);
    svr.Post("/periods/duplicate", &duplicate_periods);
    svr.Post("/leads/pin", &pin_leads);
    register_rate_bids(svr);
    svr.Post("/ratings/reopen", &reopen_ratings);
    register_lock_deliveries(svr);
    svr.Post("/positions/tally/(.+)", &tally_positions);
    register_create_subscriptions(svr);
    register_pause_leases(svr);
    svr.Post("/estimates/rate", &rate_estimates);
    svr.Post("/assets/submit", &submit_assets);
    register_resume_courses(svr);
    svr.Post("/articles/reassign/(.+)", &reassign_articles);
    register_activate_budgets(svr);
    register_price_memberships(svr);
    svr.Post("/memberships/merge", &merge_memberships);
    svr.Post("/milestones/update", &update_milestones);
    svr.Post("/tasks/reassign", &reassign_tasks);
    svr.Post("/events/detail", &detail_events);
    svr.Post("/departments/show", &show_departments);
    svr.Post("/wishlists/reserve", &reserve_wishlists);
    svr.Post("/memberships/approve", &approve_memberships);
    svr.Post("/clinics/unlock", &unlock_clinics);
    svr.Post("/contracts/transfer", &transfer_contracts);
    register_transfer_listings(svr);
    svr.Post("/batches/list", &list_batches);
    register_reschedule_timesheets(svr);
    svr.Post("/itineraries/submit", &submit_itineraries);
    svr.Post("/campaigns/publish", &publish_campaigns);
    svr.Post("/vouchers/estimate", &estimate_vouchers);
    register_confirm_menus(svr);
    svr.Post("/payouts/track", &track_payouts);
    register_batch_categories(svr);
    svr.Post("/appointments/duplicate", &duplicate_appointments);
    register_reserve_tours(svr);
    svr.Post("/campaigns/confirm", &confirm_campaigns);
    svr.Post("/categories/resume", &resume_categories);
    register_list_customers(svr);
    svr.Post("/portfolios/price", &price_portfolios);
    svr.Post("/badges/pause", &pause_badges);
    svr.Post("/allocations/summarize", &summarize_allocations);
    svr.Post("/terms/rank", &rank_terms);
    svr.Post("/stores/review", &review_stores);
    svr.Post("/rentals/track", &track_rentals);
    register_duplicate_credits(svr);
    register_hold_tasks(svr);
    register_list_courses(svr);
    register_pause_coupons(svr);
    register_track_facilities(svr);
    register_transfer_departments(svr);
    svr.Post("/purchases/assign", &assign_purchases);
    register_create_reviews(svr);
    svr.Post("/tickets/resume", &resume_tickets);
    svr.Post("/deposits/schedule", &schedule_deposits);
    svr.Post("/segments/archive", &archive_segments);
    svr.Post("/visits/settle", &settle_visits);
    register_restore_guests(svr);
    svr.Post("/benefits/plan", &plan_benefits);
    svr.Post("/appointments/price", &price_appointments);
    svr.Post("/benefits/assign/(.+)", &assign_benefits);
    svr.Post("/lots/transfer", &transfer_lots);
    svr.Post("/ratings/reserve", &reserve_ratings);
    register_resume_discounts(svr);
    svr.Post("/transfers/reschedule", &reschedule_transfers);
    register_summarize_balances(svr);
    register_create_dispatches(svr);
    register_activate_milestones(svr);
    svr.Post("/contracts/review", &review_contracts);
    svr.Post("/workorders/tally", &tally_workorders);
    register_reconcile_promotions(svr);
    register_show_programs(svr);
    register_detail_tickets(svr);
    register_track_returns(svr);
    register_review_events(svr);
    register_close_transfers(svr);
    register_assign_prices(svr);
    register_estimate_shifts(svr);
    register_show_purchases(svr);
    register_rate_terms(svr);
    register_summarize_dispatches(svr);
    svr.Post("/units/notify", &notify_units);
    svr.Post("/projects/restore", &restore_projects);
    svr.Post("/proposals/unlock", &unlock_proposals);
    svr.Post("/proposals/lock", &lock_proposals);
    svr.Post("/discounts/finalize", &finalize_discounts);
    svr.Post("/fleets/finalize", &finalize_fleets);
    register_reassign_milestones(svr);
    svr.Post("/prescriptions/summarize", &summarize_prescriptions);
    register_reassign_leads(svr);
    register_tally_carriers(svr);
    svr.Post("/venues/split", &split_venues);
    svr.Post("/courses/schedule/(.+)", &schedule_courses);
    svr.Post("/reviews/price", &price_reviews);
    svr.Post("/balances/track", &track_balances);
    svr.Post("/listings/restore", &restore_listings);
    svr.Post("/promotions/resume", &resume_promotions);
    svr.Post("/receipts/settle", &settle_receipts);
    register_reschedule_trainings(svr);
    svr.Post("/vendors/reserve", &reserve_vendors);
    register_unlock_allocations(svr);
    svr.Post("/leads/confirm", &confirm_leads);
    svr.Post("/drivers/hold", &hold_drivers);
    svr.Post("/pickups/finalize", &finalize_pickups);
    svr.Post("/memberships/schedule", &schedule_memberships);
    svr.Post("/prices/track/(.+)", &track_prices);
    register_publish_proposals(svr);
    register_reconcile_refunds(svr);
    register_rate_drivers(svr);
    register_reserve_promotions(svr);
    register_plan_listings(svr);
    register_activate_tenants(svr);
    svr.Post("/invoices/notify", &notify_invoices);
    register_tally_purchases(svr);
    svr.Post("/projects/cancel", &cancel_projects);
    register_resume_channels(svr);
    register_extend_courses(svr);
    register_reopen_venues(svr);
    svr.Post("/events/summarize/(.+)", &summarize_events);
    svr.Post("/positions/reschedule", &reschedule_positions);
    svr.Post("/pickups/lock", &lock_pickups);
    svr.Post("/reviews/transfer", &transfer_reviews);
    register_plan_drivers(svr);
    svr.Post("/dispatches/confirm", &confirm_dispatches);
    register_resume_badges(svr);
    register_batch_badges(svr);
    register_transfer_pledges(svr);
    register_submit_batches(svr);
    svr.Post("/bids/settle", &settle_bids);
    svr.Post("/bookings/create", &create_bookings);
    svr.Post("/jobs/create", &create_jobs);
    svr.Post("/registrations/reserve", &reserve_registrations);
    svr.Post("/transfers/prioritize/(.+)", &prioritize_transfers);
    svr.Post("/customers/cancel", &cancel_customers);
    svr.Post("/discounts/split", &split_discounts);
    svr.Post("/projects/plan", &plan_projects);
    svr.Post("/tickets/settle", &settle_tickets);
    svr.Post("/rewards/transfer", &transfer_rewards);
    svr.Post("/agreements/reopen", &reopen_agreements);
    register_estimate_dispatches(svr);
    register_notify_addresses(svr);
    svr.Post("/benefits/suspend", &suspend_benefits);
    svr.Post("/carriers/detail/(.+)", &detail_carriers);
    svr.Post("/leads/reschedule", &reschedule_leads);
    svr.Post("/tours/restore", &restore_tours);
    register_plan_patients(svr);
    svr.Post("/suppliers/price", &price_suppliers);
    svr.Post("/allocations/suspend/(.+)", &suspend_allocations);
    svr.Post("/deliveries/review", &review_deliveries);
    register_rank_stores(svr);
    svr.Post("/warranties/close", &close_warranties);
    svr.Post("/orders/rate", &rate_orders);
    svr.Post("/registrations/suspend", &suspend_registrations);
    svr.Post("/branches/reconcile", &reconcile_branches);
    register_reopen_lots(svr);
    register_reserve_guests(svr);
    svr.Post("/shifts/submit", &submit_shifts);
    svr.Post("/reviews/archive", &archive_reviews);
    register_lock_tenants(svr);
    svr.Post("/promotions/pin", &pin_promotions);
    register_notify_visits(svr);
    svr.Post("/leases/reschedule", &reschedule_leases);
    svr.Post("/clinics/submit", &submit_clinics);
    svr.Post("/carts/rank", &rank_carts);
    register_cancel_inspections(svr);
    svr.Post("/rosters/detail", &detail_rosters);
    svr.Post("/workorders/close", &close_workorders);
    svr.Post("/categories/finalize", &finalize_categories);
    svr.Post("/lots/update", &update_lots);
    svr.Post("/deposits/reassign", &reassign_deposits);
    svr.Post("/quotes/hold/(.+)", &hold_quotes);
    svr.Post("/vendors/rate", &rate_vendors);
    register_reopen_wishlists(svr);
    register_detail_expenses(svr);
    register_review_carriers(svr);
    register_suspend_courses(svr);
    svr.Post("/promotions/plan", &plan_promotions);
    svr.Post("/forecasts/batch/(.+)", &batch_forecasts);
    register_tally_enrollments(svr);
    svr.Post("/tenants/reassign", &reassign_tenants);
    svr.Post("/contracts/resume", &resume_contracts);
    register_reconcile_menus(svr);
    svr.Post("/receipts/reassign", &reassign_receipts);
    svr.Post("/budgets/pin", &pin_budgets);
    register_show_fleets(svr);
    register_price_rewards(svr);
    register_suspend_categories(svr);
    register_estimate_events(svr);
    register_create_plans(svr);
    register_estimate_surveys(svr);
    register_rate_inspections(svr);
    register_merge_claims(svr);
    register_plan_units(svr);
    register_pause_devices(svr);
    svr.Post("/deliveries/detail", &detail_deliveries);
    svr.Post("/fulfillments/hold", &hold_fulfillments);
    register_duplicate_orders(svr);
    svr.Post("/quotes/archive/(.+)", &archive_quotes);
    svr.Post("/quotes/reconcile", &reconcile_quotes);
    register_transfer_categories(svr);
    svr.Post("/packages/reconcile", &reconcile_packages);
    svr.Post("/timesheets/reopen/(.+)", &reopen_timesheets);
    svr.Post("/proposals/price", &price_proposals);
    svr.Post("/terms/cancel", &cancel_terms);
    svr.Post("/stores/confirm", &confirm_stores);
    svr.Post("/allocations/notify", &notify_allocations);
    svr.Post("/vendors/create", &create_vendors);
    register_activate_events(svr);
    svr.Post("/deliveries/merge", &merge_deliveries);
    svr.Post("/positions/summarize", &summarize_positions);
    svr.Post("/warehouses/rank/(.+)", &rank_warehouses);
    svr.Post("/prices/estimate", &estimate_prices);
    register_publish_timesheets(svr);
    svr.Post("/itineraries/confirm", &confirm_itineraries);
    svr.Post("/leases/batch", &batch_leases);
    register_submit_inspections(svr);
    register_assign_warehouses(svr);
    register_transfer_programs(svr);
    svr.Post("/expenses/reopen", &reopen_expenses);
    svr.Post("/reviews/duplicate", &duplicate_reviews);
    svr.Post("/trips/submit", &submit_trips);
    svr.Post("/agreements/estimate", &estimate_agreements);
    svr.Post("/tasks/update", &update_tasks);
    register_detail_invoices(svr);
    register_transfer_suppliers(svr);
    register_reassign_listings(svr);
    register_update_menus(svr);
    svr.Post("/addresses/settle", &settle_addresses);
    register_rate_promotions(svr);
    register_settle_workorders(svr);
    svr.Post("/departments/schedule/(.+)", &schedule_departments);
    svr.Post("/coupons/reassign", &reassign_coupons);
    svr.Post("/itineraries/create", &create_itineraries);
    register_finalize_returns(svr);
    register_price_accounts(svr);
    svr.Post("/patients/reschedule", &reschedule_patients);
    register_prioritize_warehouses(svr);
    register_close_batches(svr);
    register_publish_enrollments(svr);
    register_batch_orders(svr);
    register_schedule_grants(svr);
    register_cancel_installments(svr);
    svr.Post("/deliveries/reserve", &reserve_deliveries);
    svr.Post("/plans/update", &update_plans);
    svr.Post("/refunds/list", &list_refunds);
    svr.Post("/inspections/reopen", &reopen_inspections);
    svr.Post("/locations/rank", &rank_locations);
    svr.Post("/batches/estimate", &estimate_batches);
    register_show_locations(svr);
    svr.Post("/forecasts/summarize", &summarize_forecasts);
    register_submit_subscriptions(svr);
    svr.Post("/trainings/plan", &plan_trainings);
    svr.Post("/prescriptions/prioritize", &prioritize_prescriptions);
    svr.Post("/locations/pause", &pause_locations);
    svr.Post("/enrollments/review", &review_enrollments);
    svr.Post("/donations/prioritize", &prioritize_donations);
    svr.Post("/kits/assign", &assign_kits);
    svr.Post("/rewards/list", &list_rewards);
    register_price_promotions(svr);
    svr.Post("/facilities/restore", &restore_facilities);
    register_merge_events(svr);
    svr.Post("/projects/notify", &notify_projects);
    svr.Post("/prescriptions/reschedule", &reschedule_prescriptions);
    svr.Post("/projects/assign", &assign_projects);
    svr.Post("/drivers/approve", &approve_drivers);
    register_approve_subscriptions(svr);
    svr.Post("/enrollments/track", &track_enrollments);
    svr.Post("/collections/reassign", &reassign_collections);
    svr.Post("/leads/schedule", &schedule_leads);
    register_archive_channels(svr);
    svr.Post("/purchases/finalize", &finalize_purchases);
    svr.Post("/deposits/estimate", &estimate_deposits);
    svr.Post("/rewards/merge", &merge_rewards);
    svr.Post("/tickets/duplicate", &duplicate_tickets);
    svr.Post("/tenants/show", &show_tenants);
    register_hold_registrations(svr);
    register_duplicate_estimates(svr);
    svr.Post("/carriers/notify/(.+)", &notify_carriers);
    register_archive_units(svr);
    register_notify_credits(svr);
    register_duplicate_accounts(svr);
    svr.Post("/shipments/tally", &tally_shipments);
    svr.Post("/quotes/reassign", &reassign_quotes);
    svr.Post("/warehouses/hold", &hold_warehouses);
    svr.Post("/expenses/hold", &hold_expenses);
    register_transfer_fulfillments(svr);
    svr.Post("/proposals/restore", &restore_proposals);
    svr.Post("/pickups/confirm", &confirm_pickups);
    register_duplicate_jobs(svr);
    svr.Post("/milestones/reschedule", &reschedule_milestones);
    svr.Post("/appointments/unlock", &unlock_appointments);
    register_list_discounts(svr);
    register_archive_projects(svr);
    register_plan_prices(svr);
    svr.Post("/bookings/batch", &batch_bookings);
    svr.Post("/tenants/merge", &merge_tenants);
    svr.Post("/reviews/reconcile", &reconcile_reviews);
    svr.Post("/periods/restore", &restore_periods);
    register_prioritize_loans(svr);
    register_detail_installments(svr);
    svr.Post("/inspections/tally/(.+)", &tally_inspections);
    register_duplicate_wishlists(svr);
    register_unlock_shifts(svr);
    svr.Post("/subscriptions/lock", &lock_subscriptions);
    svr.Post("/branches/create", &create_branches);
    register_cancel_plans(svr);
    svr.Post("/memberships/summarize", &summarize_memberships);
}
