#include "httplib.h"

typedef void (*HttplibHandler)(const httplib::Request &, httplib::Response &);

struct UnlockBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reopen_shipments(httplib::Server &);
void resume_forecasts(const httplib::Request &, httplib::Response &);
void summarize_trips(const httplib::Request &, httplib::Response &);
struct PublishWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_dispatches(httplib::Server &);
void extend_quotes(const httplib::Request &, httplib::Response &);
void plan_categories(const httplib::Request &, httplib::Response &);
struct ExtendCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_trainings(httplib::Server &);
void register_estimate_contacts(httplib::Server &);
struct DetailTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void publish_seasons(const httplib::Request &, httplib::Response &);
struct SplitCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_claims(httplib::Server &);
void activate_orders(const httplib::Request &, httplib::Response &);
void hold_departments(const httplib::Request &, httplib::Response &);
void hold_accounts(const httplib::Request &, httplib::Response &);
struct TransferBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_invoices(const httplib::Request &, httplib::Response &);
void reopen_visits(const httplib::Request &, httplib::Response &);
void show_enrollments(const httplib::Request &, httplib::Response &);
struct BatchCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_courses(const httplib::Request &, httplib::Response &);
void unlock_warranties(const httplib::Request &, httplib::Response &);
void detail_subscriptions(const httplib::Request &, httplib::Response &);
void review_warranties(const httplib::Request &, httplib::Response &);
void reassign_prescriptions(const httplib::Request &, httplib::Response &);
void register_pause_loans(httplib::Server &);
struct ReviewMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_enrollments(const httplib::Request &, httplib::Response &);
void register_price_seasons(httplib::Server &);
struct ExtendReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_leads(httplib::Server &);
void notify_partners(const httplib::Request &, httplib::Response &);
struct CloseRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_activate_transfers(httplib::Server &);
void plan_packages(const httplib::Request &, httplib::Response &);
struct DetailVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CloseArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_quotes(httplib::Server &);
void register_suspend_warranties(httplib::Server &);
void update_periods(const httplib::Request &, httplib::Response &);
struct HoldPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void detail_tenants(const httplib::Request &, httplib::Response &);
void register_resume_portfolios(httplib::Server &);
struct ReviewPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_jobs(const httplib::Request &, httplib::Response &);
void unlock_purchases(const httplib::Request &, httplib::Response &);
void register_suspend_transfers(httplib::Server &);
void register_transfer_tasks(httplib::Server &);
void approve_deliveries(const httplib::Request &, httplib::Response &);
void reopen_inspections(const httplib::Request &, httplib::Response &);
void archive_events(const httplib::Request &, httplib::Response &);
void register_settle_credits(httplib::Server &);
void register_split_carts(httplib::Server &);
struct PauseCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_trips(const httplib::Request &, httplib::Response &);
struct RateTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_plans(const httplib::Request &, httplib::Response &);
void detail_venues(const httplib::Request &, httplib::Response &);
struct PausePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_trainings(const httplib::Request &, httplib::Response &);
void tally_prices(const httplib::Request &, httplib::Response &);
void lock_menus(const httplib::Request &, httplib::Response &);
void register_restore_visits(httplib::Server &);
struct RescheduleVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_vendors(httplib::Server &);
void batch_lessons(const httplib::Request &, httplib::Response &);
void register_extend_leads(httplib::Server &);
void register_transfer_inspections(httplib::Server &);
void register_merge_visits(httplib::Server &);
void resume_vehicles(const httplib::Request &, httplib::Response &);
void show_departments(const httplib::Request &, httplib::Response &);
void review_kits(const httplib::Request &, httplib::Response &);
void restore_departments(const httplib::Request &, httplib::Response &);
struct TransferPlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CancelDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_orders(httplib::Server &);
struct LockCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_tenants(const httplib::Request &, httplib::Response &);
void confirm_projects(const httplib::Request &, httplib::Response &);
void pin_proposals(const httplib::Request &, httplib::Response &);
struct ResumeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_shifts(const httplib::Request &, httplib::Response &);
void duplicate_kits(const httplib::Request &, httplib::Response &);
void finalize_projects(const httplib::Request &, httplib::Response &);
void settle_enrollments(const httplib::Request &, httplib::Response &);
void tally_quotes(const httplib::Request &, httplib::Response &);
void reschedule_contracts(const httplib::Request &, httplib::Response &);
struct PriceDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_events(httplib::Server &);
struct ReconcileExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_reservations(httplib::Server &);
void schedule_loans(const httplib::Request &, httplib::Response &);
struct SettlePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_appointments(httplib::Server &);
struct EstimateCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_positions(const httplib::Request &, httplib::Response &);
struct MergeCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void estimate_suppliers(const httplib::Request &, httplib::Response &);
struct DuplicateReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_locations(httplib::Server &);
void register_pause_reviews(httplib::Server &);
void rank_rewards(const httplib::Request &, httplib::Response &);
void finalize_channels(const httplib::Request &, httplib::Response &);
void register_resume_payouts(httplib::Server &);
void register_rate_payments(httplib::Server &);
struct MergeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_suppliers(const httplib::Request &, httplib::Response &);
void register_transfer_suppliers(httplib::Server &);
struct SubmitArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_products(const httplib::Request &, httplib::Response &);
void confirm_positions(const httplib::Request &, httplib::Response &);
void transfer_channels(const httplib::Request &, httplib::Response &);
void register_settle_promotions(httplib::Server &);
void register_track_rentals(httplib::Server &);
struct NotifyQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_channels(const httplib::Request &, httplib::Response &);
struct MergeRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_accounts(httplib::Server &);
void rate_dispatches(const httplib::Request &, httplib::Response &);
struct BatchRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_stores(httplib::Server &);
void hold_programs(const httplib::Request &, httplib::Response &);
struct RatePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_kits(httplib::Server &);
struct PublishCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UpdateTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_benefits(const httplib::Request &, httplib::Response &);
void register_reassign_estimates(httplib::Server &);
void reserve_addresses(const httplib::Request &, httplib::Response &);
void register_reopen_estimates(httplib::Server &);
void register_unlock_credits(httplib::Server &);
struct TrackCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RescheduleShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct NotifyBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_vendors(const httplib::Request &, httplib::Response &);
void restore_campaigns(const httplib::Request &, httplib::Response &);
void create_fulfillments(const httplib::Request &, httplib::Response &);
struct HoldTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_notify_kits(httplib::Server &);
void list_invoices(const httplib::Request &, httplib::Response &);
void register_archive_venues(httplib::Server &);
struct ListQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_review_products(httplib::Server &);
void schedule_carriers(const httplib::Request &, httplib::Response &);
struct ConfirmCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reopen_surveys(httplib::Server &);
void publish_registrations(const httplib::Request &, httplib::Response &);
void cancel_partners(const httplib::Request &, httplib::Response &);
struct PinTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ListRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ClosePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reopen_expenses(httplib::Server &);
struct PublishGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_cancel_plans(httplib::Server &);
void review_reviews(const httplib::Request &, httplib::Response &);
void register_show_credits(httplib::Server &);
struct ReassignTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_venues(const httplib::Request &, httplib::Response &);
void rate_parcels(const httplib::Request &, httplib::Response &);
void register_reschedule_parcels(httplib::Server &);
struct ExtendRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_claims(const httplib::Request &, httplib::Response &);
void schedule_parcels(const httplib::Request &, httplib::Response &);
void activate_parcels(const httplib::Request &, httplib::Response &);
void reopen_deposits(const httplib::Request &, httplib::Response &);
struct ReopenDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void list_shipments(const httplib::Request &, httplib::Response &);
struct SummarizeCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_warranties(const httplib::Request &, httplib::Response &);
struct PausePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TrackClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_units(httplib::Server &);
void register_rank_shipments(httplib::Server &);
struct AssignContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_vendors(httplib::Server &);
void register_activate_warranties(httplib::Server &);
struct ShowReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_pledges(const httplib::Request &, httplib::Response &);
void activate_dispatches(const httplib::Request &, httplib::Response &);
void summarize_campaigns(const httplib::Request &, httplib::Response &);
void rate_receipts(const httplib::Request &, httplib::Response &);
void estimate_tours(const httplib::Request &, httplib::Response &);
void cancel_expenses(const httplib::Request &, httplib::Response &);
void finalize_positions(const httplib::Request &, httplib::Response &);
void duplicate_accounts(const httplib::Request &, httplib::Response &);
void register_reschedule_workorders(httplib::Server &);
void suspend_enrollments(const httplib::Request &, httplib::Response &);
void notify_articles(const httplib::Request &, httplib::Response &);
void register_restore_registrations(httplib::Server &);
void rate_categories(const httplib::Request &, httplib::Response &);
void update_payments(const httplib::Request &, httplib::Response &);
void extend_leases(const httplib::Request &, httplib::Response &);
void register_assign_badges(httplib::Server &);
void register_price_lessons(httplib::Server &);
void batch_installments(const httplib::Request &, httplib::Response &);
struct RankInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_suppliers(const httplib::Request &, httplib::Response &);
void register_reschedule_stores(httplib::Server &);
void register_reassign_tenants(httplib::Server &);
void finalize_claims(const httplib::Request &, httplib::Response &);
void register_notify_invoices(httplib::Server &);
void register_show_projects(httplib::Server &);
struct SummarizeChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_tasks(const httplib::Request &, httplib::Response &);
void settle_pledges(const httplib::Request &, httplib::Response &);
void review_bookings(const httplib::Request &, httplib::Response &);
void duplicate_rosters(const httplib::Request &, httplib::Response &);
void suspend_locations(const httplib::Request &, httplib::Response &);
void rank_coupons(const httplib::Request &, httplib::Response &);
void batch_reviews(const httplib::Request &, httplib::Response &);
void register_summarize_suppliers(httplib::Server &);
void register_create_devices(httplib::Server &);
void register_reschedule_listings(httplib::Server &);
struct LockCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_units(const httplib::Request &, httplib::Response &);
struct TransferRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_surveys(const httplib::Request &, httplib::Response &);
void plan_carriers(const httplib::Request &, httplib::Response &);
void register_submit_accounts(httplib::Server &);
void register_submit_stores(httplib::Server &);
struct TransferPositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_locations(const httplib::Request &, httplib::Response &);
void register_resume_segments(httplib::Server &);
struct UnlockRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ShowAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_fulfillments(const httplib::Request &, httplib::Response &);
void register_plan_dispatches(httplib::Server &);
void merge_leads(const httplib::Request &, httplib::Response &);
void tally_donations(const httplib::Request &, httplib::Response &);
void rate_vouchers(const httplib::Request &, httplib::Response &);
void tally_carts(const httplib::Request &, httplib::Response &);
void register_hold_credits(httplib::Server &);
void estimate_stores(const httplib::Request &, httplib::Response &);
struct RankTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_shifts(const httplib::Request &, httplib::Response &);
void register_schedule_subscriptions(httplib::Server &);
void review_deposits(const httplib::Request &, httplib::Response &);
void submit_expenses(const httplib::Request &, httplib::Response &);
void register_track_addresses(httplib::Server &);
void hold_segments(const httplib::Request &, httplib::Response &);
void pause_tours(const httplib::Request &, httplib::Response &);
void tally_devices(const httplib::Request &, httplib::Response &);
void register_lock_contacts(httplib::Server &);
void register_resume_budgets(httplib::Server &);
void merge_kits(const httplib::Request &, httplib::Response &);
struct AssignEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_patients(httplib::Server &);
struct LockTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_teams(const httplib::Request &, httplib::Response &);
void transfer_quotes(const httplib::Request &, httplib::Response &);
void duplicate_estimates(const httplib::Request &, httplib::Response &);
void estimate_locations(const httplib::Request &, httplib::Response &);
void register_price_subscriptions(httplib::Server &);
void register_reopen_batches(httplib::Server &);
void create_vehicles(const httplib::Request &, httplib::Response &);
void merge_plans(const httplib::Request &, httplib::Response &);
void notify_teams(const httplib::Request &, httplib::Response &);
void register_track_grants(httplib::Server &);
void publish_articles(const httplib::Request &, httplib::Response &);
void summarize_vehicles(const httplib::Request &, httplib::Response &);
void detail_prescriptions(const httplib::Request &, httplib::Response &);
struct SuspendCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_estimates(const httplib::Request &, httplib::Response &);
struct EstimateParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_fleets(const httplib::Request &, httplib::Response &);
struct AssignPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_lock_returns(httplib::Server &);
struct RatePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_tours(const httplib::Request &, httplib::Response &);
void prioritize_stores(const httplib::Request &, httplib::Response &);
void tally_projects(const httplib::Request &, httplib::Response &);
struct BatchTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_transfers(httplib::Server &);
void assign_kits(const httplib::Request &, httplib::Response &);
struct LockWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_allocations(const httplib::Request &, httplib::Response &);
void duplicate_products(const httplib::Request &, httplib::Response &);
void list_vehicles(const httplib::Request &, httplib::Response &);
void update_units(const httplib::Request &, httplib::Response &);
void split_deposits(const httplib::Request &, httplib::Response &);
void register_notify_expenses(httplib::Server &);
void confirm_venues(const httplib::Request &, httplib::Response &);
void register_prioritize_returns(httplib::Server &);
void reconcile_rosters(const httplib::Request &, httplib::Response &);
struct ArchiveTransfersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RateGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_leads(const httplib::Request &, httplib::Response &);
void estimate_deposits(const httplib::Request &, httplib::Response &);
struct ReassignRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_invoices(const httplib::Request &, httplib::Response &);
struct ScheduleCouponsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_tours(httplib::Server &);
void review_guests(const httplib::Request &, httplib::Response &);
void register_estimate_prescriptions(httplib::Server &);
struct PublishMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_terms(const httplib::Request &, httplib::Response &);
struct ListMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_track_estimates(httplib::Server &);
struct ReassignDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_show_positions(httplib::Server &);
void suspend_grants(const httplib::Request &, httplib::Response &);
struct PlanCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void show_rosters(const httplib::Request &, httplib::Response &);
struct ReconcileInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_summarize_units(httplib::Server &);
void tally_discounts(const httplib::Request &, httplib::Response &);
void approve_shipments(const httplib::Request &, httplib::Response &);
void lock_credits(const httplib::Request &, httplib::Response &);
void register_plan_carts(httplib::Server &);
void finalize_visits(const httplib::Request &, httplib::Response &);
struct UnlockFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_locations(const httplib::Request &, httplib::Response &);
void register_submit_reviews(httplib::Server &);
void hold_addresses(const httplib::Request &, httplib::Response &);
void tally_campaigns(const httplib::Request &, httplib::Response &);
void confirm_itineraries(const httplib::Request &, httplib::Response &);
struct ListGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_prescriptions(httplib::Server &);
void reopen_memberships(const httplib::Request &, httplib::Response &);
void batch_facilities(const httplib::Request &, httplib::Response &);
void price_categories(const httplib::Request &, httplib::Response &);
void show_refunds(const httplib::Request &, httplib::Response &);
struct TallyWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void archive_deliveries(const httplib::Request &, httplib::Response &);
void rate_venues(const httplib::Request &, httplib::Response &);
void reschedule_surveys(const httplib::Request &, httplib::Response &);
struct RestoreCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_reviews(const httplib::Request &, httplib::Response &);
struct CreateTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReopenLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void suspend_vehicles(const httplib::Request &, httplib::Response &);
struct SubmitDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_fulfillments(const httplib::Request &, httplib::Response &);
void publish_receipts(const httplib::Request &, httplib::Response &);
struct RescheduleReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_jobs(const httplib::Request &, httplib::Response &);
void reconcile_packages(const httplib::Request &, httplib::Response &);
void suspend_tenants(const httplib::Request &, httplib::Response &);
void register_pin_tickets(httplib::Server &);
struct PrioritizeBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_stores(const httplib::Request &, httplib::Response &);
void register_unlock_menus(httplib::Server &);
struct ArchiveCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_fulfillments(const httplib::Request &, httplib::Response &);
void unlock_patients(const httplib::Request &, httplib::Response &);
struct SummarizeBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_promotions(httplib::Server &);
void unlock_assets(const httplib::Request &, httplib::Response &);
struct SubmitClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_collections(const httplib::Request &, httplib::Response &);
void resume_purchases(const httplib::Request &, httplib::Response &);
void plan_promotions(const httplib::Request &, httplib::Response &);
void archive_contracts(const httplib::Request &, httplib::Response &);
void register_assign_warehouses(httplib::Server &);
void reconcile_courses(const httplib::Request &, httplib::Response &);
struct TransferReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void cancel_accounts(const httplib::Request &, httplib::Response &);
void register_summarize_registrations(httplib::Server &);
struct HoldPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_forecasts(httplib::Server &);
void prioritize_articles(const httplib::Request &, httplib::Response &);
void detail_appointments(const httplib::Request &, httplib::Response &);
void summarize_periods(const httplib::Request &, httplib::Response &);
void register_assign_shipments(httplib::Server &);
void register_prioritize_reservations(httplib::Server &);
void review_vendors(const httplib::Request &, httplib::Response &);
void transfer_warehouses(const httplib::Request &, httplib::Response &);
struct RankProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void summarize_tenants(const httplib::Request &, httplib::Response &);
struct ReassignPickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_segments(httplib::Server &);
void publish_reservations(const httplib::Request &, httplib::Response &);
void rate_periods(const httplib::Request &, httplib::Response &);
void register_pause_deposits(httplib::Server &);
void register_pause_fulfillments(httplib::Server &);
struct ReopenDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_milestones(const httplib::Request &, httplib::Response &);
void register_transfer_departments(httplib::Server &);
void summarize_trainings(const httplib::Request &, httplib::Response &);
void activate_budgets(const httplib::Request &, httplib::Response &);
struct ShowDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void plan_credits(const httplib::Request &, httplib::Response &);
void confirm_carriers(const httplib::Request &, httplib::Response &);
struct PlanChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct MergePaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_stores(const httplib::Request &, httplib::Response &);
void hold_payments(const httplib::Request &, httplib::Response &);
void notify_campaigns(const httplib::Request &, httplib::Response &);
void prioritize_rentals(const httplib::Request &, httplib::Response &);
void approve_invoices(const httplib::Request &, httplib::Response &);
void reserve_itineraries(const httplib::Request &, httplib::Response &);
struct CloseBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reassign_purchases(const httplib::Request &, httplib::Response &);
struct AssignPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchiveToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_archive_addresses(httplib::Server &);
void register_update_rentals(httplib::Server &);
void hold_patients(const httplib::Request &, httplib::Response &);
void register_close_lessons(httplib::Server &);
void register_archive_plans(httplib::Server &);
void register_reassign_categories(httplib::Server &);
void reserve_warranties(const httplib::Request &, httplib::Response &);
void reserve_shipments(const httplib::Request &, httplib::Response &);
void register_assign_estimates(httplib::Server &);
void register_assign_reservations(httplib::Server &);
void reassign_allocations(const httplib::Request &, httplib::Response &);
void estimate_purchases(const httplib::Request &, httplib::Response &);
void register_price_kits(httplib::Server &);
void settle_campaigns(const httplib::Request &, httplib::Response &);
void register_estimate_rewards(httplib::Server &);
struct SummarizePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_merge_patients(httplib::Server &);
void register_confirm_campaigns(httplib::Server &);
void register_hold_discounts(httplib::Server &);
struct TallyFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_purchases(const httplib::Request &, httplib::Response &);
void activate_products(const httplib::Request &, httplib::Response &);
void summarize_badges(const httplib::Request &, httplib::Response &);
void summarize_rosters(const httplib::Request &, httplib::Response &);
void register_rank_accounts(httplib::Server &);
void register_cancel_enrollments(httplib::Server &);
struct ReviewBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReassignProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_packages(httplib::Server &);
void activate_deliveries(const httplib::Request &, httplib::Response &);
void approve_installments(const httplib::Request &, httplib::Response &);
void register_summarize_allocations(httplib::Server &);
void register_reopen_installments(httplib::Server &);
struct HoldItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rank_plans(const httplib::Request &, httplib::Response &);
void assign_visits(const httplib::Request &, httplib::Response &);
struct RestoreWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_refunds(const httplib::Request &, httplib::Response &);
void restore_budgets(const httplib::Request &, httplib::Response &);
void plan_departments(const httplib::Request &, httplib::Response &);
struct AssignDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_credits(const httplib::Request &, httplib::Response &);
void finalize_discounts(const httplib::Request &, httplib::Response &);
struct RankDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_forecasts(httplib::Server &);
void register_prioritize_warranties(httplib::Server &);
void assign_menus(const httplib::Request &, httplib::Response &);
void register_notify_deposits(httplib::Server &);
void batch_fleets(const httplib::Request &, httplib::Response &);
struct SuspendFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_categories(const httplib::Request &, httplib::Response &);
void reserve_positions(const httplib::Request &, httplib::Response &);
void confirm_quotes(const httplib::Request &, httplib::Response &);
void pause_badges(const httplib::Request &, httplib::Response &);
struct ReassignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TrackWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_parcels(const httplib::Request &, httplib::Response &);
void tally_shipments(const httplib::Request &, httplib::Response &);
void resume_trainings(const httplib::Request &, httplib::Response &);
struct PublishRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_pledges(httplib::Server &);
void cancel_vehicles(const httplib::Request &, httplib::Response &);
void register_duplicate_shifts(httplib::Server &);
struct PlanPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_loans(const httplib::Request &, httplib::Response &);
void duplicate_badges(const httplib::Request &, httplib::Response &);
void restore_discounts(const httplib::Request &, httplib::Response &);
void register_suspend_memberships(httplib::Server &);
struct ListAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivatePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_hold_campaigns(httplib::Server &);
void register_submit_drivers(httplib::Server &);
void create_portfolios(const httplib::Request &, httplib::Response &);
void hold_subscriptions(const httplib::Request &, httplib::Response &);
void merge_carts(const httplib::Request &, httplib::Response &);
void archive_packages(const httplib::Request &, httplib::Response &);
struct UpdatePartnersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_tickets(const httplib::Request &, httplib::Response &);
void register_rank_inspections(httplib::Server &);
struct NotifyAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CancelFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_bookings(const httplib::Request &, httplib::Response &);
struct RateTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_tasks(const httplib::Request &, httplib::Response &);
void estimate_expenses(const httplib::Request &, httplib::Response &);
struct RestoreAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_itineraries(const httplib::Request &, httplib::Response &);
void unlock_grants(const httplib::Request &, httplib::Response &);
void unlock_allocations(const httplib::Request &, httplib::Response &);
void summarize_pledges(const httplib::Request &, httplib::Response &);
void lock_dispatches(const httplib::Request &, httplib::Response &);
void summarize_memberships(const httplib::Request &, httplib::Response &);
struct PublishBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct EstimateSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_tours(const httplib::Request &, httplib::Response &);
struct DuplicateTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct DetailCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_teams(const httplib::Request &, httplib::Response &);
struct UnlockProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void price_branches(const httplib::Request &, httplib::Response &);
void register_close_events(httplib::Server &);
void publish_lessons(const httplib::Request &, httplib::Response &);
void register_show_stores(httplib::Server &);
void publish_subscriptions(const httplib::Request &, httplib::Response &);
void batch_carriers(const httplib::Request &, httplib::Response &);
void resume_bookings(const httplib::Request &, httplib::Response &);
void prioritize_tickets(const httplib::Request &, httplib::Response &);
void resume_listings(const httplib::Request &, httplib::Response &);
void confirm_seasons(const httplib::Request &, httplib::Response &);
void detail_shifts(const httplib::Request &, httplib::Response &);
void register_create_workorders(httplib::Server &);
void register_confirm_visits(httplib::Server &);
void register_pause_agreements(httplib::Server &);
struct FinalizeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_dispatches(const httplib::Request &, httplib::Response &);
void register_submit_payments(httplib::Server &);
struct SettleMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_deposits(httplib::Server &);
void rate_returns(const httplib::Request &, httplib::Response &);
void reassign_branches(const httplib::Request &, httplib::Response &);
void review_donations(const httplib::Request &, httplib::Response &);
void register_split_warehouses(httplib::Server &);
void register_publish_purchases(httplib::Server &);
struct ExtendFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_fleets(httplib::Server &);
void register_split_trainings(httplib::Server &);
void register_archive_facilities(httplib::Server &);
void lock_clinics(const httplib::Request &, httplib::Response &);
void transfer_campaigns(const httplib::Request &, httplib::Response &);
struct HoldWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_estimates(const httplib::Request &, httplib::Response &);
void submit_positions(const httplib::Request &, httplib::Response &);
struct DuplicateLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_returns(const httplib::Request &, httplib::Response &);
void detail_milestones(const httplib::Request &, httplib::Response &);
void register_extend_carts(httplib::Server &);
void register_merge_prescriptions(httplib::Server &);
void close_enrollments(const httplib::Request &, httplib::Response &);
void reopen_grants(const httplib::Request &, httplib::Response &);
struct ArchiveCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reassign_quotes(httplib::Server &);
void track_subscriptions(const httplib::Request &, httplib::Response &);
void rank_benefits(const httplib::Request &, httplib::Response &);
void register_detail_proposals(httplib::Server &);
void archive_categories(const httplib::Request &, httplib::Response &);
void register_create_claims(httplib::Server &);
void register_plan_trainings(httplib::Server &);
struct CreateChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RankUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void rate_trips(const httplib::Request &, httplib::Response &);
struct DuplicateLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_agreements(const httplib::Request &, httplib::Response &);
void register_close_portfolios(httplib::Server &);
void register_track_lessons(httplib::Server &);
void reserve_pickups(const httplib::Request &, httplib::Response &);
struct NotifyVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_quotes(const httplib::Request &, httplib::Response &);
void register_detail_units(httplib::Server &);
void merge_addresses(const httplib::Request &, httplib::Response &);
void register_submit_ratings(httplib::Server &);
void notify_grants(const httplib::Request &, httplib::Response &);
void register_restore_programs(httplib::Server &);
void create_campaigns(const httplib::Request &, httplib::Response &);
void register_duplicate_clinics(httplib::Server &);
void submit_budgets(const httplib::Request &, httplib::Response &);
void tally_budgets(const httplib::Request &, httplib::Response &);
void prioritize_discounts(const httplib::Request &, httplib::Response &);
void register_cancel_addresses(httplib::Server &);
void reconcile_segments(const httplib::Request &, httplib::Response &);
struct RankShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_tally_carriers(httplib::Server &);
struct SettleMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_reservations(const httplib::Request &, httplib::Response &);
struct SummarizeLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void split_portfolios(const httplib::Request &, httplib::Response &);
struct ReopenGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_allocations(const httplib::Request &, httplib::Response &);
struct ReservePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void merge_channels(const httplib::Request &, httplib::Response &);
void register_cancel_promotions(httplib::Server &);
void settle_visits(const httplib::Request &, httplib::Response &);
void rate_tickets(const httplib::Request &, httplib::Response &);
void submit_contacts(const httplib::Request &, httplib::Response &);
void submit_categories(const httplib::Request &, httplib::Response &);
void register_close_carriers(httplib::Server &);
void register_list_teams(httplib::Server &);
void register_reconcile_orders(httplib::Server &);
struct ResumeEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ArchivePortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_resume_tickets(httplib::Server &);
void register_price_assets(httplib::Server &);
void settle_programs(const httplib::Request &, httplib::Response &);
void register_archive_invoices(httplib::Server &);
void lock_terms(const httplib::Request &, httplib::Response &);
void suspend_credits(const httplib::Request &, httplib::Response &);
void update_events(const httplib::Request &, httplib::Response &);
void register_activate_surveys(httplib::Server &);
void restore_suppliers(const httplib::Request &, httplib::Response &);
void update_vendors(const httplib::Request &, httplib::Response &);
void publish_surveys(const httplib::Request &, httplib::Response &);
struct SummarizeCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pause_drivers(httplib::Server &);
struct UnlockSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_venues(const httplib::Request &, httplib::Response &);
struct ApprovePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_ratings(httplib::Server &);
void duplicate_purchases(const httplib::Request &, httplib::Response &);
struct NotifyPurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_rank_grants(httplib::Server &);
struct ActivateBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pin_reviews(const httplib::Request &, httplib::Response &);
void approve_assets(const httplib::Request &, httplib::Response &);
void track_tours(const httplib::Request &, httplib::Response &);
void update_drivers(const httplib::Request &, httplib::Response &);
void finalize_prices(const httplib::Request &, httplib::Response &);
void approve_balances(const httplib::Request &, httplib::Response &);
struct SuspendGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_trips(const httplib::Request &, httplib::Response &);
void activate_jobs(const httplib::Request &, httplib::Response &);
void register_unlock_orders(httplib::Server &);
void tally_partners(const httplib::Request &, httplib::Response &);
void split_leads(const httplib::Request &, httplib::Response &);
void register_duplicate_segments(httplib::Server &);
void register_confirm_invoices(httplib::Server &);
struct ArchiveWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_approve_grants(httplib::Server &);
void reassign_wishlists(const httplib::Request &, httplib::Response &);
void reconcile_shifts(const httplib::Request &, httplib::Response &);
void reserve_lessons(const httplib::Request &, httplib::Response &);
struct TransferGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_tickets(const httplib::Request &, httplib::Response &);
void reopen_itineraries(const httplib::Request &, httplib::Response &);
struct ActivateWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_carts(const httplib::Request &, httplib::Response &);
void register_unlock_locations(httplib::Server &);
void register_approve_categories(httplib::Server &);
void register_publish_reviews(httplib::Server &);
void register_publish_returns(httplib::Server &);
void lock_shifts(const httplib::Request &, httplib::Response &);
void confirm_workorders(const httplib::Request &, httplib::Response &);
void confirm_badges(const httplib::Request &, httplib::Response &);
void submit_parcels(const httplib::Request &, httplib::Response &);
void split_jobs(const httplib::Request &, httplib::Response &);
struct PinEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReviewLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivateReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_collections(const httplib::Request &, httplib::Response &);
void restore_benefits(const httplib::Request &, httplib::Response &);
void submit_vehicles(const httplib::Request &, httplib::Response &);
void archive_warranties(const httplib::Request &, httplib::Response &);
void register_extend_channels(httplib::Server &);
void register_unlock_positions(httplib::Server &);
struct UpdateInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_transfer_budgets(httplib::Server &);
void merge_customers(const httplib::Request &, httplib::Response &);
struct SplitClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_products(httplib::Server &);
struct PublishDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_workorders(const httplib::Request &, httplib::Response &);
void suspend_dispatches(const httplib::Request &, httplib::Response &);
struct DetailPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_reviews(const httplib::Request &, httplib::Response &);
struct NotifyMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SubmitCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_wishlists(const httplib::Request &, httplib::Response &);
void register_notify_patients(httplib::Server &);
void merge_accounts(const httplib::Request &, httplib::Response &);
struct ReopenSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct BatchItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PublishDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_agreements(const httplib::Request &, httplib::Response &);
struct NotifyRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_devices(const httplib::Request &, httplib::Response &);
struct CloseItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void tally_reservations(const httplib::Request &, httplib::Response &);
struct PinBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_segments(const httplib::Request &, httplib::Response &);
struct EstimateTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_suspend_fulfillments(httplib::Server &);
struct TrackStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_price_rosters(httplib::Server &);
void register_track_positions(httplib::Server &);
void reconcile_pledges(const httplib::Request &, httplib::Response &);
struct ReconcileToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_plan_tasks(httplib::Server &);
void notify_drivers(const httplib::Request &, httplib::Response &);
void register_transfer_ratings(httplib::Server &);
void price_credits(const httplib::Request &, httplib::Response &);
struct TrackRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_jobs(const httplib::Request &, httplib::Response &);
struct ResumePackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_positions(const httplib::Request &, httplib::Response &);
struct MergeAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_duplicate_warehouses(httplib::Server &);
struct ResumeBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_accounts(const httplib::Request &, httplib::Response &);
struct RestoreParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void duplicate_donations(const httplib::Request &, httplib::Response &);
void register_track_customers(httplib::Server &);
void batch_partners(const httplib::Request &, httplib::Response &);
void create_grants(const httplib::Request &, httplib::Response &);
void register_reconcile_vendors(httplib::Server &);
void split_milestones(const httplib::Request &, httplib::Response &);
void archive_fulfillments(const httplib::Request &, httplib::Response &);
struct NotifyClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_settle_stores(httplib::Server &);
void register_activate_clinics(httplib::Server &);
void transfer_orders(const httplib::Request &, httplib::Response &);
void rank_memberships(const httplib::Request &, httplib::Response &);
void assign_trips(const httplib::Request &, httplib::Response &);
void batch_badges(const httplib::Request &, httplib::Response &);
void reassign_agreements(const httplib::Request &, httplib::Response &);
void register_approve_seasons(httplib::Server &);
struct ShowVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void review_seasons(const httplib::Request &, httplib::Response &);
void publish_branches(const httplib::Request &, httplib::Response &);
void list_leads(const httplib::Request &, httplib::Response &);
void show_jobs(const httplib::Request &, httplib::Response &);
struct ReopenAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_jobs(const httplib::Request &, httplib::Response &);
void notify_leases(const httplib::Request &, httplib::Response &);
void rate_wishlists(const httplib::Request &, httplib::Response &);
void list_lots(const httplib::Request &, httplib::Response &);
void resume_products(const httplib::Request &, httplib::Response &);
struct DuplicateCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_list_payouts(httplib::Server &);
void close_terms(const httplib::Request &, httplib::Response &);
void register_plan_projects(httplib::Server &);
struct SuspendPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_seasons(httplib::Server &);
void restore_transfers(const httplib::Request &, httplib::Response &);
void tally_lessons(const httplib::Request &, httplib::Response &);
void create_reservations(const httplib::Request &, httplib::Response &);
struct RankLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_devices(const httplib::Request &, httplib::Response &);
struct ReservePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_detail_forecasts(httplib::Server &);
void close_appointments(const httplib::Request &, httplib::Response &);
struct ReserveExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ReconcileRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reserve_vehicles(const httplib::Request &, httplib::Response &);
struct EstimateTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_reschedule_reservations(httplib::Server &);
void register_activate_articles(httplib::Server &);
void reschedule_trainings(const httplib::Request &, httplib::Response &);
struct FinalizeBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void activate_pledges(const httplib::Request &, httplib::Response &);
struct DuplicateCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct RestoreVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void create_events(const httplib::Request &, httplib::Response &);
void resume_assets(const httplib::Request &, httplib::Response &);
void submit_warehouses(const httplib::Request &, httplib::Response &);
struct SuspendArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_merge_claims(httplib::Server &);
struct ApprovePositionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reopen_subscriptions(const httplib::Request &, httplib::Response &);
void split_bookings(const httplib::Request &, httplib::Response &);
struct DetailBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_reservations(const httplib::Request &, httplib::Response &);
struct SplitRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_donations(const httplib::Request &, httplib::Response &);
void register_review_lessons(httplib::Server &);
struct ReconcileKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PrioritizeUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PauseBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_locations(const httplib::Request &, httplib::Response &);
struct RateDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_extend_products(httplib::Server &);
void rank_payouts(const httplib::Request &, httplib::Response &);
void close_positions(const httplib::Request &, httplib::Response &);
void split_lessons(const httplib::Request &, httplib::Response &);
struct ScheduleWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_cancel_returns(httplib::Server &);
void register_reassign_parcels(httplib::Server &);
struct RatePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_finalize_suppliers(httplib::Server &);
void register_price_milestones(httplib::Server &);
void register_settle_trips(httplib::Server &);
void register_settle_lots(httplib::Server &);
void confirm_products(const httplib::Request &, httplib::Response &);
void summarize_clinics(const httplib::Request &, httplib::Response &);
void estimate_coupons(const httplib::Request &, httplib::Response &);
void register_reschedule_visits(httplib::Server &);
struct SummarizeTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_categories(const httplib::Request &, httplib::Response &);
struct ReopenMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void pause_bookings(const httplib::Request &, httplib::Response &);
void estimate_carriers(const httplib::Request &, httplib::Response &);
void pause_memberships(const httplib::Request &, httplib::Response &);
void close_payments(const httplib::Request &, httplib::Response &);
void reassign_rentals(const httplib::Request &, httplib::Response &);
void submit_bookings(const httplib::Request &, httplib::Response &);
void tally_stores(const httplib::Request &, httplib::Response &);
void settle_trainings(const httplib::Request &, httplib::Response &);
void split_forecasts(const httplib::Request &, httplib::Response &);
void rank_reviews(const httplib::Request &, httplib::Response &);
struct RateQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_pledges(const httplib::Request &, httplib::Response &);
void register_pin_visits(httplib::Server &);
void extend_rosters(const httplib::Request &, httplib::Response &);
void register_pin_portfolios(httplib::Server &);
struct SplitStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void hold_vouchers(const httplib::Request &, httplib::Response &);
void register_reopen_segments(httplib::Server &);
struct SettleWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void schedule_tickets(const httplib::Request &, httplib::Response &);
void transfer_accounts(const httplib::Request &, httplib::Response &);
void list_benefits(const httplib::Request &, httplib::Response &);
void tally_jobs(const httplib::Request &, httplib::Response &);
void schedule_collections(const httplib::Request &, httplib::Response &);
void settle_addresses(const httplib::Request &, httplib::Response &);
void archive_donations(const httplib::Request &, httplib::Response &);
void tally_kits(const httplib::Request &, httplib::Response &);
struct PrioritizeBadgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_fleets(const httplib::Request &, httplib::Response &);
struct PublishDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_create_bookings(httplib::Server &);
struct SubmitTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallySegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void approve_menus(const httplib::Request &, httplib::Response &);
void summarize_seasons(const httplib::Request &, httplib::Response &);
struct SubmitSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_batches(const httplib::Request &, httplib::Response &);
void cancel_installments(const httplib::Request &, httplib::Response &);
struct TransferMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct TallyForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SuspendParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_memberships(const httplib::Request &, httplib::Response &);
void track_drivers(const httplib::Request &, httplib::Response &);
void price_purchases(const httplib::Request &, httplib::Response &);
void publish_clinics(const httplib::Request &, httplib::Response &);
void detail_coupons(const httplib::Request &, httplib::Response &);
void register_submit_carts(httplib::Server &);
struct CloseClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_expenses(const httplib::Request &, httplib::Response &);
struct PriceToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ActivateAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_cancel_guests(httplib::Server &);
struct AssignWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_appointments(const httplib::Request &, httplib::Response &);
void duplicate_seasons(const httplib::Request &, httplib::Response &);
void register_prioritize_invoices(httplib::Server &);
struct ReopenDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void track_articles(const httplib::Request &, httplib::Response &);
void register_submit_orders(httplib::Server &);
void hold_warehouses(const httplib::Request &, httplib::Response &);
void prioritize_purchases(const httplib::Request &, httplib::Response &);
void register_reopen_orders(httplib::Server &);
void price_returns(const httplib::Request &, httplib::Response &);
void register_duplicate_coupons(httplib::Server &);
void register_lock_campaigns(httplib::Server &);
struct ScheduleTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_split_expenses(httplib::Server &);
void register_reschedule_tickets(httplib::Server &);
void reschedule_contacts(const httplib::Request &, httplib::Response &);
void summarize_lessons(const httplib::Request &, httplib::Response &);
struct BatchGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_pin_memberships(httplib::Server &);
void register_merge_packages(httplib::Server &);
struct ConfirmKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct PlanReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_assign_payouts(httplib::Server &);
struct ScheduleFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_units(const httplib::Request &, httplib::Response &);
void finalize_invoices(const httplib::Request &, httplib::Response &);
struct DuplicateBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reschedule_dispatches(const httplib::Request &, httplib::Response &);
void register_suspend_projects(httplib::Server &);
void register_reserve_products(httplib::Server &);
void price_vendors(const httplib::Request &, httplib::Response &);
void schedule_enrollments(const httplib::Request &, httplib::Response &);
struct ListForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void close_trips(const httplib::Request &, httplib::Response &);
struct ConfirmTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_publish_facilities(httplib::Server &);
void transfer_courses(const httplib::Request &, httplib::Response &);
void show_leases(const httplib::Request &, httplib::Response &);
void register_archive_deposits(httplib::Server &);
void approve_ratings(const httplib::Request &, httplib::Response &);
void register_list_promotions(httplib::Server &);
void prioritize_accounts(const httplib::Request &, httplib::Response &);
struct ReconcileDiscountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_batch_units(httplib::Server &);
void register_merge_surveys(httplib::Server &);
struct PinCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void finalize_milestones(const httplib::Request &, httplib::Response &);
void pin_events(const httplib::Request &, httplib::Response &);
void register_plan_benefits(httplib::Server &);
void suspend_rosters(const httplib::Request &, httplib::Response &);
void tally_courses(const httplib::Request &, httplib::Response &);
void list_positions(const httplib::Request &, httplib::Response &);
void finalize_contracts(const httplib::Request &, httplib::Response &);
void review_facilities(const httplib::Request &, httplib::Response &);
void assign_promotions(const httplib::Request &, httplib::Response &);
void register_pause_prescriptions(httplib::Server &);
void register_approve_payments(httplib::Server &);
struct SplitPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void resume_reviews(const httplib::Request &, httplib::Response &);
void register_batch_loans(httplib::Server &);
struct PublishProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct UnlockVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void restore_seasons(const httplib::Request &, httplib::Response &);
struct BatchContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_estimate_invoices(httplib::Server &);
void review_periods(const httplib::Request &, httplib::Response &);
void price_terms(const httplib::Request &, httplib::Response &);
struct ReassignWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void notify_courses(const httplib::Request &, httplib::Response &);
struct RateRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void assign_credits(const httplib::Request &, httplib::Response &);
void track_dispatches(const httplib::Request &, httplib::Response &);
void finalize_lots(const httplib::Request &, httplib::Response &);
void review_returns(const httplib::Request &, httplib::Response &);
void schedule_vendors(const httplib::Request &, httplib::Response &);
struct FinalizeLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_suspend_leases(httplib::Server &);
void review_leads(const httplib::Request &, httplib::Response &);
void list_prices(const httplib::Request &, httplib::Response &);
void register_plan_drivers(httplib::Server &);
void batch_lots(const httplib::Request &, httplib::Response &);
void finalize_vendors(const httplib::Request &, httplib::Response &);
void duplicate_itineraries(const httplib::Request &, httplib::Response &);
void register_approve_workorders(httplib::Server &);
void rate_carriers(const httplib::Request &, httplib::Response &);
void register_reassign_milestones(httplib::Server &);
void rate_assets(const httplib::Request &, httplib::Response &);
void extend_milestones(const httplib::Request &, httplib::Response &);
void register_extend_vouchers(httplib::Server &);
void register_split_payouts(httplib::Server &);
struct RescheduleJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void extend_teams(const httplib::Request &, httplib::Response &);
void reopen_clinics(const httplib::Request &, httplib::Response &);
void review_orders(const httplib::Request &, httplib::Response &);
void register_schedule_pledges(httplib::Server &);
void split_reservations(const httplib::Request &, httplib::Response &);
void register_activate_discounts(httplib::Server &);
void summarize_batches(const httplib::Request &, httplib::Response &);
void assign_memberships(const httplib::Request &, httplib::Response &);
struct RescheduleProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_confirm_discounts(httplib::Server &);
struct RestoreStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_update_channels(httplib::Server &);
struct MergeFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void update_memberships(const httplib::Request &, httplib::Response &);
void suspend_pledges(const httplib::Request &, httplib::Response &);
void extend_estimates(const httplib::Request &, httplib::Response &);
void suspend_trainings(const httplib::Request &, httplib::Response &);
void register_notify_accounts(httplib::Server &);
struct PlanBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void batch_leases(const httplib::Request &, httplib::Response &);
void finalize_bookings(const httplib::Request &, httplib::Response &);
void show_customers(const httplib::Request &, httplib::Response &);
void cancel_clinics(const httplib::Request &, httplib::Response &);
void update_bookings(const httplib::Request &, httplib::Response &);
struct ApproveLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ResumeReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct FinalizeExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void confirm_contacts(const httplib::Request &, httplib::Response &);
void register_reopen_fleets(httplib::Server &);
void approve_locations(const httplib::Request &, httplib::Response &);
struct UpdateRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void reconcile_listings(const httplib::Request &, httplib::Response &);
struct PausePledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void prioritize_bookings(const httplib::Request &, httplib::Response &);
void register_unlock_fulfillments(httplib::Server &);
void pause_appointments(const httplib::Request &, httplib::Response &);
void register_restore_articles(httplib::Server &);
struct DetailTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct ConfirmPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void unlock_suppliers(const httplib::Request &, httplib::Response &);
void publish_rewards(const httplib::Request &, httplib::Response &);
struct SuspendVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_schedule_segments(httplib::Server &);
void tally_prescriptions(const httplib::Request &, httplib::Response &);
void reopen_receipts(const httplib::Request &, httplib::Response &);
struct ConfirmTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void register_close_suppliers(httplib::Server &);
void track_portfolios(const httplib::Request &, httplib::Response &);
void pin_campaigns(const httplib::Request &, httplib::Response &);
void register_resume_fleets(httplib::Server &);
void register_cancel_rewards(httplib::Server &);
void unlock_wishlists(const httplib::Request &, httplib::Response &);
void register_archive_rewards(httplib::Server &);
void reopen_benefits(const httplib::Request &, httplib::Response &);
struct ReconcilePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct CreateAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
struct SplitCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };
void settle_receipts(const httplib::Request &, httplib::Response &);
void merge_wishlists(const httplib::Request &, httplib::Response &);
void reschedule_tenants(const httplib::Request &, httplib::Response &);
void estimate_claims(const httplib::Request &, httplib::Response &);

