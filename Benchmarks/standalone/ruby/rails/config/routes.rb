Rails.application.routes.draw do
  resources :benefits, only: [], path: 'benefits', controller: 'plan_benefits' do
    post 'plan', on: :collection, action: :plan_benefits, as: :plan_benefits
  end
  resources :courses, only: [], path: 'courses', controller: 'confirm_courses' do
    post 'confirm', on: :collection, action: :confirm_courses, as: :confirm_courses
  end
  scope path: '/donations' do
    post 'activate', to: 'activate_donations#activate_donations', as: :activate_donations
  end
  resources :parcels, only: [], path: 'parcels', controller: 'summarize_parcels' do
    post 'summarize', on: :collection, action: :summarize_parcels, as: :summarize_parcels
  end
  post '/periods/estimate', to: 'estimate_periods#estimate_periods', as: :estimate_periods
  post '/wishlists/merge', to: 'merge_wishlists#merge_wishlists', as: :merge_wishlists
  post '/wishlists/merge/draft', to: 'merge_wishlists#store_merge_wishlists', as: :store_merge_wishlists
  resources :prices, only: [], path: 'prices', controller: 'extend_prices' do
    post 'extend', on: :collection, action: :extend_prices, as: :extend_prices
  end
  resources :rosters, only: [], path: 'rosters', controller: 'merge_rosters' do
    post 'merge', on: :collection, action: :merge_rosters, as: :merge_rosters
  end
  post '/rosters/merge/draft', to: 'merge_rosters#store_merge_rosters', as: :store_merge_rosters
  scope path: '/vehicles' do
    post 'pause', to: 'pause_vehicles#pause_vehicles', as: :pause_vehicles
  end
  match('/prescriptions/confirm', to: 'confirm_prescriptions#confirm_prescriptions', via: :post, as: :confirm_prescriptions)
  scope path: '/memberships' do
    post 'price', to: 'price_memberships#price_memberships', as: :price_memberships
  end
  scope path: '/branches' do
    post 'resume', to: 'resume_branches#resume_branches', as: :resume_branches
  end
  resources :partners, only: [], path: 'partners', controller: 'pause_partners' do
    post 'pause', on: :collection, action: :pause_partners, as: :pause_partners
  end
  resources :stores, only: [], path: 'stores', controller: 'confirm_stores' do
    post 'confirm', on: :collection, action: :confirm_stores, as: :confirm_stores
  end
  scope path: '/customers' do
    post 'extend', to: 'extend_customers#extend_customers', as: :extend_customers
  end
  post '/deliveries/approve', to: 'approve_deliveries#approve_deliveries', as: :approve_deliveries
  resources :branches, only: [], path: 'branches', controller: 'hold_branches' do
    post 'hold', on: :collection, action: :hold_branches, as: :hold_branches
  end
  resources :rosters, only: [], path: 'rosters', controller: 'reassign_rosters' do
    post 'reassign', on: :collection, action: :reassign_rosters, as: :reassign_rosters
  end
  post '/bookings/rate', to: 'rate_bookings#rate_bookings', as: :rate_bookings
  post '/bookings/confirm', to: 'confirm_bookings#confirm_bookings', as: :confirm_bookings
  match('/subscriptions/publish', to: 'publish_subscriptions#publish_subscriptions', via: :post, as: :publish_subscriptions)
  post '/kits/unlock', to: 'unlock_kits#unlock_kits', as: :unlock_kits
  resources :enrollments, only: [], path: 'enrollments', controller: 'create_enrollments' do
    post 'create', on: :collection, action: :create_enrollments, as: :create_enrollments
  end
  post '/reservations/batch', to: 'batch_reservations#batch_reservations', as: :batch_reservations
  match('/budgets/plan', to: 'plan_budgets#plan_budgets', via: :post, as: :plan_budgets)
  match('/subscriptions/submit', to: 'submit_subscriptions#submit_subscriptions', via: :post, as: :submit_subscriptions)
  scope path: '/allocations' do
    post 'track', to: 'track_allocations#track_allocations', as: :track_allocations
  end
  post '/inspections/hold', to: 'hold_inspections#hold_inspections', as: :hold_inspections
  resources :donations, only: [], path: 'donations', controller: 'update_donations' do
    post 'update', on: :collection, action: :update_donations, as: :update_donations
  end
  scope path: '/receipts' do
    post 'publish', to: 'publish_receipts#publish_receipts', as: :publish_receipts
  end
  post '/suppliers/lock', to: 'lock_suppliers#lock_suppliers', as: :lock_suppliers
  scope path: '/periods' do
    post 'approve', to: 'approve_periods#approve_periods', as: :approve_periods
  end
  match('/courses/suspend', to: 'suspend_courses#suspend_courses', via: :post, as: :suspend_courses)
  post '/itineraries/extend', to: 'extend_itineraries#extend_itineraries', as: :extend_itineraries
  post '/channels/cancel', to: 'cancel_channels#cancel_channels', as: :cancel_channels
  match('/jobs/detail', to: 'detail_jobs#detail_jobs', via: :post, as: :detail_jobs)
  scope path: '/terms' do
    post 'list', to: 'list_terms#list_terms', as: :list_terms
  end
  post '/vendors/settle', to: 'settle_vendors#settle_vendors', as: :settle_vendors
  post '/payments/rank', to: 'rank_payments#rank_payments', as: :rank_payments
  scope path: '/payments' do
    post 'confirm', to: 'confirm_payments#confirm_payments', as: :confirm_payments
  end
  resources :wishlists, only: [], path: 'wishlists', controller: 'restore_wishlists' do
    post 'restore', on: :collection, action: :restore_wishlists, as: :restore_wishlists
  end
  resources :carts, only: [], path: 'carts', controller: 'merge_carts' do
    post 'merge', on: :collection, action: :merge_carts, as: :merge_carts
  end
  post '/itineraries/restore', to: 'restore_itineraries#restore_itineraries', as: :restore_itineraries
  post '/visits/restore', to: 'restore_visits#restore_visits', as: :restore_visits
  resources :purchases, only: [], path: 'purchases', controller: 'list_purchases' do
    post 'list', on: :collection, action: :list_purchases, as: :list_purchases
  end
  resources :parcels, only: [], path: 'parcels', controller: 'pin_parcels' do
    post 'pin', on: :collection, action: :pin_parcels, as: :pin_parcels
  end
  match('/prescriptions/update', to: 'update_prescriptions#update_prescriptions', via: :post, as: :update_prescriptions)
  resources :payments, only: [], path: 'payments', controller: 'resume_payments' do
    post 'resume', on: :collection, action: :resume_payments, as: :resume_payments
  end
  post '/kits/pause', to: 'pause_kits#pause_kits', as: :pause_kits
  match('/shipments/restore', to: 'restore_shipments#restore_shipments', via: :post, as: :restore_shipments)
  resources :badges, only: [], path: 'badges', controller: 'tally_badges' do
    post 'tally/*id', on: :collection, action: :tally_badges, as: :tally_badges, format: false
  end
  resources :pledges, only: [], path: 'pledges', controller: 'tally_pledges' do
    post 'tally', on: :collection, action: :tally_pledges, as: :tally_pledges
  end
  resources :invoices, only: [], path: 'invoices', controller: 'pin_invoices' do
    post 'pin', on: :collection, action: :pin_invoices, as: :pin_invoices
  end
  resources :claims, only: [], path: 'claims', controller: 'activate_claims' do
    post 'activate', on: :collection, action: :activate_claims, as: :activate_claims
  end
  match('/vehicles/rank', to: 'rank_vehicles#rank_vehicles', via: :post, as: :rank_vehicles)
  match('/refunds/confirm', to: 'confirm_refunds#confirm_refunds', via: :post, as: :confirm_refunds)
  post '/plans/track/*id', to: 'track_plans#track_plans', as: :track_plans, format: false
  scope path: '/rentals' do
    post 'merge', to: 'merge_rentals#merge_rentals', as: :merge_rentals
  end
  scope path: '/trainings' do
    post 'reserve', to: 'reserve_trainings#reserve_trainings', as: :reserve_trainings
  end
  match('/devices/settle', to: 'settle_devices#settle_devices', via: :post, as: :settle_devices)
  resources :rewards, only: [], path: 'rewards', controller: 'estimate_rewards' do
    post 'estimate', on: :collection, action: :estimate_rewards, as: :estimate_rewards
  end
  post '/rewards/estimate/draft', to: 'estimate_rewards#store_estimate_rewards', as: :store_estimate_rewards
  scope path: '/workorders' do
    post 'rank', to: 'rank_workorders#rank_workorders', as: :rank_workorders
  end
  resources :branches, only: [], path: 'branches', controller: 'estimate_branches' do
    post 'estimate', on: :collection, action: :estimate_branches, as: :estimate_branches
  end
  resources :categories, only: [], path: 'categories', controller: 'detail_categories' do
    post 'detail', on: :collection, action: :detail_categories, as: :detail_categories
  end
  resources :rentals, only: [], path: 'rentals', controller: 'pin_rentals' do
    post 'pin', on: :collection, action: :pin_rentals, as: :pin_rentals
  end
  post '/allocations/reserve', to: 'reserve_allocations#reserve_allocations', as: :reserve_allocations
  post '/trainings/detail', to: 'detail_trainings#detail_trainings', as: :detail_trainings
  resources :portfolios, only: [], path: 'portfolios', controller: 'plan_portfolios' do
    post 'plan', on: :collection, action: :plan_portfolios, as: :plan_portfolios
  end
  resources :appointments, only: [], path: 'appointments', controller: 'pause_appointments' do
    post 'pause', on: :collection, action: :pause_appointments, as: :pause_appointments
  end
  match('/leases/batch', to: 'batch_leases#batch_leases', via: :post, as: :batch_leases)
  post '/contracts/reassign', to: 'reassign_contracts#reassign_contracts', as: :reassign_contracts
  post '/tenants/reassign', to: 'reassign_tenants#reassign_tenants', as: :reassign_tenants
  post '/tenants/transfer', to: 'transfer_tenants#transfer_tenants', as: :transfer_tenants
  post '/tasks/pin', to: 'pin_tasks#pin_tasks', as: :pin_tasks
  resources :registrations, only: [], path: 'registrations', controller: 'hold_registrations' do
    post 'hold', on: :collection, action: :hold_registrations, as: :hold_registrations
  end
  resources :badges, only: [], path: 'badges', controller: 'prioritize_badges' do
    post 'prioritize', on: :collection, action: :prioritize_badges, as: :prioritize_badges
  end
  resources :listings, only: [], path: 'listings', controller: 'rate_listings' do
    post 'rate', on: :collection, action: :rate_listings, as: :rate_listings
  end
  scope path: '/bids' do
    post 'update', to: 'update_bids#update_bids', as: :update_bids
  end
  resources :vehicles, only: [], path: 'vehicles', controller: 'pin_vehicles' do
    post 'pin', on: :collection, action: :pin_vehicles, as: :pin_vehicles
  end
  scope path: '/listings' do
    post 'finalize', to: 'finalize_listings#finalize_listings', as: :finalize_listings
  end
  scope path: '/positions' do
    post 'tally', to: 'tally_positions#tally_positions', as: :tally_positions
  end
  scope path: '/coupons' do
    post 'duplicate', to: 'duplicate_coupons#duplicate_coupons', as: :duplicate_coupons
  end
  post '/payments/assign', to: 'assign_payments#assign_payments', as: :assign_payments
  resources :drivers, only: [], path: 'drivers', controller: 'detail_drivers' do
    post 'detail', on: :collection, action: :detail_drivers, as: :detail_drivers
  end
  resources :collections, only: [], path: 'collections', controller: 'submit_collections' do
    post 'submit', on: :collection, action: :submit_collections, as: :submit_collections
  end
  match('/courses/show', to: 'show_courses#show_courses', via: :post, as: :show_courses)
  post '/vouchers/batch', to: 'batch_vouchers#batch_vouchers', as: :batch_vouchers
  scope controller: :detail_purchases, path: '/purchases' do
    post 'detail', action: :detail_purchases, as: :detail_purchases
  end
  match('/loans/assign', to: 'assign_loans#assign_loans', via: :post, as: :assign_loans)
  scope controller: :submit_orders, path: '/orders' do
    post 'submit', action: :submit_orders, as: :submit_orders
  end
  match('/pickups/show', to: 'show_pickups#show_pickups', via: :post, as: :show_pickups)
  scope path: '/grants' do
    post 'show', to: 'show_grants#show_grants', as: :show_grants
  end
  resources :guests, only: [], path: 'guests', controller: 'detail_guests' do
    post 'detail', on: :collection, action: :detail_guests, as: :detail_guests
  end
  resources :bookings, only: [], path: 'bookings', controller: 'activate_bookings' do
    post 'activate', on: :collection, action: :activate_bookings, as: :activate_bookings
  end
  post '/teams/assign', to: 'assign_teams#assign_teams', as: :assign_teams
  resources :projects, only: [], path: 'projects', controller: 'reconcile_projects' do
    post 'reconcile', on: :collection, action: :reconcile_projects, as: :reconcile_projects
  end
  post '/projects/reconcile/draft', to: 'reconcile_projects#store_reconcile_projects', as: :store_reconcile_projects
  post '/prices/tally', to: 'tally_prices#tally_prices', as: :tally_prices
  scope path: '/plans' do
    post 'price', to: 'price_plans#price_plans', as: :price_plans
  end
  scope path: '/periods' do
    post 'rank', to: 'rank_periods#rank_periods', as: :rank_periods
  end
  scope path: '/wishlists' do
    post 'tally', to: 'tally_wishlists#tally_wishlists', as: :tally_wishlists
  end
  post '/prescriptions/notify', to: 'notify_prescriptions#notify_prescriptions', as: :notify_prescriptions
  scope controller: :batch_vehicles, path: '/vehicles' do
    post 'batch', action: :batch_vehicles, as: :batch_vehicles
  end
  scope controller: :suspend_tenants, path: '/tenants' do
    post 'suspend', action: :suspend_tenants, as: :suspend_tenants
  end
  post '/tenants/suspend/draft', to: 'suspend_tenants#store_suspend_tenants', as: :store_suspend_tenants
  scope controller: :reserve_segments, path: '/segments' do
    post 'reserve', action: :reserve_segments, as: :reserve_segments
  end
  match('/deliveries/show', to: 'show_deliveries#show_deliveries', via: :post, as: :show_deliveries)
  match('/deliveries/plan', to: 'plan_deliveries#plan_deliveries', via: :post, as: :plan_deliveries)
  scope controller: :batch_portfolios, path: '/portfolios' do
    post 'batch', action: :batch_portfolios, as: :batch_portfolios
  end
  post '/registrations/create/*id', to: 'create_registrations#create_registrations', as: :create_registrations, format: false
  scope path: '/invoices' do
    post 'notify', to: 'notify_invoices#notify_invoices', as: :notify_invoices
  end
  scope path: '/pledges' do
    post 'notify', to: 'notify_pledges#notify_pledges', as: :notify_pledges
  end
  scope controller: :reserve_reviews, path: '/reviews' do
    post 'reserve', action: :reserve_reviews, as: :reserve_reviews
  end
  scope controller: :review_credits, path: '/credits' do
    post 'review', action: :review_credits, as: :review_credits
  end
  post '/badges/approve', to: 'approve_badges#approve_badges', as: :approve_badges
  match('/kits/price', to: 'price_kits#price_kits', via: :post, as: :price_kits)
  resources :facilities, only: [], path: 'facilities', controller: 'extend_facilities' do
    post 'extend', on: :collection, action: :extend_facilities, as: :extend_facilities
  end
  post '/pledges/plan', to: 'plan_pledges#plan_pledges', as: :plan_pledges
  match('/listings/archive', to: 'archive_listings#archive_listings', via: :post, as: :archive_listings)
  scope controller: :reconcile_pickups, path: '/pickups' do
    post 'reconcile', action: :reconcile_pickups, as: :reconcile_pickups
  end
  match('/kits/detail', to: 'detail_kits#detail_kits', via: :post, as: :detail_kits)
  post '/milestones/price', to: 'price_milestones#price_milestones', as: :price_milestones
  post '/segments/reconcile', to: 'reconcile_segments#reconcile_segments', as: :reconcile_segments
  scope controller: :confirm_warranties, path: '/warranties' do
    post 'confirm', action: :confirm_warranties, as: :confirm_warranties
  end
  resources :ratings, only: [], path: 'ratings', controller: 'update_ratings' do
    post 'update', on: :collection, action: :update_ratings, as: :update_ratings
  end
  scope controller: :assign_estimates, path: '/estimates' do
    post 'assign', action: :assign_estimates, as: :assign_estimates
  end
  match('/ratings/merge', to: 'merge_ratings#merge_ratings', via: :post, as: :merge_ratings)
  post '/ratings/merge/draft', to: 'merge_ratings#store_merge_ratings', as: :store_merge_ratings
  post '/warranties/pause', to: 'pause_warranties#pause_warranties', as: :pause_warranties
  scope controller: :batch_segments, path: '/segments' do
    post 'batch', action: :batch_segments, as: :batch_segments
  end
  scope path: '/donations' do
    post 'reserve', to: 'reserve_donations#reserve_donations', as: :reserve_donations
  end
  post '/invoices/archive', to: 'archive_invoices#archive_invoices', as: :archive_invoices
  post '/patients/list', to: 'list_patients#list_patients', as: :list_patients
  scope controller: :track_terms, path: '/terms' do
    post 'track', action: :track_terms, as: :track_terms
  end
  post '/quotes/reserve', to: 'reserve_quotes#reserve_quotes', as: :reserve_quotes
  match('/dispatches/reschedule', to: 'reschedule_dispatches#reschedule_dispatches', via: :post, as: :reschedule_dispatches)
  match('/visits/pin', to: 'pin_visits#pin_visits', via: :post, as: :pin_visits)
  match('/categories/suspend', to: 'suspend_categories#suspend_categories', via: :post, as: :suspend_categories)
  resources :leases, only: [], path: 'leases', controller: 'cancel_leases' do
    post 'cancel', on: :collection, action: :cancel_leases, as: :cancel_leases
  end
  match('/estimates/track', to: 'track_estimates#track_estimates', via: :post, as: :track_estimates)
  scope path: '/payouts' do
    post 'cancel', to: 'cancel_payouts#cancel_payouts', as: :cancel_payouts
  end
  scope controller: :estimate_refunds, path: '/refunds' do
    post 'estimate', action: :estimate_refunds, as: :estimate_refunds
  end
  scope controller: :lock_agreements, path: '/agreements' do
    post 'lock', action: :lock_agreements, as: :lock_agreements
  end
  scope controller: :lock_portfolios, path: '/portfolios' do
    post 'lock', action: :lock_portfolios, as: :lock_portfolios
  end
  scope controller: :close_terms, path: '/terms' do
    post 'close', action: :close_terms, as: :close_terms
  end
  match('/installments/split', to: 'split_installments#split_installments', via: :post, as: :split_installments)
  match('/tours/confirm', to: 'confirm_tours#confirm_tours', via: :post, as: :confirm_tours)
  scope path: '/pickups' do
    post 'pin', to: 'pin_pickups#pin_pickups', as: :pin_pickups
  end
  scope path: '/drivers' do
    post 'price', to: 'price_drivers#price_drivers', as: :price_drivers
  end
  scope path: '/forecasts' do
    post 'plan', to: 'plan_forecasts#plan_forecasts', as: :plan_forecasts
  end
  match('/payouts/approve', to: 'approve_payouts#approve_payouts', via: :post, as: :approve_payouts)
  match('/reviews/publish', to: 'publish_reviews#publish_reviews', via: :post, as: :publish_reviews)
  post '/jobs/reassign', to: 'reassign_jobs#reassign_jobs', as: :reassign_jobs
  scope path: '/menus' do
    post 'estimate', to: 'estimate_menus#estimate_menus', as: :estimate_menus
  end
  post '/lots/create', to: 'create_lots#create_lots', as: :create_lots
  post '/reservations/list', to: 'list_reservations#list_reservations', as: :list_reservations
  resources :tickets, only: [], path: 'tickets', controller: 'prioritize_tickets' do
    post 'prioritize', on: :collection, action: :prioritize_tickets, as: :prioritize_tickets
  end
  resources :portfolios, only: [], path: 'portfolios', controller: 'confirm_portfolios' do
    post 'confirm/*id', on: :collection, action: :confirm_portfolios, as: :confirm_portfolios, format: false
  end
  match('/appointments/finalize/*id', to: 'finalize_appointments#finalize_appointments', via: :post, as: :finalize_appointments, format: false)
  match('/trips/publish', to: 'publish_trips#publish_trips', via: :post, as: :publish_trips)
  post '/trips/publish/draft', to: 'publish_trips#store_publish_trips', as: :store_publish_trips
  scope path: '/plans' do
    post 'submit', to: 'submit_plans#submit_plans', as: :submit_plans
  end
  scope path: '/fulfillments' do
    post 'lock', to: 'lock_fulfillments#lock_fulfillments', as: :lock_fulfillments
  end
  match('/surveys/price', to: 'price_surveys#price_surveys', via: :post, as: :price_surveys)
  match('/guests/price', to: 'price_guests#price_guests', via: :post, as: :price_guests)
  scope controller: :merge_subscriptions, path: '/subscriptions' do
    post 'merge', action: :merge_subscriptions, as: :merge_subscriptions
  end
  scope path: '/refunds' do
    post 'plan', to: 'plan_refunds#plan_refunds', as: :plan_refunds
  end
  post '/donations/suspend', to: 'suspend_donations#suspend_donations', as: :suspend_donations
  resources :programs, only: [], path: 'programs', controller: 'show_programs' do
    post 'show', on: :collection, action: :show_programs, as: :show_programs
  end
  match('/payouts/show', to: 'show_payouts#show_payouts', via: :post, as: :show_payouts)
  scope path: '/partners' do
    post 'schedule', to: 'schedule_partners#schedule_partners', as: :schedule_partners
  end
  resources :channels, only: [], path: 'channels', controller: 'track_channels' do
    post 'track', on: :collection, action: :track_channels, as: :track_channels
  end
  resources :courses, only: [], path: 'courses', controller: 'price_courses' do
    post 'price', on: :collection, action: :price_courses, as: :price_courses
  end
  scope path: '/wishlists' do
    post 'hold', to: 'hold_wishlists#hold_wishlists', as: :hold_wishlists
  end
  scope controller: :finalize_discounts, path: '/discounts' do
    post 'finalize', action: :finalize_discounts, as: :finalize_discounts
  end
  match('/allocations/tally', to: 'tally_allocations#tally_allocations', via: :post, as: :tally_allocations)
  resources :quotes, only: [], path: 'quotes', controller: 'update_quotes' do
    post 'update', on: :collection, action: :update_quotes, as: :update_quotes
  end
  scope controller: :split_registrations, path: '/registrations' do
    post 'split/*id', action: :split_registrations, as: :split_registrations, format: false
  end
  scope path: '/departments' do
    post 'submit', to: 'submit_departments#submit_departments', as: :submit_departments
  end
  scope path: '/pledges' do
    post 'schedule', to: 'schedule_pledges#schedule_pledges', as: :schedule_pledges
  end
  post '/venues/prioritize', to: 'prioritize_venues#prioritize_venues', as: :prioritize_venues
  resources :shipments, only: [], path: 'shipments', controller: 'detail_shipments' do
    post 'detail', on: :collection, action: :detail_shipments, as: :detail_shipments
  end
  post '/menus/review', to: 'review_menus#review_menus', as: :review_menus
  scope controller: :assign_memberships, path: '/memberships' do
    post 'assign', action: :assign_memberships, as: :assign_memberships
  end
  match('/courses/reassign', to: 'reassign_courses#reassign_courses', via: :post, as: :reassign_courses)
  scope path: '/deliveries' do
    post 'estimate', to: 'estimate_deliveries#estimate_deliveries', as: :estimate_deliveries
  end
  resources :packages, only: [], path: 'packages', controller: 'pause_packages' do
    post 'pause', on: :collection, action: :pause_packages, as: :pause_packages
  end
  resources :customers, only: [], path: 'customers', controller: 'create_customers' do
    post 'create/*id', on: :collection, action: :create_customers, as: :create_customers, format: false
  end
  scope path: '/milestones' do
    post 'merge', to: 'merge_milestones#merge_milestones', as: :merge_milestones
  end
  match('/campaigns/detail', to: 'detail_campaigns#detail_campaigns', via: :post, as: :detail_campaigns)
  post '/carriers/suspend', to: 'suspend_carriers#suspend_carriers', as: :suspend_carriers
  post '/packages/rank', to: 'rank_packages#rank_packages', as: :rank_packages
  scope controller: :finalize_products, path: '/products' do
    post 'finalize', action: :finalize_products, as: :finalize_products
  end
  post '/locations/review', to: 'review_locations#review_locations', as: :review_locations
  post '/suppliers/extend', to: 'extend_suppliers#extend_suppliers', as: :extend_suppliers
  scope controller: :approve_rewards, path: '/rewards' do
    post 'approve', action: :approve_rewards, as: :approve_rewards
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'assign_warehouses' do
    post 'assign', on: :collection, action: :assign_warehouses, as: :assign_warehouses
  end
  match('/collections/restore', to: 'restore_collections#restore_collections', via: :post, as: :restore_collections)
  scope path: '/positions' do
    post 'pin', to: 'pin_positions#pin_positions', as: :pin_positions
  end
  match('/credits/archive', to: 'archive_credits#archive_credits', via: :post, as: :archive_credits)
  scope controller: :summarize_addresses, path: '/addresses' do
    post 'summarize', action: :summarize_addresses, as: :summarize_addresses
  end
  resources :positions, only: [], path: 'positions', controller: 'estimate_positions' do
    post 'estimate', on: :collection, action: :estimate_positions, as: :estimate_positions
  end
  post '/devices/plan', to: 'plan_devices#plan_devices', as: :plan_devices
  scope controller: :pause_invoices, path: '/invoices' do
    post 'pause', action: :pause_invoices, as: :pause_invoices
  end
  scope path: '/coupons' do
    post 'transfer', to: 'transfer_coupons#transfer_coupons', as: :transfer_coupons
  end
  match('/rosters/track', to: 'track_rosters#track_rosters', via: :post, as: :track_rosters)
  post '/reservations/review', to: 'review_reservations#review_reservations', as: :review_reservations
  scope controller: :assign_badges, path: '/badges' do
    post 'assign', action: :assign_badges, as: :assign_badges
  end
  scope path: '/milestones' do
    post 'estimate', to: 'estimate_milestones#estimate_milestones', as: :estimate_milestones
  end
  post '/milestones/estimate/draft', to: 'estimate_milestones#store_estimate_milestones', as: :store_estimate_milestones
  scope controller: :review_proposals, path: '/proposals' do
    post 'review', action: :review_proposals, as: :review_proposals
  end
  scope path: '/expenses' do
    post 'list', to: 'list_expenses#list_expenses', as: :list_expenses
  end
  scope controller: :restore_packages, path: '/packages' do
    post 'restore', action: :restore_packages, as: :restore_packages
  end
  scope controller: :schedule_loans, path: '/loans' do
    post 'schedule', action: :schedule_loans, as: :schedule_loans
  end
  post '/loans/schedule/draft', to: 'schedule_loans#store_schedule_loans', as: :store_schedule_loans
  scope path: '/payouts' do
    post 'confirm', to: 'confirm_payouts#confirm_payouts', as: :confirm_payouts
  end
  post '/tickets/review', to: 'review_tickets#review_tickets', as: :review_tickets
  match('/addresses/resume', to: 'resume_addresses#resume_addresses', via: :post, as: :resume_addresses)
  post '/portfolios/cancel', to: 'cancel_portfolios#cancel_portfolios', as: :cancel_portfolios
  post '/portfolios/cancel/draft', to: 'cancel_portfolios#store_cancel_portfolios', as: :store_cancel_portfolios
  scope path: '/departments' do
    post 'publish', to: 'publish_departments#publish_departments', as: :publish_departments
  end
  match('/wishlists/finalize', to: 'finalize_wishlists#finalize_wishlists', via: :post, as: :finalize_wishlists)
  match('/inspections/suspend', to: 'suspend_inspections#suspend_inspections', via: :post, as: :suspend_inspections)
  scope controller: :merge_prices, path: '/prices' do
    post 'merge', action: :merge_prices, as: :merge_prices
  end
  resources :locations, only: [], path: 'locations', controller: 'finalize_locations' do
    post 'finalize', on: :collection, action: :finalize_locations, as: :finalize_locations
  end
  scope controller: :create_teams, path: '/teams' do
    post 'create', action: :create_teams, as: :create_teams
  end
  scope path: '/teams' do
    post 'pin', to: 'pin_teams#pin_teams', as: :pin_teams
  end
  resources :shifts, only: [], path: 'shifts', controller: 'rate_shifts' do
    post 'rate', on: :collection, action: :rate_shifts, as: :rate_shifts
  end
  scope controller: :pin_expenses, path: '/expenses' do
    post 'pin', action: :pin_expenses, as: :pin_expenses
  end
  scope path: '/tours' do
    post 'duplicate', to: 'duplicate_tours#duplicate_tours', as: :duplicate_tours
  end
  match('/stores/assign', to: 'assign_stores#assign_stores', via: :post, as: :assign_stores)
  match('/branches/unlock', to: 'unlock_branches#unlock_branches', via: :post, as: :unlock_branches)
  scope path: '/rewards' do
    post 'reschedule', to: 'reschedule_rewards#reschedule_rewards', as: :reschedule_rewards
  end
  post '/workorders/approve', to: 'approve_workorders#approve_workorders', as: :approve_workorders
  scope path: '/suppliers' do
    post 'rate', to: 'rate_suppliers#rate_suppliers', as: :rate_suppliers
  end
  scope controller: :transfer_prices, path: '/prices' do
    post 'transfer', action: :transfer_prices, as: :transfer_prices
  end
  resources :purchases, only: [], path: 'purchases', controller: 'reassign_purchases' do
    post 'reassign', on: :collection, action: :reassign_purchases, as: :reassign_purchases
  end
  scope controller: :batch_memberships, path: '/memberships' do
    post 'batch', action: :batch_memberships, as: :batch_memberships
  end
  resources :rewards, only: [], path: 'rewards', controller: 'resume_rewards' do
    post 'resume', on: :collection, action: :resume_rewards, as: :resume_rewards
  end
  scope controller: :hold_products, path: '/products' do
    post 'hold', action: :hold_products, as: :hold_products
  end
  scope path: '/customers' do
    post 'finalize/*id', to: 'finalize_customers#finalize_customers', as: :finalize_customers, format: false
  end
  post '/forecasts/show', to: 'show_forecasts#show_forecasts', as: :show_forecasts
  match('/returns/schedule', to: 'schedule_returns#schedule_returns', via: :post, as: :schedule_returns)
  scope controller: :submit_carriers, path: '/carriers' do
    post 'submit', action: :submit_carriers, as: :submit_carriers
  end
  match('/warehouses/split', to: 'split_warehouses#split_warehouses', via: :post, as: :split_warehouses)
  scope controller: :reopen_badges, path: '/badges' do
    post 'reopen', action: :reopen_badges, as: :reopen_badges
  end
  scope path: '/suppliers' do
    post 'schedule', to: 'schedule_suppliers#schedule_suppliers', as: :schedule_suppliers
  end
  scope controller: :reserve_leases, path: '/leases' do
    post 'reserve', action: :reserve_leases, as: :reserve_leases
  end
  scope path: '/memberships' do
    post 'duplicate', to: 'duplicate_memberships#duplicate_memberships', as: :duplicate_memberships
  end
  scope path: '/suppliers' do
    post 'estimate', to: 'estimate_suppliers#estimate_suppliers', as: :estimate_suppliers
  end
  scope path: '/surveys' do
    post 'hold', to: 'hold_surveys#hold_surveys', as: :hold_surveys
  end
  scope controller: :publish_partners, path: '/partners' do
    post 'publish', action: :publish_partners, as: :publish_partners
  end
  scope path: '/rentals' do
    post 'reserve/*id', to: 'reserve_rentals#reserve_rentals', as: :reserve_rentals, format: false
  end
  scope controller: :restore_warehouses, path: '/warehouses' do
    post 'restore', action: :restore_warehouses, as: :restore_warehouses
  end
  scope path: '/seasons' do
    post 'batch/*id', to: 'batch_seasons#batch_seasons', as: :batch_seasons, format: false
  end
  scope path: '/registrations' do
    post 'summarize', to: 'summarize_registrations#summarize_registrations', as: :summarize_registrations
  end
  scope controller: :detail_grants, path: '/grants' do
    post 'detail', action: :detail_grants, as: :detail_grants
  end
  scope path: '/tasks' do
    post 'hold', to: 'hold_tasks#hold_tasks', as: :hold_tasks
  end
  scope path: '/visits' do
    post 'reconcile', to: 'reconcile_visits#reconcile_visits', as: :reconcile_visits
  end
  post '/packages/suspend', to: 'suspend_packages#suspend_packages', as: :suspend_packages
  scope controller: :reschedule_facilities, path: '/facilities' do
    post 'reschedule', action: :reschedule_facilities, as: :reschedule_facilities
  end
  scope controller: :create_portfolios, path: '/portfolios' do
    post 'create', action: :create_portfolios, as: :create_portfolios
  end
  scope path: '/fulfillments' do
    post 'cancel', to: 'cancel_fulfillments#cancel_fulfillments', as: :cancel_fulfillments
  end
  scope path: '/suppliers' do
    post 'reassign', to: 'reassign_suppliers#reassign_suppliers', as: :reassign_suppliers
  end
  post '/subscriptions/restore', to: 'restore_subscriptions#restore_subscriptions', as: :restore_subscriptions
  post '/refunds/merge', to: 'merge_refunds#merge_refunds', as: :merge_refunds
  scope controller: :split_memberships, path: '/memberships' do
    post 'split', action: :split_memberships, as: :split_memberships
  end
  resources :tours, only: [], path: 'tours', controller: 'schedule_tours' do
    post 'schedule', on: :collection, action: :schedule_tours, as: :schedule_tours
  end
  scope path: '/segments' do
    post 'notify', to: 'notify_segments#notify_segments', as: :notify_segments
  end
  resources :menus, only: [], path: 'menus', controller: 'schedule_menus' do
    post 'schedule', on: :collection, action: :schedule_menus, as: :schedule_menus
  end
  scope controller: :plan_drivers, path: '/drivers' do
    post 'plan', action: :plan_drivers, as: :plan_drivers
  end
  post '/deposits/duplicate', to: 'duplicate_deposits#duplicate_deposits', as: :duplicate_deposits
  post '/guests/update', to: 'update_guests#update_guests', as: :update_guests
  match('/tenants/hold', to: 'hold_tenants#hold_tenants', via: :post, as: :hold_tenants)
  scope path: '/workorders' do
    post 'update/*id', to: 'update_workorders#update_workorders', as: :update_workorders, format: false
  end
  match('/forecasts/split', to: 'split_forecasts#split_forecasts', via: :post, as: :split_forecasts)
  resources :balances, only: [], path: 'balances', controller: 'reopen_balances' do
    post 'reopen', on: :collection, action: :reopen_balances, as: :reopen_balances
  end
  scope path: '/payments' do
    post 'duplicate', to: 'duplicate_payments#duplicate_payments', as: :duplicate_payments
  end
  resources :trainings, only: [], path: 'trainings', controller: 'reschedule_trainings' do
    post 'reschedule', on: :collection, action: :reschedule_trainings, as: :reschedule_trainings
  end
  scope path: '/jobs' do
    post 'track', to: 'track_jobs#track_jobs', as: :track_jobs
  end
  resources :proposals, only: [], path: 'proposals', controller: 'settle_proposals' do
    post 'settle', on: :collection, action: :settle_proposals, as: :settle_proposals
  end
  scope controller: :unlock_fulfillments, path: '/fulfillments' do
    post 'unlock', action: :unlock_fulfillments, as: :unlock_fulfillments
  end
  scope controller: :archive_itineraries, path: '/itineraries' do
    post 'archive/*id', action: :archive_itineraries, as: :archive_itineraries, format: false
  end
  post '/purchases/cancel/*id', to: 'cancel_purchases#cancel_purchases', as: :cancel_purchases, format: false
  scope controller: :assign_categories, path: '/categories' do
    post 'assign', action: :assign_categories, as: :assign_categories
  end
  post '/itineraries/price', to: 'price_itineraries#price_itineraries', as: :price_itineraries
  match('/accounts/cancel', to: 'cancel_accounts#cancel_accounts', via: :post, as: :cancel_accounts)
  match('/trips/duplicate', to: 'duplicate_trips#duplicate_trips', via: :post, as: :duplicate_trips)
  resources :teams, only: [], path: 'teams', controller: 'extend_teams' do
    post 'extend', on: :collection, action: :extend_teams, as: :extend_teams
  end
  scope controller: :extend_fulfillments, path: '/fulfillments' do
    post 'extend', action: :extend_fulfillments, as: :extend_fulfillments
  end
  post '/appointments/extend', to: 'extend_appointments#extend_appointments', as: :extend_appointments
  scope controller: :confirm_tenants, path: '/tenants' do
    post 'confirm', action: :confirm_tenants, as: :confirm_tenants
  end
  post '/surveys/close', to: 'close_surveys#close_surveys', as: :close_surveys
  scope controller: :lock_transfers, path: '/transfers' do
    post 'lock', action: :lock_transfers, as: :lock_transfers
  end
  post '/leads/update', to: 'update_leads#update_leads', as: :update_leads
  post '/balances/batch/*id', to: 'batch_balances#batch_balances', as: :batch_balances, format: false
  match('/accounts/detail', to: 'detail_accounts#detail_accounts', via: :post, as: :detail_accounts)
  resources :devices, only: [], path: 'devices', controller: 'submit_devices' do
    post 'submit', on: :collection, action: :submit_devices, as: :submit_devices
  end
  resources :leases, only: [], path: 'leases', controller: 'reschedule_leases' do
    post 'reschedule', on: :collection, action: :reschedule_leases, as: :reschedule_leases
  end
  resources :agreements, only: [], path: 'agreements', controller: 'resume_agreements' do
    post 'resume', on: :collection, action: :resume_agreements, as: :resume_agreements
  end
  match('/itineraries/update', to: 'update_itineraries#update_itineraries', via: :post, as: :update_itineraries)
  resources :bids, only: [], path: 'bids', controller: 'unlock_bids' do
    post 'unlock', on: :collection, action: :unlock_bids, as: :unlock_bids
  end
  resources :contracts, only: [], path: 'contracts', controller: 'reschedule_contracts' do
    post 'reschedule', on: :collection, action: :reschedule_contracts, as: :reschedule_contracts
  end
  match('/deliveries/confirm', to: 'confirm_deliveries#confirm_deliveries', via: :post, as: :confirm_deliveries)
  match('/subscriptions/pin', to: 'pin_subscriptions#pin_subscriptions', via: :post, as: :pin_subscriptions)
  scope controller: :publish_workorders, path: '/workorders' do
    post 'publish', action: :publish_workorders, as: :publish_workorders
  end
  match('/transfers/extend', to: 'extend_transfers#extend_transfers', via: :post, as: :extend_transfers)
  post '/transfers/extend/draft', to: 'extend_transfers#store_extend_transfers', as: :store_extend_transfers
  scope path: '/estimates' do
    post 'review', to: 'review_estimates#review_estimates', as: :review_estimates
  end
  scope controller: :unlock_customers, path: '/customers' do
    post 'unlock', action: :unlock_customers, as: :unlock_customers
  end
  resources :credits, only: [], path: 'credits', controller: 'pause_credits' do
    post 'pause', on: :collection, action: :pause_credits, as: :pause_credits
  end
  post '/articles/detail', to: 'detail_articles#detail_articles', as: :detail_articles
  resources :installments, only: [], path: 'installments', controller: 'resume_installments' do
    post 'resume', on: :collection, action: :resume_installments, as: :resume_installments
  end
  post '/installments/resume/draft', to: 'resume_installments#store_resume_installments', as: :store_resume_installments
  post '/trips/split', to: 'split_trips#split_trips', as: :split_trips
  post '/customers/notify', to: 'notify_customers#notify_customers', as: :notify_customers
  scope controller: :settle_registrations, path: '/registrations' do
    post 'settle', action: :settle_registrations, as: :settle_registrations
  end
  post '/registrations/settle/draft', to: 'settle_registrations#store_settle_registrations', as: :store_settle_registrations
  scope controller: :merge_badges, path: '/badges' do
    post 'merge', action: :merge_badges, as: :merge_badges
  end
  post '/seasons/hold/*id', to: 'hold_seasons#hold_seasons', as: :hold_seasons, format: false
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'rank_fulfillments' do
    post 'rank', on: :collection, action: :rank_fulfillments, as: :rank_fulfillments
  end
  resources :orders, only: [], path: 'orders', controller: 'assign_orders' do
    post 'assign', on: :collection, action: :assign_orders, as: :assign_orders
  end
  post '/facilities/lock', to: 'lock_facilities#lock_facilities', as: :lock_facilities
  scope path: '/quotes' do
    post 'assign', to: 'assign_quotes#assign_quotes', as: :assign_quotes
  end
  scope path: '/lots' do
    post 'reconcile', to: 'reconcile_lots#reconcile_lots', as: :reconcile_lots
  end
  scope controller: :review_fulfillments, path: '/fulfillments' do
    post 'review', action: :review_fulfillments, as: :review_fulfillments
  end
  scope path: '/locations' do
    post 'show', to: 'show_locations#show_locations', as: :show_locations
  end
  post '/fulfillments/notify', to: 'notify_fulfillments#notify_fulfillments', as: :notify_fulfillments
  post '/fulfillments/notify/draft', to: 'notify_fulfillments#store_notify_fulfillments', as: :store_notify_fulfillments
  post '/badges/batch', to: 'batch_badges#batch_badges', as: :batch_badges
  scope path: '/inspections' do
    post 'confirm', to: 'confirm_inspections#confirm_inspections', as: :confirm_inspections
  end
  scope controller: :duplicate_assets, path: '/assets' do
    post 'duplicate', action: :duplicate_assets, as: :duplicate_assets
  end
  match('/prescriptions/price', to: 'price_prescriptions#price_prescriptions', via: :post, as: :price_prescriptions)
  scope path: '/payouts' do
    post 'schedule', to: 'schedule_payouts#schedule_payouts', as: :schedule_payouts
  end
  scope controller: :prioritize_invoices, path: '/invoices' do
    post 'prioritize/*id', action: :prioritize_invoices, as: :prioritize_invoices, format: false
  end
  resources :allocations, only: [], path: 'allocations', controller: 'batch_allocations' do
    post 'batch', on: :collection, action: :batch_allocations, as: :batch_allocations
  end
  post '/credits/resume', to: 'resume_credits#resume_credits', as: :resume_credits
  post '/credits/resume/draft', to: 'resume_credits#store_resume_credits', as: :store_resume_credits
  resources :pledges, only: [], path: 'pledges', controller: 'close_pledges' do
    post 'close', on: :collection, action: :close_pledges, as: :close_pledges
  end
  post '/forecasts/transfer', to: 'transfer_forecasts#transfer_forecasts', as: :transfer_forecasts
  scope controller: :suspend_units, path: '/units' do
    post 'suspend', action: :suspend_units, as: :suspend_units
  end
  scope path: '/assets' do
    post 'confirm', to: 'confirm_assets#confirm_assets', as: :confirm_assets
  end
  scope path: '/allocations' do
    post 'finalize', to: 'finalize_allocations#finalize_allocations', as: :finalize_allocations
  end
  scope path: '/visits' do
    post 'rate', to: 'rate_visits#rate_visits', as: :rate_visits
  end
  scope path: '/loans' do
    post 'update', to: 'update_loans#update_loans', as: :update_loans
  end
  post '/suppliers/reconcile', to: 'reconcile_suppliers#reconcile_suppliers', as: :reconcile_suppliers
  scope controller: :pause_itineraries, path: '/itineraries' do
    post 'pause', action: :pause_itineraries, as: :pause_itineraries
  end
  match('/vendors/rank', to: 'rank_vendors#rank_vendors', via: :post, as: :rank_vendors)
  resources :rosters, only: [], path: 'rosters', controller: 'pause_rosters' do
    post 'pause', on: :collection, action: :pause_rosters, as: :pause_rosters
  end
  scope path: '/positions' do
    post 'track', to: 'track_positions#track_positions', as: :track_positions
  end
  scope controller: :duplicate_tenants, path: '/tenants' do
    post 'duplicate', action: :duplicate_tenants, as: :duplicate_tenants
  end
  resources :clinics, only: [], path: 'clinics', controller: 'review_clinics' do
    post 'review', on: :collection, action: :review_clinics, as: :review_clinics
  end
  scope controller: :suspend_warranties, path: '/warranties' do
    post 'suspend', action: :suspend_warranties, as: :suspend_warranties
  end
  match('/events/split', to: 'split_events#split_events', via: :post, as: :split_events)
  scope path: '/deliveries' do
    post 'reopen', to: 'reopen_deliveries#reopen_deliveries', as: :reopen_deliveries
  end
  post '/deliveries/reopen/draft', to: 'reopen_deliveries#store_reopen_deliveries', as: :store_reopen_deliveries
  scope controller: :settle_subscriptions, path: '/subscriptions' do
    post 'settle', action: :settle_subscriptions, as: :settle_subscriptions
  end
  post '/branches/reassign', to: 'reassign_branches#reassign_branches', as: :reassign_branches
  post '/itineraries/hold', to: 'hold_itineraries#hold_itineraries', as: :hold_itineraries
  scope controller: :transfer_refunds, path: '/refunds' do
    post 'transfer', action: :transfer_refunds, as: :transfer_refunds
  end
  post '/timesheets/plan', to: 'plan_timesheets#plan_timesheets', as: :plan_timesheets
  scope path: '/warranties' do
    post 'summarize', to: 'summarize_warranties#summarize_warranties', as: :summarize_warranties
  end
  scope controller: :confirm_listings, path: '/listings' do
    post 'confirm', action: :confirm_listings, as: :confirm_listings
  end
  post '/forecasts/reassign', to: 'reassign_forecasts#reassign_forecasts', as: :reassign_forecasts
  resources :expenses, only: [], path: 'expenses', controller: 'suspend_expenses' do
    post 'suspend', on: :collection, action: :suspend_expenses, as: :suspend_expenses
  end
  match('/warehouses/merge', to: 'merge_warehouses#merge_warehouses', via: :post, as: :merge_warehouses)
  resources :units, only: [], path: 'units', controller: 'finalize_units' do
    post 'finalize', on: :collection, action: :finalize_units, as: :finalize_units
  end
  scope controller: :plan_registrations, path: '/registrations' do
    post 'plan', action: :plan_registrations, as: :plan_registrations
  end
  match('/itineraries/close', to: 'close_itineraries#close_itineraries', via: :post, as: :close_itineraries)
  scope controller: :assign_rentals, path: '/rentals' do
    post 'assign', action: :assign_rentals, as: :assign_rentals
  end
  post '/dispatches/extend', to: 'extend_dispatches#extend_dispatches', as: :extend_dispatches
  scope path: '/refunds' do
    post 'list', to: 'list_refunds#list_refunds', as: :list_refunds
  end
  scope path: '/milestones' do
    post 'reconcile', to: 'reconcile_milestones#reconcile_milestones', as: :reconcile_milestones
  end
  post '/bookings/summarize', to: 'summarize_bookings#summarize_bookings', as: :summarize_bookings
  resources :kits, only: [], path: 'kits', controller: 'restore_kits' do
    post 'restore', on: :collection, action: :restore_kits, as: :restore_kits
  end
  scope controller: :rank_terms, path: '/terms' do
    post 'rank', action: :rank_terms, as: :rank_terms
  end
  scope controller: :schedule_promotions, path: '/promotions' do
    post 'schedule', action: :schedule_promotions, as: :schedule_promotions
  end
  scope path: '/allocations' do
    post 'summarize', to: 'summarize_allocations#summarize_allocations', as: :summarize_allocations
  end
  scope controller: :notify_parcels, path: '/parcels' do
    post 'notify', action: :notify_parcels, as: :notify_parcels
  end
  post '/bids/finalize', to: 'finalize_bids#finalize_bids', as: :finalize_bids
  scope controller: :review_venues, path: '/venues' do
    post 'review', action: :review_venues, as: :review_venues
  end
  scope controller: :tally_installments, path: '/installments' do
    post 'tally', action: :tally_installments, as: :tally_installments
  end
  resources :timesheets, only: [], path: 'timesheets', controller: 'reserve_timesheets' do
    post 'reserve', on: :collection, action: :reserve_timesheets, as: :reserve_timesheets
  end
  post '/milestones/reschedule', to: 'reschedule_milestones#reschedule_milestones', as: :reschedule_milestones
  post '/milestones/reschedule/draft', to: 'reschedule_milestones#store_reschedule_milestones', as: :store_reschedule_milestones
  match('/returns/finalize', to: 'finalize_returns#finalize_returns', via: :post, as: :finalize_returns)
  resources :periods, only: [], path: 'periods', controller: 'review_periods' do
    post 'review', on: :collection, action: :review_periods, as: :review_periods
  end
  scope controller: :lock_coupons, path: '/coupons' do
    post 'lock', action: :lock_coupons, as: :lock_coupons
  end
  scope path: '/reservations' do
    post 'reopen', to: 'reopen_reservations#reopen_reservations', as: :reopen_reservations
  end
  scope controller: :rate_bids, path: '/bids' do
    post 'rate', action: :rate_bids, as: :rate_bids
  end
  post '/workorders/show', to: 'show_workorders#show_workorders', as: :show_workorders
  resources :plans, only: [], path: 'plans', controller: 'estimate_plans' do
    post 'estimate', on: :collection, action: :estimate_plans, as: :estimate_plans
  end
  resources :receipts, only: [], path: 'receipts', controller: 'merge_receipts' do
    post 'merge', on: :collection, action: :merge_receipts, as: :merge_receipts
  end
  match('/locations/duplicate', to: 'duplicate_locations#duplicate_locations', via: :post, as: :duplicate_locations)
  resources :stores, only: [], path: 'stores', controller: 'pin_stores' do
    post 'pin', on: :collection, action: :pin_stores, as: :pin_stores
  end
  scope controller: :cancel_timesheets, path: '/timesheets' do
    post 'cancel', action: :cancel_timesheets, as: :cancel_timesheets
  end
  scope path: '/menus' do
    post 'split', to: 'split_menus#split_menus', as: :split_menus
  end
  resources :jobs, only: [], path: 'jobs', controller: 'transfer_jobs' do
    post 'transfer', on: :collection, action: :transfer_jobs, as: :transfer_jobs
  end
  post '/seasons/notify', to: 'notify_seasons#notify_seasons', as: :notify_seasons
  match('/subscriptions/unlock', to: 'unlock_subscriptions#unlock_subscriptions', via: :post, as: :unlock_subscriptions)
  scope path: '/clinics' do
    post 'update', to: 'update_clinics#update_clinics', as: :update_clinics
  end
  resources :partners, only: [], path: 'partners', controller: 'reconcile_partners' do
    post 'reconcile', on: :collection, action: :reconcile_partners, as: :reconcile_partners
  end
  post '/partners/reconcile/draft', to: 'reconcile_partners#store_reconcile_partners', as: :store_reconcile_partners
  scope controller: :pause_claims, path: '/claims' do
    post 'pause', action: :pause_claims, as: :pause_claims
  end
  match('/branches/plan', to: 'plan_branches#plan_branches', via: :post, as: :plan_branches)
  resources :contracts, only: [], path: 'contracts', controller: 'summarize_contracts' do
    post 'summarize', on: :collection, action: :summarize_contracts, as: :summarize_contracts
  end
  match('/grants/reconcile', to: 'reconcile_grants#reconcile_grants', via: :post, as: :reconcile_grants)
  scope path: '/payouts' do
    post 'extend', to: 'extend_payouts#extend_payouts', as: :extend_payouts
  end
  scope controller: :merge_vehicles, path: '/vehicles' do
    post 'merge', action: :merge_vehicles, as: :merge_vehicles
  end
  scope path: '/registrations' do
    post 'unlock', to: 'unlock_registrations#unlock_registrations', as: :unlock_registrations
  end
  scope controller: :summarize_rosters, path: '/rosters' do
    post 'summarize', action: :summarize_rosters, as: :summarize_rosters
  end
  post '/rosters/summarize/draft', to: 'summarize_rosters#store_summarize_rosters', as: :store_summarize_rosters
  resources :stores, only: [], path: 'stores', controller: 'approve_stores' do
    post 'approve', on: :collection, action: :approve_stores, as: :approve_stores
  end
  resources :surveys, only: [], path: 'surveys', controller: 'batch_surveys' do
    post 'batch', on: :collection, action: :batch_surveys, as: :batch_surveys
  end
  scope controller: :notify_balances, path: '/balances' do
    post 'notify', action: :notify_balances, as: :notify_balances
  end
  scope controller: :batch_patients, path: '/patients' do
    post 'batch', action: :batch_patients, as: :batch_patients
  end
  post '/guests/cancel', to: 'cancel_guests#cancel_guests', as: :cancel_guests
  match('/itineraries/list', to: 'list_itineraries#list_itineraries', via: :post, as: :list_itineraries)
  match('/periods/summarize', to: 'summarize_periods#summarize_periods', via: :post, as: :summarize_periods)
  post '/donations/split', to: 'split_donations#split_donations', as: :split_donations
  match('/surveys/transfer', to: 'transfer_surveys#transfer_surveys', via: :post, as: :transfer_surveys)
  scope controller: :rate_carriers, path: '/carriers' do
    post 'rate', action: :rate_carriers, as: :rate_carriers
  end
  scope controller: :rate_locations, path: '/locations' do
    post 'rate', action: :rate_locations, as: :rate_locations
  end
  resources :returns, only: [], path: 'returns', controller: 'review_returns' do
    post 'review/*id', on: :collection, action: :review_returns, as: :review_returns, format: false
  end
  resources :memberships, only: [], path: 'memberships', controller: 'rate_memberships' do
    post 'rate/*id', on: :collection, action: :rate_memberships, as: :rate_memberships, format: false
  end
  scope controller: :duplicate_benefits, path: '/benefits' do
    post 'duplicate', action: :duplicate_benefits, as: :duplicate_benefits
  end
  match('/contracts/show', to: 'show_contracts#show_contracts', via: :post, as: :show_contracts)
  post '/contracts/show/draft', to: 'show_contracts#store_show_contracts', as: :store_show_contracts
  resources :coupons, only: [], path: 'coupons', controller: 'settle_coupons' do
    post 'settle', on: :collection, action: :settle_coupons, as: :settle_coupons
  end
  match('/rentals/finalize', to: 'finalize_rentals#finalize_rentals', via: :post, as: :finalize_rentals)
  resources :lots, only: [], path: 'lots', controller: 'cancel_lots' do
    post 'cancel', on: :collection, action: :cancel_lots, as: :cancel_lots
  end
  match('/benefits/submit', to: 'submit_benefits#submit_benefits', via: :post, as: :submit_benefits)
  post '/shipments/review', to: 'review_shipments#review_shipments', as: :review_shipments
  scope path: '/positions' do
    post 'settle', to: 'settle_positions#settle_positions', as: :settle_positions
  end
  match('/stores/show', to: 'show_stores#show_stores', via: :post, as: :show_stores)
  scope path: '/ratings' do
    post 'transfer', to: 'transfer_ratings#transfer_ratings', as: :transfer_ratings
  end
  scope path: '/periods' do
    post 'notify', to: 'notify_periods#notify_periods', as: :notify_periods
  end
  scope path: '/partners' do
    post 'merge', to: 'merge_partners#merge_partners', as: :merge_partners
  end
  resources :partners, only: [], path: 'partners', controller: 'lock_partners' do
    post 'lock', on: :collection, action: :lock_partners, as: :lock_partners
  end
  scope controller: :hold_customers, path: '/customers' do
    post 'hold', action: :hold_customers, as: :hold_customers
  end
  post '/customers/hold/draft', to: 'hold_customers#store_hold_customers', as: :store_hold_customers
  match('/tours/plan', to: 'plan_tours#plan_tours', via: :post, as: :plan_tours)
  match('/prices/show', to: 'show_prices#show_prices', via: :post, as: :show_prices)
  post '/packages/transfer', to: 'transfer_packages#transfer_packages', as: :transfer_packages
  scope path: '/trips' do
    post 'rank', to: 'rank_trips#rank_trips', as: :rank_trips
  end
  resources :lessons, only: [], path: 'lessons', controller: 'rank_lessons' do
    post 'rank', on: :collection, action: :rank_lessons, as: :rank_lessons
  end
  post '/trips/pause', to: 'pause_trips#pause_trips', as: :pause_trips
  scope path: '/coupons' do
    post 'reconcile', to: 'reconcile_coupons#reconcile_coupons', as: :reconcile_coupons
  end
  scope controller: :split_prices, path: '/prices' do
    post 'split', action: :split_prices, as: :split_prices
  end
  scope controller: :activate_proposals, path: '/proposals' do
    post 'activate', action: :activate_proposals, as: :activate_proposals
  end
  resources :projects, only: [], path: 'projects', controller: 'prioritize_projects' do
    post 'prioritize', on: :collection, action: :prioritize_projects, as: :prioritize_projects
  end
  post '/patients/track', to: 'track_patients#track_patients', as: :track_patients
  match('/claims/plan', to: 'plan_claims#plan_claims', via: :post, as: :plan_claims)
  scope controller: :close_projects, path: '/projects' do
    post 'close/*id', action: :close_projects, as: :close_projects, format: false
  end
  post '/proposals/rank', to: 'rank_proposals#rank_proposals', as: :rank_proposals
  resources :carts, only: [], path: 'carts', controller: 'plan_carts' do
    post 'plan', on: :collection, action: :plan_carts, as: :plan_carts
  end
  post '/prices/reassign', to: 'reassign_prices#reassign_prices', as: :reassign_prices
  post '/assets/reschedule', to: 'reschedule_assets#reschedule_assets', as: :reschedule_assets
  scope path: '/trainings' do
    post 'extend/*id', to: 'extend_trainings#extend_trainings', as: :extend_trainings, format: false
  end
  scope controller: :hold_proposals, path: '/proposals' do
    post 'hold', action: :hold_proposals, as: :hold_proposals
  end
  scope controller: :hold_devices, path: '/devices' do
    post 'hold', action: :hold_devices, as: :hold_devices
  end
  post '/milestones/rate', to: 'rate_milestones#rate_milestones', as: :rate_milestones
  scope path: '/units' do
    post 'publish', to: 'publish_units#publish_units', as: :publish_units
  end
  scope controller: :rate_jobs, path: '/jobs' do
    post 'rate', action: :rate_jobs, as: :rate_jobs
  end
  post '/tickets/resume', to: 'resume_tickets#resume_tickets', as: :resume_tickets
  match('/deliveries/reconcile', to: 'reconcile_deliveries#reconcile_deliveries', via: :post, as: :reconcile_deliveries)
  scope controller: :track_balances, path: '/balances' do
    post 'track', action: :track_balances, as: :track_balances
  end
  match('/tasks/detail', to: 'detail_tasks#detail_tasks', via: :post, as: :detail_tasks)
  post '/rosters/plan', to: 'plan_rosters#plan_rosters', as: :plan_rosters
  post '/trips/confirm', to: 'confirm_trips#confirm_trips', as: :confirm_trips
  resources :programs, only: [], path: 'programs', controller: 'price_programs' do
    post 'price', on: :collection, action: :price_programs, as: :price_programs
  end
  post '/programs/price/draft', to: 'price_programs#store_price_programs', as: :store_price_programs
  scope path: '/subscriptions' do
    post 'approve', to: 'approve_subscriptions#approve_subscriptions', as: :approve_subscriptions
  end
  resources :lots, only: [], path: 'lots', controller: 'settle_lots' do
    post 'settle', on: :collection, action: :settle_lots, as: :settle_lots
  end
  match('/periods/merge', to: 'merge_periods#merge_periods', via: :post, as: :merge_periods)
  match('/teams/batch', to: 'batch_teams#batch_teams', via: :post, as: :batch_teams)
  post '/patients/suspend', to: 'suspend_patients#suspend_patients', as: :suspend_patients
  resources :leads, only: [], path: 'leads', controller: 'cancel_leads' do
    post 'cancel', on: :collection, action: :cancel_leads, as: :cancel_leads
  end
  post '/rentals/confirm', to: 'confirm_rentals#confirm_rentals', as: :confirm_rentals
  resources :discounts, only: [], path: 'discounts', controller: 'show_discounts' do
    post 'show/*id', on: :collection, action: :show_discounts, as: :show_discounts, format: false
  end
  resources :contracts, only: [], path: 'contracts', controller: 'activate_contracts' do
    post 'activate', on: :collection, action: :activate_contracts, as: :activate_contracts
  end
  post '/contracts/activate/draft', to: 'activate_contracts#store_activate_contracts', as: :store_activate_contracts
  scope controller: :lock_itineraries, path: '/itineraries' do
    post 'lock', action: :lock_itineraries, as: :lock_itineraries
  end
  scope controller: :plan_memberships, path: '/memberships' do
    post 'plan', action: :plan_memberships, as: :plan_memberships
  end
  post '/allocations/reopen', to: 'reopen_allocations#reopen_allocations', as: :reopen_allocations
  resources :enrollments, only: [], path: 'enrollments', controller: 'reopen_enrollments' do
    post 'reopen', on: :collection, action: :reopen_enrollments, as: :reopen_enrollments
  end
  scope path: '/portfolios' do
    post 'assign', to: 'assign_portfolios#assign_portfolios', as: :assign_portfolios
  end
  resources :claims, only: [], path: 'claims', controller: 'split_claims' do
    post 'split', on: :collection, action: :split_claims, as: :split_claims
  end
  scope controller: :track_installments, path: '/installments' do
    post 'track/*id', action: :track_installments, as: :track_installments, format: false
  end
  resources :addresses, only: [], path: 'addresses', controller: 'unlock_addresses' do
    post 'unlock', on: :collection, action: :unlock_addresses, as: :unlock_addresses
  end
  resources :credits, only: [], path: 'credits', controller: 'estimate_credits' do
    post 'estimate', on: :collection, action: :estimate_credits, as: :estimate_credits
  end
  scope controller: :detail_transfers, path: '/transfers' do
    post 'detail', action: :detail_transfers, as: :detail_transfers
  end
  resources :departments, only: [], path: 'departments', controller: 'show_departments' do
    post 'show', on: :collection, action: :show_departments, as: :show_departments
  end
  scope controller: :reconcile_channels, path: '/channels' do
    post 'reconcile', action: :reconcile_channels, as: :reconcile_channels
  end
  match('/collections/rank', to: 'rank_collections#rank_collections', via: :post, as: :rank_collections)
  scope path: '/discounts' do
    post 'resume', to: 'resume_discounts#resume_discounts', as: :resume_discounts
  end
  match('/channels/transfer', to: 'transfer_channels#transfer_channels', via: :post, as: :transfer_channels)
  scope path: '/promotions' do
    post 'cancel', to: 'cancel_promotions#cancel_promotions', as: :cancel_promotions
  end
  scope controller: :prioritize_carts, path: '/carts' do
    post 'prioritize', action: :prioritize_carts, as: :prioritize_carts
  end
  post '/rosters/submit', to: 'submit_rosters#submit_rosters', as: :submit_rosters
  match('/courses/summarize', to: 'summarize_courses#summarize_courses', via: :post, as: :summarize_courses)
  post '/visits/duplicate', to: 'duplicate_visits#duplicate_visits', as: :duplicate_visits
  match('/installments/assign', to: 'assign_installments#assign_installments', via: :post, as: :assign_installments)
  resources :payments, only: [], path: 'payments', controller: 'transfer_payments' do
    post 'transfer', on: :collection, action: :transfer_payments, as: :transfer_payments
  end
  resources :vehicles, only: [], path: 'vehicles', controller: 'archive_vehicles' do
    post 'archive', on: :collection, action: :archive_vehicles, as: :archive_vehicles
  end
  post '/guests/schedule', to: 'schedule_guests#schedule_guests', as: :schedule_guests
  resources :tenants, only: [], path: 'tenants', controller: 'lock_tenants' do
    post 'lock', on: :collection, action: :lock_tenants, as: :lock_tenants
  end
  scope path: '/segments' do
    post 'track', to: 'track_segments#track_segments', as: :track_segments
  end
  post '/carriers/publish', to: 'publish_carriers#publish_carriers', as: :publish_carriers
  post '/bookings/extend', to: 'extend_bookings#extend_bookings', as: :extend_bookings
  resources :orders, only: [], path: 'orders', controller: 'activate_orders' do
    post 'activate', on: :collection, action: :activate_orders, as: :activate_orders
  end
  scope controller: :notify_positions, path: '/positions' do
    post 'notify', action: :notify_positions, as: :notify_positions
  end
  post '/addresses/finalize', to: 'finalize_addresses#finalize_addresses', as: :finalize_addresses
  post '/projects/batch', to: 'batch_projects#batch_projects', as: :batch_projects
  scope path: '/events' do
    post 'estimate', to: 'estimate_events#estimate_events', as: :estimate_events
  end
  resources :facilities, only: [], path: 'facilities', controller: 'activate_facilities' do
    post 'activate', on: :collection, action: :activate_facilities, as: :activate_facilities
  end
  post '/warehouses/submit', to: 'submit_warehouses#submit_warehouses', as: :submit_warehouses
  scope controller: :assign_contracts, path: '/contracts' do
    post 'assign', action: :assign_contracts, as: :assign_contracts
  end
  scope controller: :track_warehouses, path: '/warehouses' do
    post 'track', action: :track_warehouses, as: :track_warehouses
  end
  scope controller: :extend_claims, path: '/claims' do
    post 'extend', action: :extend_claims, as: :extend_claims
  end
  post '/claims/extend/draft', to: 'extend_claims#store_extend_claims', as: :store_extend_claims
  scope path: '/benefits' do
    post 'estimate', to: 'estimate_benefits#estimate_benefits', as: :estimate_benefits
  end
  scope path: '/assets' do
    post 'tally', to: 'tally_assets#tally_assets', as: :tally_assets
  end
  resources :purchases, only: [], path: 'purchases', controller: 'settle_purchases' do
    post 'settle', on: :collection, action: :settle_purchases, as: :settle_purchases
  end
  scope controller: :prioritize_partners, path: '/partners' do
    post 'prioritize', action: :prioritize_partners, as: :prioritize_partners
  end
  post '/subscriptions/rank', to: 'rank_subscriptions#rank_subscriptions', as: :rank_subscriptions
  scope controller: :pause_articles, path: '/articles' do
    post 'pause', action: :pause_articles, as: :pause_articles
  end
  resources :fleets, only: [], path: 'fleets', controller: 'rate_fleets' do
    post 'rate', on: :collection, action: :rate_fleets, as: :rate_fleets
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'finalize_suppliers' do
    post 'finalize', on: :collection, action: :finalize_suppliers, as: :finalize_suppliers
  end
  match('/collections/create', to: 'create_collections#create_collections', via: :post, as: :create_collections)
  post '/fleets/unlock', to: 'unlock_fleets#unlock_fleets', as: :unlock_fleets
  scope controller: :restore_campaigns, path: '/campaigns' do
    post 'restore', action: :restore_campaigns, as: :restore_campaigns
  end
  post '/campaigns/restore/draft', to: 'restore_campaigns#store_restore_campaigns', as: :store_restore_campaigns
  scope path: '/quotes' do
    post 'unlock', to: 'unlock_quotes#unlock_quotes', as: :unlock_quotes
  end
  scope path: '/discounts' do
    post 'review', to: 'review_discounts#review_discounts', as: :review_discounts
  end
  resources :estimates, only: [], path: 'estimates', controller: 'cancel_estimates' do
    post 'cancel', on: :collection, action: :cancel_estimates, as: :cancel_estimates
  end
  resources :customers, only: [], path: 'customers', controller: 'show_customers' do
    post 'show', on: :collection, action: :show_customers, as: :show_customers
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'price_suppliers' do
    post 'price', on: :collection, action: :price_suppliers, as: :price_suppliers
  end
  post '/fulfillments/show', to: 'show_fulfillments#show_fulfillments', as: :show_fulfillments
  post '/orders/rate', to: 'rate_orders#rate_orders', as: :rate_orders
  match('/collections/price', to: 'price_collections#price_collections', via: :post, as: :price_collections)
  post '/stores/restore', to: 'restore_stores#restore_stores', as: :restore_stores
  post '/quotes/pause', to: 'pause_quotes#pause_quotes', as: :pause_quotes
  post '/bookings/close', to: 'close_bookings#close_bookings', as: :close_bookings
  scope path: '/deposits' do
    post 'finalize', to: 'finalize_deposits#finalize_deposits', as: :finalize_deposits
  end
  post '/memberships/pin', to: 'pin_memberships#pin_memberships', as: :pin_memberships
  post '/memberships/pin/draft', to: 'pin_memberships#store_pin_memberships', as: :store_pin_memberships
  scope controller: :assign_deposits, path: '/deposits' do
    post 'assign', action: :assign_deposits, as: :assign_deposits
  end
  scope controller: :unlock_donations, path: '/donations' do
    post 'unlock', action: :unlock_donations, as: :unlock_donations
  end
  resources :carts, only: [], path: 'carts', controller: 'list_carts' do
    post 'list', on: :collection, action: :list_carts, as: :list_carts
  end
  match('/menus/extend', to: 'extend_menus#extend_menus', via: :post, as: :extend_menus)
  scope controller: :pause_balances, path: '/balances' do
    post 'pause', action: :pause_balances, as: :pause_balances
  end
  scope controller: :tally_claims, path: '/claims' do
    post 'tally', action: :tally_claims, as: :tally_claims
  end
  scope controller: :track_registrations, path: '/registrations' do
    post 'track', action: :track_registrations, as: :track_registrations
  end
  scope controller: :reconcile_purchases, path: '/purchases' do
    post 'reconcile', action: :reconcile_purchases, as: :reconcile_purchases
  end
  post '/workorders/price', to: 'price_workorders#price_workorders', as: :price_workorders
  match('/shipments/plan', to: 'plan_shipments#plan_shipments', via: :post, as: :plan_shipments)
  scope controller: :split_clinics, path: '/clinics' do
    post 'split', action: :split_clinics, as: :split_clinics
  end
  scope path: '/accounts' do
    post 'unlock', to: 'unlock_accounts#unlock_accounts', as: :unlock_accounts
  end
  post '/terms/update/*id', to: 'update_terms#update_terms', as: :update_terms, format: false
  resources :badges, only: [], path: 'badges', controller: 'list_badges' do
    post 'list', on: :collection, action: :list_badges, as: :list_badges
  end
  resources :departments, only: [], path: 'departments', controller: 'lock_departments' do
    post 'lock', on: :collection, action: :lock_departments, as: :lock_departments
  end
  post '/warranties/reopen', to: 'reopen_warranties#reopen_warranties', as: :reopen_warranties
  resources :leads, only: [], path: 'leads', controller: 'track_leads' do
    post 'track', on: :collection, action: :track_leads, as: :track_leads
  end
  match('/reservations/activate', to: 'activate_reservations#activate_reservations', via: :post, as: :activate_reservations)
  match('/leases/detail', to: 'detail_leases#detail_leases', via: :post, as: :detail_leases)
  post '/categories/plan', to: 'plan_categories#plan_categories', as: :plan_categories
  match('/estimates/submit/*id', to: 'submit_estimates#submit_estimates', via: :post, as: :submit_estimates, format: false)
  scope controller: :update_branches, path: '/branches' do
    post 'update', action: :update_branches, as: :update_branches
  end
  scope controller: :transfer_plans, path: '/plans' do
    post 'transfer', action: :transfer_plans, as: :transfer_plans
  end
  post '/contacts/detail', to: 'detail_contacts#detail_contacts', as: :detail_contacts
  match('/trips/close', to: 'close_trips#close_trips', via: :post, as: :close_trips)
  post '/rosters/hold', to: 'hold_rosters#hold_rosters', as: :hold_rosters
  scope path: '/customers' do
    post 'confirm', to: 'confirm_customers#confirm_customers', as: :confirm_customers
  end
  resources :prices, only: [], path: 'prices', controller: 'estimate_prices' do
    post 'estimate', on: :collection, action: :estimate_prices, as: :estimate_prices
  end
  post '/reviews/finalize', to: 'finalize_reviews#finalize_reviews', as: :finalize_reviews
  scope path: '/vouchers' do
    post 'close', to: 'close_vouchers#close_vouchers', as: :close_vouchers
  end
  match('/vouchers/detail', to: 'detail_vouchers#detail_vouchers', via: :post, as: :detail_vouchers)
  scope controller: :list_articles, path: '/articles' do
    post 'list', action: :list_articles, as: :list_articles
  end
  scope path: '/shifts' do
    post 'show', to: 'show_shifts#show_shifts', as: :show_shifts
  end
  scope controller: :hold_dispatches, path: '/dispatches' do
    post 'hold', action: :hold_dispatches, as: :hold_dispatches
  end
  resources :orders, only: [], path: 'orders', controller: 'schedule_orders' do
    post 'schedule', on: :collection, action: :schedule_orders, as: :schedule_orders
  end
  scope controller: :reserve_accounts, path: '/accounts' do
    post 'reserve', action: :reserve_accounts, as: :reserve_accounts
  end
  scope controller: :reconcile_collections, path: '/collections' do
    post 'reconcile', action: :reconcile_collections, as: :reconcile_collections
  end
  match('/collections/resume', to: 'resume_collections#resume_collections', via: :post, as: :resume_collections)
  post '/tickets/transfer', to: 'transfer_tickets#transfer_tickets', as: :transfer_tickets
  scope controller: :close_purchases, path: '/purchases' do
    post 'close', action: :close_purchases, as: :close_purchases
  end
  scope path: '/coupons' do
    post 'tally', to: 'tally_coupons#tally_coupons', as: :tally_coupons
  end
  scope path: '/rewards' do
    post 'split', to: 'split_rewards#split_rewards', as: :split_rewards
  end
  scope controller: :suspend_campaigns, path: '/campaigns' do
    post 'suspend', action: :suspend_campaigns, as: :suspend_campaigns
  end
  match('/parcels/confirm', to: 'confirm_parcels#confirm_parcels', via: :post, as: :confirm_parcels)
  resources :receipts, only: [], path: 'receipts', controller: 'summarize_receipts' do
    post 'summarize', on: :collection, action: :summarize_receipts, as: :summarize_receipts
  end
  resources :guests, only: [], path: 'guests', controller: 'restore_guests' do
    post 'restore', on: :collection, action: :restore_guests, as: :restore_guests
  end
  resources :inspections, only: [], path: 'inspections', controller: 'close_inspections' do
    post 'close', on: :collection, action: :close_inspections, as: :close_inspections
  end
  resources :addresses, only: [], path: 'addresses', controller: 'plan_addresses' do
    post 'plan', on: :collection, action: :plan_addresses, as: :plan_addresses
  end
  scope controller: :transfer_wishlists, path: '/wishlists' do
    post 'transfer', action: :transfer_wishlists, as: :transfer_wishlists
  end
  post '/trainings/plan', to: 'plan_trainings#plan_trainings', as: :plan_trainings
  post '/benefits/confirm/*id', to: 'confirm_benefits#confirm_benefits', as: :confirm_benefits, format: false
  scope controller: :merge_tasks, path: '/tasks' do
    post 'merge', action: :merge_tasks, as: :merge_tasks
  end
  match('/projects/cancel', to: 'cancel_projects#cancel_projects', via: :post, as: :cancel_projects)
  post '/projects/cancel/draft', to: 'cancel_projects#store_cancel_projects', as: :store_cancel_projects
  match('/vehicles/estimate', to: 'estimate_vehicles#estimate_vehicles', via: :post, as: :estimate_vehicles)
  scope controller: :merge_surveys, path: '/surveys' do
    post 'merge', action: :merge_surveys, as: :merge_surveys
  end
  resources :channels, only: [], path: 'channels', controller: 'approve_channels' do
    post 'approve', on: :collection, action: :approve_channels, as: :approve_channels
  end
  match('/agreements/rank', to: 'rank_agreements#rank_agreements', via: :post, as: :rank_agreements)
  post '/appointments/prioritize', to: 'prioritize_appointments#prioritize_appointments', as: :prioritize_appointments
  scope controller: :notify_transfers, path: '/transfers' do
    post 'notify', action: :notify_transfers, as: :notify_transfers
  end
  post '/transfers/notify/draft', to: 'notify_transfers#store_notify_transfers', as: :store_notify_transfers
  match('/jobs/close', to: 'close_jobs#close_jobs', via: :post, as: :close_jobs)
  post '/benefits/assign', to: 'assign_benefits#assign_benefits', as: :assign_benefits
  scope path: '/tours' do
    post 'restore', to: 'restore_tours#restore_tours', as: :restore_tours
  end
  match('/rewards/assign', to: 'assign_rewards#assign_rewards', via: :post, as: :assign_rewards)
  scope path: '/workorders' do
    post 'suspend', to: 'suspend_workorders#suspend_workorders', as: :suspend_workorders
  end
  post '/claims/schedule', to: 'schedule_claims#schedule_claims', as: :schedule_claims
  post '/promotions/hold', to: 'hold_promotions#hold_promotions', as: :hold_promotions
  post '/rosters/close', to: 'close_rosters#close_rosters', as: :close_rosters
  post '/loans/finalize', to: 'finalize_loans#finalize_loans', as: :finalize_loans
  post '/customers/reassign', to: 'reassign_customers#reassign_customers', as: :reassign_customers
  match('/visits/approve', to: 'approve_visits#approve_visits', via: :post, as: :approve_visits)
  resources :lots, only: [], path: 'lots', controller: 'prioritize_lots' do
    post 'prioritize', on: :collection, action: :prioritize_lots, as: :prioritize_lots
  end
  scope controller: :show_collections, path: '/collections' do
    post 'show', action: :show_collections, as: :show_collections
  end
  match('/pickups/lock', to: 'lock_pickups#lock_pickups', via: :post, as: :lock_pickups)
  post '/shipments/transfer', to: 'transfer_shipments#transfer_shipments', as: :transfer_shipments
  scope path: '/milestones' do
    post 'settle', to: 'settle_milestones#settle_milestones', as: :settle_milestones
  end
  scope path: '/payments' do
    post 'show', to: 'show_payments#show_payments', as: :show_payments
  end
  post '/payments/show/draft', to: 'show_payments#store_show_payments', as: :store_show_payments
  scope controller: :batch_deposits, path: '/deposits' do
    post 'batch', action: :batch_deposits, as: :batch_deposits
  end
  post '/deposits/batch/draft', to: 'batch_deposits#store_batch_deposits', as: :store_batch_deposits
  scope controller: :price_forecasts, path: '/forecasts' do
    post 'price', action: :price_forecasts, as: :price_forecasts
  end
  match('/collections/merge', to: 'merge_collections#merge_collections', via: :post, as: :merge_collections)
  post '/estimates/unlock', to: 'unlock_estimates#unlock_estimates', as: :unlock_estimates
  scope controller: :pin_returns, path: '/returns' do
    post 'pin', action: :pin_returns, as: :pin_returns
  end
  resources :quotes, only: [], path: 'quotes', controller: 'transfer_quotes' do
    post 'transfer', on: :collection, action: :transfer_quotes, as: :transfer_quotes
  end
  match('/portfolios/activate', to: 'activate_portfolios#activate_portfolios', via: :post, as: :activate_portfolios)
  post '/vendors/schedule', to: 'schedule_vendors#schedule_vendors', as: :schedule_vendors
  match('/parcels/duplicate', to: 'duplicate_parcels#duplicate_parcels', via: :post, as: :duplicate_parcels)
  scope path: '/reservations' do
    post 'close', to: 'close_reservations#close_reservations', as: :close_reservations
  end
  match('/courses/split', to: 'split_courses#split_courses', via: :post, as: :split_courses)
  scope controller: :resume_timesheets, path: '/timesheets' do
    post 'resume', action: :resume_timesheets, as: :resume_timesheets
  end
  match('/carriers/reopen', to: 'reopen_carriers#reopen_carriers', via: :post, as: :reopen_carriers)
  scope controller: :confirm_guests, path: '/guests' do
    post 'confirm', action: :confirm_guests, as: :confirm_guests
  end
  post '/expenses/merge', to: 'merge_expenses#merge_expenses', as: :merge_expenses
  post '/assets/estimate', to: 'estimate_assets#estimate_assets', as: :estimate_assets
  match('/partners/reopen', to: 'reopen_partners#reopen_partners', via: :post, as: :reopen_partners)
  scope path: '/payments' do
    post 'approve', to: 'approve_payments#approve_payments', as: :approve_payments
  end
  post '/appointments/activate', to: 'activate_appointments#activate_appointments', as: :activate_appointments
  post '/contacts/batch', to: 'batch_contacts#batch_contacts', as: :batch_contacts
  post '/contacts/batch/draft', to: 'batch_contacts#store_batch_contacts', as: :store_batch_contacts
  scope controller: :track_listings, path: '/listings' do
    post 'track/*id', action: :track_listings, as: :track_listings, format: false
  end
  post '/teams/duplicate', to: 'duplicate_teams#duplicate_teams', as: :duplicate_teams
  scope controller: :approve_departments, path: '/departments' do
    post 'approve', action: :approve_departments, as: :approve_departments
  end
  resources :batches, only: [], path: 'batches', controller: 'split_batches' do
    post 'split', on: :collection, action: :split_batches, as: :split_batches
  end
  post '/packages/confirm', to: 'confirm_packages#confirm_packages', as: :confirm_packages
  resources :contracts, only: [], path: 'contracts', controller: 'submit_contracts' do
    post 'submit', on: :collection, action: :submit_contracts, as: :submit_contracts
  end
  match('/returns/resume', to: 'resume_returns#resume_returns', via: :post, as: :resume_returns)
  resources :packages, only: [], path: 'packages', controller: 'detail_packages' do
    post 'detail/*id', on: :collection, action: :detail_packages, as: :detail_packages, format: false
  end
  scope controller: :restore_rewards, path: '/rewards' do
    post 'restore', action: :restore_rewards, as: :restore_rewards
  end
  scope controller: :plan_bids, path: '/bids' do
    post 'plan', action: :plan_bids, as: :plan_bids
  end
  post '/vouchers/archive', to: 'archive_vouchers#archive_vouchers', as: :archive_vouchers
  post '/orders/hold', to: 'hold_orders#hold_orders', as: :hold_orders
  post '/benefits/unlock', to: 'unlock_benefits#unlock_benefits', as: :unlock_benefits
  scope path: '/vendors' do
    post 'approve/*id', to: 'approve_vendors#approve_vendors', as: :approve_vendors, format: false
  end
  match('/units/show', to: 'show_units#show_units', via: :post, as: :show_units)
  post '/registrations/pause', to: 'pause_registrations#pause_registrations', as: :pause_registrations
  scope controller: :rate_terms, path: '/terms' do
    post 'rate', action: :rate_terms, as: :rate_terms
  end
  post '/expenses/detail', to: 'detail_expenses#detail_expenses', as: :detail_expenses
  post '/locations/update', to: 'update_locations#update_locations', as: :update_locations
  scope controller: :merge_inspections, path: '/inspections' do
    post 'merge', action: :merge_inspections, as: :merge_inspections
  end
  scope path: '/tenants' do
    post 'pin', to: 'pin_tenants#pin_tenants', as: :pin_tenants
  end
  match('/quotes/prioritize', to: 'prioritize_quotes#prioritize_quotes', via: :post, as: :prioritize_quotes)
  match('/guests/list', to: 'list_guests#list_guests', via: :post, as: :list_guests)
  post '/seasons/track', to: 'track_seasons#track_seasons', as: :track_seasons
  scope path: '/campaigns' do
    post 'reconcile', to: 'reconcile_campaigns#reconcile_campaigns', as: :reconcile_campaigns
  end
  scope controller: :reopen_loans, path: '/loans' do
    post 'reopen', action: :reopen_loans, as: :reopen_loans
  end
  scope controller: :reschedule_wishlists, path: '/wishlists' do
    post 'reschedule', action: :reschedule_wishlists, as: :reschedule_wishlists
  end
  scope controller: :assign_campaigns, path: '/campaigns' do
    post 'assign', action: :assign_campaigns, as: :assign_campaigns
  end
  match('/payouts/lock', to: 'lock_payouts#lock_payouts', via: :post, as: :lock_payouts)
  match('/returns/unlock', to: 'unlock_returns#unlock_returns', via: :post, as: :unlock_returns)
  post '/payments/review', to: 'review_payments#review_payments', as: :review_payments
  post '/coupons/prioritize', to: 'prioritize_coupons#prioritize_coupons', as: :prioritize_coupons
  scope controller: :pause_pickups, path: '/pickups' do
    post 'pause', action: :pause_pickups, as: :pause_pickups
  end
  resources :prices, only: [], path: 'prices', controller: 'confirm_prices' do
    post 'confirm', on: :collection, action: :confirm_prices, as: :confirm_prices
  end
  resources :articles, only: [], path: 'articles', controller: 'reserve_articles' do
    post 'reserve', on: :collection, action: :reserve_articles, as: :reserve_articles
  end
  scope path: '/campaigns' do
    post 'track', to: 'track_campaigns#track_campaigns', as: :track_campaigns
  end
  match('/leases/show', to: 'show_leases#show_leases', via: :post, as: :show_leases)
  post '/vendors/prioritize', to: 'prioritize_vendors#prioritize_vendors', as: :prioritize_vendors
  scope path: '/estimates' do
    post 'plan', to: 'plan_estimates#plan_estimates', as: :plan_estimates
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'review_enrollments' do
    post 'review', on: :collection, action: :review_enrollments, as: :review_enrollments
  end
  match('/trainings/confirm', to: 'confirm_trainings#confirm_trainings', via: :post, as: :confirm_trainings)
  post '/terms/prioritize', to: 'prioritize_terms#prioritize_terms', as: :prioritize_terms
  post '/drivers/hold', to: 'hold_drivers#hold_drivers', as: :hold_drivers
  match('/wishlists/price', to: 'price_wishlists#price_wishlists', via: :post, as: :price_wishlists)
  scope path: '/proposals' do
    post 'assign', to: 'assign_proposals#assign_proposals', as: :assign_proposals
  end
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'split_subscriptions' do
    post 'split', on: :collection, action: :split_subscriptions, as: :split_subscriptions
  end
  resources :balances, only: [], path: 'balances', controller: 'confirm_balances' do
    post 'confirm', on: :collection, action: :confirm_balances, as: :confirm_balances
  end
  match('/vouchers/prioritize', to: 'prioritize_vouchers#prioritize_vouchers', via: :post, as: :prioritize_vouchers)
  scope controller: :duplicate_vendors, path: '/vendors' do
    post 'duplicate', action: :duplicate_vendors, as: :duplicate_vendors
  end
  resources :inspections, only: [], path: 'inspections', controller: 'pin_inspections' do
    post 'pin', on: :collection, action: :pin_inspections, as: :pin_inspections
  end
  scope path: '/milestones' do
    post 'split', to: 'split_milestones#split_milestones', as: :split_milestones
  end
  post '/events/prioritize', to: 'prioritize_events#prioritize_events', as: :prioritize_events
  match('/expenses/restore', to: 'restore_expenses#restore_expenses', via: :post, as: :restore_expenses)
  scope controller: :show_quotes, path: '/quotes' do
    post 'show', action: :show_quotes, as: :show_quotes
  end
  post '/quotes/show/draft', to: 'show_quotes#store_show_quotes', as: :store_show_quotes
  scope controller: :approve_clinics, path: '/clinics' do
    post 'approve', action: :approve_clinics, as: :approve_clinics
  end
  resources :packages, only: [], path: 'packages', controller: 'split_packages' do
    post 'split/*id', on: :collection, action: :split_packages, as: :split_packages, format: false
  end
  scope path: '/events' do
    post 'merge', to: 'merge_events#merge_events', as: :merge_events
  end
  match('/forecasts/duplicate', to: 'duplicate_forecasts#duplicate_forecasts', via: :post, as: :duplicate_forecasts)
  post '/deliveries/update', to: 'update_deliveries#update_deliveries', as: :update_deliveries
  match('/clinics/confirm', to: 'confirm_clinics#confirm_clinics', via: :post, as: :confirm_clinics)
  post '/terms/assign', to: 'assign_terms#assign_terms', as: :assign_terms
  scope controller: :submit_payments, path: '/payments' do
    post 'submit', action: :submit_payments, as: :submit_payments
  end
  match('/milestones/close', to: 'close_milestones#close_milestones', via: :post, as: :close_milestones)
  resources :devices, only: [], path: 'devices', controller: 'extend_devices' do
    post 'extend', on: :collection, action: :extend_devices, as: :extend_devices
  end
  post '/stores/lock', to: 'lock_stores#lock_stores', as: :lock_stores
  post '/quotes/price/*id', to: 'price_quotes#price_quotes', as: :price_quotes, format: false
  scope controller: :prioritize_clinics, path: '/clinics' do
    post 'prioritize', action: :prioritize_clinics, as: :prioritize_clinics
  end
  match('/wishlists/split', to: 'split_wishlists#split_wishlists', via: :post, as: :split_wishlists)
  match('/programs/approve', to: 'approve_programs#approve_programs', via: :post, as: :approve_programs)
  scope controller: :close_locations, path: '/locations' do
    post 'close', action: :close_locations, as: :close_locations
  end
  match('/payouts/rank', to: 'rank_payouts#rank_payouts', via: :post, as: :rank_payouts)
  scope controller: :split_transfers, path: '/transfers' do
    post 'split', action: :split_transfers, as: :split_transfers
  end
  resources :appointments, only: [], path: 'appointments', controller: 'schedule_appointments' do
    post 'schedule', on: :collection, action: :schedule_appointments, as: :schedule_appointments
  end
  post '/seasons/reconcile/*id', to: 'reconcile_seasons#reconcile_seasons', as: :reconcile_seasons, format: false
  scope controller: :notify_accounts, path: '/accounts' do
    post 'notify', action: :notify_accounts, as: :notify_accounts
  end
  scope controller: :cancel_forecasts, path: '/forecasts' do
    post 'cancel', action: :cancel_forecasts, as: :cancel_forecasts
  end
  post '/benefits/reconcile', to: 'reconcile_benefits#reconcile_benefits', as: :reconcile_benefits
  scope controller: :settle_drivers, path: '/drivers' do
    post 'settle', action: :settle_drivers, as: :settle_drivers
  end
  post '/expenses/resume', to: 'resume_expenses#resume_expenses', as: :resume_expenses
  resources :tenants, only: [], path: 'tenants', controller: 'track_tenants' do
    post 'track', on: :collection, action: :track_tenants, as: :track_tenants
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'pause_vouchers' do
    post 'pause', on: :collection, action: :pause_vouchers, as: :pause_vouchers
  end
  match('/suppliers/cancel', to: 'cancel_suppliers#cancel_suppliers', via: :post, as: :cancel_suppliers)
  resources :reviews, only: [], path: 'reviews', controller: 'reschedule_reviews' do
    post 'reschedule', on: :collection, action: :reschedule_reviews, as: :reschedule_reviews
  end
  post '/batches/extend', to: 'extend_batches#extend_batches', as: :extend_batches
  scope path: '/patients' do
    post 'reassign', to: 'reassign_patients#reassign_patients', as: :reassign_patients
  end
  scope path: '/tenants' do
    post 'pause', to: 'pause_tenants#pause_tenants', as: :pause_tenants
  end
  resources :itineraries, only: [], path: 'itineraries', controller: 'batch_itineraries' do
    post 'batch', on: :collection, action: :batch_itineraries, as: :batch_itineraries
  end
  scope path: '/vouchers' do
    post 'tally', to: 'tally_vouchers#tally_vouchers', as: :tally_vouchers
  end
  match('/carts/review', to: 'review_carts#review_carts', via: :post, as: :review_carts)
  scope controller: :cancel_vouchers, path: '/vouchers' do
    post 'cancel', action: :cancel_vouchers, as: :cancel_vouchers
  end
  scope controller: :notify_batches, path: '/batches' do
    post 'notify', action: :notify_batches, as: :notify_batches
  end
  post '/patients/close', to: 'close_patients#close_patients', as: :close_patients
  scope path: '/coupons' do
    post 'summarize', to: 'summarize_coupons#summarize_coupons', as: :summarize_coupons
  end
  scope controller: :suspend_devices, path: '/devices' do
    post 'suspend', action: :suspend_devices, as: :suspend_devices
  end
  post '/facilities/batch', to: 'batch_facilities#batch_facilities', as: :batch_facilities
  scope controller: :confirm_devices, path: '/devices' do
    post 'confirm', action: :confirm_devices, as: :confirm_devices
  end
  post '/contacts/reschedule', to: 'reschedule_contacts#reschedule_contacts', as: :reschedule_contacts
  scope controller: :activate_products, path: '/products' do
    post 'activate', action: :activate_products, as: :activate_products
  end
  match('/vendors/review', to: 'review_vendors#review_vendors', via: :post, as: :review_vendors)
  post '/dispatches/show', to: 'show_dispatches#show_dispatches', as: :show_dispatches
  scope controller: :show_rentals, path: '/rentals' do
    post 'show', action: :show_rentals, as: :show_rentals
  end
  scope controller: :restore_menus, path: '/menus' do
    post 'restore', action: :restore_menus, as: :restore_menus
  end
  match('/facilities/duplicate', to: 'duplicate_facilities#duplicate_facilities', via: :post, as: :duplicate_facilities)
  match('/courses/finalize', to: 'finalize_courses#finalize_courses', via: :post, as: :finalize_courses)
  scope path: '/venues' do
    post 'rank', to: 'rank_venues#rank_venues', as: :rank_venues
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'review_prescriptions' do
    post 'review', on: :collection, action: :review_prescriptions, as: :review_prescriptions
  end
  scope controller: :notify_programs, path: '/programs' do
    post 'notify', action: :notify_programs, as: :notify_programs
  end
  post '/drivers/estimate', to: 'estimate_drivers#estimate_drivers', as: :estimate_drivers
  post '/trainings/resume', to: 'resume_trainings#resume_trainings', as: :resume_trainings
  scope controller: :create_prescriptions, path: '/prescriptions' do
    post 'create/*id', action: :create_prescriptions, as: :create_prescriptions, format: false
  end
  scope path: '/subscriptions' do
    post 'reserve', to: 'reserve_subscriptions#reserve_subscriptions', as: :reserve_subscriptions
  end
  post '/subscriptions/reserve/draft', to: 'reserve_subscriptions#store_reserve_subscriptions', as: :store_reserve_subscriptions
  scope controller: :publish_periods, path: '/periods' do
    post 'publish', action: :publish_periods, as: :publish_periods
  end
  resources :leases, only: [], path: 'leases', controller: 'tally_leases' do
    post 'tally', on: :collection, action: :tally_leases, as: :tally_leases
  end
  resources :listings, only: [], path: 'listings', controller: 'assign_listings' do
    post 'assign', on: :collection, action: :assign_listings, as: :assign_listings
  end
  post '/listings/assign/draft', to: 'assign_listings#store_assign_listings', as: :store_assign_listings
  post '/tenants/extend', to: 'extend_tenants#extend_tenants', as: :extend_tenants
  resources :warehouses, only: [], path: 'warehouses', controller: 'notify_warehouses' do
    post 'notify', on: :collection, action: :notify_warehouses, as: :notify_warehouses
  end
  post '/shipments/finalize', to: 'finalize_shipments#finalize_shipments', as: :finalize_shipments
  resources :campaigns, only: [], path: 'campaigns', controller: 'review_campaigns' do
    post 'review', on: :collection, action: :review_campaigns, as: :review_campaigns
  end
  post '/installments/suspend/*id', to: 'suspend_installments#suspend_installments', as: :suspend_installments, format: false
  match('/claims/price', to: 'price_claims#price_claims', via: :post, as: :price_claims)
  match('/enrollments/reassign', to: 'reassign_enrollments#reassign_enrollments', via: :post, as: :reassign_enrollments)
  scope controller: :list_programs, path: '/programs' do
    post 'list', action: :list_programs, as: :list_programs
  end
  post '/payments/price', to: 'price_payments#price_payments', as: :price_payments
  resources :discounts, only: [], path: 'discounts', controller: 'pin_discounts' do
    post 'pin', on: :collection, action: :pin_discounts, as: :pin_discounts
  end
  resources :ratings, only: [], path: 'ratings', controller: 'approve_ratings' do
    post 'approve', on: :collection, action: :approve_ratings, as: :approve_ratings
  end
  resources :invoices, only: [], path: 'invoices', controller: 'approve_invoices' do
    post 'approve', on: :collection, action: :approve_invoices, as: :approve_invoices
  end
  scope path: '/tickets' do
    post 'publish', to: 'publish_tickets#publish_tickets', as: :publish_tickets
  end
  post '/lots/close', to: 'close_lots#close_lots', as: :close_lots
  post '/addresses/pin', to: 'pin_addresses#pin_addresses', as: :pin_addresses
  resources :contacts, only: [], path: 'contacts', controller: 'assign_contacts' do
    post 'assign/*id', on: :collection, action: :assign_contacts, as: :assign_contacts, format: false
  end
  match('/balances/reserve', to: 'reserve_balances#reserve_balances', via: :post, as: :reserve_balances)
  post '/seasons/summarize', to: 'summarize_seasons#summarize_seasons', as: :summarize_seasons
  resources :teams, only: [], path: 'teams', controller: 'reschedule_teams' do
    post 'reschedule', on: :collection, action: :reschedule_teams, as: :reschedule_teams
  end
  scope controller: :rate_deliveries, path: '/deliveries' do
    post 'rate', action: :rate_deliveries, as: :rate_deliveries
  end
  post '/deliveries/rate/draft', to: 'rate_deliveries#store_rate_deliveries', as: :store_rate_deliveries
  scope controller: :create_positions, path: '/positions' do
    post 'create', action: :create_positions, as: :create_positions
  end
  scope path: '/events' do
    post 'hold', to: 'hold_events#hold_events', as: :hold_events
  end
  scope path: '/channels' do
    post 'publish', to: 'publish_channels#publish_channels', as: :publish_channels
  end
  post '/units/approve', to: 'approve_units#approve_units', as: :approve_units
  post '/workorders/pin', to: 'pin_workorders#pin_workorders', as: :pin_workorders
  post '/workorders/pin/draft', to: 'pin_workorders#store_pin_workorders', as: :store_pin_workorders
  scope path: '/venues' do
    post 'unlock', to: 'unlock_venues#unlock_venues', as: :unlock_venues
  end
  resources :kits, only: [], path: 'kits', controller: 'finalize_kits' do
    post 'finalize', on: :collection, action: :finalize_kits, as: :finalize_kits
  end
  scope path: '/timesheets' do
    post 'tally', to: 'tally_timesheets#tally_timesheets', as: :tally_timesheets
  end
  scope controller: :extend_tours, path: '/tours' do
    post 'extend', action: :extend_tours, as: :extend_tours
  end
  scope controller: :confirm_shifts, path: '/shifts' do
    post 'confirm', action: :confirm_shifts, as: :confirm_shifts
  end
  scope path: '/listings' do
    post 'unlock', to: 'unlock_listings#unlock_listings', as: :unlock_listings
  end
  post '/partners/reserve', to: 'reserve_partners#reserve_partners', as: :reserve_partners
  post '/deposits/archive', to: 'archive_deposits#archive_deposits', as: :archive_deposits
  scope controller: :settle_jobs, path: '/jobs' do
    post 'settle', action: :settle_jobs, as: :settle_jobs
  end
  post '/invoices/reschedule', to: 'reschedule_invoices#reschedule_invoices', as: :reschedule_invoices
  match('/claims/track', to: 'track_claims#track_claims', via: :post, as: :track_claims)
  resources :expenses, only: [], path: 'expenses', controller: 'schedule_expenses' do
    post 'schedule', on: :collection, action: :schedule_expenses, as: :schedule_expenses
  end
  post '/visits/reserve', to: 'reserve_visits#reserve_visits', as: :reserve_visits
  resources :surveys, only: [], path: 'surveys', controller: 'split_surveys' do
    post 'split', on: :collection, action: :split_surveys, as: :split_surveys
  end
  post '/contracts/prioritize', to: 'prioritize_contracts#prioritize_contracts', as: :prioritize_contracts
  post '/campaigns/schedule', to: 'schedule_campaigns#schedule_campaigns', as: :schedule_campaigns
  post '/products/schedule', to: 'schedule_products#schedule_products', as: :schedule_products
  scope controller: :reassign_transfers, path: '/transfers' do
    post 'reassign', action: :reassign_transfers, as: :reassign_transfers
  end
  resources :appointments, only: [], path: 'appointments', controller: 'unlock_appointments' do
    post 'unlock', on: :collection, action: :unlock_appointments, as: :unlock_appointments
  end
  scope controller: :assign_timesheets, path: '/timesheets' do
    post 'assign', action: :assign_timesheets, as: :assign_timesheets
  end
  post '/timesheets/assign/draft', to: 'assign_timesheets#store_assign_timesheets', as: :store_assign_timesheets
  scope controller: :summarize_pledges, path: '/pledges' do
    post 'summarize', action: :summarize_pledges, as: :summarize_pledges
  end
  post '/forecasts/rate', to: 'rate_forecasts#rate_forecasts', as: :rate_forecasts
  resources :badges, only: [], path: 'badges', controller: 'notify_badges' do
    post 'notify', on: :collection, action: :notify_badges, as: :notify_badges
  end
end
