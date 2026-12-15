#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

void track_listings(const httplib::Request &, httplib::Response &);
struct HoldPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_bids(const httplib::Request &, httplib::Response &);
void publish_partners(const httplib::Request &, httplib::Response &);
struct ExtendPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_purchases(const httplib::Request &, httplib::Response &);
struct ApproveProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_badges(const httplib::Request &, httplib::Response &);
void schedule_lessons(const httplib::Request &, httplib::Response &);
void duplicate_tasks(const httplib::Request &, httplib::Response &);
void schedule_fulfillments(const httplib::Request &, httplib::Response &);
void show_credits(const httplib::Request &, httplib::Response &);
struct FinalizeExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_campaigns(const httplib::Request &, httplib::Response &);
void activate_stores(const httplib::Request &, httplib::Response &);
void pin_kits(const httplib::Request &, httplib::Response &);
void settle_customers(const httplib::Request &, httplib::Response &);
void merge_claims(const httplib::Request &, httplib::Response &);
void transfer_subscriptions(const httplib::Request &, httplib::Response &);
void summarize_vouchers(const httplib::Request &, httplib::Response &);
struct HoldContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_tickets(const httplib::Request &, httplib::Response &);
void notify_patients(const httplib::Request &, httplib::Response &);
struct RatePurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_itineraries(const httplib::Request &, httplib::Response &);
void assign_patients(const httplib::Request &, httplib::Response &);
void schedule_deliveries(const httplib::Request &, httplib::Response &);
struct ReconcileBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_budgets(const httplib::Request &, httplib::Response &);
struct ResumeTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_contracts(const httplib::Request &, httplib::Response &);
void list_subscriptions(const httplib::Request &, httplib::Response &);
void update_drivers(const httplib::Request &, httplib::Response &);
void reserve_branches(const httplib::Request &, httplib::Response &);
void batch_projects(const httplib::Request &, httplib::Response &);
void lock_drivers(const httplib::Request &, httplib::Response &);
struct PriceTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_contracts(const httplib::Request &, httplib::Response &);
void plan_transfers(const httplib::Request &, httplib::Response &);
struct TransferOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_channels(httplib::Server &);
void publish_dispatches(const httplib::Request &, httplib::Response &);
void reserve_visits(const httplib::Request &, httplib::Response &);
void suspend_periods(const httplib::Request &, httplib::Response &);
struct TallyInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_grants(const httplib::Request &, httplib::Response &);
void reopen_jobs(const httplib::Request &, httplib::Response &);
void notify_programs(const httplib::Request &, httplib::Response &);
void publish_pledges(const httplib::Request &, httplib::Response &);
void unlock_timesheets(const httplib::Request &, httplib::Response &);
void register_assign_leases(httplib::Server &);
void finalize_facilities(const httplib::Request &, httplib::Response &);
struct PauseDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_patients(const httplib::Request &, httplib::Response &);
struct DuplicateJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_reviews(const httplib::Request &, httplib::Response &);
struct RestoreCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_invoices(const httplib::Request &, httplib::Response &);
void reopen_workorders(const httplib::Request &, httplib::Response &);
void reserve_lots(const httplib::Request &, httplib::Response &);
void duplicate_pickups(const httplib::Request &, httplib::Response &);
void notify_leases(const httplib::Request &, httplib::Response &);
struct HoldCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_collections(const httplib::Request &, httplib::Response &);
void suspend_milestones(const httplib::Request &, httplib::Response &);
void unlock_contacts(const httplib::Request &, httplib::Response &);
void rate_rosters(const httplib::Request &, httplib::Response &);
void register_transfer_ratings(httplib::Server &);
void register_list_forecasts(httplib::Server &);
void rank_customers(const httplib::Request &, httplib::Response &);
struct ScheduleWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_trainings(const httplib::Request &, httplib::Response &);
void activate_receipts(const httplib::Request &, httplib::Response &);
void rate_tenants(const httplib::Request &, httplib::Response &);
void create_estimates(const httplib::Request &, httplib::Response &);
struct ReconcileCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_campaigns(const httplib::Request &, httplib::Response &);
void register_reconcile_claims(httplib::Server &);
void reserve_products(const httplib::Request &, httplib::Response &);
void restore_balances(const httplib::Request &, httplib::Response &);
void detail_partners(const httplib::Request &, httplib::Response &);
void reconcile_vouchers(const httplib::Request &, httplib::Response &);
void reserve_clinics(const httplib::Request &, httplib::Response &);
struct ListItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_itineraries(const httplib::Request &, httplib::Response &);
void pin_products(const httplib::Request &, httplib::Response &);
struct ReconcilePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_memberships(const httplib::Request &, httplib::Response &);
struct SplitVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_receipts(const httplib::Request &, httplib::Response &);
struct SplitDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_suppliers(const httplib::Request &, httplib::Response &);
void register_detail_carts(httplib::Server &);
struct PriceTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pause_loans(httplib::Server &);
void register_restore_courses(httplib::Server &);
void pause_shipments(const httplib::Request &, httplib::Response &);
void price_shipments(const httplib::Request &, httplib::Response &);
struct SplitClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DuplicateMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_grants(httplib::Server &);
void duplicate_leases(const httplib::Request &, httplib::Response &);
void track_receipts(const httplib::Request &, httplib::Response &);
void track_suppliers(const httplib::Request &, httplib::Response &);
void reassign_articles(const httplib::Request &, httplib::Response &);
void hold_prices(const httplib::Request &, httplib::Response &);
void rank_dispatches(const httplib::Request &, httplib::Response &);
void register_price_fulfillments(httplib::Server &);
void register_schedule_warranties(httplib::Server &);
struct EstimateShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reconcile_shifts(httplib::Server &);
void split_trips(const httplib::Request &, httplib::Response &);
void unlock_rosters(const httplib::Request &, httplib::Response &);
void reopen_dispatches(const httplib::Request &, httplib::Response &);
void submit_tasks(const httplib::Request &, httplib::Response &);
struct SummarizeProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_positions(const httplib::Request &, httplib::Response &);
void register_summarize_allocations(httplib::Server &);
void estimate_surveys(const httplib::Request &, httplib::Response &);
struct ArchiveBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_pickups(const httplib::Request &, httplib::Response &);
void register_confirm_grants(httplib::Server &);
struct ActivateBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_contracts(const httplib::Request &, httplib::Response &);
struct ReopenStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_promotions(httplib::Server &);
void batch_leases(const httplib::Request &, httplib::Response &);
struct UnlockLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_products(const httplib::Request &, httplib::Response &);
void show_events(const httplib::Request &, httplib::Response &);
struct TallyProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_prescriptions(const httplib::Request &, httplib::Response &);
void tally_claims(const httplib::Request &, httplib::Response &);
void reassign_listings(const httplib::Request &, httplib::Response &);
void register_resume_fulfillments(httplib::Server &);
struct AssignPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_locations(const httplib::Request &, httplib::Response &);
void tally_credits(const httplib::Request &, httplib::Response &);
void register_schedule_loans(httplib::Server &);
void register_notify_deliveries(httplib::Server &);
void register_resume_suppliers(httplib::Server &);
void finalize_channels(const httplib::Request &, httplib::Response &);
void register_submit_pickups(httplib::Server &);
void register_reschedule_customers(httplib::Server &);
void register_publish_allocations(httplib::Server &);
void reassign_bookings(const httplib::Request &, httplib::Response &);
void register_transfer_loans(httplib::Server &);
void resume_parcels(const httplib::Request &, httplib::Response &);
void register_lock_programs(httplib::Server &);
void review_portfolios(const httplib::Request &, httplib::Response &);
struct ApproveParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_warranties(const httplib::Request &, httplib::Response &);
void restore_tours(const httplib::Request &, httplib::Response &);
void register_suspend_parcels(httplib::Server &);
void cancel_channels(const httplib::Request &, httplib::Response &);
void activate_installments(const httplib::Request &, httplib::Response &);
void list_leads(const httplib::Request &, httplib::Response &);
void rate_appointments(const httplib::Request &, httplib::Response &);
void register_merge_coupons(httplib::Server &);
void resume_facilities(const httplib::Request &, httplib::Response &);
struct ReassignBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_lots(httplib::Server &);
void register_tally_patients(httplib::Server &);
void batch_transfers(const httplib::Request &, httplib::Response &);
struct RescheduleAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_loans(const httplib::Request &, httplib::Response &);
void cancel_enrollments(const httplib::Request &, httplib::Response &);
struct TallyProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_coupons(const httplib::Request &, httplib::Response &);
void split_seasons(const httplib::Request &, httplib::Response &);
void register_resume_addresses(httplib::Server &);
struct RescheduleItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_guests(const httplib::Request &, httplib::Response &);
void register_reserve_tenants(httplib::Server &);
void list_memberships(const httplib::Request &, httplib::Response &);
struct RescheduleReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_grants(httplib::Server &);
void finalize_patients(const httplib::Request &, httplib::Response &);
void summarize_programs(const httplib::Request &, httplib::Response &);
void reconcile_memberships(const httplib::Request &, httplib::Response &);
void register_batch_articles(httplib::Server &);
void rate_customers(const httplib::Request &, httplib::Response &);
void submit_drivers(const httplib::Request &, httplib::Response &);
void price_deliveries(const httplib::Request &, httplib::Response &);
void register_detail_segments(httplib::Server &);
struct ListPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_kits(httplib::Server &);
void summarize_warranties(const httplib::Request &, httplib::Response &);
void schedule_tasks(const httplib::Request &, httplib::Response &);
struct CloseProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_portfolios(const httplib::Request &, httplib::Response &);
void register_publish_batches(httplib::Server &);
void track_subscriptions(const httplib::Request &, httplib::Response &);
void register_assign_kits(httplib::Server &);
void register_lock_orders(httplib::Server &);
struct ReserveGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_warranties(const httplib::Request &, httplib::Response &);
void extend_shifts(const httplib::Request &, httplib::Response &);
void register_reopen_portfolios(httplib::Server &);
void assign_coupons(const httplib::Request &, httplib::Response &);
struct ReopenVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_collections(const httplib::Request &, httplib::Response &);
struct SubmitLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_shipments(const httplib::Request &, httplib::Response &);
void register_update_periods(httplib::Server &);
struct TallyVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_appointments(const httplib::Request &, httplib::Response &);
void hold_badges(const httplib::Request &, httplib::Response &);
void register_split_loans(httplib::Server &);
void create_vouchers(const httplib::Request &, httplib::Response &);
void hold_leads(const httplib::Request &, httplib::Response &);
void detail_purchases(const httplib::Request &, httplib::Response &);
void reconcile_suppliers(const httplib::Request &, httplib::Response &);
void confirm_badges(const httplib::Request &, httplib::Response &);
void track_forecasts(const httplib::Request &, httplib::Response &);
void notify_itineraries(const httplib::Request &, httplib::Response &);
struct SuspendPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_claims(httplib::Server &);
void register_pause_surveys(httplib::Server &);
void register_submit_articles(httplib::Server &);
void confirm_loans(const httplib::Request &, httplib::Response &);
void reconcile_deposits(const httplib::Request &, httplib::Response &);
void restore_portfolios(const httplib::Request &, httplib::Response &);
struct ApproveDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_channels(const httplib::Request &, httplib::Response &);
void summarize_grants(const httplib::Request &, httplib::Response &);
void register_publish_assets(httplib::Server &);
void reconcile_contacts(const httplib::Request &, httplib::Response &);
void register_reconcile_accounts(httplib::Server &);
void duplicate_expenses(const httplib::Request &, httplib::Response &);
void register_reassign_budgets(httplib::Server &);
void register_lock_workorders(httplib::Server &);
void reconcile_reservations(const httplib::Request &, httplib::Response &);
void register_reconcile_visits(httplib::Server &);
void register_archive_categories(httplib::Server &);
void suspend_carriers(const httplib::Request &, httplib::Response &);
void schedule_reservations(const httplib::Request &, httplib::Response &);
struct NotifyPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_departments(httplib::Server &);
void restore_shifts(const httplib::Request &, httplib::Response &);
void register_confirm_benefits(httplib::Server &);
void register_review_categories(httplib::Server &);
void register_rank_carts(httplib::Server &);
void register_reserve_courses(httplib::Server &);
void duplicate_batches(const httplib::Request &, httplib::Response &);
struct ConfirmMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_positions(const httplib::Request &, httplib::Response &);
void duplicate_articles(const httplib::Request &, httplib::Response &);
void register_assign_credits(httplib::Server &);
void reopen_fulfillments(const httplib::Request &, httplib::Response &);
void register_merge_estimates(httplib::Server &);
struct CloseReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_rosters(const httplib::Request &, httplib::Response &);
struct UpdateEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_carts(const httplib::Request &, httplib::Response &);
void price_customers(const httplib::Request &, httplib::Response &);
void register_reschedule_timesheets(httplib::Server &);
void list_stores(const httplib::Request &, httplib::Response &);
struct DuplicateBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_warranties(const httplib::Request &, httplib::Response &);
void pin_positions(const httplib::Request &, httplib::Response &);
void transfer_deliveries(const httplib::Request &, httplib::Response &);
void create_portfolios(const httplib::Request &, httplib::Response &);
void detail_shipments(const httplib::Request &, httplib::Response &);
void reserve_proposals(const httplib::Request &, httplib::Response &);
void register_reassign_clinics(httplib::Server &);
void reassign_surveys(const httplib::Request &, httplib::Response &);
void schedule_teams(const httplib::Request &, httplib::Response &);
void register_unlock_terms(httplib::Server &);
void rate_orders(const httplib::Request &, httplib::Response &);
void rate_trips(const httplib::Request &, httplib::Response &);
void register_estimate_contacts(httplib::Server &);
void register_batch_warehouses(httplib::Server &);
void register_publish_loans(httplib::Server &);
struct HoldProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_agreements(const httplib::Request &, httplib::Response &);
void register_batch_locations(httplib::Server &);
void register_batch_tours(httplib::Server &);
struct SettleWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_portfolios(const httplib::Request &, httplib::Response &);
void tally_donations(const httplib::Request &, httplib::Response &);
void split_parcels(const httplib::Request &, httplib::Response &);
struct ReassignPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_shipments(const httplib::Request &, httplib::Response &);
void lock_inspections(const httplib::Request &, httplib::Response &);
struct SubmitBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_trips(const httplib::Request &, httplib::Response &);
void merge_facilities(const httplib::Request &, httplib::Response &);
struct DetailCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_transfers(const httplib::Request &, httplib::Response &);
void register_restore_donations(httplib::Server &);
struct UpdateReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_suppliers(const httplib::Request &, httplib::Response &);
void list_pickups(const httplib::Request &, httplib::Response &);
void reconcile_refunds(const httplib::Request &, httplib::Response &);
struct TallyMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_addresses(const httplib::Request &, httplib::Response &);
void register_suspend_subscriptions(httplib::Server &);
struct ReassignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_stores(httplib::Server &);
void rank_facilities(const httplib::Request &, httplib::Response &);
struct CloseAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_payments(httplib::Server &);
void register_notify_lessons(httplib::Server &);
void register_rank_loans(httplib::Server &);
struct DuplicateTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_milestones(const httplib::Request &, httplib::Response &);
struct CancelGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_tasks(httplib::Server &);
void show_warranties(const httplib::Request &, httplib::Response &);
void register_publish_collections(httplib::Server &);
void register_rank_guests(httplib::Server &);
void register_suspend_coupons(httplib::Server &);
void show_receipts(const httplib::Request &, httplib::Response &);
void activate_deposits(const httplib::Request &, httplib::Response &);
void update_reservations(const httplib::Request &, httplib::Response &);
void cancel_batches(const httplib::Request &, httplib::Response &);
void register_summarize_contracts(httplib::Server &);
void register_show_carriers(httplib::Server &);
void create_claims(const httplib::Request &, httplib::Response &);
void resume_credits(const httplib::Request &, httplib::Response &);
void register_review_balances(httplib::Server &);
void reschedule_reservations(const httplib::Request &, httplib::Response &);
void create_contracts(const httplib::Request &, httplib::Response &);
void prioritize_carts(const httplib::Request &, httplib::Response &);
struct SuspendArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_pledges(const httplib::Request &, httplib::Response &);
struct ListLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_workorders(const httplib::Request &, httplib::Response &);
void register_lock_warehouses(httplib::Server &);
struct FinalizeCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_transfers(httplib::Server &);
void plan_promotions(const httplib::Request &, httplib::Response &);
void extend_budgets(const httplib::Request &, httplib::Response &);
void estimate_dispatches(const httplib::Request &, httplib::Response &);
void unlock_forecasts(const httplib::Request &, httplib::Response &);
void register_assign_listings(httplib::Server &);
void register_unlock_credits(httplib::Server &);
void estimate_budgets(const httplib::Request &, httplib::Response &);
void hold_jobs(const httplib::Request &, httplib::Response &);
void settle_clinics(const httplib::Request &, httplib::Response &);
void assign_menus(const httplib::Request &, httplib::Response &);
void register_prioritize_locations(httplib::Server &);
void register_tally_reviews(httplib::Server &);
void register_transfer_milestones(httplib::Server &);
struct RescheduleParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_warranties(httplib::Server &);
void cancel_payments(const httplib::Request &, httplib::Response &);
void reschedule_facilities(const httplib::Request &, httplib::Response &);
void batch_terms(const httplib::Request &, httplib::Response &);
void list_deposits(const httplib::Request &, httplib::Response &);
void pause_purchases(const httplib::Request &, httplib::Response &);
void register_confirm_itineraries(httplib::Server &);
void register_duplicate_credits(httplib::Server &);
void track_terms(const httplib::Request &, httplib::Response &);
void activate_accounts(const httplib::Request &, httplib::Response &);
void lock_allocations(const httplib::Request &, httplib::Response &);
void activate_grants(const httplib::Request &, httplib::Response &);
void batch_registrations(const httplib::Request &, httplib::Response &);
void notify_invoices(const httplib::Request &, httplib::Response &);
void reserve_refunds(const httplib::Request &, httplib::Response &);
void pin_fulfillments(const httplib::Request &, httplib::Response &);
void suspend_prices(const httplib::Request &, httplib::Response &);
void settle_vouchers(const httplib::Request &, httplib::Response &);
void tally_devices(const httplib::Request &, httplib::Response &);
void register_plan_agreements(httplib::Server &);
void register_reassign_enrollments(httplib::Server &);
void approve_surveys(const httplib::Request &, httplib::Response &);
void prioritize_tenants(const httplib::Request &, httplib::Response &);
struct SettlePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PriceWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PinWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_deliveries(const httplib::Request &, httplib::Response &);
void resume_leads(const httplib::Request &, httplib::Response &);
void confirm_shifts(const httplib::Request &, httplib::Response &);
struct BatchReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_categories(const httplib::Request &, httplib::Response &);
void transfer_events(const httplib::Request &, httplib::Response &);
void estimate_campaigns(const httplib::Request &, httplib::Response &);
void confirm_returns(const httplib::Request &, httplib::Response &);
void register_reschedule_segments(httplib::Server &);
void transfer_carriers(const httplib::Request &, httplib::Response &);
struct ExtendEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_carriers(httplib::Server &);
void register_show_proposals(httplib::Server &);
struct CreateTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_claims(const httplib::Request &, httplib::Response &);
void register_review_proposals(httplib::Server &);
void restore_guests(const httplib::Request &, httplib::Response &);
void submit_reviews(const httplib::Request &, httplib::Response &);
void merge_transfers(const httplib::Request &, httplib::Response &);
void register_notify_listings(httplib::Server &);
struct ResumeClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_facilities(const httplib::Request &, httplib::Response &);
void register_duplicate_events(httplib::Server &);
void register_duplicate_pledges(httplib::Server &);
void merge_warranties(const httplib::Request &, httplib::Response &);
void register_pin_stores(httplib::Server &);
void register_close_dispatches(httplib::Server &);
void register_suspend_terms(httplib::Server &);
void transfer_shipments(const httplib::Request &, httplib::Response &);
struct BatchBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_orders(httplib::Server &);
void publish_accounts(const httplib::Request &, httplib::Response &);
void register_unlock_installments(httplib::Server &);
struct TrackKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_terms(const httplib::Request &, httplib::Response &);
void publish_orders(const httplib::Request &, httplib::Response &);
struct ApproveTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_drivers(const httplib::Request &, httplib::Response &);
void register_restore_forecasts(httplib::Server &);
struct RescheduleAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_assets(const httplib::Request &, httplib::Response &);
void register_pause_units(httplib::Server &);
void register_cancel_facilities(httplib::Server &);
struct TallyReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_shifts(const httplib::Request &, httplib::Response &);
void register_reopen_benefits(httplib::Server &);
void register_reconcile_loans(httplib::Server &);
struct FinalizeBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_loans(const httplib::Request &, httplib::Response &);
struct ReviewLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_carts(httplib::Server &);
struct SplitFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_benefits(httplib::Server &);
void register_approve_workorders(httplib::Server &);
void summarize_loans(const httplib::Request &, httplib::Response &);
void register_summarize_deliveries(httplib::Server &);
void register_unlock_quotes(httplib::Server &);
void register_hold_balances(httplib::Server &);
struct SummarizePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_returns(const httplib::Request &, httplib::Response &);
struct CreateCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_portfolios(const httplib::Request &, httplib::Response &);
struct ActivateTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_refunds(const httplib::Request &, httplib::Response &);
void register_merge_carriers(httplib::Server &);
void reopen_claims(const httplib::Request &, httplib::Response &);
struct ArchivePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_stores(httplib::Server &);
void register_pause_portfolios(httplib::Server &);
void reserve_pickups(const httplib::Request &, httplib::Response &);
void prioritize_stores(const httplib::Request &, httplib::Response &);
void register_finalize_lots(httplib::Server &);
void register_estimate_wishlists(httplib::Server &);
void detail_warehouses(const httplib::Request &, httplib::Response &);
void restore_fleets(const httplib::Request &, httplib::Response &);
void register_estimate_vouchers(httplib::Server &);
void register_close_teams(httplib::Server &);
struct ShowFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_credits(const httplib::Request &, httplib::Response &);
void register_reassign_invoices(httplib::Server &);
void register_rank_enrollments(httplib::Server &);
struct CancelCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_rentals(const httplib::Request &, httplib::Response &);
void review_customers(const httplib::Request &, httplib::Response &);
void submit_bookings(const httplib::Request &, httplib::Response &);
void confirm_payouts(const httplib::Request &, httplib::Response &);
struct UpdatePurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_batches(const httplib::Request &, httplib::Response &);
void register_assign_tasks(httplib::Server &);
struct SettleListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_contacts(const httplib::Request &, httplib::Response &);
void register_pause_categories(httplib::Server &);
void review_channels(const httplib::Request &, httplib::Response &);
void register_detail_leads(httplib::Server &);
void register_rate_jobs(httplib::Server &);
void track_grants(const httplib::Request &, httplib::Response &);
void transfer_timesheets(const httplib::Request &, httplib::Response &);
void register_archive_timesheets(httplib::Server &);
void register_activate_workorders(httplib::Server &);
void register_list_estimates(httplib::Server &);
struct UpdateProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_trips(const httplib::Request &, httplib::Response &);
void reopen_pledges(const httplib::Request &, httplib::Response &);
void update_shifts(const httplib::Request &, httplib::Response &);
void register_transfer_pledges(httplib::Server &);
void register_settle_invoices(httplib::Server &);
struct PlanPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_summarize_budgets(httplib::Server &);
void register_cancel_programs(httplib::Server &);
void register_reserve_collections(httplib::Server &);
struct LockTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_proposals(httplib::Server &);
void estimate_bids(const httplib::Request &, httplib::Response &);
struct ShowProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_lessons(const httplib::Request &, httplib::Response &);
void restore_collections(const httplib::Request &, httplib::Response &);
struct SubmitInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_discounts(const httplib::Request &, httplib::Response &);
void register_rank_allocations(httplib::Server &);
struct ShowAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_events(httplib::Server &);
void archive_agreements(const httplib::Request &, httplib::Response &);
void register_create_workorders(httplib::Server &);
void register_pause_tasks(httplib::Server &);
void reopen_lots(const httplib::Request &, httplib::Response &);
void register_rank_vehicles(httplib::Server &);
void confirm_channels(const httplib::Request &, httplib::Response &);
void register_assign_tickets(httplib::Server &);
void assign_reservations(const httplib::Request &, httplib::Response &);
void register_extend_registrations(httplib::Server &);
void pin_coupons(const httplib::Request &, httplib::Response &);
void list_positions(const httplib::Request &, httplib::Response &);
void register_track_trips(httplib::Server &);
struct ArchiveAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_jobs(const httplib::Request &, httplib::Response &);
void register_confirm_rosters(httplib::Server &);
void review_dispatches(const httplib::Request &, httplib::Response &);
void show_transfers(const httplib::Request &, httplib::Response &);
void activate_rentals(const httplib::Request &, httplib::Response &);
void register_prioritize_refunds(httplib::Server &);
void register_extend_tenants(httplib::Server &);
void cancel_claims(const httplib::Request &, httplib::Response &);
void publish_lots(const httplib::Request &, httplib::Response &);
void register_notify_reviews(httplib::Server &);
void reserve_segments(const httplib::Request &, httplib::Response &);
void list_venues(const httplib::Request &, httplib::Response &);
void batch_payouts(const httplib::Request &, httplib::Response &);
struct PublishBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_fulfillments(const httplib::Request &, httplib::Response &);
void register_create_customers(httplib::Server &);
void summarize_courses(const httplib::Request &, httplib::Response &);
struct UnlockDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_customers(httplib::Server &);
void cancel_portfolios(const httplib::Request &, httplib::Response &);
void reserve_categories(const httplib::Request &, httplib::Response &);
void register_price_articles(httplib::Server &);
void register_price_periods(httplib::Server &);
void notify_menus(const httplib::Request &, httplib::Response &);
void register_archive_discounts(httplib::Server &);
void reopen_quotes(const httplib::Request &, httplib::Response &);
struct ShowVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_coupons(const httplib::Request &, httplib::Response &);
void rank_badges(const httplib::Request &, httplib::Response &);
void finalize_seasons(const httplib::Request &, httplib::Response &);
void register_rank_programs(httplib::Server &);
struct ListEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_accounts(const httplib::Request &, httplib::Response &);
void register_reconcile_deliveries(httplib::Server &);
void batch_workorders(const httplib::Request &, httplib::Response &);
struct ReopenMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_promotions(const httplib::Request &, httplib::Response &);
void register_reserve_articles(httplib::Server &);
struct TallyProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_leases(const httplib::Request &, httplib::Response &);
void approve_vendors(const httplib::Request &, httplib::Response &);
void plan_carriers(const httplib::Request &, httplib::Response &);
void register_show_deposits(httplib::Server &);
void register_update_kits(httplib::Server &);
void register_batch_channels(httplib::Server &);
struct UpdatePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_ratings(const httplib::Request &, httplib::Response &);
void register_lock_benefits(httplib::Server &);
void create_purchases(const httplib::Request &, httplib::Response &);
void register_settle_subscriptions(httplib::Server &);
void register_list_transfers(httplib::Server &);
void register_approve_products(httplib::Server &);
void assign_projects(const httplib::Request &, httplib::Response &);
void reopen_teams(const httplib::Request &, httplib::Response &);
struct ResumeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_guests(const httplib::Request &, httplib::Response &);
void reopen_vehicles(const httplib::Request &, httplib::Response &);
void register_archive_leases(httplib::Server &);
void assign_payments(const httplib::Request &, httplib::Response &);
struct NotifyTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_trainings(const httplib::Request &, httplib::Response &);
void register_reschedule_vouchers(httplib::Server &);
void plan_channels(const httplib::Request &, httplib::Response &);
void reopen_assets(const httplib::Request &, httplib::Response &);
void register_lock_purchases(httplib::Server &);
void register_detail_devices(httplib::Server &);
struct ApproveCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_prescriptions(const httplib::Request &, httplib::Response &);
struct PrioritizeSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_forecasts(const httplib::Request &, httplib::Response &);
void register_approve_forecasts(httplib::Server &);
struct ReconcileLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_credits(httplib::Server &);
void register_extend_categories(httplib::Server &);
void register_submit_budgets(httplib::Server &);
void approve_pledges(const httplib::Request &, httplib::Response &);
struct SubmitCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_articles(const httplib::Request &, httplib::Response &);
void settle_prescriptions(const httplib::Request &, httplib::Response &);
void price_refunds(const httplib::Request &, httplib::Response &);
struct CancelForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_resume_registrations(httplib::Server &);
void show_shifts(const httplib::Request &, httplib::Response &);
void register_cancel_invoices(httplib::Server &);
void submit_donations(const httplib::Request &, httplib::Response &);
void merge_terms(const httplib::Request &, httplib::Response &);
void settle_kits(const httplib::Request &, httplib::Response &);
void hold_addresses(const httplib::Request &, httplib::Response &);
void pin_collections(const httplib::Request &, httplib::Response &);
void register_list_trips(httplib::Server &);
void register_activate_carriers(httplib::Server &);
void register_track_lots(httplib::Server &);
void reopen_purchases(const httplib::Request &, httplib::Response &);
void register_split_pledges(httplib::Server &);
void summarize_leads(const httplib::Request &, httplib::Response &);
void reopen_fleets(const httplib::Request &, httplib::Response &);
void split_payments(const httplib::Request &, httplib::Response &);
void pin_prices(const httplib::Request &, httplib::Response &);
void reopen_venues(const httplib::Request &, httplib::Response &);
void reschedule_surveys(const httplib::Request &, httplib::Response &);
void publish_vouchers(const httplib::Request &, httplib::Response &);
void register_resume_units(httplib::Server &);
void track_programs(const httplib::Request &, httplib::Response &);
void restore_workorders(const httplib::Request &, httplib::Response &);
void split_contacts(const httplib::Request &, httplib::Response &);
void register_plan_subscriptions(httplib::Server &);
void approve_bookings(const httplib::Request &, httplib::Response &);
void register_lock_prices(httplib::Server &);
void detail_memberships(const httplib::Request &, httplib::Response &);
void register_pin_inspections(httplib::Server &);
void rate_projects(const httplib::Request &, httplib::Response &);
void merge_badges(const httplib::Request &, httplib::Response &);
void register_pin_courses(httplib::Server &);
void rank_courses(const httplib::Request &, httplib::Response &);
void rank_inspections(const httplib::Request &, httplib::Response &);
void batch_plans(const httplib::Request &, httplib::Response &);
void rate_locations(const httplib::Request &, httplib::Response &);
struct DetailLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_prices(httplib::Server &);
void archive_positions(const httplib::Request &, httplib::Response &);
struct ArchiveReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_resume_tours(httplib::Server &);
void reserve_tasks(const httplib::Request &, httplib::Response &);
void activate_visits(const httplib::Request &, httplib::Response &);
void register_reopen_tickets(httplib::Server &);
void register_rate_departments(httplib::Server &);
void pause_rentals(const httplib::Request &, httplib::Response &);
void register_rank_segments(httplib::Server &);
void estimate_facilities(const httplib::Request &, httplib::Response &);
void reconcile_rentals(const httplib::Request &, httplib::Response &);
void prioritize_workorders(const httplib::Request &, httplib::Response &);
void show_vouchers(const httplib::Request &, httplib::Response &);
struct LockCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_periods(httplib::Server &);
void register_approve_timesheets(httplib::Server &);
void summarize_lessons(const httplib::Request &, httplib::Response &);
void register_batch_memberships(httplib::Server &);
void register_list_prescriptions(httplib::Server &);
void register_rate_tours(httplib::Server &);
void create_guests(const httplib::Request &, httplib::Response &);
void detail_assets(const httplib::Request &, httplib::Response &);
void duplicate_partners(const httplib::Request &, httplib::Response &);
void duplicate_registrations(const httplib::Request &, httplib::Response &);
void rate_courses(const httplib::Request &, httplib::Response &);
void register_confirm_timesheets(httplib::Server &);
void estimate_partners(const httplib::Request &, httplib::Response &);
struct CreateTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_budgets(httplib::Server &);
struct BatchEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_rentals(httplib::Server &);
void register_approve_assets(httplib::Server &);
void register_archive_quotes(httplib::Server &);
void close_appointments(const httplib::Request &, httplib::Response &);
void register_reconcile_pickups(httplib::Server &);
void summarize_events(const httplib::Request &, httplib::Response &);
void reconcile_proposals(const httplib::Request &, httplib::Response &);
void archive_warehouses(const httplib::Request &, httplib::Response &);
struct UpdatePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_teams(const httplib::Request &, httplib::Response &);
struct TrackOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_drivers(const httplib::Request &, httplib::Response &);
void show_listings(const httplib::Request &, httplib::Response &);
void register_batch_accounts(httplib::Server &);
struct ScheduleBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_donations(const httplib::Request &, httplib::Response &);
void reopen_plans(const httplib::Request &, httplib::Response &);
void register_show_projects(httplib::Server &);
void register_rank_batches(httplib::Server &);
struct HoldBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_vendors(const httplib::Request &, httplib::Response &);
void unlock_patients(const httplib::Request &, httplib::Response &);
void price_forecasts(const httplib::Request &, httplib::Response &);
void estimate_purchases(const httplib::Request &, httplib::Response &);
void plan_discounts(const httplib::Request &, httplib::Response &);
void register_reconcile_subscriptions(httplib::Server &);
void reschedule_articles(const httplib::Request &, httplib::Response &);
void register_review_rosters(httplib::Server &);
void settle_leads(const httplib::Request &, httplib::Response &);
void cancel_pledges(const httplib::Request &, httplib::Response &);
void register_reopen_devices(httplib::Server &);
struct UpdateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_merge_reservations(httplib::Server &);
void publish_packages(const httplib::Request &, httplib::Response &);
void suspend_loans(const httplib::Request &, httplib::Response &);
void batch_proposals(const httplib::Request &, httplib::Response &);
void assign_subscriptions(const httplib::Request &, httplib::Response &);
void register_resume_shipments(httplib::Server &);
void cancel_articles(const httplib::Request &, httplib::Response &);
void price_surveys(const httplib::Request &, httplib::Response &);
void duplicate_ratings(const httplib::Request &, httplib::Response &);
void pin_memberships(const httplib::Request &, httplib::Response &);
void register_transfer_seasons(httplib::Server &);
void transfer_balances(const httplib::Request &, httplib::Response &);
void prioritize_tickets(const httplib::Request &, httplib::Response &);
void price_quotes(const httplib::Request &, httplib::Response &);
void transfer_prices(const httplib::Request &, httplib::Response &);
void suspend_teams(const httplib::Request &, httplib::Response &);
void register_confirm_kits(httplib::Server &);
void hold_warranties(const httplib::Request &, httplib::Response &);
void register_reschedule_shifts(httplib::Server &);
void pin_dispatches(const httplib::Request &, httplib::Response &);
struct TransferRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_menus(const httplib::Request &, httplib::Response &);
void approve_batches(const httplib::Request &, httplib::Response &);
void register_estimate_invoices(httplib::Server &);
void register_schedule_visits(httplib::Server &);
struct TallyDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_bookings(const httplib::Request &, httplib::Response &);
void prioritize_branches(const httplib::Request &, httplib::Response &);
void show_batches(const httplib::Request &, httplib::Response &);
void reassign_carriers(const httplib::Request &, httplib::Response &);
struct ConfirmQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_bookings(httplib::Server &);
void register_settle_inspections(httplib::Server &);
void activate_invoices(const httplib::Request &, httplib::Response &);
void register_unlock_parcels(httplib::Server &);
void confirm_budgets(const httplib::Request &, httplib::Response &);
void register_confirm_proposals(httplib::Server &);
void split_periods(const httplib::Request &, httplib::Response &);
void update_channels(const httplib::Request &, httplib::Response &);
void register_finalize_loans(httplib::Server &);
void confirm_packages(const httplib::Request &, httplib::Response &);
void suspend_units(const httplib::Request &, httplib::Response &);
struct MergeAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_lots(const httplib::Request &, httplib::Response &);
struct SummarizeReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_lessons(const httplib::Request &, httplib::Response &);
void resume_plans(const httplib::Request &, httplib::Response &);
struct BatchFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_leases(const httplib::Request &, httplib::Response &);
void pause_claims(const httplib::Request &, httplib::Response &);
void archive_coupons(const httplib::Request &, httplib::Response &);
void duplicate_reviews(const httplib::Request &, httplib::Response &);
void cancel_clinics(const httplib::Request &, httplib::Response &);
void close_transfers(const httplib::Request &, httplib::Response &);
void plan_appointments(const httplib::Request &, httplib::Response &);
void register_list_promotions(httplib::Server &);
void pause_transfers(const httplib::Request &, httplib::Response &);
void register_resume_reviews(httplib::Server &);
void resume_positions(const httplib::Request &, httplib::Response &);
void resume_rosters(const httplib::Request &, httplib::Response &);
void register_track_prescriptions(httplib::Server &);
void estimate_balances(const httplib::Request &, httplib::Response &);
void hold_listings(const httplib::Request &, httplib::Response &);
void unlock_menus(const httplib::Request &, httplib::Response &);
void register_activate_products(httplib::Server &);
struct RateSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_suppliers(const httplib::Request &, httplib::Response &);
void publish_tours(const httplib::Request &, httplib::Response &);
void rate_grants(const httplib::Request &, httplib::Response &);
void reopen_timesheets(const httplib::Request &, httplib::Response &);
void submit_trips(const httplib::Request &, httplib::Response &);
struct ArchiveTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reopen_installments(httplib::Server &);
void pin_workorders(const httplib::Request &, httplib::Response &);
void register_review_facilities(httplib::Server &);
void assign_installments(const httplib::Request &, httplib::Response &);
void split_articles(const httplib::Request &, httplib::Response &);
void split_patients(const httplib::Request &, httplib::Response &);
void detail_returns(const httplib::Request &, httplib::Response &);
void register_tally_warehouses(httplib::Server &);
void register_lock_addresses(httplib::Server &);
void pin_projects(const httplib::Request &, httplib::Response &);
void approve_leases(const httplib::Request &, httplib::Response &);
void price_donations(const httplib::Request &, httplib::Response &);
struct SubmitPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_payments(const httplib::Request &, httplib::Response &);
void register_split_listings(httplib::Server &);
void assign_inspections(const httplib::Request &, httplib::Response &);
void register_track_invoices(httplib::Server &);
void register_split_suppliers(httplib::Server &);
void suspend_enrollments(const httplib::Request &, httplib::Response &);
void register_reopen_lessons(httplib::Server &);
void resume_purchases(const httplib::Request &, httplib::Response &);
void hold_guests(const httplib::Request &, httplib::Response &);
void reopen_kits(const httplib::Request &, httplib::Response &);
void pause_payouts(const httplib::Request &, httplib::Response &);
void register_summarize_appointments(httplib::Server &);
void register_review_carriers(httplib::Server &);
void register_show_badges(httplib::Server &);
void lock_suppliers(const httplib::Request &, httplib::Response &);
void restore_seasons(const httplib::Request &, httplib::Response &);
void register_prioritize_estimates(httplib::Server &);
void register_restore_discounts(httplib::Server &);
void reschedule_balances(const httplib::Request &, httplib::Response &);
void register_reschedule_tasks(httplib::Server &);
void close_proposals(const httplib::Request &, httplib::Response &);
void create_tenants(const httplib::Request &, httplib::Response &);
struct LockSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_accounts(const httplib::Request &, httplib::Response &);
void settle_guests(const httplib::Request &, httplib::Response &);
void register_list_deliveries(httplib::Server &);
void reassign_coupons(const httplib::Request &, httplib::Response &);
void track_seasons(const httplib::Request &, httplib::Response &);
void register_finalize_invoices(httplib::Server &);
void reopen_receipts(const httplib::Request &, httplib::Response &);
void update_milestones(const httplib::Request &, httplib::Response &);
void register_approve_agreements(httplib::Server &);
void show_deliveries(const httplib::Request &, httplib::Response &);
void register_create_vendors(httplib::Server &);
void register_show_branches(httplib::Server &);
void resume_grants(const httplib::Request &, httplib::Response &);
void register_approve_facilities(httplib::Server &);
struct ListFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_badges(const httplib::Request &, httplib::Response &);
void register_rate_categories(httplib::Server &);
void suspend_deliveries(const httplib::Request &, httplib::Response &);
void register_hold_rentals(httplib::Server &);
void update_timesheets(const httplib::Request &, httplib::Response &);
void submit_expenses(const httplib::Request &, httplib::Response &);
void notify_leads(const httplib::Request &, httplib::Response &);
void cancel_badges(const httplib::Request &, httplib::Response &);
void list_budgets(const httplib::Request &, httplib::Response &);
void rank_categories(const httplib::Request &, httplib::Response &);
void reserve_warehouses(const httplib::Request &, httplib::Response &);
struct RateProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_itineraries(httplib::Server &);
void reassign_benefits(const httplib::Request &, httplib::Response &);
void confirm_events(const httplib::Request &, httplib::Response &);
struct SuspendPurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_warehouses(const httplib::Request &, httplib::Response &);
struct PublishDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_allocations(const httplib::Request &, httplib::Response &);
struct LockBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_surveys(httplib::Server &);
void reassign_refunds(const httplib::Request &, httplib::Response &);
void register_cancel_stores(httplib::Server &);
struct ExtendAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_rewards(httplib::Server &);
void register_split_vendors(httplib::Server &);
void submit_enrollments(const httplib::Request &, httplib::Response &);
void register_list_ratings(httplib::Server &);
void register_reopen_registrations(httplib::Server &);
void register_archive_vouchers(httplib::Server &);
struct SubmitAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_leases(const httplib::Request &, httplib::Response &);
void close_courses(const httplib::Request &, httplib::Response &);
void register_close_batches(httplib::Server &);
void confirm_leases(const httplib::Request &, httplib::Response &);
void register_reopen_badges(httplib::Server &);
void register_cancel_returns(httplib::Server &);
void register_notify_dispatches(httplib::Server &);
void close_surveys(const httplib::Request &, httplib::Response &);
void reserve_wishlists(const httplib::Request &, httplib::Response &);
void update_parcels(const httplib::Request &, httplib::Response &);
void schedule_invoices(const httplib::Request &, httplib::Response &);
void register_duplicate_kits(httplib::Server &);
void split_tasks(const httplib::Request &, httplib::Response &);
void register_extend_subscriptions(httplib::Server &);
void register_archive_allocations(httplib::Server &);
void register_transfer_itineraries(httplib::Server &);
struct NotifyInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_products(httplib::Server &);
void register_submit_devices(httplib::Server &);
struct TransferInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RateCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_quotes(const httplib::Request &, httplib::Response &);
void register_finalize_terms(httplib::Server &);
struct MergeListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_teams(const httplib::Request &, httplib::Response &);
struct DuplicateVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_parcels(const httplib::Request &, httplib::Response &);
struct PlanCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_reservations(const httplib::Request &, httplib::Response &);
void close_inspections(const httplib::Request &, httplib::Response &);
void submit_seasons(const httplib::Request &, httplib::Response &);
void schedule_shipments(const httplib::Request &, httplib::Response &);
void publish_reviews(const httplib::Request &, httplib::Response &);
void show_budgets(const httplib::Request &, httplib::Response &);
void rank_deliveries(const httplib::Request &, httplib::Response &);
void close_vouchers(const httplib::Request &, httplib::Response &);
void archive_collections(const httplib::Request &, httplib::Response &);
void register_update_warehouses(httplib::Server &);
struct PauseGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_carts(const httplib::Request &, httplib::Response &);
void reschedule_discounts(const httplib::Request &, httplib::Response &);
void tally_fleets(const httplib::Request &, httplib::Response &);
struct EstimatePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_refunds(const httplib::Request &, httplib::Response &);
void show_clinics(const httplib::Request &, httplib::Response &);
void register_reopen_donations(httplib::Server &);
void plan_registrations(const httplib::Request &, httplib::Response &);
void register_track_units(httplib::Server &);
void estimate_fleets(const httplib::Request &, httplib::Response &);
void suspend_products(const httplib::Request &, httplib::Response &);
void pin_bookings(const httplib::Request &, httplib::Response &);
void tally_workorders(const httplib::Request &, httplib::Response &);
void transfer_expenses(const httplib::Request &, httplib::Response &);
void register_submit_rentals(httplib::Server &);
void cancel_locations(const httplib::Request &, httplib::Response &);
void review_carts(const httplib::Request &, httplib::Response &);
void register_lock_lessons(httplib::Server &);
struct ConfirmShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_credits(httplib::Server &);
void register_create_events(httplib::Server &);
void suspend_workorders(const httplib::Request &, httplib::Response &);
void reserve_coupons(const httplib::Request &, httplib::Response &);
void register_reassign_orders(httplib::Server &);
void register_approve_contacts(httplib::Server &);
void activate_coupons(const httplib::Request &, httplib::Response &);
struct ReviewCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_forecasts(const httplib::Request &, httplib::Response &);
void register_reopen_tours(httplib::Server &);
void prioritize_projects(const httplib::Request &, httplib::Response &);
void register_transfer_categories(httplib::Server &);
void restore_grants(const httplib::Request &, httplib::Response &);
void register_extend_bids(httplib::Server &);
void close_tenants(const httplib::Request &, httplib::Response &);
struct ConfirmDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_contacts(const httplib::Request &, httplib::Response &);
struct MergeToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_fleets(httplib::Server &);
void register_reopen_trips(httplib::Server &);
void plan_carts(const httplib::Request &, httplib::Response &);
void schedule_jobs(const httplib::Request &, httplib::Response &);
void rank_positions(const httplib::Request &, httplib::Response &);
void register_settle_menus(httplib::Server &);
void register_price_facilities(httplib::Server &);
void activate_purchases(const httplib::Request &, httplib::Response &);
void detail_prescriptions(const httplib::Request &, httplib::Response &);
void archive_lots(const httplib::Request &, httplib::Response &);
void register_resume_programs(httplib::Server &);
void register_rank_returns(httplib::Server &);
void publish_programs(const httplib::Request &, httplib::Response &);
void track_deposits(const httplib::Request &, httplib::Response &);
void register_notify_trips(httplib::Server &);
void track_accounts(const httplib::Request &, httplib::Response &);
struct PlanUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_batches(httplib::Server &);
void close_tours(const httplib::Request &, httplib::Response &);
void finalize_coupons(const httplib::Request &, httplib::Response &);
void archive_suppliers(const httplib::Request &, httplib::Response &);
void extend_benefits(const httplib::Request &, httplib::Response &);
void lock_loans(const httplib::Request &, httplib::Response &);
void register_unlock_pledges(httplib::Server &);
void finalize_ratings(const httplib::Request &, httplib::Response &);
struct RankParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_leases(const httplib::Request &, httplib::Response &);
void register_notify_warehouses(httplib::Server &);
void reopen_menus(const httplib::Request &, httplib::Response &);
struct PlanRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_menus(httplib::Server &);
void register_duplicate_suppliers(httplib::Server &);
struct CloseFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_bids(const httplib::Request &, httplib::Response &);
void reschedule_prescriptions(const httplib::Request &, httplib::Response &);
void confirm_units(const httplib::Request &, httplib::Response &);
void register_reschedule_warehouses(httplib::Server &);
void reassign_inspections(const httplib::Request &, httplib::Response &);
void register_plan_deliveries(httplib::Server &);
struct ReopenBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_payouts(httplib::Server &);
struct LockFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_pickups(const httplib::Request &, httplib::Response &);
void register_merge_visits(httplib::Server &);
struct PrioritizeToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_segments(const httplib::Request &, httplib::Response &);
void register_track_portfolios(httplib::Server &);
struct ReserveUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pause_projects(httplib::Server &);
struct PrioritizeBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_plans(httplib::Server &);
void pause_appointments(const httplib::Request &, httplib::Response &);
void register_rank_packages(httplib::Server &);
struct SplitAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_segments(httplib::Server &);
void register_show_bids(httplib::Server &);
void register_finalize_badges(httplib::Server &);
void assign_estimates(const httplib::Request &, httplib::Response &);
void notify_projects(const httplib::Request &, httplib::Response &);
void resume_packages(const httplib::Request &, httplib::Response &);
void activate_loans(const httplib::Request &, httplib::Response &);
void price_patients(const httplib::Request &, httplib::Response &);
void rate_claims(const httplib::Request &, httplib::Response &);
void register_assign_rewards(httplib::Server &);
void create_partners(const httplib::Request &, httplib::Response &);
void summarize_shipments(const httplib::Request &, httplib::Response &);
void register_restore_jobs(httplib::Server &);
void update_proposals(const httplib::Request &, httplib::Response &);
void register_approve_courses(httplib::Server &);
void batch_refunds(const httplib::Request &, httplib::Response &);
void activate_segments(const httplib::Request &, httplib::Response &);
void list_warranties(const httplib::Request &, httplib::Response &);
void show_payouts(const httplib::Request &, httplib::Response &);
void register_price_collections(httplib::Server &);
void tally_assets(const httplib::Request &, httplib::Response &);
struct DuplicateCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_carts(httplib::Server &);
void transfer_workorders(const httplib::Request &, httplib::Response &);
void register_create_units(httplib::Server &);
void register_archive_plans(httplib::Server &);
void register_reschedule_listings(httplib::Server &);
void extend_prescriptions(const httplib::Request &, httplib::Response &);
struct AssignPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_contracts(httplib::Server &);
void register_review_estimates(httplib::Server &);
void register_activate_quotes(httplib::Server &);
void register_estimate_visits(httplib::Server &);
struct UnlockInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_timesheets(const httplib::Request &, httplib::Response &);
void rate_dispatches(const httplib::Request &, httplib::Response &);
void reschedule_ratings(const httplib::Request &, httplib::Response &);
void register_reserve_tours(httplib::Server &);
void register_list_contracts(httplib::Server &);
struct ListRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_fulfillments(httplib::Server &);
void register_archive_carts(httplib::Server &);
void price_loans(const httplib::Request &, httplib::Response &);
void list_fleets(const httplib::Request &, httplib::Response &);
void plan_packages(const httplib::Request &, httplib::Response &);
void register_publish_categories(httplib::Server &);
void register_finalize_units(httplib::Server &);
struct RescheduleContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_badges(const httplib::Request &, httplib::Response &);
void reassign_expenses(const httplib::Request &, httplib::Response &);
void finalize_enrollments(const httplib::Request &, httplib::Response &);
void track_categories(const httplib::Request &, httplib::Response &);
void cancel_discounts(const httplib::Request &, httplib::Response &);
void register_activate_packages(httplib::Server &);
void update_collections(const httplib::Request &, httplib::Response &);
struct UnlockTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_lessons(const httplib::Request &, httplib::Response &);
void register_archive_shifts(httplib::Server &);
void register_pause_subscriptions(httplib::Server &);
struct DetailKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_reviews(httplib::Server &);
void review_vehicles(const httplib::Request &, httplib::Response &);
void batch_tickets(const httplib::Request &, httplib::Response &);
void settle_vehicles(const httplib::Request &, httplib::Response &);
void register_track_patients(httplib::Server &);
void resume_articles(const httplib::Request &, httplib::Response &);
struct ShowGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_warehouses(httplib::Server &);
void pause_proposals(const httplib::Request &, httplib::Response &);
void archive_tickets(const httplib::Request &, httplib::Response &);
void cancel_inspections(const httplib::Request &, httplib::Response &);
void notify_positions(const httplib::Request &, httplib::Response &);
struct ReserveLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/bids/finalize", finalize_bids},
    {"/badges/extend", extend_badges},
    {"/tasks/duplicate", duplicate_tasks},
    {"/credits/show", show_credits},
    {"/claims/merge/(.+)", merge_claims},
    {"/subscriptions/transfer", transfer_subscriptions},
    {"/vouchers/summarize", summarize_vouchers},
    {"/patients/notify", notify_patients},
    {"/patients/assign", assign_patients},
    {"/contracts/schedule", schedule_contracts},
    {"/projects/batch", batch_projects},
    {"/contracts/reschedule", reschedule_contracts},
    {"/transfers/plan", plan_transfers},
    {"/visits/reserve", reserve_visits},
    {"/jobs/reopen", reopen_jobs},
    {"/pledges/publish", publish_pledges},
    {"/timesheets/unlock", unlock_timesheets},
    {"/facilities/finalize", finalize_facilities},
    {"/patients/estimate", estimate_patients},
    {"/reviews/estimate", estimate_reviews},
    {"/workorders/reopen/(.+)", reopen_workorders},
    {"/lots/reserve", reserve_lots},
    {"/pickups/duplicate", duplicate_pickups},
    {"/leases/notify", notify_leases},
    {"/collections/resume", resume_collections},
    {"/rosters/rate/(.+)", rate_rosters},
    {"/customers/rank", rank_customers},
    {"/receipts/activate", activate_receipts},
    {"/tenants/rate", rate_tenants},
    {"/estimates/create", create_estimates},
    {"/products/reserve/(.+)", reserve_products},
    {"/balances/restore", restore_balances},
    {"/vouchers/reconcile", reconcile_vouchers},
    {"/clinics/reserve", reserve_clinics},
    {"/suppliers/rank", rank_suppliers},
    {"/shipments/price/(.+)", price_shipments},
    {"/leases/duplicate", duplicate_leases},
    {"/receipts/track", track_receipts},
    {"/suppliers/track", track_suppliers},
    {"/prices/hold", hold_prices},
    {"/trips/split", split_trips},
    {"/positions/split", split_positions},
    {"/pickups/assign", assign_pickups},
    {"/contracts/show", show_contracts},
    {"/leases/batch", batch_leases},
    {"/credits/tally", tally_credits},
    {"/bookings/reassign", reassign_bookings},
    {"/portfolios/review", review_portfolios},
    {"/channels/cancel", cancel_channels},
    {"/installments/activate", activate_installments},
    {"/facilities/resume", resume_facilities},
    {"/loans/assign", assign_loans},
    {"/seasons/split", split_seasons},
    {"/memberships/list", list_memberships},
    {"/memberships/reconcile", reconcile_memberships},
    {"/customers/rate", rate_customers},
    {"/drivers/submit", submit_drivers},
    {"/warranties/summarize", summarize_warranties},
    {"/tasks/schedule", schedule_tasks},
    {"/subscriptions/track", track_subscriptions},
    {"/appointments/lock", lock_appointments},
    {"/badges/hold", hold_badges},
    {"/vouchers/create", create_vouchers},
    {"/leads/hold", hold_leads},
    {"/purchases/detail", detail_purchases},
    {"/loans/confirm", confirm_loans},
    {"/deposits/reconcile", reconcile_deposits},
    {"/grants/summarize", summarize_grants},
    {"/carriers/suspend", suspend_carriers},
    {"/reservations/schedule", schedule_reservations},
    {"/shifts/restore", restore_shifts},
    {"/rosters/detail", detail_rosters},
    {"/customers/price", price_customers},
    {"/deliveries/transfer", transfer_deliveries},
    {"/portfolios/create", create_portfolios},
    {"/surveys/reassign", reassign_surveys},
    {"/orders/rate", rate_orders},
    {"/parcels/split", split_parcels},
    {"/inspections/lock", lock_inspections},
    {"/facilities/merge", merge_facilities},
    {"/pickups/list", list_pickups},
    {"/addresses/reserve", reserve_addresses},
    {"/facilities/rank", rank_facilities},
    {"/milestones/extend", extend_milestones},
    {"/warranties/show", show_warranties},
    {"/batches/cancel", cancel_batches},
    {"/claims/create", create_claims},
    {"/contracts/create", create_contracts},
    {"/carts/prioritize", prioritize_carts},
    {"/pledges/notify", notify_pledges},
    {"/budgets/extend", extend_budgets},
    {"/dispatches/estimate", estimate_dispatches},
    {"/forecasts/unlock", unlock_forecasts},
    {"/jobs/hold", hold_jobs},
    {"/clinics/settle", settle_clinics},
    {"/menus/assign", assign_menus},
    {"/terms/batch/(.+)", batch_terms},
    {"/purchases/pause/(.+)", pause_purchases},
    {"/terms/track", track_terms},
    {"/accounts/activate", activate_accounts},
    {"/allocations/lock", lock_allocations},
    {"/invoices/notify", notify_invoices},
    {"/prices/suspend", suspend_prices},
    {"/leads/resume", resume_leads},
    {"/shifts/confirm", confirm_shifts},
    {"/categories/suspend", suspend_categories},
    {"/events/transfer", transfer_events},
    {"/returns/confirm", confirm_returns},
    {"/carriers/transfer", transfer_carriers},
    {"/claims/plan", plan_claims},
    {"/guests/restore", restore_guests},
    {"/facilities/activate", activate_facilities},
    {"/warranties/merge", merge_warranties},
    {"/orders/publish", publish_orders},
    {"/assets/create", create_assets},
    {"/loans/summarize", summarize_loans},
    {"/returns/submit", submit_returns},
    {"/claims/reopen", reopen_claims},
    {"/stores/prioritize", prioritize_stores},
    {"/customers/review", review_customers},
    {"/batches/reschedule", reschedule_batches},
    {"/channels/review", review_channels},
    {"/grants/track/(.+)", track_grants},
    {"/trips/reassign", reassign_trips},
    {"/pledges/reopen/(.+)", reopen_pledges},
    {"/shifts/update", update_shifts},
    {"/bids/estimate", estimate_bids},
    {"/discounts/prioritize", prioritize_discounts},
    {"/lots/reopen", reopen_lots},
    {"/reservations/assign", assign_reservations},
    {"/positions/list", list_positions},
    {"/transfers/show", show_transfers},
    {"/claims/cancel", cancel_claims},
    {"/lots/publish", publish_lots},
    {"/segments/reserve", reserve_segments},
    {"/venues/list", list_venues},
    {"/portfolios/cancel", cancel_portfolios},
    {"/menus/notify", notify_menus},
    {"/coupons/restore", restore_coupons},
    {"/workorders/batch", batch_workorders},
    {"/carriers/plan", plan_carriers},
    {"/projects/assign", assign_projects},
    {"/teams/reopen", reopen_teams},
    {"/guests/unlock", unlock_guests},
    {"/payments/assign", assign_payments},
    {"/prescriptions/activate/(.+)", activate_prescriptions},
    {"/forecasts/schedule", schedule_forecasts},
    {"/prescriptions/settle", settle_prescriptions},
    {"/shifts/show", show_shifts},
    {"/terms/merge", merge_terms},
    {"/purchases/reopen", reopen_purchases},
    {"/leads/summarize", summarize_leads},
    {"/fleets/reopen", reopen_fleets},
    {"/bookings/approve/(.+)", approve_bookings},
    {"/memberships/detail", detail_memberships},
    {"/projects/rate", rate_projects},
    {"/badges/merge", merge_badges},
    {"/courses/rank", rank_courses},
    {"/locations/rate", rate_locations},
    {"/positions/archive", archive_positions},
    {"/facilities/estimate", estimate_facilities},
    {"/rentals/reconcile", reconcile_rentals},
    {"/workorders/prioritize/(.+)", prioritize_workorders},
    {"/partners/estimate", estimate_partners},
    {"/teams/batch", batch_teams},
    {"/drivers/close", close_drivers},
    {"/plans/reopen", reopen_plans},
    {"/patients/unlock", unlock_patients},
    {"/leads/settle", settle_leads},
    {"/packages/publish", publish_packages},
    {"/subscriptions/assign", assign_subscriptions},
    {"/quotes/price", price_quotes},
    {"/dispatches/pin", pin_dispatches},
    {"/menus/create", create_menus},
    {"/batches/approve", approve_batches},
    {"/bookings/price", price_bookings},
    {"/branches/prioritize", prioritize_branches},
    {"/batches/show", show_batches},
    {"/packages/confirm", confirm_packages},
    {"/units/suspend", suspend_units},
    {"/plans/resume", resume_plans},
    {"/leases/restore", restore_leases},
    {"/reviews/duplicate", duplicate_reviews},
    {"/transfers/pause/(.+)", pause_transfers},
    {"/positions/resume", resume_positions},
    {"/rosters/resume", resume_rosters},
    {"/listings/hold", hold_listings},
    {"/suppliers/suspend", suspend_suppliers},
    {"/tours/publish", publish_tours},
    {"/returns/detail", detail_returns},
    {"/leases/approve", approve_leases},
    {"/donations/price", price_donations},
    {"/purchases/resume", resume_purchases},
    {"/seasons/restore", restore_seasons},
    {"/proposals/close", close_proposals},
    {"/accounts/split", split_accounts},
    {"/receipts/reopen", reopen_receipts},
    {"/milestones/update", update_milestones},
    {"/badges/track", track_badges},
    {"/timesheets/update", update_timesheets},
    {"/leads/notify", notify_leads},
    {"/categories/rank/(.+)", rank_categories},
    {"/warehouses/reserve", reserve_warehouses},
    {"/benefits/reassign", reassign_benefits},
    {"/allocations/tally", tally_allocations},
    {"/leases/rate", rate_leases},
    {"/parcels/update", update_parcels},
    {"/invoices/schedule", schedule_invoices},
    {"/tasks/split", split_tasks},
    {"/quotes/plan", plan_quotes},
    {"/seasons/submit", submit_seasons},
    {"/shipments/schedule", schedule_shipments},
    {"/reviews/publish", publish_reviews},
    {"/budgets/show", show_budgets},
    {"/vouchers/close", close_vouchers},
    {"/carts/settle", settle_carts},
    {"/fleets/tally/(.+)", tally_fleets},
    {"/refunds/rank", rank_refunds},
    {"/clinics/show", show_clinics},
    {"/fleets/estimate", estimate_fleets},
    {"/products/suspend", suspend_products},
    {"/workorders/suspend", suspend_workorders},
    {"/projects/prioritize", prioritize_projects},
    {"/grants/restore", restore_grants},
    {"/prescriptions/detail", detail_prescriptions},
    {"/programs/publish", publish_programs},
    {"/deposits/track", track_deposits},
    {"/tours/close", close_tours},
    {"/suppliers/archive/(.+)", archive_suppliers},
    {"/benefits/extend", extend_benefits},
    {"/loans/lock", lock_loans},
    {"/ratings/finalize", finalize_ratings},
    {"/leases/transfer", transfer_leases},
    {"/units/confirm", confirm_units},
    {"/pickups/tally", tally_pickups},
    {"/appointments/pause", pause_appointments},
    {"/estimates/assign", assign_estimates},
    {"/projects/notify/(.+)", notify_projects},
    {"/packages/resume", resume_packages},
    {"/loans/activate", activate_loans},
    {"/patients/price", price_patients},
    {"/claims/rate", rate_claims},
    {"/proposals/update", update_proposals},
    {"/segments/activate", activate_segments},
    {"/payouts/show", show_payouts},
    {"/assets/tally", tally_assets},
    {"/dispatches/rate", rate_dispatches},
    {"/ratings/reschedule", reschedule_ratings},
    {"/badges/pin", pin_badges},
    {"/expenses/reassign/(.+)", reassign_expenses},
    {"/enrollments/finalize", finalize_enrollments},
    {"/categories/track", track_categories},
    {"/lessons/publish", publish_lessons},
    {"/vehicles/review", review_vehicles},
    {"/articles/resume/(.+)", resume_articles},
    {"/tickets/archive", archive_tickets},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/positions/hold", HoldPositionsHandler{});
    server->Post("/events/rank", RankEventsHandler{});
    server->Post("/pickups/extend", ExtendPickupsHandler{});
    server->Post("/projects/approve", ApproveProjectsHandler{});
    server->Post("/branches/reassign", ReassignBranchesHandler{});
    server->Post("/expenses/finalize", FinalizeExpensesHandler{});
    server->Post("/contracts/hold", HoldContractsHandler{});
    server->Post("/rosters/hold", HoldRostersHandler{});
    server->Post("/purchases/rate", RatePurchasesHandler{});
    server->Post("/bookings/reconcile", ReconcileBookingsHandler{});
    server->Post("/trips/resume", ResumeTripsHandler{});
    server->Post("/listings/resume", ResumeListingsHandler{});
    server->Post("/trainings/price", PriceTrainingsHandler{});
    server->Post("/payments/publish", PublishPaymentsHandler{});
    server->Post("/orders/transfer", TransferOrdersHandler{});
    server->Post("/inspections/detail", DetailInspectionsHandler{});
    server->Post("/guests/review", ReviewGuestsHandler{});
    server->Post("/lots/rank", RankLotsHandler{});
    server->Post("/invoices/tally", TallyInvoicesHandler{});
    server->Post("/donations/pause", PauseDonationsHandler{});
    server->Post("/jobs/duplicate", DuplicateJobsHandler{});
    server->Post("/carriers/restore", RestoreCarriersHandler{});
    server->Post("/courses/hold", HoldCoursesHandler{});
    server->Post("/wishlists/schedule", ScheduleWishlistsHandler{});
    server->Post("/courses/reconcile", ReconcileCoursesHandler{});
    server->Post("/itineraries/list", ListItinerariesHandler{});
    server->Post("/payments/show", ShowPaymentsHandler{});
    server->Post("/promotions/reconcile", ReconcilePromotionsHandler{});
    server->Post("/vouchers/split", SplitVouchersHandler{});
    server->Post("/deposits/split", SplitDepositsHandler{});
    server->Post("/transfers/price", PriceTransfersHandler{});
    server->Post("/claims/split", SplitClaimsHandler{});
    server->Post("/menus/duplicate", DuplicateMenusHandler{});
    server->Post("/shifts/estimate/(.+)", EstimateShiftsHandler{});
    server->Post("/proposals/summarize", SummarizeProposalsHandler{});
    server->Post("/wishlists/reconcile", ReconcileWishlistsHandler{});
    server->Post("/venues/transfer", TransferVenuesHandler{});
    server->Post("/branches/archive", ArchiveBranchesHandler{});
    server->Post("/partners/extend", ExtendPartnersHandler{});
    server->Post("/branches/activate", ActivateBranchesHandler{});
    server->Post("/stores/reopen", ReopenStoresHandler{});
    server->Post("/lots/unlock", UnlockLotsHandler{});
    server->Post("/projects/tally", TallyProjectsHandler{});
    server->Post("/promotions/assign", AssignPromotionsHandler{});
    server->Post("/parcels/approve", ApproveParcelsHandler{});
    server->Post("/badges/reassign/(.+)", ReassignBadgesHandler{});
    server->Post("/enrollments/notify", NotifyEnrollmentsHandler{});
    server->Post("/agreements/reschedule", RescheduleAgreementsHandler{});
    server->Post("/proposals/tally", TallyProposalsHandler{});
    server->Post("/itineraries/reschedule", RescheduleItinerariesHandler{});
    server->Post("/returns/reschedule", RescheduleReturnsHandler{});
    server->Post("/portfolios/list", ListPortfoliosHandler{});
    server->Post("/budgets/pause", PauseBudgetsHandler{});
    server->Post("/bookings/rank", RankBookingsHandler{});
    server->Post("/programs/close", CloseProgramsHandler{});
    server->Post("/guests/reserve", ReserveGuestsHandler{});
    server->Post("/vouchers/reopen", ReopenVouchersHandler{});
    server->Post("/leases/submit", SubmitLeasesHandler{});
    server->Post("/lessons/submit/(.+)", SubmitLessonsHandler{});
    server->Post("/carts/transfer", TransferCartsHandler{});
    server->Post("/vouchers/tally", TallyVouchersHandler{});
    server->Post("/positions/confirm", ConfirmPositionsHandler{});
    server->Post("/patients/suspend", SuspendPatientsHandler{});
    server->Post("/dispatches/approve", ApproveDispatchesHandler{});
    server->Post("/prescriptions/notify", NotifyPrescriptionsHandler{});
    server->Post("/milestones/confirm", ConfirmMilestonesHandler{});
    server->Post("/returns/close", CloseReturnsHandler{});
    server->Post("/events/update", UpdateEventsHandler{});
    server->Post("/budgets/duplicate", DuplicateBudgetsHandler{});
    server->Post("/projects/hold/(.+)", HoldProjectsHandler{});
    server->Post("/rosters/publish", PublishRostersHandler{});
    server->Post("/tours/notify", NotifyToursHandler{});
    server->Post("/workorders/settle", SettleWorkordersHandler{});
    server->Post("/payments/reassign", ReassignPaymentsHandler{});
    server->Post("/badges/submit", SubmitBadgesHandler{});
    server->Post("/collections/detail", DetailCollectionsHandler{});
    server->Post("/returns/update", UpdateReturnsHandler{});
    server->Post("/memberships/tally", TallyMembershipsHandler{});
    server->Post("/customers/reassign", ReassignCustomersHandler{});
    server->Post("/allocations/close", CloseAllocationsHandler{});
    server->Post("/trips/duplicate", DuplicateTripsHandler{});
    server->Post("/grants/cancel", CancelGrantsHandler{});
    server->Post("/articles/suspend", SuspendArticlesHandler{});
    server->Post("/leases/list", ListLeasesHandler{});
    server->Post("/credits/finalize", FinalizeCreditsHandler{});
    server->Post("/parcels/reschedule", RescheduleParcelsHandler{});
    server->Post("/promotions/settle", SettlePromotionsHandler{});
    server->Post("/warehouses/price", PriceWarehousesHandler{});
    server->Post("/warehouses/pin", PinWarehousesHandler{});
    server->Post("/returns/batch", BatchReturnsHandler{});
    server->Post("/fulfillments/reserve", ReserveFulfillmentsHandler{});
    server->Post("/shipments/tally", TallyShipmentsHandler{});
    server->Post("/estimates/extend", ExtendEstimatesHandler{});
    server->Post("/tickets/create", CreateTicketsHandler{});
    server->Post("/leases/estimate", EstimateLeasesHandler{});
    server->Post("/clinics/resume", ResumeClinicsHandler{});
    server->Post("/batches/batch", BatchBatchesHandler{});
    server->Post("/kits/track", TrackKitsHandler{});
    server->Post("/terms/approve", ApproveTermsHandler{});
    server->Post("/assets/reschedule", RescheduleAssetsHandler{});
    server->Post("/returns/tally", TallyReturnsHandler{});
    server->Post("/budgets/finalize", FinalizeBudgetsHandler{});
    server->Post("/loans/review", ReviewLoansHandler{});
    server->Post("/fulfillments/split", SplitFulfillmentsHandler{});
    server->Post("/prices/summarize", SummarizePricesHandler{});
    server->Post("/credits/create", CreateCreditsHandler{});
    server->Post("/tenants/activate", ActivateTenantsHandler{});
    server->Post("/pledges/archive", ArchivePledgesHandler{});
    server->Post("/fleets/show", ShowFleetsHandler{});
    server->Post("/rentals/reschedule/(.+)", RescheduleRentalsHandler{});
    server->Post("/categories/cancel", CancelCategoriesHandler{});
    server->Post("/purchases/update", UpdatePurchasesHandler{});
    server->Post("/deposits/reopen", ReopenDepositsHandler{});
    server->Post("/tickets/split", SplitTicketsHandler{});
    server->Post("/listings/settle", SettleListingsHandler{});
    server->Post("/programs/update", UpdateProgramsHandler{});
    server->Post("/tasks/close", CloseTasksHandler{});
    server->Post("/periods/plan", PlanPeriodsHandler{});
    server->Post("/teams/lock", LockTeamsHandler{});
    server->Post("/products/show", ShowProductsHandler{});
    server->Post("/inspections/submit", SubmitInspectionsHandler{});
    server->Post("/wishlists/notify", NotifyWishlistsHandler{});
    server->Post("/agreements/show", ShowAgreementsHandler{});
    server->Post("/accounts/archive", ArchiveAccountsHandler{});
    server->Post("/budgets/publish", PublishBudgetsHandler{});
    server->Post("/seasons/reopen/(.+)", ReopenSeasonsHandler{});
    server->Post("/departments/unlock", UnlockDepartmentsHandler{});
    server->Post("/visits/show", ShowVisitsHandler{});
    server->Post("/events/list", ListEventsHandler{});
    server->Post("/milestones/reopen", ReopenMilestonesHandler{});
    server->Post("/programs/tally", TallyProgramsHandler{});
    server->Post("/promotions/update", UpdatePromotionsHandler{});
    server->Post("/segments/archive", ArchiveSegmentsHandler{});
    server->Post("/tickets/resume", ResumeTicketsHandler{});
    server->Post("/trainings/notify", NotifyTrainingsHandler{});
    server->Post("/terms/rank", RankTermsHandler{});
    server->Post("/customers/approve", ApproveCustomersHandler{});
    server->Post("/seasons/prioritize", PrioritizeSeasonsHandler{});
    server->Post("/locations/reconcile", ReconcileLocationsHandler{});
    server->Post("/collections/submit/(.+)", SubmitCollectionsHandler{});
    server->Post("/forecasts/cancel", CancelForecastsHandler{});
    server->Post("/lessons/detail", DetailLessonsHandler{});
    server->Post("/returns/archive/(.+)", ArchiveReturnsHandler{});
    server->Post("/customers/lock", LockCustomersHandler{});
    server->Post("/timesheets/create", CreateTimesheetsHandler{});
    server->Post("/events/batch", BatchEventsHandler{});
    server->Post("/payouts/update", UpdatePayoutsHandler{});
    server->Post("/orders/track", TrackOrdersHandler{});
    server->Post("/bookings/schedule", ScheduleBookingsHandler{});
    server->Post("/budgets/hold/(.+)", HoldBudgetsHandler{});
    server->Post("/expenses/update", UpdateExpensesHandler{});
    server->Post("/registrations/transfer", TransferRegistrationsHandler{});
    server->Post("/drivers/tally", TallyDriversHandler{});
    server->Post("/quotes/confirm", ConfirmQuotesHandler{});
    server->Post("/assets/merge", MergeAssetsHandler{});
    server->Post("/receipts/summarize", SummarizeReceiptsHandler{});
    server->Post("/fulfillments/batch", BatchFulfillmentsHandler{});
    server->Post("/seasons/rate", RateSeasonsHandler{});
    server->Post("/transfers/archive", ArchiveTransfersHandler{});
    server->Post("/pledges/submit", SubmitPledgesHandler{});
    server->Post("/surveys/lock", LockSurveysHandler{});
    server->Post("/fulfillments/list", ListFulfillmentsHandler{});
    server->Post("/programs/rate", RateProgramsHandler{});
    server->Post("/articles/review/(.+)", ReviewArticlesHandler{});
    server->Post("/purchases/suspend", SuspendPurchasesHandler{});
    server->Post("/deposits/publish", PublishDepositsHandler{});
    server->Post("/balances/lock", LockBalancesHandler{});
    server->Post("/addresses/extend", ExtendAddressesHandler{});
    server->Post("/agreements/submit", SubmitAgreementsHandler{});
    server->Post("/installments/notify", NotifyInstallmentsHandler{});
    server->Post("/inspections/transfer", TransferInspectionsHandler{});
    server->Post("/carts/rate", RateCartsHandler{});
    server->Post("/rosters/reassign", ReassignRostersHandler{});
    server->Post("/listings/merge", MergeListingsHandler{});
    server->Post("/vouchers/duplicate", DuplicateVouchersHandler{});
    server->Post("/coupons/plan", PlanCouponsHandler{});
    server->Post("/grants/pause", PauseGrantsHandler{});
    server->Post("/pickups/estimate", EstimatePickupsHandler{});
    server->Post("/branches/hold/(.+)", HoldBranchesHandler{});
    server->Post("/shipments/confirm/(.+)", ConfirmShipmentsHandler{});
    server->Post("/credits/review", ReviewCreditsHandler{});
    server->Post("/departments/confirm", ConfirmDepartmentsHandler{});
    server->Post("/tours/merge", MergeToursHandler{});
    server->Post("/units/plan", PlanUnitsHandler{});
    server->Post("/coupons/close", CloseCouponsHandler{});
    server->Post("/parcels/rank", RankParcelsHandler{});
    server->Post("/rentals/plan", PlanRentalsHandler{});
    server->Post("/fulfillments/close", CloseFulfillmentsHandler{});
    server->Post("/batches/reopen", ReopenBatchesHandler{});
    server->Post("/facilities/lock/(.+)", LockFacilitiesHandler{});
    server->Post("/tours/prioritize", PrioritizeToursHandler{});
    server->Post("/units/reserve", ReserveUnitsHandler{});
    server->Post("/badges/prioritize", PrioritizeBadgesHandler{});
    server->Post("/appointments/split", SplitAppointmentsHandler{});
    server->Post("/categories/duplicate", DuplicateCategoriesHandler{});
    server->Post("/payouts/assign", AssignPayoutsHandler{});
    server->Post("/invoices/unlock", UnlockInvoicesHandler{});
    server->Post("/rosters/list", ListRostersHandler{});
    server->Post("/contacts/reschedule", RescheduleContactsHandler{});
    server->Post("/transfers/unlock", UnlockTransfersHandler{});
    server->Post("/kits/detail", DetailKitsHandler{});
    server->Post("/guests/show", ShowGuestsHandler{});
    server->Post("/leads/reserve/(.+)", ReserveLeadsHandler{});
    server->Post("/bookings/tally", TallyBookingsHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    svr.Post("/listings/track", &track_listings);
    svr.Post("/partners/publish", &publish_partners);
    svr.Post("/purchases/submit", &submit_purchases);
    svr.Post("/lessons/schedule", &schedule_lessons);
    svr.Post("/fulfillments/schedule", &schedule_fulfillments);
    svr.Post("/campaigns/resume", &resume_campaigns);
    svr.Post("/stores/activate", &activate_stores);
    svr.Post("/kits/pin", &pin_kits);
    svr.Post("/customers/settle", &settle_customers);
    svr.Post("/tickets/tally", &tally_tickets);
    svr.Post("/itineraries/close", &close_itineraries);
    svr.Post("/deliveries/schedule", &schedule_deliveries);
    svr.Post("/budgets/plan", &plan_budgets);
    svr.Post("/subscriptions/list/(.+)", &list_subscriptions);
    svr.Post("/drivers/update", &update_drivers);
    svr.Post("/branches/reserve", &reserve_branches);
    svr.Post("/drivers/lock", &lock_drivers);
    register_pin_channels(svr);
    svr.Post("/dispatches/publish", &publish_dispatches);
    svr.Post("/periods/suspend", &suspend_periods);
    svr.Post("/grants/finalize", &finalize_grants);
    svr.Post("/programs/notify", &notify_programs);
    register_assign_leases(svr);
    svr.Post("/invoices/create", &create_invoices);
    svr.Post("/milestones/suspend", &suspend_milestones);
    svr.Post("/contacts/unlock", &unlock_contacts);
    register_transfer_ratings(svr);
    register_list_forecasts(svr);
    svr.Post("/trainings/reschedule", &reschedule_trainings);
    svr.Post("/campaigns/close/(.+)", &close_campaigns);
    register_reconcile_claims(svr);
    svr.Post("/partners/detail", &detail_partners);
    svr.Post("/itineraries/rank", &rank_itineraries);
    svr.Post("/products/pin", &pin_products);
    svr.Post("/memberships/pause", &pause_memberships);
    svr.Post("/receipts/reserve", &reserve_receipts);
    register_detail_carts(svr);
    register_pause_loans(svr);
    register_restore_courses(svr);
    svr.Post("/shipments/pause", &pause_shipments);
    register_tally_grants(svr);
    svr.Post("/articles/reassign", &reassign_articles);
    svr.Post("/dispatches/rank", &rank_dispatches);
    register_price_fulfillments(svr);
    register_schedule_warranties(svr);
    register_reconcile_shifts(svr);
    svr.Post("/rosters/unlock", &unlock_rosters);
    svr.Post("/dispatches/reopen", &reopen_dispatches);
    svr.Post("/tasks/submit", &submit_tasks);
    register_summarize_allocations(svr);
    svr.Post("/surveys/estimate", &estimate_surveys);
    register_confirm_grants(svr);
    register_pin_promotions(svr);
    svr.Post("/products/list", &list_products);
    svr.Post("/events/show", &show_events);
    svr.Post("/prescriptions/split", &split_prescriptions);
    svr.Post("/claims/tally", &tally_claims);
    svr.Post("/listings/reassign", &reassign_listings);
    register_resume_fulfillments(svr);
    svr.Post("/locations/restore", &restore_locations);
    register_schedule_loans(svr);
    register_notify_deliveries(svr);
    register_resume_suppliers(svr);
    svr.Post("/channels/finalize/(.+)", &finalize_channels);
    register_submit_pickups(svr);
    register_reschedule_customers(svr);
    register_publish_allocations(svr);
    register_transfer_loans(svr);
    svr.Post("/parcels/resume", &resume_parcels);
    register_lock_programs(svr);
    svr.Post("/warranties/activate", &activate_warranties);
    svr.Post("/tours/restore", &restore_tours);
    register_suspend_parcels(svr);
    svr.Post("/leads/list", &list_leads);
    svr.Post("/appointments/rate", &rate_appointments);
    register_merge_coupons(svr);
    register_notify_lots(svr);
    register_tally_patients(svr);
    svr.Post("/transfers/batch", &batch_transfers);
    svr.Post("/enrollments/cancel", &cancel_enrollments);
    svr.Post("/coupons/estimate", &estimate_coupons);
    register_resume_addresses(svr);
    svr.Post("/guests/archive", &archive_guests);
    register_reserve_tenants(svr);
    register_transfer_grants(svr);
    svr.Post("/patients/finalize", &finalize_patients);
    svr.Post("/programs/summarize/(.+)", &summarize_programs);
    register_batch_articles(svr);
    svr.Post("/deliveries/price", &price_deliveries);
    register_detail_segments(svr);
    register_close_kits(svr);
    svr.Post("/portfolios/suspend", &suspend_portfolios);
    register_publish_batches(svr);
    register_assign_kits(svr);
    register_lock_orders(svr);
    svr.Post("/warranties/unlock", &unlock_warranties);
    svr.Post("/shifts/extend", &extend_shifts);
    register_reopen_portfolios(svr);
    svr.Post("/coupons/assign", &assign_coupons);
    svr.Post("/collections/reconcile", &reconcile_collections);
    svr.Post("/shipments/duplicate", &duplicate_shipments);
    register_update_periods(svr);
    register_split_loans(svr);
    svr.Post("/suppliers/reconcile", &reconcile_suppliers);
    svr.Post("/badges/confirm/(.+)", &confirm_badges);
    svr.Post("/forecasts/track", &track_forecasts);
    svr.Post("/itineraries/notify", &notify_itineraries);
    register_activate_claims(svr);
    register_pause_surveys(svr);
    register_submit_articles(svr);
    svr.Post("/portfolios/restore", &restore_portfolios);
    svr.Post("/channels/summarize", &summarize_channels);
    register_publish_assets(svr);
    svr.Post("/contacts/reconcile", &reconcile_contacts);
    register_reconcile_accounts(svr);
    svr.Post("/expenses/duplicate", &duplicate_expenses);
    register_reassign_budgets(svr);
    register_lock_workorders(svr);
    svr.Post("/reservations/reconcile", &reconcile_reservations);
    register_reconcile_visits(svr);
    register_archive_categories(svr);
    register_duplicate_departments(svr);
    register_confirm_benefits(svr);
    register_review_categories(svr);
    register_rank_carts(svr);
    register_reserve_courses(svr);
    svr.Post("/batches/duplicate", &duplicate_batches);
    svr.Post("/positions/restore", &restore_positions);
    svr.Post("/articles/duplicate", &duplicate_articles);
    register_assign_credits(svr);
    svr.Post("/fulfillments/reopen", &reopen_fulfillments);
    register_merge_estimates(svr);
    svr.Post("/carts/close", &close_carts);
    register_reschedule_timesheets(svr);
    svr.Post("/stores/list", &list_stores);
    svr.Post("/warranties/prioritize", &prioritize_warranties);
    svr.Post("/positions/pin", &pin_positions);
    svr.Post("/shipments/detail", &detail_shipments);
    svr.Post("/proposals/reserve", &reserve_proposals);
    register_reassign_clinics(svr);
    svr.Post("/teams/schedule", &schedule_teams);
    register_unlock_terms(svr);
    svr.Post("/trips/rate", &rate_trips);
    register_estimate_contacts(svr);
    register_batch_warehouses(svr);
    register_publish_loans(svr);
    svr.Post("/agreements/reassign", &reassign_agreements);
    register_batch_locations(svr);
    register_batch_tours(svr);
    svr.Post("/portfolios/reschedule", &reschedule_portfolios);
    svr.Post("/donations/tally", &tally_donations);
    svr.Post("/shipments/unlock", &unlock_shipments);
    svr.Post("/trips/cancel/(.+)", &cancel_trips);
    svr.Post("/transfers/duplicate", &duplicate_transfers);
    register_restore_donations(svr);
    svr.Post("/suppliers/create", &create_suppliers);
    svr.Post("/refunds/reconcile", &reconcile_refunds);
    register_suspend_subscriptions(svr);
    register_unlock_stores(svr);
    register_estimate_payments(svr);
    register_notify_lessons(svr);
    register_rank_loans(svr);
    register_activate_tasks(svr);
    register_publish_collections(svr);
    register_rank_guests(svr);
    register_suspend_coupons(svr);
    svr.Post("/receipts/show", &show_receipts);
    svr.Post("/deposits/activate", &activate_deposits);
    svr.Post("/reservations/update", &update_reservations);
    register_summarize_contracts(svr);
    register_show_carriers(svr);
    svr.Post("/credits/resume", &resume_credits);
    register_review_balances(svr);
    svr.Post("/reservations/reschedule", &reschedule_reservations);
    svr.Post("/workorders/close", &close_workorders);
    register_lock_warehouses(svr);
    register_reserve_transfers(svr);
    svr.Post("/promotions/plan", &plan_promotions);
    register_assign_listings(svr);
    register_unlock_credits(svr);
    svr.Post("/budgets/estimate", &estimate_budgets);
    register_prioritize_locations(svr);
    register_tally_reviews(svr);
    register_transfer_milestones(svr);
    register_confirm_warranties(svr);
    svr.Post("/payments/cancel", &cancel_payments);
    svr.Post("/facilities/reschedule/(.+)", &reschedule_facilities);
    svr.Post("/deposits/list", &list_deposits);
    register_confirm_itineraries(svr);
    register_duplicate_credits(svr);
    svr.Post("/grants/activate", &activate_grants);
    svr.Post("/registrations/batch", &batch_registrations);
    svr.Post("/refunds/reserve", &reserve_refunds);
    svr.Post("/fulfillments/pin", &pin_fulfillments);
    svr.Post("/vouchers/settle", &settle_vouchers);
    svr.Post("/devices/tally", &tally_devices);
    register_plan_agreements(svr);
    register_reassign_enrollments(svr);
    svr.Post("/surveys/approve", &approve_surveys);
    svr.Post("/tenants/prioritize", &prioritize_tenants);
    svr.Post("/deliveries/reassign", &reassign_deliveries);
    svr.Post("/campaigns/estimate", &estimate_campaigns);
    register_reschedule_segments(svr);
    register_reserve_carriers(svr);
    register_show_proposals(svr);
    register_review_proposals(svr);
    svr.Post("/reviews/submit", &submit_reviews);
    svr.Post("/transfers/merge", &merge_transfers);
    register_notify_listings(svr);
    register_duplicate_events(svr);
    register_duplicate_pledges(svr);
    register_pin_stores(svr);
    register_close_dispatches(svr);
    register_suspend_terms(svr);
    svr.Post("/shipments/transfer", &transfer_shipments);
    register_create_orders(svr);
    svr.Post("/accounts/publish", &publish_accounts);
    register_unlock_installments(svr);
    svr.Post("/terms/hold", &hold_terms);
    svr.Post("/drivers/extend", &extend_drivers);
    register_restore_forecasts(svr);
    register_pause_units(svr);
    register_cancel_facilities(svr);
    svr.Post("/shifts/assign", &assign_shifts);
    register_reopen_benefits(svr);
    register_reconcile_loans(svr);
    svr.Post("/loans/track", &track_loans);
    register_create_carts(svr);
    register_assign_benefits(svr);
    register_approve_workorders(svr);
    register_summarize_deliveries(svr);
    register_unlock_quotes(svr);
    register_hold_balances(svr);
    svr.Post("/portfolios/reassign", &reassign_portfolios);
    svr.Post("/refunds/track", &track_refunds);
    register_merge_carriers(svr);
    register_lock_stores(svr);
    register_pause_portfolios(svr);
    svr.Post("/pickups/reserve", &reserve_pickups);
    register_finalize_lots(svr);
    register_estimate_wishlists(svr);
    svr.Post("/warehouses/detail", &detail_warehouses);
    svr.Post("/fleets/restore/(.+)", &restore_fleets);
    register_estimate_vouchers(svr);
    register_close_teams(svr);
    svr.Post("/credits/publish", &publish_credits);
    register_reassign_invoices(svr);
    register_rank_enrollments(svr);
    svr.Post("/rentals/prioritize", &prioritize_rentals);
    svr.Post("/bookings/submit", &submit_bookings);
    svr.Post("/payouts/confirm", &confirm_payouts);
    register_assign_tasks(svr);
    svr.Post("/contacts/finalize", &finalize_contacts);
    register_pause_categories(svr);
    register_detail_leads(svr);
    register_rate_jobs(svr);
    svr.Post("/timesheets/transfer", &transfer_timesheets);
    register_archive_timesheets(svr);
    register_activate_workorders(svr);
    register_list_estimates(svr);
    register_transfer_pledges(svr);
    register_settle_invoices(svr);
    register_summarize_budgets(svr);
    register_cancel_programs(svr);
    register_reserve_collections(svr);
    register_publish_proposals(svr);
    svr.Post("/lessons/extend", &extend_lessons);
    svr.Post("/collections/restore", &restore_collections);
    register_rank_allocations(svr);
    register_submit_events(svr);
    svr.Post("/agreements/archive", &archive_agreements);
    register_create_workorders(svr);
    register_pause_tasks(svr);
    register_rank_vehicles(svr);
    svr.Post("/channels/confirm", &confirm_channels);
    register_assign_tickets(svr);
    register_extend_registrations(svr);
    svr.Post("/coupons/pin", &pin_coupons);
    register_track_trips(svr);
    svr.Post("/jobs/unlock", &unlock_jobs);
    register_confirm_rosters(svr);
    svr.Post("/dispatches/review", &review_dispatches);
    svr.Post("/rentals/activate", &activate_rentals);
    register_prioritize_refunds(svr);
    register_extend_tenants(svr);
    register_notify_reviews(svr);
    svr.Post("/payouts/batch", &batch_payouts);
    svr.Post("/fulfillments/cancel", &cancel_fulfillments);
    register_create_customers(svr);
    svr.Post("/courses/summarize", &summarize_courses);
    register_finalize_customers(svr);
    svr.Post("/categories/reserve", &reserve_categories);
    register_price_articles(svr);
    register_price_periods(svr);
    register_archive_discounts(svr);
    svr.Post("/quotes/reopen", &reopen_quotes);
    svr.Post("/badges/rank", &rank_badges);
    svr.Post("/seasons/finalize", &finalize_seasons);
    register_rank_programs(svr);
    svr.Post("/accounts/review/(.+)", &review_accounts);
    register_reconcile_deliveries(svr);
    svr.Post("/promotions/review/(.+)", &review_promotions);
    register_reserve_articles(svr);
    svr.Post("/leases/summarize", &summarize_leases);
    svr.Post("/vendors/approve", &approve_vendors);
    register_show_deposits(svr);
    register_update_kits(svr);
    register_batch_channels(svr);
    svr.Post("/ratings/reconcile", &reconcile_ratings);
    register_lock_benefits(svr);
    svr.Post("/purchases/create", &create_purchases);
    register_settle_subscriptions(svr);
    register_list_transfers(svr);
    register_approve_products(svr);
    svr.Post("/vehicles/reopen", &reopen_vehicles);
    register_archive_leases(svr);
    svr.Post("/trainings/batch", &batch_trainings);
    register_reschedule_vouchers(svr);
    svr.Post("/channels/plan", &plan_channels);
    svr.Post("/assets/reopen", &reopen_assets);
    register_lock_purchases(svr);
    register_detail_devices(svr);
    register_approve_forecasts(svr);
    register_plan_credits(svr);
    register_extend_categories(svr);
    register_submit_budgets(svr);
    svr.Post("/pledges/approve", &approve_pledges);
    svr.Post("/articles/create", &create_articles);
    svr.Post("/refunds/price", &price_refunds);
    register_resume_registrations(svr);
    register_cancel_invoices(svr);
    svr.Post("/donations/submit", &submit_donations);
    svr.Post("/kits/settle", &settle_kits);
    svr.Post("/addresses/hold", &hold_addresses);
    svr.Post("/collections/pin", &pin_collections);
    register_list_trips(svr);
    register_activate_carriers(svr);
    register_track_lots(svr);
    register_split_pledges(svr);
    svr.Post("/payments/split", &split_payments);
    svr.Post("/prices/pin", &pin_prices);
    svr.Post("/venues/reopen", &reopen_venues);
    svr.Post("/surveys/reschedule", &reschedule_surveys);
    svr.Post("/vouchers/publish", &publish_vouchers);
    register_resume_units(svr);
    svr.Post("/programs/track", &track_programs);
    svr.Post("/workorders/restore", &restore_workorders);
    svr.Post("/contacts/split", &split_contacts);
    register_plan_subscriptions(svr);
    register_lock_prices(svr);
    register_pin_inspections(svr);
    register_pin_courses(svr);
    svr.Post("/inspections/rank", &rank_inspections);
    svr.Post("/plans/batch", &batch_plans);
    register_unlock_prices(svr);
    register_resume_tours(svr);
    svr.Post("/tasks/reserve", &reserve_tasks);
    svr.Post("/visits/activate", &activate_visits);
    register_reopen_tickets(svr);
    register_rate_departments(svr);
    svr.Post("/rentals/pause", &pause_rentals);
    register_rank_segments(svr);
    svr.Post("/vouchers/show", &show_vouchers);
    register_settle_periods(svr);
    register_approve_timesheets(svr);
    svr.Post("/lessons/summarize", &summarize_lessons);
    register_batch_memberships(svr);
    register_list_prescriptions(svr);
    register_rate_tours(svr);
    svr.Post("/guests/create", &create_guests);
    svr.Post("/assets/detail", &detail_assets);
    svr.Post("/partners/duplicate", &duplicate_partners);
    svr.Post("/registrations/duplicate", &duplicate_registrations);
    svr.Post("/courses/rate", &rate_courses);
    register_confirm_timesheets(svr);
    register_batch_budgets(svr);
    register_transfer_rentals(svr);
    register_approve_assets(svr);
    register_archive_quotes(svr);
    svr.Post("/appointments/close", &close_appointments);
    register_reconcile_pickups(svr);
    svr.Post("/events/summarize", &summarize_events);
    svr.Post("/proposals/reconcile", &reconcile_proposals);
    svr.Post("/warehouses/archive", &archive_warehouses);
    svr.Post("/listings/show", &show_listings);
    register_batch_accounts(svr);
    svr.Post("/donations/batch", &batch_donations);
    register_show_projects(svr);
    register_rank_batches(svr);
    svr.Post("/vendors/publish", &publish_vendors);
    svr.Post("/forecasts/price", &price_forecasts);
    svr.Post("/purchases/estimate", &estimate_purchases);
    svr.Post("/discounts/plan", &plan_discounts);
    register_reconcile_subscriptions(svr);
    svr.Post("/articles/reschedule", &reschedule_articles);
    register_review_rosters(svr);
    svr.Post("/pledges/cancel", &cancel_pledges);
    register_reopen_devices(svr);
    register_merge_reservations(svr);
    svr.Post("/loans/suspend", &suspend_loans);
    svr.Post("/proposals/batch", &batch_proposals);
    register_resume_shipments(svr);
    svr.Post("/articles/cancel", &cancel_articles);
    svr.Post("/surveys/price", &price_surveys);
    svr.Post("/ratings/duplicate", &duplicate_ratings);
    svr.Post("/memberships/pin", &pin_memberships);
    register_transfer_seasons(svr);
    svr.Post("/balances/transfer/(.+)", &transfer_balances);
    svr.Post("/tickets/prioritize", &prioritize_tickets);
    svr.Post("/prices/transfer", &transfer_prices);
    svr.Post("/teams/suspend", &suspend_teams);
    register_confirm_kits(svr);
    svr.Post("/warranties/hold", &hold_warranties);
    register_reschedule_shifts(svr);
    register_estimate_invoices(svr);
    register_schedule_visits(svr);
    svr.Post("/carriers/reassign", &reassign_carriers);
    register_transfer_bookings(svr);
    register_settle_inspections(svr);
    svr.Post("/invoices/activate", &activate_invoices);
    register_unlock_parcels(svr);
    svr.Post("/budgets/confirm", &confirm_budgets);
    register_confirm_proposals(svr);
    svr.Post("/periods/split", &split_periods);
    svr.Post("/channels/update", &update_channels);
    register_finalize_loans(svr);
    svr.Post("/lots/detail", &detail_lots);
    svr.Post("/lessons/rank", &rank_lessons);
    svr.Post("/claims/pause", &pause_claims);
    svr.Post("/coupons/archive", &archive_coupons);
    svr.Post("/clinics/cancel", &cancel_clinics);
    svr.Post("/transfers/close", &close_transfers);
    svr.Post("/appointments/plan", &plan_appointments);
    register_list_promotions(svr);
    register_resume_reviews(svr);
    register_track_prescriptions(svr);
    svr.Post("/balances/estimate", &estimate_balances);
    svr.Post("/menus/unlock", &unlock_menus);
    register_activate_products(svr);
    svr.Post("/grants/rate", &rate_grants);
    svr.Post("/timesheets/reopen", &reopen_timesheets);
    svr.Post("/trips/submit", &submit_trips);
    register_reopen_installments(svr);
    svr.Post("/workorders/pin", &pin_workorders);
    register_review_facilities(svr);
    svr.Post("/installments/assign/(.+)", &assign_installments);
    svr.Post("/articles/split", &split_articles);
    svr.Post("/patients/split", &split_patients);
    register_tally_warehouses(svr);
    register_lock_addresses(svr);
    svr.Post("/projects/pin", &pin_projects);
    svr.Post("/payments/confirm", &confirm_payments);
    register_split_listings(svr);
    svr.Post("/inspections/assign", &assign_inspections);
    register_track_invoices(svr);
    register_split_suppliers(svr);
    svr.Post("/enrollments/suspend", &suspend_enrollments);
    register_reopen_lessons(svr);
    svr.Post("/guests/hold/(.+)", &hold_guests);
    svr.Post("/kits/reopen", &reopen_kits);
    svr.Post("/payouts/pause", &pause_payouts);
    register_summarize_appointments(svr);
    register_review_carriers(svr);
    register_show_badges(svr);
    svr.Post("/suppliers/lock", &lock_suppliers);
    register_prioritize_estimates(svr);
    register_restore_discounts(svr);
    svr.Post("/balances/reschedule", &reschedule_balances);
    register_reschedule_tasks(svr);
    svr.Post("/tenants/create", &create_tenants);
    svr.Post("/guests/settle", &settle_guests);
    register_list_deliveries(svr);
    svr.Post("/coupons/reassign", &reassign_coupons);
    svr.Post("/seasons/track", &track_seasons);
    register_finalize_invoices(svr);
    register_approve_agreements(svr);
    svr.Post("/deliveries/show", &show_deliveries);
    register_create_vendors(svr);
    register_show_branches(svr);
    svr.Post("/grants/resume", &resume_grants);
    register_approve_facilities(svr);
    register_rate_categories(svr);
    svr.Post("/deliveries/suspend", &suspend_deliveries);
    register_hold_rentals(svr);
    svr.Post("/expenses/submit", &submit_expenses);
    svr.Post("/badges/cancel", &cancel_badges);
    svr.Post("/budgets/list", &list_budgets);
    register_review_itineraries(svr);
    svr.Post("/events/confirm/(.+)", &confirm_events);
    svr.Post("/warehouses/reassign", &reassign_warehouses);
    register_update_surveys(svr);
    svr.Post("/refunds/reassign", &reassign_refunds);
    register_cancel_stores(svr);
    register_pin_rewards(svr);
    register_split_vendors(svr);
    svr.Post("/enrollments/submit", &submit_enrollments);
    register_list_ratings(svr);
    register_reopen_registrations(svr);
    register_archive_vouchers(svr);
    svr.Post("/courses/close", &close_courses);
    register_close_batches(svr);
    svr.Post("/leases/confirm", &confirm_leases);
    register_reopen_badges(svr);
    register_cancel_returns(svr);
    register_notify_dispatches(svr);
    svr.Post("/surveys/close", &close_surveys);
    svr.Post("/wishlists/reserve", &reserve_wishlists);
    register_duplicate_kits(svr);
    register_extend_subscriptions(svr);
    register_archive_allocations(svr);
    register_transfer_itineraries(svr);
    register_prioritize_products(svr);
    register_submit_devices(svr);
    register_finalize_terms(svr);
    svr.Post("/teams/update", &update_teams);
    svr.Post("/parcels/archive", &archive_parcels);
    svr.Post("/reservations/restore", &restore_reservations);
    svr.Post("/inspections/close", &close_inspections);
    svr.Post("/deliveries/rank", &rank_deliveries);
    svr.Post("/collections/archive", &archive_collections);
    register_update_warehouses(svr);
    svr.Post("/discounts/reschedule", &reschedule_discounts);
    register_reopen_donations(svr);
    svr.Post("/registrations/plan", &plan_registrations);
    register_track_units(svr);
    svr.Post("/bookings/pin", &pin_bookings);
    svr.Post("/workorders/tally", &tally_workorders);
    svr.Post("/expenses/transfer", &transfer_expenses);
    register_submit_rentals(svr);
    svr.Post("/locations/cancel", &cancel_locations);
    svr.Post("/carts/review", &review_carts);
    register_lock_lessons(svr);
    register_track_credits(svr);
    register_create_events(svr);
    svr.Post("/coupons/reserve", &reserve_coupons);
    register_reassign_orders(svr);
    register_approve_contacts(svr);
    svr.Post("/coupons/activate", &activate_coupons);
    svr.Post("/forecasts/pause", &pause_forecasts);
    register_reopen_tours(svr);
    register_transfer_categories(svr);
    register_extend_bids(svr);
    svr.Post("/tenants/close", &close_tenants);
    svr.Post("/contacts/merge", &merge_contacts);
    register_detail_fleets(svr);
    register_reopen_trips(svr);
    svr.Post("/carts/plan", &plan_carts);
    svr.Post("/jobs/schedule", &schedule_jobs);
    svr.Post("/positions/rank", &rank_positions);
    register_settle_menus(svr);
    register_price_facilities(svr);
    svr.Post("/purchases/activate", &activate_purchases);
    svr.Post("/lots/archive", &archive_lots);
    register_resume_programs(svr);
    register_rank_returns(svr);
    register_notify_trips(svr);
    svr.Post("/accounts/track", &track_accounts);
    register_lock_batches(svr);
    svr.Post("/coupons/finalize/(.+)", &finalize_coupons);
    register_unlock_pledges(svr);
    register_notify_warehouses(svr);
    svr.Post("/menus/reopen", &reopen_menus);
    register_price_menus(svr);
    register_duplicate_suppliers(svr);
    svr.Post("/bids/price", &price_bids);
    svr.Post("/prescriptions/reschedule", &reschedule_prescriptions);
    register_reschedule_warehouses(svr);
    svr.Post("/inspections/reassign", &reassign_inspections);
    register_plan_deliveries(svr);
    register_extend_payouts(svr);
    register_merge_visits(svr);
    svr.Post("/segments/pause", &pause_segments);
    register_track_portfolios(svr);
    register_pause_projects(svr);
    register_activate_plans(svr);
    register_rank_packages(svr);
    register_confirm_segments(svr);
    register_show_bids(svr);
    register_finalize_badges(svr);
    register_assign_rewards(svr);
    svr.Post("/partners/create", &create_partners);
    svr.Post("/shipments/summarize", &summarize_shipments);
    register_restore_jobs(svr);
    register_approve_courses(svr);
    svr.Post("/refunds/batch", &batch_refunds);
    svr.Post("/warranties/list", &list_warranties);
    register_price_collections(svr);
    register_submit_carts(svr);
    svr.Post("/workorders/transfer", &transfer_workorders);
    register_create_units(svr);
    register_archive_plans(svr);
    register_reschedule_listings(svr);
    svr.Post("/prescriptions/extend", &extend_prescriptions);
    register_archive_contracts(svr);
    register_review_estimates(svr);
    register_activate_quotes(svr);
    register_estimate_visits(svr);
    svr.Post("/timesheets/settle/(.+)", &settle_timesheets);
    register_reserve_tours(svr);
    register_list_contracts(svr);
    register_rate_fulfillments(svr);
    register_archive_carts(svr);
    svr.Post("/loans/price", &price_loans);
    svr.Post("/fleets/list", &list_fleets);
    svr.Post("/packages/plan", &plan_packages);
    register_publish_categories(svr);
    register_finalize_units(svr);
    svr.Post("/discounts/cancel", &cancel_discounts);
    register_activate_packages(svr);
    svr.Post("/collections/update", &update_collections);
    register_archive_shifts(svr);
    register_pause_subscriptions(svr);
    register_finalize_reviews(svr);
    svr.Post("/tickets/batch", &batch_tickets);
    svr.Post("/vehicles/settle", &settle_vehicles);
    register_track_patients(svr);
    register_confirm_warehouses(svr);
    svr.Post("/proposals/pause", &pause_proposals);
    svr.Post("/inspections/cancel", &cancel_inspections);
    svr.Post("/positions/notify", &notify_positions);
}