struct RouteEntry { const char *path; HttplibHandler handler; };

static const RouteEntry kRoutes[] = {
    {"/quotes/extend", extend_quotes},
    {"/accounts/hold", hold_accounts},
    {"/invoices/price", price_invoices},
    {"/enrollments/show", show_enrollments},
    {"/warranties/unlock", unlock_warranties},
    {"/tenants/detail", detail_tenants},
    {"/jobs/prioritize", prioritize_jobs},
    {"/purchases/unlock", unlock_purchases},
    {"/deliveries/approve", approve_deliveries},
    {"/inspections/reopen", reopen_inspections},
    {"/events/archive/(.+)", archive_events},
    {"/venues/detail", detail_venues},
    {"/prices/tally", tally_prices},
    {"/menus/lock/(.+)", lock_menus},
    {"/lessons/batch", batch_lessons},
    {"/shifts/review", review_shifts},
    {"/kits/duplicate", duplicate_kits},
    {"/enrollments/settle", settle_enrollments},
    {"/contracts/reschedule", reschedule_contracts},
    {"/loans/schedule", schedule_loans},
    {"/positions/pause", pause_positions},
    {"/channels/transfer", transfer_channels},
    {"/addresses/reserve", reserve_addresses},
    {"/campaigns/restore", restore_campaigns},
    {"/fulfillments/create", create_fulfillments},
    {"/invoices/list", list_invoices},
    {"/carriers/schedule", schedule_carriers},
    {"/partners/cancel", cancel_partners},
    {"/parcels/rate", rate_parcels},
    {"/parcels/schedule", schedule_parcels},
    {"/parcels/activate", activate_parcels},
    {"/dispatches/activate", activate_dispatches},
    {"/campaigns/summarize", summarize_campaigns},
    {"/positions/finalize", finalize_positions},
    {"/accounts/duplicate", duplicate_accounts},
    {"/articles/notify", notify_articles},
    {"/categories/rate", rate_categories},
    {"/payments/update", update_payments},
    {"/tasks/rank", rank_tasks},
    {"/locations/suspend", suspend_locations},
    {"/reviews/batch", batch_reviews},
    {"/units/restore", restore_units},
    {"/surveys/confirm", confirm_surveys},
    {"/carriers/plan", plan_carriers},
    {"/donations/tally", tally_donations},
    {"/vouchers/rate", rate_vouchers},
    {"/deposits/review", review_deposits},
    {"/devices/tally", tally_devices},
    {"/vehicles/create", create_vehicles},
    {"/teams/notify", notify_teams},
    {"/articles/publish", publish_articles},
    {"/prescriptions/detail", detail_prescriptions},
    {"/tours/resume", resume_tours},
    {"/kits/assign", assign_kits},
    {"/allocations/approve", approve_allocations},
    {"/vehicles/list", list_vehicles},
    {"/units/update", update_units},
    {"/deposits/split/(.+)", split_deposits},
    {"/rosters/reconcile", reconcile_rosters},
    {"/leads/reconcile", reconcile_leads},
    {"/discounts/tally", tally_discounts},
    {"/shipments/approve", approve_shipments},
    {"/memberships/reopen", reopen_memberships},
    {"/categories/price", price_categories},
    {"/refunds/show", show_refunds},
    {"/deliveries/archive", archive_deliveries},
    {"/vehicles/suspend/(.+)", suspend_vehicles},
    {"/fulfillments/merge", merge_fulfillments},
    {"/receipts/publish", publish_receipts},
    {"/packages/reconcile", reconcile_packages},
    {"/stores/reopen", reopen_stores},
    {"/fulfillments/resume", resume_fulfillments},
    {"/articles/prioritize", prioritize_articles},
    {"/appointments/detail", detail_appointments},
    {"/periods/summarize", summarize_periods},
    {"/tenants/summarize", summarize_tenants},
    {"/reservations/publish", publish_reservations},
    {"/periods/rate", rate_periods},
    {"/trainings/summarize", summarize_trainings},
    {"/carriers/confirm", confirm_carriers},
    {"/invoices/approve", approve_invoices},
    {"/itineraries/reserve", reserve_itineraries},
    {"/patients/hold", hold_patients},
    {"/shipments/reserve", reserve_shipments},
    {"/allocations/reassign", reassign_allocations},
    {"/deliveries/activate", activate_deliveries},
    {"/discounts/finalize", finalize_discounts},
    {"/fleets/batch", batch_fleets},
    {"/categories/extend", extend_categories},
    {"/positions/reserve", reserve_positions},
    {"/quotes/confirm", confirm_quotes},
    {"/parcels/price", price_parcels},
    {"/shipments/tally", tally_shipments},
    {"/vehicles/cancel", cancel_vehicles},
    {"/loans/tally", tally_loans},
    {"/tasks/reconcile", reconcile_tasks},
    {"/expenses/estimate", estimate_expenses},
    {"/itineraries/approve", approve_itineraries},
    {"/allocations/unlock", unlock_allocations},
    {"/pledges/summarize/(.+)", summarize_pledges},
    {"/memberships/summarize", summarize_memberships},
    {"/teams/activate", activate_teams},
    {"/lessons/publish/(.+)", publish_lessons},
    {"/subscriptions/publish", publish_subscriptions},
    {"/carriers/batch", batch_carriers},
    {"/bookings/resume", resume_bookings},
    {"/returns/rate", rate_returns},
    {"/branches/reassign", reassign_branches},
    {"/clinics/lock", lock_clinics},
    {"/returns/settle", settle_returns},
    {"/enrollments/close", close_enrollments},
    {"/grants/reopen", reopen_grants},
    {"/subscriptions/track", track_subscriptions},
    {"/categories/archive", archive_categories},
    {"/trips/rate/(.+)", rate_trips},
    {"/pickups/reserve", reserve_pickups},
    {"/grants/notify", notify_grants},
    {"/campaigns/create", create_campaigns},
    {"/budgets/tally", tally_budgets},
    {"/reservations/schedule", schedule_reservations},
    {"/portfolios/split", split_portfolios},
    {"/allocations/notify", notify_allocations},
    {"/visits/settle", settle_visits},
    {"/tickets/rate", rate_tickets},
    {"/categories/submit", submit_categories},
    {"/programs/settle", settle_programs},
    {"/surveys/publish", publish_surveys},
    {"/venues/hold", hold_venues},
    {"/tours/track", track_tours},
    {"/balances/approve/(.+)", approve_balances},
    {"/trips/schedule", schedule_trips},
    {"/partners/tally", tally_partners},
    {"/shifts/reconcile", reconcile_shifts},
    {"/lessons/reserve", reserve_lessons},
    {"/shifts/lock", lock_shifts},
    {"/workorders/confirm/(.+)", confirm_workorders},
    {"/collections/restore", restore_collections},
    {"/dispatches/suspend/(.+)", suspend_dispatches},
    {"/reviews/reopen", reopen_reviews},
    {"/agreements/reopen", reopen_agreements},
    {"/devices/notify", notify_devices},
    {"/reservations/tally", tally_reservations},
    {"/segments/create", create_segments},
    {"/drivers/notify", notify_drivers},
    {"/credits/price", price_credits},
    {"/jobs/reopen", reopen_jobs},
    {"/orders/transfer", transfer_orders},
    {"/trips/assign", assign_trips},
    {"/agreements/reassign", reassign_agreements},
    {"/branches/publish", publish_branches},
    {"/leads/list", list_leads},
    {"/jobs/reserve", reserve_jobs},
    {"/leases/notify", notify_leases},
    {"/lots/list", list_lots},
    {"/transfers/restore", restore_transfers},
    {"/devices/update", update_devices},
    {"/appointments/close", close_appointments},
    {"/vehicles/reserve", reserve_vehicles},
    {"/events/create", create_events},
    {"/subscriptions/reopen", reopen_subscriptions},
    {"/reservations/hold", hold_reservations},
    {"/locations/hold", hold_locations},
    {"/payouts/rank", rank_payouts},
    {"/positions/close", close_positions},
    {"/clinics/summarize", summarize_clinics},
    {"/categories/batch", batch_categories},
    {"/bookings/pause", pause_bookings},
    {"/carriers/estimate", estimate_carriers},
    {"/payments/close", close_payments},
    {"/rentals/reassign", reassign_rentals},
    {"/reviews/rank", rank_reviews},
    {"/rosters/extend", extend_rosters},
    {"/tickets/schedule", schedule_tickets},
    {"/accounts/transfer", transfer_accounts},
    {"/benefits/list/(.+)", list_benefits},
    {"/jobs/tally", tally_jobs},
    {"/kits/tally", tally_kits},
    {"/fleets/confirm", confirm_fleets},
    {"/menus/approve", approve_menus},
    {"/batches/assign", assign_batches},
    {"/drivers/track/(.+)", track_drivers},
    {"/articles/track", track_articles},
    {"/invoices/finalize", finalize_invoices},
    {"/vendors/price", price_vendors},
    {"/enrollments/schedule", schedule_enrollments},
    {"/trips/close", close_trips},
    {"/courses/transfer", transfer_courses},
    {"/ratings/approve", approve_ratings},
    {"/accounts/prioritize", prioritize_accounts},
    {"/events/pin", pin_events},
    {"/courses/tally", tally_courses},
    {"/contracts/finalize", finalize_contracts},
    {"/facilities/review", review_facilities},
    {"/reviews/resume", resume_reviews},
    {"/periods/review", review_periods},
    {"/terms/price", price_terms},
    {"/vendors/schedule", schedule_vendors},
    {"/leads/review", review_leads},
    {"/carriers/rate", rate_carriers},
    {"/teams/extend", extend_teams},
    {"/batches/summarize", summarize_batches},
    {"/memberships/assign", assign_memberships},
    {"/estimates/extend", extend_estimates},
    {"/bookings/update/(.+)", update_bookings},
    {"/contacts/confirm", confirm_contacts},
    {"/listings/reconcile", reconcile_listings},
    {"/bookings/prioritize", prioritize_bookings},
    {"/prescriptions/tally", tally_prescriptions},
    {"/portfolios/track", track_portfolios},
    {"/campaigns/pin", pin_campaigns},
    {"/benefits/reopen", reopen_benefits},
    {"/tenants/reschedule", reschedule_tenants},
};

