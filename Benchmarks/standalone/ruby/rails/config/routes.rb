Rails.application.routes.draw do
  scope controller: :reschedule_guests, path: '/guests' do
    post 'reschedule', action: :reschedule_guests, as: :reschedule_guests
  end
  post '/guests/finalize', to: 'finalize_guests#finalize_guests', as: :finalize_guests
  post '/promotions/archive', to: 'archive_promotions#archive_promotions', as: :archive_promotions
  post '/fulfillments/suspend', to: 'suspend_fulfillments#suspend_fulfillments', as: :suspend_fulfillments
  match('/positions/publish', to: 'publish_positions#publish_positions', via: :post, as: :publish_positions)
  scope path: '/lessons' do
    post 'settle/*id', to: 'settle_lessons#settle_lessons', as: :settle_lessons, format: false
  end
  scope path: '/leases' do
    post 'transfer', to: 'transfer_leases#transfer_leases', as: :transfer_leases
  end
  resources :rosters, only: [], path: 'rosters', controller: 'suspend_rosters' do
    post 'suspend', on: :collection, action: :suspend_rosters, as: :suspend_rosters
  end
  match('/vehicles/approve', to: 'approve_vehicles#approve_vehicles', via: :post, as: :approve_vehicles)
  resources :lots, only: [], path: 'lots', controller: 'detail_lots' do
    post 'detail', on: :collection, action: :detail_lots, as: :detail_lots
  end
  scope controller: :plan_assets, path: '/assets' do
    post 'plan', action: :plan_assets, as: :plan_assets
  end
  scope controller: :extend_leases, path: '/leases' do
    post 'extend', action: :extend_leases, as: :extend_leases
  end
  post '/jobs/activate', to: 'activate_jobs#activate_jobs', as: :activate_jobs
  scope controller: :schedule_reviews, path: '/reviews' do
    post 'schedule', action: :schedule_reviews, as: :schedule_reviews
  end
  resources :transfers, only: [], path: 'transfers', controller: 'activate_transfers' do
    post 'activate', on: :collection, action: :activate_transfers, as: :activate_transfers
  end
  scope path: '/vehicles' do
    post 'plan', to: 'plan_vehicles#plan_vehicles', as: :plan_vehicles
  end
  match('/orders/close', to: 'close_orders#close_orders', via: :post, as: :close_orders)
  post '/leases/activate', to: 'activate_leases#activate_leases', as: :activate_leases
  resources :returns, only: [], path: 'returns', controller: 'plan_returns' do
    post 'plan', on: :collection, action: :plan_returns, as: :plan_returns
  end
  match('/receipts/create', to: 'create_receipts#create_receipts', via: :post, as: :create_receipts)
  match('/drivers/plan', to: 'plan_drivers#plan_drivers', via: :post, as: :plan_drivers)
  resources :tenants, only: [], path: 'tenants', controller: 'settle_tenants' do
    post 'settle', on: :collection, action: :settle_tenants, as: :settle_tenants
  end
  resources :listings, only: [], path: 'listings', controller: 'schedule_listings' do
    post 'schedule', on: :collection, action: :schedule_listings, as: :schedule_listings
  end
  match('/events/estimate', to: 'estimate_events#estimate_events', via: :post, as: :estimate_events)
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'reopen_subscriptions' do
    post 'reopen', on: :collection, action: :reopen_subscriptions, as: :reopen_subscriptions
  end
  resources :trainings, only: [], path: 'trainings', controller: 'resume_trainings' do
    post 'resume', on: :collection, action: :resume_trainings, as: :resume_trainings
  end
  scope path: '/leads' do
    post 'duplicate', to: 'duplicate_leads#duplicate_leads', as: :duplicate_leads
  end
  post '/campaigns/suspend/*id', to: 'suspend_campaigns#suspend_campaigns', as: :suspend_campaigns, format: false
  match('/projects/transfer', to: 'transfer_projects#transfer_projects', via: :post, as: :transfer_projects)
  post '/badges/unlock', to: 'unlock_badges#unlock_badges', as: :unlock_badges
  post '/rewards/duplicate', to: 'duplicate_rewards#duplicate_rewards', as: :duplicate_rewards
  scope controller: :review_appointments, path: '/appointments' do
    post 'review', action: :review_appointments, as: :review_appointments
  end
  post '/appointments/review/draft', to: 'review_appointments#store_review_appointments', as: :store_review_appointments
  match('/pledges/detail', to: 'detail_pledges#detail_pledges', via: :post, as: :detail_pledges)
  match('/fleets/create', to: 'create_fleets#create_fleets', via: :post, as: :create_fleets)
  resources :ratings, only: [], path: 'ratings', controller: 'show_ratings' do
    post 'show', on: :collection, action: :show_ratings, as: :show_ratings
  end
  post '/ratings/show/draft', to: 'show_ratings#store_show_ratings', as: :store_show_ratings
  resources :units, only: [], path: 'units', controller: 'rate_units' do
    post 'rate', on: :collection, action: :rate_units, as: :rate_units
  end
  resources :accounts, only: [], path: 'accounts', controller: 'cancel_accounts' do
    post 'cancel', on: :collection, action: :cancel_accounts, as: :cancel_accounts
  end
  resources :carriers, only: [], path: 'carriers', controller: 'hold_carriers' do
    post 'hold', on: :collection, action: :hold_carriers, as: :hold_carriers
  end
  scope path: '/categories' do
    post 'show', to: 'show_categories#show_categories', as: :show_categories
  end
  scope controller: :pin_installments, path: '/installments' do
    post 'pin', action: :pin_installments, as: :pin_installments
  end
  post '/carriers/transfer', to: 'transfer_carriers#transfer_carriers', as: :transfer_carriers
  resources :visits, only: [], path: 'visits', controller: 'split_visits' do
    post 'split', on: :collection, action: :split_visits, as: :split_visits
  end
  scope controller: :update_suppliers, path: '/suppliers' do
    post 'update', action: :update_suppliers, as: :update_suppliers
  end
  post '/coupons/update', to: 'update_coupons#update_coupons', as: :update_coupons
  post '/jobs/list', to: 'list_jobs#list_jobs', as: :list_jobs
  scope controller: :approve_appointments, path: '/appointments' do
    post 'approve', action: :approve_appointments, as: :approve_appointments
  end
  scope path: '/trips' do
    post 'publish', to: 'publish_trips#publish_trips', as: :publish_trips
  end
  match('/trips/show', to: 'show_trips#show_trips', via: :post, as: :show_trips)
  scope path: '/leads' do
    post 'prioritize/*id', to: 'prioritize_leads#prioritize_leads', as: :prioritize_leads, format: false
  end
  post '/courses/show', to: 'show_courses#show_courses', as: :show_courses
  post '/clinics/restore', to: 'restore_clinics#restore_clinics', as: :restore_clinics
  scope path: '/suppliers' do
    post 'publish', to: 'publish_suppliers#publish_suppliers', as: :publish_suppliers
  end
  scope path: '/budgets' do
    post 'approve', to: 'approve_budgets#approve_budgets', as: :approve_budgets
  end
  scope path: '/portfolios' do
    post 'tally', to: 'tally_portfolios#tally_portfolios', as: :tally_portfolios
  end
  match('/batches/update', to: 'update_batches#update_batches', via: :post, as: :update_batches)
  post '/forecasts/transfer', to: 'transfer_forecasts#transfer_forecasts', as: :transfer_forecasts
  post '/forecasts/transfer/draft', to: 'transfer_forecasts#store_transfer_forecasts', as: :store_transfer_forecasts
  match('/programs/merge', to: 'merge_programs#merge_programs', via: :post, as: :merge_programs)
  resources :leases, only: [], path: 'leases', controller: 'publish_leases' do
    post 'publish', on: :collection, action: :publish_leases, as: :publish_leases
  end
  match('/devices/batch', to: 'batch_devices#batch_devices', via: :post, as: :batch_devices)
  resources :suppliers, only: [], path: 'suppliers', controller: 'settle_suppliers' do
    post 'settle', on: :collection, action: :settle_suppliers, as: :settle_suppliers
  end
  match('/units/reconcile', to: 'reconcile_units#reconcile_units', via: :post, as: :reconcile_units)
  resources :plans, only: [], path: 'plans', controller: 'suspend_plans' do
    post 'suspend', on: :collection, action: :suspend_plans, as: :suspend_plans
  end
  scope controller: :confirm_products, path: '/products' do
    post 'confirm', action: :confirm_products, as: :confirm_products
  end
  scope controller: :finalize_patients, path: '/patients' do
    post 'finalize', action: :finalize_patients, as: :finalize_patients
  end
  match('/prices/finalize', to: 'finalize_prices#finalize_prices', via: :post, as: :finalize_prices)
  scope controller: :pin_coupons, path: '/coupons' do
    post 'pin', action: :pin_coupons, as: :pin_coupons
  end
  post '/units/duplicate', to: 'duplicate_units#duplicate_units', as: :duplicate_units
  match('/deliveries/rate', to: 'rate_deliveries#rate_deliveries', via: :post, as: :rate_deliveries)
  scope path: '/batches' do
    post 'reserve', to: 'reserve_batches#reserve_batches', as: :reserve_batches
  end
  match('/programs/prioritize', to: 'prioritize_programs#prioritize_programs', via: :post, as: :prioritize_programs)
  scope path: '/positions' do
    post 'reconcile', to: 'reconcile_positions#reconcile_positions', as: :reconcile_positions
  end
  match('/segments/reassign', to: 'reassign_segments#reassign_segments', via: :post, as: :reassign_segments)
  resources :teams, only: [], path: 'teams', controller: 'activate_teams' do
    post 'activate', on: :collection, action: :activate_teams, as: :activate_teams
  end
  resources :expenses, only: [], path: 'expenses', controller: 'split_expenses' do
    post 'split', on: :collection, action: :split_expenses, as: :split_expenses
  end
  scope controller: :schedule_rentals, path: '/rentals' do
    post 'schedule', action: :schedule_rentals, as: :schedule_rentals
  end
  post '/portfolios/show/*id', to: 'show_portfolios#show_portfolios', as: :show_portfolios, format: false
  scope controller: :transfer_jobs, path: '/jobs' do
    post 'transfer', action: :transfer_jobs, as: :transfer_jobs
  end
  scope controller: :plan_leads, path: '/leads' do
    post 'plan', action: :plan_leads, as: :plan_leads
  end
  resources :fleets, only: [], path: 'fleets', controller: 'reschedule_fleets' do
    post 'reschedule', on: :collection, action: :reschedule_fleets, as: :reschedule_fleets
  end
  resources :devices, only: [], path: 'devices', controller: 'prioritize_devices' do
    post 'prioritize', on: :collection, action: :prioritize_devices, as: :prioritize_devices
  end
  post '/devices/prioritize/draft', to: 'prioritize_devices#store_prioritize_devices', as: :store_prioritize_devices
  scope path: '/guests' do
    post 'summarize', to: 'summarize_guests#summarize_guests', as: :summarize_guests
  end
  post '/carts/finalize', to: 'finalize_carts#finalize_carts', as: :finalize_carts
  scope controller: :approve_pickups, path: '/pickups' do
    post 'approve', action: :approve_pickups, as: :approve_pickups
  end
  post '/proposals/reserve', to: 'reserve_proposals#reserve_proposals', as: :reserve_proposals
  resources :branches, only: [], path: 'branches', controller: 'reconcile_branches' do
    post 'reconcile', on: :collection, action: :reconcile_branches, as: :reconcile_branches
  end
  match('/expenses/transfer', to: 'transfer_expenses#transfer_expenses', via: :post, as: :transfer_expenses)
  match('/appointments/split', to: 'split_appointments#split_appointments', via: :post, as: :split_appointments)
  scope path: '/warehouses' do
    post 'review', to: 'review_warehouses#review_warehouses', as: :review_warehouses
  end
  post '/warehouses/review/draft', to: 'review_warehouses#store_review_warehouses', as: :store_review_warehouses
  scope path: '/purchases' do
    post 'close', to: 'close_purchases#close_purchases', as: :close_purchases
  end
  resources :credits, only: [], path: 'credits', controller: 'restore_credits' do
    post 'restore', on: :collection, action: :restore_credits, as: :restore_credits
  end
  match('/dispatches/close', to: 'close_dispatches#close_dispatches', via: :post, as: :close_dispatches)
  resources :forecasts, only: [], path: 'forecasts', controller: 'reserve_forecasts' do
    post 'reserve', on: :collection, action: :reserve_forecasts, as: :reserve_forecasts
  end
  post '/rentals/transfer/*id', to: 'transfer_rentals#transfer_rentals', as: :transfer_rentals, format: false
  match('/coupons/publish', to: 'publish_coupons#publish_coupons', via: :post, as: :publish_coupons)
  scope controller: :track_seasons, path: '/seasons' do
    post 'track', action: :track_seasons, as: :track_seasons
  end
  post '/coupons/reassign', to: 'reassign_coupons#reassign_coupons', as: :reassign_coupons
  scope path: '/courses' do
    post 'duplicate', to: 'duplicate_courses#duplicate_courses', as: :duplicate_courses
  end
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'create_subscriptions' do
    post 'create/*id', on: :collection, action: :create_subscriptions, as: :create_subscriptions, format: false
  end
  scope path: '/carts' do
    post 'rate', to: 'rate_carts#rate_carts', as: :rate_carts
  end
  scope controller: :lock_installments, path: '/installments' do
    post 'lock', action: :lock_installments, as: :lock_installments
  end
  match('/workorders/reassign', to: 'reassign_workorders#reassign_workorders', via: :post, as: :reassign_workorders)
  post '/parcels/price', to: 'price_parcels#price_parcels', as: :price_parcels
  post '/partners/rate', to: 'rate_partners#rate_partners', as: :rate_partners
  scope path: '/products' do
    post 'update', to: 'update_products#update_products', as: :update_products
  end
  post '/shipments/merge', to: 'merge_shipments#merge_shipments', as: :merge_shipments
  scope controller: :update_stores, path: '/stores' do
    post 'update', action: :update_stores, as: :update_stores
  end
  post '/stores/update/draft', to: 'update_stores#store_update_stores', as: :store_update_stores
  post '/fulfillments/summarize', to: 'summarize_fulfillments#summarize_fulfillments', as: :summarize_fulfillments
  scope path: '/contacts' do
    post 'suspend', to: 'suspend_contacts#suspend_contacts', as: :suspend_contacts
  end
  post '/bids/confirm', to: 'confirm_bids#confirm_bids', as: :confirm_bids
  scope path: '/units' do
    post 'tally', to: 'tally_units#tally_units', as: :tally_units
  end
  match('/coupons/submit', to: 'submit_coupons#submit_coupons', via: :post, as: :submit_coupons)
  post '/addresses/rate', to: 'rate_addresses#rate_addresses', as: :rate_addresses
  resources :departments, only: [], path: 'departments', controller: 'notify_departments' do
    post 'notify', on: :collection, action: :notify_departments, as: :notify_departments
  end
  resources :estimates, only: [], path: 'estimates', controller: 'merge_estimates' do
    post 'merge', on: :collection, action: :merge_estimates, as: :merge_estimates
  end
  post '/itineraries/activate', to: 'activate_itineraries#activate_itineraries', as: :activate_itineraries
  scope controller: :finalize_prescriptions, path: '/prescriptions' do
    post 'finalize', action: :finalize_prescriptions, as: :finalize_prescriptions
  end
  scope path: '/carriers' do
    post 'track/*id', to: 'track_carriers#track_carriers', as: :track_carriers, format: false
  end
  scope controller: :track_periods, path: '/periods' do
    post 'track', action: :track_periods, as: :track_periods
  end
  post '/periods/track/draft', to: 'track_periods#store_track_periods', as: :store_track_periods
  scope path: '/promotions' do
    post 'summarize', to: 'summarize_promotions#summarize_promotions', as: :summarize_promotions
  end
  match('/badges/extend', to: 'extend_badges#extend_badges', via: :post, as: :extend_badges)
  scope controller: :suspend_teams, path: '/teams' do
    post 'suspend', action: :suspend_teams, as: :suspend_teams
  end
  post '/subscriptions/split', to: 'split_subscriptions#split_subscriptions', as: :split_subscriptions
  resources :quotes, only: [], path: 'quotes', controller: 'price_quotes' do
    post 'price', on: :collection, action: :price_quotes, as: :price_quotes
  end
  scope path: '/bids' do
    post 'track', to: 'track_bids#track_bids', as: :track_bids
  end
  post '/venues/rank', to: 'rank_venues#rank_venues', as: :rank_venues
  resources :pickups, only: [], path: 'pickups', controller: 'summarize_pickups' do
    post 'summarize', on: :collection, action: :summarize_pickups, as: :summarize_pickups
  end
  match('/balances/reconcile', to: 'reconcile_balances#reconcile_balances', via: :post, as: :reconcile_balances)
  post '/articles/tally', to: 'tally_articles#tally_articles', as: :tally_articles
  scope controller: :publish_menus, path: '/menus' do
    post 'publish', action: :publish_menus, as: :publish_menus
  end
  scope controller: :approve_returns, path: '/returns' do
    post 'approve', action: :approve_returns, as: :approve_returns
  end
  scope path: '/clinics' do
    post 'list', to: 'list_clinics#list_clinics', as: :list_clinics
  end
  scope controller: :extend_jobs, path: '/jobs' do
    post 'extend', action: :extend_jobs, as: :extend_jobs
  end
  post '/locations/reserve', to: 'reserve_locations#reserve_locations', as: :reserve_locations
  scope controller: :split_rosters, path: '/rosters' do
    post 'split', action: :split_rosters, as: :split_rosters
  end
  post '/registrations/notify', to: 'notify_registrations#notify_registrations', as: :notify_registrations
  resources :wishlists, only: [], path: 'wishlists', controller: 'price_wishlists' do
    post 'price/*id', on: :collection, action: :price_wishlists, as: :price_wishlists, format: false
  end
  match('/transfers/show', to: 'show_transfers#show_transfers', via: :post, as: :show_transfers)
  match('/receipts/schedule', to: 'schedule_receipts#schedule_receipts', via: :post, as: :schedule_receipts)
  post '/venues/assign', to: 'assign_venues#assign_venues', as: :assign_venues
  scope path: '/fulfillments' do
    post 'submit', to: 'submit_fulfillments#submit_fulfillments', as: :submit_fulfillments
  end
  resources :patients, only: [], path: 'patients', controller: 'confirm_patients' do
    post 'confirm', on: :collection, action: :confirm_patients, as: :confirm_patients
  end
  match('/promotions/unlock', to: 'unlock_promotions#unlock_promotions', via: :post, as: :unlock_promotions)
  resources :benefits, only: [], path: 'benefits', controller: 'estimate_benefits' do
    post 'estimate', on: :collection, action: :estimate_benefits, as: :estimate_benefits
  end
  post '/donations/notify/*id', to: 'notify_donations#notify_donations', as: :notify_donations, format: false
  match('/claims/detail', to: 'detail_claims#detail_claims', via: :post, as: :detail_claims)
  post '/warehouses/notify', to: 'notify_warehouses#notify_warehouses', as: :notify_warehouses
  post '/estimates/duplicate', to: 'duplicate_estimates#duplicate_estimates', as: :duplicate_estimates
  scope path: '/carriers' do
    post 'detail', to: 'detail_carriers#detail_carriers', as: :detail_carriers
  end
  scope controller: :pin_bids, path: '/bids' do
    post 'pin', action: :pin_bids, as: :pin_bids
  end
  resources :addresses, only: [], path: 'addresses', controller: 'reopen_addresses' do
    post 'reopen', on: :collection, action: :reopen_addresses, as: :reopen_addresses
  end
  scope controller: :resume_listings, path: '/listings' do
    post 'resume', action: :resume_listings, as: :resume_listings
  end
  resources :segments, only: [], path: 'segments', controller: 'finalize_segments' do
    post 'finalize', on: :collection, action: :finalize_segments, as: :finalize_segments
  end
  resources :listings, only: [], path: 'listings', controller: 'notify_listings' do
    post 'notify', on: :collection, action: :notify_listings, as: :notify_listings
  end
  resources :devices, only: [], path: 'devices', controller: 'activate_devices' do
    post 'activate', on: :collection, action: :activate_devices, as: :activate_devices
  end
  scope path: '/ratings' do
    post 'restore', to: 'restore_ratings#restore_ratings', as: :restore_ratings
  end
  match('/badges/price', to: 'price_badges#price_badges', via: :post, as: :price_badges)
  match('/appointments/prioritize', to: 'prioritize_appointments#prioritize_appointments', via: :post, as: :prioritize_appointments)
  post '/customers/archive', to: 'archive_customers#archive_customers', as: :archive_customers
  post '/tickets/activate', to: 'activate_tickets#activate_tickets', as: :activate_tickets
  scope path: '/milestones' do
    post 'duplicate', to: 'duplicate_milestones#duplicate_milestones', as: :duplicate_milestones
  end
  match('/allocations/reserve', to: 'reserve_allocations#reserve_allocations', via: :post, as: :reserve_allocations)
  scope path: '/partners' do
    post 'archive', to: 'archive_partners#archive_partners', as: :archive_partners
  end
  match('/partners/price', to: 'price_partners#price_partners', via: :post, as: :price_partners)
  scope controller: :rank_courses, path: '/courses' do
    post 'rank', action: :rank_courses, as: :rank_courses
  end
  post '/stores/prioritize', to: 'prioritize_stores#prioritize_stores', as: :prioritize_stores
  match('/deposits/rate', to: 'rate_deposits#rate_deposits', via: :post, as: :rate_deposits)
  post '/pledges/restore', to: 'restore_pledges#restore_pledges', as: :restore_pledges
  resources :quotes, only: [], path: 'quotes', controller: 'publish_quotes' do
    post 'publish', on: :collection, action: :publish_quotes, as: :publish_quotes
  end
  post '/customers/pin', to: 'pin_customers#pin_customers', as: :pin_customers
  post '/assets/rank/*id', to: 'rank_assets#rank_assets', as: :rank_assets, format: false
  resources :contracts, only: [], path: 'contracts', controller: 'cancel_contracts' do
    post 'cancel', on: :collection, action: :cancel_contracts, as: :cancel_contracts
  end
  scope controller: :resume_clinics, path: '/clinics' do
    post 'resume', action: :resume_clinics, as: :resume_clinics
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'rank_dispatches' do
    post 'rank', on: :collection, action: :rank_dispatches, as: :rank_dispatches
  end
  post '/lessons/hold', to: 'hold_lessons#hold_lessons', as: :hold_lessons
  resources :partners, only: [], path: 'partners', controller: 'activate_partners' do
    post 'activate', on: :collection, action: :activate_partners, as: :activate_partners
  end
  resources :terms, only: [], path: 'terms', controller: 'resume_terms' do
    post 'resume', on: :collection, action: :resume_terms, as: :resume_terms
  end
  scope controller: :reassign_subscriptions, path: '/subscriptions' do
    post 'reassign', action: :reassign_subscriptions, as: :reassign_subscriptions
  end
  scope controller: :unlock_grants, path: '/grants' do
    post 'unlock', action: :unlock_grants, as: :unlock_grants
  end
  resources :programs, only: [], path: 'programs', controller: 'tally_programs' do
    post 'tally', on: :collection, action: :tally_programs, as: :tally_programs
  end
  post '/credits/unlock', to: 'unlock_credits#unlock_credits', as: :unlock_credits
  match('/allocations/resume', to: 'resume_allocations#resume_allocations', via: :post, as: :resume_allocations)
  scope controller: :activate_positions, path: '/positions' do
    post 'activate', action: :activate_positions, as: :activate_positions
  end
  post '/collections/finalize', to: 'finalize_collections#finalize_collections', as: :finalize_collections
  post '/collections/finalize/draft', to: 'finalize_collections#store_finalize_collections', as: :store_finalize_collections
  match('/timesheets/cancel', to: 'cancel_timesheets#cancel_timesheets', via: :post, as: :cancel_timesheets)
  match('/prescriptions/reopen', to: 'reopen_prescriptions#reopen_prescriptions', via: :post, as: :reopen_prescriptions)
  scope path: '/rosters' do
    post 'confirm', to: 'confirm_rosters#confirm_rosters', as: :confirm_rosters
  end
  post '/units/unlock', to: 'unlock_units#unlock_units', as: :unlock_units
  post '/partners/estimate', to: 'estimate_partners#estimate_partners', as: :estimate_partners
  scope path: '/leads' do
    post 'detail', to: 'detail_leads#detail_leads', as: :detail_leads
  end
  post '/benefits/publish', to: 'publish_benefits#publish_benefits', as: :publish_benefits
  scope controller: :summarize_locations, path: '/locations' do
    post 'summarize', action: :summarize_locations, as: :summarize_locations
  end
  scope path: '/products' do
    post 'assign', to: 'assign_products#assign_products', as: :assign_products
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'detail_prescriptions' do
    post 'detail', on: :collection, action: :detail_prescriptions, as: :detail_prescriptions
  end
  scope controller: :finalize_budgets, path: '/budgets' do
    post 'finalize', action: :finalize_budgets, as: :finalize_budgets
  end
  scope path: '/trainings' do
    post 'archive', to: 'archive_trainings#archive_trainings', as: :archive_trainings
  end
  scope path: '/inspections' do
    post 'rate', to: 'rate_inspections#rate_inspections', as: :rate_inspections
  end
  match('/inspections/tally', to: 'tally_inspections#tally_inspections', via: :post, as: :tally_inspections)
  resources :lots, only: [], path: 'lots', controller: 'pin_lots' do
    post 'pin/*id', on: :collection, action: :pin_lots, as: :pin_lots, format: false
  end
  post '/addresses/schedule', to: 'schedule_addresses#schedule_addresses', as: :schedule_addresses
  match('/reservations/unlock', to: 'unlock_reservations#unlock_reservations', via: :post, as: :unlock_reservations)
  match('/deposits/unlock', to: 'unlock_deposits#unlock_deposits', via: :post, as: :unlock_deposits)
  resources :ratings, only: [], path: 'ratings', controller: 'hold_ratings' do
    post 'hold', on: :collection, action: :hold_ratings, as: :hold_ratings
  end
  scope controller: :merge_tenants, path: '/tenants' do
    post 'merge', action: :merge_tenants, as: :merge_tenants
  end
  match('/trips/estimate', to: 'estimate_trips#estimate_trips', via: :post, as: :estimate_trips)
  match('/deposits/show', to: 'show_deposits#show_deposits', via: :post, as: :show_deposits)
  scope path: '/forecasts' do
    post 'close', to: 'close_forecasts#close_forecasts', as: :close_forecasts
  end
  match('/seasons/extend', to: 'extend_seasons#extend_seasons', via: :post, as: :extend_seasons)
  resources :courses, only: [], path: 'courses', controller: 'activate_courses' do
    post 'activate', on: :collection, action: :activate_courses, as: :activate_courses
  end
  scope controller: :track_orders, path: '/orders' do
    post 'track', action: :track_orders, as: :track_orders
  end
  scope path: '/loans' do
    post 'tally', to: 'tally_loans#tally_loans', as: :tally_loans
  end
  resources :badges, only: [], path: 'badges', controller: 'confirm_badges' do
    post 'confirm', on: :collection, action: :confirm_badges, as: :confirm_badges
  end
  post '/badges/confirm/draft', to: 'confirm_badges#store_confirm_badges', as: :store_confirm_badges
  match('/teams/price', to: 'price_teams#price_teams', via: :post, as: :price_teams)
  post '/payouts/show', to: 'show_payouts#show_payouts', as: :show_payouts
  resources :lessons, only: [], path: 'lessons', controller: 'suspend_lessons' do
    post 'suspend/*id', on: :collection, action: :suspend_lessons, as: :suspend_lessons, format: false
  end
  scope controller: :lock_addresses, path: '/addresses' do
    post 'lock/*id', action: :lock_addresses, as: :lock_addresses, format: false
  end
  scope controller: :rate_positions, path: '/positions' do
    post 'rate', action: :rate_positions, as: :rate_positions
  end
  scope controller: :cancel_lessons, path: '/lessons' do
    post 'cancel', action: :cancel_lessons, as: :cancel_lessons
  end
  resources :customers, only: [], path: 'customers', controller: 'resume_customers' do
    post 'resume', on: :collection, action: :resume_customers, as: :resume_customers
  end
  match('/venues/submit', to: 'submit_venues#submit_venues', via: :post, as: :submit_venues)
  resources :balances, only: [], path: 'balances', controller: 'prioritize_balances' do
    post 'prioritize', on: :collection, action: :prioritize_balances, as: :prioritize_balances
  end
  match('/patients/summarize', to: 'summarize_patients#summarize_patients', via: :post, as: :summarize_patients)
  match('/proposals/unlock', to: 'unlock_proposals#unlock_proposals', via: :post, as: :unlock_proposals)
  scope path: '/projects' do
    post 'confirm', to: 'confirm_projects#confirm_projects', as: :confirm_projects
  end
  resources :fleets, only: [], path: 'fleets', controller: 'review_fleets' do
    post 'review', on: :collection, action: :review_fleets, as: :review_fleets
  end
  scope path: '/pickups' do
    post 'reserve', to: 'reserve_pickups#reserve_pickups', as: :reserve_pickups
  end
  scope path: '/patients' do
    post 'schedule', to: 'schedule_patients#schedule_patients', as: :schedule_patients
  end
  scope controller: :finalize_tours, path: '/tours' do
    post 'finalize', action: :finalize_tours, as: :finalize_tours
  end
  match('/installments/publish', to: 'publish_installments#publish_installments', via: :post, as: :publish_installments)
  resources :departments, only: [], path: 'departments', controller: 'estimate_departments' do
    post 'estimate', on: :collection, action: :estimate_departments, as: :estimate_departments
  end
  scope controller: :rate_tours, path: '/tours' do
    post 'rate', action: :rate_tours, as: :rate_tours
  end
  post '/contracts/notify', to: 'notify_contracts#notify_contracts', as: :notify_contracts
  resources :coupons, only: [], path: 'coupons', controller: 'estimate_coupons' do
    post 'estimate', on: :collection, action: :estimate_coupons, as: :estimate_coupons
  end
  post '/coupons/notify', to: 'notify_coupons#notify_coupons', as: :notify_coupons
  post '/lots/rank', to: 'rank_lots#rank_lots', as: :rank_lots
  post '/lots/rank/draft', to: 'rank_lots#store_rank_lots', as: :store_rank_lots
  scope path: '/channels' do
    post 'summarize', to: 'summarize_channels#summarize_channels', as: :summarize_channels
  end
  post '/channels/summarize/draft', to: 'summarize_channels#store_summarize_channels', as: :store_summarize_channels
  post '/products/transfer', to: 'transfer_products#transfer_products', as: :transfer_products
  scope controller: :pin_claims, path: '/claims' do
    post 'pin', action: :pin_claims, as: :pin_claims
  end
  scope controller: :rate_leases, path: '/leases' do
    post 'rate', action: :rate_leases, as: :rate_leases
  end
  scope path: '/assets' do
    post 'unlock', to: 'unlock_assets#unlock_assets', as: :unlock_assets
  end
  post '/reviews/reschedule', to: 'reschedule_reviews#reschedule_reviews', as: :reschedule_reviews
  scope path: '/carriers' do
    post 'restore', to: 'restore_carriers#restore_carriers', as: :restore_carriers
  end
  scope controller: :assign_trainings, path: '/trainings' do
    post 'assign', action: :assign_trainings, as: :assign_trainings
  end
  post '/visits/confirm', to: 'confirm_visits#confirm_visits', as: :confirm_visits
  match('/surveys/suspend', to: 'suspend_surveys#suspend_surveys', via: :post, as: :suspend_surveys)
  scope controller: :reserve_invoices, path: '/invoices' do
    post 'reserve', action: :reserve_invoices, as: :reserve_invoices
  end
  post '/invoices/reserve/draft', to: 'reserve_invoices#store_reserve_invoices', as: :store_reserve_invoices
  post '/menus/suspend', to: 'suspend_menus#suspend_menus', as: :suspend_menus
  scope path: '/kits' do
    post 'confirm', to: 'confirm_kits#confirm_kits', as: :confirm_kits
  end
  post '/trainings/activate', to: 'activate_trainings#activate_trainings', as: :activate_trainings
  match('/plans/unlock', to: 'unlock_plans#unlock_plans', via: :post, as: :unlock_plans)
  resources :drivers, only: [], path: 'drivers', controller: 'reserve_drivers' do
    post 'reserve', on: :collection, action: :reserve_drivers, as: :reserve_drivers
  end
  post '/drivers/reserve/draft', to: 'reserve_drivers#store_reserve_drivers', as: :store_reserve_drivers
  match('/inspections/reschedule', to: 'reschedule_inspections#reschedule_inspections', via: :post, as: :reschedule_inspections)
  scope path: '/pledges' do
    post 'reconcile', to: 'reconcile_pledges#reconcile_pledges', as: :reconcile_pledges
  end
  scope path: '/allocations' do
    post 'batch', to: 'batch_allocations#batch_allocations', as: :batch_allocations
  end
  resources :deposits, only: [], path: 'deposits', controller: 'review_deposits' do
    post 'review', on: :collection, action: :review_deposits, as: :review_deposits
  end
  post '/transfers/update', to: 'update_transfers#update_transfers', as: :update_transfers
  post '/batches/pause', to: 'pause_batches#pause_batches', as: :pause_batches
  scope path: '/seasons' do
    post 'detail', to: 'detail_seasons#detail_seasons', as: :detail_seasons
  end
  post '/timesheets/extend', to: 'extend_timesheets#extend_timesheets', as: :extend_timesheets
  post '/reviews/activate', to: 'activate_reviews#activate_reviews', as: :activate_reviews
  scope controller: :finalize_discounts, path: '/discounts' do
    post 'finalize', action: :finalize_discounts, as: :finalize_discounts
  end
  match('/itineraries/show', to: 'show_itineraries#show_itineraries', via: :post, as: :show_itineraries)
  scope path: '/partners' do
    post 'publish/*id', to: 'publish_partners#publish_partners', as: :publish_partners, format: false
  end
  resources :reservations, only: [], path: 'reservations', controller: 'prioritize_reservations' do
    post 'prioritize', on: :collection, action: :prioritize_reservations, as: :prioritize_reservations
  end
  resources :coupons, only: [], path: 'coupons', controller: 'summarize_coupons' do
    post 'summarize/*id', on: :collection, action: :summarize_coupons, as: :summarize_coupons, format: false
  end
  post '/plans/hold', to: 'hold_plans#hold_plans', as: :hold_plans
  scope path: '/bookings' do
    post 'reassign', to: 'reassign_bookings#reassign_bookings', as: :reassign_bookings
  end
  post '/registrations/hold', to: 'hold_registrations#hold_registrations', as: :hold_registrations
  post '/patients/duplicate/*id', to: 'duplicate_patients#duplicate_patients', as: :duplicate_patients, format: false
  resources :rentals, only: [], path: 'rentals', controller: 'unlock_rentals' do
    post 'unlock', on: :collection, action: :unlock_rentals, as: :unlock_rentals
  end
  match('/portfolios/reconcile', to: 'reconcile_portfolios#reconcile_portfolios', via: :post, as: :reconcile_portfolios)
  match('/teams/publish', to: 'publish_teams#publish_teams', via: :post, as: :publish_teams)
  scope controller: :summarize_quotes, path: '/quotes' do
    post 'summarize', action: :summarize_quotes, as: :summarize_quotes
  end
  resources :guests, only: [], path: 'guests', controller: 'archive_guests' do
    post 'archive', on: :collection, action: :archive_guests, as: :archive_guests
  end
  scope controller: :reschedule_deliveries, path: '/deliveries' do
    post 'reschedule', action: :reschedule_deliveries, as: :reschedule_deliveries
  end
  resources :shipments, only: [], path: 'shipments', controller: 'resume_shipments' do
    post 'resume', on: :collection, action: :resume_shipments, as: :resume_shipments
  end
  scope path: '/rosters' do
    post 'rank', to: 'rank_rosters#rank_rosters', as: :rank_rosters
  end
  post '/collections/submit', to: 'submit_collections#submit_collections', as: :submit_collections
  post '/programs/reserve', to: 'reserve_programs#reserve_programs', as: :reserve_programs
  match('/expenses/hold', to: 'hold_expenses#hold_expenses', via: :post, as: :hold_expenses)
  post '/expenses/hold/draft', to: 'hold_expenses#store_hold_expenses', as: :store_hold_expenses
  resources :tickets, only: [], path: 'tickets', controller: 'approve_tickets' do
    post 'approve', on: :collection, action: :approve_tickets, as: :approve_tickets
  end
  post '/tickets/approve/draft', to: 'approve_tickets#store_approve_tickets', as: :store_approve_tickets
  resources :benefits, only: [], path: 'benefits', controller: 'price_benefits' do
    post 'price', on: :collection, action: :price_benefits, as: :price_benefits
  end
  resources :rentals, only: [], path: 'rentals', controller: 'review_rentals' do
    post 'review', on: :collection, action: :review_rentals, as: :review_rentals
  end
  post '/agreements/lock', to: 'lock_agreements#lock_agreements', as: :lock_agreements
  resources :accounts, only: [], path: 'accounts', controller: 'reserve_accounts' do
    post 'reserve', on: :collection, action: :reserve_accounts, as: :reserve_accounts
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'list_suppliers' do
    post 'list', on: :collection, action: :list_suppliers, as: :list_suppliers
  end
  post '/listings/publish', to: 'publish_listings#publish_listings', as: :publish_listings
  match('/lots/suspend', to: 'suspend_lots#suspend_lots', via: :post, as: :suspend_lots)
  match('/milestones/confirm', to: 'confirm_milestones#confirm_milestones', via: :post, as: :confirm_milestones)
  scope path: '/discounts' do
    post 'schedule', to: 'schedule_discounts#schedule_discounts', as: :schedule_discounts
  end
  scope controller: :approve_milestones, path: '/milestones' do
    post 'approve', action: :approve_milestones, as: :approve_milestones
  end
  post '/milestones/approve/draft', to: 'approve_milestones#store_approve_milestones', as: :store_approve_milestones
  match('/branches/reschedule/*id', to: 'reschedule_branches#reschedule_branches', via: :post, as: :reschedule_branches, format: false)
  scope path: '/portfolios' do
    post 'approve', to: 'approve_portfolios#approve_portfolios', as: :approve_portfolios
  end
  resources :orders, only: [], path: 'orders', controller: 'update_orders' do
    post 'update', on: :collection, action: :update_orders, as: :update_orders
  end
  scope controller: :activate_articles, path: '/articles' do
    post 'activate', action: :activate_articles, as: :activate_articles
  end
  post '/articles/activate/draft', to: 'activate_articles#store_activate_articles', as: :store_activate_articles
  scope controller: :prioritize_pledges, path: '/pledges' do
    post 'prioritize', action: :prioritize_pledges, as: :prioritize_pledges
  end
  post '/workorders/suspend/*id', to: 'suspend_workorders#suspend_workorders', as: :suspend_workorders, format: false
  resources :trainings, only: [], path: 'trainings', controller: 'detail_trainings' do
    post 'detail', on: :collection, action: :detail_trainings, as: :detail_trainings
  end
  post '/bookings/create', to: 'create_bookings#create_bookings', as: :create_bookings
  post '/claims/approve', to: 'approve_claims#approve_claims', as: :approve_claims
  scope controller: :batch_workorders, path: '/workorders' do
    post 'batch', action: :batch_workorders, as: :batch_workorders
  end
  post '/quotes/confirm', to: 'confirm_quotes#confirm_quotes', as: :confirm_quotes
  resources :memberships, only: [], path: 'memberships', controller: 'archive_memberships' do
    post 'archive', on: :collection, action: :archive_memberships, as: :archive_memberships
  end
  post '/itineraries/schedule', to: 'schedule_itineraries#schedule_itineraries', as: :schedule_itineraries
  scope controller: :submit_invoices, path: '/invoices' do
    post 'submit', action: :submit_invoices, as: :submit_invoices
  end
  scope path: '/ratings' do
    post 'archive', to: 'archive_ratings#archive_ratings', as: :archive_ratings
  end
  match('/balances/rank', to: 'rank_balances#rank_balances', via: :post, as: :rank_balances)
  resources :programs, only: [], path: 'programs', controller: 'duplicate_programs' do
    post 'duplicate', on: :collection, action: :duplicate_programs, as: :duplicate_programs
  end
  post '/programs/duplicate/draft', to: 'duplicate_programs#store_duplicate_programs', as: :store_duplicate_programs
  match('/budgets/show', to: 'show_budgets#show_budgets', via: :post, as: :show_budgets)
  scope controller: :reschedule_drivers, path: '/drivers' do
    post 'reschedule', action: :reschedule_drivers, as: :reschedule_drivers
  end
  scope path: '/channels' do
    post 'rank', to: 'rank_channels#rank_channels', as: :rank_channels
  end
  scope controller: :reassign_invoices, path: '/invoices' do
    post 'reassign', action: :reassign_invoices, as: :reassign_invoices
  end
  resources :events, only: [], path: 'events', controller: 'pin_events' do
    post 'pin/*id', on: :collection, action: :pin_events, as: :pin_events, format: false
  end
  match('/campaigns/extend', to: 'extend_campaigns#extend_campaigns', via: :post, as: :extend_campaigns)
  post '/payments/reopen', to: 'reopen_payments#reopen_payments', as: :reopen_payments
  scope path: '/projects' do
    post 'lock', to: 'lock_projects#lock_projects', as: :lock_projects
  end
  scope controller: :submit_channels, path: '/channels' do
    post 'submit/*id', action: :submit_channels, as: :submit_channels, format: false
  end
  scope path: '/seasons' do
    post 'archive', to: 'archive_seasons#archive_seasons', as: :archive_seasons
  end
  scope controller: :summarize_dispatches, path: '/dispatches' do
    post 'summarize', action: :summarize_dispatches, as: :summarize_dispatches
  end
  scope path: '/suppliers' do
    post 'detail', to: 'detail_suppliers#detail_suppliers', as: :detail_suppliers
  end
  scope controller: :unlock_payments, path: '/payments' do
    post 'unlock', action: :unlock_payments, as: :unlock_payments
  end
  scope path: '/returns' do
    post 'create', to: 'create_returns#create_returns', as: :create_returns
  end
  post '/pledges/close', to: 'close_pledges#close_pledges', as: :close_pledges
  resources :purchases, only: [], path: 'purchases', controller: 'resume_purchases' do
    post 'resume', on: :collection, action: :resume_purchases, as: :resume_purchases
  end
  post '/purchases/resume/draft', to: 'resume_purchases#store_resume_purchases', as: :store_resume_purchases
  scope path: '/agreements' do
    post 'unlock', to: 'unlock_agreements#unlock_agreements', as: :unlock_agreements
  end
  post '/positions/lock', to: 'lock_positions#lock_positions', as: :lock_positions
  post '/surveys/archive/*id', to: 'archive_surveys#archive_surveys', as: :archive_surveys, format: false
  match('/channels/track', to: 'track_channels#track_channels', via: :post, as: :track_channels)
  scope path: '/positions' do
    post 'detail', to: 'detail_positions#detail_positions', as: :detail_positions
  end
  scope controller: :pause_departments, path: '/departments' do
    post 'pause', action: :pause_departments, as: :pause_departments
  end
  match('/wishlists/transfer', to: 'transfer_wishlists#transfer_wishlists', via: :post, as: :transfer_wishlists)
  resources :expenses, only: [], path: 'expenses', controller: 'schedule_expenses' do
    post 'schedule', on: :collection, action: :schedule_expenses, as: :schedule_expenses
  end
  post '/vendors/reopen', to: 'reopen_vendors#reopen_vendors', as: :reopen_vendors
  resources :rentals, only: [], path: 'rentals', controller: 'plan_rentals' do
    post 'plan', on: :collection, action: :plan_rentals, as: :plan_rentals
  end
  post '/budgets/restore', to: 'restore_budgets#restore_budgets', as: :restore_budgets
  post '/courses/assign/*id', to: 'assign_courses#assign_courses', as: :assign_courses, format: false
  resources :warehouses, only: [], path: 'warehouses', controller: 'rate_warehouses' do
    post 'rate', on: :collection, action: :rate_warehouses, as: :rate_warehouses
  end
  scope controller: :batch_surveys, path: '/surveys' do
    post 'batch', action: :batch_surveys, as: :batch_surveys
  end
  match('/locations/prioritize', to: 'prioritize_locations#prioritize_locations', via: :post, as: :prioritize_locations)
  post '/estimates/create', to: 'create_estimates#create_estimates', as: :create_estimates
  post '/facilities/schedule', to: 'schedule_facilities#schedule_facilities', as: :schedule_facilities
  post '/portfolios/hold', to: 'hold_portfolios#hold_portfolios', as: :hold_portfolios
  resources :rewards, only: [], path: 'rewards', controller: 'publish_rewards' do
    post 'publish', on: :collection, action: :publish_rewards, as: :publish_rewards
  end
  scope controller: :show_promotions, path: '/promotions' do
    post 'show', action: :show_promotions, as: :show_promotions
  end
  post '/warranties/extend', to: 'extend_warranties#extend_warranties', as: :extend_warranties
  match('/events/rank', to: 'rank_events#rank_events', via: :post, as: :rank_events)
  scope path: '/listings' do
    post 'show', to: 'show_listings#show_listings', as: :show_listings
  end
  scope controller: :reserve_registrations, path: '/registrations' do
    post 'reserve', action: :reserve_registrations, as: :reserve_registrations
  end
  match('/locations/confirm', to: 'confirm_locations#confirm_locations', via: :post, as: :confirm_locations)
  scope controller: :hold_reservations, path: '/reservations' do
    post 'hold', action: :hold_reservations, as: :hold_reservations
  end
  post '/budgets/close', to: 'close_budgets#close_budgets', as: :close_budgets
  match('/subscriptions/finalize', to: 'finalize_subscriptions#finalize_subscriptions', via: :post, as: :finalize_subscriptions)
  resources :listings, only: [], path: 'listings', controller: 'duplicate_listings' do
    post 'duplicate', on: :collection, action: :duplicate_listings, as: :duplicate_listings
  end
  scope path: '/projects' do
    post 'estimate', to: 'estimate_projects#estimate_projects', as: :estimate_projects
  end
  scope path: '/rosters' do
    post 'schedule', to: 'schedule_rosters#schedule_rosters', as: :schedule_rosters
  end
  post '/tasks/submit', to: 'submit_tasks#submit_tasks', as: :submit_tasks
  post '/tasks/submit/draft', to: 'submit_tasks#store_submit_tasks', as: :store_submit_tasks
  match('/bids/tally', to: 'tally_bids#tally_bids', via: :post, as: :tally_bids)
  resources :plans, only: [], path: 'plans', controller: 'list_plans' do
    post 'list', on: :collection, action: :list_plans, as: :list_plans
  end
  scope path: '/suppliers' do
    post 'finalize', to: 'finalize_suppliers#finalize_suppliers', as: :finalize_suppliers
  end
  post '/suppliers/finalize/draft', to: 'finalize_suppliers#store_finalize_suppliers', as: :store_finalize_suppliers
  post '/bookings/split', to: 'split_bookings#split_bookings', as: :split_bookings
  resources :trips, only: [], path: 'trips', controller: 'track_trips' do
    post 'track', on: :collection, action: :track_trips, as: :track_trips
  end
  post '/trips/track/draft', to: 'track_trips#store_track_trips', as: :store_track_trips
  scope controller: :summarize_registrations, path: '/registrations' do
    post 'summarize', action: :summarize_registrations, as: :summarize_registrations
  end
  resources :branches, only: [], path: 'branches', controller: 'approve_branches' do
    post 'approve', on: :collection, action: :approve_branches, as: :approve_branches
  end
  scope controller: :price_packages, path: '/packages' do
    post 'price', action: :price_packages, as: :price_packages
  end
  scope controller: :detail_expenses, path: '/expenses' do
    post 'detail', action: :detail_expenses, as: :detail_expenses
  end
  scope path: '/vendors' do
    post 'reconcile/*id', to: 'reconcile_vendors#reconcile_vendors', as: :reconcile_vendors, format: false
  end
  scope controller: :tally_teams, path: '/teams' do
    post 'tally', action: :tally_teams, as: :tally_teams
  end
  scope controller: :reconcile_patients, path: '/patients' do
    post 'reconcile/*id', action: :reconcile_patients, as: :reconcile_patients, format: false
  end
  resources :collections, only: [], path: 'collections', controller: 'create_collections' do
    post 'create', on: :collection, action: :create_collections, as: :create_collections
  end
  scope controller: :rank_leads, path: '/leads' do
    post 'rank', action: :rank_leads, as: :rank_leads
  end
  post '/installments/settle', to: 'settle_installments#settle_installments', as: :settle_installments
  resources :menus, only: [], path: 'menus', controller: 'restore_menus' do
    post 'restore', on: :collection, action: :restore_menus, as: :restore_menus
  end
  resources :rosters, only: [], path: 'rosters', controller: 'cancel_rosters' do
    post 'cancel', on: :collection, action: :cancel_rosters, as: :cancel_rosters
  end
  scope controller: :archive_claims, path: '/claims' do
    post 'archive', action: :archive_claims, as: :archive_claims
  end
  scope path: '/proposals' do
    post 'update', to: 'update_proposals#update_proposals', as: :update_proposals
  end
  post '/leases/hold', to: 'hold_leases#hold_leases', as: :hold_leases
  resources :badges, only: [], path: 'badges', controller: 'transfer_badges' do
    post 'transfer', on: :collection, action: :transfer_badges, as: :transfer_badges
  end
  scope controller: :extend_quotes, path: '/quotes' do
    post 'extend', action: :extend_quotes, as: :extend_quotes
  end
  scope path: '/timesheets' do
    post 'track', to: 'track_timesheets#track_timesheets', as: :track_timesheets
  end
  scope path: '/packages' do
    post 'create', to: 'create_packages#create_packages', as: :create_packages
  end
  match('/periods/suspend', to: 'suspend_periods#suspend_periods', via: :post, as: :suspend_periods)
  scope path: '/jobs' do
    post 'approve', to: 'approve_jobs#approve_jobs', as: :approve_jobs
  end
  post '/jobs/approve/draft', to: 'approve_jobs#store_approve_jobs', as: :store_approve_jobs
  post '/discounts/reschedule', to: 'reschedule_discounts#reschedule_discounts', as: :reschedule_discounts
  resources :purchases, only: [], path: 'purchases', controller: 'schedule_purchases' do
    post 'schedule', on: :collection, action: :schedule_purchases, as: :schedule_purchases
  end
  match('/bookings/unlock', to: 'unlock_bookings#unlock_bookings', via: :post, as: :unlock_bookings)
  match('/payments/rank/*id', to: 'rank_payments#rank_payments', via: :post, as: :rank_payments, format: false)
  match('/itineraries/resume', to: 'resume_itineraries#resume_itineraries', via: :post, as: :resume_itineraries)
  scope controller: :reopen_credits, path: '/credits' do
    post 'reopen', action: :reopen_credits, as: :reopen_credits
  end
  scope path: '/reviews' do
    post 'hold', to: 'hold_reviews#hold_reviews', as: :hold_reviews
  end
  scope path: '/packages' do
    post 'prioritize', to: 'prioritize_packages#prioritize_packages', as: :prioritize_packages
  end
  scope path: '/portfolios' do
    post 'reassign', to: 'reassign_portfolios#reassign_portfolios', as: :reassign_portfolios
  end
  resources :loans, only: [], path: 'loans', controller: 'extend_loans' do
    post 'extend', on: :collection, action: :extend_loans, as: :extend_loans
  end
  resources :timesheets, only: [], path: 'timesheets', controller: 'pause_timesheets' do
    post 'pause', on: :collection, action: :pause_timesheets, as: :pause_timesheets
  end
  scope path: '/reviews' do
    post 'finalize', to: 'finalize_reviews#finalize_reviews', as: :finalize_reviews
  end
  match('/transfers/settle', to: 'settle_transfers#settle_transfers', via: :post, as: :settle_transfers)
  match('/lots/extend', to: 'extend_lots#extend_lots', via: :post, as: :extend_lots)
  post '/lots/extend/draft', to: 'extend_lots#store_extend_lots', as: :store_extend_lots
  post '/facilities/notify', to: 'notify_facilities#notify_facilities', as: :notify_facilities
  resources :warranties, only: [], path: 'warranties', controller: 'finalize_warranties' do
    post 'finalize', on: :collection, action: :finalize_warranties, as: :finalize_warranties
  end
  scope path: '/tickets' do
    post 'reserve', to: 'reserve_tickets#reserve_tickets', as: :reserve_tickets
  end
  scope controller: :approve_vouchers, path: '/vouchers' do
    post 'approve', action: :approve_vouchers, as: :approve_vouchers
  end
  resources :terms, only: [], path: 'terms', controller: 'batch_terms' do
    post 'batch', on: :collection, action: :batch_terms, as: :batch_terms
  end
  post '/vehicles/duplicate', to: 'duplicate_vehicles#duplicate_vehicles', as: :duplicate_vehicles
  match('/bids/update', to: 'update_bids#update_bids', via: :post, as: :update_bids)
  match('/payments/prioritize', to: 'prioritize_payments#prioritize_payments', via: :post, as: :prioritize_payments)
  post '/periods/split', to: 'split_periods#split_periods', as: :split_periods
  scope path: '/coupons' do
    post 'approve', to: 'approve_coupons#approve_coupons', as: :approve_coupons
  end
  scope controller: :list_installments, path: '/installments' do
    post 'list', action: :list_installments, as: :list_installments
  end
  scope controller: :finalize_fulfillments, path: '/fulfillments' do
    post 'finalize', action: :finalize_fulfillments, as: :finalize_fulfillments
  end
  post '/inspections/activate', to: 'activate_inspections#activate_inspections', as: :activate_inspections
  match('/agreements/close', to: 'close_agreements#close_agreements', via: :post, as: :close_agreements)
  resources :positions, only: [], path: 'positions', controller: 'finalize_positions' do
    post 'finalize', on: :collection, action: :finalize_positions, as: :finalize_positions
  end
  post '/pledges/split', to: 'split_pledges#split_pledges', as: :split_pledges
  resources :campaigns, only: [], path: 'campaigns', controller: 'lock_campaigns' do
    post 'lock', on: :collection, action: :lock_campaigns, as: :lock_campaigns
  end
  scope controller: :extend_registrations, path: '/registrations' do
    post 'extend', action: :extend_registrations, as: :extend_registrations
  end
  post '/registrations/extend/draft', to: 'extend_registrations#store_extend_registrations', as: :store_extend_registrations
  match('/campaigns/tally', to: 'tally_campaigns#tally_campaigns', via: :post, as: :tally_campaigns)
  resources :warehouses, only: [], path: 'warehouses', controller: 'lock_warehouses' do
    post 'lock', on: :collection, action: :lock_warehouses, as: :lock_warehouses
  end
  post '/warehouses/lock/draft', to: 'lock_warehouses#store_lock_warehouses', as: :store_lock_warehouses
  post '/reviews/extend', to: 'extend_reviews#extend_reviews', as: :extend_reviews
  resources :claims, only: [], path: 'claims', controller: 'schedule_claims' do
    post 'schedule', on: :collection, action: :schedule_claims, as: :schedule_claims
  end
  scope controller: :publish_allocations, path: '/allocations' do
    post 'publish', action: :publish_allocations, as: :publish_allocations
  end
  resources :branches, only: [], path: 'branches', controller: 'rank_branches' do
    post 'rank', on: :collection, action: :rank_branches, as: :rank_branches
  end
  scope path: '/products' do
    post 'activate', to: 'activate_products#activate_products', as: :activate_products
  end
  scope controller: :pin_jobs, path: '/jobs' do
    post 'pin', action: :pin_jobs, as: :pin_jobs
  end
  match('/jobs/suspend', to: 'suspend_jobs#suspend_jobs', via: :post, as: :suspend_jobs)
  post '/milestones/review', to: 'review_milestones#review_milestones', as: :review_milestones
  match('/stores/transfer', to: 'transfer_stores#transfer_stores', via: :post, as: :transfer_stores)
  resources :budgets, only: [], path: 'budgets', controller: 'suspend_budgets' do
    post 'suspend', on: :collection, action: :suspend_budgets, as: :suspend_budgets
  end
  post '/budgets/suspend/draft', to: 'suspend_budgets#store_suspend_budgets', as: :store_suspend_budgets
  match('/portfolios/settle', to: 'settle_portfolios#settle_portfolios', via: :post, as: :settle_portfolios)
  scope controller: :track_shipments, path: '/shipments' do
    post 'track', action: :track_shipments, as: :track_shipments
  end
  match('/receipts/batch', to: 'batch_receipts#batch_receipts', via: :post, as: :batch_receipts)
  scope controller: :plan_packages, path: '/packages' do
    post 'plan', action: :plan_packages, as: :plan_packages
  end
  scope path: '/programs' do
    post 'resume', to: 'resume_programs#resume_programs', as: :resume_programs
  end
  post '/leases/track', to: 'track_leases#track_leases', as: :track_leases
  resources :courses, only: [], path: 'courses', controller: 'plan_courses' do
    post 'plan', on: :collection, action: :plan_courses, as: :plan_courses
  end
  post '/purchases/restore', to: 'restore_purchases#restore_purchases', as: :restore_purchases
  match('/ratings/finalize', to: 'finalize_ratings#finalize_ratings', via: :post, as: :finalize_ratings)
  post '/positions/suspend', to: 'suspend_positions#suspend_positions', as: :suspend_positions
  scope path: '/reservations' do
    post 'create', to: 'create_reservations#create_reservations', as: :create_reservations
  end
  scope controller: :create_trainings, path: '/trainings' do
    post 'create', action: :create_trainings, as: :create_trainings
  end
  scope path: '/discounts' do
    post 'suspend', to: 'suspend_discounts#suspend_discounts', as: :suspend_discounts
  end
  post '/purchases/reopen', to: 'reopen_purchases#reopen_purchases', as: :reopen_purchases
  scope controller: :create_terms, path: '/terms' do
    post 'create', action: :create_terms, as: :create_terms
  end
  scope path: '/facilities' do
    post 'update', to: 'update_facilities#update_facilities', as: :update_facilities
  end
  match('/payments/extend', to: 'extend_payments#extend_payments', via: :post, as: :extend_payments)
  scope controller: :lock_packages, path: '/packages' do
    post 'lock', action: :lock_packages, as: :lock_packages
  end
  scope path: '/loans' do
    post 'transfer', to: 'transfer_loans#transfer_loans', as: :transfer_loans
  end
  post '/addresses/show', to: 'show_addresses#show_addresses', as: :show_addresses
  post '/terms/pin', to: 'pin_terms#pin_terms', as: :pin_terms
  resources :rentals, only: [], path: 'rentals', controller: 'publish_rentals' do
    post 'publish', on: :collection, action: :publish_rentals, as: :publish_rentals
  end
  match('/vehicles/finalize', to: 'finalize_vehicles#finalize_vehicles', via: :post, as: :finalize_vehicles)
  scope path: '/reviews' do
    post 'merge', to: 'merge_reviews#merge_reviews', as: :merge_reviews
  end
  resources :allocations, only: [], path: 'allocations', controller: 'rate_allocations' do
    post 'rate', on: :collection, action: :rate_allocations, as: :rate_allocations
  end
  post '/tenants/notify', to: 'notify_tenants#notify_tenants', as: :notify_tenants
  scope controller: :unlock_enrollments, path: '/enrollments' do
    post 'unlock', action: :unlock_enrollments, as: :unlock_enrollments
  end
  post '/menus/transfer', to: 'transfer_menus#transfer_menus', as: :transfer_menus
  match('/vendors/suspend', to: 'suspend_vendors#suspend_vendors', via: :post, as: :suspend_vendors)
  post '/reservations/split', to: 'split_reservations#split_reservations', as: :split_reservations
  match('/devices/reassign', to: 'reassign_devices#reassign_devices', via: :post, as: :reassign_devices)
  scope controller: :confirm_categories, path: '/categories' do
    post 'confirm', action: :confirm_categories, as: :confirm_categories
  end
  match('/memberships/split', to: 'split_memberships#split_memberships', via: :post, as: :split_memberships)
  post '/dispatches/approve', to: 'approve_dispatches#approve_dispatches', as: :approve_dispatches
  scope path: '/warehouses' do
    post 'settle', to: 'settle_warehouses#settle_warehouses', as: :settle_warehouses
  end
  scope controller: :lock_programs, path: '/programs' do
    post 'lock', action: :lock_programs, as: :lock_programs
  end
  post '/programs/lock/draft', to: 'lock_programs#store_lock_programs', as: :store_lock_programs
  post '/invoices/create', to: 'create_invoices#create_invoices', as: :create_invoices
  scope path: '/packages' do
    post 'update', to: 'update_packages#update_packages', as: :update_packages
  end
  resources :tours, only: [], path: 'tours', controller: 'batch_tours' do
    post 'batch', on: :collection, action: :batch_tours, as: :batch_tours
  end
  scope controller: :lock_shifts, path: '/shifts' do
    post 'lock', action: :lock_shifts, as: :lock_shifts
  end
  scope path: '/estimates' do
    post 'archive', to: 'archive_estimates#archive_estimates', as: :archive_estimates
  end
  resources :warranties, only: [], path: 'warranties', controller: 'create_warranties' do
    post 'create/*id', on: :collection, action: :create_warranties, as: :create_warranties, format: false
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'restore_enrollments' do
    post 'restore', on: :collection, action: :restore_enrollments, as: :restore_enrollments
  end
  resources :locations, only: [], path: 'locations', controller: 'review_locations' do
    post 'review', on: :collection, action: :review_locations, as: :review_locations
  end
  post '/estimates/estimate', to: 'estimate_estimates#estimate_estimates', as: :estimate_estimates
  resources :estimates, only: [], path: 'estimates', controller: 'finalize_estimates' do
    post 'finalize', on: :collection, action: :finalize_estimates, as: :finalize_estimates
  end
  resources :badges, only: [], path: 'badges', controller: 'hold_badges' do
    post 'hold', on: :collection, action: :hold_badges, as: :hold_badges
  end
  scope path: '/vendors' do
    post 'lock', to: 'lock_vendors#lock_vendors', as: :lock_vendors
  end
  post '/branches/resume', to: 'resume_branches#resume_branches', as: :resume_branches
  scope path: '/reviews' do
    post 'suspend', to: 'suspend_reviews#suspend_reviews', as: :suspend_reviews
  end
  match('/installments/pause', to: 'pause_installments#pause_installments', via: :post, as: :pause_installments)
  resources :discounts, only: [], path: 'discounts', controller: 'reassign_discounts' do
    post 'reassign', on: :collection, action: :reassign_discounts, as: :reassign_discounts
  end
  scope controller: :reassign_tickets, path: '/tickets' do
    post 'reassign', action: :reassign_tickets, as: :reassign_tickets
  end
  resources :promotions, only: [], path: 'promotions', controller: 'list_promotions' do
    post 'list', on: :collection, action: :list_promotions, as: :list_promotions
  end
  post '/partners/transfer/*id', to: 'transfer_partners#transfer_partners', as: :transfer_partners, format: false
  scope controller: :list_leads, path: '/leads' do
    post 'list', action: :list_leads, as: :list_leads
  end
  match('/proposals/assign', to: 'assign_proposals#assign_proposals', via: :post, as: :assign_proposals)
  scope controller: :prioritize_channels, path: '/channels' do
    post 'prioritize', action: :prioritize_channels, as: :prioritize_channels
  end
  scope path: '/trips' do
    post 'tally', to: 'tally_trips#tally_trips', as: :tally_trips
  end
  post '/collections/reconcile', to: 'reconcile_collections#reconcile_collections', as: :reconcile_collections
  scope path: '/inspections' do
    post 'merge/*id', to: 'merge_inspections#merge_inspections', as: :merge_inspections, format: false
  end
  scope controller: :plan_allocations, path: '/allocations' do
    post 'plan', action: :plan_allocations, as: :plan_allocations
  end
  resources :segments, only: [], path: 'segments', controller: 'merge_segments' do
    post 'merge/*id', on: :collection, action: :merge_segments, as: :merge_segments, format: false
  end
  scope path: '/bids' do
    post 'cancel', to: 'cancel_bids#cancel_bids', as: :cancel_bids
  end
  scope controller: :confirm_memberships, path: '/memberships' do
    post 'confirm', action: :confirm_memberships, as: :confirm_memberships
  end
  scope path: '/receipts' do
    post 'update', to: 'update_receipts#update_receipts', as: :update_receipts
  end
  scope path: '/inspections' do
    post 'prioritize', to: 'prioritize_inspections#prioritize_inspections', as: :prioritize_inspections
  end
  scope path: '/installments' do
    post 'cancel', to: 'cancel_installments#cancel_installments', as: :cancel_installments
  end
  post '/jobs/batch', to: 'batch_jobs#batch_jobs', as: :batch_jobs
  scope path: '/balances' do
    post 'close', to: 'close_balances#close_balances', as: :close_balances
  end
  match('/vouchers/plan', to: 'plan_vouchers#plan_vouchers', via: :post, as: :plan_vouchers)
  scope path: '/shifts' do
    post 'unlock', to: 'unlock_shifts#unlock_shifts', as: :unlock_shifts
  end
  post '/payments/reserve', to: 'reserve_payments#reserve_payments', as: :reserve_payments
  resources :bids, only: [], path: 'bids', controller: 'extend_bids' do
    post 'extend', on: :collection, action: :extend_bids, as: :extend_bids
  end
  scope path: '/menus' do
    post 'update', to: 'update_menus#update_menus', as: :update_menus
  end
  scope controller: :restore_tours, path: '/tours' do
    post 'restore', action: :restore_tours, as: :restore_tours
  end
  post '/kits/pin', to: 'pin_kits#pin_kits', as: :pin_kits
  scope controller: :estimate_vehicles, path: '/vehicles' do
    post 'estimate', action: :estimate_vehicles, as: :estimate_vehicles
  end
  resources :patients, only: [], path: 'patients', controller: 'update_patients' do
    post 'update', on: :collection, action: :update_patients, as: :update_patients
  end
  scope controller: :price_returns, path: '/returns' do
    post 'price', action: :price_returns, as: :price_returns
  end
  scope path: '/parcels' do
    post 'pause', to: 'pause_parcels#pause_parcels', as: :pause_parcels
  end
  scope controller: :batch_milestones, path: '/milestones' do
    post 'batch', action: :batch_milestones, as: :batch_milestones
  end
  resources :budgets, only: [], path: 'budgets', controller: 'lock_budgets' do
    post 'lock', on: :collection, action: :lock_budgets, as: :lock_budgets
  end
  post '/budgets/lock/draft', to: 'lock_budgets#store_lock_budgets', as: :store_lock_budgets
  post '/ratings/confirm', to: 'confirm_ratings#confirm_ratings', as: :confirm_ratings
  scope controller: :approve_shipments, path: '/shipments' do
    post 'approve', action: :approve_shipments, as: :approve_shipments
  end
  scope controller: :cancel_deposits, path: '/deposits' do
    post 'cancel', action: :cancel_deposits, as: :cancel_deposits
  end
  resources :units, only: [], path: 'units', controller: 'split_units' do
    post 'split', on: :collection, action: :split_units, as: :split_units
  end
  post '/units/split/draft', to: 'split_units#store_split_units', as: :store_split_units
  resources :locations, only: [], path: 'locations', controller: 'lock_locations' do
    post 'lock', on: :collection, action: :lock_locations, as: :lock_locations
  end
  resources :milestones, only: [], path: 'milestones', controller: 'resume_milestones' do
    post 'resume', on: :collection, action: :resume_milestones, as: :resume_milestones
  end
  scope controller: :estimate_ratings, path: '/ratings' do
    post 'estimate', action: :estimate_ratings, as: :estimate_ratings
  end
  resources :partners, only: [], path: 'partners', controller: 'hold_partners' do
    post 'hold/*id', on: :collection, action: :hold_partners, as: :hold_partners, format: false
  end
  post '/clinics/unlock', to: 'unlock_clinics#unlock_clinics', as: :unlock_clinics
  resources :carts, only: [], path: 'carts', controller: 'reassign_carts' do
    post 'reassign', on: :collection, action: :reassign_carts, as: :reassign_carts
  end
  post '/carts/reassign/draft', to: 'reassign_carts#store_reassign_carts', as: :store_reassign_carts
  post '/shifts/review', to: 'review_shifts#review_shifts', as: :review_shifts
  match('/rewards/pause', to: 'pause_rewards#pause_rewards', via: :post, as: :pause_rewards)
  scope controller: :confirm_fulfillments, path: '/fulfillments' do
    post 'confirm', action: :confirm_fulfillments, as: :confirm_fulfillments
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'create_enrollments' do
    post 'create', on: :collection, action: :create_enrollments, as: :create_enrollments
  end
  match('/projects/schedule', to: 'schedule_projects#schedule_projects', via: :post, as: :schedule_projects)
  match('/departments/confirm', to: 'confirm_departments#confirm_departments', via: :post, as: :confirm_departments)
  scope controller: :tally_tenants, path: '/tenants' do
    post 'tally', action: :tally_tenants, as: :tally_tenants
  end
  match('/milestones/lock', to: 'lock_milestones#lock_milestones', via: :post, as: :lock_milestones)
  resources :loans, only: [], path: 'loans', controller: 'submit_loans' do
    post 'submit', on: :collection, action: :submit_loans, as: :submit_loans
  end
  scope controller: :list_balances, path: '/balances' do
    post 'list', action: :list_balances, as: :list_balances
  end
  match('/courses/summarize', to: 'summarize_courses#summarize_courses', via: :post, as: :summarize_courses)
  match('/tours/reassign', to: 'reassign_tours#reassign_tours', via: :post, as: :reassign_tours)
  post '/tours/reassign/draft', to: 'reassign_tours#store_reassign_tours', as: :store_reassign_tours
  match('/vendors/track/*id', to: 'track_vendors#track_vendors', via: :post, as: :track_vendors, format: false)
  resources :lots, only: [], path: 'lots', controller: 'prioritize_lots' do
    post 'prioritize', on: :collection, action: :prioritize_lots, as: :prioritize_lots
  end
  scope controller: :cancel_visits, path: '/visits' do
    post 'cancel', action: :cancel_visits, as: :cancel_visits
  end
  scope controller: :notify_tasks, path: '/tasks' do
    post 'notify', action: :notify_tasks, as: :notify_tasks
  end
  post '/departments/batch', to: 'batch_departments#batch_departments', as: :batch_departments
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'prioritize_subscriptions' do
    post 'prioritize', on: :collection, action: :prioritize_subscriptions, as: :prioritize_subscriptions
  end
  scope controller: :resume_facilities, path: '/facilities' do
    post 'resume', action: :resume_facilities, as: :resume_facilities
  end
  post '/agreements/merge', to: 'merge_agreements#merge_agreements', as: :merge_agreements
  match('/guests/lock', to: 'lock_guests#lock_guests', via: :post, as: :lock_guests)
  scope controller: :list_partners, path: '/partners' do
    post 'list', action: :list_partners, as: :list_partners
  end
  post '/reservations/batch/*id', to: 'batch_reservations#batch_reservations', as: :batch_reservations, format: false
  match('/tenants/restore', to: 'restore_tenants#restore_tenants', via: :post, as: :restore_tenants)
  match('/listings/approve', to: 'approve_listings#approve_listings', via: :post, as: :approve_listings)
  scope path: '/accounts' do
    post 'suspend', to: 'suspend_accounts#suspend_accounts', as: :suspend_accounts
  end
  scope path: '/proposals' do
    post 'detail', to: 'detail_proposals#detail_proposals', as: :detail_proposals
  end
  scope path: '/products' do
    post 'lock/*id', to: 'lock_products#lock_products', as: :lock_products, format: false
  end
  resources :terms, only: [], path: 'terms', controller: 'reserve_terms' do
    post 'reserve', on: :collection, action: :reserve_terms, as: :reserve_terms
  end
  resources :products, only: [], path: 'products', controller: 'review_products' do
    post 'review', on: :collection, action: :review_products, as: :review_products
  end
  resources :tasks, only: [], path: 'tasks', controller: 'duplicate_tasks' do
    post 'duplicate', on: :collection, action: :duplicate_tasks, as: :duplicate_tasks
  end
  post '/expenses/settle', to: 'settle_expenses#settle_expenses', as: :settle_expenses
  match('/departments/assign', to: 'assign_departments#assign_departments', via: :post, as: :assign_departments)
  match('/assets/transfer', to: 'transfer_assets#transfer_assets', via: :post, as: :transfer_assets)
  scope path: '/customers' do
    post 'create', to: 'create_customers#create_customers', as: :create_customers
  end
  scope controller: :tally_tasks, path: '/tasks' do
    post 'tally', action: :tally_tasks, as: :tally_tasks
  end
  scope controller: :prioritize_terms, path: '/terms' do
    post 'prioritize', action: :prioritize_terms, as: :prioritize_terms
  end
  match('/leads/reassign', to: 'reassign_leads#reassign_leads', via: :post, as: :reassign_leads)
  post '/positions/rank', to: 'rank_positions#rank_positions', as: :rank_positions
  resources :periods, only: [], path: 'periods', controller: 'list_periods' do
    post 'list', on: :collection, action: :list_periods, as: :list_periods
  end
  match('/warehouses/close', to: 'close_warehouses#close_warehouses', via: :post, as: :close_warehouses)
  match('/tours/duplicate', to: 'duplicate_tours#duplicate_tours', via: :post, as: :duplicate_tours)
  resources :allocations, only: [], path: 'allocations', controller: 'extend_allocations' do
    post 'extend', on: :collection, action: :extend_allocations, as: :extend_allocations
  end
  scope controller: :activate_events, path: '/events' do
    post 'activate', action: :activate_events, as: :activate_events
  end
  match('/expenses/suspend', to: 'suspend_expenses#suspend_expenses', via: :post, as: :suspend_expenses)
  scope controller: :plan_departments, path: '/departments' do
    post 'plan', action: :plan_departments, as: :plan_departments
  end
  post '/listings/tally', to: 'tally_listings#tally_listings', as: :tally_listings
  post '/partners/reschedule', to: 'reschedule_partners#reschedule_partners', as: :reschedule_partners
  post '/lots/estimate', to: 'estimate_lots#estimate_lots', as: :estimate_lots
  resources :teams, only: [], path: 'teams', controller: 'resume_teams' do
    post 'resume/*id', on: :collection, action: :resume_teams, as: :resume_teams, format: false
  end
  scope controller: :extend_departments, path: '/departments' do
    post 'extend', action: :extend_departments, as: :extend_departments
  end
  scope controller: :show_agreements, path: '/agreements' do
    post 'show/*id', action: :show_agreements, as: :show_agreements, format: false
  end
  post '/proposals/plan', to: 'plan_proposals#plan_proposals', as: :plan_proposals
  scope path: '/portfolios' do
    post 'schedule', to: 'schedule_portfolios#schedule_portfolios', as: :schedule_portfolios
  end
  post '/packages/summarize', to: 'summarize_packages#summarize_packages', as: :summarize_packages
  post '/orders/suspend', to: 'suspend_orders#suspend_orders', as: :suspend_orders
  scope path: '/wishlists' do
    post 'detail', to: 'detail_wishlists#detail_wishlists', as: :detail_wishlists
  end
  post '/subscriptions/submit', to: 'submit_subscriptions#submit_subscriptions', as: :submit_subscriptions
  scope controller: :finalize_pickups, path: '/pickups' do
    post 'finalize', action: :finalize_pickups, as: :finalize_pickups
  end
  scope controller: :finalize_accounts, path: '/accounts' do
    post 'finalize', action: :finalize_accounts, as: :finalize_accounts
  end
  post '/appointments/merge', to: 'merge_appointments#merge_appointments', as: :merge_appointments
  scope controller: :hold_locations, path: '/locations' do
    post 'hold', action: :hold_locations, as: :hold_locations
  end
  resources :drivers, only: [], path: 'drivers', controller: 'split_drivers' do
    post 'split', on: :collection, action: :split_drivers, as: :split_drivers
  end
  match('/lots/schedule', to: 'schedule_lots#schedule_lots', via: :post, as: :schedule_lots)
  scope controller: :extend_suppliers, path: '/suppliers' do
    post 'extend', action: :extend_suppliers, as: :extend_suppliers
  end
  resources :facilities, only: [], path: 'facilities', controller: 'tally_facilities' do
    post 'tally', on: :collection, action: :tally_facilities, as: :tally_facilities
  end
  scope controller: :show_periods, path: '/periods' do
    post 'show', action: :show_periods, as: :show_periods
  end
  scope path: '/carriers' do
    post 'prioritize/*id', to: 'prioritize_carriers#prioritize_carriers', as: :prioritize_carriers, format: false
  end
  resources :listings, only: [], path: 'listings', controller: 'reassign_listings' do
    post 'reassign', on: :collection, action: :reassign_listings, as: :reassign_listings
  end
  scope path: '/grants' do
    post 'price', to: 'price_grants#price_grants', as: :price_grants
  end
  resources :branches, only: [], path: 'branches', controller: 'confirm_branches' do
    post 'confirm/*id', on: :collection, action: :confirm_branches, as: :confirm_branches, format: false
  end
  post '/milestones/publish', to: 'publish_milestones#publish_milestones', as: :publish_milestones
  post '/surveys/rate', to: 'rate_surveys#rate_surveys', as: :rate_surveys
  scope path: '/departments' do
    post 'rate', to: 'rate_departments#rate_departments', as: :rate_departments
  end
  resources :installments, only: [], path: 'installments', controller: 'confirm_installments' do
    post 'confirm', on: :collection, action: :confirm_installments, as: :confirm_installments
  end
  post '/installments/confirm/draft', to: 'confirm_installments#store_confirm_installments', as: :store_confirm_installments
  match('/payouts/suspend/*id', to: 'suspend_payouts#suspend_payouts', via: :post, as: :suspend_payouts, format: false)
  match('/projects/track/*id', to: 'track_projects#track_projects', via: :post, as: :track_projects, format: false)
  match('/payments/price', to: 'price_payments#price_payments', via: :post, as: :price_payments)
  post '/reservations/transfer', to: 'transfer_reservations#transfer_reservations', as: :transfer_reservations
  post '/courses/detail', to: 'detail_courses#detail_courses', as: :detail_courses
  scope path: '/bids' do
    post 'reserve', to: 'reserve_bids#reserve_bids', as: :reserve_bids
  end
  resources :deliveries, only: [], path: 'deliveries', controller: 'submit_deliveries' do
    post 'submit', on: :collection, action: :submit_deliveries, as: :submit_deliveries
  end
  resources :budgets, only: [], path: 'budgets', controller: 'activate_budgets' do
    post 'activate', on: :collection, action: :activate_budgets, as: :activate_budgets
  end
  resources :listings, only: [], path: 'listings', controller: 'suspend_listings' do
    post 'suspend', on: :collection, action: :suspend_listings, as: :suspend_listings
  end
  match('/campaigns/submit', to: 'submit_campaigns#submit_campaigns', via: :post, as: :submit_campaigns)
  scope controller: :resume_benefits, path: '/benefits' do
    post 'resume', action: :resume_benefits, as: :resume_benefits
  end
  match('/payments/publish', to: 'publish_payments#publish_payments', via: :post, as: :publish_payments)
  resources :reservations, only: [], path: 'reservations', controller: 'settle_reservations' do
    post 'settle', on: :collection, action: :settle_reservations, as: :settle_reservations
  end
  post '/tenants/suspend', to: 'suspend_tenants#suspend_tenants', as: :suspend_tenants
  resources :invoices, only: [], path: 'invoices', controller: 'schedule_invoices' do
    post 'schedule', on: :collection, action: :schedule_invoices, as: :schedule_invoices
  end
  match('/programs/suspend', to: 'suspend_programs#suspend_programs', via: :post, as: :suspend_programs)
  match('/ratings/pause', to: 'pause_ratings#pause_ratings', via: :post, as: :pause_ratings)
  match('/forecasts/list', to: 'list_forecasts#list_forecasts', via: :post, as: :list_forecasts)
  scope controller: :create_jobs, path: '/jobs' do
    post 'create', action: :create_jobs, as: :create_jobs
  end
  resources :addresses, only: [], path: 'addresses', controller: 'pause_addresses' do
    post 'pause', on: :collection, action: :pause_addresses, as: :pause_addresses
  end
  scope controller: :suspend_addresses, path: '/addresses' do
    post 'suspend', action: :suspend_addresses, as: :suspend_addresses
  end
  scope controller: :schedule_fulfillments, path: '/fulfillments' do
    post 'schedule', action: :schedule_fulfillments, as: :schedule_fulfillments
  end
  resources :inspections, only: [], path: 'inspections', controller: 'split_inspections' do
    post 'split', on: :collection, action: :split_inspections, as: :split_inspections
  end
  resources :workorders, only: [], path: 'workorders', controller: 'cancel_workorders' do
    post 'cancel', on: :collection, action: :cancel_workorders, as: :cancel_workorders
  end
  post '/promotions/restore', to: 'restore_promotions#restore_promotions', as: :restore_promotions
  scope controller: :rank_periods, path: '/periods' do
    post 'rank', action: :rank_periods, as: :rank_periods
  end
  post '/locations/estimate', to: 'estimate_locations#estimate_locations', as: :estimate_locations
  match('/returns/reschedule', to: 'reschedule_returns#reschedule_returns', via: :post, as: :reschedule_returns)
  match('/warehouses/extend', to: 'extend_warehouses#extend_warehouses', via: :post, as: :extend_warehouses)
  scope path: '/parcels' do
    post 'activate', to: 'activate_parcels#activate_parcels', as: :activate_parcels
  end
  post '/parcels/activate/draft', to: 'activate_parcels#store_activate_parcels', as: :store_activate_parcels
  resources :leads, only: [], path: 'leads', controller: 'review_leads' do
    post 'review', on: :collection, action: :review_leads, as: :review_leads
  end
  match('/departments/rank/*id', to: 'rank_departments#rank_departments', via: :post, as: :rank_departments, format: false)
  post '/seasons/create', to: 'create_seasons#create_seasons', as: :create_seasons
  match('/portfolios/list', to: 'list_portfolios#list_portfolios', via: :post, as: :list_portfolios)
  resources :assets, only: [], path: 'assets', controller: 'batch_assets' do
    post 'batch', on: :collection, action: :batch_assets, as: :batch_assets
  end
  post '/returns/summarize', to: 'summarize_returns#summarize_returns', as: :summarize_returns
  scope path: '/installments' do
    post 'detail', to: 'detail_installments#detail_installments', as: :detail_installments
  end
  match('/campaigns/list', to: 'list_campaigns#list_campaigns', via: :post, as: :list_campaigns)
  resources :badges, only: [], path: 'badges', controller: 'create_badges' do
    post 'create', on: :collection, action: :create_badges, as: :create_badges
  end
  resources :visits, only: [], path: 'visits', controller: 'approve_visits' do
    post 'approve', on: :collection, action: :approve_visits, as: :approve_visits
  end
  post '/expenses/review', to: 'review_expenses#review_expenses', as: :review_expenses
  post '/venues/update', to: 'update_venues#update_venues', as: :update_venues
  resources :stores, only: [], path: 'stores', controller: 'restore_stores' do
    post 'restore', on: :collection, action: :restore_stores, as: :restore_stores
  end
  post '/memberships/show', to: 'show_memberships#show_memberships', as: :show_memberships
  scope controller: :restore_receipts, path: '/receipts' do
    post 'restore', action: :restore_receipts, as: :restore_receipts
  end
  scope controller: :duplicate_carriers, path: '/carriers' do
    post 'duplicate', action: :duplicate_carriers, as: :duplicate_carriers
  end
  scope controller: :detail_rentals, path: '/rentals' do
    post 'detail', action: :detail_rentals, as: :detail_rentals
  end
  post '/estimates/reconcile', to: 'reconcile_estimates#reconcile_estimates', as: :reconcile_estimates
  scope controller: :show_carts, path: '/carts' do
    post 'show', action: :show_carts, as: :show_carts
  end
  scope path: '/accounts' do
    post 'settle', to: 'settle_accounts#settle_accounts', as: :settle_accounts
  end
  resources :menus, only: [], path: 'menus', controller: 'reassign_menus' do
    post 'reassign/*id', on: :collection, action: :reassign_menus, as: :reassign_menus, format: false
  end
  resources :tasks, only: [], path: 'tasks', controller: 'summarize_tasks' do
    post 'summarize', on: :collection, action: :summarize_tasks, as: :summarize_tasks
  end
  scope controller: :detail_purchases, path: '/purchases' do
    post 'detail', action: :detail_purchases, as: :detail_purchases
  end
  resources :inspections, only: [], path: 'inspections', controller: 'reopen_inspections' do
    post 'reopen', on: :collection, action: :reopen_inspections, as: :reopen_inspections
  end
  post '/channels/approve', to: 'approve_channels#approve_channels', as: :approve_channels
  scope path: '/tickets' do
    post 'show', to: 'show_tickets#show_tickets', as: :show_tickets
  end
  scope controller: :activate_rosters, path: '/rosters' do
    post 'activate', action: :activate_rosters, as: :activate_rosters
  end
  scope controller: :list_orders, path: '/orders' do
    post 'list/*id', action: :list_orders, as: :list_orders, format: false
  end
  post '/tours/notify', to: 'notify_tours#notify_tours', as: :notify_tours
  post '/invoices/summarize', to: 'summarize_invoices#summarize_invoices', as: :summarize_invoices
  match('/venues/reopen', to: 'reopen_venues#reopen_venues', via: :post, as: :reopen_venues)
  post '/venues/reopen/draft', to: 'reopen_venues#store_reopen_venues', as: :store_reopen_venues
  resources :pickups, only: [], path: 'pickups', controller: 'resume_pickups' do
    post 'resume', on: :collection, action: :resume_pickups, as: :resume_pickups
  end
  scope path: '/fulfillments' do
    post 'reconcile', to: 'reconcile_fulfillments#reconcile_fulfillments', as: :reconcile_fulfillments
  end
  scope path: '/programs' do
    post 'restore', to: 'restore_programs#restore_programs', as: :restore_programs
  end
  scope controller: :reassign_reviews, path: '/reviews' do
    post 'reassign', action: :reassign_reviews, as: :reassign_reviews
  end
  match('/campaigns/reschedule', to: 'reschedule_campaigns#reschedule_campaigns', via: :post, as: :reschedule_campaigns)
  scope controller: :review_departments, path: '/departments' do
    post 'review', action: :review_departments, as: :review_departments
  end
  scope controller: :cancel_allocations, path: '/allocations' do
    post 'cancel', action: :cancel_allocations, as: :cancel_allocations
  end
  post '/returns/rank', to: 'rank_returns#rank_returns', as: :rank_returns
  scope controller: :price_units, path: '/units' do
    post 'price', action: :price_units, as: :price_units
  end
  match('/devices/tally', to: 'tally_devices#tally_devices', via: :post, as: :tally_devices)
  scope controller: :review_fulfillments, path: '/fulfillments' do
    post 'review', action: :review_fulfillments, as: :review_fulfillments
  end
  match('/claims/rank', to: 'rank_claims#rank_claims', via: :post, as: :rank_claims)
  scope controller: :detail_batches, path: '/batches' do
    post 'detail', action: :detail_batches, as: :detail_batches
  end
  post '/batches/detail/draft', to: 'detail_batches#store_detail_batches', as: :store_detail_batches
  resources :promotions, only: [], path: 'promotions', controller: 'confirm_promotions' do
    post 'confirm', on: :collection, action: :confirm_promotions, as: :confirm_promotions
  end
  match('/itineraries/reserve', to: 'reserve_itineraries#reserve_itineraries', via: :post, as: :reserve_itineraries)
  post '/segments/rate', to: 'rate_segments#rate_segments', as: :rate_segments
  resources :appointments, only: [], path: 'appointments', controller: 'transfer_appointments' do
    post 'transfer', on: :collection, action: :transfer_appointments, as: :transfer_appointments
  end
  scope path: '/coupons' do
    post 'review', to: 'review_coupons#review_coupons', as: :review_coupons
  end
  scope controller: :confirm_estimates, path: '/estimates' do
    post 'confirm', action: :confirm_estimates, as: :confirm_estimates
  end
  scope controller: :price_warehouses, path: '/warehouses' do
    post 'price', action: :price_warehouses, as: :price_warehouses
  end
  post '/warehouses/price/draft', to: 'price_warehouses#store_price_warehouses', as: :store_price_warehouses
  scope path: '/drivers' do
    post 'close', to: 'close_drivers#close_drivers', as: :close_drivers
  end
  resources :vehicles, only: [], path: 'vehicles', controller: 'resume_vehicles' do
    post 'resume', on: :collection, action: :resume_vehicles, as: :resume_vehicles
  end
  scope controller: :reassign_reservations, path: '/reservations' do
    post 'reassign', action: :reassign_reservations, as: :reassign_reservations
  end
  resources :pickups, only: [], path: 'pickups', controller: 'batch_pickups' do
    post 'batch', on: :collection, action: :batch_pickups, as: :batch_pickups
  end
  scope path: '/pickups' do
    post 'extend', to: 'extend_pickups#extend_pickups', as: :extend_pickups
  end
  post '/addresses/reserve', to: 'reserve_addresses#reserve_addresses', as: :reserve_addresses
  match('/payments/cancel', to: 'cancel_payments#cancel_payments', via: :post, as: :cancel_payments)
  post '/pickups/publish', to: 'publish_pickups#publish_pickups', as: :publish_pickups
  resources :visits, only: [], path: 'visits', controller: 'reassign_visits' do
    post 'reassign', on: :collection, action: :reassign_visits, as: :reassign_visits
  end
  scope path: '/leads' do
    post 'tally', to: 'tally_leads#tally_leads', as: :tally_leads
  end
  post '/periods/settle/*id', to: 'settle_periods#settle_periods', as: :settle_periods, format: false
  scope controller: :reopen_campaigns, path: '/campaigns' do
    post 'reopen', action: :reopen_campaigns, as: :reopen_campaigns
  end
  post '/campaigns/reopen/draft', to: 'reopen_campaigns#store_reopen_campaigns', as: :store_reopen_campaigns
  resources :rentals, only: [], path: 'rentals', controller: 'tally_rentals' do
    post 'tally', on: :collection, action: :tally_rentals, as: :tally_rentals
  end
  post '/rentals/tally/draft', to: 'tally_rentals#store_tally_rentals', as: :store_tally_rentals
  resources :refunds, only: [], path: 'refunds', controller: 'settle_refunds' do
    post 'settle', on: :collection, action: :settle_refunds, as: :settle_refunds
  end
  match('/events/close', to: 'close_events#close_events', via: :post, as: :close_events)
  scope path: '/trainings' do
    post 'summarize', to: 'summarize_trainings#summarize_trainings', as: :summarize_trainings
  end
  match('/carts/reserve', to: 'reserve_carts#reserve_carts', via: :post, as: :reserve_carts)
  resources :workorders, only: [], path: 'workorders', controller: 'create_workorders' do
    post 'create', on: :collection, action: :create_workorders, as: :create_workorders
  end
  resources :collections, only: [], path: 'collections', controller: 'settle_collections' do
    post 'settle', on: :collection, action: :settle_collections, as: :settle_collections
  end
  resources :branches, only: [], path: 'branches', controller: 'unlock_branches' do
    post 'unlock', on: :collection, action: :unlock_branches, as: :unlock_branches
  end
  resources :plans, only: [], path: 'plans', controller: 'approve_plans' do
    post 'approve/*id', on: :collection, action: :approve_plans, as: :approve_plans, format: false
  end
  scope path: '/partners' do
    post 'submit', to: 'submit_partners#submit_partners', as: :submit_partners
  end
  match('/fleets/tally', to: 'tally_fleets#tally_fleets', via: :post, as: :tally_fleets)
  scope path: '/expenses' do
    post 'rate', to: 'rate_expenses#rate_expenses', as: :rate_expenses
  end
  post '/credits/estimate', to: 'estimate_credits#estimate_credits', as: :estimate_credits
  resources :rentals, only: [], path: 'rentals', controller: 'rank_rentals' do
    post 'rank', on: :collection, action: :rank_rentals, as: :rank_rentals
  end
  scope controller: :finalize_lots, path: '/lots' do
    post 'finalize', action: :finalize_lots, as: :finalize_lots
  end
  resources :budgets, only: [], path: 'budgets', controller: 'list_budgets' do
    post 'list', on: :collection, action: :list_budgets, as: :list_budgets
  end
  post '/budgets/list/draft', to: 'list_budgets#store_list_budgets', as: :store_list_budgets
  match('/forecasts/activate', to: 'activate_forecasts#activate_forecasts', via: :post, as: :activate_forecasts)
  match('/trainings/suspend', to: 'suspend_trainings#suspend_trainings', via: :post, as: :suspend_trainings)
  post '/rewards/prioritize', to: 'prioritize_rewards#prioritize_rewards', as: :prioritize_rewards
  match('/guests/close', to: 'close_guests#close_guests', via: :post, as: :close_guests)
  resources :estimates, only: [], path: 'estimates', controller: 'show_estimates' do
    post 'show', on: :collection, action: :show_estimates, as: :show_estimates
  end
  scope controller: :merge_rentals, path: '/rentals' do
    post 'merge', action: :merge_rentals, as: :merge_rentals
  end
  post '/enrollments/track', to: 'track_enrollments#track_enrollments', as: :track_enrollments
  match('/loans/pause', to: 'pause_loans#pause_loans', via: :post, as: :pause_loans)
  post '/kits/summarize', to: 'summarize_kits#summarize_kits', as: :summarize_kits
  scope controller: :close_donations, path: '/donations' do
    post 'close', action: :close_donations, as: :close_donations
  end
  resources :parcels, only: [], path: 'parcels', controller: 'detail_parcels' do
    post 'detail', on: :collection, action: :detail_parcels, as: :detail_parcels
  end
  resources :workorders, only: [], path: 'workorders', controller: 'submit_workorders' do
    post 'submit', on: :collection, action: :submit_workorders, as: :submit_workorders
  end
  post '/devices/list', to: 'list_devices#list_devices', as: :list_devices
  post '/devices/list/draft', to: 'list_devices#store_list_devices', as: :store_list_devices
  scope controller: :extend_contracts, path: '/contracts' do
    post 'extend', action: :extend_contracts, as: :extend_contracts
  end
  scope path: '/pickups' do
    post 'pause', to: 'pause_pickups#pause_pickups', as: :pause_pickups
  end
  scope controller: :archive_positions, path: '/positions' do
    post 'archive', action: :archive_positions, as: :archive_positions
  end
  match('/refunds/resume', to: 'resume_refunds#resume_refunds', via: :post, as: :resume_refunds)
  resources :suppliers, only: [], path: 'suppliers', controller: 'reserve_suppliers' do
    post 'reserve', on: :collection, action: :reserve_suppliers, as: :reserve_suppliers
  end
  post '/transfers/tally', to: 'tally_transfers#tally_transfers', as: :tally_transfers
  post '/transfers/tally/draft', to: 'tally_transfers#store_tally_transfers', as: :store_tally_transfers
  scope controller: :reassign_deposits, path: '/deposits' do
    post 'reassign', action: :reassign_deposits, as: :reassign_deposits
  end
  post '/addresses/extend', to: 'extend_addresses#extend_addresses', as: :extend_addresses
  match('/lessons/detail', to: 'detail_lessons#detail_lessons', via: :post, as: :detail_lessons)
  resources :packages, only: [], path: 'packages', controller: 'pause_packages' do
    post 'pause', on: :collection, action: :pause_packages, as: :pause_packages
  end
  scope path: '/dispatches' do
    post 'review', to: 'review_dispatches#review_dispatches', as: :review_dispatches
  end
  post '/dispatches/review/draft', to: 'review_dispatches#store_review_dispatches', as: :store_review_dispatches
  resources :deliveries, only: [], path: 'deliveries', controller: 'extend_deliveries' do
    post 'extend', on: :collection, action: :extend_deliveries, as: :extend_deliveries
  end
  match('/courses/restore', to: 'restore_courses#restore_courses', via: :post, as: :restore_courses)
  scope controller: :update_customers, path: '/customers' do
    post 'update', action: :update_customers, as: :update_customers
  end
  resources :discounts, only: [], path: 'discounts', controller: 'rate_discounts' do
    post 'rate', on: :collection, action: :rate_discounts, as: :rate_discounts
  end
  scope controller: :review_periods, path: '/periods' do
    post 'review', action: :review_periods, as: :review_periods
  end
  scope path: '/devices' do
    post 'plan', to: 'plan_devices#plan_devices', as: :plan_devices
  end
  post '/purchases/track', to: 'track_purchases#track_purchases', as: :track_purchases
  scope path: '/periods' do
    post 'archive', to: 'archive_periods#archive_periods', as: :archive_periods
  end
  match('/leads/finalize', to: 'finalize_leads#finalize_leads', via: :post, as: :finalize_leads)
  resources :shifts, only: [], path: 'shifts', controller: 'split_shifts' do
    post 'split', on: :collection, action: :split_shifts, as: :split_shifts
  end
  scope path: '/kits' do
    post 'publish', to: 'publish_kits#publish_kits', as: :publish_kits
  end
  post '/lessons/restore', to: 'restore_lessons#restore_lessons', as: :restore_lessons
  scope controller: :estimate_returns, path: '/returns' do
    post 'estimate', action: :estimate_returns, as: :estimate_returns
  end
  resources :payments, only: [], path: 'payments', controller: 'duplicate_payments' do
    post 'duplicate', on: :collection, action: :duplicate_payments, as: :duplicate_payments
  end
  post '/payments/duplicate/draft', to: 'duplicate_payments#store_duplicate_payments', as: :store_duplicate_payments
  resources :proposals, only: [], path: 'proposals', controller: 'batch_proposals' do
    post 'batch', on: :collection, action: :batch_proposals, as: :batch_proposals
  end
  scope controller: :cancel_projects, path: '/projects' do
    post 'cancel/*id', action: :cancel_projects, as: :cancel_projects, format: false
  end
  match('/budgets/duplicate', to: 'duplicate_budgets#duplicate_budgets', via: :post, as: :duplicate_budgets)
  scope controller: :suspend_allocations, path: '/allocations' do
    post 'suspend', action: :suspend_allocations, as: :suspend_allocations
  end
  post '/tours/tally', to: 'tally_tours#tally_tours', as: :tally_tours
  scope path: '/tickets' do
    post 'prioritize', to: 'prioritize_tickets#prioritize_tickets', as: :prioritize_tickets
  end
  match('/suppliers/activate', to: 'activate_suppliers#activate_suppliers', via: :post, as: :activate_suppliers)
  post '/menus/extend', to: 'extend_menus#extend_menus', as: :extend_menus
  post '/menus/extend/draft', to: 'extend_menus#store_extend_menus', as: :store_extend_menus
  match('/refunds/submit', to: 'submit_refunds#submit_refunds', via: :post, as: :submit_refunds)
  resources :leads, only: [], path: 'leads', controller: 'reopen_leads' do
    post 'reopen', on: :collection, action: :reopen_leads, as: :reopen_leads
  end
  resources :bookings, only: [], path: 'bookings', controller: 'resume_bookings' do
    post 'resume', on: :collection, action: :resume_bookings, as: :resume_bookings
  end
  post '/workorders/assign', to: 'assign_workorders#assign_workorders', as: :assign_workorders
  resources :accounts, only: [], path: 'accounts', controller: 'notify_accounts' do
    post 'notify', on: :collection, action: :notify_accounts, as: :notify_accounts
  end
  resources :promotions, only: [], path: 'promotions', controller: 'batch_promotions' do
    post 'batch', on: :collection, action: :batch_promotions, as: :batch_promotions
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'transfer_warehouses' do
    post 'transfer', on: :collection, action: :transfer_warehouses, as: :transfer_warehouses
  end
  resources :carts, only: [], path: 'carts', controller: 'reschedule_carts' do
    post 'reschedule', on: :collection, action: :reschedule_carts, as: :reschedule_carts
  end
  resources :patients, only: [], path: 'patients', controller: 'resume_patients' do
    post 'resume', on: :collection, action: :resume_patients, as: :resume_patients
  end
  scope controller: :cancel_positions, path: '/positions' do
    post 'cancel', action: :cancel_positions, as: :cancel_positions
  end
  post '/prices/rank', to: 'rank_prices#rank_prices', as: :rank_prices
  scope controller: :resume_agreements, path: '/agreements' do
    post 'resume', action: :resume_agreements, as: :resume_agreements
  end
  post '/products/unlock', to: 'unlock_products#unlock_products', as: :unlock_products
  resources :trips, only: [], path: 'trips', controller: 'finalize_trips' do
    post 'finalize', on: :collection, action: :finalize_trips, as: :finalize_trips
  end
  scope controller: :notify_fulfillments, path: '/fulfillments' do
    post 'notify', action: :notify_fulfillments, as: :notify_fulfillments
  end
  post '/fulfillments/notify/draft', to: 'notify_fulfillments#store_notify_fulfillments', as: :store_notify_fulfillments
  resources :invoices, only: [], path: 'invoices', controller: 'archive_invoices' do
    post 'archive', on: :collection, action: :archive_invoices, as: :archive_invoices
  end
  scope controller: :rate_guests, path: '/guests' do
    post 'rate', action: :rate_guests, as: :rate_guests
  end
  scope controller: :merge_departments, path: '/departments' do
    post 'merge', action: :merge_departments, as: :merge_departments
  end
  post '/products/list', to: 'list_products#list_products', as: :list_products
  resources :courses, only: [], path: 'courses', controller: 'reconcile_courses' do
    post 'reconcile', on: :collection, action: :reconcile_courses, as: :reconcile_courses
  end
  scope path: '/memberships' do
    post 'plan', to: 'plan_memberships#plan_memberships', as: :plan_memberships
  end
  scope path: '/payments' do
    post 'schedule', to: 'schedule_payments#schedule_payments', as: :schedule_payments
  end
  resources :tickets, only: [], path: 'tickets', controller: 'lock_tickets' do
    post 'lock', on: :collection, action: :lock_tickets, as: :lock_tickets
  end
  resources :tours, only: [], path: 'tours', controller: 'show_tours' do
    post 'show', on: :collection, action: :show_tours, as: :show_tours
  end
  match('/vouchers/cancel', to: 'cancel_vouchers#cancel_vouchers', via: :post, as: :cancel_vouchers)
  scope controller: :detail_subscriptions, path: '/subscriptions' do
    post 'detail', action: :detail_subscriptions, as: :detail_subscriptions
  end
  post '/vendors/close', to: 'close_vendors#close_vendors', as: :close_vendors
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'archive_fulfillments' do
    post 'archive', on: :collection, action: :archive_fulfillments, as: :archive_fulfillments
  end
  match('/loans/notify', to: 'notify_loans#notify_loans', via: :post, as: :notify_loans)
  post '/collections/price', to: 'price_collections#price_collections', as: :price_collections
  resources :courses, only: [], path: 'courses', controller: 'rate_courses' do
    post 'rate/*id', on: :collection, action: :rate_courses, as: :rate_courses, format: false
  end
  scope controller: :create_patients, path: '/patients' do
    post 'create', action: :create_patients, as: :create_patients
  end
  scope path: '/lessons' do
    post 'reserve', to: 'reserve_lessons#reserve_lessons', as: :reserve_lessons
  end
  scope controller: :resume_positions, path: '/positions' do
    post 'resume', action: :resume_positions, as: :resume_positions
  end
end
