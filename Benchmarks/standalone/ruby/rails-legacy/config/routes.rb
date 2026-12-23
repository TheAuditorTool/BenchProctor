Rails.application.routes.draw do
  resources :itineraries, only: [], path: 'itineraries', controller: 'show_itineraries' do
    post 'show', on: :collection, action: :show_itineraries, as: :show_itineraries
  end
  scope controller: :price_orders, path: '/orders' do
    post 'price', action: :price_orders, as: :price_orders
  end
  resources :articles, only: [], path: 'articles', controller: 'notify_articles' do
    post 'notify', on: :collection, action: :notify_articles, as: :notify_articles
  end
  post '/products/schedule', to: 'schedule_products#schedule_products', as: :schedule_products
  resources :carriers, only: [], path: 'carriers', controller: 'split_carriers' do
    post 'split/*id', on: :collection, action: :split_carriers, as: :split_carriers, format: false
  end
  scope path: '/milestones' do
    post 'activate', to: 'activate_milestones#activate_milestones', as: :activate_milestones
  end
  resources :positions, only: [], path: 'positions', controller: 'batch_positions' do
    post 'batch', on: :collection, action: :batch_positions, as: :batch_positions
  end
  scope path: '/contacts' do
    post 'reschedule', to: 'reschedule_contacts#reschedule_contacts', as: :reschedule_contacts
  end
  scope controller: :extend_accounts, path: '/accounts' do
    post 'extend', action: :extend_accounts, as: :extend_accounts
  end
  scope controller: :assign_claims, path: '/claims' do
    post 'assign', action: :assign_claims, as: :assign_claims
  end
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'approve_fulfillments' do
    post 'approve', on: :collection, action: :approve_fulfillments, as: :approve_fulfillments
  end
  post '/coupons/notify', to: 'notify_coupons#notify_coupons', as: :notify_coupons
  post '/claims/review', to: 'review_claims#review_claims', as: :review_claims
  scope controller: :rank_trainings, path: '/trainings' do
    post 'rank', action: :rank_trainings, as: :rank_trainings
  end
  scope controller: :reschedule_trips, path: '/trips' do
    post 'reschedule', action: :reschedule_trips, as: :reschedule_trips
  end
  post '/wishlists/hold', to: 'hold_wishlists#hold_wishlists', as: :hold_wishlists
  scope path: '/courses' do
    post 'summarize', to: 'summarize_courses#summarize_courses', as: :summarize_courses
  end
  scope path: '/events' do
    post 'settle', to: 'settle_events#settle_events', as: :settle_events
  end
  scope controller: :reschedule_menus, path: '/menus' do
    post 'reschedule', action: :reschedule_menus, as: :reschedule_menus
  end
  scope path: '/inspections' do
    post 'price/*id', to: 'price_inspections#price_inspections', as: :price_inspections, format: false
  end
  resources :benefits, only: [], path: 'benefits', controller: 'lock_benefits' do
    post 'lock', on: :collection, action: :lock_benefits, as: :lock_benefits
  end
  post '/plans/settle', to: 'settle_plans#settle_plans', as: :settle_plans
  post '/tickets/schedule', to: 'schedule_tickets#schedule_tickets', as: :schedule_tickets
  scope controller: :track_payouts, path: '/payouts' do
    post 'track', action: :track_payouts, as: :track_payouts
  end
  scope path: '/carts' do
    post 'close', to: 'close_carts#close_carts', as: :close_carts
  end
  scope controller: :summarize_invoices, path: '/invoices' do
    post 'summarize', action: :summarize_invoices, as: :summarize_invoices
  end
  resources :promotions, only: [], path: 'promotions', controller: 'split_promotions' do
    post 'split', on: :collection, action: :split_promotions, as: :split_promotions
  end
  resources :fleets, only: [], path: 'fleets', controller: 'split_fleets' do
    post 'split', on: :collection, action: :split_fleets, as: :split_fleets
  end
  scope controller: :review_refunds, path: '/refunds' do
    post 'review', action: :review_refunds, as: :review_refunds
  end
  scope path: '/returns' do
    post 'schedule', to: 'schedule_returns#schedule_returns', as: :schedule_returns
  end
  scope path: '/proposals' do
    post 'update', to: 'update_proposals#update_proposals', as: :update_proposals
  end
  match('/refunds/notify/*id', to: 'notify_refunds#notify_refunds', via: :post, as: :notify_refunds, format: false)
  resources :addresses, only: [], path: 'addresses', controller: 'tally_addresses' do
    post 'tally', on: :collection, action: :tally_addresses, as: :tally_addresses
  end
  scope path: '/tickets' do
    post 'resume', to: 'resume_tickets#resume_tickets', as: :resume_tickets
  end
  match('/milestones/resume', to: 'resume_milestones#resume_milestones', via: :post, as: :resume_milestones)
  match('/deposits/show/*id', to: 'show_deposits#show_deposits', via: :post, as: :show_deposits, format: false)
  match('/claims/pin', to: 'pin_claims#pin_claims', via: :post, as: :pin_claims)
  scope path: '/deposits' do
    post 'duplicate', to: 'duplicate_deposits#duplicate_deposits', as: :duplicate_deposits
  end
  resources :terms, only: [], path: 'terms', controller: 'prioritize_terms' do
    post 'prioritize', on: :collection, action: :prioritize_terms, as: :prioritize_terms
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'assign_dispatches' do
    post 'assign', on: :collection, action: :assign_dispatches, as: :assign_dispatches
  end
  resources :parcels, only: [], path: 'parcels', controller: 'assign_parcels' do
    post 'assign', on: :collection, action: :assign_parcels, as: :assign_parcels
  end
  resources :registrations, only: [], path: 'registrations', controller: 'archive_registrations' do
    post 'archive', on: :collection, action: :archive_registrations, as: :archive_registrations
  end
  scope path: '/customers' do
    post 'rate', to: 'rate_customers#rate_customers', as: :rate_customers
  end
  post '/clinics/reserve', to: 'reserve_clinics#reserve_clinics', as: :reserve_clinics
  scope path: '/coupons' do
    post 'reopen', to: 'reopen_coupons#reopen_coupons', as: :reopen_coupons
  end
  scope path: '/plans' do
    post 'track', to: 'track_plans#track_plans', as: :track_plans
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'resume_vouchers' do
    post 'resume', on: :collection, action: :resume_vouchers, as: :resume_vouchers
  end
  post '/leases/create', to: 'create_leases#create_leases', as: :create_leases
  scope path: '/estimates' do
    post 'restore', to: 'restore_estimates#restore_estimates', as: :restore_estimates
  end
  post '/inspections/create', to: 'create_inspections#create_inspections', as: :create_inspections
  scope controller: :rank_receipts, path: '/receipts' do
    post 'rank', action: :rank_receipts, as: :rank_receipts
  end
  resources :partners, only: [], path: 'partners', controller: 'transfer_partners' do
    post 'transfer', on: :collection, action: :transfer_partners, as: :transfer_partners
  end
  scope controller: :split_bids, path: '/bids' do
    post 'split', action: :split_bids, as: :split_bids
  end
  scope controller: :lock_vendors, path: '/vendors' do
    post 'lock', action: :lock_vendors, as: :lock_vendors
  end
  scope path: '/reviews' do
    post 'list', to: 'list_reviews#list_reviews', as: :list_reviews
  end
  scope path: '/contracts' do
    post 'publish', to: 'publish_contracts#publish_contracts', as: :publish_contracts
  end
  scope controller: :archive_shipments, path: '/shipments' do
    post 'archive/*id', action: :archive_shipments, as: :archive_shipments, format: false
  end
  scope path: '/prices' do
    post 'create', to: 'create_prices#create_prices', as: :create_prices
  end
  scope path: '/bids' do
    post 'schedule', to: 'schedule_bids#schedule_bids', as: :schedule_bids
  end
  scope path: '/memberships' do
    post 'reserve', to: 'reserve_memberships#reserve_memberships', as: :reserve_memberships
  end
  scope controller: :reassign_projects, path: '/projects' do
    post 'reassign', action: :reassign_projects, as: :reassign_projects
  end
  post '/shifts/batch/*id', to: 'batch_shifts#batch_shifts', as: :batch_shifts, format: false
  resources :jobs, only: [], path: 'jobs', controller: 'batch_jobs' do
    post 'batch', on: :collection, action: :batch_jobs, as: :batch_jobs
  end
  post '/purchases/merge', to: 'merge_purchases#merge_purchases', as: :merge_purchases
  scope path: '/registrations' do
    post 'reconcile', to: 'reconcile_registrations#reconcile_registrations', as: :reconcile_registrations
  end
  post '/registrations/reconcile/draft', to: 'reconcile_registrations#store_reconcile_registrations', as: :store_reconcile_registrations
  resources :rosters, only: [], path: 'rosters', controller: 'submit_rosters' do
    post 'submit', on: :collection, action: :submit_rosters, as: :submit_rosters
  end
  resources :drivers, only: [], path: 'drivers', controller: 'hold_drivers' do
    post 'hold', on: :collection, action: :hold_drivers, as: :hold_drivers
  end
  scope path: '/inspections' do
    post 'summarize/*id', to: 'summarize_inspections#summarize_inspections', as: :summarize_inspections, format: false
  end
  scope path: '/orders' do
    post 'confirm', to: 'confirm_orders#confirm_orders', as: :confirm_orders
  end
  scope controller: :suspend_partners, path: '/partners' do
    post 'suspend', action: :suspend_partners, as: :suspend_partners
  end
  resources :stores, only: [], path: 'stores', controller: 'track_stores' do
    post 'track', on: :collection, action: :track_stores, as: :track_stores
  end
  scope controller: :list_prescriptions, path: '/prescriptions' do
    post 'list/*id', action: :list_prescriptions, as: :list_prescriptions, format: false
  end
  match('/benefits/unlock', to: 'unlock_benefits#unlock_benefits', via: :post, as: :unlock_benefits)
  scope controller: :reassign_payments, path: '/payments' do
    post 'reassign', action: :reassign_payments, as: :reassign_payments
  end
  match('/fleets/schedule', to: 'schedule_fleets#schedule_fleets', via: :post, as: :schedule_fleets)
  scope path: '/grants' do
    post 'archive', to: 'archive_grants#archive_grants', as: :archive_grants
  end
  scope path: '/returns' do
    post 'unlock', to: 'unlock_returns#unlock_returns', as: :unlock_returns
  end
  scope controller: :confirm_customers, path: '/customers' do
    post 'confirm', action: :confirm_customers, as: :confirm_customers
  end
  match('/menus/batch', to: 'batch_menus#batch_menus', via: :post, as: :batch_menus)
  post '/locations/reconcile', to: 'reconcile_locations#reconcile_locations', as: :reconcile_locations
  scope path: '/surveys' do
    post 'create', to: 'create_surveys#create_surveys', as: :create_surveys
  end
  post '/surveys/create/draft', to: 'create_surveys#store_create_surveys', as: :store_create_surveys
  post '/bookings/price', to: 'price_bookings#price_bookings', as: :price_bookings
  scope path: '/guests' do
    post 'merge', to: 'merge_guests#merge_guests', as: :merge_guests
  end
  post '/fulfillments/reconcile', to: 'reconcile_fulfillments#reconcile_fulfillments', as: :reconcile_fulfillments
  scope path: '/badges' do
    post 'track', to: 'track_badges#track_badges', as: :track_badges
  end
  resources :jobs, only: [], path: 'jobs', controller: 'restore_jobs' do
    post 'restore', on: :collection, action: :restore_jobs, as: :restore_jobs
  end
  match('/warranties/batch', to: 'batch_warranties#batch_warranties', via: :post, as: :batch_warranties)
  match('/tasks/list', to: 'list_tasks#list_tasks', via: :post, as: :list_tasks)
  post '/courses/notify', to: 'notify_courses#notify_courses', as: :notify_courses
  resources :leads, only: [], path: 'leads', controller: 'unlock_leads' do
    post 'unlock', on: :collection, action: :unlock_leads, as: :unlock_leads
  end
  scope path: '/prices' do
    post 'review', to: 'review_prices#review_prices', as: :review_prices
  end
  resources :lots, only: [], path: 'lots', controller: 'rate_lots' do
    post 'rate', on: :collection, action: :rate_lots, as: :rate_lots
  end
  post '/contacts/create', to: 'create_contacts#create_contacts', as: :create_contacts
  scope controller: :confirm_departments, path: '/departments' do
    post 'confirm', action: :confirm_departments, as: :confirm_departments
  end
  scope controller: :reconcile_drivers, path: '/drivers' do
    post 'reconcile', action: :reconcile_drivers, as: :reconcile_drivers
  end
  post '/purchases/lock', to: 'lock_purchases#lock_purchases', as: :lock_purchases
  post '/purchases/lock/draft', to: 'lock_purchases#store_lock_purchases', as: :store_lock_purchases
  post '/bookings/split/*id', to: 'split_bookings#split_bookings', as: :split_bookings, format: false
  post '/suppliers/batch', to: 'batch_suppliers#batch_suppliers', as: :batch_suppliers
  post '/registrations/activate', to: 'activate_registrations#activate_registrations', as: :activate_registrations
  scope path: '/prescriptions' do
    post 'settle', to: 'settle_prescriptions#settle_prescriptions', as: :settle_prescriptions
  end
  scope path: '/patients' do
    post 'reassign', to: 'reassign_patients#reassign_patients', as: :reassign_patients
  end
  match('/payments/cancel', to: 'cancel_payments#cancel_payments', via: :post, as: :cancel_payments)
  scope path: '/collections' do
    post 'finalize', to: 'finalize_collections#finalize_collections', as: :finalize_collections
  end
  resources :quotes, only: [], path: 'quotes', controller: 'pin_quotes' do
    post 'pin', on: :collection, action: :pin_quotes, as: :pin_quotes
  end
  post '/locations/summarize', to: 'summarize_locations#summarize_locations', as: :summarize_locations
  post '/venues/reopen', to: 'reopen_venues#reopen_venues', as: :reopen_venues
  resources :surveys, only: [], path: 'surveys', controller: 'reopen_surveys' do
    post 'reopen', on: :collection, action: :reopen_surveys, as: :reopen_surveys
  end
  resources :refunds, only: [], path: 'refunds', controller: 'create_refunds' do
    post 'create', on: :collection, action: :create_refunds, as: :create_refunds
  end
  scope controller: :plan_segments, path: '/segments' do
    post 'plan', action: :plan_segments, as: :plan_segments
  end
  scope controller: :suspend_pledges, path: '/pledges' do
    post 'suspend', action: :suspend_pledges, as: :suspend_pledges
  end
  post '/timesheets/submit', to: 'submit_timesheets#submit_timesheets', as: :submit_timesheets
  scope controller: :merge_budgets, path: '/budgets' do
    post 'merge', action: :merge_budgets, as: :merge_budgets
  end
  post '/jobs/extend', to: 'extend_jobs#extend_jobs', as: :extend_jobs
  post '/batches/cancel', to: 'cancel_batches#cancel_batches', as: :cancel_batches
  scope path: '/memberships' do
    post 'approve', to: 'approve_memberships#approve_memberships', as: :approve_memberships
  end
  resources :kits, only: [], path: 'kits', controller: 'list_kits' do
    post 'list', on: :collection, action: :list_kits, as: :list_kits
  end
  post '/coupons/tally', to: 'tally_coupons#tally_coupons', as: :tally_coupons
  post '/visits/approve', to: 'approve_visits#approve_visits', as: :approve_visits
  resources :pickups, only: [], path: 'pickups', controller: 'activate_pickups' do
    post 'activate', on: :collection, action: :activate_pickups, as: :activate_pickups
  end
  scope path: '/contracts' do
    post 'activate', to: 'activate_contracts#activate_contracts', as: :activate_contracts
  end
  post '/trips/assign', to: 'assign_trips#assign_trips', as: :assign_trips
  scope controller: :assign_branches, path: '/branches' do
    post 'assign', action: :assign_branches, as: :assign_branches
  end
  scope controller: :plan_categories, path: '/categories' do
    post 'plan', action: :plan_categories, as: :plan_categories
  end
  scope controller: :duplicate_leases, path: '/leases' do
    post 'duplicate', action: :duplicate_leases, as: :duplicate_leases
  end
  post '/venues/restore', to: 'restore_venues#restore_venues', as: :restore_venues
  match('/trainings/batch', to: 'batch_trainings#batch_trainings', via: :post, as: :batch_trainings)
  scope controller: :assign_assets, path: '/assets' do
    post 'assign', action: :assign_assets, as: :assign_assets
  end
  match('/credits/list', to: 'list_credits#list_credits', via: :post, as: :list_credits)
  post '/credits/list/draft', to: 'list_credits#store_list_credits', as: :store_list_credits
  post '/periods/plan', to: 'plan_periods#plan_periods', as: :plan_periods
  scope controller: :reassign_rosters, path: '/rosters' do
    post 'reassign', action: :reassign_rosters, as: :reassign_rosters
  end
  post '/rosters/reassign/draft', to: 'reassign_rosters#store_reassign_rosters', as: :store_reassign_rosters
  resources :departments, only: [], path: 'departments', controller: 'create_departments' do
    post 'create', on: :collection, action: :create_departments, as: :create_departments
  end
  scope controller: :reserve_wishlists, path: '/wishlists' do
    post 'reserve', action: :reserve_wishlists, as: :reserve_wishlists
  end
  scope controller: :suspend_quotes, path: '/quotes' do
    post 'suspend', action: :suspend_quotes, as: :suspend_quotes
  end
  post '/jobs/lock', to: 'lock_jobs#lock_jobs', as: :lock_jobs
  post '/dispatches/finalize', to: 'finalize_dispatches#finalize_dispatches', as: :finalize_dispatches
  post '/donations/track', to: 'track_donations#track_donations', as: :track_donations
  scope path: '/fulfillments' do
    post 'extend', to: 'extend_fulfillments#extend_fulfillments', as: :extend_fulfillments
  end
  match('/menus/pin', to: 'pin_menus#pin_menus', via: :post, as: :pin_menus)
  resources :programs, only: [], path: 'programs', controller: 'rank_programs' do
    post 'rank', on: :collection, action: :rank_programs, as: :rank_programs
  end
  scope path: '/customers' do
    post 'reopen', to: 'reopen_customers#reopen_customers', as: :reopen_customers
  end
  post '/transfers/suspend', to: 'suspend_transfers#suspend_transfers', as: :suspend_transfers
  resources :trips, only: [], path: 'trips', controller: 'rank_trips' do
    post 'rank', on: :collection, action: :rank_trips, as: :rank_trips
  end
  scope path: '/units' do
    post 'pin', to: 'pin_units#pin_units', as: :pin_units
  end
  scope controller: :lock_plans, path: '/plans' do
    post 'lock', action: :lock_plans, as: :lock_plans
  end
  scope path: '/terms' do
    post 'schedule', to: 'schedule_terms#schedule_terms', as: :schedule_terms
  end
  resources :batches, only: [], path: 'batches', controller: 'restore_batches' do
    post 'restore', on: :collection, action: :restore_batches, as: :restore_batches
  end
  scope controller: :restore_expenses, path: '/expenses' do
    post 'restore', action: :restore_expenses, as: :restore_expenses
  end
  scope path: '/badges' do
    post 'archive', to: 'archive_badges#archive_badges', as: :archive_badges
  end
  post '/refunds/pin', to: 'pin_refunds#pin_refunds', as: :pin_refunds
  match('/portfolios/update', to: 'update_portfolios#update_portfolios', via: :post, as: :update_portfolios)
  scope path: '/invoices' do
    post 'rank', to: 'rank_invoices#rank_invoices', as: :rank_invoices
  end
  match('/jobs/reconcile', to: 'reconcile_jobs#reconcile_jobs', via: :post, as: :reconcile_jobs)
  post '/channels/tally', to: 'tally_channels#tally_channels', as: :tally_channels
  post '/transfers/archive', to: 'archive_transfers#archive_transfers', as: :archive_transfers
  scope controller: :rate_carriers, path: '/carriers' do
    post 'rate', action: :rate_carriers, as: :rate_carriers
  end
  post '/estimates/duplicate', to: 'duplicate_estimates#duplicate_estimates', as: :duplicate_estimates
  scope path: '/vehicles' do
    post 'price', to: 'price_vehicles#price_vehicles', as: :price_vehicles
  end
  scope path: '/payouts' do
    post 'finalize', to: 'finalize_payouts#finalize_payouts', as: :finalize_payouts
  end
  post '/prescriptions/notify', to: 'notify_prescriptions#notify_prescriptions', as: :notify_prescriptions
  post '/inspections/review', to: 'review_inspections#review_inspections', as: :review_inspections
  scope path: '/lessons' do
    post 'suspend', to: 'suspend_lessons#suspend_lessons', as: :suspend_lessons
  end
  scope controller: :schedule_stores, path: '/stores' do
    post 'schedule', action: :schedule_stores, as: :schedule_stores
  end
  post '/payouts/summarize', to: 'summarize_payouts#summarize_payouts', as: :summarize_payouts
  scope path: '/visits' do
    post 'price', to: 'price_visits#price_visits', as: :price_visits
  end
  scope controller: :rate_shipments, path: '/shipments' do
    post 'rate', action: :rate_shipments, as: :rate_shipments
  end
  scope path: '/terms' do
    post 'suspend', to: 'suspend_terms#suspend_terms', as: :suspend_terms
  end
  post '/grants/publish', to: 'publish_grants#publish_grants', as: :publish_grants
  post '/grants/publish/draft', to: 'publish_grants#store_publish_grants', as: :store_publish_grants
  post '/deposits/schedule', to: 'schedule_deposits#schedule_deposits', as: :schedule_deposits
  scope path: '/receipts' do
    post 'resume', to: 'resume_receipts#resume_receipts', as: :resume_receipts
  end
  match('/assets/pin', to: 'pin_assets#pin_assets', via: :post, as: :pin_assets)
  scope controller: :show_shipments, path: '/shipments' do
    post 'show', action: :show_shipments, as: :show_shipments
  end
  scope path: '/suppliers' do
    post 'pause', to: 'pause_suppliers#pause_suppliers', as: :pause_suppliers
  end
  post '/suppliers/pause/draft', to: 'pause_suppliers#store_pause_suppliers', as: :store_pause_suppliers
  scope controller: :resume_vehicles, path: '/vehicles' do
    post 'resume', action: :resume_vehicles, as: :resume_vehicles
  end
  resources :appointments, only: [], path: 'appointments', controller: 'rank_appointments' do
    post 'rank', on: :collection, action: :rank_appointments, as: :rank_appointments
  end
  resources :purchases, only: [], path: 'purchases', controller: 'restore_purchases' do
    post 'restore', on: :collection, action: :restore_purchases, as: :restore_purchases
  end
  post '/invoices/assign', to: 'assign_invoices#assign_invoices', as: :assign_invoices
  scope controller: :track_memberships, path: '/memberships' do
    post 'track', action: :track_memberships, as: :track_memberships
  end
  resources :milestones, only: [], path: 'milestones', controller: 'notify_milestones' do
    post 'notify', on: :collection, action: :notify_milestones, as: :notify_milestones
  end
  post '/milestones/notify/draft', to: 'notify_milestones#store_notify_milestones', as: :store_notify_milestones
  scope path: '/grants' do
    post 'prioritize/*id', to: 'prioritize_grants#prioritize_grants', as: :prioritize_grants, format: false
  end
  scope controller: :hold_proposals, path: '/proposals' do
    post 'hold', action: :hold_proposals, as: :hold_proposals
  end
  scope path: '/contacts' do
    post 'rank', to: 'rank_contacts#rank_contacts', as: :rank_contacts
  end
  scope path: '/products' do
    post 'pin', to: 'pin_products#pin_products', as: :pin_products
  end
  resources :kits, only: [], path: 'kits', controller: 'reassign_kits' do
    post 'reassign/*id', on: :collection, action: :reassign_kits, as: :reassign_kits, format: false
  end
  post '/periods/suspend', to: 'suspend_periods#suspend_periods', as: :suspend_periods
  post '/programs/duplicate', to: 'duplicate_programs#duplicate_programs', as: :duplicate_programs
  resources :terms, only: [], path: 'terms', controller: 'hold_terms' do
    post 'hold', on: :collection, action: :hold_terms, as: :hold_terms
  end
  post '/locations/transfer', to: 'transfer_locations#transfer_locations', as: :transfer_locations
  match('/tenants/reconcile', to: 'reconcile_tenants#reconcile_tenants', via: :post, as: :reconcile_tenants)
  post '/drivers/activate', to: 'activate_drivers#activate_drivers', as: :activate_drivers
  scope controller: :split_coupons, path: '/coupons' do
    post 'split', action: :split_coupons, as: :split_coupons
  end
  scope path: '/jobs' do
    post 'cancel', to: 'cancel_jobs#cancel_jobs', as: :cancel_jobs
  end
  match('/rewards/activate', to: 'activate_rewards#activate_rewards', via: :post, as: :activate_rewards)
  post '/tenants/close', to: 'close_tenants#close_tenants', as: :close_tenants
  scope path: '/campaigns' do
    post 'track', to: 'track_campaigns#track_campaigns', as: :track_campaigns
  end
  post '/units/approve/*id', to: 'approve_units#approve_units', as: :approve_units, format: false
  resources :kits, only: [], path: 'kits', controller: 'batch_kits' do
    post 'batch', on: :collection, action: :batch_kits, as: :batch_kits
  end
  post '/carts/tally', to: 'tally_carts#tally_carts', as: :tally_carts
  resources :visits, only: [], path: 'visits', controller: 'resume_visits' do
    post 'resume', on: :collection, action: :resume_visits, as: :resume_visits
  end
  resources :installments, only: [], path: 'installments', controller: 'show_installments' do
    post 'show', on: :collection, action: :show_installments, as: :show_installments
  end
  scope controller: :assign_discounts, path: '/discounts' do
    post 'assign', action: :assign_discounts, as: :assign_discounts
  end
  scope path: '/reservations' do
    post 'lock', to: 'lock_reservations#lock_reservations', as: :lock_reservations
  end
  scope controller: :publish_donations, path: '/donations' do
    post 'publish', action: :publish_donations, as: :publish_donations
  end
  match('/badges/duplicate', to: 'duplicate_badges#duplicate_badges', via: :post, as: :duplicate_badges)
  scope path: '/rewards' do
    post 'publish', to: 'publish_rewards#publish_rewards', as: :publish_rewards
  end
  scope controller: :track_loans, path: '/loans' do
    post 'track', action: :track_loans, as: :track_loans
  end
  post '/vouchers/notify', to: 'notify_vouchers#notify_vouchers', as: :notify_vouchers
  resources :inspections, only: [], path: 'inspections', controller: 'suspend_inspections' do
    post 'suspend', on: :collection, action: :suspend_inspections, as: :suspend_inspections
  end
  scope path: '/portfolios' do
    post 'assign', to: 'assign_portfolios#assign_portfolios', as: :assign_portfolios
  end
  scope path: '/returns' do
    post 'track', to: 'track_returns#track_returns', as: :track_returns
  end
  scope path: '/addresses' do
    post 'hold', to: 'hold_addresses#hold_addresses', as: :hold_addresses
  end
  post '/claims/rank', to: 'rank_claims#rank_claims', as: :rank_claims
  match('/prescriptions/reconcile', to: 'reconcile_prescriptions#reconcile_prescriptions', via: :post, as: :reconcile_prescriptions)
  scope path: '/badges' do
    post 'rank', to: 'rank_badges#rank_badges', as: :rank_badges
  end
  post '/clinics/tally', to: 'tally_clinics#tally_clinics', as: :tally_clinics
  scope path: '/orders' do
    post 'finalize', to: 'finalize_orders#finalize_orders', as: :finalize_orders
  end
  post '/orders/finalize/draft', to: 'finalize_orders#store_finalize_orders', as: :store_finalize_orders
  scope path: '/locations' do
    post 'update', to: 'update_locations#update_locations', as: :update_locations
  end
  post '/expenses/track', to: 'track_expenses#track_expenses', as: :track_expenses
  scope path: '/vehicles' do
    post 'pause', to: 'pause_vehicles#pause_vehicles', as: :pause_vehicles
  end
  resources :memberships, only: [], path: 'memberships', controller: 'reschedule_memberships' do
    post 'reschedule', on: :collection, action: :reschedule_memberships, as: :reschedule_memberships
  end
  post '/fleets/reassign', to: 'reassign_fleets#reassign_fleets', as: :reassign_fleets
  match('/leases/suspend', to: 'suspend_leases#suspend_leases', via: :post, as: :suspend_leases)
  scope controller: :plan_clinics, path: '/clinics' do
    post 'plan', action: :plan_clinics, as: :plan_clinics
  end
  resources :loans, only: [], path: 'loans', controller: 'settle_loans' do
    post 'settle', on: :collection, action: :settle_loans, as: :settle_loans
  end
  scope path: '/patients' do
    post 'approve', to: 'approve_patients#approve_patients', as: :approve_patients
  end
  scope path: '/clinics' do
    post 'activate', to: 'activate_clinics#activate_clinics', as: :activate_clinics
  end
  scope path: '/teams' do
    post 'archive', to: 'archive_teams#archive_teams', as: :archive_teams
  end
  post '/pledges/summarize', to: 'summarize_pledges#summarize_pledges', as: :summarize_pledges
  scope controller: :rate_venues, path: '/venues' do
    post 'rate', action: :rate_venues, as: :rate_venues
  end
  resources :addresses, only: [], path: 'addresses', controller: 'restore_addresses' do
    post 'restore', on: :collection, action: :restore_addresses, as: :restore_addresses
  end
  resources :seasons, only: [], path: 'seasons', controller: 'detail_seasons' do
    post 'detail', on: :collection, action: :detail_seasons, as: :detail_seasons
  end
  resources :surveys, only: [], path: 'surveys', controller: 'hold_surveys' do
    post 'hold', on: :collection, action: :hold_surveys, as: :hold_surveys
  end
  resources :clinics, only: [], path: 'clinics', controller: 'show_clinics' do
    post 'show', on: :collection, action: :show_clinics, as: :show_clinics
  end
  scope controller: :suspend_guests, path: '/guests' do
    post 'suspend', action: :suspend_guests, as: :suspend_guests
  end
  post '/guests/suspend/draft', to: 'suspend_guests#store_suspend_guests', as: :store_suspend_guests
  scope controller: :settle_promotions, path: '/promotions' do
    post 'settle', action: :settle_promotions, as: :settle_promotions
  end
  post '/claims/close', to: 'close_claims#close_claims', as: :close_claims
  post '/memberships/restore', to: 'restore_memberships#restore_memberships', as: :restore_memberships
  scope path: '/invoices' do
    post 'show/*id', to: 'show_invoices#show_invoices', as: :show_invoices, format: false
  end
  resources :rosters, only: [], path: 'rosters', controller: 'extend_rosters' do
    post 'extend/*id', on: :collection, action: :extend_rosters, as: :extend_rosters, format: false
  end
  post '/rosters/estimate', to: 'estimate_rosters#estimate_rosters', as: :estimate_rosters
  post '/menus/estimate', to: 'estimate_menus#estimate_menus', as: :estimate_menus
  post '/menus/estimate/draft', to: 'estimate_menus#store_estimate_menus', as: :store_estimate_menus
  resources :agreements, only: [], path: 'agreements', controller: 'transfer_agreements' do
    post 'transfer', on: :collection, action: :transfer_agreements, as: :transfer_agreements
  end
  match('/budgets/assign', to: 'assign_budgets#assign_budgets', via: :post, as: :assign_budgets)
  scope controller: :estimate_reviews, path: '/reviews' do
    post 'estimate', action: :estimate_reviews, as: :estimate_reviews
  end
  resources :trainings, only: [], path: 'trainings', controller: 'reserve_trainings' do
    post 'reserve', on: :collection, action: :reserve_trainings, as: :reserve_trainings
  end
  scope controller: :plan_deliveries, path: '/deliveries' do
    post 'plan', action: :plan_deliveries, as: :plan_deliveries
  end
  resources :forecasts, only: [], path: 'forecasts', controller: 'resume_forecasts' do
    post 'resume', on: :collection, action: :resume_forecasts, as: :resume_forecasts
  end
  resources :quotes, only: [], path: 'quotes', controller: 'reconcile_quotes' do
    post 'reconcile', on: :collection, action: :reconcile_quotes, as: :reconcile_quotes
  end
  scope path: '/venues' do
    post 'lock', to: 'lock_venues#lock_venues', as: :lock_venues
  end
  post '/invoices/close', to: 'close_invoices#close_invoices', as: :close_invoices
  post '/budgets/update', to: 'update_budgets#update_budgets', as: :update_budgets
  scope path: '/menus' do
    post 'tally', to: 'tally_menus#tally_menus', as: :tally_menus
  end
  scope path: '/payouts' do
    post 'hold', to: 'hold_payouts#hold_payouts', as: :hold_payouts
  end
  post '/allocations/finalize/*id', to: 'finalize_allocations#finalize_allocations', as: :finalize_allocations, format: false
  resources :vendors, only: [], path: 'vendors', controller: 'rank_vendors' do
    post 'rank', on: :collection, action: :rank_vendors, as: :rank_vendors
  end
  scope path: '/segments' do
    post 'rate', to: 'rate_segments#rate_segments', as: :rate_segments
  end
  post '/segments/rate/draft', to: 'rate_segments#store_rate_segments', as: :store_rate_segments
  match('/returns/price', to: 'price_returns#price_returns', via: :post, as: :price_returns)
  scope controller: :reserve_facilities, path: '/facilities' do
    post 'reserve', action: :reserve_facilities, as: :reserve_facilities
  end
  scope controller: :show_jobs, path: '/jobs' do
    post 'show', action: :show_jobs, as: :show_jobs
  end
  scope controller: :close_segments, path: '/segments' do
    post 'close', action: :close_segments, as: :close_segments
  end
  match('/timesheets/close', to: 'close_timesheets#close_timesheets', via: :post, as: :close_timesheets)
  match('/shipments/track', to: 'track_shipments#track_shipments', via: :post, as: :track_shipments)
  resources :campaigns, only: [], path: 'campaigns', controller: 'unlock_campaigns' do
    post 'unlock', on: :collection, action: :unlock_campaigns, as: :unlock_campaigns
  end
  scope controller: :unlock_assets, path: '/assets' do
    post 'unlock', action: :unlock_assets, as: :unlock_assets
  end
  scope controller: :transfer_benefits, path: '/benefits' do
    post 'transfer', action: :transfer_benefits, as: :transfer_benefits
  end
  resources :departments, only: [], path: 'departments', controller: 'resume_departments' do
    post 'resume', on: :collection, action: :resume_departments, as: :resume_departments
  end
  match('/accounts/unlock', to: 'unlock_accounts#unlock_accounts', via: :post, as: :unlock_accounts)
  post '/accounts/unlock/draft', to: 'unlock_accounts#store_unlock_accounts', as: :store_unlock_accounts
  resources :allocations, only: [], path: 'allocations', controller: 'plan_allocations' do
    post 'plan', on: :collection, action: :plan_allocations, as: :plan_allocations
  end
  post '/allocations/plan/draft', to: 'plan_allocations#store_plan_allocations', as: :store_plan_allocations
  match('/coupons/pin', to: 'pin_coupons#pin_coupons', via: :post, as: :pin_coupons)
  scope controller: :notify_payments, path: '/payments' do
    post 'notify', action: :notify_payments, as: :notify_payments
  end
  post '/invoices/lock', to: 'lock_invoices#lock_invoices', as: :lock_invoices
  scope controller: :transfer_shipments, path: '/shipments' do
    post 'transfer', action: :transfer_shipments, as: :transfer_shipments
  end
  scope path: '/forecasts' do
    post 'plan', to: 'plan_forecasts#plan_forecasts', as: :plan_forecasts
  end
  post '/visits/cancel', to: 'cancel_visits#cancel_visits', as: :cancel_visits
  scope path: '/warehouses' do
    post 'finalize', to: 'finalize_warehouses#finalize_warehouses', as: :finalize_warehouses
  end
  resources :patients, only: [], path: 'patients', controller: 'restore_patients' do
    post 'restore', on: :collection, action: :restore_patients, as: :restore_patients
  end
  scope path: '/payouts' do
    post 'list', to: 'list_payouts#list_payouts', as: :list_payouts
  end
  resources :pickups, only: [], path: 'pickups', controller: 'lock_pickups' do
    post 'lock', on: :collection, action: :lock_pickups, as: :lock_pickups
  end
  match('/batches/reopen', to: 'reopen_batches#reopen_batches', via: :post, as: :reopen_batches)
  scope path: '/shifts' do
    post 'archive', to: 'archive_shifts#archive_shifts', as: :archive_shifts
  end
  post '/bids/confirm', to: 'confirm_bids#confirm_bids', as: :confirm_bids
  resources :promotions, only: [], path: 'promotions', controller: 'review_promotions' do
    post 'review', on: :collection, action: :review_promotions, as: :review_promotions
  end
  scope path: '/parcels' do
    post 'reopen', to: 'reopen_parcels#reopen_parcels', as: :reopen_parcels
  end
  scope path: '/clinics' do
    post 'merge', to: 'merge_clinics#merge_clinics', as: :merge_clinics
  end
  resources :positions, only: [], path: 'positions', controller: 'schedule_positions' do
    post 'schedule', on: :collection, action: :schedule_positions, as: :schedule_positions
  end
  scope path: '/positions' do
    post 'duplicate', to: 'duplicate_positions#duplicate_positions', as: :duplicate_positions
  end
  scope path: '/guests' do
    post 'submit', to: 'submit_guests#submit_guests', as: :submit_guests
  end
  scope path: '/transfers' do
    post 'split', to: 'split_transfers#split_transfers', as: :split_transfers
  end
  scope controller: :split_ratings, path: '/ratings' do
    post 'split', action: :split_ratings, as: :split_ratings
  end
  scope path: '/warehouses' do
    post 'archive', to: 'archive_warehouses#archive_warehouses', as: :archive_warehouses
  end
  post '/ratings/pause', to: 'pause_ratings#pause_ratings', as: :pause_ratings
  post '/segments/pin', to: 'pin_segments#pin_segments', as: :pin_segments
  resources :balances, only: [], path: 'balances', controller: 'batch_balances' do
    post 'batch', on: :collection, action: :batch_balances, as: :batch_balances
  end
  resources :invoices, only: [], path: 'invoices', controller: 'prioritize_invoices' do
    post 'prioritize', on: :collection, action: :prioritize_invoices, as: :prioritize_invoices
  end
  scope path: '/leases' do
    post 'cancel', to: 'cancel_leases#cancel_leases', as: :cancel_leases
  end
  scope controller: :pause_prices, path: '/prices' do
    post 'pause', action: :pause_prices, as: :pause_prices
  end
  scope path: '/rentals' do
    post 'rank', to: 'rank_rentals#rank_rentals', as: :rank_rentals
  end
  post '/quotes/estimate', to: 'estimate_quotes#estimate_quotes', as: :estimate_quotes
  post '/products/settle', to: 'settle_products#settle_products', as: :settle_products
  scope controller: :price_benefits, path: '/benefits' do
    post 'price', action: :price_benefits, as: :price_benefits
  end
  scope controller: :reconcile_benefits, path: '/benefits' do
    post 'reconcile', action: :reconcile_benefits, as: :reconcile_benefits
  end
  scope controller: :duplicate_channels, path: '/channels' do
    post 'duplicate', action: :duplicate_channels, as: :duplicate_channels
  end
  resources :accounts, only: [], path: 'accounts', controller: 'reconcile_accounts' do
    post 'reconcile', on: :collection, action: :reconcile_accounts, as: :reconcile_accounts
  end
  scope path: '/memberships' do
    post 'rate', to: 'rate_memberships#rate_memberships', as: :rate_memberships
  end
  scope path: '/programs' do
    post 'list', to: 'list_programs#list_programs', as: :list_programs
  end
  scope controller: :reschedule_devices, path: '/devices' do
    post 'reschedule', action: :reschedule_devices, as: :reschedule_devices
  end
  scope controller: :unlock_programs, path: '/programs' do
    post 'unlock', action: :unlock_programs, as: :unlock_programs
  end
  resources :menus, only: [], path: 'menus', controller: 'suspend_menus' do
    post 'suspend', on: :collection, action: :suspend_menus, as: :suspend_menus
  end
  scope path: '/vehicles' do
    post 'reschedule', to: 'reschedule_vehicles#reschedule_vehicles', as: :reschedule_vehicles
  end
  scope controller: :reconcile_appointments, path: '/appointments' do
    post 'reconcile', action: :reconcile_appointments, as: :reconcile_appointments
  end
  post '/pledges/list', to: 'list_pledges#list_pledges', as: :list_pledges
  resources :facilities, only: [], path: 'facilities', controller: 'reschedule_facilities' do
    post 'reschedule', on: :collection, action: :reschedule_facilities, as: :reschedule_facilities
  end
  match('/assets/rank', to: 'rank_assets#rank_assets', via: :post, as: :rank_assets)
  resources :batches, only: [], path: 'batches', controller: 'update_batches' do
    post 'update', on: :collection, action: :update_batches, as: :update_batches
  end
  scope path: '/rentals' do
    post 'reschedule', to: 'reschedule_rentals#reschedule_rentals', as: :reschedule_rentals
  end
  resources :wishlists, only: [], path: 'wishlists', controller: 'suspend_wishlists' do
    post 'suspend', on: :collection, action: :suspend_wishlists, as: :suspend_wishlists
  end
  resources :payouts, only: [], path: 'payouts', controller: 'prioritize_payouts' do
    post 'prioritize/*id', on: :collection, action: :prioritize_payouts, as: :prioritize_payouts, format: false
  end
  scope path: '/purchases' do
    post 'reconcile', to: 'reconcile_purchases#reconcile_purchases', as: :reconcile_purchases
  end
  scope path: '/collections' do
    post 'suspend', to: 'suspend_collections#suspend_collections', as: :suspend_collections
  end
  scope path: '/fleets' do
    post 'pin', to: 'pin_fleets#pin_fleets', as: :pin_fleets
  end
  resources :units, only: [], path: 'units', controller: 'publish_units' do
    post 'publish', on: :collection, action: :publish_units, as: :publish_units
  end
  match('/enrollments/reassign', to: 'reassign_enrollments#reassign_enrollments', via: :post, as: :reassign_enrollments)
  scope controller: :suspend_bids, path: '/bids' do
    post 'suspend', action: :suspend_bids, as: :suspend_bids
  end
  scope path: '/branches' do
    post 'publish', to: 'publish_branches#publish_branches', as: :publish_branches
  end
  post '/refunds/summarize', to: 'summarize_refunds#summarize_refunds', as: :summarize_refunds
  scope path: '/balances' do
    post 'show', to: 'show_balances#show_balances', as: :show_balances
  end
  resources :installments, only: [], path: 'installments', controller: 'create_installments' do
    post 'create', on: :collection, action: :create_installments, as: :create_installments
  end
  post '/refunds/activate', to: 'activate_refunds#activate_refunds', as: :activate_refunds
  post '/partners/prioritize', to: 'prioritize_partners#prioritize_partners', as: :prioritize_partners
  post '/clinics/reconcile', to: 'reconcile_clinics#reconcile_clinics', as: :reconcile_clinics
  post '/estimates/publish', to: 'publish_estimates#publish_estimates', as: :publish_estimates
  resources :stores, only: [], path: 'stores', controller: 'pin_stores' do
    post 'pin', on: :collection, action: :pin_stores, as: :pin_stores
  end
  scope controller: :finalize_suppliers, path: '/suppliers' do
    post 'finalize/*id', action: :finalize_suppliers, as: :finalize_suppliers, format: false
  end
  scope path: '/collections' do
    post 'transfer', to: 'transfer_collections#transfer_collections', as: :transfer_collections
  end
  scope path: '/batches' do
    post 'reserve', to: 'reserve_batches#reserve_batches', as: :reserve_batches
  end
  post '/batches/reserve/draft', to: 'reserve_batches#store_reserve_batches', as: :store_reserve_batches
  scope path: '/inspections' do
    post 'merge', to: 'merge_inspections#merge_inspections', as: :merge_inspections
  end
  resources :products, only: [], path: 'products', controller: 'create_products' do
    post 'create', on: :collection, action: :create_products, as: :create_products
  end
  scope path: '/enrollments' do
    post 'pin', to: 'pin_enrollments#pin_enrollments', as: :pin_enrollments
  end
  resources :orders, only: [], path: 'orders', controller: 'submit_orders' do
    post 'submit', on: :collection, action: :submit_orders, as: :submit_orders
  end
  resources :clinics, only: [], path: 'clinics', controller: 'cancel_clinics' do
    post 'cancel', on: :collection, action: :cancel_clinics, as: :cancel_clinics
  end
  resources :facilities, only: [], path: 'facilities', controller: 'submit_facilities' do
    post 'submit', on: :collection, action: :submit_facilities, as: :submit_facilities
  end
  scope path: '/coupons' do
    post 'publish/*id', to: 'publish_coupons#publish_coupons', as: :publish_coupons, format: false
  end
  match('/wishlists/settle', to: 'settle_wishlists#settle_wishlists', via: :post, as: :settle_wishlists)
  resources :carriers, only: [], path: 'carriers', controller: 'notify_carriers' do
    post 'notify', on: :collection, action: :notify_carriers, as: :notify_carriers
  end
  match('/packages/restore', to: 'restore_packages#restore_packages', via: :post, as: :restore_packages)
  scope path: '/contacts' do
    post 'settle', to: 'settle_contacts#settle_contacts', as: :settle_contacts
  end
  scope path: '/visits' do
    post 'list', to: 'list_visits#list_visits', as: :list_visits
  end
  scope path: '/tickets' do
    post 'create', to: 'create_tickets#create_tickets', as: :create_tickets
  end
  scope path: '/loans' do
    post 'review', to: 'review_loans#review_loans', as: :review_loans
  end
  post '/itineraries/tally', to: 'tally_itineraries#tally_itineraries', as: :tally_itineraries
  scope path: '/articles' do
    post 'reassign', to: 'reassign_articles#reassign_articles', as: :reassign_articles
  end
  post '/appointments/tally', to: 'tally_appointments#tally_appointments', as: :tally_appointments
  match('/rosters/cancel', to: 'cancel_rosters#cancel_rosters', via: :post, as: :cancel_rosters)
  post '/ratings/duplicate', to: 'duplicate_ratings#duplicate_ratings', as: :duplicate_ratings
  post '/prescriptions/resume', to: 'resume_prescriptions#resume_prescriptions', as: :resume_prescriptions
  resources :menus, only: [], path: 'menus', controller: 'list_menus' do
    post 'list', on: :collection, action: :list_menus, as: :list_menus
  end
  scope controller: :reserve_milestones, path: '/milestones' do
    post 'reserve/*id', action: :reserve_milestones, as: :reserve_milestones, format: false
  end
  scope path: '/kits' do
    post 'review', to: 'review_kits#review_kits', as: :review_kits
  end
  post '/kits/review/draft', to: 'review_kits#store_review_kits', as: :store_review_kits
  post '/visits/plan', to: 'plan_visits#plan_visits', as: :plan_visits
  post '/promotions/reopen', to: 'reopen_promotions#reopen_promotions', as: :reopen_promotions
  post '/allocations/show', to: 'show_allocations#show_allocations', as: :show_allocations
  scope path: '/parcels' do
    post 'show', to: 'show_parcels#show_parcels', as: :show_parcels
  end
  resources :campaigns, only: [], path: 'campaigns', controller: 'resume_campaigns' do
    post 'resume', on: :collection, action: :resume_campaigns, as: :resume_campaigns
  end
  match('/warranties/show', to: 'show_warranties#show_warranties', via: :post, as: :show_warranties)
  match('/prescriptions/close', to: 'close_prescriptions#close_prescriptions', via: :post, as: :close_prescriptions)
  post '/budgets/show', to: 'show_budgets#show_budgets', as: :show_budgets
  post '/listings/tally', to: 'tally_listings#tally_listings', as: :tally_listings
  resources :refunds, only: [], path: 'refunds', controller: 'unlock_refunds' do
    post 'unlock', on: :collection, action: :unlock_refunds, as: :unlock_refunds
  end
  scope path: '/vendors' do
    post 'tally', to: 'tally_vendors#tally_vendors', as: :tally_vendors
  end
  post '/credits/pause', to: 'pause_credits#pause_credits', as: :pause_credits
  scope controller: :rate_plans, path: '/plans' do
    post 'rate', action: :rate_plans, as: :rate_plans
  end
  post '/forecasts/tally', to: 'tally_forecasts#tally_forecasts', as: :tally_forecasts
  post '/estimates/reopen', to: 'reopen_estimates#reopen_estimates', as: :reopen_estimates
  match('/vendors/reserve', to: 'reserve_vendors#reserve_vendors', via: :post, as: :reserve_vendors)
  match('/branches/tally', to: 'tally_branches#tally_branches', via: :post, as: :tally_branches)
  post '/balances/rank', to: 'rank_balances#rank_balances', as: :rank_balances
  scope path: '/vendors' do
    post 'detail', to: 'detail_vendors#detail_vendors', as: :detail_vendors
  end
  scope path: '/events' do
    post 'submit', to: 'submit_events#submit_events', as: :submit_events
  end
  resources :guests, only: [], path: 'guests', controller: 'list_guests' do
    post 'list', on: :collection, action: :list_guests, as: :list_guests
  end
  match('/fleets/summarize', to: 'summarize_fleets#summarize_fleets', via: :post, as: :summarize_fleets)
  scope path: '/branches' do
    post 'review', to: 'review_branches#review_branches', as: :review_branches
  end
  post '/devices/show', to: 'show_devices#show_devices', as: :show_devices
  resources :periods, only: [], path: 'periods', controller: 'approve_periods' do
    post 'approve', on: :collection, action: :approve_periods, as: :approve_periods
  end
  scope path: '/terms' do
    post 'reconcile', to: 'reconcile_terms#reconcile_terms', as: :reconcile_terms
  end
  resources :shipments, only: [], path: 'shipments', controller: 'schedule_shipments' do
    post 'schedule', on: :collection, action: :schedule_shipments, as: :schedule_shipments
  end
  scope path: '/surveys' do
    post 'confirm', to: 'confirm_surveys#confirm_surveys', as: :confirm_surveys
  end
  resources :pickups, only: [], path: 'pickups', controller: 'unlock_pickups' do
    post 'unlock', on: :collection, action: :unlock_pickups, as: :unlock_pickups
  end
  post '/orders/reassign', to: 'reassign_orders#reassign_orders', as: :reassign_orders
  resources :partners, only: [], path: 'partners', controller: 'tally_partners' do
    post 'tally', on: :collection, action: :tally_partners, as: :tally_partners
  end
  scope controller: :assign_pickups, path: '/pickups' do
    post 'assign', action: :assign_pickups, as: :assign_pickups
  end
  post '/pickups/assign/draft', to: 'assign_pickups#store_assign_pickups', as: :store_assign_pickups
  scope path: '/shipments' do
    post 'price', to: 'price_shipments#price_shipments', as: :price_shipments
  end
  scope path: '/estimates' do
    post 'rate', to: 'rate_estimates#rate_estimates', as: :rate_estimates
  end
  resources :devices, only: [], path: 'devices', controller: 'activate_devices' do
    post 'activate', on: :collection, action: :activate_devices, as: :activate_devices
  end
  scope controller: :schedule_courses, path: '/courses' do
    post 'schedule', action: :schedule_courses, as: :schedule_courses
  end
  scope path: '/pickups' do
    post 'track', to: 'track_pickups#track_pickups', as: :track_pickups
  end
  scope controller: :plan_agreements, path: '/agreements' do
    post 'plan', action: :plan_agreements, as: :plan_agreements
  end
  post '/balances/review', to: 'review_balances#review_balances', as: :review_balances
  scope path: '/trainings' do
    post 'reassign', to: 'reassign_trainings#reassign_trainings', as: :reassign_trainings
  end
  post '/facilities/plan', to: 'plan_facilities#plan_facilities', as: :plan_facilities
  post '/transfers/reserve', to: 'reserve_transfers#reserve_transfers', as: :reserve_transfers
  scope path: '/proposals' do
    post 'suspend', to: 'suspend_proposals#suspend_proposals', as: :suspend_proposals
  end
  match('/events/transfer', to: 'transfer_events#transfer_events', via: :post, as: :transfer_events)
  scope path: '/tours' do
    post 'resume', to: 'resume_tours#resume_tours', as: :resume_tours
  end
  match('/fulfillments/track', to: 'track_fulfillments#track_fulfillments', via: :post, as: :track_fulfillments)
  post '/projects/review', to: 'review_projects#review_projects', as: :review_projects
  scope path: '/receipts' do
    post 'review', to: 'review_receipts#review_receipts', as: :review_receipts
  end
  post '/packages/reserve', to: 'reserve_packages#reserve_packages', as: :reserve_packages
  scope path: '/portfolios' do
    post 'split', to: 'split_portfolios#split_portfolios', as: :split_portfolios
  end
  match('/fleets/resume/*id', to: 'resume_fleets#resume_fleets', via: :post, as: :resume_fleets, format: false)
  match('/clinics/prioritize', to: 'prioritize_clinics#prioritize_clinics', via: :post, as: :prioritize_clinics)
  scope controller: :cancel_loans, path: '/loans' do
    post 'cancel', action: :cancel_loans, as: :cancel_loans
  end
  scope controller: :schedule_grants, path: '/grants' do
    post 'schedule', action: :schedule_grants, as: :schedule_grants
  end
  scope path: '/reviews' do
    post 'close', to: 'close_reviews#close_reviews', as: :close_reviews
  end
  post '/dispatches/update', to: 'update_dispatches#update_dispatches', as: :update_dispatches
  match('/transfers/lock', to: 'lock_transfers#lock_transfers', via: :post, as: :lock_transfers)
  scope path: '/batches' do
    post 'extend', to: 'extend_batches#extend_batches', as: :extend_batches
  end
  resources :products, only: [], path: 'products', controller: 'estimate_products' do
    post 'estimate', on: :collection, action: :estimate_products, as: :estimate_products
  end
  scope controller: :hold_payments, path: '/payments' do
    post 'hold', action: :hold_payments, as: :hold_payments
  end
  scope path: '/tickets' do
    post 'rate', to: 'rate_tickets#rate_tickets', as: :rate_tickets
  end
  scope path: '/periods' do
    post 'summarize', to: 'summarize_periods#summarize_periods', as: :summarize_periods
  end
  scope controller: :pin_kits, path: '/kits' do
    post 'pin', action: :pin_kits, as: :pin_kits
  end
  scope path: '/departments' do
    post 'reserve', to: 'reserve_departments#reserve_departments', as: :reserve_departments
  end
  post '/drivers/review', to: 'review_drivers#review_drivers', as: :review_drivers
  scope path: '/forecasts' do
    post 'publish', to: 'publish_forecasts#publish_forecasts', as: :publish_forecasts
  end
  post '/loans/estimate', to: 'estimate_loans#estimate_loans', as: :estimate_loans
  post '/rosters/prioritize', to: 'prioritize_rosters#prioritize_rosters', as: :prioritize_rosters
  scope controller: :reschedule_surveys, path: '/surveys' do
    post 'reschedule', action: :reschedule_surveys, as: :reschedule_surveys
  end
  match('/trips/track', to: 'track_trips#track_trips', via: :post, as: :track_trips)
  resources :pickups, only: [], path: 'pickups', controller: 'tally_pickups' do
    post 'tally', on: :collection, action: :tally_pickups, as: :tally_pickups
  end
  resources :estimates, only: [], path: 'estimates', controller: 'reconcile_estimates' do
    post 'reconcile', on: :collection, action: :reconcile_estimates, as: :reconcile_estimates
  end
  scope controller: :submit_itineraries, path: '/itineraries' do
    post 'submit', action: :submit_itineraries, as: :submit_itineraries
  end
  match('/carriers/reassign', to: 'reassign_carriers#reassign_carriers', via: :post, as: :reassign_carriers)
  post '/carriers/reassign/draft', to: 'reassign_carriers#store_reassign_carriers', as: :store_reassign_carriers
  scope path: '/carriers' do
    post 'update', to: 'update_carriers#update_carriers', as: :update_carriers
  end
  scope path: '/customers' do
    post 'settle', to: 'settle_customers#settle_customers', as: :settle_customers
  end
  scope path: '/segments' do
    post 'update', to: 'update_segments#update_segments', as: :update_segments
  end
  resources :fleets, only: [], path: 'fleets', controller: 'restore_fleets' do
    post 'restore', on: :collection, action: :restore_fleets, as: :restore_fleets
  end
  post '/surveys/split', to: 'split_surveys#split_surveys', as: :split_surveys
  match('/promotions/reschedule', to: 'reschedule_promotions#reschedule_promotions', via: :post, as: :reschedule_promotions)
  scope path: '/programs' do
    post 'reconcile', to: 'reconcile_programs#reconcile_programs', as: :reconcile_programs
  end
  match('/projects/submit', to: 'submit_projects#submit_projects', via: :post, as: :submit_projects)
  match('/departments/prioritize', to: 'prioritize_departments#prioritize_departments', via: :post, as: :prioritize_departments)
  scope path: '/articles' do
    post 'finalize', to: 'finalize_articles#finalize_articles', as: :finalize_articles
  end
  scope path: '/surveys' do
    post 'submit', to: 'submit_surveys#submit_surveys', as: :submit_surveys
  end
  match('/listings/cancel', to: 'cancel_listings#cancel_listings', via: :post, as: :cancel_listings)
  scope controller: :update_lessons, path: '/lessons' do
    post 'update', action: :update_lessons, as: :update_lessons
  end
  post '/accounts/rate', to: 'rate_accounts#rate_accounts', as: :rate_accounts
  post '/accounts/rate/draft', to: 'rate_accounts#store_rate_accounts', as: :store_rate_accounts
  post '/proposals/duplicate', to: 'duplicate_proposals#duplicate_proposals', as: :duplicate_proposals
  scope path: '/proposals' do
    post 'split', to: 'split_proposals#split_proposals', as: :split_proposals
  end
  match('/contracts/confirm', to: 'confirm_contracts#confirm_contracts', via: :post, as: :confirm_contracts)
  scope controller: :assign_seasons, path: '/seasons' do
    post 'assign', action: :assign_seasons, as: :assign_seasons
  end
  match('/refunds/merge', to: 'merge_refunds#merge_refunds', via: :post, as: :merge_refunds)
  scope path: '/bids' do
    post 'pin', to: 'pin_bids#pin_bids', as: :pin_bids
  end
  match('/venues/publish', to: 'publish_venues#publish_venues', via: :post, as: :publish_venues)
  match('/tickets/duplicate', to: 'duplicate_tickets#duplicate_tickets', via: :post, as: :duplicate_tickets)
  resources :segments, only: [], path: 'segments', controller: 'confirm_segments' do
    post 'confirm', on: :collection, action: :confirm_segments, as: :confirm_segments
  end
  scope path: '/registrations' do
    post 'settle', to: 'settle_registrations#settle_registrations', as: :settle_registrations
  end
  scope path: '/clinics' do
    post 'summarize', to: 'summarize_clinics#summarize_clinics', as: :summarize_clinics
  end
  scope controller: :assign_customers, path: '/customers' do
    post 'assign', action: :assign_customers, as: :assign_customers
  end
  scope path: '/bids' do
    post 'reconcile', to: 'reconcile_bids#reconcile_bids', as: :reconcile_bids
  end
  resources :benefits, only: [], path: 'benefits', controller: 'resume_benefits' do
    post 'resume', on: :collection, action: :resume_benefits, as: :resume_benefits
  end
  scope controller: :review_estimates, path: '/estimates' do
    post 'review', action: :review_estimates, as: :review_estimates
  end
  post '/assets/reconcile', to: 'reconcile_assets#reconcile_assets', as: :reconcile_assets
  scope path: '/contracts' do
    post 'submit/*id', to: 'submit_contracts#submit_contracts', as: :submit_contracts, format: false
  end
  post '/warranties/prioritize', to: 'prioritize_warranties#prioritize_warranties', as: :prioritize_warranties
  post '/balances/lock', to: 'lock_balances#lock_balances', as: :lock_balances
  post '/pledges/reopen', to: 'reopen_pledges#reopen_pledges', as: :reopen_pledges
  post '/pledges/reopen/draft', to: 'reopen_pledges#store_reopen_pledges', as: :store_reopen_pledges
  post '/departments/pause', to: 'pause_departments#pause_departments', as: :pause_departments
  scope path: '/timesheets' do
    post 'lock', to: 'lock_timesheets#lock_timesheets', as: :lock_timesheets
  end
  resources :wishlists, only: [], path: 'wishlists', controller: 'finalize_wishlists' do
    post 'finalize/*id', on: :collection, action: :finalize_wishlists, as: :finalize_wishlists, format: false
  end
  match('/installments/rate', to: 'rate_installments#rate_installments', via: :post, as: :rate_installments)
  scope path: '/partners' do
    post 'show', to: 'show_partners#show_partners', as: :show_partners
  end
  scope path: '/milestones' do
    post 'plan', to: 'plan_milestones#plan_milestones', as: :plan_milestones
  end
  post '/customers/duplicate', to: 'duplicate_customers#duplicate_customers', as: :duplicate_customers
  scope controller: :hold_jobs, path: '/jobs' do
    post 'hold', action: :hold_jobs, as: :hold_jobs
  end
  match('/plans/activate', to: 'activate_plans#activate_plans', via: :post, as: :activate_plans)
  match('/drivers/reserve', to: 'reserve_drivers#reserve_drivers', via: :post, as: :reserve_drivers)
  scope controller: :restore_bids, path: '/bids' do
    post 'restore', action: :restore_bids, as: :restore_bids
  end
  post '/bids/restore/draft', to: 'restore_bids#store_restore_bids', as: :store_restore_bids
  scope path: '/stores' do
    post 'rate', to: 'rate_stores#rate_stores', as: :rate_stores
  end
  scope controller: :confirm_trips, path: '/trips' do
    post 'confirm', action: :confirm_trips, as: :confirm_trips
  end
  post '/events/archive/*id', to: 'archive_events#archive_events', as: :archive_events, format: false
  resources :estimates, only: [], path: 'estimates', controller: 'split_estimates' do
    post 'split', on: :collection, action: :split_estimates, as: :split_estimates
  end
  scope path: '/coupons' do
    post 'unlock', to: 'unlock_coupons#unlock_coupons', as: :unlock_coupons
  end
  match('/purchases/assign', to: 'assign_purchases#assign_purchases', via: :post, as: :assign_purchases)
  post '/timesheets/pin', to: 'pin_timesheets#pin_timesheets', as: :pin_timesheets
  post '/coupons/extend', to: 'extend_coupons#extend_coupons', as: :extend_coupons
  match('/seasons/schedule', to: 'schedule_seasons#schedule_seasons', via: :post, as: :schedule_seasons)
  post '/packages/activate', to: 'activate_packages#activate_packages', as: :activate_packages
  scope path: '/jobs' do
    post 'reassign', to: 'reassign_jobs#reassign_jobs', as: :reassign_jobs
  end
  scope controller: :review_warranties, path: '/warranties' do
    post 'review', action: :review_warranties, as: :review_warranties
  end
  scope controller: :close_assets, path: '/assets' do
    post 'close', action: :close_assets, as: :close_assets
  end
  resources :projects, only: [], path: 'projects', controller: 'duplicate_projects' do
    post 'duplicate', on: :collection, action: :duplicate_projects, as: :duplicate_projects
  end
  resources :portfolios, only: [], path: 'portfolios', controller: 'create_portfolios' do
    post 'create', on: :collection, action: :create_portfolios, as: :create_portfolios
  end
  post '/portfolios/create/draft', to: 'create_portfolios#store_create_portfolios', as: :store_create_portfolios
  scope path: '/departments' do
    post 'settle', to: 'settle_departments#settle_departments', as: :settle_departments
  end
  post '/invoices/update', to: 'update_invoices#update_invoices', as: :update_invoices
  post '/departments/reconcile', to: 'reconcile_departments#reconcile_departments', as: :reconcile_departments
  post '/departments/reconcile/draft', to: 'reconcile_departments#store_reconcile_departments', as: :store_reconcile_departments
  resources :leads, only: [], path: 'leads', controller: 'resume_leads' do
    post 'resume', on: :collection, action: :resume_leads, as: :resume_leads
  end
  post '/venues/finalize', to: 'finalize_venues#finalize_venues', as: :finalize_venues
  scope controller: :cancel_menus, path: '/menus' do
    post 'cancel', action: :cancel_menus, as: :cancel_menus
  end
  match('/units/close', to: 'close_units#close_units', via: :post, as: :close_units)
  scope controller: :settle_fulfillments, path: '/fulfillments' do
    post 'settle', action: :settle_fulfillments, as: :settle_fulfillments
  end
  scope path: '/kits' do
    post 'extend', to: 'extend_kits#extend_kits', as: :extend_kits
  end
  scope path: '/kits' do
    post 'cancel', to: 'cancel_kits#cancel_kits', as: :cancel_kits
  end
  scope controller: :detail_listings, path: '/listings' do
    post 'detail', action: :detail_listings, as: :detail_listings
  end
  resources :parcels, only: [], path: 'parcels', controller: 'list_parcels' do
    post 'list', on: :collection, action: :list_parcels, as: :list_parcels
  end
  resources :milestones, only: [], path: 'milestones', controller: 'restore_milestones' do
    post 'restore', on: :collection, action: :restore_milestones, as: :restore_milestones
  end
  scope controller: :assign_shipments, path: '/shipments' do
    post 'assign', action: :assign_shipments, as: :assign_shipments
  end
  post '/coupons/resume', to: 'resume_coupons#resume_coupons', as: :resume_coupons
  post '/grants/unlock', to: 'unlock_grants#unlock_grants', as: :unlock_grants
  post '/articles/reconcile', to: 'reconcile_articles#reconcile_articles', as: :reconcile_articles
  resources :credits, only: [], path: 'credits', controller: 'settle_credits' do
    post 'settle', on: :collection, action: :settle_credits, as: :settle_credits
  end
  match('/milestones/batch', to: 'batch_milestones#batch_milestones', via: :post, as: :batch_milestones)
  match('/refunds/suspend/*id', to: 'suspend_refunds#suspend_refunds', via: :post, as: :suspend_refunds, format: false)
  resources :purchases, only: [], path: 'purchases', controller: 'reschedule_purchases' do
    post 'reschedule', on: :collection, action: :reschedule_purchases, as: :reschedule_purchases
  end
  match('/terms/detail', to: 'detail_terms#detail_terms', via: :post, as: :detail_terms)
  scope path: '/vehicles' do
    post 'extend', to: 'extend_vehicles#extend_vehicles', as: :extend_vehicles
  end
  scope path: '/fulfillments' do
    post 'pause', to: 'pause_fulfillments#pause_fulfillments', as: :pause_fulfillments
  end
  resources :leases, only: [], path: 'leases', controller: 'schedule_leases' do
    post 'schedule', on: :collection, action: :schedule_leases, as: :schedule_leases
  end
  scope path: '/deposits' do
    post 'activate', to: 'activate_deposits#activate_deposits', as: :activate_deposits
  end
  scope path: '/lots' do
    post 'summarize', to: 'summarize_lots#summarize_lots', as: :summarize_lots
  end
  scope path: '/trainings' do
    post 'cancel', to: 'cancel_trainings#cancel_trainings', as: :cancel_trainings
  end
  post '/terms/update', to: 'update_terms#update_terms', as: :update_terms
  scope path: '/tenants' do
    post 'lock', to: 'lock_tenants#lock_tenants', as: :lock_tenants
  end
  scope controller: :duplicate_discounts, path: '/discounts' do
    post 'duplicate', action: :duplicate_discounts, as: :duplicate_discounts
  end
  match('/events/tally', to: 'tally_events#tally_events', via: :post, as: :tally_events)
  scope controller: :rate_seasons, path: '/seasons' do
    post 'rate', action: :rate_seasons, as: :rate_seasons
  end
  post '/addresses/assign', to: 'assign_addresses#assign_addresses', as: :assign_addresses
  scope controller: :hold_agreements, path: '/agreements' do
    post 'hold', action: :hold_agreements, as: :hold_agreements
  end
  post '/agreements/hold/draft', to: 'hold_agreements#store_hold_agreements', as: :store_hold_agreements
  scope controller: :reschedule_periods, path: '/periods' do
    post 'reschedule', action: :reschedule_periods, as: :reschedule_periods
  end
  post '/deliveries/lock', to: 'lock_deliveries#lock_deliveries', as: :lock_deliveries
  scope controller: :list_agreements, path: '/agreements' do
    post 'list', action: :list_agreements, as: :list_agreements
  end
  scope path: '/deliveries' do
    post 'notify', to: 'notify_deliveries#notify_deliveries', as: :notify_deliveries
  end
  resources :carts, only: [], path: 'carts', controller: 'reopen_carts' do
    post 'reopen', on: :collection, action: :reopen_carts, as: :reopen_carts
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'restore_vouchers' do
    post 'restore', on: :collection, action: :restore_vouchers, as: :restore_vouchers
  end
  resources :menus, only: [], path: 'menus', controller: 'lock_menus' do
    post 'lock', on: :collection, action: :lock_menus, as: :lock_menus
  end
  scope controller: :track_menus, path: '/menus' do
    post 'track/*id', action: :track_menus, as: :track_menus, format: false
  end
  resources :teams, only: [], path: 'teams', controller: 'unlock_teams' do
    post 'unlock', on: :collection, action: :unlock_teams, as: :unlock_teams
  end
  resources :events, only: [], path: 'events', controller: 'reschedule_events' do
    post 'reschedule', on: :collection, action: :reschedule_events, as: :reschedule_events
  end
  post '/partners/resume', to: 'resume_partners#resume_partners', as: :resume_partners
  scope path: '/workorders' do
    post 'submit', to: 'submit_workorders#submit_workorders', as: :submit_workorders
  end
  post '/vehicles/unlock', to: 'unlock_vehicles#unlock_vehicles', as: :unlock_vehicles
  scope controller: :extend_periods, path: '/periods' do
    post 'extend', action: :extend_periods, as: :extend_periods
  end
  scope path: '/locations' do
    post 'assign', to: 'assign_locations#assign_locations', as: :assign_locations
  end
  post '/vendors/settle', to: 'settle_vendors#settle_vendors', as: :settle_vendors
  post '/rewards/track', to: 'track_rewards#track_rewards', as: :track_rewards
  post '/tours/activate', to: 'activate_tours#activate_tours', as: :activate_tours
  resources :addresses, only: [], path: 'addresses', controller: 'prioritize_addresses' do
    post 'prioritize', on: :collection, action: :prioritize_addresses, as: :prioritize_addresses
  end
  resources :projects, only: [], path: 'projects', controller: 'restore_projects' do
    post 'restore', on: :collection, action: :restore_projects, as: :restore_projects
  end
  match('/credits/reopen', to: 'reopen_credits#reopen_credits', via: :post, as: :reopen_credits)
  resources :dispatches, only: [], path: 'dispatches', controller: 'merge_dispatches' do
    post 'merge', on: :collection, action: :merge_dispatches, as: :merge_dispatches
  end
  post '/claims/estimate', to: 'estimate_claims#estimate_claims', as: :estimate_claims
  match('/expenses/lock', to: 'lock_expenses#lock_expenses', via: :post, as: :lock_expenses)
  resources :stores, only: [], path: 'stores', controller: 'estimate_stores' do
    post 'estimate', on: :collection, action: :estimate_stores, as: :estimate_stores
  end
  scope path: '/drivers' do
    post 'update', to: 'update_drivers#update_drivers', as: :update_drivers
  end
  match('/stores/reopen', to: 'reopen_stores#reopen_stores', via: :post, as: :reopen_stores)
  scope path: '/programs' do
    post 'extend', to: 'extend_programs#extend_programs', as: :extend_programs
  end
  resources :appointments, only: [], path: 'appointments', controller: 'batch_appointments' do
    post 'batch', on: :collection, action: :batch_appointments, as: :batch_appointments
  end
  scope path: '/programs' do
    post 'create/*id', to: 'create_programs#create_programs', as: :create_programs, format: false
  end
  post '/courses/hold', to: 'hold_courses#hold_courses', as: :hold_courses
  scope controller: :create_patients, path: '/patients' do
    post 'create', action: :create_patients, as: :create_patients
  end
  scope path: '/bids' do
    post 'merge/*id', to: 'merge_bids#merge_bids', as: :merge_bids, format: false
  end
  scope path: '/orders' do
    post 'update', to: 'update_orders#update_orders', as: :update_orders
  end
  resources :invoices, only: [], path: 'invoices', controller: 'batch_invoices' do
    post 'batch', on: :collection, action: :batch_invoices, as: :batch_invoices
  end
  scope controller: :schedule_accounts, path: '/accounts' do
    post 'schedule', action: :schedule_accounts, as: :schedule_accounts
  end
  match('/registrations/assign', to: 'assign_registrations#assign_registrations', via: :post, as: :assign_registrations)
  resources :tickets, only: [], path: 'tickets', controller: 'restore_tickets' do
    post 'restore', on: :collection, action: :restore_tickets, as: :restore_tickets
  end
  scope path: '/registrations' do
    post 'pause', to: 'pause_registrations#pause_registrations', as: :pause_registrations
  end
  post '/registrations/pause/draft', to: 'pause_registrations#store_pause_registrations', as: :store_pause_registrations
  match('/claims/approve', to: 'approve_claims#approve_claims', via: :post, as: :approve_claims)
  scope path: '/allocations' do
    post 'create', to: 'create_allocations#create_allocations', as: :create_allocations
  end
  post '/subscriptions/confirm', to: 'confirm_subscriptions#confirm_subscriptions', as: :confirm_subscriptions
  post '/devices/create', to: 'create_devices#create_devices', as: :create_devices
  post '/devices/create/draft', to: 'create_devices#store_create_devices', as: :store_create_devices
  scope path: '/projects' do
    post 'unlock', to: 'unlock_projects#unlock_projects', as: :unlock_projects
  end
  scope controller: :prioritize_ratings, path: '/ratings' do
    post 'prioritize', action: :prioritize_ratings, as: :prioritize_ratings
  end
  scope path: '/periods' do
    post 'lock', to: 'lock_periods#lock_periods', as: :lock_periods
  end
  resources :kits, only: [], path: 'kits', controller: 'publish_kits' do
    post 'publish', on: :collection, action: :publish_kits, as: :publish_kits
  end
  post '/kits/publish/draft', to: 'publish_kits#store_publish_kits', as: :store_publish_kits
  post '/patients/settle', to: 'settle_patients#settle_patients', as: :settle_patients
  match('/warehouses/reopen', to: 'reopen_warehouses#reopen_warehouses', via: :post, as: :reopen_warehouses)
  scope controller: :restore_departments, path: '/departments' do
    post 'restore', action: :restore_departments, as: :restore_departments
  end
  scope controller: :reschedule_claims, path: '/claims' do
    post 'reschedule', action: :reschedule_claims, as: :reschedule_claims
  end
  post '/trips/pin', to: 'pin_trips#pin_trips', as: :pin_trips
  scope path: '/units' do
    post 'schedule', to: 'schedule_units#schedule_units', as: :schedule_units
  end
  scope path: '/rewards' do
    post 'reserve', to: 'reserve_rewards#reserve_rewards', as: :reserve_rewards
  end
  scope controller: :suspend_packages, path: '/packages' do
    post 'suspend', action: :suspend_packages, as: :suspend_packages
  end
  scope path: '/reviews' do
    post 'schedule', to: 'schedule_reviews#schedule_reviews', as: :schedule_reviews
  end
  post '/shipments/rank', to: 'rank_shipments#rank_shipments', as: :rank_shipments
  post '/leases/merge', to: 'merge_leases#merge_leases', as: :merge_leases
  post '/kits/resume', to: 'resume_kits#resume_kits', as: :resume_kits
  scope path: '/partners' do
    post 'close', to: 'close_partners#close_partners', as: :close_partners
  end
  post '/expenses/notify', to: 'notify_expenses#notify_expenses', as: :notify_expenses
  post '/positions/reassign', to: 'reassign_positions#reassign_positions', as: :reassign_positions
  post '/positions/reassign/draft', to: 'reassign_positions#store_reassign_positions', as: :store_reassign_positions
  resources :categories, only: [], path: 'categories', controller: 'reopen_categories' do
    post 'reopen', on: :collection, action: :reopen_categories, as: :reopen_categories
  end
  post '/packages/hold', to: 'hold_packages#hold_packages', as: :hold_packages
  resources :contacts, only: [], path: 'contacts', controller: 'confirm_contacts' do
    post 'confirm', on: :collection, action: :confirm_contacts, as: :confirm_contacts
  end
  scope path: '/shifts' do
    post 'restore', to: 'restore_shifts#restore_shifts', as: :restore_shifts
  end
  match('/contacts/transfer', to: 'transfer_contacts#transfer_contacts', via: :post, as: :transfer_contacts)
  post '/courses/create', to: 'create_courses#create_courses', as: :create_courses
  post '/benefits/restore', to: 'restore_benefits#restore_benefits', as: :restore_benefits
  scope path: '/appointments' do
    post 'reopen/*id', to: 'reopen_appointments#reopen_appointments', as: :reopen_appointments, format: false
  end
  scope path: '/programs' do
    post 'archive', to: 'archive_programs#archive_programs', as: :archive_programs
  end
  post '/positions/resume', to: 'resume_positions#resume_positions', as: :resume_positions
  scope path: '/tenants' do
    post 'price', to: 'price_tenants#price_tenants', as: :price_tenants
  end
  resources :plans, only: [], path: 'plans', controller: 'approve_plans' do
    post 'approve', on: :collection, action: :approve_plans, as: :approve_plans
  end
  scope path: '/positions' do
    post 'track', to: 'track_positions#track_positions', as: :track_positions
  end
  match('/vouchers/reopen', to: 'reopen_vouchers#reopen_vouchers', via: :post, as: :reopen_vouchers)
  post '/vouchers/reopen/draft', to: 'reopen_vouchers#store_reopen_vouchers', as: :store_reopen_vouchers
  post '/portfolios/archive', to: 'archive_portfolios#archive_portfolios', as: :archive_portfolios
  post '/portfolios/archive/draft', to: 'archive_portfolios#store_archive_portfolios', as: :store_archive_portfolios
  match('/rentals/duplicate', to: 'duplicate_rentals#duplicate_rentals', via: :post, as: :duplicate_rentals)
  match('/badges/list', to: 'list_badges#list_badges', via: :post, as: :list_badges)
  post '/discounts/reassign', to: 'reassign_discounts#reassign_discounts', as: :reassign_discounts
  match('/shifts/price', to: 'price_shifts#price_shifts', via: :post, as: :price_shifts)
  scope path: '/receipts' do
    post 'finalize/*id', to: 'finalize_receipts#finalize_receipts', as: :finalize_receipts, format: false
  end
  post '/vehicles/reserve/*id', to: 'reserve_vehicles#reserve_vehicles', as: :reserve_vehicles, format: false
  post '/guests/tally', to: 'tally_guests#tally_guests', as: :tally_guests
  post '/expenses/estimate', to: 'estimate_expenses#estimate_expenses', as: :estimate_expenses
  scope controller: :archive_vouchers, path: '/vouchers' do
    post 'archive', action: :archive_vouchers, as: :archive_vouchers
  end
  post '/wishlists/submit', to: 'submit_wishlists#submit_wishlists', as: :submit_wishlists
  scope controller: :hold_grants, path: '/grants' do
    post 'hold', action: :hold_grants, as: :hold_grants
  end
  resources :donations, only: [], path: 'donations', controller: 'duplicate_donations' do
    post 'duplicate', on: :collection, action: :duplicate_donations, as: :duplicate_donations
  end
  match('/seasons/track', to: 'track_seasons#track_seasons', via: :post, as: :track_seasons)
  scope path: '/tours' do
    post 'tally', to: 'tally_tours#tally_tours', as: :tally_tours
  end
  scope path: '/packages' do
    post 'finalize', to: 'finalize_packages#finalize_packages', as: :finalize_packages
  end
  resources :branches, only: [], path: 'branches', controller: 'lock_branches' do
    post 'lock', on: :collection, action: :lock_branches, as: :lock_branches
  end
  resources :discounts, only: [], path: 'discounts', controller: 'tally_discounts' do
    post 'tally', on: :collection, action: :tally_discounts, as: :tally_discounts
  end
  match('/leads/transfer', to: 'transfer_leads#transfer_leads', via: :post, as: :transfer_leads)
  resources :coupons, only: [], path: 'coupons', controller: 'schedule_coupons' do
    post 'schedule', on: :collection, action: :schedule_coupons, as: :schedule_coupons
  end
  match('/positions/show', to: 'show_positions#show_positions', via: :post, as: :show_positions)
  resources :estimates, only: [], path: 'estimates', controller: 'update_estimates' do
    post 'update', on: :collection, action: :update_estimates, as: :update_estimates
  end
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'hold_subscriptions' do
    post 'hold', on: :collection, action: :hold_subscriptions, as: :hold_subscriptions
  end
  post '/subscriptions/hold/draft', to: 'hold_subscriptions#store_hold_subscriptions', as: :store_hold_subscriptions
  match('/registrations/tally', to: 'tally_registrations#tally_registrations', via: :post, as: :tally_registrations)
  post '/refunds/hold', to: 'hold_refunds#hold_refunds', as: :hold_refunds
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'schedule_fulfillments' do
    post 'schedule', on: :collection, action: :schedule_fulfillments, as: :schedule_fulfillments
  end
  post '/campaigns/review', to: 'review_campaigns#review_campaigns', as: :review_campaigns
  match('/inspections/pause', to: 'pause_inspections#pause_inspections', via: :post, as: :pause_inspections)
  scope controller: :submit_listings, path: '/listings' do
    post 'submit', action: :submit_listings, as: :submit_listings
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'unlock_enrollments' do
    post 'unlock', on: :collection, action: :unlock_enrollments, as: :unlock_enrollments
  end
  post '/registrations/rank', to: 'rank_registrations#rank_registrations', as: :rank_registrations
  scope controller: :extend_locations, path: '/locations' do
    post 'extend', action: :extend_locations, as: :extend_locations
  end
  post '/transfers/rate', to: 'rate_transfers#rate_transfers', as: :rate_transfers
  scope path: '/carts' do
    post 'transfer/*id', to: 'transfer_carts#transfer_carts', as: :transfer_carts, format: false
  end
  match('/rentals/reopen/*id', to: 'reopen_rentals#reopen_rentals', via: :post, as: :reopen_rentals, format: false)
  scope path: '/devices' do
    post 'duplicate', to: 'duplicate_devices#duplicate_devices', as: :duplicate_devices
  end
  post '/campaigns/restore', to: 'restore_campaigns#restore_campaigns', as: :restore_campaigns
  resources :tickets, only: [], path: 'tickets', controller: 'publish_tickets' do
    post 'publish', on: :collection, action: :publish_tickets, as: :publish_tickets
  end
  post '/rewards/prioritize', to: 'prioritize_rewards#prioritize_rewards', as: :prioritize_rewards
  post '/deliveries/review', to: 'review_deliveries#review_deliveries', as: :review_deliveries
  resources :listings, only: [], path: 'listings', controller: 'review_listings' do
    post 'review', on: :collection, action: :review_listings, as: :review_listings
  end
  post '/expenses/pause', to: 'pause_expenses#pause_expenses', as: :pause_expenses
  post '/rosters/confirm', to: 'confirm_rosters#confirm_rosters', as: :confirm_rosters
  post '/kits/reopen', to: 'reopen_kits#reopen_kits', as: :reopen_kits
  post '/contacts/extend', to: 'extend_contacts#extend_contacts', as: :extend_contacts
  post '/parcels/archive', to: 'archive_parcels#archive_parcels', as: :archive_parcels
  post '/deposits/cancel', to: 'cancel_deposits#cancel_deposits', as: :cancel_deposits
  post '/lots/confirm/*id', to: 'confirm_lots#confirm_lots', as: :confirm_lots, format: false
  scope controller: :transfer_credits, path: '/credits' do
    post 'transfer', action: :transfer_credits, as: :transfer_credits
  end
  post '/workorders/rate', to: 'rate_workorders#rate_workorders', as: :rate_workorders
  scope path: '/orders' do
    post 'merge', to: 'merge_orders#merge_orders', as: :merge_orders
  end
  resources :purchases, only: [], path: 'purchases', controller: 'detail_purchases' do
    post 'detail', on: :collection, action: :detail_purchases, as: :detail_purchases
  end
  match('/contracts/finalize', to: 'finalize_contracts#finalize_contracts', via: :post, as: :finalize_contracts)
  match('/tenants/reassign', to: 'reassign_tenants#reassign_tenants', via: :post, as: :reassign_tenants)
  resources :suppliers, only: [], path: 'suppliers', controller: 'price_suppliers' do
    post 'price', on: :collection, action: :price_suppliers, as: :price_suppliers
  end
  match('/carts/hold', to: 'hold_carts#hold_carts', via: :post, as: :hold_carts)
  post '/grants/show', to: 'show_grants#show_grants', as: :show_grants
  scope path: '/reviews' do
    post 'transfer', to: 'transfer_reviews#transfer_reviews', as: :transfer_reviews
  end
  resources :portfolios, only: [], path: 'portfolios', controller: 'summarize_portfolios' do
    post 'summarize', on: :collection, action: :summarize_portfolios, as: :summarize_portfolios
  end
  post '/shifts/merge', to: 'merge_shifts#merge_shifts', as: :merge_shifts
  post '/locations/reopen', to: 'reopen_locations#reopen_locations', as: :reopen_locations
  resources :departments, only: [], path: 'departments', controller: 'transfer_departments' do
    post 'transfer/*id', on: :collection, action: :transfer_departments, as: :transfer_departments, format: false
  end
  post '/drivers/rate', to: 'rate_drivers#rate_drivers', as: :rate_drivers
  post '/surveys/update', to: 'update_surveys#update_surveys', as: :update_surveys
  scope controller: :reassign_shifts, path: '/shifts' do
    post 'reassign', action: :reassign_shifts, as: :reassign_shifts
  end
  scope path: '/leads' do
    post 'update', to: 'update_leads#update_leads', as: :update_leads
  end
  scope controller: :publish_balances, path: '/balances' do
    post 'publish/*id', action: :publish_balances, as: :publish_balances, format: false
  end
  resources :vendors, only: [], path: 'vendors', controller: 'track_vendors' do
    post 'track', on: :collection, action: :track_vendors, as: :track_vendors
  end
  post '/periods/review', to: 'review_periods#review_periods', as: :review_periods
  resources :transfers, only: [], path: 'transfers', controller: 'resume_transfers' do
    post 'resume', on: :collection, action: :resume_transfers, as: :resume_transfers
  end
  scope controller: :reopen_refunds, path: '/refunds' do
    post 'reopen', action: :reopen_refunds, as: :reopen_refunds
  end
  post '/appointments/rate', to: 'rate_appointments#rate_appointments', as: :rate_appointments
  resources :pledges, only: [], path: 'pledges', controller: 'resume_pledges' do
    post 'resume', on: :collection, action: :resume_pledges, as: :resume_pledges
  end
  resources :parcels, only: [], path: 'parcels', controller: 'summarize_parcels' do
    post 'summarize', on: :collection, action: :summarize_parcels, as: :summarize_parcels
  end
  scope path: '/reviews' do
    post 'reconcile', to: 'reconcile_reviews#reconcile_reviews', as: :reconcile_reviews
  end
  post '/reviews/reconcile/draft', to: 'reconcile_reviews#store_reconcile_reviews', as: :store_reconcile_reviews
  scope controller: :batch_donations, path: '/donations' do
    post 'batch', action: :batch_donations, as: :batch_donations
  end
  resources :campaigns, only: [], path: 'campaigns', controller: 'publish_campaigns' do
    post 'publish', on: :collection, action: :publish_campaigns, as: :publish_campaigns
  end
  post '/projects/schedule', to: 'schedule_projects#schedule_projects', as: :schedule_projects
  scope controller: :split_expenses, path: '/expenses' do
    post 'split', action: :split_expenses, as: :split_expenses
  end
  scope path: '/kits' do
    post 'schedule', to: 'schedule_kits#schedule_kits', as: :schedule_kits
  end
  match('/lessons/pin', to: 'pin_lessons#pin_lessons', via: :post, as: :pin_lessons)
  post '/stores/update', to: 'update_stores#update_stores', as: :update_stores
  post '/agreements/unlock', to: 'unlock_agreements#unlock_agreements', as: :unlock_agreements
  scope controller: :reschedule_visits, path: '/visits' do
    post 'reschedule', action: :reschedule_visits, as: :reschedule_visits
  end
  scope controller: :schedule_timesheets, path: '/timesheets' do
    post 'schedule', action: :schedule_timesheets, as: :schedule_timesheets
  end
  post '/tickets/archive', to: 'archive_tickets#archive_tickets', as: :archive_tickets
  post '/deposits/update', to: 'update_deposits#update_deposits', as: :update_deposits
  post '/parcels/schedule', to: 'schedule_parcels#schedule_parcels', as: :schedule_parcels
  post '/payouts/pin', to: 'pin_payouts#pin_payouts', as: :pin_payouts
  post '/drivers/merge', to: 'merge_drivers#merge_drivers', as: :merge_drivers
  scope controller: :archive_periods, path: '/periods' do
    post 'archive', action: :archive_periods, as: :archive_periods
  end
  post '/payments/show', to: 'show_payments#show_payments', as: :show_payments
  resources :tasks, only: [], path: 'tasks', controller: 'rate_tasks' do
    post 'rate', on: :collection, action: :rate_tasks, as: :rate_tasks
  end
  scope path: '/prices' do
    post 'finalize', to: 'finalize_prices#finalize_prices', as: :finalize_prices
  end
  scope path: '/leases' do
    post 'confirm', to: 'confirm_leases#confirm_leases', as: :confirm_leases
  end
  match('/rentals/reconcile', to: 'reconcile_rentals#reconcile_rentals', via: :post, as: :reconcile_rentals)
  resources :leads, only: [], path: 'leads', controller: 'price_leads' do
    post 'price', on: :collection, action: :price_leads, as: :price_leads
  end
  post '/installments/archive', to: 'archive_installments#archive_installments', as: :archive_installments
  resources :badges, only: [], path: 'badges', controller: 'close_badges' do
    post 'close', on: :collection, action: :close_badges, as: :close_badges
  end
  scope path: '/tenants' do
    post 'assign', to: 'assign_tenants#assign_tenants', as: :assign_tenants
  end
  post '/portfolios/tally', to: 'tally_portfolios#tally_portfolios', as: :tally_portfolios
  post '/channels/suspend', to: 'suspend_channels#suspend_channels', as: :suspend_channels
  scope path: '/portfolios' do
    post 'duplicate', to: 'duplicate_portfolios#duplicate_portfolios', as: :duplicate_portfolios
  end
  scope controller: :hold_dispatches, path: '/dispatches' do
    post 'hold/*id', action: :hold_dispatches, as: :hold_dispatches, format: false
  end
  resources :installments, only: [], path: 'installments', controller: 'extend_installments' do
    post 'extend', on: :collection, action: :extend_installments, as: :extend_installments
  end
  post '/plans/transfer', to: 'transfer_plans#transfer_plans', as: :transfer_plans
  scope controller: :reopen_subscriptions, path: '/subscriptions' do
    post 'reopen', action: :reopen_subscriptions, as: :reopen_subscriptions
  end
  scope controller: :tally_agreements, path: '/agreements' do
    post 'tally', action: :tally_agreements, as: :tally_agreements
  end
  scope controller: :activate_channels, path: '/channels' do
    post 'activate', action: :activate_channels, as: :activate_channels
  end
  post '/channels/activate/draft', to: 'activate_channels#store_activate_channels', as: :store_activate_channels
  match('/warranties/update', to: 'update_warranties#update_warranties', via: :post, as: :update_warranties)
  post '/terms/close', to: 'close_terms#close_terms', as: :close_terms
  resources :locations, only: [], path: 'locations', controller: 'estimate_locations' do
    post 'estimate/*id', on: :collection, action: :estimate_locations, as: :estimate_locations, format: false
  end
  scope path: '/units' do
    post 'unlock', to: 'unlock_units#unlock_units', as: :unlock_units
  end
  resources :plans, only: [], path: 'plans', controller: 'reassign_plans' do
    post 'reassign', on: :collection, action: :reassign_plans, as: :reassign_plans
  end
  post '/enrollments/create', to: 'create_enrollments#create_enrollments', as: :create_enrollments
  scope controller: :reopen_orders, path: '/orders' do
    post 'reopen', action: :reopen_orders, as: :reopen_orders
  end
  match('/grants/duplicate', to: 'duplicate_grants#duplicate_grants', via: :post, as: :duplicate_grants)
  match('/tasks/update', to: 'update_tasks#update_tasks', via: :post, as: :update_tasks)
  scope path: '/branches' do
    post 'detail', to: 'detail_branches#detail_branches', as: :detail_branches
  end
  resources :programs, only: [], path: 'programs', controller: 'tally_programs' do
    post 'tally', on: :collection, action: :tally_programs, as: :tally_programs
  end
  scope path: '/tickets' do
    post 'lock', to: 'lock_tickets#lock_tickets', as: :lock_tickets
  end
  scope path: '/registrations' do
    post 'restore', to: 'restore_registrations#restore_registrations', as: :restore_registrations
  end
  post '/registrations/restore/draft', to: 'restore_registrations#store_restore_registrations', as: :store_restore_registrations
  resources :appointments, only: [], path: 'appointments', controller: 'resume_appointments' do
    post 'resume', on: :collection, action: :resume_appointments, as: :resume_appointments
  end
  resources :rewards, only: [], path: 'rewards', controller: 'archive_rewards' do
    post 'archive/*id', on: :collection, action: :archive_rewards, as: :archive_rewards, format: false
  end
  scope controller: :archive_drivers, path: '/drivers' do
    post 'archive', action: :archive_drivers, as: :archive_drivers
  end
  scope path: '/segments' do
    post 'notify', to: 'notify_segments#notify_segments', as: :notify_segments
  end
  scope path: '/timesheets' do
    post 'settle', to: 'settle_timesheets#settle_timesheets', as: :settle_timesheets
  end
  post '/courses/detail', to: 'detail_courses#detail_courses', as: :detail_courses
  scope path: '/tasks' do
    post 'activate', to: 'activate_tasks#activate_tasks', as: :activate_tasks
  end
  scope path: '/seasons' do
    post 'activate', to: 'activate_seasons#activate_seasons', as: :activate_seasons
  end
  scope path: '/warehouses' do
    post 'unlock', to: 'unlock_warehouses#unlock_warehouses', as: :unlock_warehouses
  end
  scope controller: :assign_credits, path: '/credits' do
    post 'assign', action: :assign_credits, as: :assign_credits
  end
  post '/inspections/hold', to: 'hold_inspections#hold_inspections', as: :hold_inspections
  scope path: '/invoices' do
    post 'hold', to: 'hold_invoices#hold_invoices', as: :hold_invoices
  end
  resources :plans, only: [], path: 'plans', controller: 'submit_plans' do
    post 'submit', on: :collection, action: :submit_plans, as: :submit_plans
  end
  scope path: '/refunds' do
    post 'rank', to: 'rank_refunds#rank_refunds', as: :rank_refunds
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'submit_suppliers' do
    post 'submit', on: :collection, action: :submit_suppliers, as: :submit_suppliers
  end
  scope path: '/credits' do
    post 'submit/*id', to: 'submit_credits#submit_credits', as: :submit_credits, format: false
  end
  resources :claims, only: [], path: 'claims', controller: 'batch_claims' do
    post 'batch', on: :collection, action: :batch_claims, as: :batch_claims
  end
  match('/carriers/transfer', to: 'transfer_carriers#transfer_carriers', via: :post, as: :transfer_carriers)
  scope path: '/products' do
    post 'extend', to: 'extend_products#extend_products', as: :extend_products
  end
  post '/venues/pin', to: 'pin_venues#pin_venues', as: :pin_venues
  scope path: '/assets' do
    post 'tally', to: 'tally_assets#tally_assets', as: :tally_assets
  end
  post '/milestones/price', to: 'price_milestones#price_milestones', as: :price_milestones
  post '/deposits/batch', to: 'batch_deposits#batch_deposits', as: :batch_deposits
  match('/leads/create', to: 'create_leads#create_leads', via: :post, as: :create_leads)
  match('/articles/resume/*id', to: 'resume_articles#resume_articles', via: :post, as: :resume_articles, format: false)
  resources :installments, only: [], path: 'installments', controller: 'list_installments' do
    post 'list', on: :collection, action: :list_installments, as: :list_installments
  end
  post '/menus/approve', to: 'approve_menus#approve_menus', as: :approve_menus
  resources :portfolios, only: [], path: 'portfolios', controller: 'detail_portfolios' do
    post 'detail', on: :collection, action: :detail_portfolios, as: :detail_portfolios
  end
  scope path: '/inspections' do
    post 'approve', to: 'approve_inspections#approve_inspections', as: :approve_inspections
  end
  resources :customers, only: [], path: 'customers', controller: 'extend_customers' do
    post 'extend/*id', on: :collection, action: :extend_customers, as: :extend_customers, format: false
  end
  post '/workorders/reserve/*id', to: 'reserve_workorders#reserve_workorders', as: :reserve_workorders, format: false
  scope path: '/plans' do
    post 'plan', to: 'plan_plans#plan_plans', as: :plan_plans
  end
  post '/plans/plan/draft', to: 'plan_plans#store_plan_plans', as: :store_plan_plans
  match('/agreements/reconcile', to: 'reconcile_agreements#reconcile_agreements', via: :post, as: :reconcile_agreements)
  match('/itineraries/reopen', to: 'reopen_itineraries#reopen_itineraries', via: :post, as: :reopen_itineraries)
  resources :facilities, only: [], path: 'facilities', controller: 'unlock_facilities' do
    post 'unlock', on: :collection, action: :unlock_facilities, as: :unlock_facilities
  end
  match('/transfers/rank', to: 'rank_transfers#rank_transfers', via: :post, as: :rank_transfers)
  scope path: '/customers' do
    post 'resume', to: 'resume_customers#resume_customers', as: :resume_customers
  end
  scope path: '/contracts' do
    post 'estimate', to: 'estimate_contracts#estimate_contracts', as: :estimate_contracts
  end
  resources :stores, only: [], path: 'stores', controller: 'reconcile_stores' do
    post 'reconcile', on: :collection, action: :reconcile_stores, as: :reconcile_stores
  end
  scope path: '/carts' do
    post 'reconcile', to: 'reconcile_carts#reconcile_carts', as: :reconcile_carts
  end
  resources :donations, only: [], path: 'donations', controller: 'lock_donations' do
    post 'lock', on: :collection, action: :lock_donations, as: :lock_donations
  end
  post '/donations/lock/draft', to: 'lock_donations#store_lock_donations', as: :store_lock_donations
  match('/positions/cancel', to: 'cancel_positions#cancel_positions', via: :post, as: :cancel_positions)
  post '/warehouses/summarize', to: 'summarize_warehouses#summarize_warehouses', as: :summarize_warehouses
  resources :positions, only: [], path: 'positions', controller: 'restore_positions' do
    post 'restore', on: :collection, action: :restore_positions, as: :restore_positions
  end
  scope controller: :create_bids, path: '/bids' do
    post 'create', action: :create_bids, as: :create_bids
  end
  post '/subscriptions/reconcile', to: 'reconcile_subscriptions#reconcile_subscriptions', as: :reconcile_subscriptions
  scope path: '/listings' do
    post 'pin', to: 'pin_listings#pin_listings', as: :pin_listings
  end
  scope controller: :publish_periods, path: '/periods' do
    post 'publish', action: :publish_periods, as: :publish_periods
  end
  post '/periods/publish/draft', to: 'publish_periods#store_publish_periods', as: :store_publish_periods
  post '/tickets/summarize', to: 'summarize_tickets#summarize_tickets', as: :summarize_tickets
  post '/suppliers/approve', to: 'approve_suppliers#approve_suppliers', as: :approve_suppliers
  post '/subscriptions/summarize', to: 'summarize_subscriptions#summarize_subscriptions', as: :summarize_subscriptions
  scope path: '/periods' do
    post 'transfer', to: 'transfer_periods#transfer_periods', as: :transfer_periods
  end
  match('/milestones/rank', to: 'rank_milestones#rank_milestones', via: :post, as: :rank_milestones)
  scope path: '/installments' do
    post 'lock', to: 'lock_installments#lock_installments', as: :lock_installments
  end
  match('/pickups/reconcile', to: 'reconcile_pickups#reconcile_pickups', via: :post, as: :reconcile_pickups)
  scope path: '/fleets' do
    post 'close', to: 'close_fleets#close_fleets', as: :close_fleets
  end
  scope path: '/lessons' do
    post 'assign', to: 'assign_lessons#assign_lessons', as: :assign_lessons
  end
  match('/forecasts/track', to: 'track_forecasts#track_forecasts', via: :post, as: :track_forecasts)
  post '/campaigns/summarize', to: 'summarize_campaigns#summarize_campaigns', as: :summarize_campaigns
  scope controller: :extend_guests, path: '/guests' do
    post 'extend', action: :extend_guests, as: :extend_guests
  end
  scope path: '/memberships' do
    post 'rank', to: 'rank_memberships#rank_memberships', as: :rank_memberships
  end
  scope controller: :transfer_tenants, path: '/tenants' do
    post 'transfer', action: :transfer_tenants, as: :transfer_tenants
  end
  post '/benefits/suspend', to: 'suspend_benefits#suspend_benefits', as: :suspend_benefits
  post '/inspections/unlock', to: 'unlock_inspections#unlock_inspections', as: :unlock_inspections
  match('/shifts/reconcile', to: 'reconcile_shifts#reconcile_shifts', via: :post, as: :reconcile_shifts)
  scope controller: :plan_ratings, path: '/ratings' do
    post 'plan', action: :plan_ratings, as: :plan_ratings
  end
  scope controller: :confirm_jobs, path: '/jobs' do
    post 'confirm', action: :confirm_jobs, as: :confirm_jobs
  end
  scope path: '/inspections' do
    post 'reassign', to: 'reassign_inspections#reassign_inspections', as: :reassign_inspections
  end
  scope controller: :confirm_packages, path: '/packages' do
    post 'confirm', action: :confirm_packages, as: :confirm_packages
  end
  scope path: '/grants' do
    post 'assign', to: 'assign_grants#assign_grants', as: :assign_grants
  end
  scope path: '/pickups' do
    post 'submit', to: 'submit_pickups#submit_pickups', as: :submit_pickups
  end
  post '/wishlists/price', to: 'price_wishlists#price_wishlists', as: :price_wishlists
  post '/wishlists/price/draft', to: 'price_wishlists#store_price_wishlists', as: :store_price_wishlists
  scope path: '/deliveries' do
    post 'assign', to: 'assign_deliveries#assign_deliveries', as: :assign_deliveries
  end
  scope path: '/branches' do
    post 'unlock', to: 'unlock_branches#unlock_branches', as: :unlock_branches
  end
  resources :surveys, only: [], path: 'surveys', controller: 'finalize_surveys' do
    post 'finalize', on: :collection, action: :finalize_surveys, as: :finalize_surveys
  end
  resources :balances, only: [], path: 'balances', controller: 'split_balances' do
    post 'split', on: :collection, action: :split_balances, as: :split_balances
  end
  scope controller: :schedule_rosters, path: '/rosters' do
    post 'schedule', action: :schedule_rosters, as: :schedule_rosters
  end
  post '/categories/pin', to: 'pin_categories#pin_categories', as: :pin_categories
  scope controller: :close_installments, path: '/installments' do
    post 'close', action: :close_installments, as: :close_installments
  end
  resources :portfolios, only: [], path: 'portfolios', controller: 'rank_portfolios' do
    post 'rank', on: :collection, action: :rank_portfolios, as: :rank_portfolios
  end
  scope controller: :summarize_credits, path: '/credits' do
    post 'summarize', action: :summarize_credits, as: :summarize_credits
  end
  scope controller: :reserve_credits, path: '/credits' do
    post 'reserve', action: :reserve_credits, as: :reserve_credits
  end
  post '/lessons/estimate', to: 'estimate_lessons#estimate_lessons', as: :estimate_lessons
  scope controller: :merge_claims, path: '/claims' do
    post 'merge', action: :merge_claims, as: :merge_claims
  end
  match('/parcels/lock', to: 'lock_parcels#lock_parcels', via: :post, as: :lock_parcels)
  scope path: '/articles' do
    post 'list', to: 'list_articles#list_articles', as: :list_articles
  end
  resources :units, only: [], path: 'units', controller: 'pause_units' do
    post 'pause', on: :collection, action: :pause_units, as: :pause_units
  end
  resources :leases, only: [], path: 'leases', controller: 'submit_leases' do
    post 'submit', on: :collection, action: :submit_leases, as: :submit_leases
  end
  scope path: '/transfers' do
    post 'activate', to: 'activate_transfers#activate_transfers', as: :activate_transfers
  end
  scope path: '/expenses' do
    post 'hold', to: 'hold_expenses#hold_expenses', as: :hold_expenses
  end
  scope controller: :submit_discounts, path: '/discounts' do
    post 'submit', action: :submit_discounts, as: :submit_discounts
  end
  post '/quotes/lock', to: 'lock_quotes#lock_quotes', as: :lock_quotes
  post '/reviews/summarize', to: 'summarize_reviews#summarize_reviews', as: :summarize_reviews
  scope controller: :duplicate_suppliers, path: '/suppliers' do
    post 'duplicate', action: :duplicate_suppliers, as: :duplicate_suppliers
  end
  resources :leads, only: [], path: 'leads', controller: 'notify_leads' do
    post 'notify', on: :collection, action: :notify_leads, as: :notify_leads
  end
  match('/courses/approve', to: 'approve_courses#approve_courses', via: :post, as: :approve_courses)
  scope path: '/purchases' do
    post 'reserve', to: 'reserve_purchases#reserve_purchases', as: :reserve_purchases
  end
  match('/events/duplicate', to: 'duplicate_events#duplicate_events', via: :post, as: :duplicate_events)
  match('/rewards/create', to: 'create_rewards#create_rewards', via: :post, as: :create_rewards)
  scope controller: :reschedule_payouts, path: '/payouts' do
    post 'reschedule', action: :reschedule_payouts, as: :reschedule_payouts
  end
  resources :trips, only: [], path: 'trips', controller: 'close_trips' do
    post 'close', on: :collection, action: :close_trips, as: :close_trips
  end
  scope path: '/refunds' do
    post 'resume', to: 'resume_refunds#resume_refunds', as: :resume_refunds
  end
  match('/campaigns/close', to: 'close_campaigns#close_campaigns', via: :post, as: :close_campaigns)
  resources :coupons, only: [], path: 'coupons', controller: 'restore_coupons' do
    post 'restore', on: :collection, action: :restore_coupons, as: :restore_coupons
  end
end