static void mount_handler_objects(httplib::Server *server)
{
    server->Post("/benefits/unlock", UnlockBenefitsHandler{});
    server->Post("/wishlists/publish", PublishWishlistsHandler{});
    server->Post("/customers/extend", ExtendCustomersHandler{});
    server->Post("/timesheets/detail", DetailTimesheetsHandler{});
    server->Post("/credits/split", SplitCreditsHandler{});
    server->Post("/batches/transfer", TransferBatchesHandler{});
    server->Post("/credits/batch", BatchCreditsHandler{});
    server->Post("/milestones/review", ReviewMilestonesHandler{});
    server->Post("/returns/extend", ExtendReturnsHandler{});
    server->Post("/registrations/close/(.+)", CloseRegistrationsHandler{});
    server->Post("/proposals/tally", TallyProposalsHandler{});
    server->Post("/vehicles/detail", DetailVehiclesHandler{});
    server->Post("/articles/close", CloseArticlesHandler{});
    server->Post("/prescriptions/hold", HoldPrescriptionsHandler{});
    server->Post("/prices/review", ReviewPricesHandler{});
    server->Post("/carriers/pause", PauseCarriersHandler{});
    server->Post("/tenants/rate", RateTenantsHandler{});
    server->Post("/facilities/update", UpdateFacilitiesHandler{});
    server->Post("/periods/pause", PausePeriodsHandler{});
    server->Post("/vouchers/reschedule", RescheduleVouchersHandler{});
    server->Post("/plans/transfer", TransferPlansHandler{});
    server->Post("/lots/notify", NotifyLotsHandler{});
    server->Post("/devices/cancel", CancelDevicesHandler{});
    server->Post("/coupons/lock/(.+)", LockCouponsHandler{});
    server->Post("/facilities/resume", ResumeFacilitiesHandler{});
    server->Post("/departments/price", PriceDepartmentsHandler{});
    server->Post("/registrations/plan", PlanRegistrationsHandler{});
    server->Post("/expenses/reconcile", ReconcileExpensesHandler{});
    server->Post("/prices/settle", SettlePricesHandler{});
    server->Post("/customers/estimate", EstimateCustomersHandler{});
    server->Post("/memberships/tally", TallyMembershipsHandler{});
    server->Post("/collections/merge", MergeCollectionsHandler{});
    server->Post("/reservations/duplicate", DuplicateReservationsHandler{});
    server->Post("/tickets/merge", MergeTicketsHandler{});
    server->Post("/articles/submit", SubmitArticlesHandler{});
    server->Post("/quotes/notify", NotifyQuotesHandler{});
    server->Post("/refunds/merge", MergeRefundsHandler{});
    server->Post("/registrations/batch", BatchRegistrationsHandler{});
    server->Post("/prescriptions/rate", RatePrescriptionsHandler{});
    server->Post("/trainings/notify", NotifyTrainingsHandler{});
    server->Post("/carriers/reconcile", ReconcileCarriersHandler{});
    server->Post("/coupons/publish", PublishCouponsHandler{});
    server->Post("/terms/update", UpdateTermsHandler{});
    server->Post("/branches/notify", NotifyBranchesHandler{});
    server->Post("/shipments/reassign", ReassignShipmentsHandler{});
    server->Post("/campaigns/track", TrackCampaignsHandler{});
    server->Post("/warranties/confirm", ConfirmWarrantiesHandler{});
    server->Post("/shifts/reschedule", RescheduleShiftsHandler{});
    server->Post("/patients/split", SplitPatientsHandler{});
    server->Post("/batches/notify", NotifyBatchesHandler{});
    server->Post("/tenants/hold", HoldTenantsHandler{});
    server->Post("/quotes/list", ListQuotesHandler{});
    server->Post("/credits/confirm", ConfirmCreditsHandler{});
    server->Post("/registrations/show", ShowRegistrationsHandler{});
    server->Post("/jobs/reconcile", ReconcileJobsHandler{});
    server->Post("/teams/pin", PinTeamsHandler{});
    server->Post("/grants/resume", ResumeGrantsHandler{});
    server->Post("/registrations/list", ListRegistrationsHandler{});
    server->Post("/patients/close", ClosePatientsHandler{});
    server->Post("/guests/publish", PublishGuestsHandler{});
    server->Post("/trips/reassign/(.+)", ReassignTripsHandler{});
    server->Post("/registrations/extend", ExtendRegistrationsHandler{});
    server->Post("/deliveries/reopen", ReopenDeliveriesHandler{});
    server->Post("/courses/summarize", SummarizeCoursesHandler{});
    server->Post("/pickups/pause", PausePickupsHandler{});
    server->Post("/clinics/track", TrackClinicsHandler{});
    server->Post("/contacts/assign", AssignContactsHandler{});
    server->Post("/receipts/show", ShowReceiptsHandler{});
    server->Post("/installments/rank", RankInstallmentsHandler{});
    server->Post("/channels/summarize", SummarizeChannelsHandler{});
    server->Post("/carts/lock", LockCartsHandler{});
    server->Post("/registrations/transfer", TransferRegistrationsHandler{});
    server->Post("/positions/transfer", TransferPositionsHandler{});
    server->Post("/ratings/unlock", UnlockRatingsHandler{});
    server->Post("/assets/show", ShowAssetsHandler{});
    server->Post("/timesheets/rank", RankTimesheetsHandler{});
    server->Post("/enrollments/assign", AssignEnrollmentsHandler{});
    server->Post("/trips/lock", LockTripsHandler{});
    server->Post("/courses/suspend", SuspendCoursesHandler{});
    server->Post("/parcels/estimate", EstimateParcelsHandler{});
    server->Post("/shifts/archive", ArchiveShiftsHandler{});
    server->Post("/periods/assign", AssignPeriodsHandler{});
    server->Post("/patients/rate", RatePatientsHandler{});
    server->Post("/tenants/batch", BatchTenantsHandler{});
    server->Post("/workorders/lock", LockWorkordersHandler{});
    server->Post("/wishlists/rank", RankWishlistsHandler{});
    server->Post("/transfers/archive", ArchiveTransfersHandler{});
    server->Post("/grants/rate", RateGrantsHandler{});
    server->Post("/refunds/reassign", ReassignRefundsHandler{});
    server->Post("/coupons/schedule", ScheduleCouponsHandler{});
    server->Post("/memberships/publish", PublishMembershipsHandler{});
    server->Post("/memberships/list", ListMembershipsHandler{});
    server->Post("/deposits/reassign/(.+)", ReassignDepositsHandler{});
    server->Post("/courses/plan", PlanCoursesHandler{});
    server->Post("/inspections/reconcile", ReconcileInspectionsHandler{});
    server->Post("/facilities/unlock", UnlockFacilitiesHandler{});
    server->Post("/grants/list", ListGrantsHandler{});
    server->Post("/warehouses/tally", TallyWarehousesHandler{});
    server->Post("/payments/reopen", ReopenPaymentsHandler{});
    server->Post("/carriers/restore", RestoreCarriersHandler{});
    server->Post("/tasks/create", CreateTasksHandler{});
    server->Post("/tenants/estimate", EstimateTenantsHandler{});
    server->Post("/agreements/split", SplitAgreementsHandler{});
    server->Post("/loans/reopen", ReopenLoansHandler{});
    server->Post("/orders/finalize", FinalizeOrdersHandler{});
    server->Post("/discounts/submit", SubmitDiscountsHandler{});
    server->Post("/receipts/reschedule", RescheduleReceiptsHandler{});
    server->Post("/balances/prioritize", PrioritizeBalancesHandler{});
    server->Post("/customers/archive", ArchiveCustomersHandler{});
    server->Post("/benefits/summarize", SummarizeBenefitsHandler{});
    server->Post("/clinics/submit/(.+)", SubmitClinicsHandler{});
    server->Post("/reservations/transfer", TransferReservationsHandler{});
    server->Post("/pledges/hold", HoldPledgesHandler{});
    server->Post("/products/rank", RankProductsHandler{});
    server->Post("/pickups/reassign", ReassignPickupsHandler{});
    server->Post("/discounts/reopen", ReopenDiscountsHandler{});
    server->Post("/deliveries/show", ShowDeliveriesHandler{});
    server->Post("/channels/plan", PlanChannelsHandler{});
    server->Post("/payments/merge", MergePaymentsHandler{});
    server->Post("/bids/close", CloseBidsHandler{});
    server->Post("/packages/assign", AssignPackagesHandler{});
    server->Post("/tours/archive", ArchiveToursHandler{});
    server->Post("/patients/summarize", SummarizePatientsHandler{});
    server->Post("/fleets/tally", TallyFleetsHandler{});
    server->Post("/bids/review/(.+)", ReviewBidsHandler{});
    server->Post("/products/reassign", ReassignProductsHandler{});
    server->Post("/allocations/publish", PublishAllocationsHandler{});
    server->Post("/itineraries/hold", HoldItinerariesHandler{});
    server->Post("/wishlists/restore", RestoreWishlistsHandler{});
    server->Post("/dispatches/assign", AssignDispatchesHandler{});
    server->Post("/deposits/rank", RankDepositsHandler{});
    server->Post("/fleets/suspend/(.+)", SuspendFleetsHandler{});
    server->Post("/payouts/review", ReviewPayoutsHandler{});
    server->Post("/customers/reassign", ReassignCustomersHandler{});
    server->Post("/warranties/track", TrackWarrantiesHandler{});
    server->Post("/ratings/publish", PublishRatingsHandler{});
    server->Post("/portfolios/plan", PlanPortfoliosHandler{});
    server->Post("/assets/list", ListAssetsHandler{});
    server->Post("/prices/activate", ActivatePricesHandler{});
    server->Post("/programs/batch", BatchProgramsHandler{});
    server->Post("/partners/update", UpdatePartnersHandler{});
    server->Post("/agreements/notify", NotifyAgreementsHandler{});
    server->Post("/fulfillments/cancel", CancelFulfillmentsHandler{});
    server->Post("/terms/rate", RateTermsHandler{});
    server->Post("/allocations/restore", RestoreAllocationsHandler{});
    server->Post("/benefits/publish", PublishBenefitsHandler{});
    server->Post("/surveys/estimate", EstimateSurveysHandler{});
    server->Post("/teams/duplicate", DuplicateTeamsHandler{});
    server->Post("/carriers/detail", DetailCarriersHandler{});
    server->Post("/programs/unlock", UnlockProgramsHandler{});
    server->Post("/dispatches/finalize", FinalizeDispatchesHandler{});
    server->Post("/memberships/settle/(.+)", SettleMembershipsHandler{});
    server->Post("/fleets/extend", ExtendFleetsHandler{});
    server->Post("/warranties/hold", HoldWarrantiesHandler{});
    server->Post("/locations/duplicate", DuplicateLocationsHandler{});
    server->Post("/campaigns/archive", ArchiveCampaignsHandler{});
    server->Post("/channels/create", CreateChannelsHandler{});
    server->Post("/units/rank", RankUnitsHandler{});
    server->Post("/leads/duplicate", DuplicateLeadsHandler{});
    server->Post("/visits/notify", NotifyVisitsHandler{});
    server->Post("/shifts/rank", RankShiftsHandler{});
    server->Post("/menus/settle", SettleMenusHandler{});
    server->Post("/locations/summarize", SummarizeLocationsHandler{});
    server->Post("/guests/reopen", ReopenGuestsHandler{});
    server->Post("/periods/reserve", ReservePeriodsHandler{});
    server->Post("/estimates/resume/(.+)", ResumeEstimatesHandler{});
    server->Post("/portfolios/archive", ArchivePortfoliosHandler{});
    server->Post("/carriers/summarize", SummarizeCarriersHandler{});
    server->Post("/seasons/unlock", UnlockSeasonsHandler{});
    server->Post("/prescriptions/approve", ApprovePrescriptionsHandler{});
    server->Post("/jobs/restore", RestoreJobsHandler{});
    server->Post("/purchases/notify", NotifyPurchasesHandler{});
    server->Post("/benefits/activate", ActivateBenefitsHandler{});
    server->Post("/guests/suspend", SuspendGuestsHandler{});
    server->Post("/warehouses/archive", ArchiveWarehousesHandler{});
    server->Post("/grants/transfer", TransferGrantsHandler{});
    server->Post("/wishlists/activate", ActivateWishlistsHandler{});
    server->Post("/enrollments/pin", PinEnrollmentsHandler{});
    server->Post("/locations/review", ReviewLocationsHandler{});
    server->Post("/receipts/activate", ActivateReceiptsHandler{});
    server->Post("/inspections/update", UpdateInspectionsHandler{});
    server->Post("/claims/split", SplitClaimsHandler{});
    server->Post("/deposits/publish", PublishDepositsHandler{});
    server->Post("/packages/detail", DetailPackagesHandler{});
    server->Post("/milestones/notify", NotifyMilestonesHandler{});
    server->Post("/campaigns/submit", SubmitCampaignsHandler{});
    server->Post("/seasons/reopen", ReopenSeasonsHandler{});
    server->Post("/itineraries/batch", BatchItinerariesHandler{});
    server->Post("/discounts/publish", PublishDiscountsHandler{});
    server->Post("/registrations/notify", NotifyRegistrationsHandler{});
    server->Post("/itineraries/close", CloseItinerariesHandler{});
    server->Post("/enrollments/split", SplitEnrollmentsHandler{});
    server->Post("/bookings/pin", PinBookingsHandler{});
    server->Post("/trainings/estimate", EstimateTrainingsHandler{});
    server->Post("/stores/track", TrackStoresHandler{});
    server->Post("/tours/reconcile", ReconcileToursHandler{});
    server->Post("/ratings/track", TrackRatingsHandler{});
    server->Post("/packages/resume", ResumePackagesHandler{});
    server->Post("/allocations/merge", MergeAllocationsHandler{});
    server->Post("/benefits/resume", ResumeBenefitsHandler{});
    server->Post("/parcels/restore", RestoreParcelsHandler{});
    server->Post("/clinics/notify", NotifyClinicsHandler{});
    server->Post("/vendors/show", ShowVendorsHandler{});
    server->Post("/assets/reopen", ReopenAssetsHandler{});
    server->Post("/courses/duplicate/(.+)", DuplicateCoursesHandler{});
    server->Post("/prescriptions/suspend", SuspendPrescriptionsHandler{});
    server->Post("/locations/rank", RankLocationsHandler{});
    server->Post("/prescriptions/reserve", ReservePrescriptionsHandler{});
    server->Post("/expenses/reserve", ReserveExpensesHandler{});
    server->Post("/refunds/reconcile", ReconcileRefundsHandler{});
    server->Post("/teams/estimate", EstimateTeamsHandler{});
    server->Post("/benefits/finalize", FinalizeBenefitsHandler{});
    server->Post("/collections/duplicate", DuplicateCollectionsHandler{});
    server->Post("/carriers/resume", ResumeCarriersHandler{});
    server->Post("/periods/unlock", UnlockPeriodsHandler{});
    server->Post("/vendors/restore", RestoreVendorsHandler{});
    server->Post("/articles/suspend", SuspendArticlesHandler{});
    server->Post("/positions/approve", ApprovePositionsHandler{});
    server->Post("/balances/detail", DetailBalancesHandler{});
    server->Post("/rewards/split", SplitRewardsHandler{});
    server->Post("/kits/reconcile", ReconcileKitsHandler{});
    server->Post("/units/prioritize", PrioritizeUnitsHandler{});
    server->Post("/budgets/pause", PauseBudgetsHandler{});
    server->Post("/drivers/rate", RateDriversHandler{});
    server->Post("/warranties/schedule", ScheduleWarrantiesHandler{});
    server->Post("/articles/plan/(.+)", PlanArticlesHandler{});
    server->Post("/pledges/rate", RatePledgesHandler{});
    server->Post("/terms/summarize", SummarizeTermsHandler{});
    server->Post("/milestones/reopen/(.+)", ReopenMilestonesHandler{});
    server->Post("/quotes/rate/(.+)", RateQuotesHandler{});
    server->Post("/stores/split", SplitStoresHandler{});
    server->Post("/warranties/settle/(.+)", SettleWarrantiesHandler{});
    server->Post("/badges/prioritize/(.+)", PrioritizeBadgesHandler{});
    server->Post("/donations/publish/(.+)", PublishDonationsHandler{});
    server->Post("/terms/submit", SubmitTermsHandler{});
    server->Post("/addresses/finalize", FinalizeAddressesHandler{});
    server->Post("/segments/tally", TallySegmentsHandler{});
    server->Post("/teams/plan", PlanTeamsHandler{});
    server->Post("/shipments/suspend", SuspendShipmentsHandler{});
    server->Post("/seasons/submit/(.+)", SubmitSeasonsHandler{});
    server->Post("/milestones/transfer", TransferMilestonesHandler{});
    server->Post("/forecasts/tally", TallyForecastsHandler{});
    server->Post("/parcels/suspend", SuspendParcelsHandler{});
    server->Post("/clinics/close", CloseClinicsHandler{});
    server->Post("/tours/price/(.+)", PriceToursHandler{});
    server->Post("/assets/activate", ActivateAssetsHandler{});
    server->Post("/warranties/assign", AssignWarrantiesHandler{});
    server->Post("/departments/reopen", ReopenDepartmentsHandler{});
    server->Post("/tasks/schedule", ScheduleTasksHandler{});
    server->Post("/grants/batch", BatchGrantsHandler{});
    server->Post("/kits/confirm", ConfirmKitsHandler{});
    server->Post("/reviews/plan/(.+)", PlanReviewsHandler{});
    server->Post("/fulfillments/schedule", ScheduleFulfillmentsHandler{});
    server->Post("/batches/duplicate", DuplicateBatchesHandler{});
    server->Post("/forecasts/list", ListForecastsHandler{});
    server->Post("/trainings/confirm", ConfirmTrainingsHandler{});
    server->Post("/discounts/reconcile", ReconcileDiscountsHandler{});
    server->Post("/customers/pin", PinCustomersHandler{});
    server->Post("/prices/split", SplitPricesHandler{});
    server->Post("/proposals/publish", PublishProposalsHandler{});
    server->Post("/vendors/unlock", UnlockVendorsHandler{});
    server->Post("/contacts/batch", BatchContactsHandler{});
    server->Post("/warehouses/reassign", ReassignWarehousesHandler{});
    server->Post("/ratings/rate", RateRatingsHandler{});
    server->Post("/leases/finalize", FinalizeLeasesHandler{});
    server->Post("/jobs/reschedule", RescheduleJobsHandler{});
    server->Post("/proposals/reschedule", RescheduleProposalsHandler{});
    server->Post("/stores/restore", RestoreStoresHandler{});
    server->Post("/facilities/merge", MergeFacilitiesHandler{});
    server->Post("/balances/plan", PlanBalancesHandler{});
    server->Post("/lessons/approve", ApproveLessonsHandler{});
    server->Post("/reservations/resume", ResumeReservationsHandler{});
    server->Post("/expenses/finalize/(.+)", FinalizeExpensesHandler{});
    server->Post("/rosters/update/(.+)", UpdateRostersHandler{});
    server->Post("/pledges/pause", PausePledgesHandler{});
    server->Post("/trainings/detail/(.+)", DetailTrainingsHandler{});
    server->Post("/payments/confirm", ConfirmPaymentsHandler{});
    server->Post("/visits/suspend", SuspendVisitsHandler{});
    server->Post("/trips/confirm", ConfirmTripsHandler{});
    server->Post("/periods/reconcile", ReconcilePeriodsHandler{});
    server->Post("/appointments/create", CreateAppointmentsHandler{});
    server->Post("/customers/split", SplitCustomersHandler{});
}

