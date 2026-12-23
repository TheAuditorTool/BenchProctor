#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

void reopen_discounts(const httplib::Request &, httplib::Response &);
void cancel_packages(const httplib::Request &, httplib::Response &);
void register_list_payouts(httplib::Server &);
void register_archive_tickets(httplib::Server &);
void rank_courses(const httplib::Request &, httplib::Response &);
void tally_fulfillments(const httplib::Request &, httplib::Response &);
void register_duplicate_budgets(httplib::Server &);
void notify_badges(const httplib::Request &, httplib::Response &);
void register_cancel_invoices(httplib::Server &);
void archive_coupons(const httplib::Request &, httplib::Response &);
void register_reopen_terms(httplib::Server &);
void approve_shifts(const httplib::Request &, httplib::Response &);
void hold_carts(const httplib::Request &, httplib::Response &);
void register_schedule_contacts(httplib::Server &);
void cancel_contracts(const httplib::Request &, httplib::Response &);
void merge_milestones(const httplib::Request &, httplib::Response &);
void prioritize_vendors(const httplib::Request &, httplib::Response &);
struct RescheduleTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_portfolios(const httplib::Request &, httplib::Response &);
void review_warranties(const httplib::Request &, httplib::Response &);
struct LockInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_shifts(const httplib::Request &, httplib::Response &);
struct RescheduleBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_grants(httplib::Server &);
void tally_seasons(const httplib::Request &, httplib::Response &);
struct ListTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_proposals(const httplib::Request &, httplib::Response &);
void register_schedule_categories(httplib::Server &);
void pin_rosters(const httplib::Request &, httplib::Response &);
void estimate_grants(const httplib::Request &, httplib::Response &);
struct DetailArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_patients(const httplib::Request &, httplib::Response &);
void update_visits(const httplib::Request &, httplib::Response &);
void plan_credits(const httplib::Request &, httplib::Response &);
struct RankExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_invoices(const httplib::Request &, httplib::Response &);
struct TransferDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_tickets(const httplib::Request &, httplib::Response &);
void register_duplicate_grants(httplib::Server &);
struct NotifyWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_departments(const httplib::Request &, httplib::Response &);
void prioritize_products(const httplib::Request &, httplib::Response &);
void show_agreements(const httplib::Request &, httplib::Response &);
void reconcile_subscriptions(const httplib::Request &, httplib::Response &);
void list_credits(const httplib::Request &, httplib::Response &);
struct SummarizeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_inspections(const httplib::Request &, httplib::Response &);
void show_memberships(const httplib::Request &, httplib::Response &);
void close_refunds(const httplib::Request &, httplib::Response &);
void register_detail_ratings(httplib::Server &);
struct RateDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_seasons(const httplib::Request &, httplib::Response &);
void reopen_addresses(const httplib::Request &, httplib::Response &);
struct FinalizeTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_receipts(const httplib::Request &, httplib::Response &);
void plan_campaigns(const httplib::Request &, httplib::Response &);
void hold_batches(const httplib::Request &, httplib::Response &);
void submit_customers(const httplib::Request &, httplib::Response &);
void reschedule_fulfillments(const httplib::Request &, httplib::Response &);
void reopen_inspections(const httplib::Request &, httplib::Response &);
void batch_departments(const httplib::Request &, httplib::Response &);
void show_contacts(const httplib::Request &, httplib::Response &);
struct SettleAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_agreements(httplib::Server &);
struct DuplicateListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_bookings(const httplib::Request &, httplib::Response &);
void approve_facilities(const httplib::Request &, httplib::Response &);
void register_track_registrations(httplib::Server &);
struct PauseExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reopen_packages(httplib::Server &);
struct RestoreCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivatePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_receipts(const httplib::Request &, httplib::Response &);
void tally_terms(const httplib::Request &, httplib::Response &);
void activate_lots(const httplib::Request &, httplib::Response &);
void update_subscriptions(const httplib::Request &, httplib::Response &);
void rank_vendors(const httplib::Request &, httplib::Response &);
void batch_leads(const httplib::Request &, httplib::Response &);
struct ShowAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PrioritizeDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_jobs(httplib::Server &);
void show_rosters(const httplib::Request &, httplib::Response &);
void reopen_forecasts(const httplib::Request &, httplib::Response &);
struct ArchiveTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_grants(const httplib::Request &, httplib::Response &);
void register_price_addresses(httplib::Server &);
void reassign_vendors(const httplib::Request &, httplib::Response &);
void register_suspend_guests(httplib::Server &);
struct DetailPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_assets(httplib::Server &);
void register_settle_drivers(httplib::Server &);
void submit_orders(const httplib::Request &, httplib::Response &);
void rate_menus(const httplib::Request &, httplib::Response &);
struct PriceGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_receipts(const httplib::Request &, httplib::Response &);
void register_merge_branches(httplib::Server &);
void register_summarize_bookings(httplib::Server &);
struct SuspendUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_addresses(const httplib::Request &, httplib::Response &);
void register_archive_clinics(httplib::Server &);
void pause_programs(const httplib::Request &, httplib::Response &);
void duplicate_articles(const httplib::Request &, httplib::Response &);
void summarize_payouts(const httplib::Request &, httplib::Response &);
void register_rate_leads(httplib::Server &);
void reschedule_donations(const httplib::Request &, httplib::Response &);
void track_ratings(const httplib::Request &, httplib::Response &);
void confirm_purchases(const httplib::Request &, httplib::Response &);
void unlock_wishlists(const httplib::Request &, httplib::Response &);
void register_approve_periods(httplib::Server &);
struct SettleClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_orders(const httplib::Request &, httplib::Response &);
void unlock_shipments(const httplib::Request &, httplib::Response &);
void submit_deliveries(const httplib::Request &, httplib::Response &);
struct HoldPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_bookings(httplib::Server &);
void rank_promotions(const httplib::Request &, httplib::Response &);
void register_duplicate_contracts(httplib::Server &);
struct ActivateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_clinics(const httplib::Request &, httplib::Response &);
struct PrioritizeDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_categories(const httplib::Request &, httplib::Response &);
struct ReconcileCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_jobs(const httplib::Request &, httplib::Response &);
void publish_allocations(const httplib::Request &, httplib::Response &);
void register_transfer_tasks(httplib::Server &);
void register_hold_rosters(httplib::Server &);
void update_seasons(const httplib::Request &, httplib::Response &);
struct ClosePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_units(const httplib::Request &, httplib::Response &);
void batch_discounts(const httplib::Request &, httplib::Response &);
void register_rate_collections(httplib::Server &);
void register_duplicate_visits(httplib::Server &);
void resume_estimates(const httplib::Request &, httplib::Response &);
void merge_transfers(const httplib::Request &, httplib::Response &);
void reconcile_itineraries(const httplib::Request &, httplib::Response &);
void register_activate_bids(httplib::Server &);
void register_schedule_devices(httplib::Server &);
void register_cancel_campaigns(httplib::Server &);
void register_approve_rewards(httplib::Server &);
struct TrackPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_registrations(httplib::Server &);
struct SplitAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivateParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_contacts(const httplib::Request &, httplib::Response &);
void estimate_pickups(const httplib::Request &, httplib::Response &);
struct SuspendRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_clinics(const httplib::Request &, httplib::Response &);
void resume_leases(const httplib::Request &, httplib::Response &);
struct RestoreWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_refunds(const httplib::Request &, httplib::Response &);
void assign_products(const httplib::Request &, httplib::Response &);
void finalize_pledges(const httplib::Request &, httplib::Response &);
void register_confirm_balances(httplib::Server &);
void register_summarize_tasks(httplib::Server &);
struct ReconcileCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_venues(const httplib::Request &, httplib::Response &);
void settle_bookings(const httplib::Request &, httplib::Response &);
void review_shipments(const httplib::Request &, httplib::Response &);
void prioritize_grants(const httplib::Request &, httplib::Response &);
void list_customers(const httplib::Request &, httplib::Response &);
void confirm_addresses(const httplib::Request &, httplib::Response &);
struct DuplicateTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_benefits(const httplib::Request &, httplib::Response &);
void lock_quotes(const httplib::Request &, httplib::Response &);
void pin_forecasts(const httplib::Request &, httplib::Response &);
struct SubmitWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_periods(httplib::Server &);
struct PublishMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_contracts(const httplib::Request &, httplib::Response &);
void register_rate_budgets(httplib::Server &);
void estimate_warehouses(const httplib::Request &, httplib::Response &);
void register_confirm_trainings(httplib::Server &);
void track_shifts(const httplib::Request &, httplib::Response &);
struct SettleDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_jobs(const httplib::Request &, httplib::Response &);
struct SplitSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DuplicateCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_terms(httplib::Server &);
struct UpdatePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_leases(const httplib::Request &, httplib::Response &);
void register_tally_grants(httplib::Server &);
void register_reconcile_stores(httplib::Server &);
void suspend_partners(const httplib::Request &, httplib::Response &);
void register_resume_vouchers(httplib::Server &);
void approve_products(const httplib::Request &, httplib::Response &);
void tally_kits(const httplib::Request &, httplib::Response &);
void settle_expenses(const httplib::Request &, httplib::Response &);
void rank_balances(const httplib::Request &, httplib::Response &);
void list_estimates(const httplib::Request &, httplib::Response &);
struct DetailDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_badges(httplib::Server &);
void publish_campaigns(const httplib::Request &, httplib::Response &);
struct ReviewBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_clinics(const httplib::Request &, httplib::Response &);
void register_submit_courses(httplib::Server &);
void unlock_vouchers(const httplib::Request &, httplib::Response &);
void register_rank_seasons(httplib::Server &);
void create_products(const httplib::Request &, httplib::Response &);
void submit_loans(const httplib::Request &, httplib::Response &);
void reschedule_coupons(const httplib::Request &, httplib::Response &);
struct SettleMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_leads(const httplib::Request &, httplib::Response &);
void reserve_purchases(const httplib::Request &, httplib::Response &);
void register_plan_customers(httplib::Server &);
void register_publish_memberships(httplib::Server &);
void reserve_lessons(const httplib::Request &, httplib::Response &);
struct SplitCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_partners(const httplib::Request &, httplib::Response &);
void track_credits(const httplib::Request &, httplib::Response &);
void tally_packages(const httplib::Request &, httplib::Response &);
void restore_units(const httplib::Request &, httplib::Response &);
void rate_rosters(const httplib::Request &, httplib::Response &);
struct BatchUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_campaigns(const httplib::Request &, httplib::Response &);
struct HoldTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_subscriptions(const httplib::Request &, httplib::Response &);
void approve_inspections(const httplib::Request &, httplib::Response &);
struct DetailClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_expenses(const httplib::Request &, httplib::Response &);
void plan_jobs(const httplib::Request &, httplib::Response &);
void list_payments(const httplib::Request &, httplib::Response &);
void list_claims(const httplib::Request &, httplib::Response &);
void reserve_locations(const httplib::Request &, httplib::Response &);
struct SplitPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_agreements(httplib::Server &);
void register_detail_tasks(httplib::Server &);
void reassign_bookings(const httplib::Request &, httplib::Response &);
void register_schedule_fleets(httplib::Server &);
void register_tally_deposits(httplib::Server &);
void create_inspections(const httplib::Request &, httplib::Response &);
struct BatchLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_courses(const httplib::Request &, httplib::Response &);
void transfer_accounts(const httplib::Request &, httplib::Response &);
void submit_seasons(const httplib::Request &, httplib::Response &);
void rank_lots(const httplib::Request &, httplib::Response &);
struct ConfirmOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_allocations(httplib::Server &);
struct FinalizeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_purchases(const httplib::Request &, httplib::Response &);
struct PublishPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_reservations(const httplib::Request &, httplib::Response &);
void review_fulfillments(const httplib::Request &, httplib::Response &);
void register_confirm_shipments(httplib::Server &);
void reopen_campaigns(const httplib::Request &, httplib::Response &);
void transfer_wishlists(const httplib::Request &, httplib::Response &);
void register_cancel_loans(httplib::Server &);
void confirm_budgets(const httplib::Request &, httplib::Response &);
void plan_lots(const httplib::Request &, httplib::Response &);
struct ConfirmAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_purchases(const httplib::Request &, httplib::Response &);
void merge_reservations(const httplib::Request &, httplib::Response &);
void register_hold_deliveries(httplib::Server &);
struct UpdateFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_registrations(const httplib::Request &, httplib::Response &);
void register_reschedule_ratings(httplib::Server &);
void unlock_reservations(const httplib::Request &, httplib::Response &);
struct RankKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_parcels(const httplib::Request &, httplib::Response &);
void confirm_devices(const httplib::Request &, httplib::Response &);
void approve_departments(const httplib::Request &, httplib::Response &);
void review_tickets(const httplib::Request &, httplib::Response &);
void restore_enrollments(const httplib::Request &, httplib::Response &);
void reschedule_menus(const httplib::Request &, httplib::Response &);
struct FinalizeLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_summarize_partners(httplib::Server &);
void activate_locations(const httplib::Request &, httplib::Response &);
void update_vendors(const httplib::Request &, httplib::Response &);
void batch_tenants(const httplib::Request &, httplib::Response &);
void estimate_transfers(const httplib::Request &, httplib::Response &);
void update_inspections(const httplib::Request &, httplib::Response &);
void register_suspend_listings(httplib::Server &);
void price_milestones(const httplib::Request &, httplib::Response &);
void tally_trainings(const httplib::Request &, httplib::Response &);
struct BatchDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_batches(const httplib::Request &, httplib::Response &);
void merge_units(const httplib::Request &, httplib::Response &);
void lock_shipments(const httplib::Request &, httplib::Response &);
struct PauseSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_trainings(const httplib::Request &, httplib::Response &);
struct SplitReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_portfolios(const httplib::Request &, httplib::Response &);
void create_payouts(const httplib::Request &, httplib::Response &);
void register_assign_departments(httplib::Server &);
struct RateVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_suspend_transfers(httplib::Server &);
struct ActivateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_plans(const httplib::Request &, httplib::Response &);
void split_terms(const httplib::Request &, httplib::Response &);
void summarize_customers(const httplib::Request &, httplib::Response &);
void register_activate_units(httplib::Server &);
void hold_rentals(const httplib::Request &, httplib::Response &);
void register_notify_invoices(httplib::Server &);
void list_dispatches(const httplib::Request &, httplib::Response &);
void assign_enrollments(const httplib::Request &, httplib::Response &);
struct EstimateGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_quotes(const httplib::Request &, httplib::Response &);
struct ReconcileBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_surveys(httplib::Server &);
void split_tickets(const httplib::Request &, httplib::Response &);
void price_quotes(const httplib::Request &, httplib::Response &);
struct FinalizeMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_drivers(const httplib::Request &, httplib::Response &);
void register_confirm_enrollments(httplib::Server &);
void plan_reviews(const httplib::Request &, httplib::Response &);
void update_prescriptions(const httplib::Request &, httplib::Response &);
struct PrioritizePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_kits(const httplib::Request &, httplib::Response &);
void hold_grants(const httplib::Request &, httplib::Response &);
void register_reassign_products(httplib::Server &);
void list_addresses(const httplib::Request &, httplib::Response &);
void register_reschedule_courses(httplib::Server &);
void lock_credits(const httplib::Request &, httplib::Response &);
struct RescheduleProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_forecasts(const httplib::Request &, httplib::Response &);
void rank_credits(const httplib::Request &, httplib::Response &);
void register_pin_addresses(httplib::Server &);
void settle_warehouses(const httplib::Request &, httplib::Response &);
void price_coupons(const httplib::Request &, httplib::Response &);
void close_rentals(const httplib::Request &, httplib::Response &);
void settle_plans(const httplib::Request &, httplib::Response &);
void register_activate_rewards(httplib::Server &);
void lock_bids(const httplib::Request &, httplib::Response &);
void register_resume_coupons(httplib::Server &);
void pin_quotes(const httplib::Request &, httplib::Response &);
void review_subscriptions(const httplib::Request &, httplib::Response &);
void reserve_proposals(const httplib::Request &, httplib::Response &);
void review_listings(const httplib::Request &, httplib::Response &);
void register_restore_registrations(httplib::Server &);
void restore_reviews(const httplib::Request &, httplib::Response &);
void batch_events(const httplib::Request &, httplib::Response &);
struct SuspendFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_credits(const httplib::Request &, httplib::Response &);
void register_pause_devices(httplib::Server &);
void price_claims(const httplib::Request &, httplib::Response &);
struct ReconcileSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_branches(const httplib::Request &, httplib::Response &);
void register_merge_leads(httplib::Server &);
struct ExtendCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_prices(const httplib::Request &, httplib::Response &);
void register_assign_lessons(httplib::Server &);
struct TransferChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_rentals(const httplib::Request &, httplib::Response &);
void restore_leases(const httplib::Request &, httplib::Response &);
void register_rate_subscriptions(httplib::Server &);
struct ReopenVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_menus(const httplib::Request &, httplib::Response &);
void hold_facilities(const httplib::Request &, httplib::Response &);
void register_reserve_shipments(httplib::Server &);
void merge_loans(const httplib::Request &, httplib::Response &);
void rank_subscriptions(const httplib::Request &, httplib::Response &);
struct TrackWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_installments(const httplib::Request &, httplib::Response &);
void extend_fulfillments(const httplib::Request &, httplib::Response &);
void publish_budgets(const httplib::Request &, httplib::Response &);
void publish_tenants(const httplib::Request &, httplib::Response &);
void close_trips(const httplib::Request &, httplib::Response &);
void restore_categories(const httplib::Request &, httplib::Response &);
void register_activate_inspections(httplib::Server &);
void pin_facilities(const httplib::Request &, httplib::Response &);
struct AssignClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_leads(httplib::Server &);
void register_update_discounts(httplib::Server &);
void register_archive_accounts(httplib::Server &);
void unlock_campaigns(const httplib::Request &, httplib::Response &);
struct LockSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_periods(httplib::Server &);
void register_reschedule_deliveries(httplib::Server &);
void extend_discounts(const httplib::Request &, httplib::Response &);
struct CancelShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_invoices(httplib::Server &);
void extend_memberships(const httplib::Request &, httplib::Response &);
struct TransferDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_itineraries(httplib::Server &);
struct RankLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_schedule_campaigns(httplib::Server &);
struct EstimateEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_reservations(const httplib::Request &, httplib::Response &);
void merge_contacts(const httplib::Request &, httplib::Response &);
void resume_guests(const httplib::Request &, httplib::Response &);
void rank_rosters(const httplib::Request &, httplib::Response &);
void register_split_agreements(httplib::Server &);
void update_packages(const httplib::Request &, httplib::Response &);
struct NotifyParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_carts(httplib::Server &);
void estimate_inspections(const httplib::Request &, httplib::Response &);
void register_tally_events(httplib::Server &);
struct CreateEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_lessons(httplib::Server &);
struct PauseTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_donations(httplib::Server &);
void register_restore_bookings(httplib::Server &);
void merge_donations(const httplib::Request &, httplib::Response &);
struct PriceTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_segments(const httplib::Request &, httplib::Response &);
struct PublishPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_prices(const httplib::Request &, httplib::Response &);
void reserve_grants(const httplib::Request &, httplib::Response &);
struct ActivateDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_donations(const httplib::Request &, httplib::Response &);
void reassign_receipts(const httplib::Request &, httplib::Response &);
void register_estimate_itineraries(httplib::Server &);
void reschedule_carts(const httplib::Request &, httplib::Response &);
void archive_rewards(const httplib::Request &, httplib::Response &);
void activate_discounts(const httplib::Request &, httplib::Response &);
void rank_campaigns(const httplib::Request &, httplib::Response &);
void close_reservations(const httplib::Request &, httplib::Response &);
void register_confirm_invoices(httplib::Server &);
void notify_rentals(const httplib::Request &, httplib::Response &);
void register_show_discounts(httplib::Server &);
void suspend_devices(const httplib::Request &, httplib::Response &);
void batch_balances(const httplib::Request &, httplib::Response &);
struct TallyMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_receipts(const httplib::Request &, httplib::Response &);
void summarize_segments(const httplib::Request &, httplib::Response &);
struct LockOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_guests(httplib::Server &);
void summarize_timesheets(const httplib::Request &, httplib::Response &);
void register_duplicate_subscriptions(httplib::Server &);
void duplicate_lessons(const httplib::Request &, httplib::Response &);
void register_split_events(httplib::Server &);
void reassign_assets(const httplib::Request &, httplib::Response &);
void restore_listings(const httplib::Request &, httplib::Response &);
void hold_loans(const httplib::Request &, httplib::Response &);
struct SummarizeTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_rewards(const httplib::Request &, httplib::Response &);
void reserve_suppliers(const httplib::Request &, httplib::Response &);
struct BatchOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_devices(const httplib::Request &, httplib::Response &);
void approve_badges(const httplib::Request &, httplib::Response &);
struct ScheduleAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_plans(const httplib::Request &, httplib::Response &);
void schedule_vehicles(const httplib::Request &, httplib::Response &);
struct ShowLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RateWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PrioritizeStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_grants(const httplib::Request &, httplib::Response &);
struct NotifyListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_vouchers(httplib::Server &);
struct ShowLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_collections(const httplib::Request &, httplib::Response &);
void settle_timesheets(const httplib::Request &, httplib::Response &);
void reopen_appointments(const httplib::Request &, httplib::Response &);
void activate_prescriptions(const httplib::Request &, httplib::Response &);
void assign_facilities(const httplib::Request &, httplib::Response &);
void publish_products(const httplib::Request &, httplib::Response &);
struct SplitShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_prices(const httplib::Request &, httplib::Response &);
void register_plan_stores(httplib::Server &);
void create_events(const httplib::Request &, httplib::Response &);
void register_extend_rentals(httplib::Server &);
void assign_bids(const httplib::Request &, httplib::Response &);
void register_detail_orders(httplib::Server &);
struct ApproveClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_portfolios(const httplib::Request &, httplib::Response &);
void notify_tickets(const httplib::Request &, httplib::Response &);
void pin_accounts(const httplib::Request &, httplib::Response &);
void register_list_jobs(httplib::Server &);
void publish_accounts(const httplib::Request &, httplib::Response &);
void cancel_listings(const httplib::Request &, httplib::Response &);
void register_split_coupons(httplib::Server &);
void pin_stores(const httplib::Request &, httplib::Response &);
void restore_customers(const httplib::Request &, httplib::Response &);
struct TransferStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_departments(const httplib::Request &, httplib::Response &);
struct ExtendExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_drivers(const httplib::Request &, httplib::Response &);
void register_restore_partners(httplib::Server &);
void register_settle_patients(httplib::Server &);
void publish_orders(const httplib::Request &, httplib::Response &);
void split_receipts(const httplib::Request &, httplib::Response &);
void reserve_discounts(const httplib::Request &, httplib::Response &);
void pause_campaigns(const httplib::Request &, httplib::Response &);
void reopen_units(const httplib::Request &, httplib::Response &);
void notify_itineraries(const httplib::Request &, httplib::Response &);
void lock_installments(const httplib::Request &, httplib::Response &);
void register_rank_bids(httplib::Server &);
void create_deposits(const httplib::Request &, httplib::Response &);
struct ShowShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_enrollments(const httplib::Request &, httplib::Response &);
struct ActivateMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_projects(httplib::Server &);
void schedule_guests(const httplib::Request &, httplib::Response &);
void register_schedule_expenses(httplib::Server &);
void settle_enrollments(const httplib::Request &, httplib::Response &);
struct FinalizeInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_tenants(const httplib::Request &, httplib::Response &);
struct ReconcileClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DuplicateVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_reviews(const httplib::Request &, httplib::Response &);
void activate_pickups(const httplib::Request &, httplib::Response &);
void reassign_partners(const httplib::Request &, httplib::Response &);
void register_assign_menus(httplib::Server &);
void review_campaigns(const httplib::Request &, httplib::Response &);
void settle_deliveries(const httplib::Request &, httplib::Response &);
void register_finalize_itineraries(httplib::Server &);
void duplicate_estimates(const httplib::Request &, httplib::Response &);
void close_discounts(const httplib::Request &, httplib::Response &);
void register_track_articles(httplib::Server &);
void suspend_lots(const httplib::Request &, httplib::Response &);
void cancel_budgets(const httplib::Request &, httplib::Response &);
void register_summarize_shipments(httplib::Server &);
void unlock_portfolios(const httplib::Request &, httplib::Response &);
void duplicate_devices(const httplib::Request &, httplib::Response &);
struct PinCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_bookings(const httplib::Request &, httplib::Response &);
void register_reconcile_parcels(httplib::Server &);
void batch_grants(const httplib::Request &, httplib::Response &);
void extend_estimates(const httplib::Request &, httplib::Response &);
void register_prioritize_lessons(httplib::Server &);
void detail_tickets(const httplib::Request &, httplib::Response &);
void estimate_portfolios(const httplib::Request &, httplib::Response &);
void hold_products(const httplib::Request &, httplib::Response &);
void settle_trainings(const httplib::Request &, httplib::Response &);
void suspend_visits(const httplib::Request &, httplib::Response &);
struct ReassignForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_rosters(const httplib::Request &, httplib::Response &);
struct EstimateArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_listings(httplib::Server &);
void reconcile_workorders(const httplib::Request &, httplib::Response &);
struct ReassignProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_channels(httplib::Server &);
struct TransferTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_segments(httplib::Server &);
void archive_branches(const httplib::Request &, httplib::Response &);
void reserve_payouts(const httplib::Request &, httplib::Response &);
void rank_forecasts(const httplib::Request &, httplib::Response &);
struct ListQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_badges(const httplib::Request &, httplib::Response &);
void create_contacts(const httplib::Request &, httplib::Response &);
void reschedule_assets(const httplib::Request &, httplib::Response &);
void publish_carriers(const httplib::Request &, httplib::Response &);
void plan_prescriptions(const httplib::Request &, httplib::Response &);
void list_ratings(const httplib::Request &, httplib::Response &);
void register_submit_menus(httplib::Server &);
void transfer_carts(const httplib::Request &, httplib::Response &);
struct ShowDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ApproveQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_ratings(const httplib::Request &, httplib::Response &);
void register_cancel_jobs(httplib::Server &);
void register_restore_deposits(httplib::Server &);
void estimate_shifts(const httplib::Request &, httplib::Response &);
struct LockToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_wishlists(const httplib::Request &, httplib::Response &);
void register_schedule_facilities(httplib::Server &);
void create_warehouses(const httplib::Request &, httplib::Response &);
void register_pause_payouts(httplib::Server &);
void reassign_parcels(const httplib::Request &, httplib::Response &);
void list_trips(const httplib::Request &, httplib::Response &);
void pause_kits(const httplib::Request &, httplib::Response &);
void reopen_positions(const httplib::Request &, httplib::Response &);
void create_stores(const httplib::Request &, httplib::Response &);
void register_rate_promotions(httplib::Server &);
void register_pause_patients(httplib::Server &);
void confirm_estimates(const httplib::Request &, httplib::Response &);
void assign_projects(const httplib::Request &, httplib::Response &);
void assign_partners(const httplib::Request &, httplib::Response &);
void batch_bids(const httplib::Request &, httplib::Response &);
void finalize_ratings(const httplib::Request &, httplib::Response &);
void restore_periods(const httplib::Request &, httplib::Response &);
void register_show_carriers(httplib::Server &);
void unlock_lots(const httplib::Request &, httplib::Response &);
void register_summarize_menus(httplib::Server &);
void register_reconcile_units(httplib::Server &);
void register_duplicate_dispatches(httplib::Server &);
void register_cancel_purchases(httplib::Server &);
void register_estimate_tenants(httplib::Server &);
void track_prescriptions(const httplib::Request &, httplib::Response &);
struct MergeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_shipments(const httplib::Request &, httplib::Response &);
void reassign_ratings(const httplib::Request &, httplib::Response &);
struct PriceFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_timesheets(const httplib::Request &, httplib::Response &);
struct UnlockWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_dispatches(const httplib::Request &, httplib::Response &);
void prioritize_leases(const httplib::Request &, httplib::Response &);
struct CancelPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_branches(const httplib::Request &, httplib::Response &);
void register_finalize_plans(httplib::Server &);
void pause_registrations(const httplib::Request &, httplib::Response &);
void track_trips(const httplib::Request &, httplib::Response &);
void register_duplicate_leases(httplib::Server &);
struct RescheduleSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_leases(const httplib::Request &, httplib::Response &);
void register_rank_packages(httplib::Server &);
void reserve_itineraries(const httplib::Request &, httplib::Response &);
void merge_allocations(const httplib::Request &, httplib::Response &);
void archive_promotions(const httplib::Request &, httplib::Response &);
void pin_periods(const httplib::Request &, httplib::Response &);
struct BatchShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_purchases(httplib::Server &);
struct UpdatePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_discounts(const httplib::Request &, httplib::Response &);
struct TallyTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_campaigns(const httplib::Request &, httplib::Response &);
void transfer_projects(const httplib::Request &, httplib::Response &);
void publish_programs(const httplib::Request &, httplib::Response &);
void register_reschedule_accounts(httplib::Server &);
struct EstimateProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_warranties(const httplib::Request &, httplib::Response &);
void register_resume_prices(httplib::Server &);
struct ReopenDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_invoices(httplib::Server &);
void register_price_lessons(httplib::Server &);
void register_schedule_coupons(httplib::Server &);
void finalize_rentals(const httplib::Request &, httplib::Response &);
void merge_courses(const httplib::Request &, httplib::Response &);
void register_unlock_discounts(httplib::Server &);
void review_tours(const httplib::Request &, httplib::Response &);
void price_venues(const httplib::Request &, httplib::Response &);
void schedule_workorders(const httplib::Request &, httplib::Response &);
void approve_plans(const httplib::Request &, httplib::Response &);
void estimate_receipts(const httplib::Request &, httplib::Response &);
void reconcile_visits(const httplib::Request &, httplib::Response &);
void schedule_invoices(const httplib::Request &, httplib::Response &);
struct ReviewGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_transfers(const httplib::Request &, httplib::Response &);
struct ReopenPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PriceRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_contacts(const httplib::Request &, httplib::Response &);
void approve_deliveries(const httplib::Request &, httplib::Response &);
void reopen_shipments(const httplib::Request &, httplib::Response &);
void lock_itineraries(const httplib::Request &, httplib::Response &);
void transfer_contracts(const httplib::Request &, httplib::Response &);
void register_update_invoices(httplib::Server &);
void schedule_milestones(const httplib::Request &, httplib::Response &);
void register_settle_parcels(httplib::Server &);
void register_rate_deposits(httplib::Server &);
void register_review_contacts(httplib::Server &);
void plan_payouts(const httplib::Request &, httplib::Response &);
struct HoldShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_carts(const httplib::Request &, httplib::Response &);
void duplicate_invoices(const httplib::Request &, httplib::Response &);
void register_hold_tours(httplib::Server &);
void track_rentals(const httplib::Request &, httplib::Response &);
void assign_transfers(const httplib::Request &, httplib::Response &);
void finalize_quotes(const httplib::Request &, httplib::Response &);
void rate_events(const httplib::Request &, httplib::Response &);
struct BatchLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifySeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_suppliers(const httplib::Request &, httplib::Response &);
struct SplitItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_departments(const httplib::Request &, httplib::Response &);
void duplicate_trainings(const httplib::Request &, httplib::Response &);
void list_promotions(const httplib::Request &, httplib::Response &);
void list_clinics(const httplib::Request &, httplib::Response &);
struct DuplicateAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_campaigns(httplib::Server &);
struct LockSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_milestones(httplib::Server &);
void prioritize_registrations(const httplib::Request &, httplib::Response &);
struct MergeRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_units(const httplib::Request &, httplib::Response &);
void assign_contacts(const httplib::Request &, httplib::Response &);
void register_schedule_receipts(httplib::Server &);
void resume_accounts(const httplib::Request &, httplib::Response &);
void register_finalize_bids(httplib::Server &);
void show_devices(const httplib::Request &, httplib::Response &);
void duplicate_rewards(const httplib::Request &, httplib::Response &);
void archive_bids(const httplib::Request &, httplib::Response &);
struct ArchiveWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_vehicles(httplib::Server &);
void extend_articles(const httplib::Request &, httplib::Response &);
void settle_purchases(const httplib::Request &, httplib::Response &);
void update_contacts(const httplib::Request &, httplib::Response &);
void register_resume_campaigns(httplib::Server &);
void track_vouchers(const httplib::Request &, httplib::Response &);
void register_reassign_quotes(httplib::Server &);
void list_installments(const httplib::Request &, httplib::Response &);
void reopen_payments(const httplib::Request &, httplib::Response &);
struct UpdateRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_branches(httplib::Server &);
void reopen_invoices(const httplib::Request &, httplib::Response &);
void split_tours(const httplib::Request &, httplib::Response &);
void register_pause_leads(httplib::Server &);
void merge_vouchers(const httplib::Request &, httplib::Response &);
void split_subscriptions(const httplib::Request &, httplib::Response &);
void register_approve_tasks(httplib::Server &);
void register_merge_vendors(httplib::Server &);
void register_suspend_menus(httplib::Server &);
void register_review_rosters(httplib::Server &);
void restore_proposals(const httplib::Request &, httplib::Response &);
void schedule_lots(const httplib::Request &, httplib::Response &);
struct SplitBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_receipts(httplib::Server &);
void register_rate_registrations(httplib::Server &);
struct ApproveDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DuplicateTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_refunds(httplib::Server &);
struct CancelPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_subscriptions(httplib::Server &);
void register_pause_vouchers(httplib::Server &);
struct TransferTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_pledges(const httplib::Request &, httplib::Response &);
void review_teams(const httplib::Request &, httplib::Response &);
struct DetailClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_deliveries(const httplib::Request &, httplib::Response &);
void resume_subscriptions(const httplib::Request &, httplib::Response &);
void register_split_jobs(httplib::Server &);
void split_locations(const httplib::Request &, httplib::Response &);
void reopen_returns(const httplib::Request &, httplib::Response &);
void suspend_subscriptions(const httplib::Request &, httplib::Response &);
void estimate_claims(const httplib::Request &, httplib::Response &);
struct RateCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_transfers(httplib::Server &);
void list_fleets(const httplib::Request &, httplib::Response &);
void prioritize_pickups(const httplib::Request &, httplib::Response &);
void merge_parcels(const httplib::Request &, httplib::Response &);
void register_merge_facilities(httplib::Server &);
void suspend_suppliers(const httplib::Request &, httplib::Response &);
void register_summarize_lessons(httplib::Server &);
struct DuplicateProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_rewards(const httplib::Request &, httplib::Response &);
void price_accounts(const httplib::Request &, httplib::Response &);
void close_teams(const httplib::Request &, httplib::Response &);
struct SettleCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_orders(httplib::Server &);
void register_pin_segments(httplib::Server &);
void assign_vehicles(const httplib::Request &, httplib::Response &);
void price_facilities(const httplib::Request &, httplib::Response &);
struct PlanVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PrioritizeSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_benefits(const httplib::Request &, httplib::Response &);
void register_extend_jobs(httplib::Server &);
struct DetailRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_leases(const httplib::Request &, httplib::Response &);
void finalize_timesheets(const httplib::Request &, httplib::Response &);
void register_publish_timesheets(httplib::Server &);
void settle_rosters(const httplib::Request &, httplib::Response &);
void approve_appointments(const httplib::Request &, httplib::Response &);
void register_merge_registrations(httplib::Server &);
struct FinalizeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_quotes(const httplib::Request &, httplib::Response &);
void rank_loans(const httplib::Request &, httplib::Response &);
void show_reservations(const httplib::Request &, httplib::Response &);
void batch_partners(const httplib::Request &, httplib::Response &);
void pin_wishlists(const httplib::Request &, httplib::Response &);
void schedule_parcels(const httplib::Request &, httplib::Response &);
void notify_facilities(const httplib::Request &, httplib::Response &);
void assign_milestones(const httplib::Request &, httplib::Response &);
void plan_expenses(const httplib::Request &, httplib::Response &);
void register_cancel_allocations(httplib::Server &);
void publish_vehicles(const httplib::Request &, httplib::Response &);
void suspend_stores(const httplib::Request &, httplib::Response &);
void rank_estimates(const httplib::Request &, httplib::Response &);
void activate_carriers(const httplib::Request &, httplib::Response &);
void summarize_expenses(const httplib::Request &, httplib::Response &);
void register_estimate_reviews(httplib::Server &);
void approve_warranties(const httplib::Request &, httplib::Response &);
void register_price_refunds(httplib::Server &);
void update_returns(const httplib::Request &, httplib::Response &);
void batch_patients(const httplib::Request &, httplib::Response &);
void settle_departments(const httplib::Request &, httplib::Response &);
void settle_lessons(const httplib::Request &, httplib::Response &);
void reconcile_terms(const httplib::Request &, httplib::Response &);
void unlock_accounts(const httplib::Request &, httplib::Response &);
struct TransferClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_portfolios(const httplib::Request &, httplib::Response &);
struct AssignCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_visits(const httplib::Request &, httplib::Response &);
void register_suspend_products(httplib::Server &);
void approve_articles(const httplib::Request &, httplib::Response &);
void pin_prescriptions(const httplib::Request &, httplib::Response &);
void register_publish_subscriptions(httplib::Server &);
void pin_payouts(const httplib::Request &, httplib::Response &);
void register_duplicate_accounts(httplib::Server &);
struct ListBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_enrollments(const httplib::Request &, httplib::Response &);
void register_suspend_vehicles(httplib::Server &);
void activate_facilities(const httplib::Request &, httplib::Response &);
void submit_itineraries(const httplib::Request &, httplib::Response &);
void register_reopen_fleets(httplib::Server &);
void register_activate_campaigns(httplib::Server &);
void merge_stores(const httplib::Request &, httplib::Response &);
void confirm_proposals(const httplib::Request &, httplib::Response &);
void lock_venues(const httplib::Request &, httplib::Response &);
void pause_promotions(const httplib::Request &, httplib::Response &);
void register_create_surveys(httplib::Server &);
void reserve_balances(const httplib::Request &, httplib::Response &);
void create_reviews(const httplib::Request &, httplib::Response &);
void create_periods(const httplib::Request &, httplib::Response &);
void register_submit_accounts(httplib::Server &);
void register_estimate_devices(httplib::Server &);
void hold_channels(const httplib::Request &, httplib::Response &);
struct ReviewBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_returns(httplib::Server &);
void register_suspend_invoices(httplib::Server &);
void merge_batches(const httplib::Request &, httplib::Response &);
struct PauseAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_badges(const httplib::Request &, httplib::Response &);
void finalize_accounts(const httplib::Request &, httplib::Response &);
void detail_wishlists(const httplib::Request &, httplib::Response &);
void register_publish_reservations(httplib::Server &);
void price_orders(const httplib::Request &, httplib::Response &);
void register_plan_programs(httplib::Server &);
void plan_payments(const httplib::Request &, httplib::Response &);
void register_lock_courses(httplib::Server &);
struct DetailPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_inspections(const httplib::Request &, httplib::Response &);
void finalize_loans(const httplib::Request &, httplib::Response &);
void summarize_forecasts(const httplib::Request &, httplib::Response &);
void batch_returns(const httplib::Request &, httplib::Response &);
struct SettleShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_grants(httplib::Server &);
void resume_patients(const httplib::Request &, httplib::Response &);
void register_batch_credits(httplib::Server &);
struct ReviewDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_schedule_credits(httplib::Server &);
void register_approve_transfers(httplib::Server &);
struct SubmitWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_segments(const httplib::Request &, httplib::Response &);
void track_forecasts(const httplib::Request &, httplib::Response &);
void notify_agreements(const httplib::Request &, httplib::Response &);
void pause_inspections(const httplib::Request &, httplib::Response &);
void register_hold_refunds(httplib::Server &);
void register_resume_proposals(httplib::Server &);
struct CreateCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_surveys(const httplib::Request &, httplib::Response &);
void register_close_appointments(httplib::Server &);
void register_duplicate_positions(httplib::Server &);
void register_list_departments(httplib::Server &);
struct PinEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_projects(httplib::Server &);
void register_close_campaigns(httplib::Server &);
struct TrackVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_channels(const httplib::Request &, httplib::Response &);
struct ApproveMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_teams(const httplib::Request &, httplib::Response &);
void estimate_programs(const httplib::Request &, httplib::Response &);
struct MergeTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TrackTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_devices(const httplib::Request &, httplib::Response &);
void register_rate_articles(httplib::Server &);
void reopen_portfolios(const httplib::Request &, httplib::Response &);
void pause_returns(const httplib::Request &, httplib::Response &);
struct RestoreEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_rosters(const httplib::Request &, httplib::Response &);
void publish_parcels(const httplib::Request &, httplib::Response &);
void price_leads(const httplib::Request &, httplib::Response &);
struct SchedulePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchivePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_trips(const httplib::Request &, httplib::Response &);
void activate_tours(const httplib::Request &, httplib::Response &);
void rank_portfolios(const httplib::Request &, httplib::Response &);
struct BatchChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_batches(const httplib::Request &, httplib::Response &);
void resume_vehicles(const httplib::Request &, httplib::Response &);
void register_track_pledges(httplib::Server &);
struct SettleBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PrioritizeTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_seasons(const httplib::Request &, httplib::Response &);
struct ReservePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_warranties(httplib::Server &);
void register_price_wishlists(httplib::Server &);
struct HoldDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergeCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_reservations(const httplib::Request &, httplib::Response &);
void show_payments(const httplib::Request &, httplib::Response &);
void show_lots(const httplib::Request &, httplib::Response &);
void prioritize_fleets(const httplib::Request &, httplib::Response &);
struct AssignCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_returns(const httplib::Request &, httplib::Response &);
struct NotifyWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_quotes(const httplib::Request &, httplib::Response &);
void activate_transfers(const httplib::Request &, httplib::Response &);
void track_products(const httplib::Request &, httplib::Response &);
void register_restore_benefits(httplib::Server &);
struct TallyLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_payments(const httplib::Request &, httplib::Response &);
void settle_lots(const httplib::Request &, httplib::Response &);
struct FinalizeClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_benefits(const httplib::Request &, httplib::Response &);
void activate_patients(const httplib::Request &, httplib::Response &);
void prioritize_payments(const httplib::Request &, httplib::Response &);
void register_reassign_listings(httplib::Server &);
struct ScheduleMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_tickets(const httplib::Request &, httplib::Response &);
struct PlanPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_plans(const httplib::Request &, httplib::Response &);
void review_positions(const httplib::Request &, httplib::Response &);
void reschedule_reviews(const httplib::Request &, httplib::Response &);
void register_schedule_fulfillments(httplib::Server &);
struct ReserveStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_bids(const httplib::Request &, httplib::Response &);
struct NotifySubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_memberships(httplib::Server &);
void register_detail_devices(httplib::Server &);
void submit_donations(const httplib::Request &, httplib::Response &);
void register_lock_reservations(httplib::Server &);
struct PublishEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_periods(const httplib::Request &, httplib::Response &);
void approve_collections(const httplib::Request &, httplib::Response &);
struct DetailAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_receipts(const httplib::Request &, httplib::Response &);
void merge_clinics(const httplib::Request &, httplib::Response &);
void reopen_trainings(const httplib::Request &, httplib::Response &);
void reconcile_contracts(const httplib::Request &, httplib::Response &);
struct TallyVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_prices(httplib::Server &);
void estimate_credits(const httplib::Request &, httplib::Response &);
void activate_donations(const httplib::Request &, httplib::Response &);
void update_loans(const httplib::Request &, httplib::Response &);
void register_batch_drivers(httplib::Server &);
void resume_shipments(const httplib::Request &, httplib::Response &);
void finalize_credits(const httplib::Request &, httplib::Response &);
void extend_contracts(const httplib::Request &, httplib::Response &);
struct ShowPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_packages(const httplib::Request &, httplib::Response &);
void estimate_lessons(const httplib::Request &, httplib::Response &);
struct ResumeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_enrollments(const httplib::Request &, httplib::Response &);
struct MergePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SummarizeTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_tenants(const httplib::Request &, httplib::Response &);
void track_coupons(const httplib::Request &, httplib::Response &);
void register_schedule_tours(httplib::Server &);
struct ArchiveTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_prices(const httplib::Request &, httplib::Response &);
void register_activate_shipments(httplib::Server &);
void pause_fleets(const httplib::Request &, httplib::Response &);
void register_rate_wishlists(httplib::Server &);
struct RestoreRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DuplicateReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifySegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_summarize_venues(httplib::Server &);
void register_list_workorders(httplib::Server &);
void register_cancel_donations(httplib::Server &);
struct TransferInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_allocations(const httplib::Request &, httplib::Response &);
void plan_memberships(const httplib::Request &, httplib::Response &);
struct SummarizePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_proposals(const httplib::Request &, httplib::Response &);
void prioritize_reservations(const httplib::Request &, httplib::Response &);
void register_show_positions(httplib::Server &);
void rank_pickups(const httplib::Request &, httplib::Response &);
struct FinalizeKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_listings(httplib::Server &);
struct RestoreCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_balances(const httplib::Request &, httplib::Response &);
void update_categories(const httplib::Request &, httplib::Response &);
void pin_tickets(const httplib::Request &, httplib::Response &);
void confirm_pickups(const httplib::Request &, httplib::Response &);
struct SummarizeRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_installments(const httplib::Request &, httplib::Response &);
void archive_projects(const httplib::Request &, httplib::Response &);
void rate_ratings(const httplib::Request &, httplib::Response &);
void show_clinics(const httplib::Request &, httplib::Response &);
void cancel_bids(const httplib::Request &, httplib::Response &);
void register_assign_trainings(httplib::Server &);
void register_create_receipts(httplib::Server &);
void lock_discounts(const httplib::Request &, httplib::Response &);
struct RankCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_facilities(const httplib::Request &, httplib::Response &);
void assign_vouchers(const httplib::Request &, httplib::Response &);
void register_estimate_appointments(httplib::Server &);
void register_split_carts(httplib::Server &);
void pin_campaigns(const httplib::Request &, httplib::Response &);
struct ArchiveWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_portfolios(httplib::Server &);
void finalize_vouchers(const httplib::Request &, httplib::Response &);
void cancel_inspections(const httplib::Request &, httplib::Response &);
void rank_stores(const httplib::Request &, httplib::Response &);
struct PlanProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_menus(const httplib::Request &, httplib::Response &);
void reconcile_trips(const httplib::Request &, httplib::Response &);
void show_periods(const httplib::Request &, httplib::Response &);
struct UnlockContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_accounts(const httplib::Request &, httplib::Response &);
void register_update_programs(httplib::Server &);
struct ExtendDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/fulfillments/tally", tally_fulfillments},
    {"/coupons/archive", archive_coupons},
    {"/shifts/approve", approve_shifts},
    {"/milestones/merge", merge_milestones},
    {"/vendors/prioritize", prioritize_vendors},
    {"/warranties/review", review_warranties},
    {"/shifts/reassign", reassign_shifts},
    {"/seasons/tally", tally_seasons},
    {"/credits/plan", plan_credits},
    {"/tickets/lock", lock_tickets},
    {"/credits/list", list_credits},
    {"/inspections/unlock", unlock_inspections},
    {"/seasons/publish", publish_seasons},
    {"/receipts/detail", detail_receipts},
    {"/fulfillments/reschedule", reschedule_fulfillments},
    {"/inspections/reopen", reopen_inspections},
    {"/contacts/show", show_contacts},
    {"/facilities/approve", approve_facilities},
    {"/receipts/rate", rate_receipts},
    {"/terms/tally", tally_terms},
    {"/lots/activate", activate_lots},
    {"/subscriptions/update", update_subscriptions},
    {"/leads/batch", batch_leads},
    {"/rosters/show", show_rosters},
    {"/forecasts/reopen", reopen_forecasts},
    {"/menus/rate", rate_menus},
    {"/receipts/settle", settle_receipts},
    {"/programs/pause", pause_programs},
    {"/articles/duplicate", duplicate_articles},
    {"/donations/reschedule", reschedule_donations},
    {"/deliveries/submit", submit_deliveries},
    {"/clinics/duplicate/(.+)", duplicate_clinics},
    {"/jobs/activate", activate_jobs},
    {"/allocations/publish", publish_allocations},
    {"/seasons/update", update_seasons},
    {"/units/prioritize/(.+)", prioritize_units},
    {"/discounts/batch", batch_discounts},
    {"/transfers/merge", merge_transfers},
    {"/contacts/plan", plan_contacts},
    {"/leases/resume", resume_leases},
    {"/products/assign", assign_products},
    {"/customers/list", list_customers},
    {"/benefits/extend", extend_benefits},
    {"/quotes/lock", lock_quotes},
    {"/forecasts/pin", pin_forecasts},
    {"/contracts/estimate", estimate_contracts},
    {"/warehouses/estimate", estimate_warehouses},
    {"/jobs/notify", notify_jobs},
    {"/leases/activate", activate_leases},
    {"/partners/suspend", suspend_partners},
    {"/kits/tally", tally_kits},
    {"/expenses/settle/(.+)", settle_expenses},
    {"/balances/rank", rank_balances},
    {"/estimates/list", list_estimates},
    {"/campaigns/publish", publish_campaigns},
    {"/clinics/suspend", suspend_clinics},
    {"/coupons/reschedule", reschedule_coupons},
    {"/leads/detail", detail_leads},
    {"/campaigns/tally", tally_campaigns},
    {"/subscriptions/transfer", transfer_subscriptions},
    {"/inspections/approve", approve_inspections},
    {"/expenses/list", list_expenses},
    {"/jobs/plan", plan_jobs},
    {"/claims/list", list_claims},
    {"/locations/reserve", reserve_locations},
    {"/bookings/reassign", reassign_bookings},
    {"/inspections/create", create_inspections},
    {"/courses/price", price_courses},
    {"/seasons/submit", submit_seasons},
    {"/reservations/create", create_reservations},
    {"/wishlists/transfer", transfer_wishlists},
    {"/registrations/lock", lock_registrations},
    {"/reservations/unlock", unlock_reservations},
    {"/devices/confirm", confirm_devices},
    {"/enrollments/restore", restore_enrollments},
    {"/tenants/batch", batch_tenants},
    {"/transfers/estimate", estimate_transfers},
    {"/batches/plan", plan_batches},
    {"/shipments/lock", lock_shipments},
    {"/payouts/create", create_payouts},
    {"/plans/split", split_plans},
    {"/customers/summarize", summarize_customers},
    {"/dispatches/list", list_dispatches},
    {"/quotes/price", price_quotes},
    {"/drivers/unlock", unlock_drivers},
    {"/reviews/plan", plan_reviews},
    {"/prescriptions/update", update_prescriptions},
    {"/forecasts/finalize", finalize_forecasts},
    {"/credits/rank", rank_credits},
    {"/coupons/price", price_coupons},
    {"/plans/settle", settle_plans},
    {"/bids/lock", lock_bids},
    {"/proposals/reserve", reserve_proposals},
    {"/credits/unlock", unlock_credits},
    {"/prices/notify", notify_prices},
    {"/leases/restore", restore_leases},
    {"/menus/close", close_menus},
    {"/facilities/hold", hold_facilities},
    {"/trips/close", close_trips},
    {"/categories/restore", restore_categories},
    {"/facilities/pin", pin_facilities},
    {"/memberships/extend", extend_memberships},
    {"/reservations/plan", plan_reservations},
    {"/contacts/merge", merge_contacts},
    {"/rosters/rank/(.+)", rank_rosters},
    {"/inspections/estimate", estimate_inspections},
    {"/segments/create", create_segments},
    {"/prices/pause/(.+)", pause_prices},
    {"/grants/reserve", reserve_grants},
    {"/carts/reschedule", reschedule_carts},
    {"/rewards/archive", archive_rewards},
    {"/discounts/activate/(.+)", activate_discounts},
    {"/campaigns/rank", rank_campaigns},
    {"/reservations/close", close_reservations},
    {"/rentals/notify/(.+)", notify_rentals},
    {"/segments/summarize", summarize_segments},
    {"/lessons/duplicate/(.+)", duplicate_lessons},
    {"/assets/reassign", reassign_assets},
    {"/listings/restore", restore_listings},
    {"/suppliers/reserve", reserve_suppliers},
    {"/badges/approve", approve_badges},
    {"/timesheets/settle", settle_timesheets},
    {"/prescriptions/activate", activate_prescriptions},
    {"/products/publish", publish_products},
    {"/bids/assign", assign_bids},
    {"/tickets/notify", notify_tickets},
    {"/accounts/pin", pin_accounts},
    {"/accounts/publish", publish_accounts},
    {"/listings/cancel", cancel_listings},
    {"/customers/restore", restore_customers},
    {"/drivers/rate", rate_drivers},
    {"/orders/publish/(.+)", publish_orders},
    {"/receipts/split", split_receipts},
    {"/discounts/reserve", reserve_discounts},
    {"/itineraries/notify", notify_itineraries},
    {"/deposits/create", create_deposits},
    {"/enrollments/price", price_enrollments},
    {"/guests/schedule", schedule_guests},
    {"/enrollments/settle", settle_enrollments},
    {"/tenants/price", price_tenants},
    {"/reviews/suspend/(.+)", suspend_reviews},
    {"/pickups/activate", activate_pickups},
    {"/campaigns/review", review_campaigns},
    {"/deliveries/settle", settle_deliveries},
    {"/estimates/duplicate", duplicate_estimates},
    {"/discounts/close", close_discounts},
    {"/lots/suspend", suspend_lots},
    {"/grants/batch", batch_grants},
    {"/trainings/settle", settle_trainings},
    {"/visits/suspend", suspend_visits},
    {"/branches/archive", archive_branches},
    {"/badges/reconcile", reconcile_badges},
    {"/assets/reschedule", reschedule_assets},
    {"/carriers/publish", publish_carriers},
    {"/prescriptions/plan", plan_prescriptions},
    {"/ratings/list", list_ratings},
    {"/shifts/estimate", estimate_shifts},
    {"/warehouses/create", create_warehouses},
    {"/parcels/reassign", reassign_parcels},
    {"/projects/assign", assign_projects},
    {"/bids/batch", batch_bids},
    {"/lots/unlock", unlock_lots},
    {"/prescriptions/track", track_prescriptions},
    {"/shipments/reschedule", reschedule_shipments},
    {"/dispatches/pause", pause_dispatches},
    {"/itineraries/reserve", reserve_itineraries},
    {"/promotions/archive", archive_promotions},
    {"/periods/pin", pin_periods},
    {"/projects/transfer", transfer_projects},
    {"/programs/publish", publish_programs},
    {"/rentals/finalize", finalize_rentals},
    {"/courses/merge", merge_courses},
    {"/tours/review", review_tours},
    {"/venues/price", price_venues},
    {"/workorders/schedule", schedule_workorders},
    {"/transfers/batch", batch_transfers},
    {"/contacts/rate", rate_contacts},
    {"/itineraries/lock", lock_itineraries},
    {"/carts/update", update_carts},
    {"/quotes/finalize", finalize_quotes},
    {"/events/rate", rate_events},
    {"/promotions/list", list_promotions},
    {"/clinics/list", list_clinics},
    {"/accounts/resume", resume_accounts},
    {"/devices/show/(.+)", show_devices},
    {"/bids/archive", archive_bids},
    {"/purchases/settle/(.+)", settle_purchases},
    {"/payments/reopen", reopen_payments},
    {"/invoices/reopen", reopen_invoices},
    {"/tours/split", split_tours},
    {"/vouchers/merge", merge_vouchers},
    {"/proposals/restore", restore_proposals},
    {"/pledges/schedule", schedule_pledges},
    {"/teams/review", review_teams},
    {"/subscriptions/resume", resume_subscriptions},
    {"/fleets/list", list_fleets},
    {"/pickups/prioritize", prioritize_pickups},
    {"/parcels/merge", merge_parcels},
    {"/suppliers/suspend", suspend_suppliers},
    {"/accounts/price", price_accounts},
    {"/teams/close", close_teams},
    {"/facilities/price", price_facilities},
    {"/benefits/reschedule", reschedule_benefits},
    {"/timesheets/finalize", finalize_timesheets},
    {"/rosters/settle", settle_rosters},
    {"/quotes/create", create_quotes},
    {"/loans/rank", rank_loans},
    {"/reservations/show/(.+)", show_reservations},
    {"/partners/batch", batch_partners},
    {"/facilities/notify", notify_facilities},
    {"/milestones/assign", assign_milestones},
    {"/expenses/plan", plan_expenses},
    {"/stores/suspend", suspend_stores},
    {"/carriers/activate", activate_carriers},
    {"/warranties/approve", approve_warranties},
    {"/terms/reconcile", reconcile_terms},
    {"/accounts/unlock", unlock_accounts},
    {"/portfolios/lock", lock_portfolios},
    {"/visits/unlock", unlock_visits},
    {"/articles/approve", approve_articles},
    {"/prescriptions/pin", pin_prescriptions},
    {"/enrollments/submit", submit_enrollments},
    {"/facilities/activate", activate_facilities},
    {"/itineraries/submit", submit_itineraries},
    {"/stores/merge", merge_stores},
    {"/proposals/confirm", confirm_proposals},
    {"/venues/lock", lock_venues},
    {"/balances/reserve", reserve_balances},
    {"/reviews/create", create_reviews},
    {"/periods/create", create_periods},
    {"/badges/price/(.+)", price_badges},
    {"/payments/plan", plan_payments},
    {"/inspections/prioritize", prioritize_inspections},
    {"/forecasts/summarize", summarize_forecasts},
    {"/segments/confirm", confirm_segments},
    {"/agreements/notify", notify_agreements},
    {"/channels/track", track_channels},
    {"/teams/update/(.+)", update_teams},
    {"/programs/estimate", estimate_programs},
    {"/devices/create", create_devices},
    {"/returns/pause", pause_returns},
    {"/trips/pause", pause_trips},
    {"/tours/activate", activate_tours},
    {"/batches/reopen", reopen_batches},
    {"/vehicles/resume", resume_vehicles},
    {"/fleets/prioritize", prioritize_fleets},
    {"/transfers/activate", activate_transfers},
    {"/payments/reserve", reserve_payments},
    {"/lots/settle", settle_lots},
    {"/payments/prioritize", prioritize_payments},
    {"/tickets/cancel", cancel_tickets},
    {"/positions/review/(.+)", review_positions},
    {"/bids/resume", resume_bids},
    {"/periods/notify", notify_periods},
    {"/receipts/suspend", suspend_receipts},
    {"/trainings/reopen", reopen_trainings},
    {"/credits/estimate", estimate_credits},
    {"/donations/activate", activate_donations},
    {"/packages/pause", pause_packages},
    {"/lessons/estimate", estimate_lessons},
    {"/enrollments/split", split_enrollments},
    {"/fleets/pause", pause_fleets},
    {"/allocations/duplicate", duplicate_allocations},
    {"/balances/pin", pin_balances},
    {"/tickets/pin", pin_tickets},
    {"/installments/publish", publish_installments},
    {"/ratings/rate", rate_ratings},
    {"/facilities/submit", submit_facilities},
    {"/vouchers/assign", assign_vouchers},
    {"/campaigns/pin", pin_campaigns},
    {"/vouchers/finalize", finalize_vouchers},
    {"/inspections/cancel/(.+)", cancel_inspections},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/tickets/reschedule/(.+)", RescheduleTicketsHandler{});
    server->Post("/deposits/hold", HoldDepositsHandler{});
    server->Post("/claims/settle/(.+)", SettleClaimsHandler{});
    server->Post("/inspections/lock", LockInspectionsHandler{});
    server->Post("/vouchers/restore", RestoreVouchersHandler{});
    server->Post("/bids/reschedule", RescheduleBidsHandler{});
    server->Post("/tenants/list", ListTenantsHandler{});
    server->Post("/articles/detail", DetailArticlesHandler{});
    server->Post("/expenses/rank", RankExpensesHandler{});
    server->Post("/deliveries/transfer", TransferDeliveriesHandler{});
    server->Post("/warranties/notify", NotifyWarrantiesHandler{});
    server->Post("/partners/unlock/(.+)", UnlockPartnersHandler{});
    server->Post("/agreements/summarize", SummarizeAgreementsHandler{});
    server->Post("/devices/rate", RateDevicesHandler{});
    server->Post("/tasks/finalize", FinalizeTasksHandler{});
    server->Post("/claims/batch", BatchClaimsHandler{});
    server->Post("/assets/settle", SettleAssetsHandler{});
    server->Post("/listings/duplicate/(.+)", DuplicateListingsHandler{});
    server->Post("/expenses/pause", PauseExpensesHandler{});
    server->Post("/collections/restore", RestoreCollectionsHandler{});
    server->Post("/prices/activate", ActivatePricesHandler{});
    server->Post("/categories/archive", ArchiveCategoriesHandler{});
    server->Post("/allocations/show", ShowAllocationsHandler{});
    server->Post("/segments/rank", RankSegmentsHandler{});
    server->Post("/devices/reschedule", RescheduleDevicesHandler{});
    server->Post("/devices/prioritize", PrioritizeDevicesHandler{});
    server->Post("/teams/archive", ArchiveTeamsHandler{});
    server->Post("/vouchers/transfer", TransferVouchersHandler{});
    server->Post("/plans/detail", DetailPlansHandler{});
    server->Post("/timesheets/pause", PauseTimesheetsHandler{});
    server->Post("/grants/price", PriceGrantsHandler{});
    server->Post("/units/suspend", SuspendUnitsHandler{});
    server->Post("/clinics/settle", SettleClinicsHandler{});
    server->Post("/orders/update", UpdateOrdersHandler{});
    server->Post("/packages/hold", HoldPackagesHandler{});
    server->Post("/expenses/activate", ActivateExpensesHandler{});
    server->Post("/teams/split", SplitTeamsHandler{});
    server->Post("/deposits/prioritize", PrioritizeDepositsHandler{});
    server->Post("/categories/reconcile", ReconcileCategoriesHandler{});
    server->Post("/patients/close", ClosePatientsHandler{});
    server->Post("/payouts/track", TrackPayoutsHandler{});
    server->Post("/assets/split", SplitAssetsHandler{});
    server->Post("/carriers/resume", ResumeCarriersHandler{});
    server->Post("/parcels/activate", ActivateParcelsHandler{});
    server->Post("/rewards/suspend", SuspendRewardsHandler{});
    server->Post("/workorders/restore", RestoreWorkordersHandler{});
    server->Post("/credits/reconcile", ReconcileCreditsHandler{});
    server->Post("/transfers/duplicate", DuplicateTransfersHandler{});
    server->Post("/workorders/submit", SubmitWorkordersHandler{});
    server->Post("/milestones/publish", PublishMilestonesHandler{});
    server->Post("/donations/settle", SettleDonationsHandler{});
    server->Post("/seasons/split", SplitSeasonsHandler{});
    server->Post("/carts/duplicate", DuplicateCartsHandler{});
    server->Post("/positions/update", UpdatePositionsHandler{});
    server->Post("/dispatches/detail", DetailDispatchesHandler{});
    server->Post("/vehicles/submit/(.+)", SubmitVehiclesHandler{});
    server->Post("/branches/review", ReviewBranchesHandler{});
    server->Post("/menus/settle", SettleMenusHandler{});
    server->Post("/collections/split", SplitCollectionsHandler{});
    server->Post("/units/batch", BatchUnitsHandler{});
    server->Post("/contacts/detail", DetailContactsHandler{});
    server->Post("/tenants/hold", HoldTenantsHandler{});
    server->Post("/claims/detail", DetailClaimsHandler{});
    server->Post("/prescriptions/split", SplitPrescriptionsHandler{});
    server->Post("/leases/batch", BatchLeasesHandler{});
    server->Post("/orders/confirm", ConfirmOrdersHandler{});
    server->Post("/tickets/finalize", FinalizeTicketsHandler{});
    server->Post("/subscriptions/show", ShowSubscriptionsHandler{});
    server->Post("/packages/publish", PublishPackagesHandler{});
    server->Post("/allocations/confirm/(.+)", ConfirmAllocationsHandler{});
    server->Post("/facilities/update", UpdateFacilitiesHandler{});
    server->Post("/kits/rank", RankKitsHandler{});
    server->Post("/leads/finalize", FinalizeLeadsHandler{});
    server->Post("/devices/batch", BatchDevicesHandler{});
    server->Post("/fulfillments/summarize", SummarizeFulfillmentsHandler{});
    server->Post("/suppliers/pause/(.+)", PauseSuppliersHandler{});
    server->Post("/jobs/confirm", ConfirmJobsHandler{});
    server->Post("/articles/reschedule/(.+)", RescheduleArticlesHandler{});
    server->Post("/reservations/split", SplitReservationsHandler{});
    server->Post("/visits/rate", RateVisitsHandler{});
    server->Post("/registrations/activate/(.+)", ActivateRegistrationsHandler{});
    server->Post("/guests/estimate", EstimateGuestsHandler{});
    server->Post("/budgets/plan", PlanBudgetsHandler{});
    server->Post("/branches/reconcile", ReconcileBranchesHandler{});
    server->Post("/menus/finalize", FinalizeMenusHandler{});
    server->Post("/suppliers/list", ListSuppliersHandler{});
    server->Post("/prices/prioritize", PrioritizePricesHandler{});
    server->Post("/products/reschedule/(.+)", RescheduleProductsHandler{});
    server->Post("/fleets/suspend", SuspendFleetsHandler{});
    server->Post("/suppliers/reconcile", ReconcileSuppliersHandler{});
    server->Post("/bookings/extend", ExtendBookingsHandler{});
    server->Post("/carriers/extend", ExtendCarriersHandler{});
    server->Post("/channels/transfer", TransferChannelsHandler{});
    server->Post("/vouchers/reopen", ReopenVouchersHandler{});
    server->Post("/wishlists/track", TrackWishlistsHandler{});
    server->Post("/ratings/summarize", SummarizeRatingsHandler{});
    server->Post("/claims/assign", AssignClaimsHandler{});
    server->Post("/subscriptions/lock", LockSubscriptionsHandler{});
    server->Post("/discounts/settle", SettleDiscountsHandler{});
    server->Post("/shifts/cancel", CancelShiftsHandler{});
    server->Post("/drivers/transfer", TransferDriversHandler{});
    server->Post("/leases/rank", RankLeasesHandler{});
    server->Post("/estimates/estimate", EstimateEstimatesHandler{});
    server->Post("/parcels/notify", NotifyParcelsHandler{});
    server->Post("/deposits/rank", RankDepositsHandler{});
    server->Post("/estimates/create", CreateEstimatesHandler{});
    server->Post("/teams/pause", PauseTeamsHandler{});
    server->Post("/timesheets/price/(.+)", PriceTimesheetsHandler{});
    server->Post("/payouts/publish", PublishPayoutsHandler{});
    server->Post("/drivers/activate", ActivateDriversHandler{});
    server->Post("/contracts/review", ReviewContractsHandler{});
    server->Post("/milestones/tally", TallyMilestonesHandler{});
    server->Post("/orders/lock", LockOrdersHandler{});
    server->Post("/tenants/summarize", SummarizeTenantsHandler{});
    server->Post("/orders/batch", BatchOrdersHandler{});
    server->Post("/refunds/suspend", SuspendRefundsHandler{});
    server->Post("/agreements/schedule", ScheduleAgreementsHandler{});
    server->Post("/leases/show", ShowLeasesHandler{});
    server->Post("/workorders/rate", RateWorkordersHandler{});
    server->Post("/stores/prioritize", PrioritizeStoresHandler{});
    server->Post("/listings/notify", NotifyListingsHandler{});
    server->Post("/loans/show", ShowLoansHandler{});
    server->Post("/shifts/split", SplitShiftsHandler{});
    server->Post("/fulfillments/rank", RankFulfillmentsHandler{});
    server->Post("/clinics/approve", ApproveClinicsHandler{});
    server->Post("/stores/transfer", TransferStoresHandler{});
    server->Post("/expenses/extend", ExtendExpensesHandler{});
    server->Post("/prices/transfer", TransferPricesHandler{});
    server->Post("/shifts/show", ShowShiftsHandler{});
    server->Post("/milestones/activate", ActivateMilestonesHandler{});
    server->Post("/inspections/finalize", FinalizeInspectionsHandler{});
    server->Post("/clinics/reconcile", ReconcileClinicsHandler{});
    server->Post("/accounts/batch", BatchAccountsHandler{});
    server->Post("/vehicles/duplicate", DuplicateVehiclesHandler{});
    server->Post("/coupons/pin", PinCouponsHandler{});
    server->Post("/reservations/settle", SettleReservationsHandler{});
    server->Post("/forecasts/reassign", ReassignForecastsHandler{});
    server->Post("/articles/estimate", EstimateArticlesHandler{});
    server->Post("/collections/reschedule", RescheduleCollectionsHandler{});
    server->Post("/programs/reassign", ReassignProgramsHandler{});
    server->Post("/tickets/transfer", TransferTicketsHandler{});
    server->Post("/quotes/list", ListQuotesHandler{});
    server->Post("/departments/show", ShowDepartmentsHandler{});
    server->Post("/quotes/approve", ApproveQuotesHandler{});
    server->Post("/tours/lock", LockToursHandler{});
    server->Post("/dispatches/merge", MergeDispatchesHandler{});
    server->Post("/fleets/price", PriceFleetsHandler{});
    server->Post("/warehouses/unlock", UnlockWarehousesHandler{});
    server->Post("/prices/cancel", CancelPricesHandler{});
    server->Post("/shifts/list", ListShiftsHandler{});
    server->Post("/surveys/reschedule", RescheduleSurveysHandler{});
    server->Post("/shipments/batch", BatchShipmentsHandler{});
    server->Post("/prices/update", UpdatePricesHandler{});
    server->Post("/tenants/tally", TallyTenantsHandler{});
    server->Post("/products/estimate", EstimateProductsHandler{});
    server->Post("/drivers/reopen", ReopenDriversHandler{});
    server->Post("/grants/review", ReviewGrantsHandler{});
    server->Post("/payouts/reopen", ReopenPayoutsHandler{});
    server->Post("/leases/unlock", UnlockLeasesHandler{});
    server->Post("/rewards/price", PriceRewardsHandler{});
    server->Post("/rentals/detail", DetailRentalsHandler{});
    server->Post("/shipments/hold", HoldShipmentsHandler{});
    server->Post("/loans/batch/(.+)", BatchLoansHandler{});
    server->Post("/seasons/notify", NotifySeasonsHandler{});
    server->Post("/itineraries/split", SplitItinerariesHandler{});
    server->Post("/assets/duplicate", DuplicateAssetsHandler{});
    server->Post("/vehicles/pause", PauseVehiclesHandler{});
    server->Post("/products/summarize", SummarizeProductsHandler{});
    server->Post("/segments/lock", LockSegmentsHandler{});
    server->Post("/rosters/merge", MergeRostersHandler{});
    server->Post("/warranties/archive", ArchiveWarrantiesHandler{});
    server->Post("/rentals/update", UpdateRentalsHandler{});
    server->Post("/warranties/plan", PlanWarrantiesHandler{});
    server->Post("/stores/review", ReviewStoresHandler{});
    server->Post("/bookings/split", SplitBookingsHandler{});
    server->Post("/units/archive", ArchiveUnitsHandler{});
    server->Post("/drivers/approve", ApproveDriversHandler{});
    server->Post("/teams/duplicate", DuplicateTeamsHandler{});
    server->Post("/patients/cancel", CancelPatientsHandler{});
    server->Post("/terms/transfer", TransferTermsHandler{});
    server->Post("/clinics/detail", DetailClinicsHandler{});
    server->Post("/campaigns/rate", RateCampaignsHandler{});
    server->Post("/products/duplicate", DuplicateProductsHandler{});
    server->Post("/coupons/settle", SettleCouponsHandler{});
    server->Post("/vehicles/plan", PlanVehiclesHandler{});
    server->Post("/subscriptions/prioritize", PrioritizeSubscriptionsHandler{});
    server->Post("/rosters/detail", DetailRostersHandler{});
    server->Post("/facilities/finalize", FinalizeFacilitiesHandler{});
    server->Post("/orders/assign", AssignOrdersHandler{});
    server->Post("/clinics/transfer", TransferClinicsHandler{});
    server->Post("/carts/assign", AssignCartsHandler{});
    server->Post("/benefits/list", ListBenefitsHandler{});
    server->Post("/balances/review", ReviewBalancesHandler{});
    server->Post("/assets/pause", PauseAssetsHandler{});
    server->Post("/estimates/review", ReviewEstimatesHandler{});
    server->Post("/portfolios/detail", DetailPortfoliosHandler{});
    server->Post("/shifts/settle", SettleShiftsHandler{});
    server->Post("/departments/review", ReviewDepartmentsHandler{});
    server->Post("/wishlists/submit", SubmitWishlistsHandler{});
    server->Post("/estimates/merge", MergeEstimatesHandler{});
    server->Post("/campaigns/create", CreateCampaignsHandler{});
    server->Post("/estimates/pin", PinEstimatesHandler{});
    server->Post("/vendors/track", TrackVendorsHandler{});
    server->Post("/memberships/approve", ApproveMembershipsHandler{});
    server->Post("/teams/merge/(.+)", MergeTeamsHandler{});
    server->Post("/terms/track", TrackTermsHandler{});
    server->Post("/estimates/restore", RestoreEstimatesHandler{});
    server->Post("/payouts/schedule", SchedulePayoutsHandler{});
    server->Post("/packages/archive", ArchivePackagesHandler{});
    server->Post("/channels/batch", BatchChannelsHandler{});
    server->Post("/branches/settle", SettleBranchesHandler{});
    server->Post("/tasks/prioritize", PrioritizeTasksHandler{});
    server->Post("/terms/unlock", UnlockTermsHandler{});
    server->Post("/prescriptions/reserve", ReservePrescriptionsHandler{});
    server->Post("/departments/hold/(.+)", HoldDepartmentsHandler{});
    server->Post("/campaigns/merge", MergeCampaignsHandler{});
    server->Post("/campaigns/assign", AssignCampaignsHandler{});
    server->Post("/warehouses/notify", NotifyWarehousesHandler{});
    server->Post("/leads/tally", TallyLeadsHandler{});
    server->Post("/claims/finalize", FinalizeClaimsHandler{});
    server->Post("/menus/schedule", ScheduleMenusHandler{});
    server->Post("/pledges/plan", PlanPledgesHandler{});
    server->Post("/stores/reserve", ReserveStoresHandler{});
    server->Post("/subscriptions/notify/(.+)", NotifySubscriptionsHandler{});
    server->Post("/estimates/publish", PublishEstimatesHandler{});
    server->Post("/agreements/detail", DetailAgreementsHandler{});
    server->Post("/venues/tally", TallyVenuesHandler{});
    server->Post("/pickups/show", ShowPickupsHandler{});
    server->Post("/agreements/resume", ResumeAgreementsHandler{});
    server->Post("/payouts/merge", MergePayoutsHandler{});
    server->Post("/trips/summarize", SummarizeTripsHandler{});
    server->Post("/timesheets/archive", ArchiveTimesheetsHandler{});
    server->Post("/ratings/restore", RestoreRatingsHandler{});
    server->Post("/returns/duplicate", DuplicateReturnsHandler{});
    server->Post("/segments/notify/(.+)", NotifySegmentsHandler{});
    server->Post("/invoices/transfer", TransferInvoicesHandler{});
    server->Post("/packages/summarize", SummarizePackagesHandler{});
    server->Post("/kits/finalize", FinalizeKitsHandler{});
    server->Post("/campaigns/restore", RestoreCampaignsHandler{});
    server->Post("/refunds/summarize", SummarizeRefundsHandler{});
    server->Post("/contacts/submit", SubmitContactsHandler{});
    server->Post("/collections/rank", RankCollectionsHandler{});
    server->Post("/workorders/archive", ArchiveWorkordersHandler{});
    server->Post("/events/transfer", TransferEventsHandler{});
    server->Post("/milestones/update", UpdateMilestonesHandler{});
    server->Post("/campaigns/extend", ExtendCampaignsHandler{});
    server->Post("/loans/reopen", ReopenLoansHandler{});
    server->Post("/facilities/restore", RestoreFacilitiesHandler{});
    server->Post("/proposals/plan", PlanProposalsHandler{});
    server->Post("/contacts/unlock", UnlockContactsHandler{});
    server->Post("/departments/extend", ExtendDepartmentsHandler{});
    server->Post("/carts/close", CloseCartsHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    svr.Post("/discounts/reopen", &reopen_discounts);
    svr.Post("/packages/cancel/(.+)", &cancel_packages);
    register_list_payouts(svr);
    register_archive_tickets(svr);
    svr.Post("/courses/rank", &rank_courses);
    register_duplicate_budgets(svr);
    svr.Post("/badges/notify", &notify_badges);
    register_cancel_invoices(svr);
    register_reopen_terms(svr);
    svr.Post("/carts/hold", &hold_carts);
    register_schedule_contacts(svr);
    svr.Post("/contracts/cancel", &cancel_contracts);
    svr.Post("/portfolios/restore", &restore_portfolios);
    register_transfer_grants(svr);
    svr.Post("/proposals/duplicate", &duplicate_proposals);
    register_schedule_categories(svr);
    svr.Post("/rosters/pin", &pin_rosters);
    svr.Post("/grants/estimate", &estimate_grants);
    svr.Post("/patients/estimate/(.+)", &estimate_patients);
    svr.Post("/visits/update", &update_visits);
    svr.Post("/invoices/restore", &restore_invoices);
    register_duplicate_grants(svr);
    svr.Post("/departments/transfer", &transfer_departments);
    svr.Post("/products/prioritize", &prioritize_products);
    svr.Post("/agreements/show/(.+)", &show_agreements);
    svr.Post("/subscriptions/reconcile", &reconcile_subscriptions);
    svr.Post("/memberships/show", &show_memberships);
    svr.Post("/refunds/close", &close_refunds);
    register_detail_ratings(svr);
    svr.Post("/addresses/reopen", &reopen_addresses);
    svr.Post("/campaigns/plan", &plan_campaigns);
    svr.Post("/batches/hold", &hold_batches);
    svr.Post("/customers/submit", &submit_customers);
    svr.Post("/departments/batch", &batch_departments);
    register_pin_agreements(svr);
    svr.Post("/bookings/show", &show_bookings);
    register_track_registrations(svr);
    register_reopen_packages(svr);
    svr.Post("/vendors/rank", &rank_vendors);
    register_batch_jobs(svr);
    svr.Post("/grants/track/(.+)", &track_grants);
    register_price_addresses(svr);
    svr.Post("/vendors/reassign", &reassign_vendors);
    register_suspend_guests(svr);
    register_pin_assets(svr);
    register_settle_drivers(svr);
    svr.Post("/orders/submit/(.+)", &submit_orders);
    register_merge_branches(svr);
    register_summarize_bookings(svr);
    svr.Post("/addresses/prioritize", &prioritize_addresses);
    register_archive_clinics(svr);
    svr.Post("/payouts/summarize", &summarize_payouts);
    register_rate_leads(svr);
    svr.Post("/ratings/track", &track_ratings);
    svr.Post("/purchases/confirm", &confirm_purchases);
    svr.Post("/wishlists/unlock", &unlock_wishlists);
    register_approve_periods(svr);
    svr.Post("/orders/resume/(.+)", &resume_orders);
    svr.Post("/shipments/unlock", &unlock_shipments);
    register_archive_bookings(svr);
    svr.Post("/promotions/rank", &rank_promotions);
    register_duplicate_contracts(svr);
    svr.Post("/categories/lock", &lock_categories);
    register_transfer_tasks(svr);
    register_hold_rosters(svr);
    register_rate_collections(svr);
    register_duplicate_visits(svr);
    svr.Post("/estimates/resume", &resume_estimates);
    svr.Post("/itineraries/reconcile", &reconcile_itineraries);
    register_activate_bids(svr);
    register_schedule_devices(svr);
    register_cancel_campaigns(svr);
    register_approve_rewards(svr);
    register_update_registrations(svr);
    svr.Post("/pickups/estimate", &estimate_pickups);
    svr.Post("/clinics/review", &review_clinics);
    svr.Post("/refunds/activate", &activate_refunds);
    svr.Post("/pledges/finalize", &finalize_pledges);
    register_confirm_balances(svr);
    register_summarize_tasks(svr);
    svr.Post("/venues/extend", &extend_venues);
    svr.Post("/bookings/settle", &settle_bookings);
    svr.Post("/shipments/review/(.+)", &review_shipments);
    svr.Post("/grants/prioritize", &prioritize_grants);
    svr.Post("/addresses/confirm", &confirm_addresses);
    register_estimate_periods(svr);
    register_rate_budgets(svr);
    register_confirm_trainings(svr);
    svr.Post("/shifts/track", &track_shifts);
    register_prioritize_terms(svr);
    register_tally_grants(svr);
    register_reconcile_stores(svr);
    register_resume_vouchers(svr);
    svr.Post("/products/approve", &approve_products);
    register_reschedule_badges(svr);
    register_submit_courses(svr);
    svr.Post("/vouchers/unlock", &unlock_vouchers);
    register_rank_seasons(svr);
    svr.Post("/products/create/(.+)", &create_products);
    svr.Post("/loans/submit/(.+)", &submit_loans);
    svr.Post("/purchases/reserve", &reserve_purchases);
    register_plan_customers(svr);
    register_publish_memberships(svr);
    svr.Post("/lessons/reserve", &reserve_lessons);
    svr.Post("/partners/close", &close_partners);
    svr.Post("/credits/track", &track_credits);
    svr.Post("/packages/tally", &tally_packages);
    svr.Post("/units/restore", &restore_units);
    svr.Post("/rosters/rate", &rate_rosters);
    svr.Post("/payments/list", &list_payments);
    register_extend_agreements(svr);
    register_detail_tasks(svr);
    register_schedule_fleets(svr);
    register_tally_deposits(svr);
    svr.Post("/accounts/transfer", &transfer_accounts);
    svr.Post("/lots/rank", &rank_lots);
    register_notify_allocations(svr);
    svr.Post("/purchases/archive", &archive_purchases);
    svr.Post("/fulfillments/review/(.+)", &review_fulfillments);
    register_confirm_shipments(svr);
    svr.Post("/campaigns/reopen", &reopen_campaigns);
    register_cancel_loans(svr);
    svr.Post("/budgets/confirm", &confirm_budgets);
    svr.Post("/lots/plan", &plan_lots);
    svr.Post("/purchases/approve", &approve_purchases);
    svr.Post("/reservations/merge", &merge_reservations);
    register_hold_deliveries(svr);
    register_reschedule_ratings(svr);
    svr.Post("/parcels/lock", &lock_parcels);
    svr.Post("/departments/approve", &approve_departments);
    svr.Post("/tickets/review", &review_tickets);
    svr.Post("/menus/reschedule", &reschedule_menus);
    register_summarize_partners(svr);
    svr.Post("/locations/activate", &activate_locations);
    svr.Post("/vendors/update", &update_vendors);
    svr.Post("/inspections/update", &update_inspections);
    register_suspend_listings(svr);
    svr.Post("/milestones/price", &price_milestones);
    svr.Post("/trainings/tally", &tally_trainings);
    svr.Post("/units/merge", &merge_units);
    svr.Post("/trainings/reassign", &reassign_trainings);
    svr.Post("/portfolios/settle", &settle_portfolios);
    register_assign_departments(svr);
    register_suspend_transfers(svr);
    svr.Post("/terms/split", &split_terms);
    register_activate_units(svr);
    svr.Post("/rentals/hold", &hold_rentals);
    register_notify_invoices(svr);
    svr.Post("/enrollments/assign", &assign_enrollments);
    svr.Post("/quotes/update", &update_quotes);
    register_tally_surveys(svr);
    svr.Post("/tickets/split", &split_tickets);
    register_confirm_enrollments(svr);
    svr.Post("/kits/archive", &archive_kits);
    svr.Post("/grants/hold", &hold_grants);
    register_reassign_products(svr);
    svr.Post("/addresses/list", &list_addresses);
    register_reschedule_courses(svr);
    svr.Post("/credits/lock", &lock_credits);
    register_pin_addresses(svr);
    svr.Post("/warehouses/settle", &settle_warehouses);
    svr.Post("/rentals/close", &close_rentals);
    register_activate_rewards(svr);
    register_resume_coupons(svr);
    svr.Post("/quotes/pin", &pin_quotes);
    svr.Post("/subscriptions/review/(.+)", &review_subscriptions);
    svr.Post("/listings/review", &review_listings);
    register_restore_registrations(svr);
    svr.Post("/reviews/restore", &restore_reviews);
    svr.Post("/events/batch/(.+)", &batch_events);
    register_pause_devices(svr);
    svr.Post("/claims/price", &price_claims);
    svr.Post("/branches/approve", &approve_branches);
    register_merge_leads(svr);
    register_assign_lessons(svr);
    svr.Post("/rentals/restore", &restore_rentals);
    register_rate_subscriptions(svr);
    register_reserve_shipments(svr);
    svr.Post("/loans/merge", &merge_loans);
    svr.Post("/subscriptions/rank", &rank_subscriptions);
    svr.Post("/installments/reschedule", &reschedule_installments);
    svr.Post("/fulfillments/extend", &extend_fulfillments);
    svr.Post("/budgets/publish", &publish_budgets);
    svr.Post("/tenants/publish", &publish_tenants);
    register_activate_inspections(svr);
    register_pin_leads(svr);
    register_update_discounts(svr);
    register_archive_accounts(svr);
    svr.Post("/campaigns/unlock", &unlock_campaigns);
    register_prioritize_periods(svr);
    register_reschedule_deliveries(svr);
    svr.Post("/discounts/extend", &extend_discounts);
    register_unlock_invoices(svr);
    register_update_itineraries(svr);
    register_schedule_campaigns(svr);
    svr.Post("/guests/resume/(.+)", &resume_guests);
    register_split_agreements(svr);
    svr.Post("/packages/update", &update_packages);
    register_list_carts(svr);
    register_tally_events(svr);
    register_finalize_lessons(svr);
    register_plan_donations(svr);
    register_restore_bookings(svr);
    svr.Post("/donations/merge", &merge_donations);
    svr.Post("/donations/finalize", &finalize_donations);
    svr.Post("/receipts/reassign", &reassign_receipts);
    register_estimate_itineraries(svr);
    register_confirm_invoices(svr);
    register_show_discounts(svr);
    svr.Post("/devices/suspend", &suspend_devices);
    svr.Post("/balances/batch", &batch_balances);
    svr.Post("/receipts/reopen", &reopen_receipts);
    register_transfer_guests(svr);
    svr.Post("/timesheets/summarize", &summarize_timesheets);
    register_duplicate_subscriptions(svr);
    register_split_events(svr);
    svr.Post("/loans/hold", &hold_loans);
    svr.Post("/rewards/reassign", &reassign_rewards);
    svr.Post("/devices/pin", &pin_devices);
    svr.Post("/plans/track/(.+)", &track_plans);
    svr.Post("/vehicles/schedule", &schedule_vehicles);
    svr.Post("/grants/reopen", &reopen_grants);
    register_hold_vouchers(svr);
    svr.Post("/collections/unlock", &unlock_collections);
    svr.Post("/appointments/reopen", &reopen_appointments);
    svr.Post("/facilities/assign", &assign_facilities);
    svr.Post("/prices/reassign", &reassign_prices);
    register_plan_stores(svr);
    svr.Post("/events/create", &create_events);
    register_extend_rentals(svr);
    register_detail_orders(svr);
    svr.Post("/portfolios/reserve", &reserve_portfolios);
    register_list_jobs(svr);
    register_split_coupons(svr);
    svr.Post("/stores/pin", &pin_stores);
    svr.Post("/departments/create", &create_departments);
    register_restore_partners(svr);
    register_settle_patients(svr);
    svr.Post("/campaigns/pause", &pause_campaigns);
    svr.Post("/units/reopen/(.+)", &reopen_units);
    svr.Post("/installments/lock", &lock_installments);
    register_rank_bids(svr);
    register_batch_projects(svr);
    register_schedule_expenses(svr);
    svr.Post("/partners/reassign", &reassign_partners);
    register_assign_menus(svr);
    register_finalize_itineraries(svr);
    register_track_articles(svr);
    svr.Post("/budgets/cancel", &cancel_budgets);
    register_summarize_shipments(svr);
    svr.Post("/portfolios/unlock/(.+)", &unlock_portfolios);
    svr.Post("/devices/duplicate", &duplicate_devices);
    svr.Post("/bookings/notify", &notify_bookings);
    register_reconcile_parcels(svr);
    svr.Post("/estimates/extend", &extend_estimates);
    register_prioritize_lessons(svr);
    svr.Post("/tickets/detail/(.+)", &detail_tickets);
    svr.Post("/portfolios/estimate", &estimate_portfolios);
    svr.Post("/products/hold", &hold_products);
    svr.Post("/rosters/submit", &submit_rosters);
    register_lock_listings(svr);
    svr.Post("/workorders/reconcile/(.+)", &reconcile_workorders);
    register_publish_channels(svr);
    register_hold_segments(svr);
    svr.Post("/payouts/reserve", &reserve_payouts);
    svr.Post("/forecasts/rank", &rank_forecasts);
    svr.Post("/contacts/create", &create_contacts);
    register_submit_menus(svr);
    svr.Post("/carts/transfer", &transfer_carts);
    svr.Post("/ratings/schedule", &schedule_ratings);
    register_cancel_jobs(svr);
    register_restore_deposits(svr);
    svr.Post("/wishlists/reserve", &reserve_wishlists);
    register_schedule_facilities(svr);
    register_pause_payouts(svr);
    svr.Post("/trips/list", &list_trips);
    svr.Post("/kits/pause", &pause_kits);
    svr.Post("/positions/reopen/(.+)", &reopen_positions);
    svr.Post("/stores/create", &create_stores);
    register_rate_promotions(svr);
    register_pause_patients(svr);
    svr.Post("/estimates/confirm/(.+)", &confirm_estimates);
    svr.Post("/partners/assign", &assign_partners);
    svr.Post("/ratings/finalize", &finalize_ratings);
    svr.Post("/periods/restore", &restore_periods);
    register_show_carriers(svr);
    register_summarize_menus(svr);
    register_reconcile_units(svr);
    register_duplicate_dispatches(svr);
    register_cancel_purchases(svr);
    register_estimate_tenants(svr);
    svr.Post("/ratings/reassign", &reassign_ratings);
    svr.Post("/timesheets/activate", &activate_timesheets);
    svr.Post("/leases/prioritize", &prioritize_leases);
    svr.Post("/branches/batch", &batch_branches);
    register_finalize_plans(svr);
    svr.Post("/registrations/pause", &pause_registrations);
    svr.Post("/trips/track", &track_trips);
    register_duplicate_leases(svr);
    svr.Post("/leases/rate", &rate_leases);
    register_rank_packages(svr);
    svr.Post("/allocations/merge", &merge_allocations);
    register_tally_purchases(svr);
    svr.Post("/discounts/cancel", &cancel_discounts);
    svr.Post("/campaigns/update", &update_campaigns);
    register_reschedule_accounts(svr);
    svr.Post("/warranties/reassign", &reassign_warranties);
    register_resume_prices(svr);
    register_tally_invoices(svr);
    register_price_lessons(svr);
    register_schedule_coupons(svr);
    register_unlock_discounts(svr);
    svr.Post("/plans/approve", &approve_plans);
    svr.Post("/receipts/estimate", &estimate_receipts);
    svr.Post("/visits/reconcile", &reconcile_visits);
    svr.Post("/invoices/schedule", &schedule_invoices);
    svr.Post("/deliveries/approve/(.+)", &approve_deliveries);
    svr.Post("/shipments/reopen", &reopen_shipments);
    svr.Post("/contracts/transfer", &transfer_contracts);
    register_update_invoices(svr);
    svr.Post("/milestones/schedule", &schedule_milestones);
    register_settle_parcels(svr);
    register_rate_deposits(svr);
    register_review_contacts(svr);
    svr.Post("/payouts/plan", &plan_payouts);
    svr.Post("/invoices/duplicate", &duplicate_invoices);
    register_hold_tours(svr);
    svr.Post("/rentals/track", &track_rentals);
    svr.Post("/transfers/assign", &assign_transfers);
    svr.Post("/suppliers/split", &split_suppliers);
    svr.Post("/departments/estimate", &estimate_departments);
    svr.Post("/trainings/duplicate", &duplicate_trainings);
    register_reschedule_campaigns(svr);
    register_reschedule_milestones(svr);
    svr.Post("/registrations/prioritize", &prioritize_registrations);
    svr.Post("/units/finalize", &finalize_units);
    svr.Post("/contacts/assign", &assign_contacts);
    register_schedule_receipts(svr);
    register_finalize_bids(svr);
    svr.Post("/rewards/duplicate", &duplicate_rewards);
    register_reserve_vehicles(svr);
    svr.Post("/articles/extend/(.+)", &extend_articles);
    svr.Post("/contacts/update", &update_contacts);
    register_resume_campaigns(svr);
    svr.Post("/vouchers/track", &track_vouchers);
    register_reassign_quotes(svr);
    svr.Post("/installments/list", &list_installments);
    register_create_branches(svr);
    register_pause_leads(svr);
    svr.Post("/subscriptions/split", &split_subscriptions);
    register_approve_tasks(svr);
    register_merge_vendors(svr);
    register_suspend_menus(svr);
    register_review_rosters(svr);
    svr.Post("/lots/schedule", &schedule_lots);
    register_pin_receipts(svr);
    register_rate_registrations(svr);
    register_update_refunds(svr);
    register_hold_subscriptions(svr);
    register_pause_vouchers(svr);
    svr.Post("/deliveries/finalize", &finalize_deliveries);
    register_split_jobs(svr);
    svr.Post("/locations/split", &split_locations);
    svr.Post("/returns/reopen", &reopen_returns);
    svr.Post("/subscriptions/suspend", &suspend_subscriptions);
    svr.Post("/claims/estimate", &estimate_claims);
    register_extend_transfers(svr);
    register_merge_facilities(svr);
    register_summarize_lessons(svr);
    svr.Post("/rewards/split", &split_rewards);
    register_track_orders(svr);
    register_pin_segments(svr);
    svr.Post("/vehicles/assign", &assign_vehicles);
    register_extend_jobs(svr);
    svr.Post("/leases/list", &list_leases);
    register_publish_timesheets(svr);
    svr.Post("/appointments/approve", &approve_appointments);
    register_merge_registrations(svr);
    svr.Post("/wishlists/pin/(.+)", &pin_wishlists);
    svr.Post("/parcels/schedule", &schedule_parcels);
    register_cancel_allocations(svr);
    svr.Post("/vehicles/publish", &publish_vehicles);
    svr.Post("/estimates/rank", &rank_estimates);
    svr.Post("/expenses/summarize/(.+)", &summarize_expenses);
    register_estimate_reviews(svr);
    register_price_refunds(svr);
    svr.Post("/returns/update", &update_returns);
    svr.Post("/patients/batch", &batch_patients);
    svr.Post("/departments/settle", &settle_departments);
    svr.Post("/lessons/settle", &settle_lessons);
    register_suspend_products(svr);
    register_publish_subscriptions(svr);
    svr.Post("/payouts/pin", &pin_payouts);
    register_duplicate_accounts(svr);
    register_suspend_vehicles(svr);
    register_reopen_fleets(svr);
    register_activate_campaigns(svr);
    svr.Post("/promotions/pause", &pause_promotions);
    register_create_surveys(svr);
    register_submit_accounts(svr);
    register_estimate_devices(svr);
    svr.Post("/channels/hold", &hold_channels);
    register_track_returns(svr);
    register_suspend_invoices(svr);
    svr.Post("/batches/merge", &merge_batches);
    svr.Post("/accounts/finalize", &finalize_accounts);
    svr.Post("/wishlists/detail", &detail_wishlists);
    register_publish_reservations(svr);
    svr.Post("/orders/price", &price_orders);
    register_plan_programs(svr);
    register_lock_courses(svr);
    svr.Post("/loans/finalize", &finalize_loans);
    svr.Post("/returns/batch", &batch_returns);
    register_update_grants(svr);
    svr.Post("/patients/resume", &resume_patients);
    register_batch_credits(svr);
    register_schedule_credits(svr);
    register_approve_transfers(svr);
    svr.Post("/forecasts/track", &track_forecasts);
    svr.Post("/inspections/pause", &pause_inspections);
    register_hold_refunds(svr);
    register_resume_proposals(svr);
    svr.Post("/surveys/pin", &pin_surveys);
    register_close_appointments(svr);
    register_duplicate_positions(svr);
    register_list_departments(svr);
    register_update_projects(svr);
    register_close_campaigns(svr);
    register_rate_articles(svr);
    svr.Post("/portfolios/reopen", &reopen_portfolios);
    svr.Post("/rosters/reconcile", &reconcile_rosters);
    svr.Post("/parcels/publish/(.+)", &publish_parcels);
    svr.Post("/leads/price", &price_leads);
    svr.Post("/portfolios/rank", &rank_portfolios);
    register_track_pledges(svr);
    svr.Post("/seasons/merge", &merge_seasons);
    register_rate_warranties(svr);
    register_price_wishlists(svr);
    svr.Post("/reservations/price/(.+)", &price_reservations);
    svr.Post("/payments/show", &show_payments);
    svr.Post("/lots/show", &show_lots);
    svr.Post("/returns/lock", &lock_returns);
    svr.Post("/quotes/summarize", &summarize_quotes);
    svr.Post("/products/track", &track_products);
    register_restore_benefits(svr);
    svr.Post("/benefits/duplicate", &duplicate_benefits);
    svr.Post("/patients/activate", &activate_patients);
    register_reassign_listings(svr);
    svr.Post("/plans/resume", &resume_plans);
    svr.Post("/reviews/reschedule/(.+)", &reschedule_reviews);
    register_schedule_fulfillments(svr);
    register_tally_memberships(svr);
    register_detail_devices(svr);
    svr.Post("/donations/submit", &submit_donations);
    register_lock_reservations(svr);
    svr.Post("/collections/approve", &approve_collections);
    svr.Post("/clinics/merge/(.+)", &merge_clinics);
    svr.Post("/contracts/reconcile", &reconcile_contracts);
    register_plan_prices(svr);
    svr.Post("/loans/update/(.+)", &update_loans);
    register_batch_drivers(svr);
    svr.Post("/shipments/resume", &resume_shipments);
    svr.Post("/credits/finalize", &finalize_credits);
    svr.Post("/contracts/extend", &extend_contracts);
    svr.Post("/tenants/reconcile", &reconcile_tenants);
    svr.Post("/coupons/track", &track_coupons);
    register_schedule_tours(svr);
    svr.Post("/prices/list", &list_prices);
    register_activate_shipments(svr);
    register_rate_wishlists(svr);
    register_summarize_venues(svr);
    register_list_workorders(svr);
    register_cancel_donations(svr);
    svr.Post("/memberships/plan", &plan_memberships);
    svr.Post("/proposals/rate", &rate_proposals);
    svr.Post("/reservations/prioritize", &prioritize_reservations);
    register_show_positions(svr);
    svr.Post("/pickups/rank", &rank_pickups);
    register_archive_listings(svr);
    svr.Post("/categories/update", &update_categories);
    svr.Post("/pickups/confirm", &confirm_pickups);
    svr.Post("/projects/archive", &archive_projects);
    svr.Post("/clinics/show", &show_clinics);
    svr.Post("/bids/cancel", &cancel_bids);
    register_assign_trainings(svr);
    register_create_receipts(svr);
    svr.Post("/discounts/lock", &lock_discounts);
    register_estimate_appointments(svr);
    register_split_carts(svr);
    register_split_portfolios(svr);
    svr.Post("/stores/rank", &rank_stores);
    svr.Post("/menus/restore", &restore_menus);
    svr.Post("/trips/reconcile", &reconcile_trips);
    svr.Post("/periods/show", &show_periods);
    svr.Post("/accounts/split/(.+)", &split_accounts);
    register_update_programs(svr);
}
