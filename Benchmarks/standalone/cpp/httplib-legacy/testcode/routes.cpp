#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

void pause_events(const httplib::Request &, httplib::Response &);
void rank_fulfillments(const httplib::Request &, httplib::Response &);
void suspend_grants(const httplib::Request &, httplib::Response &);
void plan_leads(const httplib::Request &, httplib::Response &);
void register_settle_branches(httplib::Server &);
void settle_invoices(const httplib::Request &, httplib::Response &);
void extend_timesheets(const httplib::Request &, httplib::Response &);
void plan_units(const httplib::Request &, httplib::Response &);
void register_finalize_fulfillments(httplib::Server &);
void batch_proposals(const httplib::Request &, httplib::Response &);
struct ExtendLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_accounts(const httplib::Request &, httplib::Response &);
void reassign_clinics(const httplib::Request &, httplib::Response &);
void pause_channels(const httplib::Request &, httplib::Response &);
void register_plan_payouts(httplib::Server &);
struct CreateForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_wishlists(const httplib::Request &, httplib::Response &);
struct ReserveInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_rewards(const httplib::Request &, httplib::Response &);
struct ConfirmReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_projects(httplib::Server &);
void price_credits(const httplib::Request &, httplib::Response &);
void pause_milestones(const httplib::Request &, httplib::Response &);
void plan_partners(const httplib::Request &, httplib::Response &);
struct HoldContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_deliveries(const httplib::Request &, httplib::Response &);
void approve_channels(const httplib::Request &, httplib::Response &);
void prioritize_installments(const httplib::Request &, httplib::Response &);
void update_expenses(const httplib::Request &, httplib::Response &);
void split_reviews(const httplib::Request &, httplib::Response &);
void register_review_allocations(httplib::Server &);
void create_guests(const httplib::Request &, httplib::Response &);
struct ActivateMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_categories(const httplib::Request &, httplib::Response &);
void estimate_fleets(const httplib::Request &, httplib::Response &);
void register_rate_visits(httplib::Server &);
struct TrackJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_customers(const httplib::Request &, httplib::Response &);
struct PlanPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_timesheets(const httplib::Request &, httplib::Response &);
void approve_tours(const httplib::Request &, httplib::Response &);
void submit_plans(const httplib::Request &, httplib::Response &);
void pause_carriers(const httplib::Request &, httplib::Response &);
void update_subscriptions(const httplib::Request &, httplib::Response &);
void register_tally_tickets(httplib::Server &);
void price_deliveries(const httplib::Request &, httplib::Response &);
void reopen_partners(const httplib::Request &, httplib::Response &);
struct ResumeCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CancelExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PriceWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_leads(const httplib::Request &, httplib::Response &);
struct ReviewSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_locations(const httplib::Request &, httplib::Response &);
void summarize_pledges(const httplib::Request &, httplib::Response &);
struct ActivateGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_menus(const httplib::Request &, httplib::Response &);
void confirm_timesheets(const httplib::Request &, httplib::Response &);
void assign_bids(const httplib::Request &, httplib::Response &);
void rank_memberships(const httplib::Request &, httplib::Response &);
struct SummarizeContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reserve_registrations(httplib::Server &);
void summarize_accounts(const httplib::Request &, httplib::Response &);
void merge_grants(const httplib::Request &, httplib::Response &);
struct ScheduleCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_campaigns(const httplib::Request &, httplib::Response &);
struct SubmitVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_venues(const httplib::Request &, httplib::Response &);
struct ArchiveBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_inspections(const httplib::Request &, httplib::Response &);
void approve_allocations(const httplib::Request &, httplib::Response &);
void reassign_plans(const httplib::Request &, httplib::Response &);
void register_submit_registrations(httplib::Server &);
void rank_installments(const httplib::Request &, httplib::Response &);
void register_assign_customers(httplib::Server &);
struct RestorePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_promotions(const httplib::Request &, httplib::Response &);
struct ReviewBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_shifts(httplib::Server &);
void detail_workorders(const httplib::Request &, httplib::Response &);
void activate_timesheets(const httplib::Request &, httplib::Response &);
void register_rank_partners(httplib::Server &);
void detail_locations(const httplib::Request &, httplib::Response &);
void reopen_memberships(const httplib::Request &, httplib::Response &);
void register_batch_projects(httplib::Server &);
void register_archive_tickets(httplib::Server &);
void batch_deliveries(const httplib::Request &, httplib::Response &);
void rank_donations(const httplib::Request &, httplib::Response &);
void reassign_tasks(const httplib::Request &, httplib::Response &);
void hold_vehicles(const httplib::Request &, httplib::Response &);
struct MergeAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_milestones(const httplib::Request &, httplib::Response &);
void restore_deposits(const httplib::Request &, httplib::Response &);
void register_reconcile_vendors(httplib::Server &);
void batch_loans(const httplib::Request &, httplib::Response &);
void register_transfer_shipments(httplib::Server &);
void update_installments(const httplib::Request &, httplib::Response &);
void pause_assets(const httplib::Request &, httplib::Response &);
struct SplitMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_surveys(const httplib::Request &, httplib::Response &);
struct MergeExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_vehicles(httplib::Server &);
struct TrackCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_addresses(const httplib::Request &, httplib::Response &);
struct TallyInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_wishlists(httplib::Server &);
void reassign_trainings(const httplib::Request &, httplib::Response &);
struct ConfirmInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_claims(const httplib::Request &, httplib::Response &);
void split_jobs(const httplib::Request &, httplib::Response &);
void estimate_fulfillments(const httplib::Request &, httplib::Response &);
void resume_prescriptions(const httplib::Request &, httplib::Response &);
struct ClosePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_segments(const httplib::Request &, httplib::Response &);
void reserve_reviews(const httplib::Request &, httplib::Response &);
void pin_accounts(const httplib::Request &, httplib::Response &);
void review_projects(const httplib::Request &, httplib::Response &);
void reserve_grants(const httplib::Request &, httplib::Response &);
void prioritize_budgets(const httplib::Request &, httplib::Response &);
struct TrackVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_trips(const httplib::Request &, httplib::Response &);
void activate_events(const httplib::Request &, httplib::Response &);
void publish_prices(const httplib::Request &, httplib::Response &);
void update_projects(const httplib::Request &, httplib::Response &);
void register_confirm_purchases(httplib::Server &);
void register_show_stores(httplib::Server &);
void register_reschedule_lots(httplib::Server &);
void restore_claims(const httplib::Request &, httplib::Response &);
struct ScheduleShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_budgets(httplib::Server &);
struct AssignRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_products(const httplib::Request &, httplib::Response &);
struct ShowPartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_courses(const httplib::Request &, httplib::Response &);
void register_track_appointments(httplib::Server &);
struct ExtendStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_parcels(const httplib::Request &, httplib::Response &);
void approve_donations(const httplib::Request &, httplib::Response &);
struct PinShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_departments(const httplib::Request &, httplib::Response &);
void hold_tasks(const httplib::Request &, httplib::Response &);
void suspend_payments(const httplib::Request &, httplib::Response &);
void price_leases(const httplib::Request &, httplib::Response &);
struct ConfirmParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_loans(const httplib::Request &, httplib::Response &);
void register_list_reservations(httplib::Server &);
struct PlanWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_patients(const httplib::Request &, httplib::Response &);
struct SubmitCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_pickups(httplib::Server &);
struct SettleEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_fulfillments(httplib::Server &);
void lock_rentals(const httplib::Request &, httplib::Response &);
void unlock_accounts(const httplib::Request &, httplib::Response &);
void register_reserve_carts(httplib::Server &);
void restore_projects(const httplib::Request &, httplib::Response &);
void suspend_projects(const httplib::Request &, httplib::Response &);
void extend_bookings(const httplib::Request &, httplib::Response &);
void register_reopen_quotes(httplib::Server &);
struct EstimatePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_purchases(const httplib::Request &, httplib::Response &);
struct SuspendLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_itineraries(httplib::Server &);
void restore_workorders(const httplib::Request &, httplib::Response &);
void duplicate_tasks(const httplib::Request &, httplib::Response &);
void close_tickets(const httplib::Request &, httplib::Response &);
void prioritize_itineraries(const httplib::Request &, httplib::Response &);
struct EstimateReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_devices(const httplib::Request &, httplib::Response &);
void reserve_plans(const httplib::Request &, httplib::Response &);
void register_create_stores(httplib::Server &);
void register_notify_programs(httplib::Server &);
void show_facilities(const httplib::Request &, httplib::Response &);
struct MergePlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_shipments(httplib::Server &);
void reserve_warranties(const httplib::Request &, httplib::Response &);
void detail_payments(const httplib::Request &, httplib::Response &);
void summarize_badges(const httplib::Request &, httplib::Response &);
void archive_locations(const httplib::Request &, httplib::Response &);
struct CancelGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_discounts(const httplib::Request &, httplib::Response &);
struct PrioritizeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_events(const httplib::Request &, httplib::Response &);
void tally_addresses(const httplib::Request &, httplib::Response &);
void notify_trainings(const httplib::Request &, httplib::Response &);
struct EstimateDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_refunds(httplib::Server &);
struct RestoreSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_articles(const httplib::Request &, httplib::Response &);
struct ActivateFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_proposals(const httplib::Request &, httplib::Response &);
void register_summarize_prices(httplib::Server &);
void confirm_dispatches(const httplib::Request &, httplib::Response &);
struct ReviewDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_branches(const httplib::Request &, httplib::Response &);
void reconcile_teams(const httplib::Request &, httplib::Response &);
void pin_purchases(const httplib::Request &, httplib::Response &);
void register_resume_carts(httplib::Server &);
void transfer_warehouses(const httplib::Request &, httplib::Response &);
void duplicate_vouchers(const httplib::Request &, httplib::Response &);
void register_duplicate_carriers(httplib::Server &);
void register_publish_visits(httplib::Server &);
struct AssignWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PinRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_transfers(const httplib::Request &, httplib::Response &);
void register_tally_trips(httplib::Server &);
void register_suspend_vendors(httplib::Server &);
struct FinalizePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_projects(const httplib::Request &, httplib::Response &);
struct ReconcilePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_suspend_articles(httplib::Server &);
void reserve_leads(const httplib::Request &, httplib::Response &);
void lock_menus(const httplib::Request &, httplib::Response &);
struct TallyLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_bids(const httplib::Request &, httplib::Response &);
void cancel_warranties(const httplib::Request &, httplib::Response &);
void submit_installments(const httplib::Request &, httplib::Response &);
struct CreateProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_positions(const httplib::Request &, httplib::Response &);
void approve_warranties(const httplib::Request &, httplib::Response &);
void create_workorders(const httplib::Request &, httplib::Response &);
void finalize_tenants(const httplib::Request &, httplib::Response &);
void register_restore_courses(httplib::Server &);
void register_duplicate_credits(httplib::Server &);
struct ResumeReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_terms(const httplib::Request &, httplib::Response &);
void create_discounts(const httplib::Request &, httplib::Response &);
void summarize_bookings(const httplib::Request &, httplib::Response &);
void register_transfer_timesheets(httplib::Server &);
void register_notify_promotions(httplib::Server &);
void hold_subscriptions(const httplib::Request &, httplib::Response &);
void register_cancel_deliveries(httplib::Server &);
void extend_facilities(const httplib::Request &, httplib::Response &);
void activate_positions(const httplib::Request &, httplib::Response &);
struct HoldForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_segments(const httplib::Request &, httplib::Response &);
void publish_donations(const httplib::Request &, httplib::Response &);
void register_track_shipments(httplib::Server &);
void create_loans(const httplib::Request &, httplib::Response &);
void reassign_transfers(const httplib::Request &, httplib::Response &);
void reopen_devices(const httplib::Request &, httplib::Response &);
struct SettleAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_quotes(const httplib::Request &, httplib::Response &);
void track_suppliers(const httplib::Request &, httplib::Response &);
void assign_visits(const httplib::Request &, httplib::Response &);
void suspend_contracts(const httplib::Request &, httplib::Response &);
void assign_payouts(const httplib::Request &, httplib::Response &);
void register_estimate_donations(httplib::Server &);
struct RateMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_fleets(httplib::Server &);
void transfer_articles(const httplib::Request &, httplib::Response &);
struct ShowPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_clinics(const httplib::Request &, httplib::Response &);
void unlock_suppliers(const httplib::Request &, httplib::Response &);
struct UnlockDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_venues(httplib::Server &);
void summarize_benefits(const httplib::Request &, httplib::Response &);
struct PriceEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_fleets(const httplib::Request &, httplib::Response &);
void rate_jobs(const httplib::Request &, httplib::Response &);
void register_rate_rewards(httplib::Server &);
void settle_installments(const httplib::Request &, httplib::Response &);
struct CreateAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_purchases(const httplib::Request &, httplib::Response &);
struct ShowShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_coupons(httplib::Server &);
void register_activate_shipments(httplib::Server &);
void close_articles(const httplib::Request &, httplib::Response &);
void batch_wishlists(const httplib::Request &, httplib::Response &);
void close_vouchers(const httplib::Request &, httplib::Response &);
void register_transfer_devices(httplib::Server &);
void archive_warranties(const httplib::Request &, httplib::Response &);
void hold_facilities(const httplib::Request &, httplib::Response &);
void lock_tasks(const httplib::Request &, httplib::Response &);
void resume_teams(const httplib::Request &, httplib::Response &);
void rate_memberships(const httplib::Request &, httplib::Response &);
void update_dispatches(const httplib::Request &, httplib::Response &);
struct TransferGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_registrations(httplib::Server &);
void list_reviews(const httplib::Request &, httplib::Response &);
void register_reopen_patients(httplib::Server &);
void price_transfers(const httplib::Request &, httplib::Response &);
struct PricePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_coupons(httplib::Server &);
struct MergePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_leads(httplib::Server &);
void schedule_venues(const httplib::Request &, httplib::Response &);
void register_finalize_trainings(httplib::Server &);
struct ListEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_categories(const httplib::Request &, httplib::Response &);
struct PlanReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_jobs(const httplib::Request &, httplib::Response &);
void register_extend_seasons(httplib::Server &);
void register_suspend_menus(httplib::Server &);
void approve_trainings(const httplib::Request &, httplib::Response &);
void create_donations(const httplib::Request &, httplib::Response &);
void rank_carts(const httplib::Request &, httplib::Response &);
void archive_agreements(const httplib::Request &, httplib::Response &);
void batch_pledges(const httplib::Request &, httplib::Response &);
void rank_inspections(const httplib::Request &, httplib::Response &);
struct SplitDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_packages(httplib::Server &);
void register_prioritize_lots(httplib::Server &);
void reserve_segments(const httplib::Request &, httplib::Response &);
struct RankDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_rewards(httplib::Server &);
struct TrackListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_purchases(httplib::Server &);
void hold_agreements(const httplib::Request &, httplib::Response &);
struct NotifyMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_itineraries(httplib::Server &);
struct MergeInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_portfolios(httplib::Server &);
struct PublishPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_events(const httplib::Request &, httplib::Response &);
void reassign_dispatches(const httplib::Request &, httplib::Response &);
void resume_packages(const httplib::Request &, httplib::Response &);
struct PinCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_clinics(const httplib::Request &, httplib::Response &);
void rate_accounts(const httplib::Request &, httplib::Response &);
void pin_promotions(const httplib::Request &, httplib::Response &);
struct PriceRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_appointments(const httplib::Request &, httplib::Response &);
struct PrioritizeVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_benefits(const httplib::Request &, httplib::Response &);
void confirm_projects(const httplib::Request &, httplib::Response &);
void assign_memberships(const httplib::Request &, httplib::Response &);
void pin_quotes(const httplib::Request &, httplib::Response &);
struct RateWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_timesheets(const httplib::Request &, httplib::Response &);
void assign_bookings(const httplib::Request &, httplib::Response &);
void confirm_campaigns(const httplib::Request &, httplib::Response &);
void resume_leads(const httplib::Request &, httplib::Response &);
void plan_categories(const httplib::Request &, httplib::Response &);
void register_price_suppliers(httplib::Server &);
struct SubmitParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_itineraries(const httplib::Request &, httplib::Response &);
void approve_claims(const httplib::Request &, httplib::Response &);
void extend_vouchers(const httplib::Request &, httplib::Response &);
void hold_drivers(const httplib::Request &, httplib::Response &);
void detail_channels(const httplib::Request &, httplib::Response &);
struct DetailPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ExtendTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_parcels(httplib::Server &);
struct FinalizeRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_unlock_refunds(httplib::Server &);
struct ListSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_bookings(const httplib::Request &, httplib::Response &);
void reschedule_allocations(const httplib::Request &, httplib::Response &);
void restore_forecasts(const httplib::Request &, httplib::Response &);
void assign_warranties(const httplib::Request &, httplib::Response &);
void batch_fleets(const httplib::Request &, httplib::Response &);
void approve_bids(const httplib::Request &, httplib::Response &);
void approve_plans(const httplib::Request &, httplib::Response &);
void reopen_credits(const httplib::Request &, httplib::Response &);
struct ReconcilePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void transfer_rentals(const httplib::Request &, httplib::Response &);
struct ShowPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ScheduleInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_surveys(const httplib::Request &, httplib::Response &);
void register_detail_returns(httplib::Server &);
struct RescheduleTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_fulfillments(httplib::Server &);
void pause_jobs(const httplib::Request &, httplib::Response &);
void suspend_seasons(const httplib::Request &, httplib::Response &);
struct DuplicateRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CreateInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_units(const httplib::Request &, httplib::Response &);
struct UnlockShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_teams(const httplib::Request &, httplib::Response &);
void register_detail_partners(httplib::Server &);
struct BatchOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct AssignWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_shipments(const httplib::Request &, httplib::Response &);
struct TallyFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_visits(const httplib::Request &, httplib::Response &);
struct ReassignAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_devices(const httplib::Request &, httplib::Response &);
void lock_reservations(const httplib::Request &, httplib::Response &);
void resume_agreements(const httplib::Request &, httplib::Response &);
void register_notify_expenses(httplib::Server &);
void review_fulfillments(const httplib::Request &, httplib::Response &);
void rank_portfolios(const httplib::Request &, httplib::Response &);
struct RateTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_events(const httplib::Request &, httplib::Response &);
void summarize_workorders(const httplib::Request &, httplib::Response &);
struct TransferBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_batches(httplib::Server &);
struct ExtendReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_estimates(httplib::Server &);
void register_publish_appointments(httplib::Server &);
struct ReconcileCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_fulfillments(httplib::Server &);
void unlock_expenses(const httplib::Request &, httplib::Response &);
struct EstimateProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_courses(httplib::Server &);
void register_review_periods(httplib::Server &);
void register_approve_receipts(httplib::Server &);
void register_settle_pickups(httplib::Server &);
void create_trips(const httplib::Request &, httplib::Response &);
void track_ratings(const httplib::Request &, httplib::Response &);
void rate_trips(const httplib::Request &, httplib::Response &);
void rank_deliveries(const httplib::Request &, httplib::Response &);
void restore_articles(const httplib::Request &, httplib::Response &);
void create_leads(const httplib::Request &, httplib::Response &);
void tally_units(const httplib::Request &, httplib::Response &);
void archive_kits(const httplib::Request &, httplib::Response &);
struct ResumeSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_vendors(const httplib::Request &, httplib::Response &);
void assign_plans(const httplib::Request &, httplib::Response &);
void pin_badges(const httplib::Request &, httplib::Response &);
void list_tickets(const httplib::Request &, httplib::Response &);
void restore_balances(const httplib::Request &, httplib::Response &);
struct ResumeEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_reviews(httplib::Server &);
void register_reschedule_badges(httplib::Server &);
void register_activate_lots(httplib::Server &);
void price_courses(const httplib::Request &, httplib::Response &);
void rank_campaigns(const httplib::Request &, httplib::Response &);
struct SettleLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_tours(httplib::Server &);
struct PriceAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_stores(httplib::Server &);
void split_accounts(const httplib::Request &, httplib::Response &);
void publish_coupons(const httplib::Request &, httplib::Response &);
void register_publish_credits(httplib::Server &);
void restore_leases(const httplib::Request &, httplib::Response &);
struct ApproveExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_loans(httplib::Server &);
void register_merge_bookings(httplib::Server &);
void register_resume_rentals(httplib::Server &);
struct PlanCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_clinics(httplib::Server &);
void register_confirm_loans(httplib::Server &);
void cancel_ratings(const httplib::Request &, httplib::Response &);
struct UpdateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_products(const httplib::Request &, httplib::Response &);
struct RescheduleRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_rentals(httplib::Server &);
void register_notify_coupons(httplib::Server &);
void update_promotions(const httplib::Request &, httplib::Response &);
struct PlanDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_allocations(httplib::Server &);
void register_suspend_rosters(httplib::Server &);
void suspend_drivers(const httplib::Request &, httplib::Response &);
void approve_fleets(const httplib::Request &, httplib::Response &);
struct RateSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_balances(const httplib::Request &, httplib::Response &);
void publish_enrollments(const httplib::Request &, httplib::Response &);
void pause_lessons(const httplib::Request &, httplib::Response &);
void approve_parcels(const httplib::Request &, httplib::Response &);
void reopen_itineraries(const httplib::Request &, httplib::Response &);
struct BatchAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_milestones(const httplib::Request &, httplib::Response &);
void plan_pickups(const httplib::Request &, httplib::Response &);
void create_appointments(const httplib::Request &, httplib::Response &);
void schedule_products(const httplib::Request &, httplib::Response &);
void register_finalize_receipts(httplib::Server &);
void submit_pickups(const httplib::Request &, httplib::Response &);
void activate_orders(const httplib::Request &, httplib::Response &);
struct SuspendPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_tours(const httplib::Request &, httplib::Response &);
void register_reserve_reservations(httplib::Server &);
void resume_campaigns(const httplib::Request &, httplib::Response &);
struct ScheduleBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_returns(const httplib::Request &, httplib::Response &);
void split_wishlists(const httplib::Request &, httplib::Response &);
struct UnlockDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_prices(const httplib::Request &, httplib::Response &);
void register_approve_categories(httplib::Server &);
struct DuplicateForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_rewards(const httplib::Request &, httplib::Response &);
void list_vehicles(const httplib::Request &, httplib::Response &);
struct ReassignGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_forecasts(httplib::Server &);
void show_receipts(const httplib::Request &, httplib::Response &);
struct ReserveLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_rentals(const httplib::Request &, httplib::Response &);
void reopen_loans(const httplib::Request &, httplib::Response &);
struct ApproveJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_schedule_milestones(httplib::Server &);
void detail_shipments(const httplib::Request &, httplib::Response &);
struct TallyPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_addresses(const httplib::Request &, httplib::Response &);
void register_hold_inspections(httplib::Server &);
void register_split_quotes(httplib::Server &);
void register_reserve_devices(httplib::Server &);
struct FinalizeLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_surveys(httplib::Server &);
struct LockVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_transfers(const httplib::Request &, httplib::Response &);
void pause_credits(const httplib::Request &, httplib::Response &);
void register_summarize_programs(httplib::Server &);
void register_schedule_vouchers(httplib::Server &);
void merge_suppliers(const httplib::Request &, httplib::Response &);
struct ReserveInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_loans(httplib::Server &);
void register_reserve_deliveries(httplib::Server &);
void settle_forecasts(const httplib::Request &, httplib::Response &);
void show_bids(const httplib::Request &, httplib::Response &);
struct ScheduleToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_budgets(httplib::Server &);
void restore_benefits(const httplib::Request &, httplib::Response &);
void reassign_vehicles(const httplib::Request &, httplib::Response &);
void activate_ratings(const httplib::Request &, httplib::Response &);
void hold_milestones(const httplib::Request &, httplib::Response &);
struct DetailFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_trips(const httplib::Request &, httplib::Response &);
void register_split_receipts(httplib::Server &);
void register_cancel_discounts(httplib::Server &);
void register_transfer_channels(httplib::Server &);
struct DetailBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_discounts(const httplib::Request &, httplib::Response &);
void register_reassign_surveys(httplib::Server &);
void finalize_deposits(const httplib::Request &, httplib::Response &);
struct TallyLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_carts(httplib::Server &);
void register_unlock_deposits(httplib::Server &);
void register_restore_bookings(httplib::Server &);
struct SuspendTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct HoldAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_deliveries(httplib::Server &);
struct UpdatePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_bookings(httplib::Server &);
void register_list_partners(httplib::Server &);
struct ListPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_donations(const httplib::Request &, httplib::Response &);
struct RateVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_surveys(httplib::Server &);
void review_agreements(const httplib::Request &, httplib::Response &);
struct ReconcileCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_purchases(httplib::Server &);
void assign_quotes(const httplib::Request &, httplib::Response &);
void submit_vehicles(const httplib::Request &, httplib::Response &);
struct PauseDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_tenants(httplib::Server &);
void assign_inspections(const httplib::Request &, httplib::Response &);
void estimate_kits(const httplib::Request &, httplib::Response &);
void register_estimate_branches(httplib::Server &);
void register_unlock_trainings(httplib::Server &);
void prioritize_locations(const httplib::Request &, httplib::Response &);
void reschedule_payments(const httplib::Request &, httplib::Response &);
void reserve_packages(const httplib::Request &, httplib::Response &);
void reconcile_deposits(const httplib::Request &, httplib::Response &);
void cancel_rentals(const httplib::Request &, httplib::Response &);
void review_balances(const httplib::Request &, httplib::Response &);
struct EstimateCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_donations(const httplib::Request &, httplib::Response &);
void register_estimate_refunds(httplib::Server &);
struct ConfirmCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_carts(const httplib::Request &, httplib::Response &);
struct ScheduleVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_tasks(const httplib::Request &, httplib::Response &);
struct TransferParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_surveys(httplib::Server &);
void create_units(const httplib::Request &, httplib::Response &);
struct SummarizeToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_grants(const httplib::Request &, httplib::Response &);
void duplicate_products(const httplib::Request &, httplib::Response &);
struct ActivateCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_guests(httplib::Server &);
struct PrioritizeSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_events(const httplib::Request &, httplib::Response &);
struct HoldItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SettleReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_surveys(const httplib::Request &, httplib::Response &);
void register_show_bookings(httplib::Server &);
struct ScheduleExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_campaigns(const httplib::Request &, httplib::Response &);
void hold_memberships(const httplib::Request &, httplib::Response &);
struct ReconcilePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_warehouses(httplib::Server &);
void settle_campaigns(const httplib::Request &, httplib::Response &);
void register_reassign_promotions(httplib::Server &);
struct PublishProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_packages(const httplib::Request &, httplib::Response &);
void review_deposits(const httplib::Request &, httplib::Response &);
void price_coupons(const httplib::Request &, httplib::Response &);
void publish_expenses(const httplib::Request &, httplib::Response &);
struct ConfirmRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_rentals(const httplib::Request &, httplib::Response &);
void reschedule_itineraries(const httplib::Request &, httplib::Response &);
void approve_batches(const httplib::Request &, httplib::Response &);
void submit_leases(const httplib::Request &, httplib::Response &);
void register_review_subscriptions(httplib::Server &);
void merge_seasons(const httplib::Request &, httplib::Response &);
void register_publish_carriers(httplib::Server &);
struct UpdateOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_schedule_tenants(httplib::Server &);
struct SettleDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_prices(httplib::Server &);
void reconcile_collections(const httplib::Request &, httplib::Response &);
void schedule_tickets(const httplib::Request &, httplib::Response &);
struct NotifyCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_positions(httplib::Server &);
void register_review_courses(httplib::Server &);
void register_assign_patients(httplib::Server &);
void reopen_periods(const httplib::Request &, httplib::Response &);
void register_close_contracts(httplib::Server &);
struct ReconcileQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_devices(httplib::Server &);
void summarize_forecasts(const httplib::Request &, httplib::Response &);
void register_submit_channels(httplib::Server &);
void pause_expenses(const httplib::Request &, httplib::Response &);
void register_prioritize_quotes(httplib::Server &);
void register_close_milestones(httplib::Server &);
void register_cancel_parcels(httplib::Server &);
void register_confirm_vehicles(httplib::Server &);
void detail_agreements(const httplib::Request &, httplib::Response &);
void publish_patients(const httplib::Request &, httplib::Response &);
void tally_segments(const httplib::Request &, httplib::Response &);
struct ExtendRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_pledges(const httplib::Request &, httplib::Response &);
void activate_trainings(const httplib::Request &, httplib::Response &);
void register_rank_packages(httplib::Server &);
void reassign_assets(const httplib::Request &, httplib::Response &);
void pin_tenants(const httplib::Request &, httplib::Response &);
void finalize_vehicles(const httplib::Request &, httplib::Response &);
struct MergeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_reviews(httplib::Server &);
void summarize_customers(const httplib::Request &, httplib::Response &);
void batch_bids(const httplib::Request &, httplib::Response &);
struct SummarizeAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_pledges(const httplib::Request &, httplib::Response &);
struct SettleMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TrackPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_reservations(const httplib::Request &, httplib::Response &);
void schedule_assets(const httplib::Request &, httplib::Response &);
void confirm_contracts(const httplib::Request &, httplib::Response &);
struct ReassignStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_plans(const httplib::Request &, httplib::Response &);
void archive_branches(const httplib::Request &, httplib::Response &);
void register_prioritize_contracts(httplib::Server &);
void register_reconcile_reservations(httplib::Server &);
void schedule_departments(const httplib::Request &, httplib::Response &);
struct PinPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_reviews(const httplib::Request &, httplib::Response &);
void price_vouchers(const httplib::Request &, httplib::Response &);
struct ListCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_loans(httplib::Server &);
struct ReserveWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_trainings(const httplib::Request &, httplib::Response &);
void register_rank_wishlists(httplib::Server &);
struct BatchBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_stores(const httplib::Request &, httplib::Response &);
void reschedule_visits(const httplib::Request &, httplib::Response &);
struct SuspendInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_drivers(const httplib::Request &, httplib::Response &);
void merge_installments(const httplib::Request &, httplib::Response &);
void reschedule_lessons(const httplib::Request &, httplib::Response &);
struct ScheduleReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ClosePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_claims(const httplib::Request &, httplib::Response &);
struct RateBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_appointments(const httplib::Request &, httplib::Response &);
void register_tally_drivers(httplib::Server &);
struct PrioritizeParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_collections(const httplib::Request &, httplib::Response &);
void publish_positions(const httplib::Request &, httplib::Response &);
void register_approve_visits(httplib::Server &);
void reassign_claims(const httplib::Request &, httplib::Response &);
void register_lock_appointments(httplib::Server &);
void reassign_warranties(const httplib::Request &, httplib::Response &);
void cancel_devices(const httplib::Request &, httplib::Response &);
void track_contracts(const httplib::Request &, httplib::Response &);
void register_resume_tickets(httplib::Server &);
void update_patients(const httplib::Request &, httplib::Response &);
void unlock_quotes(const httplib::Request &, httplib::Response &);
void register_tally_terms(httplib::Server &);
void register_submit_portfolios(httplib::Server &);
void pin_patients(const httplib::Request &, httplib::Response &);
void settle_patients(const httplib::Request &, httplib::Response &);
void lock_returns(const httplib::Request &, httplib::Response &);
struct PriceTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_bids(const httplib::Request &, httplib::Response &);
void activate_expenses(const httplib::Request &, httplib::Response &);
void register_finalize_expenses(httplib::Server &);
struct RankItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_benefits(httplib::Server &);
void register_suspend_categories(httplib::Server &);
struct LockPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_registrations(const httplib::Request &, httplib::Response &);
void schedule_orders(const httplib::Request &, httplib::Response &);
void lock_purchases(const httplib::Request &, httplib::Response &);
void register_show_tenants(httplib::Server &);
void register_rank_channels(httplib::Server &);
void reschedule_venues(const httplib::Request &, httplib::Response &);
void reassign_itineraries(const httplib::Request &, httplib::Response &);
void resume_menus(const httplib::Request &, httplib::Response &);
void reopen_departments(const httplib::Request &, httplib::Response &);
void estimate_channels(const httplib::Request &, httplib::Response &);
struct EstimateWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_promotions(const httplib::Request &, httplib::Response &);
struct ShowClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_grants(const httplib::Request &, httplib::Response &);
void rank_teams(const httplib::Request &, httplib::Response &);
void schedule_kits(const httplib::Request &, httplib::Response &);
void summarize_lessons(const httplib::Request &, httplib::Response &);
void register_transfer_collections(httplib::Server &);
void activate_itineraries(const httplib::Request &, httplib::Response &);
void merge_channels(const httplib::Request &, httplib::Response &);
void finalize_vendors(const httplib::Request &, httplib::Response &);
void register_track_deposits(httplib::Server &);
void extend_products(const httplib::Request &, httplib::Response &);
struct BatchEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_contracts(httplib::Server &);
struct PlanLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pause_estimates(httplib::Server &);
void finalize_quotes(const httplib::Request &, httplib::Response &);
void cancel_locations(const httplib::Request &, httplib::Response &);
void summarize_fulfillments(const httplib::Request &, httplib::Response &);
void plan_customers(const httplib::Request &, httplib::Response &);
struct CancelReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_drivers(const httplib::Request &, httplib::Response &);
void pause_ratings(const httplib::Request &, httplib::Response &);
void merge_positions(const httplib::Request &, httplib::Response &);
struct TallyFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void submit_rosters(const httplib::Request &, httplib::Response &);
void register_summarize_clinics(httplib::Server &);
void update_tasks(const httplib::Request &, httplib::Response &);
void price_locations(const httplib::Request &, httplib::Response &);
void close_addresses(const httplib::Request &, httplib::Response &);
void plan_deliveries(const httplib::Request &, httplib::Response &);
struct RatePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_periods(const httplib::Request &, httplib::Response &);
void register_estimate_prices(httplib::Server &);
void summarize_warranties(const httplib::Request &, httplib::Response &);
void register_reopen_shifts(httplib::Server &);
void register_detail_transfers(httplib::Server &);
void close_venues(const httplib::Request &, httplib::Response &);
void reassign_departments(const httplib::Request &, httplib::Response &);
void hold_fleets(const httplib::Request &, httplib::Response &);
void tally_tasks(const httplib::Request &, httplib::Response &);
struct SettleBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_channels(const httplib::Request &, httplib::Response &);
struct LockTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_lots(const httplib::Request &, httplib::Response &);
void reserve_stores(const httplib::Request &, httplib::Response &);
struct ReassignLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReserveEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_positions(const httplib::Request &, httplib::Response &);
void register_confirm_venues(httplib::Server &);
struct ArchiveRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_shipments(httplib::Server &);
struct ShowDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_promotions(const httplib::Request &, httplib::Response &);
void register_approve_credits(httplib::Server &);
struct SummarizePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_locations(const httplib::Request &, httplib::Response &);
void archive_categories(const httplib::Request &, httplib::Response &);
struct NotifyPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_terms(const httplib::Request &, httplib::Response &);
void register_reopen_deposits(httplib::Server &);
void register_list_estimates(httplib::Server &);
void register_reschedule_events(httplib::Server &);
void register_reserve_customers(httplib::Server &);
void register_transfer_lessons(httplib::Server &);
struct DetailSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_appointments(const httplib::Request &, httplib::Response &);
void update_discounts(const httplib::Request &, httplib::Response &);
void assign_tasks(const httplib::Request &, httplib::Response &);
void register_reopen_balances(httplib::Server &);
void rate_orders(const httplib::Request &, httplib::Response &);
void extend_assets(const httplib::Request &, httplib::Response &);
struct ShowDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_carts(const httplib::Request &, httplib::Response &);
void hold_leases(const httplib::Request &, httplib::Response &);
void price_carts(const httplib::Request &, httplib::Response &);
void update_assets(const httplib::Request &, httplib::Response &);
struct TallyCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_products(const httplib::Request &, httplib::Response &);
struct LockBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_courses(const httplib::Request &, httplib::Response &);
struct ActivatePortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_guests(const httplib::Request &, httplib::Response &);
struct RestorePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_parcels(const httplib::Request &, httplib::Response &);
void register_reassign_channels(httplib::Server &);
struct SuspendShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_lots(httplib::Server &);
void pin_shipments(const httplib::Request &, httplib::Response &);
void transfer_agreements(const httplib::Request &, httplib::Response &);
void register_close_stores(httplib::Server &);
void reserve_parcels(const httplib::Request &, httplib::Response &);
struct NotifyBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_submit_invoices(httplib::Server &);
void register_create_dispatches(httplib::Server &);
void register_restore_teams(httplib::Server &);
void reconcile_guests(const httplib::Request &, httplib::Response &);
struct ResumeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_accounts(httplib::Server &);
void transfer_refunds(const httplib::Request &, httplib::Response &);
struct TallyBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_listings(const httplib::Request &, httplib::Response &);
struct ShowBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_teams(const httplib::Request &, httplib::Response &);
void finalize_menus(const httplib::Request &, httplib::Response &);
void reserve_trips(const httplib::Request &, httplib::Response &);
struct AssignWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_packages(const httplib::Request &, httplib::Response &);
void hold_addresses(const httplib::Request &, httplib::Response &);
void track_coupons(const httplib::Request &, httplib::Response &);
void prioritize_trainings(const httplib::Request &, httplib::Response &);
void batch_partners(const httplib::Request &, httplib::Response &);
void restore_kits(const httplib::Request &, httplib::Response &);
void register_hold_visits(httplib::Server &);
void estimate_shipments(const httplib::Request &, httplib::Response &);
void register_restore_returns(httplib::Server &);
void register_reassign_units(httplib::Server &);
void register_tally_portfolios(httplib::Server &);
struct ArchiveVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_teams(httplib::Server &);
void review_trips(const httplib::Request &, httplib::Response &);
void register_extend_payouts(httplib::Server &);
void summarize_receipts(const httplib::Request &, httplib::Response &);
void batch_badges(const httplib::Request &, httplib::Response &);
void register_approve_purchases(httplib::Server &);
struct TrackWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_refunds(httplib::Server &);
void duplicate_inspections(const httplib::Request &, httplib::Response &);
struct SplitPromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_parcels(httplib::Server &);
void show_reviews(const httplib::Request &, httplib::Response &);
void register_review_reservations(httplib::Server &);
struct RestoreTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_drivers(const httplib::Request &, httplib::Response &);
void track_plans(const httplib::Request &, httplib::Response &);
void assign_ratings(const httplib::Request &, httplib::Response &);
struct TransferRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_listings(const httplib::Request &, httplib::Response &);
struct RankProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_lessons(const httplib::Request &, httplib::Response &);
void reschedule_purchases(const httplib::Request &, httplib::Response &);
void schedule_loans(const httplib::Request &, httplib::Response &);
struct DuplicateListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_wishlists(const httplib::Request &, httplib::Response &);
struct UnlockArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_leases(const httplib::Request &, httplib::Response &);
void activate_donations(const httplib::Request &, httplib::Response &);
struct SubmitSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_loans(const httplib::Request &, httplib::Response &);
void detail_receipts(const httplib::Request &, httplib::Response &);
void restore_expenses(const httplib::Request &, httplib::Response &);
void register_create_departments(httplib::Server &);
void register_summarize_payouts(httplib::Server &);
void rank_rentals(const httplib::Request &, httplib::Response &);
void register_publish_refunds(httplib::Server &);
struct MergeTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_wishlists(const httplib::Request &, httplib::Response &);
void lock_facilities(const httplib::Request &, httplib::Response &);
struct ReassignTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_inspections(const httplib::Request &, httplib::Response &);
void register_create_coupons(httplib::Server &);
struct TransferWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_refunds(const httplib::Request &, httplib::Response &);
void register_unlock_leases(httplib::Server &);
void estimate_seasons(const httplib::Request &, httplib::Response &);
void register_extend_donations(httplib::Server &);
void rank_milestones(const httplib::Request &, httplib::Response &);
struct RankLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_memberships(httplib::Server &);
struct ReviewClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_seasons(const httplib::Request &, httplib::Response &);
void activate_reservations(const httplib::Request &, httplib::Response &);
struct SubmitDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_invoices(const httplib::Request &, httplib::Response &);
void register_merge_products(httplib::Server &);
struct ReassignCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_locations(const httplib::Request &, httplib::Response &);
void reassign_receipts(const httplib::Request &, httplib::Response &);
void batch_warranties(const httplib::Request &, httplib::Response &);
void register_finalize_portfolios(httplib::Server &);
void pause_products(const httplib::Request &, httplib::Response &);
void finalize_enrollments(const httplib::Request &, httplib::Response &);
struct PrioritizeTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_fulfillments(httplib::Server &);
void transfer_returns(const httplib::Request &, httplib::Response &);
void update_seasons(const httplib::Request &, httplib::Response &);
void reconcile_devices(const httplib::Request &, httplib::Response &);
void resume_programs(const httplib::Request &, httplib::Response &);
void register_pin_courses(httplib::Server &);
void register_lock_articles(httplib::Server &);
struct FinalizeSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_reservations(const httplib::Request &, httplib::Response &);
void extend_lots(const httplib::Request &, httplib::Response &);
void review_estimates(const httplib::Request &, httplib::Response &);
void hold_ratings(const httplib::Request &, httplib::Response &);
void register_tally_products(httplib::Server &);
struct SummarizePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_partners(httplib::Server &);
void transfer_shifts(const httplib::Request &, httplib::Response &);
struct PublishInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_prioritize_wishlists(httplib::Server &);
struct PlanArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_projects(httplib::Server &);
struct PlanAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_balances(const httplib::Request &, httplib::Response &);
void register_notify_teams(httplib::Server &);
void list_agreements(const httplib::Request &, httplib::Response &);
struct FinalizeBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_stores(const httplib::Request &, httplib::Response &);
struct PauseMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_guests(const httplib::Request &, httplib::Response &);
void reserve_payouts(const httplib::Request &, httplib::Response &);
void notify_events(const httplib::Request &, httplib::Response &);
struct PauseShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_reviews(const httplib::Request &, httplib::Response &);
void pause_fleets(const httplib::Request &, httplib::Response &);
void finalize_packages(const httplib::Request &, httplib::Response &);
void register_schedule_trips(httplib::Server &);
void plan_channels(const httplib::Request &, httplib::Response &);
struct NotifyVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rate_campaigns(httplib::Server &);
void register_hold_shipments(httplib::Server &);
struct ReconcileRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_workorders(const httplib::Request &, httplib::Response &);
void merge_leases(const httplib::Request &, httplib::Response &);
void register_archive_receipts(httplib::Server &);
void duplicate_prices(const httplib::Request &, httplib::Response &);
void assign_contracts(const httplib::Request &, httplib::Response &);
void extend_batches(const httplib::Request &, httplib::Response &);
struct ShowProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_tours(const httplib::Request &, httplib::Response &);
void update_payments(const httplib::Request &, httplib::Response &);
void notify_parcels(const httplib::Request &, httplib::Response &);
void register_activate_deposits(httplib::Server &);
struct ApproveBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_timesheets(const httplib::Request &, httplib::Response &);
void schedule_addresses(const httplib::Request &, httplib::Response &);
void list_accounts(const httplib::Request &, httplib::Response &);
struct ReconcileVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_clinics(const httplib::Request &, httplib::Response &);
void register_activate_claims(httplib::Server &);
void register_submit_prescriptions(httplib::Server &);
void register_extend_deposits(httplib::Server &);
void pin_venues(const httplib::Request &, httplib::Response &);
void register_reconcile_courses(httplib::Server &);
struct ReserveWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_subscriptions(const httplib::Request &, httplib::Response &);
void notify_carts(const httplib::Request &, httplib::Response &);
struct PinPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_positions(const httplib::Request &, httplib::Response &);
void approve_shifts(const httplib::Request &, httplib::Response &);
void batch_channels(const httplib::Request &, httplib::Response &);
void register_summarize_venues(httplib::Server &);
void assign_terms(const httplib::Request &, httplib::Response &);
struct CreateBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_timesheets(const httplib::Request &, httplib::Response &);
struct PriceReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TransferLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_forecasts(const httplib::Request &, httplib::Response &);
void update_visits(const httplib::Request &, httplib::Response &);
void register_submit_grants(httplib::Server &);
struct ReserveContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_itineraries(const httplib::Request &, httplib::Response &);
void activate_dispatches(const httplib::Request &, httplib::Response &);
struct PlanInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_enrollments(const httplib::Request &, httplib::Response &);
void restore_deliveries(const httplib::Request &, httplib::Response &);
void register_publish_campaigns(httplib::Server &);
void tally_purchases(const httplib::Request &, httplib::Response &);
void assign_receipts(const httplib::Request &, httplib::Response &);
struct ReviewReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_venues(const httplib::Request &, httplib::Response &);
struct UpdatePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_payments(const httplib::Request &, httplib::Response &);
void prioritize_plans(const httplib::Request &, httplib::Response &);
struct DuplicateCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_forecasts(httplib::Server &);
void suspend_prices(const httplib::Request &, httplib::Response &);
void hold_tickets(const httplib::Request &, httplib::Response &);
void tally_courses(const httplib::Request &, httplib::Response &);
void price_promotions(const httplib::Request &, httplib::Response &);
void rank_orders(const httplib::Request &, httplib::Response &);
void cancel_trips(const httplib::Request &, httplib::Response &);
void split_orders(const httplib::Request &, httplib::Response &);
void cancel_facilities(const httplib::Request &, httplib::Response &);
struct SuspendReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_contracts(const httplib::Request &, httplib::Response &);
void summarize_addresses(const httplib::Request &, httplib::Response &);
void merge_events(const httplib::Request &, httplib::Response &);
void unlock_categories(const httplib::Request &, httplib::Response &);
void rank_addresses(const httplib::Request &, httplib::Response &);
struct SummarizeReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_products(httplib::Server &);
void register_track_leases(httplib::Server &);
void hold_discounts(const httplib::Request &, httplib::Response &);
void track_trips(const httplib::Request &, httplib::Response &);
void schedule_wishlists(const httplib::Request &, httplib::Response &);
void register_prioritize_shipments(httplib::Server &);
void register_reschedule_parcels(httplib::Server &);
void register_reassign_projects(httplib::Server &);
void lock_carriers(const httplib::Request &, httplib::Response &);
void detail_contracts(const httplib::Request &, httplib::Response &);
void register_publish_projects(httplib::Server &);
struct CreateShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_visits(httplib::Server &);
void register_settle_seasons(httplib::Server &);
struct SuspendShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct LockLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_wishlists(httplib::Server &);
void register_track_locations(httplib::Server &);
struct EstimateReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_refunds(const httplib::Request &, httplib::Response &);
void register_schedule_surveys(httplib::Server &);
void publish_contacts(const httplib::Request &, httplib::Response &);
void submit_projects(const httplib::Request &, httplib::Response &);
void register_transfer_tenants(httplib::Server &);
void prioritize_patients(const httplib::Request &, httplib::Response &);
void close_partners(const httplib::Request &, httplib::Response &);
struct PlanClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_listings(const httplib::Request &, httplib::Response &);
void notify_bids(const httplib::Request &, httplib::Response &);
void confirm_positions(const httplib::Request &, httplib::Response &);
void archive_devices(const httplib::Request &, httplib::Response &);
void detail_branches(const httplib::Request &, httplib::Response &);
void list_inspections(const httplib::Request &, httplib::Response &);
void register_prioritize_vehicles(httplib::Server &);
void register_plan_clinics(httplib::Server &);
void show_milestones(const httplib::Request &, httplib::Response &);
void register_extend_accounts(httplib::Server &);
void finalize_segments(const httplib::Request &, httplib::Response &);
void resume_loans(const httplib::Request &, httplib::Response &);
void lock_receipts(const httplib::Request &, httplib::Response &);
struct NotifyDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void lock_proposals(const httplib::Request &, httplib::Response &);
struct CloseItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_discounts(const httplib::Request &, httplib::Response &);
void detail_suppliers(const httplib::Request &, httplib::Response &);
void pin_inspections(const httplib::Request &, httplib::Response &);
struct HoldProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_products(const httplib::Request &, httplib::Response &);
void register_prioritize_promotions(httplib::Server &);
void resume_clinics(const httplib::Request &, httplib::Response &);
void settle_trips(const httplib::Request &, httplib::Response &);
void register_archive_events(httplib::Server &);
void register_reschedule_campaigns(httplib::Server &);
void finalize_grants(const httplib::Request &, httplib::Response &);
void prioritize_discounts(const httplib::Request &, httplib::Response &);

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/fulfillments/rank", rank_fulfillments},
    {"/grants/suspend", suspend_grants},
    {"/leads/plan", plan_leads},
    {"/units/plan/(.+)", plan_units},
    {"/proposals/batch", batch_proposals},
    {"/accounts/reconcile", reconcile_accounts},
    {"/channels/pause", pause_channels},
    {"/milestones/pause", pause_milestones},
    {"/channels/approve", approve_channels},
    {"/installments/prioritize", prioritize_installments},
    {"/reviews/split", split_reviews},
    {"/fleets/estimate", estimate_fleets},
    {"/tours/approve", approve_tours},
    {"/carriers/pause", pause_carriers},
    {"/subscriptions/update", update_subscriptions},
    {"/deliveries/price", price_deliveries},
    {"/leads/unlock", unlock_leads},
    {"/pledges/summarize", summarize_pledges},
    {"/menus/price", price_menus},
    {"/memberships/rank", rank_memberships},
    {"/accounts/summarize", summarize_accounts},
    {"/grants/merge", merge_grants},
    {"/campaigns/lock/(.+)", lock_campaigns},
    {"/venues/split", split_venues},
    {"/plans/reassign", reassign_plans},
    {"/installments/rank/(.+)", rank_installments},
    {"/locations/detail", detail_locations},
    {"/memberships/reopen", reopen_memberships},
    {"/deliveries/batch", batch_deliveries},
    {"/deposits/restore", restore_deposits},
    {"/addresses/list", list_addresses},
    {"/trainings/reassign", reassign_trainings},
    {"/jobs/split", split_jobs},
    {"/prescriptions/resume", resume_prescriptions},
    {"/reviews/reserve", reserve_reviews},
    {"/accounts/pin/(.+)", pin_accounts},
    {"/grants/reserve", reserve_grants},
    {"/trips/rank", rank_trips},
    {"/projects/update", update_projects},
    {"/products/settle", settle_products},
    {"/courses/submit", submit_courses},
    {"/departments/merge", merge_departments},
    {"/tasks/hold", hold_tasks},
    {"/payments/suspend", suspend_payments},
    {"/bookings/extend", extend_bookings},
    {"/purchases/notify", notify_purchases},
    {"/workorders/restore", restore_workorders},
    {"/tickets/close", close_tickets},
    {"/badges/summarize/(.+)", summarize_badges},
    {"/discounts/confirm", confirm_discounts},
    {"/events/plan", plan_events},
    {"/addresses/tally", tally_addresses},
    {"/articles/duplicate", duplicate_articles},
    {"/dispatches/confirm", confirm_dispatches},
    {"/teams/reconcile", reconcile_teams},
    {"/warehouses/transfer", transfer_warehouses},
    {"/transfers/activate", activate_transfers},
    {"/projects/schedule", schedule_projects},
    {"/leads/reserve", reserve_leads},
    {"/warranties/cancel", cancel_warranties},
    {"/positions/rate", rate_positions},
    {"/workorders/create", create_workorders},
    {"/terms/close", close_terms},
    {"/bookings/summarize", summarize_bookings},
    {"/subscriptions/hold", hold_subscriptions},
    {"/facilities/extend", extend_facilities},
    {"/donations/publish", publish_donations},
    {"/transfers/reassign", reassign_transfers},
    {"/devices/reopen", reopen_devices},
    {"/quotes/hold", hold_quotes},
    {"/visits/assign/(.+)", assign_visits},
    {"/suppliers/unlock", unlock_suppliers},
    {"/fleets/prioritize", prioritize_fleets},
    {"/jobs/rate", rate_jobs},
    {"/warranties/archive", archive_warranties},
    {"/tasks/lock/(.+)", lock_tasks},
    {"/dispatches/update", update_dispatches},
    {"/transfers/price", price_transfers},
    {"/jobs/finalize", finalize_jobs},
    {"/trainings/approve", approve_trainings},
    {"/donations/create", create_donations},
    {"/carts/rank", rank_carts},
    {"/agreements/archive", archive_agreements},
    {"/pledges/batch", batch_pledges},
    {"/segments/reserve", reserve_segments},
    {"/dispatches/reassign", reassign_dispatches},
    {"/clinics/reschedule", reschedule_clinics},
    {"/accounts/rate", rate_accounts},
    {"/promotions/pin", pin_promotions},
    {"/appointments/restore", restore_appointments},
    {"/projects/confirm", confirm_projects},
    {"/timesheets/publish", publish_timesheets},
    {"/bookings/assign", assign_bookings},
    {"/campaigns/confirm", confirm_campaigns},
    {"/claims/approve", approve_claims},
    {"/drivers/hold", hold_drivers},
    {"/bookings/resume", resume_bookings},
    {"/warranties/assign", assign_warranties},
    {"/fleets/batch", batch_fleets},
    {"/bids/approve", approve_bids},
    {"/rentals/transfer", transfer_rentals},
    {"/surveys/prioritize", prioritize_surveys},
    {"/jobs/pause", pause_jobs},
    {"/seasons/suspend", suspend_seasons},
    {"/units/submit/(.+)", submit_units},
    {"/shipments/pause", pause_shipments},
    {"/reservations/lock", lock_reservations},
    {"/agreements/resume", resume_agreements},
    {"/portfolios/rank", rank_portfolios},
    {"/events/rank", rank_events},
    {"/workorders/summarize", summarize_workorders},
    {"/expenses/unlock", unlock_expenses},
    {"/trips/rate", rate_trips},
    {"/leads/create", create_leads},
    {"/plans/assign", assign_plans},
    {"/badges/pin", pin_badges},
    {"/courses/price", price_courses},
    {"/campaigns/rank", rank_campaigns},
    {"/leases/restore", restore_leases},
    {"/ratings/cancel", cancel_ratings},
    {"/promotions/update", update_promotions},
    {"/drivers/suspend", suspend_drivers},
    {"/balances/update", update_balances},
    {"/enrollments/publish", publish_enrollments},
    {"/parcels/approve", approve_parcels},
    {"/pickups/submit", submit_pickups},
    {"/orders/activate", activate_orders},
    {"/campaigns/resume", resume_campaigns},
    {"/vehicles/list", list_vehicles},
    {"/receipts/show", show_receipts},
    {"/shipments/detail", detail_shipments},
    {"/credits/pause", pause_credits},
    {"/benefits/restore", restore_benefits},
    {"/vehicles/reassign", reassign_vehicles},
    {"/milestones/hold", hold_milestones},
    {"/discounts/review", review_discounts},
    {"/deposits/finalize", finalize_deposits},
    {"/agreements/review", review_agreements},
    {"/quotes/assign", assign_quotes},
    {"/vehicles/submit", submit_vehicles},
    {"/payments/reschedule", reschedule_payments},
    {"/donations/close", close_donations},
    {"/tasks/estimate", estimate_tasks},
    {"/grants/review", review_grants},
    {"/events/submit", submit_events},
    {"/surveys/detail", detail_surveys},
    {"/memberships/hold", hold_memberships},
    {"/campaigns/settle", settle_campaigns},
    {"/packages/pin", pin_packages},
    {"/coupons/price", price_coupons},
    {"/expenses/publish", publish_expenses},
    {"/rentals/price", price_rentals},
    {"/leases/submit", submit_leases},
    {"/seasons/merge/(.+)", merge_seasons},
    {"/collections/reconcile", reconcile_collections},
    {"/agreements/detail", detail_agreements},
    {"/pledges/close/(.+)", close_pledges},
    {"/trainings/activate", activate_trainings},
    {"/vehicles/finalize", finalize_vehicles},
    {"/reservations/approve", approve_reservations},
    {"/assets/schedule", schedule_assets},
    {"/contracts/confirm", confirm_contracts},
    {"/departments/schedule", schedule_departments},
    {"/reviews/notify", notify_reviews},
    {"/drivers/pin", pin_drivers},
    {"/positions/publish", publish_positions},
    {"/patients/update", update_patients},
    {"/quotes/unlock", unlock_quotes},
    {"/returns/lock/(.+)", lock_returns},
    {"/orders/schedule", schedule_orders},
    {"/itineraries/reassign", reassign_itineraries},
    {"/departments/reopen", reopen_departments},
    {"/lessons/summarize", summarize_lessons},
    {"/itineraries/activate", activate_itineraries},
    {"/locations/cancel", cancel_locations},
    {"/fulfillments/summarize", summarize_fulfillments},
    {"/rosters/submit", submit_rosters},
    {"/locations/price", price_locations},
    {"/periods/estimate", estimate_periods},
    {"/departments/reassign", reassign_departments},
    {"/fleets/hold", hold_fleets},
    {"/tasks/tally", tally_tasks},
    {"/lots/plan", plan_lots},
    {"/locations/publish", publish_locations},
    {"/categories/archive", archive_categories},
    {"/carts/merge", merge_carts},
    {"/leases/hold", hold_leases},
    {"/assets/update", update_assets},
    {"/guests/lock", lock_guests},
    {"/parcels/reserve", reserve_parcels},
    {"/addresses/hold", hold_addresses},
    {"/coupons/track", track_coupons},
    {"/trainings/prioritize", prioritize_trainings},
    {"/kits/restore", restore_kits},
    {"/shipments/estimate", estimate_shipments},
    {"/trips/review", review_trips},
    {"/receipts/summarize", summarize_receipts},
    {"/badges/batch", batch_badges},
    {"/inspections/duplicate", duplicate_inspections},
    {"/reviews/show", show_reviews},
    {"/listings/split", split_listings},
    {"/lessons/settle/(.+)", settle_lessons},
    {"/purchases/reschedule", reschedule_purchases},
    {"/loans/schedule/(.+)", schedule_loans},
    {"/leases/activate", activate_leases},
    {"/loans/reconcile", reconcile_loans},
    {"/expenses/restore", restore_expenses},
    {"/rentals/rank", rank_rentals},
    {"/inspections/rate", rate_inspections},
    {"/refunds/suspend", suspend_refunds},
    {"/milestones/rank", rank_milestones},
    {"/seasons/finalize", finalize_seasons},
    {"/receipts/reassign", reassign_receipts},
    {"/products/pause", pause_products},
    {"/enrollments/finalize", finalize_enrollments},
    {"/returns/transfer", transfer_returns},
    {"/devices/reconcile", reconcile_devices},
    {"/reservations/track", track_reservations},
    {"/lots/extend", extend_lots},
    {"/estimates/review", review_estimates},
    {"/shifts/transfer", transfer_shifts},
    {"/guests/tally/(.+)", tally_guests},
    {"/events/notify", notify_events},
    {"/fleets/pause", pause_fleets},
    {"/packages/finalize", finalize_packages},
    {"/leases/merge", merge_leases},
    {"/contracts/assign", assign_contracts},
    {"/batches/extend", extend_batches},
    {"/timesheets/archive", archive_timesheets},
    {"/positions/approve", approve_positions},
    {"/terms/assign", assign_terms},
    {"/timesheets/review", review_timesheets},
    {"/forecasts/rate", rate_forecasts},
    {"/plans/prioritize", prioritize_plans},
    {"/tickets/hold", hold_tickets},
    {"/promotions/price", price_promotions},
    {"/orders/rank/(.+)", rank_orders},
    {"/trips/cancel", cancel_trips},
    {"/orders/split", split_orders},
    {"/facilities/cancel", cancel_facilities},
    {"/contracts/reopen", reopen_contracts},
    {"/addresses/summarize/(.+)", summarize_addresses},
    {"/categories/unlock", unlock_categories},
    {"/discounts/hold", hold_discounts},
    {"/trips/track", track_trips},
    {"/contacts/publish", publish_contacts},
    {"/projects/submit", submit_projects},
    {"/patients/prioritize", prioritize_patients},
    {"/partners/close", close_partners},
    {"/listings/resume", resume_listings},
    {"/bids/notify", notify_bids},
    {"/positions/confirm", confirm_positions},
    {"/devices/archive", archive_devices},
    {"/branches/detail", detail_branches},
    {"/milestones/show", show_milestones},
    {"/segments/finalize", finalize_segments},
    {"/loans/resume", resume_loans},
    {"/receipts/lock", lock_receipts},
    {"/products/review", review_products},
    {"/discounts/prioritize", prioritize_discounts},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/lessons/extend", ExtendLessonsHandler{});
    server->Post("/forecasts/create", CreateForecastsHandler{});
    server->Post("/installments/reserve", ReserveInstallmentsHandler{});
    server->Post("/receipts/confirm", ConfirmReceiptsHandler{});
    server->Post("/contracts/hold", HoldContractsHandler{});
    server->Post("/menus/activate", ActivateMenusHandler{});
    server->Post("/jobs/track/(.+)", TrackJobsHandler{});
    server->Post("/receipts/pause", PauseReceiptsHandler{});
    server->Post("/periods/plan", PlanPeriodsHandler{});
    server->Post("/credits/resume", ResumeCreditsHandler{});
    server->Post("/expenses/cancel", CancelExpensesHandler{});
    server->Post("/warehouses/price", PriceWarehousesHandler{});
    server->Post("/subscriptions/reassign", ReassignSubscriptionsHandler{});
    server->Post("/suppliers/review", ReviewSuppliersHandler{});
    server->Post("/grants/activate", ActivateGrantsHandler{});
    server->Post("/contacts/summarize", SummarizeContactsHandler{});
    server->Post("/categories/schedule", ScheduleCategoriesHandler{});
    server->Post("/visits/submit", SubmitVisitsHandler{});
    server->Post("/badges/archive", ArchiveBadgesHandler{});
    server->Post("/promotions/restore", RestorePromotionsHandler{});
    server->Post("/budgets/review", ReviewBudgetsHandler{});
    server->Post("/allocations/merge", MergeAllocationsHandler{});
    server->Post("/menus/split", SplitMenusHandler{});
    server->Post("/expenses/merge", MergeExpensesHandler{});
    server->Post("/credits/track", TrackCreditsHandler{});
    server->Post("/inspections/tally", TallyInspectionsHandler{});
    server->Post("/forecasts/notify", NotifyForecastsHandler{});
    server->Post("/inspections/confirm", ConfirmInspectionsHandler{});
    server->Post("/prescriptions/close", ClosePrescriptionsHandler{});
    server->Post("/vouchers/track", TrackVouchersHandler{});
    server->Post("/shipments/schedule", ScheduleShipmentsHandler{});
    server->Post("/rewards/assign", AssignRewardsHandler{});
    server->Post("/partners/show/(.+)", ShowPartnersHandler{});
    server->Post("/stores/extend", ExtendStoresHandler{});
    server->Post("/products/split", SplitProductsHandler{});
    server->Post("/proposals/confirm", ConfirmProposalsHandler{});
    server->Post("/shifts/pin", PinShiftsHandler{});
    server->Post("/parcels/confirm", ConfirmParcelsHandler{});
    server->Post("/fleets/reschedule", RescheduleFleetsHandler{});
    server->Post("/wishlists/plan", PlanWishlistsHandler{});
    server->Post("/campaigns/submit", SubmitCampaignsHandler{});
    server->Post("/events/settle", SettleEventsHandler{});
    server->Post("/promotions/estimate", EstimatePromotionsHandler{});
    server->Post("/locations/suspend", SuspendLocationsHandler{});
    server->Post("/reviews/estimate", EstimateReviewsHandler{});
    server->Post("/plans/merge", MergePlansHandler{});
    server->Post("/guests/cancel", CancelGuestsHandler{});
    server->Post("/tickets/prioritize", PrioritizeTicketsHandler{});
    server->Post("/departments/estimate", EstimateDepartmentsHandler{});
    server->Post("/kits/reopen/(.+)", ReopenKitsHandler{});
    server->Post("/seasons/restore", RestoreSeasonsHandler{});
    server->Post("/vehicles/lock", LockVehiclesHandler{});
    server->Post("/fleets/activate", ActivateFleetsHandler{});
    server->Post("/departments/review", ReviewDepartmentsHandler{});
    server->Post("/warehouses/assign", AssignWarehousesHandler{});
    server->Post("/refunds/pin", PinRefundsHandler{});
    server->Post("/periods/finalize", FinalizePeriodsHandler{});
    server->Post("/pickups/reconcile", ReconcilePickupsHandler{});
    server->Post("/loans/tally", TallyLoansHandler{});
    server->Post("/programs/create", CreateProgramsHandler{});
    server->Post("/reservations/resume", ResumeReservationsHandler{});
    server->Post("/forecasts/hold", HoldForecastsHandler{});
    server->Post("/agreements/settle", SettleAgreementsHandler{});
    server->Post("/menus/rate", RateMenusHandler{});
    server->Post("/promotions/show", ShowPromotionsHandler{});
    server->Post("/donations/unlock", UnlockDonationsHandler{});
    server->Post("/enrollments/price", PriceEnrollmentsHandler{});
    server->Post("/allocations/create/(.+)", CreateAllocationsHandler{});
    server->Post("/shifts/show", ShowShiftsHandler{});
    server->Post("/guests/transfer", TransferGuestsHandler{});
    server->Post("/payments/price", PricePaymentsHandler{});
    server->Post("/periods/merge", MergePeriodsHandler{});
    server->Post("/enrollments/list", ListEnrollmentsHandler{});
    server->Post("/receipts/plan", PlanReceiptsHandler{});
    server->Post("/workorders/rank", RankWorkordersHandler{});
    server->Post("/drivers/split", SplitDriversHandler{});
    server->Post("/discounts/rank", RankDiscountsHandler{});
    server->Post("/kits/reconcile", ReconcileKitsHandler{});
    server->Post("/listings/track", TrackListingsHandler{});
    server->Post("/menus/notify", NotifyMenusHandler{});
    server->Post("/invoices/merge", MergeInvoicesHandler{});
    server->Post("/payouts/publish", PublishPayoutsHandler{});
    server->Post("/coupons/pin", PinCouponsHandler{});
    server->Post("/ratings/price", PriceRatingsHandler{});
    server->Post("/vouchers/prioritize", PrioritizeVouchersHandler{});
    server->Post("/orders/hold", HoldOrdersHandler{});
    server->Post("/wishlists/rate", RateWishlistsHandler{});
    server->Post("/parcels/submit", SubmitParcelsHandler{});
    server->Post("/promotions/detail", DetailPromotionsHandler{});
    server->Post("/facilities/tally", TallyFacilitiesHandler{});
    server->Post("/trips/extend", ExtendTripsHandler{});
    server->Post("/rentals/settle", SettleRentalsHandler{});
    server->Post("/refunds/finalize", FinalizeRefundsHandler{});
    server->Post("/subscriptions/list", ListSubscriptionsHandler{});
    server->Post("/prescriptions/reconcile", ReconcilePrescriptionsHandler{});
    server->Post("/payments/show", ShowPaymentsHandler{});
    server->Post("/inspections/schedule", ScheduleInspectionsHandler{});
    server->Post("/transfers/reschedule", RescheduleTransfersHandler{});
    server->Post("/refunds/duplicate", DuplicateRefundsHandler{});
    server->Post("/branches/rank", RankBranchesHandler{});
    server->Post("/invoices/create", CreateInvoicesHandler{});
    server->Post("/shifts/unlock", UnlockShiftsHandler{});
    server->Post("/orders/batch", BatchOrdersHandler{});
    server->Post("/wishlists/assign", AssignWishlistsHandler{});
    server->Post("/fulfillments/tally", TallyFulfillmentsHandler{});
    server->Post("/bookings/confirm", ConfirmBookingsHandler{});
    server->Post("/addresses/reassign/(.+)", ReassignAddressesHandler{});
    server->Post("/transfers/rate", RateTransfersHandler{});
    server->Post("/bookings/transfer", TransferBookingsHandler{});
    server->Post("/reservations/extend", ExtendReservationsHandler{});
    server->Post("/carts/reconcile", ReconcileCartsHandler{});
    server->Post("/rentals/reassign", ReassignRentalsHandler{});
    server->Post("/coupons/transfer", TransferCouponsHandler{});
    server->Post("/products/estimate", EstimateProductsHandler{});
    server->Post("/surveys/resume", ResumeSurveysHandler{});
    server->Post("/enrollments/resume", ResumeEnrollmentsHandler{});
    server->Post("/lots/settle", SettleLotsHandler{});
    server->Post("/accounts/price", PriceAccountsHandler{});
    server->Post("/expenses/approve", ApproveExpensesHandler{});
    server->Post("/carts/plan", PlanCartsHandler{});
    server->Post("/registrations/update", UpdateRegistrationsHandler{});
    server->Post("/rosters/reschedule/(.+)", RescheduleRostersHandler{});
    server->Post("/customers/list", ListCustomersHandler{});
    server->Post("/dispatches/plan", PlanDispatchesHandler{});
    server->Post("/seasons/rate", RateSeasonsHandler{});
    server->Post("/agreements/batch", BatchAgreementsHandler{});
    server->Post("/patients/suspend", SuspendPatientsHandler{});
    server->Post("/branches/schedule", ScheduleBranchesHandler{});
    server->Post("/drivers/unlock", UnlockDriversHandler{});
    server->Post("/forecasts/duplicate", DuplicateForecastsHandler{});
    server->Post("/guests/reassign", ReassignGuestsHandler{});
    server->Post("/loans/reserve", ReserveLoansHandler{});
    server->Post("/clinics/pause", PauseClinicsHandler{});
    server->Post("/jobs/approve", ApproveJobsHandler{});
    server->Post("/deliveries/reassign", ReassignDeliveriesHandler{});
    server->Post("/pledges/tally", TallyPledgesHandler{});
    server->Post("/loans/finalize", FinalizeLoansHandler{});
    server->Post("/vouchers/lock", LockVouchersHandler{});
    server->Post("/inspections/reserve", ReserveInspectionsHandler{});
    server->Post("/patients/unlock", UnlockPatientsHandler{});
    server->Post("/tours/schedule/(.+)", ScheduleToursHandler{});
    server->Post("/fleets/detail", DetailFleetsHandler{});
    server->Post("/balances/detail", DetailBalancesHandler{});
    server->Post("/locations/tally", TallyLocationsHandler{});
    server->Post("/trips/suspend", SuspendTripsHandler{});
    server->Post("/assets/hold", HoldAssetsHandler{});
    server->Post("/prescriptions/update", UpdatePrescriptionsHandler{});
    server->Post("/prices/list", ListPricesHandler{});
    server->Post("/vehicles/rate", RateVehiclesHandler{});
    server->Post("/categories/reconcile", ReconcileCategoriesHandler{});
    server->Post("/dispatches/pause", PauseDispatchesHandler{});
    server->Post("/carriers/estimate", EstimateCarriersHandler{});
    server->Post("/customers/confirm", ConfirmCustomersHandler{});
    server->Post("/visits/schedule", ScheduleVisitsHandler{});
    server->Post("/parcels/transfer", TransferParcelsHandler{});
    server->Post("/tours/summarize", SummarizeToursHandler{});
    server->Post("/carriers/activate", ActivateCarriersHandler{});
    server->Post("/facilities/suspend", SuspendFacilitiesHandler{});
    server->Post("/segments/prioritize", PrioritizeSegmentsHandler{});
    server->Post("/itineraries/hold", HoldItinerariesHandler{});
    server->Post("/reviews/review", ReviewReviewsHandler{});
    server->Post("/reviews/settle", SettleReviewsHandler{});
    server->Post("/expenses/schedule", ScheduleExpensesHandler{});
    server->Post("/pledges/reconcile", ReconcilePledgesHandler{});
    server->Post("/suppliers/archive/(.+)", ArchiveSuppliersHandler{});
    server->Post("/budgets/reassign", ReassignBudgetsHandler{});
    server->Post("/addresses/detail", DetailAddressesHandler{});
    server->Post("/facilities/reserve", ReserveFacilitiesHandler{});
    server->Post("/products/publish", PublishProductsHandler{});
    server->Post("/ratings/confirm", ConfirmRatingsHandler{});
    server->Post("/orders/update", UpdateOrdersHandler{});
    server->Post("/drivers/publish/(.+)", PublishDriversHandler{});
    server->Post("/installments/pause", PauseInstallmentsHandler{});
    server->Post("/dispatches/settle/(.+)", SettleDispatchesHandler{});
    server->Post("/credits/notify", NotifyCreditsHandler{});
    server->Post("/quotes/reconcile", ReconcileQuotesHandler{});
    server->Post("/rewards/extend", ExtendRewardsHandler{});
    server->Post("/itineraries/merge", MergeItinerariesHandler{});
    server->Post("/assets/summarize", SummarizeAssetsHandler{});
    server->Post("/milestones/settle", SettleMilestonesHandler{});
    server->Post("/packages/track", TrackPackagesHandler{});
    server->Post("/stores/reassign", ReassignStoresHandler{});
    server->Post("/expenses/batch", BatchExpensesHandler{});
    server->Post("/portfolios/pin", PinPortfoliosHandler{});
    server->Post("/benefits/rank", RankBenefitsHandler{});
    server->Post("/collections/list", ListCollectionsHandler{});
    server->Post("/workorders/reserve", ReserveWorkordersHandler{});
    server->Post("/budgets/batch", BatchBudgetsHandler{});
    server->Post("/ratings/reopen", ReopenRatingsHandler{});
    server->Post("/invoices/suspend/(.+)", SuspendInvoicesHandler{});
    server->Post("/returns/schedule", ScheduleReturnsHandler{});
    server->Post("/payouts/close", ClosePayoutsHandler{});
    server->Post("/balances/rate", RateBalancesHandler{});
    server->Post("/parcels/prioritize", PrioritizeParcelsHandler{});
    server->Post("/workorders/lock", LockWorkordersHandler{});
    server->Post("/teams/price", PriceTeamsHandler{});
    server->Post("/itineraries/rank", RankItinerariesHandler{});
    server->Post("/pickups/lock", LockPickupsHandler{});
    server->Post("/warehouses/estimate", EstimateWarehousesHandler{});
    server->Post("/clinics/show", ShowClinicsHandler{});
    server->Post("/estimates/batch", BatchEstimatesHandler{});
    server->Post("/leases/plan", PlanLeasesHandler{});
    server->Post("/receipts/cancel", CancelReceiptsHandler{});
    server->Post("/fleets/tally", TallyFleetsHandler{});
    server->Post("/pickups/rate", RatePickupsHandler{});
    server->Post("/batches/settle", SettleBatchesHandler{});
    server->Post("/timesheets/lock", LockTimesheetsHandler{});
    server->Post("/lessons/reassign", ReassignLessonsHandler{});
    server->Post("/budgets/finalize", FinalizeBudgetsHandler{});
    server->Post("/reservations/reassign", ReassignReservationsHandler{});
    server->Post("/events/reserve/(.+)", ReserveEventsHandler{});
    server->Post("/rentals/archive", ArchiveRentalsHandler{});
    server->Post("/rentals/close", CloseRentalsHandler{});
    server->Post("/drivers/show", ShowDriversHandler{});
    server->Post("/payments/summarize", SummarizePaymentsHandler{});
    server->Post("/payouts/notify", NotifyPayoutsHandler{});
    server->Post("/subscriptions/detail", DetailSubscriptionsHandler{});
    server->Post("/deposits/show", ShowDepositsHandler{});
    server->Post("/carts/tally", TallyCartsHandler{});
    server->Post("/trips/detail", DetailTripsHandler{});
    server->Post("/balances/lock/(.+)", LockBalancesHandler{});
    server->Post("/portfolios/activate", ActivatePortfoliosHandler{});
    server->Post("/pledges/restore", RestorePledgesHandler{});
    server->Post("/shipments/suspend", SuspendShipmentsHandler{});
    server->Post("/branches/notify", NotifyBranchesHandler{});
    server->Post("/prices/reopen", ReopenPricesHandler{});
    server->Post("/facilities/resume", ResumeFacilitiesHandler{});
    server->Post("/branches/tally", TallyBranchesHandler{});
    server->Post("/budgets/show", ShowBudgetsHandler{});
    server->Post("/workorders/assign", AssignWorkordersHandler{});
    server->Post("/vouchers/archive", ArchiveVouchersHandler{});
    server->Post("/reviews/transfer", TransferReviewsHandler{});
    server->Post("/wishlists/track", TrackWishlistsHandler{});
    server->Post("/promotions/split", SplitPromotionsHandler{});
    server->Post("/tasks/restore", RestoreTasksHandler{});
    server->Post("/ratings/transfer", TransferRatingsHandler{});
    server->Post("/projects/rank", RankProjectsHandler{});
    server->Post("/listings/duplicate", DuplicateListingsHandler{});
    server->Post("/articles/unlock", UnlockArticlesHandler{});
    server->Post("/segments/submit", SubmitSegmentsHandler{});
    server->Post("/tenants/merge", MergeTenantsHandler{});
    server->Post("/tenants/reassign/(.+)", ReassignTenantsHandler{});
    server->Post("/warranties/transfer", TransferWarrantiesHandler{});
    server->Post("/leases/rank", RankLeasesHandler{});
    server->Post("/clinics/review", ReviewClinicsHandler{});
    server->Post("/deposits/submit", SubmitDepositsHandler{});
    server->Post("/courses/reassign", ReassignCoursesHandler{});
    server->Post("/terms/prioritize", PrioritizeTermsHandler{});
    server->Post("/suppliers/finalize", FinalizeSuppliersHandler{});
    server->Post("/periods/summarize", SummarizePeriodsHandler{});
    server->Post("/invoices/publish", PublishInvoicesHandler{});
    server->Post("/articles/plan", PlanArticlesHandler{});
    server->Post("/accounts/plan", PlanAccountsHandler{});
    server->Post("/balances/finalize", FinalizeBalancesHandler{});
    server->Post("/memberships/pause", PauseMembershipsHandler{});
    server->Post("/shifts/pause", PauseShiftsHandler{});
    server->Post("/vouchers/notify", NotifyVouchersHandler{});
    server->Post("/registrations/reconcile", ReconcileRegistrationsHandler{});
    server->Post("/projects/show", ShowProjectsHandler{});
    server->Post("/benefits/approve", ApproveBenefitsHandler{});
    server->Post("/vehicles/reconcile/(.+)", ReconcileVehiclesHandler{});
    server->Post("/wishlists/reserve", ReserveWishlistsHandler{});
    server->Post("/periods/pin", PinPeriodsHandler{});
    server->Post("/balances/create", CreateBalancesHandler{});
    server->Post("/reservations/price", PriceReservationsHandler{});
    server->Post("/leads/transfer", TransferLeadsHandler{});
    server->Post("/contacts/reserve", ReserveContactsHandler{});
    server->Post("/installments/plan", PlanInstallmentsHandler{});
    server->Post("/receipts/review", ReviewReceiptsHandler{});
    server->Post("/positions/update", UpdatePositionsHandler{});
    server->Post("/channels/restore", RestoreChannelsHandler{});
    server->Post("/customers/duplicate", DuplicateCustomersHandler{});
    server->Post("/receipts/suspend", SuspendReceiptsHandler{});
    server->Post("/returns/summarize/(.+)", SummarizeReturnsHandler{});
    server->Post("/guests/reschedule", RescheduleGuestsHandler{});
    server->Post("/shipments/create", CreateShipmentsHandler{});
    server->Post("/shifts/suspend", SuspendShiftsHandler{});
    server->Post("/lots/lock", LockLotsHandler{});
    server->Post("/reservations/estimate", EstimateReservationsHandler{});
    server->Post("/claims/plan", PlanClaimsHandler{});
    server->Post("/discounts/notify", NotifyDiscountsHandler{});
    server->Post("/registrations/tally", TallyRegistrationsHandler{});
    server->Post("/itineraries/close", CloseItinerariesHandler{});
    server->Post("/programs/hold", HoldProgramsHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    svr.Post("/events/pause", &pause_events);
    register_settle_branches(svr);
    svr.Post("/invoices/settle", &settle_invoices);
    svr.Post("/timesheets/extend", &extend_timesheets);
    register_finalize_fulfillments(svr);
    svr.Post("/clinics/reassign", &reassign_clinics);
    register_plan_payouts(svr);
    svr.Post("/wishlists/restore", &restore_wishlists);
    svr.Post("/rewards/reconcile", &reconcile_rewards);
    register_rate_projects(svr);
    svr.Post("/credits/price", &price_credits);
    svr.Post("/partners/plan", &plan_partners);
    svr.Post("/deliveries/reopen", &reopen_deliveries);
    svr.Post("/expenses/update", &update_expenses);
    register_review_allocations(svr);
    svr.Post("/guests/create", &create_guests);
    svr.Post("/categories/merge", &merge_categories);
    register_rate_visits(svr);
    svr.Post("/customers/review/(.+)", &review_customers);
    svr.Post("/timesheets/reassign", &reassign_timesheets);
    svr.Post("/plans/submit", &submit_plans);
    register_tally_tickets(svr);
    svr.Post("/partners/reopen", &reopen_partners);
    svr.Post("/locations/submit", &submit_locations);
    svr.Post("/timesheets/confirm", &confirm_timesheets);
    svr.Post("/bids/assign", &assign_bids);
    register_reserve_registrations(svr);
    svr.Post("/inspections/publish", &publish_inspections);
    svr.Post("/allocations/approve", &approve_allocations);
    register_submit_registrations(svr);
    register_assign_customers(svr);
    svr.Post("/promotions/close", &close_promotions);
    register_submit_shifts(svr);
    svr.Post("/workorders/detail", &detail_workorders);
    svr.Post("/timesheets/activate", &activate_timesheets);
    register_rank_partners(svr);
    register_batch_projects(svr);
    register_archive_tickets(svr);
    svr.Post("/donations/rank", &rank_donations);
    svr.Post("/tasks/reassign", &reassign_tasks);
    svr.Post("/vehicles/hold", &hold_vehicles);
    svr.Post("/milestones/detail", &detail_milestones);
    register_reconcile_vendors(svr);
    svr.Post("/loans/batch", &batch_loans);
    register_transfer_shipments(svr);
    svr.Post("/installments/update", &update_installments);
    svr.Post("/assets/pause", &pause_assets);
    svr.Post("/surveys/pause", &pause_surveys);
    register_publish_vehicles(svr);
    register_show_wishlists(svr);
    svr.Post("/claims/price", &price_claims);
    svr.Post("/fulfillments/estimate", &estimate_fulfillments);
    svr.Post("/segments/batch", &batch_segments);
    svr.Post("/projects/review", &review_projects);
    svr.Post("/budgets/prioritize", &prioritize_budgets);
    svr.Post("/events/activate", &activate_events);
    svr.Post("/prices/publish", &publish_prices);
    register_confirm_purchases(svr);
    register_show_stores(svr);
    register_reschedule_lots(svr);
    svr.Post("/claims/restore", &restore_claims);
    register_estimate_budgets(svr);
    register_track_appointments(svr);
    svr.Post("/parcels/create", &create_parcels);
    svr.Post("/donations/approve/(.+)", &approve_donations);
    svr.Post("/leases/price", &price_leases);
    svr.Post("/loans/publish", &publish_loans);
    register_list_reservations(svr);
    svr.Post("/patients/reschedule", &reschedule_patients);
    register_archive_pickups(svr);
    register_duplicate_fulfillments(svr);
    svr.Post("/rentals/lock/(.+)", &lock_rentals);
    svr.Post("/accounts/unlock", &unlock_accounts);
    register_reserve_carts(svr);
    svr.Post("/projects/restore", &restore_projects);
    svr.Post("/projects/suspend", &suspend_projects);
    register_reopen_quotes(svr);
    register_show_itineraries(svr);
    svr.Post("/tasks/duplicate", &duplicate_tasks);
    svr.Post("/itineraries/prioritize/(.+)", &prioritize_itineraries);
    svr.Post("/devices/hold", &hold_devices);
    svr.Post("/plans/reserve", &reserve_plans);
    register_create_stores(svr);
    register_notify_programs(svr);
    svr.Post("/facilities/show", &show_facilities);
    register_rank_shipments(svr);
    svr.Post("/warranties/reserve", &reserve_warranties);
    svr.Post("/payments/detail", &detail_payments);
    svr.Post("/locations/archive/(.+)", &archive_locations);
    svr.Post("/trainings/notify", &notify_trainings);
    register_approve_refunds(svr);
    svr.Post("/proposals/hold", &hold_proposals);
    register_summarize_prices(svr);
    svr.Post("/branches/submit", &submit_branches);
    svr.Post("/purchases/pin", &pin_purchases);
    register_resume_carts(svr);
    svr.Post("/vouchers/duplicate", &duplicate_vouchers);
    register_duplicate_carriers(svr);
    register_publish_visits(svr);
    register_tally_trips(svr);
    register_suspend_vendors(svr);
    register_suspend_articles(svr);
    svr.Post("/menus/lock/(.+)", &lock_menus);
    svr.Post("/bids/list", &list_bids);
    svr.Post("/installments/submit", &submit_installments);
    svr.Post("/warranties/approve/(.+)", &approve_warranties);
    svr.Post("/tenants/finalize", &finalize_tenants);
    register_restore_courses(svr);
    register_duplicate_credits(svr);
    svr.Post("/discounts/create", &create_discounts);
    register_transfer_timesheets(svr);
    register_notify_promotions(svr);
    register_cancel_deliveries(svr);
    svr.Post("/positions/activate", &activate_positions);
    svr.Post("/segments/cancel", &cancel_segments);
    register_track_shipments(svr);
    svr.Post("/loans/create", &create_loans);
    svr.Post("/suppliers/track", &track_suppliers);
    svr.Post("/contracts/suspend", &suspend_contracts);
    svr.Post("/payouts/assign", &assign_payouts);
    register_estimate_donations(svr);
    register_list_fleets(svr);
    svr.Post("/articles/transfer", &transfer_articles);
    svr.Post("/clinics/restore", &restore_clinics);
    register_submit_venues(svr);
    svr.Post("/benefits/summarize", &summarize_benefits);
    register_rate_rewards(svr);
    svr.Post("/installments/settle", &settle_installments);
    svr.Post("/purchases/show", &show_purchases);
    register_prioritize_coupons(svr);
    register_activate_shipments(svr);
    svr.Post("/articles/close", &close_articles);
    svr.Post("/wishlists/batch", &batch_wishlists);
    svr.Post("/vouchers/close/(.+)", &close_vouchers);
    register_transfer_devices(svr);
    svr.Post("/facilities/hold", &hold_facilities);
    svr.Post("/teams/resume", &resume_teams);
    svr.Post("/memberships/rate", &rate_memberships);
    register_settle_registrations(svr);
    svr.Post("/reviews/list", &list_reviews);
    register_reopen_patients(svr);
    register_review_coupons(svr);
    register_lock_leads(svr);
    svr.Post("/venues/schedule", &schedule_venues);
    register_finalize_trainings(svr);
    svr.Post("/categories/assign", &assign_categories);
    register_extend_seasons(svr);
    register_suspend_menus(svr);
    svr.Post("/inspections/rank", &rank_inspections);
    register_estimate_packages(svr);
    register_prioritize_lots(svr);
    register_update_rewards(svr);
    register_transfer_purchases(svr);
    svr.Post("/agreements/hold", &hold_agreements);
    register_transfer_itineraries(svr);
    register_rate_portfolios(svr);
    svr.Post("/events/list", &list_events);
    svr.Post("/packages/resume", &resume_packages);
    svr.Post("/benefits/unlock", &unlock_benefits);
    svr.Post("/memberships/assign", &assign_memberships);
    svr.Post("/quotes/pin", &pin_quotes);
    svr.Post("/leads/resume", &resume_leads);
    svr.Post("/categories/plan", &plan_categories);
    register_price_suppliers(svr);
    svr.Post("/itineraries/cancel/(.+)", &cancel_itineraries);
    svr.Post("/vouchers/extend", &extend_vouchers);
    svr.Post("/channels/detail", &detail_channels);
    register_archive_parcels(svr);
    register_unlock_refunds(svr);
    svr.Post("/allocations/reschedule", &reschedule_allocations);
    svr.Post("/forecasts/restore", &restore_forecasts);
    svr.Post("/plans/approve", &approve_plans);
    svr.Post("/credits/reopen", &reopen_credits);
    register_detail_returns(svr);
    register_assign_fulfillments(svr);
    svr.Post("/teams/batch", &batch_teams);
    register_detail_partners(svr);
    svr.Post("/visits/batch", &batch_visits);
    svr.Post("/devices/review", &review_devices);
    register_notify_expenses(svr);
    svr.Post("/fulfillments/review", &review_fulfillments);
    register_prioritize_batches(svr);
    register_prioritize_estimates(svr);
    register_publish_appointments(svr);
    register_plan_fulfillments(svr);
    register_approve_courses(svr);
    register_review_periods(svr);
    register_approve_receipts(svr);
    register_settle_pickups(svr);
    svr.Post("/trips/create", &create_trips);
    svr.Post("/ratings/track", &track_ratings);
    svr.Post("/deliveries/rank", &rank_deliveries);
    svr.Post("/articles/restore", &restore_articles);
    svr.Post("/units/tally", &tally_units);
    svr.Post("/kits/archive", &archive_kits);
    svr.Post("/vendors/close", &close_vendors);
    svr.Post("/tickets/list", &list_tickets);
    svr.Post("/balances/restore", &restore_balances);
    register_hold_reviews(svr);
    register_reschedule_badges(svr);
    register_activate_lots(svr);
    register_submit_tours(svr);
    register_estimate_stores(svr);
    svr.Post("/accounts/split", &split_accounts);
    svr.Post("/coupons/publish", &publish_coupons);
    register_publish_credits(svr);
    register_update_loans(svr);
    register_merge_bookings(svr);
    register_resume_rentals(svr);
    register_update_clinics(svr);
    register_confirm_loans(svr);
    svr.Post("/products/plan", &plan_products);
    register_update_rentals(svr);
    register_notify_coupons(svr);
    register_finalize_allocations(svr);
    register_suspend_rosters(svr);
    svr.Post("/fleets/approve", &approve_fleets);
    svr.Post("/lessons/pause", &pause_lessons);
    svr.Post("/itineraries/reopen", &reopen_itineraries);
    svr.Post("/milestones/approve", &approve_milestones);
    svr.Post("/pickups/plan/(.+)", &plan_pickups);
    svr.Post("/appointments/create", &create_appointments);
    svr.Post("/products/schedule", &schedule_products);
    register_finalize_receipts(svr);
    svr.Post("/tours/price", &price_tours);
    register_reserve_reservations(svr);
    svr.Post("/returns/settle", &settle_returns);
    svr.Post("/wishlists/split", &split_wishlists);
    svr.Post("/prices/unlock", &unlock_prices);
    register_approve_categories(svr);
    svr.Post("/rewards/finalize", &finalize_rewards);
    register_extend_forecasts(svr);
    svr.Post("/rentals/reschedule", &reschedule_rentals);
    svr.Post("/loans/reopen", &reopen_loans);
    register_schedule_milestones(svr);
    svr.Post("/addresses/unlock", &unlock_addresses);
    register_hold_inspections(svr);
    register_split_quotes(svr);
    register_reserve_devices(svr);
    register_close_surveys(svr);
    svr.Post("/transfers/unlock", &unlock_transfers);
    register_summarize_programs(svr);
    register_schedule_vouchers(svr);
    svr.Post("/suppliers/merge", &merge_suppliers);
    register_duplicate_loans(svr);
    register_reserve_deliveries(svr);
    svr.Post("/forecasts/settle", &settle_forecasts);
    svr.Post("/bids/show", &show_bids);
    register_submit_budgets(svr);
    svr.Post("/ratings/activate", &activate_ratings);
    svr.Post("/trips/close", &close_trips);
    register_split_receipts(svr);
    register_cancel_discounts(svr);
    register_transfer_channels(svr);
    register_reassign_surveys(svr);
    register_publish_carts(svr);
    register_unlock_deposits(svr);
    register_restore_bookings(svr);
    register_archive_deliveries(svr);
    register_finalize_bookings(svr);
    register_list_partners(svr);
    svr.Post("/donations/hold", &hold_donations);
    register_transfer_surveys(svr);
    register_plan_purchases(svr);
    register_archive_tenants(svr);
    svr.Post("/inspections/assign", &assign_inspections);
    svr.Post("/kits/estimate", &estimate_kits);
    register_estimate_branches(svr);
    register_unlock_trainings(svr);
    svr.Post("/locations/prioritize", &prioritize_locations);
    svr.Post("/packages/reserve", &reserve_packages);
    svr.Post("/deposits/reconcile", &reconcile_deposits);
    svr.Post("/rentals/cancel", &cancel_rentals);
    svr.Post("/balances/review", &review_balances);
    register_estimate_refunds(svr);
    svr.Post("/carts/unlock", &unlock_carts);
    register_review_surveys(svr);
    svr.Post("/units/create", &create_units);
    svr.Post("/products/duplicate", &duplicate_products);
    register_update_guests(svr);
    register_show_bookings(svr);
    svr.Post("/campaigns/cancel", &cancel_campaigns);
    register_track_warehouses(svr);
    register_reassign_promotions(svr);
    svr.Post("/deposits/review", &review_deposits);
    svr.Post("/itineraries/reschedule", &reschedule_itineraries);
    svr.Post("/batches/approve", &approve_batches);
    register_review_subscriptions(svr);
    register_publish_carriers(svr);
    register_schedule_tenants(svr);
    register_show_prices(svr);
    svr.Post("/tickets/schedule", &schedule_tickets);
    register_create_positions(svr);
    register_review_courses(svr);
    register_assign_patients(svr);
    svr.Post("/periods/reopen", &reopen_periods);
    register_close_contracts(svr);
    register_activate_devices(svr);
    svr.Post("/forecasts/summarize", &summarize_forecasts);
    register_submit_channels(svr);
    svr.Post("/expenses/pause/(.+)", &pause_expenses);
    register_prioritize_quotes(svr);
    register_close_milestones(svr);
    register_cancel_parcels(svr);
    register_confirm_vehicles(svr);
    svr.Post("/patients/publish", &publish_patients);
    svr.Post("/segments/tally", &tally_segments);
    register_rank_packages(svr);
    svr.Post("/assets/reassign", &reassign_assets);
    svr.Post("/tenants/pin/(.+)", &pin_tenants);
    register_archive_reviews(svr);
    svr.Post("/customers/summarize", &summarize_customers);
    svr.Post("/bids/batch", &batch_bids);
    svr.Post("/pledges/approve", &approve_pledges);
    svr.Post("/plans/split", &split_plans);
    svr.Post("/branches/archive", &archive_branches);
    register_prioritize_contracts(svr);
    register_reconcile_reservations(svr);
    svr.Post("/vouchers/price", &price_vouchers);
    register_assign_loans(svr);
    svr.Post("/trainings/tally", &tally_trainings);
    register_rank_wishlists(svr);
    svr.Post("/stores/finalize", &finalize_stores);
    svr.Post("/visits/reschedule", &reschedule_visits);
    svr.Post("/installments/merge/(.+)", &merge_installments);
    svr.Post("/lessons/reschedule", &reschedule_lessons);
    svr.Post("/claims/show", &show_claims);
    svr.Post("/appointments/activate", &activate_appointments);
    register_tally_drivers(svr);
    svr.Post("/collections/show", &show_collections);
    register_approve_visits(svr);
    svr.Post("/claims/reassign", &reassign_claims);
    register_lock_appointments(svr);
    svr.Post("/warranties/reassign", &reassign_warranties);
    svr.Post("/devices/cancel", &cancel_devices);
    svr.Post("/contracts/track", &track_contracts);
    register_resume_tickets(svr);
    register_tally_terms(svr);
    register_submit_portfolios(svr);
    svr.Post("/patients/pin", &pin_patients);
    svr.Post("/patients/settle", &settle_patients);
    svr.Post("/bids/reassign", &reassign_bids);
    svr.Post("/expenses/activate", &activate_expenses);
    register_finalize_expenses(svr);
    register_duplicate_benefits(svr);
    register_suspend_categories(svr);
    svr.Post("/registrations/unlock", &unlock_registrations);
    svr.Post("/purchases/lock", &lock_purchases);
    register_show_tenants(svr);
    register_rank_channels(svr);
    svr.Post("/venues/reschedule", &reschedule_venues);
    svr.Post("/menus/resume", &resume_menus);
    svr.Post("/channels/estimate", &estimate_channels);
    svr.Post("/promotions/settle", &settle_promotions);
    svr.Post("/grants/rank", &rank_grants);
    svr.Post("/teams/rank", &rank_teams);
    svr.Post("/kits/schedule", &schedule_kits);
    register_transfer_collections(svr);
    svr.Post("/channels/merge", &merge_channels);
    svr.Post("/vendors/finalize", &finalize_vendors);
    register_track_deposits(svr);
    svr.Post("/products/extend", &extend_products);
    register_transfer_contracts(svr);
    register_pause_estimates(svr);
    svr.Post("/quotes/finalize", &finalize_quotes);
    svr.Post("/customers/plan/(.+)", &plan_customers);
    svr.Post("/drivers/prioritize", &prioritize_drivers);
    svr.Post("/ratings/pause", &pause_ratings);
    svr.Post("/positions/merge", &merge_positions);
    register_summarize_clinics(svr);
    svr.Post("/tasks/update", &update_tasks);
    svr.Post("/addresses/close", &close_addresses);
    svr.Post("/deliveries/plan", &plan_deliveries);
    register_estimate_prices(svr);
    svr.Post("/warranties/summarize", &summarize_warranties);
    register_reopen_shifts(svr);
    register_detail_transfers(svr);
    svr.Post("/venues/close", &close_venues);
    svr.Post("/channels/split", &split_channels);
    svr.Post("/stores/reserve", &reserve_stores);
    svr.Post("/positions/pin", &pin_positions);
    register_confirm_venues(svr);
    register_review_shipments(svr);
    svr.Post("/promotions/unlock", &unlock_promotions);
    register_approve_credits(svr);
    svr.Post("/terms/detail", &detail_terms);
    register_reopen_deposits(svr);
    register_list_estimates(svr);
    register_reschedule_events(svr);
    register_reserve_customers(svr);
    register_transfer_lessons(svr);
    svr.Post("/appointments/merge", &merge_appointments);
    svr.Post("/discounts/update", &update_discounts);
    svr.Post("/tasks/assign", &assign_tasks);
    register_reopen_balances(svr);
    svr.Post("/orders/rate", &rate_orders);
    svr.Post("/assets/extend", &extend_assets);
    svr.Post("/carts/price", &price_carts);
    svr.Post("/products/resume", &resume_products);
    svr.Post("/courses/prioritize", &prioritize_courses);
    svr.Post("/parcels/duplicate", &duplicate_parcels);
    register_reassign_channels(svr);
    register_submit_lots(svr);
    svr.Post("/shipments/pin", &pin_shipments);
    svr.Post("/agreements/transfer", &transfer_agreements);
    register_close_stores(svr);
    register_submit_invoices(svr);
    register_create_dispatches(svr);
    register_restore_teams(svr);
    svr.Post("/guests/reconcile", &reconcile_guests);
    register_assign_accounts(svr);
    svr.Post("/refunds/transfer", &transfer_refunds);
    svr.Post("/listings/rank", &rank_listings);
    svr.Post("/teams/activate", &activate_teams);
    svr.Post("/menus/finalize", &finalize_menus);
    svr.Post("/trips/reserve", &reserve_trips);
    svr.Post("/packages/suspend", &suspend_packages);
    svr.Post("/partners/batch", &batch_partners);
    register_hold_visits(svr);
    register_restore_returns(svr);
    register_reassign_units(svr);
    register_tally_portfolios(svr);
    register_update_teams(svr);
    register_extend_payouts(svr);
    register_approve_purchases(svr);
    register_rate_refunds(svr);
    register_update_parcels(svr);
    register_review_reservations(svr);
    svr.Post("/drivers/summarize", &summarize_drivers);
    svr.Post("/plans/track/(.+)", &track_plans);
    svr.Post("/ratings/assign", &assign_ratings);
    svr.Post("/wishlists/settle", &settle_wishlists);
    svr.Post("/donations/activate", &activate_donations);
    svr.Post("/receipts/detail", &detail_receipts);
    register_create_departments(svr);
    register_summarize_payouts(svr);
    register_publish_refunds(svr);
    svr.Post("/wishlists/estimate", &estimate_wishlists);
    svr.Post("/facilities/lock", &lock_facilities);
    register_create_coupons(svr);
    register_unlock_leases(svr);
    svr.Post("/seasons/estimate", &estimate_seasons);
    register_extend_donations(svr);
    register_extend_memberships(svr);
    svr.Post("/reservations/activate", &activate_reservations);
    svr.Post("/invoices/restore", &restore_invoices);
    register_merge_products(svr);
    svr.Post("/locations/merge", &merge_locations);
    svr.Post("/warranties/batch/(.+)", &batch_warranties);
    register_finalize_portfolios(svr);
    register_activate_fulfillments(svr);
    svr.Post("/seasons/update", &update_seasons);
    svr.Post("/programs/resume", &resume_programs);
    register_pin_courses(svr);
    register_lock_articles(svr);
    svr.Post("/ratings/hold", &hold_ratings);
    register_tally_products(svr);
    register_archive_partners(svr);
    register_prioritize_wishlists(svr);
    register_reschedule_projects(svr);
    svr.Post("/balances/notify", &notify_balances);
    register_notify_teams(svr);
    svr.Post("/agreements/list", &list_agreements);
    svr.Post("/stores/plan", &plan_stores);
    svr.Post("/payouts/reserve", &reserve_payouts);
    svr.Post("/reviews/pause", &pause_reviews);
    register_schedule_trips(svr);
    svr.Post("/channels/plan", &plan_channels);
    register_rate_campaigns(svr);
    register_hold_shipments(svr);
    svr.Post("/workorders/cancel", &cancel_workorders);
    register_archive_receipts(svr);
    svr.Post("/prices/duplicate", &duplicate_prices);
    svr.Post("/tours/archive", &archive_tours);
    svr.Post("/payments/update", &update_payments);
    svr.Post("/parcels/notify", &notify_parcels);
    register_activate_deposits(svr);
    svr.Post("/addresses/schedule", &schedule_addresses);
    svr.Post("/accounts/list", &list_accounts);
    svr.Post("/clinics/schedule", &schedule_clinics);
    register_activate_claims(svr);
    register_submit_prescriptions(svr);
    register_extend_deposits(svr);
    svr.Post("/venues/pin", &pin_venues);
    register_reconcile_courses(svr);
    svr.Post("/subscriptions/plan", &plan_subscriptions);
    svr.Post("/carts/notify", &notify_carts);
    svr.Post("/shifts/approve", &approve_shifts);
    svr.Post("/channels/batch", &batch_channels);
    register_summarize_venues(svr);
    svr.Post("/visits/update", &update_visits);
    register_submit_grants(svr);
    svr.Post("/itineraries/settle", &settle_itineraries);
    svr.Post("/dispatches/activate", &activate_dispatches);
    svr.Post("/enrollments/batch/(.+)", &batch_enrollments);
    svr.Post("/deliveries/restore", &restore_deliveries);
    register_publish_campaigns(svr);
    svr.Post("/purchases/tally", &tally_purchases);
    svr.Post("/receipts/assign", &assign_receipts);
    svr.Post("/venues/plan", &plan_venues);
    svr.Post("/payments/estimate", &estimate_payments);
    register_close_forecasts(svr);
    svr.Post("/prices/suspend", &suspend_prices);
    svr.Post("/courses/tally", &tally_courses);
    svr.Post("/events/merge", &merge_events);
    svr.Post("/addresses/rank", &rank_addresses);
    register_reassign_products(svr);
    register_track_leases(svr);
    svr.Post("/wishlists/schedule", &schedule_wishlists);
    register_prioritize_shipments(svr);
    register_reschedule_parcels(svr);
    register_reassign_projects(svr);
    svr.Post("/carriers/lock", &lock_carriers);
    svr.Post("/contracts/detail", &detail_contracts);
    register_publish_projects(svr);
    register_detail_visits(svr);
    register_settle_seasons(svr);
    register_confirm_wishlists(svr);
    register_track_locations(svr);
    svr.Post("/refunds/notify/(.+)", &notify_refunds);
    register_schedule_surveys(svr);
    register_transfer_tenants(svr);
    svr.Post("/inspections/list", &list_inspections);
    register_prioritize_vehicles(svr);
    register_plan_clinics(svr);
    register_extend_accounts(svr);
    svr.Post("/proposals/lock", &lock_proposals);
    svr.Post("/discounts/list", &list_discounts);
    svr.Post("/suppliers/detail", &detail_suppliers);
    svr.Post("/inspections/pin", &pin_inspections);
    register_prioritize_promotions(svr);
    svr.Post("/clinics/resume", &resume_clinics);
    svr.Post("/trips/settle", &settle_trips);
    register_archive_events(svr);
    register_reschedule_campaigns(svr);
    svr.Post("/grants/finalize", &finalize_grants);
}