void mount_routes(httplib::Server &svr)
{
    for (const RouteEntry &route : kRoutes) svr.Post(route.path, route.handler);
    mount_handler_objects(&svr);
    register_reopen_shipments(svr);
    svr.Post("/forecasts/resume", &resume_forecasts);
    svr.Post("/trips/summarize", &summarize_trips);
    register_close_dispatches(svr);
    svr.Post("/categories/plan/(.+)", &plan_categories);
    register_hold_trainings(svr);
    register_estimate_contacts(svr);
    svr.Post("/seasons/publish", &publish_seasons);
    register_review_claims(svr);
    svr.Post("/orders/activate", &activate_orders);
    svr.Post("/departments/hold", &hold_departments);
    svr.Post("/visits/reopen", &reopen_visits);
    svr.Post("/courses/review", &review_courses);
    svr.Post("/subscriptions/detail", &detail_subscriptions);
    svr.Post("/warranties/review", &review_warranties);
    svr.Post("/prescriptions/reassign", &reassign_prescriptions);
    register_pause_loans(svr);
    svr.Post("/enrollments/merge", &merge_enrollments);
    register_price_seasons(svr);
    register_create_leads(svr);
    svr.Post("/partners/notify/(.+)", &notify_partners);
    register_activate_transfers(svr);
    svr.Post("/packages/plan", &plan_packages);
    register_price_quotes(svr);
    register_suspend_warranties(svr);
    svr.Post("/periods/update", &update_periods);
    register_resume_portfolios(svr);
    register_suspend_transfers(svr);
    register_transfer_tasks(svr);
    register_settle_credits(svr);
    register_split_carts(svr);
    svr.Post("/trips/split", &split_trips);
    svr.Post("/plans/finalize", &finalize_plans);
    svr.Post("/trainings/review", &review_trainings);
    register_restore_visits(svr);
    register_plan_vendors(svr);
    register_extend_leads(svr);
    register_transfer_inspections(svr);
    register_merge_visits(svr);
    svr.Post("/vehicles/resume", &resume_vehicles);
    svr.Post("/departments/show", &show_departments);
    svr.Post("/kits/review", &review_kits);
    svr.Post("/departments/restore", &restore_departments);
    register_track_orders(svr);
    svr.Post("/tenants/resume", &resume_tenants);
    svr.Post("/projects/confirm/(.+)", &confirm_projects);
    svr.Post("/proposals/pin/(.+)", &pin_proposals);
    svr.Post("/projects/finalize", &finalize_projects);
    svr.Post("/quotes/tally", &tally_quotes);
    register_split_events(svr);
    register_close_reservations(svr);
    register_hold_appointments(svr);
    svr.Post("/suppliers/estimate", &estimate_suppliers);
    register_price_locations(svr);
    register_pause_reviews(svr);
    svr.Post("/rewards/rank", &rank_rewards);
    svr.Post("/channels/finalize", &finalize_channels);
    register_resume_payouts(svr);
    register_rate_payments(svr);
    svr.Post("/suppliers/price", &price_suppliers);
    register_transfer_suppliers(svr);
    svr.Post("/products/finalize", &finalize_products);
    svr.Post("/positions/confirm", &confirm_positions);
    register_settle_promotions(svr);
    register_track_rentals(svr);
    svr.Post("/channels/schedule", &schedule_channels);
    register_settle_accounts(svr);
    svr.Post("/dispatches/rate", &rate_dispatches);
    register_finalize_stores(svr);
    svr.Post("/programs/hold", &hold_programs);
    register_plan_kits(svr);
    svr.Post("/benefits/merge", &merge_benefits);
    register_reassign_estimates(svr);
    register_reopen_estimates(svr);
    register_unlock_credits(svr);
    svr.Post("/vendors/reserve", &reserve_vendors);
    register_notify_kits(svr);
    register_archive_venues(svr);
    register_review_products(svr);
    register_reopen_surveys(svr);
    svr.Post("/registrations/publish", &publish_registrations);
    register_reopen_expenses(svr);
    register_cancel_plans(svr);
    svr.Post("/reviews/review", &review_reviews);
    register_show_credits(svr);
    svr.Post("/venues/duplicate", &duplicate_venues);
    register_reschedule_parcels(svr);
    svr.Post("/claims/track", &track_claims);
    svr.Post("/deposits/reopen", &reopen_deposits);
    svr.Post("/shipments/list", &list_shipments);
    svr.Post("/warranties/reschedule/(.+)", &reschedule_warranties);
    register_list_units(svr);
    register_rank_shipments(svr);
    register_reassign_vendors(svr);
    register_activate_warranties(svr);
    svr.Post("/pledges/cancel", &cancel_pledges);
    svr.Post("/receipts/rate/(.+)", &rate_receipts);
    svr.Post("/tours/estimate", &estimate_tours);
    svr.Post("/expenses/cancel", &cancel_expenses);
    register_reschedule_workorders(svr);
    svr.Post("/enrollments/suspend", &suspend_enrollments);
    register_restore_registrations(svr);
    svr.Post("/leases/extend", &extend_leases);
    register_assign_badges(svr);
    register_price_lessons(svr);
    svr.Post("/installments/batch", &batch_installments);
    svr.Post("/suppliers/resume", &resume_suppliers);
    register_reschedule_stores(svr);
    register_reassign_tenants(svr);
    svr.Post("/claims/finalize", &finalize_claims);
    register_notify_invoices(svr);
    register_show_projects(svr);
    svr.Post("/pledges/settle", &settle_pledges);
    svr.Post("/bookings/review", &review_bookings);
    svr.Post("/rosters/duplicate", &duplicate_rosters);
    svr.Post("/coupons/rank", &rank_coupons);
    register_summarize_suppliers(svr);
    register_create_devices(svr);
    register_reschedule_listings(svr);
    register_submit_accounts(svr);
    register_submit_stores(svr);
    svr.Post("/locations/split", &split_locations);
    register_resume_segments(svr);
    svr.Post("/fulfillments/update", &update_fulfillments);
    register_plan_dispatches(svr);
    svr.Post("/leads/merge", &merge_leads);
    svr.Post("/carts/tally", &tally_carts);
    register_hold_credits(svr);
    svr.Post("/stores/estimate", &estimate_stores);
    svr.Post("/shifts/close", &close_shifts);
    register_schedule_subscriptions(svr);
    svr.Post("/expenses/submit", &submit_expenses);
    register_track_addresses(svr);
    svr.Post("/segments/hold", &hold_segments);
    svr.Post("/tours/pause", &pause_tours);
    register_lock_contacts(svr);
    register_resume_budgets(svr);
    svr.Post("/kits/merge", &merge_kits);
    register_publish_patients(svr);
    svr.Post("/teams/prioritize", &prioritize_teams);
    svr.Post("/quotes/transfer", &transfer_quotes);
    svr.Post("/estimates/duplicate", &duplicate_estimates);
    svr.Post("/locations/estimate", &estimate_locations);
    register_price_subscriptions(svr);
    register_reopen_batches(svr);
    svr.Post("/plans/merge/(.+)", &merge_plans);
    register_track_grants(svr);
    svr.Post("/vehicles/summarize", &summarize_vehicles);
    svr.Post("/estimates/review", &review_estimates);
    svr.Post("/fleets/approve", &approve_fleets);
    register_lock_returns(svr);
    svr.Post("/stores/prioritize/(.+)", &prioritize_stores);
    svr.Post("/projects/tally", &tally_projects);
    register_publish_transfers(svr);
    svr.Post("/products/duplicate", &duplicate_products);
    register_notify_expenses(svr);
    svr.Post("/venues/confirm", &confirm_venues);
    register_prioritize_returns(svr);
    svr.Post("/deposits/estimate", &estimate_deposits);
    svr.Post("/invoices/unlock", &unlock_invoices);
    register_rank_tours(svr);
    svr.Post("/guests/review", &review_guests);
    register_estimate_prescriptions(svr);
    svr.Post("/terms/plan", &plan_terms);
    register_track_estimates(svr);
    register_show_positions(svr);
    svr.Post("/grants/suspend", &suspend_grants);
    svr.Post("/rosters/show", &show_rosters);
    register_summarize_units(svr);
    svr.Post("/credits/lock", &lock_credits);
    register_plan_carts(svr);
    svr.Post("/visits/finalize", &finalize_visits);
    svr.Post("/locations/prioritize", &prioritize_locations);
    register_submit_reviews(svr);
    svr.Post("/addresses/hold", &hold_addresses);
    svr.Post("/campaigns/tally", &tally_campaigns);
    svr.Post("/itineraries/confirm", &confirm_itineraries);
    register_price_prescriptions(svr);
    svr.Post("/facilities/batch", &batch_facilities);
    svr.Post("/venues/rate", &rate_venues);
    svr.Post("/surveys/reschedule", &reschedule_surveys);
    svr.Post("/reviews/reassign", &reassign_reviews);
    svr.Post("/jobs/pause", &pause_jobs);
    svr.Post("/tenants/suspend", &suspend_tenants);
    register_pin_tickets(svr);
    register_unlock_menus(svr);
    svr.Post("/patients/unlock", &unlock_patients);
    register_update_promotions(svr);
    svr.Post("/assets/unlock", &unlock_assets);
    svr.Post("/collections/batch", &batch_collections);
    svr.Post("/purchases/resume", &resume_purchases);
    svr.Post("/promotions/plan", &plan_promotions);
    svr.Post("/contracts/archive", &archive_contracts);
    register_assign_warehouses(svr);
    svr.Post("/courses/reconcile", &reconcile_courses);
    svr.Post("/accounts/cancel", &cancel_accounts);
    register_summarize_registrations(svr);
    register_extend_forecasts(svr);
    register_assign_shipments(svr);
    register_prioritize_reservations(svr);
    svr.Post("/vendors/review", &review_vendors);
    svr.Post("/warehouses/transfer", &transfer_warehouses);
    register_price_segments(svr);
    register_pause_deposits(svr);
    register_pause_fulfillments(svr);
    svr.Post("/milestones/batch", &batch_milestones);
    register_transfer_departments(svr);
    svr.Post("/budgets/activate", &activate_budgets);
    svr.Post("/credits/plan", &plan_credits);
    svr.Post("/stores/reconcile/(.+)", &reconcile_stores);
    svr.Post("/payments/hold", &hold_payments);
    svr.Post("/campaigns/notify", &notify_campaigns);
    svr.Post("/rentals/prioritize", &prioritize_rentals);
    svr.Post("/purchases/reassign", &reassign_purchases);
    register_archive_addresses(svr);
    register_update_rentals(svr);
    register_close_lessons(svr);
    register_archive_plans(svr);
    register_reassign_categories(svr);
    svr.Post("/warranties/reserve", &reserve_warranties);
    register_assign_estimates(svr);
    register_assign_reservations(svr);
    svr.Post("/purchases/estimate", &estimate_purchases);
    register_price_kits(svr);
    svr.Post("/campaigns/settle", &settle_campaigns);
    register_estimate_rewards(svr);
    register_merge_patients(svr);
    register_confirm_campaigns(svr);
    register_hold_discounts(svr);
    svr.Post("/purchases/batch/(.+)", &batch_purchases);
    svr.Post("/products/activate", &activate_products);
    svr.Post("/badges/summarize", &summarize_badges);
    svr.Post("/rosters/summarize", &summarize_rosters);
    register_rank_accounts(svr);
    register_cancel_enrollments(svr);
    register_batch_packages(svr);
    svr.Post("/installments/approve/(.+)", &approve_installments);
    register_summarize_allocations(svr);
    register_reopen_installments(svr);
    svr.Post("/plans/rank", &rank_plans);
    svr.Post("/visits/assign", &assign_visits);
    svr.Post("/refunds/extend", &extend_refunds);
    svr.Post("/budgets/restore", &restore_budgets);
    svr.Post("/departments/plan", &plan_departments);
    svr.Post("/credits/tally", &tally_credits);
    register_rank_forecasts(svr);
    register_prioritize_warranties(svr);
    svr.Post("/menus/assign", &assign_menus);
    register_notify_deposits(svr);
    svr.Post("/badges/pause", &pause_badges);
    svr.Post("/trainings/resume", &resume_trainings);
    register_rank_pledges(svr);
    register_duplicate_shifts(svr);
    svr.Post("/badges/duplicate/(.+)", &duplicate_badges);
    svr.Post("/discounts/restore", &restore_discounts);
    register_suspend_memberships(svr);
    register_hold_campaigns(svr);
    register_submit_drivers(svr);
    svr.Post("/portfolios/create/(.+)", &create_portfolios);
    svr.Post("/subscriptions/hold", &hold_subscriptions);
    svr.Post("/carts/merge/(.+)", &merge_carts);
    svr.Post("/packages/archive", &archive_packages);
    svr.Post("/tickets/notify", &notify_tickets);
    register_rank_inspections(svr);
    svr.Post("/bookings/price", &price_bookings);
    svr.Post("/grants/unlock", &unlock_grants);
    svr.Post("/dispatches/lock", &lock_dispatches);
    svr.Post("/tours/duplicate", &duplicate_tours);
    svr.Post("/branches/price", &price_branches);
    register_close_events(svr);
    register_show_stores(svr);
    svr.Post("/tickets/prioritize", &prioritize_tickets);
    svr.Post("/listings/resume", &resume_listings);
    svr.Post("/seasons/confirm", &confirm_seasons);
    svr.Post("/shifts/detail", &detail_shifts);
    register_create_workorders(svr);
    register_confirm_visits(svr);
    register_pause_agreements(svr);
    svr.Post("/dispatches/pause", &pause_dispatches);
    register_submit_payments(svr);
    register_create_deposits(svr);
    svr.Post("/donations/review", &review_donations);
    register_split_warehouses(svr);
    register_publish_purchases(svr);
    register_price_fleets(svr);
    register_split_trainings(svr);
    register_archive_facilities(svr);
    svr.Post("/campaigns/transfer", &transfer_campaigns);
    svr.Post("/estimates/approve", &approve_estimates);
    svr.Post("/positions/submit", &submit_positions);
    svr.Post("/milestones/detail", &detail_milestones);
    register_extend_carts(svr);
    register_merge_prescriptions(svr);
    register_reassign_quotes(svr);
    svr.Post("/benefits/rank", &rank_benefits);
    register_detail_proposals(svr);
    register_create_claims(svr);
    register_plan_trainings(svr);
    svr.Post("/agreements/merge", &merge_agreements);
    register_close_portfolios(svr);
    register_track_lessons(svr);
    svr.Post("/quotes/update", &update_quotes);
    register_detail_units(svr);
    svr.Post("/addresses/merge", &merge_addresses);
    register_submit_ratings(svr);
    register_restore_programs(svr);
    register_duplicate_clinics(svr);
    svr.Post("/budgets/submit", &submit_budgets);
    svr.Post("/discounts/prioritize", &prioritize_discounts);
    register_cancel_addresses(svr);
    svr.Post("/segments/reconcile", &reconcile_segments);
    register_tally_carriers(svr);
    svr.Post("/channels/merge", &merge_channels);
    register_cancel_promotions(svr);
    svr.Post("/contacts/submit", &submit_contacts);
    register_close_carriers(svr);
    register_list_teams(svr);
    register_reconcile_orders(svr);
    register_resume_tickets(svr);
    register_price_assets(svr);
    register_archive_invoices(svr);
    svr.Post("/terms/lock", &lock_terms);
    svr.Post("/credits/suspend", &suspend_credits);
    svr.Post("/events/update", &update_events);
    register_activate_surveys(svr);
    svr.Post("/suppliers/restore", &restore_suppliers);
    svr.Post("/vendors/update", &update_vendors);
    register_pause_drivers(svr);
    register_extend_ratings(svr);
    svr.Post("/purchases/duplicate", &duplicate_purchases);
    register_rank_grants(svr);
    svr.Post("/reviews/pin", &pin_reviews);
    svr.Post("/assets/approve", &approve_assets);
    svr.Post("/drivers/update", &update_drivers);
    svr.Post("/prices/finalize", &finalize_prices);
    svr.Post("/jobs/activate", &activate_jobs);
    register_unlock_orders(svr);
    svr.Post("/leads/split", &split_leads);
    register_duplicate_segments(svr);
    register_confirm_invoices(svr);
    register_approve_grants(svr);
    svr.Post("/wishlists/reassign", &reassign_wishlists);
    svr.Post("/tickets/activate", &activate_tickets);
    svr.Post("/itineraries/reopen", &reopen_itineraries);
    svr.Post("/carts/close", &close_carts);
    register_unlock_locations(svr);
    register_approve_categories(svr);
    register_publish_reviews(svr);
    register_publish_returns(svr);
    svr.Post("/badges/confirm", &confirm_badges);
    svr.Post("/parcels/submit", &submit_parcels);
    svr.Post("/jobs/split", &split_jobs);
    svr.Post("/benefits/restore", &restore_benefits);
    svr.Post("/vehicles/submit", &submit_vehicles);
    svr.Post("/warranties/archive", &archive_warranties);
    register_extend_channels(svr);
    register_unlock_positions(svr);
    register_transfer_budgets(svr);
    svr.Post("/customers/merge", &merge_customers);
    register_price_products(svr);
    svr.Post("/workorders/settle/(.+)", &settle_workorders);
    svr.Post("/wishlists/notify", &notify_wishlists);
    register_notify_patients(svr);
    svr.Post("/accounts/merge", &merge_accounts);
    register_suspend_fulfillments(svr);
    register_price_rosters(svr);
    register_track_positions(svr);
    svr.Post("/pledges/reconcile/(.+)", &reconcile_pledges);
    register_plan_tasks(svr);
    register_transfer_ratings(svr);
    svr.Post("/positions/resume", &resume_positions);
    register_duplicate_warehouses(svr);
    svr.Post("/accounts/track", &track_accounts);
    svr.Post("/donations/duplicate", &duplicate_donations);
    register_track_customers(svr);
    svr.Post("/partners/batch", &batch_partners);
    svr.Post("/grants/create", &create_grants);
    register_reconcile_vendors(svr);
    svr.Post("/milestones/split", &split_milestones);
    svr.Post("/fulfillments/archive", &archive_fulfillments);
    register_settle_stores(svr);
    register_activate_clinics(svr);
    svr.Post("/memberships/rank", &rank_memberships);
    svr.Post("/badges/batch", &batch_badges);
    register_approve_seasons(svr);
    svr.Post("/seasons/review", &review_seasons);
    svr.Post("/jobs/show", &show_jobs);
    svr.Post("/wishlists/rate", &rate_wishlists);
    svr.Post("/products/resume", &resume_products);
    register_list_payouts(svr);
    svr.Post("/terms/close", &close_terms);
    register_plan_projects(svr);
    register_close_seasons(svr);
    svr.Post("/lessons/tally", &tally_lessons);
    svr.Post("/reservations/create", &create_reservations);
    register_detail_forecasts(svr);
    register_reschedule_reservations(svr);
    register_activate_articles(svr);
    svr.Post("/trainings/reschedule", &reschedule_trainings);
    svr.Post("/pledges/activate", &activate_pledges);
    svr.Post("/assets/resume", &resume_assets);
    svr.Post("/warehouses/submit", &submit_warehouses);
    register_merge_claims(svr);
    svr.Post("/bookings/split", &split_bookings);
    svr.Post("/donations/close", &close_donations);
    register_review_lessons(svr);
    register_extend_products(svr);
    svr.Post("/lessons/split", &split_lessons);
    register_cancel_returns(svr);
    register_reassign_parcels(svr);
    register_finalize_suppliers(svr);
    register_price_milestones(svr);
    register_settle_trips(svr);
    register_settle_lots(svr);
    svr.Post("/products/confirm", &confirm_products);
    svr.Post("/coupons/estimate", &estimate_coupons);
    register_reschedule_visits(svr);
    svr.Post("/memberships/pause", &pause_memberships);
    svr.Post("/bookings/submit", &submit_bookings);
    svr.Post("/stores/tally/(.+)", &tally_stores);
    svr.Post("/trainings/settle", &settle_trainings);
    svr.Post("/forecasts/split", &split_forecasts);
    svr.Post("/pledges/batch", &batch_pledges);
    register_pin_visits(svr);
    register_pin_portfolios(svr);
    svr.Post("/vouchers/hold", &hold_vouchers);
    register_reopen_segments(svr);
    svr.Post("/collections/schedule", &schedule_collections);
    svr.Post("/addresses/settle", &settle_addresses);
    svr.Post("/donations/archive", &archive_donations);
    register_create_bookings(svr);
    svr.Post("/seasons/summarize", &summarize_seasons);
    svr.Post("/installments/cancel/(.+)", &cancel_installments);
    svr.Post("/memberships/finalize", &finalize_memberships);
    svr.Post("/purchases/price", &price_purchases);
    svr.Post("/clinics/publish", &publish_clinics);
    svr.Post("/coupons/detail", &detail_coupons);
    register_submit_carts(svr);
    svr.Post("/expenses/close", &close_expenses);
    register_cancel_guests(svr);
    svr.Post("/appointments/unlock", &unlock_appointments);
    svr.Post("/seasons/duplicate", &duplicate_seasons);
    register_prioritize_invoices(svr);
    register_submit_orders(svr);
    svr.Post("/warehouses/hold", &hold_warehouses);
    svr.Post("/purchases/prioritize", &prioritize_purchases);
    register_reopen_orders(svr);
    svr.Post("/returns/price", &price_returns);
    register_duplicate_coupons(svr);
    register_lock_campaigns(svr);
    register_split_expenses(svr);
    register_reschedule_tickets(svr);
    svr.Post("/contacts/reschedule", &reschedule_contacts);
    svr.Post("/lessons/summarize", &summarize_lessons);
    register_pin_memberships(svr);
    register_merge_packages(svr);
    register_assign_payouts(svr);
    svr.Post("/units/close", &close_units);
    svr.Post("/dispatches/reschedule", &reschedule_dispatches);
    register_suspend_projects(svr);
    register_reserve_products(svr);
    register_publish_facilities(svr);
    svr.Post("/leases/show", &show_leases);
    register_archive_deposits(svr);
    register_list_promotions(svr);
    register_batch_units(svr);
    register_merge_surveys(svr);
    svr.Post("/milestones/finalize", &finalize_milestones);
    register_plan_benefits(svr);
    svr.Post("/rosters/suspend", &suspend_rosters);
    svr.Post("/positions/list", &list_positions);
    svr.Post("/promotions/assign/(.+)", &assign_promotions);
    register_pause_prescriptions(svr);
    register_approve_payments(svr);
    register_batch_loans(svr);
    svr.Post("/seasons/restore", &restore_seasons);
    register_estimate_invoices(svr);
    svr.Post("/courses/notify", &notify_courses);
    svr.Post("/credits/assign", &assign_credits);
    svr.Post("/dispatches/track/(.+)", &track_dispatches);
    svr.Post("/lots/finalize", &finalize_lots);
    svr.Post("/returns/review", &review_returns);
    register_suspend_leases(svr);
    svr.Post("/prices/list", &list_prices);
    register_plan_drivers(svr);
    svr.Post("/lots/batch", &batch_lots);
    svr.Post("/vendors/finalize/(.+)", &finalize_vendors);
    svr.Post("/itineraries/duplicate", &duplicate_itineraries);
    register_approve_workorders(svr);
    register_reassign_milestones(svr);
    svr.Post("/assets/rate", &rate_assets);
    svr.Post("/milestones/extend", &extend_milestones);
    register_extend_vouchers(svr);
    register_split_payouts(svr);
    svr.Post("/clinics/reopen", &reopen_clinics);
    svr.Post("/orders/review", &review_orders);
    register_schedule_pledges(svr);
    svr.Post("/reservations/split/(.+)", &split_reservations);
    register_activate_discounts(svr);
    register_confirm_discounts(svr);
    register_update_channels(svr);
    svr.Post("/memberships/update", &update_memberships);
    svr.Post("/pledges/suspend", &suspend_pledges);
    svr.Post("/trainings/suspend", &suspend_trainings);
    register_notify_accounts(svr);
    svr.Post("/leases/batch", &batch_leases);
    svr.Post("/bookings/finalize/(.+)", &finalize_bookings);
    svr.Post("/customers/show", &show_customers);
    svr.Post("/clinics/cancel", &cancel_clinics);
    register_reopen_fleets(svr);
    svr.Post("/locations/approve/(.+)", &approve_locations);
    register_unlock_fulfillments(svr);
    svr.Post("/appointments/pause", &pause_appointments);
    register_restore_articles(svr);
    svr.Post("/suppliers/unlock", &unlock_suppliers);
    svr.Post("/rewards/publish", &publish_rewards);
    register_schedule_segments(svr);
    svr.Post("/receipts/reopen", &reopen_receipts);
    register_close_suppliers(svr);
    register_resume_fleets(svr);
    register_cancel_rewards(svr);
    svr.Post("/wishlists/unlock", &unlock_wishlists);
    register_archive_rewards(svr);
    svr.Post("/receipts/settle", &settle_receipts);
    svr.Post("/wishlists/merge", &merge_wishlists);
    svr.Post("/claims/estimate", &estimate_claims);
}
