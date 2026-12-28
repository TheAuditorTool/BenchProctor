Rails.application.routes.draw do
  resources :venues, only: [], path: 'venues', controller: 'assign_venues' do
    post 'assign', on: :collection, action: :assign_venues, as: :assign_venues
  end
  match('/itineraries/review', to: 'review_itineraries#review_itineraries', via: :post, as: :review_itineraries)
  scope controller: :notify_memberships, path: '/memberships' do
    post 'notify', action: :notify_memberships, as: :notify_memberships
  end
  resources :allocations, only: [], path: 'allocations', controller: 'approve_allocations' do
    post 'approve', on: :collection, action: :approve_allocations, as: :approve_allocations
  end
  post '/fleets/confirm', to: 'confirm_fleets#confirm_fleets', as: :confirm_fleets
  resources :leads, only: [], path: 'leads', controller: 'reopen_leads' do
    post 'reopen', on: :collection, action: :reopen_leads, as: :reopen_leads
  end
  post '/leads/reopen/draft', to: 'reopen_leads#store_reopen_leads', as: :store_reopen_leads
  match('/invoices/reopen', to: 'reopen_invoices#reopen_invoices', via: :post, as: :reopen_invoices)
  resources :patients, only: [], path: 'patients', controller: 'publish_patients' do
    post 'publish', on: :collection, action: :publish_patients, as: :publish_patients
  end
  scope path: '/bids' do
    post 'restore', to: 'restore_bids#restore_bids', as: :restore_bids
  end
  post '/bids/restore/draft', to: 'restore_bids#store_restore_bids', as: :store_restore_bids
  scope path: '/tickets' do
    post 'reconcile', to: 'reconcile_tickets#reconcile_tickets', as: :reconcile_tickets
  end
  scope controller: :rate_invoices, path: '/invoices' do
    post 'rate/*id', action: :rate_invoices, as: :rate_invoices, format: false
  end
  post '/bookings/rank', to: 'rank_bookings#rank_bookings', as: :rank_bookings
  match('/rosters/prioritize', to: 'prioritize_rosters#prioritize_rosters', via: :post, as: :prioritize_rosters)
  post '/rosters/prioritize/draft', to: 'prioritize_rosters#store_prioritize_rosters', as: :store_prioritize_rosters
  resources :payouts, only: [], path: 'payouts', controller: 'duplicate_payouts' do
    post 'duplicate', on: :collection, action: :duplicate_payouts, as: :duplicate_payouts
  end
  scope path: '/reviews' do
    post 'lock', to: 'lock_reviews#lock_reviews', as: :lock_reviews
  end
  post '/badges/rank', to: 'rank_badges#rank_badges', as: :rank_badges
  scope path: '/reviews' do
    post 'price', to: 'price_reviews#price_reviews', as: :price_reviews
  end
  resources :ratings, only: [], path: 'ratings', controller: 'hold_ratings' do
    post 'hold', on: :collection, action: :hold_ratings, as: :hold_ratings
  end
  scope controller: :show_courses, path: '/courses' do
    post 'show', action: :show_courses, as: :show_courses
  end
  resources :bids, only: [], path: 'bids', controller: 'extend_bids' do
    post 'extend', on: :collection, action: :extend_bids, as: :extend_bids
  end
  scope path: '/batches' do
    post 'approve', to: 'approve_batches#approve_batches', as: :approve_batches
  end
  resources :clinics, only: [], path: 'clinics', controller: 'show_clinics' do
    post 'show', on: :collection, action: :show_clinics, as: :show_clinics
  end
  resources :drivers, only: [], path: 'drivers', controller: 'price_drivers' do
    post 'price/*id', on: :collection, action: :price_drivers, as: :price_drivers, format: false
  end
  post '/refunds/rate', to: 'rate_refunds#rate_refunds', as: :rate_refunds
  post '/visits/show', to: 'show_visits#show_visits', as: :show_visits
  resources :segments, only: [], path: 'segments', controller: 'pause_segments' do
    post 'pause', on: :collection, action: :pause_segments, as: :pause_segments
  end
  post '/partners/assign', to: 'assign_partners#assign_partners', as: :assign_partners
  scope controller: :summarize_credits, path: '/credits' do
    post 'summarize', action: :summarize_credits, as: :summarize_credits
  end
  resources :transfers, only: [], path: 'transfers', controller: 'close_transfers' do
    post 'close', on: :collection, action: :close_transfers, as: :close_transfers
  end
  scope controller: :suspend_seasons, path: '/seasons' do
    post 'suspend', action: :suspend_seasons, as: :suspend_seasons
  end
  scope path: '/allocations' do
    post 'hold/*id', to: 'hold_allocations#hold_allocations', as: :hold_allocations, format: false
  end
  resources :drivers, only: [], path: 'drivers', controller: 'create_drivers' do
    post 'create', on: :collection, action: :create_drivers, as: :create_drivers
  end
  match('/wishlists/hold', to: 'hold_wishlists#hold_wishlists', via: :post, as: :hold_wishlists)
  post '/contracts/plan', to: 'plan_contracts#plan_contracts', as: :plan_contracts
  post '/contracts/plan/draft', to: 'plan_contracts#store_plan_contracts', as: :store_plan_contracts
  post '/locations/confirm', to: 'confirm_locations#confirm_locations', as: :confirm_locations
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'track_fulfillments' do
    post 'track/*id', on: :collection, action: :track_fulfillments, as: :track_fulfillments, format: false
  end
  post '/expenses/transfer', to: 'transfer_expenses#transfer_expenses', as: :transfer_expenses
  scope controller: :duplicate_terms, path: '/terms' do
    post 'duplicate', action: :duplicate_terms, as: :duplicate_terms
  end
  post '/rentals/unlock', to: 'unlock_rentals#unlock_rentals', as: :unlock_rentals
  scope controller: :reopen_plans, path: '/plans' do
    post 'reopen', action: :reopen_plans, as: :reopen_plans
  end
  resources :deliveries, only: [], path: 'deliveries', controller: 'batch_deliveries' do
    post 'batch', on: :collection, action: :batch_deliveries, as: :batch_deliveries
  end
  resources :bookings, only: [], path: 'bookings', controller: 'plan_bookings' do
    post 'plan', on: :collection, action: :plan_bookings, as: :plan_bookings
  end
  post '/trips/hold', to: 'hold_trips#hold_trips', as: :hold_trips
  post '/trips/hold/draft', to: 'hold_trips#store_hold_trips', as: :store_hold_trips
  resources :payments, only: [], path: 'payments', controller: 'approve_payments' do
    post 'approve', on: :collection, action: :approve_payments, as: :approve_payments
  end
  post '/surveys/prioritize', to: 'prioritize_surveys#prioritize_surveys', as: :prioritize_surveys
  post '/packages/resume/*id', to: 'resume_packages#resume_packages', as: :resume_packages, format: false
  scope path: '/addresses' do
    post 'reconcile', to: 'reconcile_addresses#reconcile_addresses', as: :reconcile_addresses
  end
  resources :campaigns, only: [], path: 'campaigns', controller: 'approve_campaigns' do
    post 'approve', on: :collection, action: :approve_campaigns, as: :approve_campaigns
  end
  match('/fleets/approve', to: 'approve_fleets#approve_fleets', via: :post, as: :approve_fleets)
  resources :dispatches, only: [], path: 'dispatches', controller: 'schedule_dispatches' do
    post 'schedule', on: :collection, action: :schedule_dispatches, as: :schedule_dispatches
  end
  scope path: '/fleets' do
    post 'suspend', to: 'suspend_fleets#suspend_fleets', as: :suspend_fleets
  end
  scope path: '/devices' do
    post 'plan', to: 'plan_devices#plan_devices', as: :plan_devices
  end
  scope controller: :estimate_receipts, path: '/receipts' do
    post 'estimate', action: :estimate_receipts, as: :estimate_receipts
  end
  scope path: '/benefits' do
    post 'hold/*id', to: 'hold_benefits#hold_benefits', as: :hold_benefits, format: false
  end
  post '/categories/hold', to: 'hold_categories#hold_categories', as: :hold_categories
  resources :vehicles, only: [], path: 'vehicles', controller: 'restore_vehicles' do
    post 'restore', on: :collection, action: :restore_vehicles, as: :restore_vehicles
  end
  match('/rosters/show', to: 'show_rosters#show_rosters', via: :post, as: :show_rosters)
  post '/suppliers/lock', to: 'lock_suppliers#lock_suppliers', as: :lock_suppliers
  post '/campaigns/settle', to: 'settle_campaigns#settle_campaigns', as: :settle_campaigns
  match('/guests/close', to: 'close_guests#close_guests', via: :post, as: :close_guests)
  resources :prices, only: [], path: 'prices', controller: 'extend_prices' do
    post 'extend', on: :collection, action: :extend_prices, as: :extend_prices
  end
  post '/batches/summarize', to: 'summarize_batches#summarize_batches', as: :summarize_batches
  match('/assets/cancel', to: 'cancel_assets#cancel_assets', via: :post, as: :cancel_assets)
  resources :discounts, only: [], path: 'discounts', controller: 'show_discounts' do
    post 'show', on: :collection, action: :show_discounts, as: :show_discounts
  end
  scope path: '/venues' do
    post 'schedule', to: 'schedule_venues#schedule_venues', as: :schedule_venues
  end
  post '/guests/prioritize', to: 'prioritize_guests#prioritize_guests', as: :prioritize_guests
  match('/memberships/hold', to: 'hold_memberships#hold_memberships', via: :post, as: :hold_memberships)
  scope path: '/surveys' do
    post 'lock', to: 'lock_surveys#lock_surveys', as: :lock_surveys
  end
  match('/segments/summarize', to: 'summarize_segments#summarize_segments', via: :post, as: :summarize_segments)
  post '/vendors/hold', to: 'hold_vendors#hold_vendors', as: :hold_vendors
  scope controller: :archive_venues, path: '/venues' do
    post 'archive', action: :archive_venues, as: :archive_venues
  end
  post '/venues/archive/draft', to: 'archive_venues#store_archive_venues', as: :store_archive_venues
  match('/donations/lock', to: 'lock_donations#lock_donations', via: :post, as: :lock_donations)
  post '/rewards/create', to: 'create_rewards#create_rewards', as: :create_rewards
  scope path: '/grants' do
    post 'assign', to: 'assign_grants#assign_grants', as: :assign_grants
  end
  resources :leases, only: [], path: 'leases', controller: 'pause_leases' do
    post 'pause', on: :collection, action: :pause_leases, as: :pause_leases
  end
  resources :payouts, only: [], path: 'payouts', controller: 'detail_payouts' do
    post 'detail', on: :collection, action: :detail_payouts, as: :detail_payouts
  end
  scope path: '/timesheets' do
    post 'lock', to: 'lock_timesheets#lock_timesheets', as: :lock_timesheets
  end
  post '/tours/schedule', to: 'schedule_tours#schedule_tours', as: :schedule_tours
  resources :customers, only: [], path: 'customers', controller: 'unlock_customers' do
    post 'unlock', on: :collection, action: :unlock_customers, as: :unlock_customers
  end
  post '/devices/pause', to: 'pause_devices#pause_devices', as: :pause_devices
  resources :lots, only: [], path: 'lots', controller: 'unlock_lots' do
    post 'unlock', on: :collection, action: :unlock_lots, as: :unlock_lots
  end
  match('/promotions/notify', to: 'notify_promotions#notify_promotions', via: :post, as: :notify_promotions)
  scope path: '/pledges' do
    post 'submit', to: 'submit_pledges#submit_pledges', as: :submit_pledges
  end
  match('/quotes/summarize', to: 'summarize_quotes#summarize_quotes', via: :post, as: :summarize_quotes)
  post '/deposits/reserve/*id', to: 'reserve_deposits#reserve_deposits', as: :reserve_deposits, format: false
  scope path: '/pickups' do
    post 'review', to: 'review_pickups#review_pickups', as: :review_pickups
  end
  scope path: '/warehouses' do
    post 'batch', to: 'batch_warehouses#batch_warehouses', as: :batch_warehouses
  end
  match('/locations/unlock', to: 'unlock_locations#unlock_locations', via: :post, as: :unlock_locations)
  match('/reviews/reopen', to: 'reopen_reviews#reopen_reviews', via: :post, as: :reopen_reviews)
  post '/enrollments/rank', to: 'rank_enrollments#rank_enrollments', as: :rank_enrollments
  post '/locations/assign', to: 'assign_locations#assign_locations', as: :assign_locations
  scope controller: :finalize_fulfillments, path: '/fulfillments' do
    post 'finalize', action: :finalize_fulfillments, as: :finalize_fulfillments
  end
  scope controller: :settle_discounts, path: '/discounts' do
    post 'settle', action: :settle_discounts, as: :settle_discounts
  end
  scope controller: :create_prices, path: '/prices' do
    post 'create', action: :create_prices, as: :create_prices
  end
  post '/contacts/publish', to: 'publish_contacts#publish_contacts', as: :publish_contacts
  post '/receipts/merge', to: 'merge_receipts#merge_receipts', as: :merge_receipts
  scope path: '/customers' do
    post 'estimate', to: 'estimate_customers#estimate_customers', as: :estimate_customers
  end
  resources :deposits, only: [], path: 'deposits', controller: 'reconcile_deposits' do
    post 'reconcile', on: :collection, action: :reconcile_deposits, as: :reconcile_deposits
  end
  scope path: '/products' do
    post 'close', to: 'close_products#close_products', as: :close_products
  end
  scope controller: :price_suppliers, path: '/suppliers' do
    post 'price', action: :price_suppliers, as: :price_suppliers
  end
  post '/donations/schedule', to: 'schedule_donations#schedule_donations', as: :schedule_donations
  post '/donations/schedule/draft', to: 'schedule_donations#store_schedule_donations', as: :store_schedule_donations
  resources :devices, only: [], path: 'devices', controller: 'transfer_devices' do
    post 'transfer', on: :collection, action: :transfer_devices, as: :transfer_devices
  end
  scope controller: :hold_clinics, path: '/clinics' do
    post 'hold', action: :hold_clinics, as: :hold_clinics
  end
  resources :listings, only: [], path: 'listings', controller: 'settle_listings' do
    post 'settle/*id', on: :collection, action: :settle_listings, as: :settle_listings, format: false
  end
  post '/expenses/extend', to: 'extend_expenses#extend_expenses', as: :extend_expenses
  match('/visits/finalize', to: 'finalize_visits#finalize_visits', via: :post, as: :finalize_visits)
  resources :programs, only: [], path: 'programs', controller: 'close_programs' do
    post 'close', on: :collection, action: :close_programs, as: :close_programs
  end
  match('/parcels/cancel', to: 'cancel_parcels#cancel_parcels', via: :post, as: :cancel_parcels)
  post '/positions/plan', to: 'plan_positions#plan_positions', as: :plan_positions
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'reserve_fulfillments' do
    post 'reserve', on: :collection, action: :reserve_fulfillments, as: :reserve_fulfillments
  end
  resources :articles, only: [], path: 'articles', controller: 'hold_articles' do
    post 'hold/*id', on: :collection, action: :hold_articles, as: :hold_articles, format: false
  end
  scope path: '/appointments' do
    post 'approve/*id', to: 'approve_appointments#approve_appointments', as: :approve_appointments, format: false
  end
  post '/categories/pin', to: 'pin_categories#pin_categories', as: :pin_categories
  post '/terms/list', to: 'list_terms#list_terms', as: :list_terms
  scope path: '/deposits' do
    post 'merge', to: 'merge_deposits#merge_deposits', as: :merge_deposits
  end
  post '/shifts/cancel', to: 'cancel_shifts#cancel_shifts', as: :cancel_shifts
  post '/returns/price', to: 'price_returns#price_returns', as: :price_returns
  post '/fleets/review', to: 'review_fleets#review_fleets', as: :review_fleets
  scope path: '/carriers' do
    post 'restore', to: 'restore_carriers#restore_carriers', as: :restore_carriers
  end
  match('/reservations/schedule', to: 'schedule_reservations#schedule_reservations', via: :post, as: :schedule_reservations)
  post '/carriers/submit', to: 'submit_carriers#submit_carriers', as: :submit_carriers
  resources :ratings, only: [], path: 'ratings', controller: 'review_ratings' do
    post 'review', on: :collection, action: :review_ratings, as: :review_ratings
  end
  scope path: '/purchases' do
    post 'duplicate', to: 'duplicate_purchases#duplicate_purchases', as: :duplicate_purchases
  end
  scope path: '/menus' do
    post 'unlock/*id', to: 'unlock_menus#unlock_menus', as: :unlock_menus, format: false
  end
  scope controller: :batch_workorders, path: '/workorders' do
    post 'batch', action: :batch_workorders, as: :batch_workorders
  end
  match('/coupons/rank', to: 'rank_coupons#rank_coupons', via: :post, as: :rank_coupons)
  post '/clinics/price', to: 'price_clinics#price_clinics', as: :price_clinics
  scope controller: :reassign_batches, path: '/batches' do
    post 'reassign/*id', action: :reassign_batches, as: :reassign_batches, format: false
  end
  resources :tours, only: [], path: 'tours', controller: 'reschedule_tours' do
    post 'reschedule', on: :collection, action: :reschedule_tours, as: :reschedule_tours
  end
  post '/tours/reschedule/draft', to: 'reschedule_tours#store_reschedule_tours', as: :store_reschedule_tours
  resources :devices, only: [], path: 'devices', controller: 'publish_devices' do
    post 'publish', on: :collection, action: :publish_devices, as: :publish_devices
  end
  scope path: '/tours' do
    post 'unlock', to: 'unlock_tours#unlock_tours', as: :unlock_tours
  end
  post '/drivers/activate', to: 'activate_drivers#activate_drivers', as: :activate_drivers
  post '/portfolios/split', to: 'split_portfolios#split_portfolios', as: :split_portfolios
  post '/campaigns/create', to: 'create_campaigns#create_campaigns', as: :create_campaigns
  post '/campaigns/create/draft', to: 'create_campaigns#store_create_campaigns', as: :store_create_campaigns
  post '/surveys/estimate', to: 'estimate_surveys#estimate_surveys', as: :estimate_surveys
  scope controller: :estimate_shifts, path: '/shifts' do
    post 'estimate', action: :estimate_shifts, as: :estimate_shifts
  end
  resources :refunds, only: [], path: 'refunds', controller: 'lock_refunds' do
    post 'lock', on: :collection, action: :lock_refunds, as: :lock_refunds
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'pin_warehouses' do
    post 'pin', on: :collection, action: :pin_warehouses, as: :pin_warehouses
  end
  scope path: '/lots' do
    post 'reserve', to: 'reserve_lots#reserve_lots', as: :reserve_lots
  end
  post '/deposits/reopen', to: 'reopen_deposits#reopen_deposits', as: :reopen_deposits
  resources :segments, only: [], path: 'segments', controller: 'list_segments' do
    post 'list', on: :collection, action: :list_segments, as: :list_segments
  end
  scope path: '/listings' do
    post 'suspend', to: 'suspend_listings#suspend_listings', as: :suspend_listings
  end
  post '/pledges/duplicate', to: 'duplicate_pledges#duplicate_pledges', as: :duplicate_pledges
  post '/pledges/reserve', to: 'reserve_pledges#reserve_pledges', as: :reserve_pledges
  post '/pledges/reserve/draft', to: 'reserve_pledges#store_reserve_pledges', as: :store_reserve_pledges
  scope controller: :activate_surveys, path: '/surveys' do
    post 'activate', action: :activate_surveys, as: :activate_surveys
  end
  post '/deliveries/cancel/*id', to: 'cancel_deliveries#cancel_deliveries', as: :cancel_deliveries, format: false
  scope path: '/seasons' do
    post 'unlock', to: 'unlock_seasons#unlock_seasons', as: :unlock_seasons
  end
  scope controller: :reassign_forecasts, path: '/forecasts' do
    post 'reassign', action: :reassign_forecasts, as: :reassign_forecasts
  end
  post '/rewards/activate', to: 'activate_rewards#activate_rewards', as: :activate_rewards
  scope controller: :close_menus, path: '/menus' do
    post 'close', action: :close_menus, as: :close_menus
  end
  post '/tours/reassign', to: 'reassign_tours#reassign_tours', as: :reassign_tours
  match('/venues/prioritize', to: 'prioritize_venues#prioritize_venues', via: :post, as: :prioritize_venues)
  resources :pickups, only: [], path: 'pickups', controller: 'detail_pickups' do
    post 'detail', on: :collection, action: :detail_pickups, as: :detail_pickups
  end
  post '/balances/assign', to: 'assign_balances#assign_balances', as: :assign_balances
  post '/jobs/batch', to: 'batch_jobs#batch_jobs', as: :batch_jobs
  match('/suppliers/submit', to: 'submit_suppliers#submit_suppliers', via: :post, as: :submit_suppliers)
  scope controller: :reopen_courses, path: '/courses' do
    post 'reopen', action: :reopen_courses, as: :reopen_courses
  end
  scope controller: :batch_memberships, path: '/memberships' do
    post 'batch', action: :batch_memberships, as: :batch_memberships
  end
  resources :estimates, only: [], path: 'estimates', controller: 'update_estimates' do
    post 'update', on: :collection, action: :update_estimates, as: :update_estimates
  end
  post '/estimates/update/draft', to: 'update_estimates#store_update_estimates', as: :store_update_estimates
  resources :carts, only: [], path: 'carts', controller: 'list_carts' do
    post 'list', on: :collection, action: :list_carts, as: :list_carts
  end
  resources :menus, only: [], path: 'menus', controller: 'rate_menus' do
    post 'rate', on: :collection, action: :rate_menus, as: :rate_menus
  end
  scope path: '/reviews' do
    post 'split', to: 'split_reviews#split_reviews', as: :split_reviews
  end
  resources :jobs, only: [], path: 'jobs', controller: 'activate_jobs' do
    post 'activate', on: :collection, action: :activate_jobs, as: :activate_jobs
  end
  scope path: '/deliveries' do
    post 'submit', to: 'submit_deliveries#submit_deliveries', as: :submit_deliveries
  end
  match('/enrollments/merge', to: 'merge_enrollments#merge_enrollments', via: :post, as: :merge_enrollments)
  resources :campaigns, only: [], path: 'campaigns', controller: 'merge_campaigns' do
    post 'merge', on: :collection, action: :merge_campaigns, as: :merge_campaigns
  end
  match('/balances/resume', to: 'resume_balances#resume_balances', via: :post, as: :resume_balances)
  resources :pickups, only: [], path: 'pickups', controller: 'reserve_pickups' do
    post 'reserve', on: :collection, action: :reserve_pickups, as: :reserve_pickups
  end
  scope path: '/listings' do
    post 'finalize', to: 'finalize_listings#finalize_listings', as: :finalize_listings
  end
  scope path: '/batches' do
    post 'tally', to: 'tally_batches#tally_batches', as: :tally_batches
  end
  post '/locations/settle', to: 'settle_locations#settle_locations', as: :settle_locations
  scope path: '/contacts' do
    post 'update', to: 'update_contacts#update_contacts', as: :update_contacts
  end
  post '/contacts/update/draft', to: 'update_contacts#store_update_contacts', as: :store_update_contacts
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'create_subscriptions' do
    post 'create', on: :collection, action: :create_subscriptions, as: :create_subscriptions
  end
  resources :channels, only: [], path: 'channels', controller: 'reopen_channels' do
    post 'reopen', on: :collection, action: :reopen_channels, as: :reopen_channels
  end
  scope path: '/campaigns' do
    post 'pause', to: 'pause_campaigns#pause_campaigns', as: :pause_campaigns
  end
  post '/projects/update', to: 'update_projects#update_projects', as: :update_projects
  scope controller: :reopen_batches, path: '/batches' do
    post 'reopen', action: :reopen_batches, as: :reopen_batches
  end
  resources :courses, only: [], path: 'courses', controller: 'create_courses' do
    post 'create', on: :collection, action: :create_courses, as: :create_courses
  end
  scope controller: :cancel_inspections, path: '/inspections' do
    post 'cancel', action: :cancel_inspections, as: :cancel_inspections
  end
  match('/rewards/lock', to: 'lock_rewards#lock_rewards', via: :post, as: :lock_rewards)
  resources :parcels, only: [], path: 'parcels', controller: 'unlock_parcels' do
    post 'unlock', on: :collection, action: :unlock_parcels, as: :unlock_parcels
  end
  post '/packages/price', to: 'price_packages#price_packages', as: :price_packages
  post '/packages/price/draft', to: 'price_packages#store_price_packages', as: :store_price_packages
  scope path: '/articles' do
    post 'batch', to: 'batch_articles#batch_articles', as: :batch_articles
  end
  post '/dispatches/reschedule', to: 'reschedule_dispatches#reschedule_dispatches', as: :reschedule_dispatches
  post '/projects/publish', to: 'publish_projects#publish_projects', as: :publish_projects
  scope path: '/batches' do
    post 'transfer', to: 'transfer_batches#transfer_batches', as: :transfer_batches
  end
  post '/receipts/reopen', to: 'reopen_receipts#reopen_receipts', as: :reopen_receipts
  scope controller: :finalize_payments, path: '/payments' do
    post 'finalize', action: :finalize_payments, as: :finalize_payments
  end
  post '/memberships/submit', to: 'submit_memberships#submit_memberships', as: :submit_memberships
  scope path: '/facilities' do
    post 'activate', to: 'activate_facilities#activate_facilities', as: :activate_facilities
  end
  scope path: '/wishlists' do
    post 'assign', to: 'assign_wishlists#assign_wishlists', as: :assign_wishlists
  end
  post '/credits/show', to: 'show_credits#show_credits', as: :show_credits
  match('/tours/create', to: 'create_tours#create_tours', via: :post, as: :create_tours)
  resources :lots, only: [], path: 'lots', controller: 'close_lots' do
    post 'close', on: :collection, action: :close_lots, as: :close_lots
  end
  scope path: '/accounts' do
    post 'cancel', to: 'cancel_accounts#cancel_accounts', as: :cancel_accounts
  end
  post '/vouchers/cancel/*id', to: 'cancel_vouchers#cancel_vouchers', as: :cancel_vouchers, format: false
  match('/pledges/resume/*id', to: 'resume_pledges#resume_pledges', via: :post, as: :resume_pledges, format: false)
  scope path: '/addresses' do
    post 'price', to: 'price_addresses#price_addresses', as: :price_addresses
  end
  resources :events, only: [], path: 'events', controller: 'lock_events' do
    post 'lock', on: :collection, action: :lock_events, as: :lock_events
  end
  post '/accounts/settle', to: 'settle_accounts#settle_accounts', as: :settle_accounts
  match('/clinics/plan', to: 'plan_clinics#plan_clinics', via: :post, as: :plan_clinics)
  post '/packages/rank', to: 'rank_packages#rank_packages', as: :rank_packages
  post '/channels/summarize', to: 'summarize_channels#summarize_channels', as: :summarize_channels
  match('/seasons/batch', to: 'batch_seasons#batch_seasons', via: :post, as: :batch_seasons)
  scope controller: :schedule_courses, path: '/courses' do
    post 'schedule', action: :schedule_courses, as: :schedule_courses
  end
  scope controller: :suspend_returns, path: '/returns' do
    post 'suspend', action: :suspend_returns, as: :suspend_returns
  end
  post '/visits/update', to: 'update_visits#update_visits', as: :update_visits
  scope controller: :tally_partners, path: '/partners' do
    post 'tally', action: :tally_partners, as: :tally_partners
  end
  post '/vendors/detail', to: 'detail_vendors#detail_vendors', as: :detail_vendors
  resources :projects, only: [], path: 'projects', controller: 'submit_projects' do
    post 'submit', on: :collection, action: :submit_projects, as: :submit_projects
  end
  post '/programs/duplicate', to: 'duplicate_programs#duplicate_programs', as: :duplicate_programs
  match('/estimates/archive', to: 'archive_estimates#archive_estimates', via: :post, as: :archive_estimates)
  match('/batches/pause', to: 'pause_batches#pause_batches', via: :post, as: :pause_batches)
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'suspend_prescriptions' do
    post 'suspend', on: :collection, action: :suspend_prescriptions, as: :suspend_prescriptions
  end
  scope path: '/prescriptions' do
    post 'update', to: 'update_prescriptions#update_prescriptions', as: :update_prescriptions
  end
  scope controller: :hold_installments, path: '/installments' do
    post 'hold', action: :hold_installments, as: :hold_installments
  end
  post '/payments/detail', to: 'detail_payments#detail_payments', as: :detail_payments
  post '/vehicles/resume', to: 'resume_vehicles#resume_vehicles', as: :resume_vehicles
  post '/payments/transfer', to: 'transfer_payments#transfer_payments', as: :transfer_payments
  post '/projects/resume', to: 'resume_projects#resume_projects', as: :resume_projects
  scope path: '/suppliers' do
    post 'reschedule/*id', to: 'reschedule_suppliers#reschedule_suppliers', as: :reschedule_suppliers, format: false
  end
  resources :proposals, only: [], path: 'proposals', controller: 'transfer_proposals' do
    post 'transfer', on: :collection, action: :transfer_proposals, as: :transfer_proposals
  end
  resources :stores, only: [], path: 'stores', controller: 'split_stores' do
    post 'split', on: :collection, action: :split_stores, as: :split_stores
  end
  match('/segments/close', to: 'close_segments#close_segments', via: :post, as: :close_segments)
  resources :subscriptions, only: [], path: 'subscriptions', controller: 'resume_subscriptions' do
    post 'resume', on: :collection, action: :resume_subscriptions, as: :resume_subscriptions
  end
  match('/agreements/suspend', to: 'suspend_agreements#suspend_agreements', via: :post, as: :suspend_agreements)
  post '/credits/cancel', to: 'cancel_credits#cancel_credits', as: :cancel_credits
  post '/kits/update', to: 'update_kits#update_kits', as: :update_kits
  match('/devices/tally', to: 'tally_devices#tally_devices', via: :post, as: :tally_devices)
  scope path: '/visits' do
    post 'rate', to: 'rate_visits#rate_visits', as: :rate_visits
  end
  scope path: '/fleets' do
    post 'unlock', to: 'unlock_fleets#unlock_fleets', as: :unlock_fleets
  end
  post '/rewards/summarize', to: 'summarize_rewards#summarize_rewards', as: :summarize_rewards
  scope controller: :rate_rentals, path: '/rentals' do
    post 'rate', action: :rate_rentals, as: :rate_rentals
  end
  post '/venues/duplicate', to: 'duplicate_venues#duplicate_venues', as: :duplicate_venues
  scope controller: :reserve_agreements, path: '/agreements' do
    post 'reserve', action: :reserve_agreements, as: :reserve_agreements
  end
  resources :installments, only: [], path: 'installments', controller: 'review_installments' do
    post 'review', on: :collection, action: :review_installments, as: :review_installments
  end
  scope path: '/estimates' do
    post 'reassign', to: 'reassign_estimates#reassign_estimates', as: :reassign_estimates
  end
  match('/lots/rank', to: 'rank_lots#rank_lots', via: :post, as: :rank_lots)
  post '/warehouses/settle', to: 'settle_warehouses#settle_warehouses', as: :settle_warehouses
  post '/addresses/lock', to: 'lock_addresses#lock_addresses', as: :lock_addresses
  resources :guests, only: [], path: 'guests', controller: 'track_guests' do
    post 'track', on: :collection, action: :track_guests, as: :track_guests
  end
  scope path: '/timesheets' do
    post 'unlock', to: 'unlock_timesheets#unlock_timesheets', as: :unlock_timesheets
  end
  post '/payments/reserve', to: 'reserve_payments#reserve_payments', as: :reserve_payments
  post '/payments/reserve/draft', to: 'reserve_payments#store_reserve_payments', as: :store_reserve_payments
  post '/subscriptions/merge', to: 'merge_subscriptions#merge_subscriptions', as: :merge_subscriptions
  post '/subscriptions/merge/draft', to: 'merge_subscriptions#store_merge_subscriptions', as: :store_merge_subscriptions
  post '/segments/tally', to: 'tally_segments#tally_segments', as: :tally_segments
  scope controller: :reopen_rosters, path: '/rosters' do
    post 'reopen', action: :reopen_rosters, as: :reopen_rosters
  end
  resources :bookings, only: [], path: 'bookings', controller: 'track_bookings' do
    post 'track', on: :collection, action: :track_bookings, as: :track_bookings
  end
  resources :departments, only: [], path: 'departments', controller: 'activate_departments' do
    post 'activate', on: :collection, action: :activate_departments, as: :activate_departments
  end
  resources :registrations, only: [], path: 'registrations', controller: 'rank_registrations' do
    post 'rank', on: :collection, action: :rank_registrations, as: :rank_registrations
  end
  post '/visits/pause', to: 'pause_visits#pause_visits', as: :pause_visits
  match('/workorders/reassign', to: 'reassign_workorders#reassign_workorders', via: :post, as: :reassign_workorders)
  post '/workorders/reassign/draft', to: 'reassign_workorders#store_reassign_workorders', as: :store_reassign_workorders
  post '/agreements/extend', to: 'extend_agreements#extend_agreements', as: :extend_agreements
  scope path: '/accounts' do
    post 'show', to: 'show_accounts#show_accounts', as: :show_accounts
  end
  post '/prices/restore', to: 'restore_prices#restore_prices', as: :restore_prices
  scope path: '/patients' do
    post 'activate', to: 'activate_patients#activate_patients', as: :activate_patients
  end
  post '/patients/activate/draft', to: 'activate_patients#store_activate_patients', as: :store_activate_patients
  scope path: '/balances' do
    post 'close', to: 'close_balances#close_balances', as: :close_balances
  end
  post '/balances/close/draft', to: 'close_balances#store_close_balances', as: :store_close_balances
  match('/portfolios/lock', to: 'lock_portfolios#lock_portfolios', via: :post, as: :lock_portfolios)
  scope path: '/contracts' do
    post 'activate', to: 'activate_contracts#activate_contracts', as: :activate_contracts
  end
  post '/allocations/notify', to: 'notify_allocations#notify_allocations', as: :notify_allocations
  resources :warranties, only: [], path: 'warranties', controller: 'create_warranties' do
    post 'create', on: :collection, action: :create_warranties, as: :create_warranties
  end
  match('/expenses/notify', to: 'notify_expenses#notify_expenses', via: :post, as: :notify_expenses)
  resources :suppliers, only: [], path: 'suppliers', controller: 'restore_suppliers' do
    post 'restore/*id', on: :collection, action: :restore_suppliers, as: :restore_suppliers, format: false
  end
  scope path: '/suppliers' do
    post 'finalize', to: 'finalize_suppliers#finalize_suppliers', as: :finalize_suppliers
  end
  resources :tenants, only: [], path: 'tenants', controller: 'restore_tenants' do
    post 'restore', on: :collection, action: :restore_tenants, as: :restore_tenants
  end
  post '/projects/confirm', to: 'confirm_projects#confirm_projects', as: :confirm_projects
  post '/projects/confirm/draft', to: 'confirm_projects#store_confirm_projects', as: :store_confirm_projects
  resources :teams, only: [], path: 'teams', controller: 'activate_teams' do
    post 'activate', on: :collection, action: :activate_teams, as: :activate_teams
  end
  scope path: '/rosters' do
    post 'notify', to: 'notify_rosters#notify_rosters', as: :notify_rosters
  end
  scope controller: :update_leads, path: '/leads' do
    post 'update', action: :update_leads, as: :update_leads
  end
  post '/transfers/tally', to: 'tally_transfers#tally_transfers', as: :tally_transfers
  post '/venues/list', to: 'list_venues#list_venues', as: :list_venues
  match('/partners/reschedule', to: 'reschedule_partners#reschedule_partners', via: :post, as: :reschedule_partners)
  scope controller: :pin_suppliers, path: '/suppliers' do
    post 'pin', action: :pin_suppliers, as: :pin_suppliers
  end
  post '/warranties/reschedule', to: 'reschedule_warranties#reschedule_warranties', as: :reschedule_warranties
  scope controller: :archive_accounts, path: '/accounts' do
    post 'archive', action: :archive_accounts, as: :archive_accounts
  end
  resources :teams, only: [], path: 'teams', controller: 'list_teams' do
    post 'list', on: :collection, action: :list_teams, as: :list_teams
  end
  scope path: '/dispatches' do
    post 'publish', to: 'publish_dispatches#publish_dispatches', as: :publish_dispatches
  end
  resources :quotes, only: [], path: 'quotes', controller: 'show_quotes' do
    post 'show', on: :collection, action: :show_quotes, as: :show_quotes
  end
  scope controller: :suspend_estimates, path: '/estimates' do
    post 'suspend', action: :suspend_estimates, as: :suspend_estimates
  end
  match('/discounts/resume', to: 'resume_discounts#resume_discounts', via: :post, as: :resume_discounts)
  post '/agreements/reconcile', to: 'reconcile_agreements#reconcile_agreements', as: :reconcile_agreements
  scope path: '/articles' do
    post 'list/*id', to: 'list_articles#list_articles', as: :list_articles, format: false
  end
  resources :stores, only: [], path: 'stores', controller: 'detail_stores' do
    post 'detail', on: :collection, action: :detail_stores, as: :detail_stores
  end
  scope controller: :track_prices, path: '/prices' do
    post 'track', action: :track_prices, as: :track_prices
  end
  post '/menus/prioritize/*id', to: 'prioritize_menus#prioritize_menus', as: :prioritize_menus, format: false
  scope path: '/programs' do
    post 'list', to: 'list_programs#list_programs', as: :list_programs
  end
  post '/programs/list/draft', to: 'list_programs#store_list_programs', as: :store_list_programs
  scope path: '/surveys' do
    post 'finalize', to: 'finalize_surveys#finalize_surveys', as: :finalize_surveys
  end
  post '/shifts/rank', to: 'rank_shifts#rank_shifts', as: :rank_shifts
  scope controller: :estimate_listings, path: '/listings' do
    post 'estimate', action: :estimate_listings, as: :estimate_listings
  end
  scope controller: :pin_memberships, path: '/memberships' do
    post 'pin', action: :pin_memberships, as: :pin_memberships
  end
  post '/jobs/split', to: 'split_jobs#split_jobs', as: :split_jobs
  scope path: '/receipts' do
    post 'create', to: 'create_receipts#create_receipts', as: :create_receipts
  end
  scope path: '/programs' do
    post 'pause', to: 'pause_programs#pause_programs', as: :pause_programs
  end
  match('/events/rank', to: 'rank_events#rank_events', via: :post, as: :rank_events)
  match('/terms/extend', to: 'extend_terms#extend_terms', via: :post, as: :extend_terms)
  scope controller: :prioritize_milestones, path: '/milestones' do
    post 'prioritize', action: :prioritize_milestones, as: :prioritize_milestones
  end
  scope controller: :extend_suppliers, path: '/suppliers' do
    post 'extend', action: :extend_suppliers, as: :extend_suppliers
  end
  match('/workorders/suspend', to: 'suspend_workorders#suspend_workorders', via: :post, as: :suspend_workorders)
  resources :portfolios, only: [], path: 'portfolios', controller: 'plan_portfolios' do
    post 'plan', on: :collection, action: :plan_portfolios, as: :plan_portfolios
  end
  resources :warranties, only: [], path: 'warranties', controller: 'reassign_warranties' do
    post 'reassign', on: :collection, action: :reassign_warranties, as: :reassign_warranties
  end
  resources :projects, only: [], path: 'projects', controller: 'reconcile_projects' do
    post 'reconcile', on: :collection, action: :reconcile_projects, as: :reconcile_projects
  end
  scope controller: :assign_prices, path: '/prices' do
    post 'assign', action: :assign_prices, as: :assign_prices
  end
  post '/accounts/suspend', to: 'suspend_accounts#suspend_accounts', as: :suspend_accounts
  post '/enrollments/reopen', to: 'reopen_enrollments#reopen_enrollments', as: :reopen_enrollments
  post '/leases/resume', to: 'resume_leases#resume_leases', as: :resume_leases
  post '/vehicles/update', to: 'update_vehicles#update_vehicles', as: :update_vehicles
  resources :milestones, only: [], path: 'milestones', controller: 'transfer_milestones' do
    post 'transfer', on: :collection, action: :transfer_milestones, as: :transfer_milestones
  end
  scope path: '/rosters' do
    post 'schedule', to: 'schedule_rosters#schedule_rosters', as: :schedule_rosters
  end
  scope path: '/quotes' do
    post 'reopen', to: 'reopen_quotes#reopen_quotes', as: :reopen_quotes
  end
  scope controller: :update_receipts, path: '/receipts' do
    post 'update', action: :update_receipts, as: :update_receipts
  end
  post '/expenses/detail', to: 'detail_expenses#detail_expenses', as: :detail_expenses
  post '/expenses/detail/draft', to: 'detail_expenses#store_detail_expenses', as: :store_detail_expenses
  scope controller: :track_units, path: '/units' do
    post 'track/*id', action: :track_units, as: :track_units, format: false
  end
  resources :articles, only: [], path: 'articles', controller: 'suspend_articles' do
    post 'suspend', on: :collection, action: :suspend_articles, as: :suspend_articles
  end
  post '/tasks/duplicate', to: 'duplicate_tasks#duplicate_tasks', as: :duplicate_tasks
  match('/ratings/list', to: 'list_ratings#list_ratings', via: :post, as: :list_ratings)
  post '/campaigns/finalize', to: 'finalize_campaigns#finalize_campaigns', as: :finalize_campaigns
  post '/terms/price', to: 'price_terms#price_terms', as: :price_terms
  post '/terms/price/draft', to: 'price_terms#store_price_terms', as: :store_price_terms
  post '/positions/resume', to: 'resume_positions#resume_positions', as: :resume_positions
  match('/departments/archive', to: 'archive_departments#archive_departments', via: :post, as: :archive_departments)
  scope path: '/vouchers' do
    post 'submit', to: 'submit_vouchers#submit_vouchers', as: :submit_vouchers
  end
  post '/orders/list/*id', to: 'list_orders#list_orders', as: :list_orders, format: false
  scope controller: :plan_registrations, path: '/registrations' do
    post 'plan', action: :plan_registrations, as: :plan_registrations
  end
  resources :grants, only: [], path: 'grants', controller: 'archive_grants' do
    post 'archive', on: :collection, action: :archive_grants, as: :archive_grants
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'split_vouchers' do
    post 'split', on: :collection, action: :split_vouchers, as: :split_vouchers
  end
  scope path: '/packages' do
    post 'batch', to: 'batch_packages#batch_packages', as: :batch_packages
  end
  scope path: '/receipts' do
    post 'pause', to: 'pause_receipts#pause_receipts', as: :pause_receipts
  end
  scope controller: :reconcile_vehicles, path: '/vehicles' do
    post 'reconcile', action: :reconcile_vehicles, as: :reconcile_vehicles
  end
  scope path: '/grants' do
    post 'split', to: 'split_grants#split_grants', as: :split_grants
  end
  resources :stores, only: [], path: 'stores', controller: 'review_stores' do
    post 'review', on: :collection, action: :review_stores, as: :review_stores
  end
  match('/batches/create', to: 'create_batches#create_batches', via: :post, as: :create_batches)
  resources :prices, only: [], path: 'prices', controller: 'schedule_prices' do
    post 'schedule', on: :collection, action: :schedule_prices, as: :schedule_prices
  end
  scope controller: :reserve_visits, path: '/visits' do
    post 'reserve', action: :reserve_visits, as: :reserve_visits
  end
  match('/listings/cancel', to: 'cancel_listings#cancel_listings', via: :post, as: :cancel_listings)
  post '/purchases/suspend', to: 'suspend_purchases#suspend_purchases', as: :suspend_purchases
  post '/purchases/suspend/draft', to: 'suspend_purchases#store_suspend_purchases', as: :store_suspend_purchases
  resources :itineraries, only: [], path: 'itineraries', controller: 'suspend_itineraries' do
    post 'suspend', on: :collection, action: :suspend_itineraries, as: :suspend_itineraries
  end
  resources :shifts, only: [], path: 'shifts', controller: 'review_shifts' do
    post 'review', on: :collection, action: :review_shifts, as: :review_shifts
  end
  resources :rewards, only: [], path: 'rewards', controller: 'pin_rewards' do
    post 'pin', on: :collection, action: :pin_rewards, as: :pin_rewards
  end
  resources :carriers, only: [], path: 'carriers', controller: 'merge_carriers' do
    post 'merge', on: :collection, action: :merge_carriers, as: :merge_carriers
  end
  scope path: '/jobs' do
    post 'prioritize', to: 'prioritize_jobs#prioritize_jobs', as: :prioritize_jobs
  end
  scope controller: :cancel_venues, path: '/venues' do
    post 'cancel', action: :cancel_venues, as: :cancel_venues
  end
  scope path: '/coupons' do
    post 'prioritize/*id', to: 'prioritize_coupons#prioritize_coupons', as: :prioritize_coupons, format: false
  end
  scope path: '/discounts' do
    post 'hold', to: 'hold_discounts#hold_discounts', as: :hold_discounts
  end
  scope controller: :batch_subscriptions, path: '/subscriptions' do
    post 'batch/*id', action: :batch_subscriptions, as: :batch_subscriptions, format: false
  end
  post '/clinics/merge', to: 'merge_clinics#merge_clinics', as: :merge_clinics
  scope path: '/bids' do
    post 'settle', to: 'settle_bids#settle_bids', as: :settle_bids
  end
  scope path: '/rentals' do
    post 'reopen', to: 'reopen_rentals#reopen_rentals', as: :reopen_rentals
  end
  resources :articles, only: [], path: 'articles', controller: 'track_articles' do
    post 'track', on: :collection, action: :track_articles, as: :track_articles
  end
  resources :seasons, only: [], path: 'seasons', controller: 'rank_seasons' do
    post 'rank', on: :collection, action: :rank_seasons, as: :rank_seasons
  end
  scope controller: :resume_vendors, path: '/vendors' do
    post 'resume', action: :resume_vendors, as: :resume_vendors
  end
  scope controller: :show_leases, path: '/leases' do
    post 'show', action: :show_leases, as: :show_leases
  end
  post '/leases/show/draft', to: 'show_leases#store_show_leases', as: :store_show_leases
  resources :forecasts, only: [], path: 'forecasts', controller: 'reschedule_forecasts' do
    post 'reschedule', on: :collection, action: :reschedule_forecasts, as: :reschedule_forecasts
  end
  resources :transfers, only: [], path: 'transfers', controller: 'plan_transfers' do
    post 'plan', on: :collection, action: :plan_transfers, as: :plan_transfers
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'reconcile_warehouses' do
    post 'reconcile', on: :collection, action: :reconcile_warehouses, as: :reconcile_warehouses
  end
  scope controller: :schedule_leads, path: '/leads' do
    post 'schedule', action: :schedule_leads, as: :schedule_leads
  end
  scope controller: :archive_campaigns, path: '/campaigns' do
    post 'archive', action: :archive_campaigns, as: :archive_campaigns
  end
  match('/accounts/rank', to: 'rank_accounts#rank_accounts', via: :post, as: :rank_accounts)
  post '/receipts/prioritize', to: 'prioritize_receipts#prioritize_receipts', as: :prioritize_receipts
  post '/ratings/restore', to: 'restore_ratings#restore_ratings', as: :restore_ratings
  resources :fleets, only: [], path: 'fleets', controller: 'finalize_fleets' do
    post 'finalize', on: :collection, action: :finalize_fleets, as: :finalize_fleets
  end
  match('/fleets/submit', to: 'submit_fleets#submit_fleets', via: :post, as: :submit_fleets)
  scope path: '/customers' do
    post 'duplicate', to: 'duplicate_customers#duplicate_customers', as: :duplicate_customers
  end
  post '/inspections/duplicate', to: 'duplicate_inspections#duplicate_inspections', as: :duplicate_inspections
  scope path: '/balances' do
    post 'schedule', to: 'schedule_balances#schedule_balances', as: :schedule_balances
  end
  match('/jobs/publish', to: 'publish_jobs#publish_jobs', via: :post, as: :publish_jobs)
  scope controller: :reassign_packages, path: '/packages' do
    post 'reassign', action: :reassign_packages, as: :reassign_packages
  end
  scope controller: :show_addresses, path: '/addresses' do
    post 'show', action: :show_addresses, as: :show_addresses
  end
  resources :registrations, only: [], path: 'registrations', controller: 'restore_registrations' do
    post 'restore', on: :collection, action: :restore_registrations, as: :restore_registrations
  end
  resources :guests, only: [], path: 'guests', controller: 'split_guests' do
    post 'split', on: :collection, action: :split_guests, as: :split_guests
  end
  resources :reviews, only: [], path: 'reviews', controller: 'create_reviews' do
    post 'create', on: :collection, action: :create_reviews, as: :create_reviews
  end
  scope path: '/contacts' do
    post 'reserve', to: 'reserve_contacts#reserve_contacts', as: :reserve_contacts
  end
  post '/purchases/reopen', to: 'reopen_purchases#reopen_purchases', as: :reopen_purchases
  resources :agreements, only: [], path: 'agreements', controller: 'cancel_agreements' do
    post 'cancel', on: :collection, action: :cancel_agreements, as: :cancel_agreements
  end
  resources :lots, only: [], path: 'lots', controller: 'cancel_lots' do
    post 'cancel/*id', on: :collection, action: :cancel_lots, as: :cancel_lots, format: false
  end
  match('/inspections/tally', to: 'tally_inspections#tally_inspections', via: :post, as: :tally_inspections)
  match('/badges/settle', to: 'settle_badges#settle_badges', via: :post, as: :settle_badges)
  match('/discounts/split', to: 'split_discounts#split_discounts', via: :post, as: :split_discounts)
  resources :expenses, only: [], path: 'expenses', controller: 'reopen_expenses' do
    post 'reopen', on: :collection, action: :reopen_expenses, as: :reopen_expenses
  end
  post '/parcels/tally', to: 'tally_parcels#tally_parcels', as: :tally_parcels
  post '/parcels/tally/draft', to: 'tally_parcels#store_tally_parcels', as: :store_tally_parcels
  post '/inspections/reassign', to: 'reassign_inspections#reassign_inspections', as: :reassign_inspections
  post '/warehouses/price', to: 'price_warehouses#price_warehouses', as: :price_warehouses
  resources :channels, only: [], path: 'channels', controller: 'hold_channels' do
    post 'hold', on: :collection, action: :hold_channels, as: :hold_channels
  end
  post '/dispatches/detail', to: 'detail_dispatches#detail_dispatches', as: :detail_dispatches
  scope path: '/wishlists' do
    post 'split', to: 'split_wishlists#split_wishlists', as: :split_wishlists
  end
  scope controller: :settle_rosters, path: '/rosters' do
    post 'settle', action: :settle_rosters, as: :settle_rosters
  end
  scope path: '/coupons' do
    post 'transfer/*id', to: 'transfer_coupons#transfer_coupons', as: :transfer_coupons, format: false
  end
  scope controller: :suspend_channels, path: '/channels' do
    post 'suspend', action: :suspend_channels, as: :suspend_channels
  end
  match('/orders/merge', to: 'merge_orders#merge_orders', via: :post, as: :merge_orders)
  match('/claims/extend', to: 'extend_claims#extend_claims', via: :post, as: :extend_claims)
  match('/guests/cancel', to: 'cancel_guests#cancel_guests', via: :post, as: :cancel_guests)
  scope controller: :assign_workorders, path: '/workorders' do
    post 'assign', action: :assign_workorders, as: :assign_workorders
  end
  post '/badges/reopen', to: 'reopen_badges#reopen_badges', as: :reopen_badges
  resources :workorders, only: [], path: 'workorders', controller: 'approve_workorders' do
    post 'approve', on: :collection, action: :approve_workorders, as: :approve_workorders
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'list_dispatches' do
    post 'list', on: :collection, action: :list_dispatches, as: :list_dispatches
  end
  post '/pickups/activate', to: 'activate_pickups#activate_pickups', as: :activate_pickups
  match('/discounts/merge', to: 'merge_discounts#merge_discounts', via: :post, as: :merge_discounts)
  scope controller: :submit_inspections, path: '/inspections' do
    post 'submit', action: :submit_inspections, as: :submit_inspections
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'assign_prescriptions' do
    post 'assign', on: :collection, action: :assign_prescriptions, as: :assign_prescriptions
  end
  post '/appointments/restore', to: 'restore_appointments#restore_appointments', as: :restore_appointments
  post '/appointments/restore/draft', to: 'restore_appointments#store_restore_appointments', as: :store_restore_appointments
  match('/promotions/reschedule', to: 'reschedule_promotions#reschedule_promotions', via: :post, as: :reschedule_promotions)
  scope path: '/prices' do
    post 'reserve', to: 'reserve_prices#reserve_prices', as: :reserve_prices
  end
  match('/dispatches/track', to: 'track_dispatches#track_dispatches', via: :post, as: :track_dispatches)
  resources :programs, only: [], path: 'programs', controller: 'update_programs' do
    post 'update', on: :collection, action: :update_programs, as: :update_programs
  end
  post '/portfolios/close', to: 'close_portfolios#close_portfolios', as: :close_portfolios
  match('/warranties/activate', to: 'activate_warranties#activate_warranties', via: :post, as: :activate_warranties)
  post '/locations/detail', to: 'detail_locations#detail_locations', as: :detail_locations
  scope path: '/categories' do
    post 'confirm/*id', to: 'confirm_categories#confirm_categories', as: :confirm_categories, format: false
  end
  scope controller: :confirm_listings, path: '/listings' do
    post 'confirm', action: :confirm_listings, as: :confirm_listings
  end
  scope controller: :detail_quotes, path: '/quotes' do
    post 'detail', action: :detail_quotes, as: :detail_quotes
  end
  match('/vendors/assign', to: 'assign_vendors#assign_vendors', via: :post, as: :assign_vendors)
  post '/allocations/rank', to: 'rank_allocations#rank_allocations', as: :rank_allocations
  scope path: '/facilities' do
    post 'batch', to: 'batch_facilities#batch_facilities', as: :batch_facilities
  end
  match('/parcels/reschedule', to: 'reschedule_parcels#reschedule_parcels', via: :post, as: :reschedule_parcels)
  post '/payouts/pause', to: 'pause_payouts#pause_payouts', as: :pause_payouts
  post '/budgets/rank', to: 'rank_budgets#rank_budgets', as: :rank_budgets
  resources :inspections, only: [], path: 'inspections', controller: 'close_inspections' do
    post 'close', on: :collection, action: :close_inspections, as: :close_inspections
  end
  scope controller: :pause_budgets, path: '/budgets' do
    post 'pause', action: :pause_budgets, as: :pause_budgets
  end
  scope controller: :assign_subscriptions, path: '/subscriptions' do
    post 'assign', action: :assign_subscriptions, as: :assign_subscriptions
  end
  post '/subscriptions/assign/draft', to: 'assign_subscriptions#store_assign_subscriptions', as: :store_assign_subscriptions
  resources :jobs, only: [], path: 'jobs', controller: 'confirm_jobs' do
    post 'confirm', on: :collection, action: :confirm_jobs, as: :confirm_jobs
  end
  scope path: '/refunds' do
    post 'reconcile', to: 'reconcile_refunds#reconcile_refunds', as: :reconcile_refunds
  end
  scope controller: :prioritize_rentals, path: '/rentals' do
    post 'prioritize', action: :prioritize_rentals, as: :prioritize_rentals
  end
  scope controller: :pin_reviews, path: '/reviews' do
    post 'pin', action: :pin_reviews, as: :pin_reviews
  end
  post '/balances/pause', to: 'pause_balances#pause_balances', as: :pause_balances
  resources :contracts, only: [], path: 'contracts', controller: 'assign_contracts' do
    post 'assign', on: :collection, action: :assign_contracts, as: :assign_contracts
  end
  match('/courses/estimate', to: 'estimate_courses#estimate_courses', via: :post, as: :estimate_courses)
  scope controller: :detail_leases, path: '/leases' do
    post 'detail', action: :detail_leases, as: :detail_leases
  end
  match('/carts/assign', to: 'assign_carts#assign_carts', via: :post, as: :assign_carts)
  resources :inspections, only: [], path: 'inspections', controller: 'merge_inspections' do
    post 'merge/*id', on: :collection, action: :merge_inspections, as: :merge_inspections, format: false
  end
  match('/payments/pause', to: 'pause_payments#pause_payments', via: :post, as: :pause_payments)
  post '/payments/pause/draft', to: 'pause_payments#store_pause_payments', as: :store_pause_payments
  scope controller: :show_reservations, path: '/reservations' do
    post 'show', action: :show_reservations, as: :show_reservations
  end
  resources :articles, only: [], path: 'articles', controller: 'restore_articles' do
    post 'restore', on: :collection, action: :restore_articles, as: :restore_articles
  end
  scope controller: :reopen_allocations, path: '/allocations' do
    post 'reopen', action: :reopen_allocations, as: :reopen_allocations
  end
  scope controller: :list_parcels, path: '/parcels' do
    post 'list', action: :list_parcels, as: :list_parcels
  end
  post '/invoices/suspend', to: 'suspend_invoices#suspend_invoices', as: :suspend_invoices
  post '/credits/update', to: 'update_credits#update_credits', as: :update_credits
  scope path: '/surveys' do
    post 'detail', to: 'detail_surveys#detail_surveys', as: :detail_surveys
  end
  resources :milestones, only: [], path: 'milestones', controller: 'restore_milestones' do
    post 'restore', on: :collection, action: :restore_milestones, as: :restore_milestones
  end
  post '/bids/finalize/*id', to: 'finalize_bids#finalize_bids', as: :finalize_bids, format: false
  resources :units, only: [], path: 'units', controller: 'batch_units' do
    post 'batch', on: :collection, action: :batch_units, as: :batch_units
  end
  scope controller: :price_expenses, path: '/expenses' do
    post 'price', action: :price_expenses, as: :price_expenses
  end
  match('/milestones/close', to: 'close_milestones#close_milestones', via: :post, as: :close_milestones)
  scope path: '/orders' do
    post 'reschedule', to: 'reschedule_orders#reschedule_orders', as: :reschedule_orders
  end
  resources :listings, only: [], path: 'listings', controller: 'publish_listings' do
    post 'publish', on: :collection, action: :publish_listings, as: :publish_listings
  end
  scope controller: :notify_payouts, path: '/payouts' do
    post 'notify', action: :notify_payouts, as: :notify_payouts
  end
  post '/teams/suspend', to: 'suspend_teams#suspend_teams', as: :suspend_teams
  scope controller: :settle_pledges, path: '/pledges' do
    post 'settle', action: :settle_pledges, as: :settle_pledges
  end
  scope controller: :suspend_timesheets, path: '/timesheets' do
    post 'suspend', action: :suspend_timesheets, as: :suspend_timesheets
  end
  match('/jobs/merge', to: 'merge_jobs#merge_jobs', via: :post, as: :merge_jobs)
  post '/bids/update', to: 'update_bids#update_bids', as: :update_bids
  scope path: '/expenses' do
    post 'submit', to: 'submit_expenses#submit_expenses', as: :submit_expenses
  end
  post '/expenses/submit/draft', to: 'submit_expenses#store_submit_expenses', as: :store_submit_expenses
  match('/reviews/plan', to: 'plan_reviews#plan_reviews', via: :post, as: :plan_reviews)
  scope controller: :assign_projects, path: '/projects' do
    post 'assign', action: :assign_projects, as: :assign_projects
  end
  post '/articles/estimate', to: 'estimate_articles#estimate_articles', as: :estimate_articles
  scope controller: :pin_tours, path: '/tours' do
    post 'pin', action: :pin_tours, as: :pin_tours
  end
  post '/budgets/settle', to: 'settle_budgets#settle_budgets', as: :settle_budgets
  resources :purchases, only: [], path: 'purchases', controller: 'notify_purchases' do
    post 'notify', on: :collection, action: :notify_purchases, as: :notify_purchases
  end
  scope path: '/partners' do
    post 'settle/*id', to: 'settle_partners#settle_partners', as: :settle_partners, format: false
  end
  post '/branches/assign', to: 'assign_branches#assign_branches', as: :assign_branches
  post '/budgets/extend', to: 'extend_budgets#extend_budgets', as: :extend_budgets
  scope path: '/bookings' do
    post 'notify', to: 'notify_bookings#notify_bookings', as: :notify_bookings
  end
  post '/deliveries/plan', to: 'plan_deliveries#plan_deliveries', as: :plan_deliveries
  match('/devices/rate', to: 'rate_devices#rate_devices', via: :post, as: :rate_devices)
  match('/receipts/assign', to: 'assign_receipts#assign_receipts', via: :post, as: :assign_receipts)
  post '/credits/reconcile', to: 'reconcile_credits#reconcile_credits', as: :reconcile_credits
  post '/categories/create/*id', to: 'create_categories#create_categories', as: :create_categories, format: false
  scope path: '/loans' do
    post 'suspend', to: 'suspend_loans#suspend_loans', as: :suspend_loans
  end
  scope path: '/facilities' do
    post 'rank', to: 'rank_facilities#rank_facilities', as: :rank_facilities
  end
  scope path: '/budgets' do
    post 'estimate', to: 'estimate_budgets#estimate_budgets', as: :estimate_budgets
  end
  post '/shipments/batch', to: 'batch_shipments#batch_shipments', as: :batch_shipments
  post '/events/finalize', to: 'finalize_events#finalize_events', as: :finalize_events
  resources :suppliers, only: [], path: 'suppliers', controller: 'approve_suppliers' do
    post 'approve', on: :collection, action: :approve_suppliers, as: :approve_suppliers
  end
  resources :purchases, only: [], path: 'purchases', controller: 'confirm_purchases' do
    post 'confirm', on: :collection, action: :confirm_purchases, as: :confirm_purchases
  end
  post '/warranties/batch', to: 'batch_warranties#batch_warranties', as: :batch_warranties
  post '/drivers/split', to: 'split_drivers#split_drivers', as: :split_drivers
  post '/leads/show', to: 'show_leads#show_leads', as: :show_leads
  resources :tenants, only: [], path: 'tenants', controller: 'rank_tenants' do
    post 'rank', on: :collection, action: :rank_tenants, as: :rank_tenants
  end
  post '/segments/finalize', to: 'finalize_segments#finalize_segments', as: :finalize_segments
  post '/segments/finalize/draft', to: 'finalize_segments#store_finalize_segments', as: :store_finalize_segments
  resources :drivers, only: [], path: 'drivers', controller: 'merge_drivers' do
    post 'merge', on: :collection, action: :merge_drivers, as: :merge_drivers
  end
  match('/warehouses/confirm', to: 'confirm_warehouses#confirm_warehouses', via: :post, as: :confirm_warehouses)
  scope path: '/segments' do
    post 'approve', to: 'approve_segments#approve_segments', as: :approve_segments
  end
  scope path: '/enrollments' do
    post 'plan', to: 'plan_enrollments#plan_enrollments', as: :plan_enrollments
  end
  post '/contacts/suspend', to: 'suspend_contacts#suspend_contacts', as: :suspend_contacts
  scope path: '/segments' do
    post 'review', to: 'review_segments#review_segments', as: :review_segments
  end
  scope controller: :update_departments, path: '/departments' do
    post 'update', action: :update_departments, as: :update_departments
  end
  scope controller: :schedule_plans, path: '/plans' do
    post 'schedule', action: :schedule_plans, as: :schedule_plans
  end
  resources :itineraries, only: [], path: 'itineraries', controller: 'resume_itineraries' do
    post 'resume', on: :collection, action: :resume_itineraries, as: :resume_itineraries
  end
  scope path: '/rentals' do
    post 'hold', to: 'hold_rentals#hold_rentals', as: :hold_rentals
  end
  scope path: '/portfolios' do
    post 'track', to: 'track_portfolios#track_portfolios', as: :track_portfolios
  end
  post '/invoices/estimate', to: 'estimate_invoices#estimate_invoices', as: :estimate_invoices
  scope controller: :detail_trainings, path: '/trainings' do
    post 'detail', action: :detail_trainings, as: :detail_trainings
  end
  resources :promotions, only: [], path: 'promotions', controller: 'summarize_promotions' do
    post 'summarize/*id', on: :collection, action: :summarize_promotions, as: :summarize_promotions, format: false
  end
  post '/vehicles/reassign', to: 'reassign_vehicles#reassign_vehicles', as: :reassign_vehicles
  scope path: '/lessons' do
    post 'unlock', to: 'unlock_lessons#unlock_lessons', as: :unlock_lessons
  end
  post '/rewards/detail', to: 'detail_rewards#detail_rewards', as: :detail_rewards
  scope path: '/loans' do
    post 'show', to: 'show_loans#show_loans', as: :show_loans
  end
  scope path: '/suppliers' do
    post 'track', to: 'track_suppliers#track_suppliers', as: :track_suppliers
  end
  resources :tenants, only: [], path: 'tenants', controller: 'duplicate_tenants' do
    post 'duplicate', on: :collection, action: :duplicate_tenants, as: :duplicate_tenants
  end
  scope controller: :transfer_programs, path: '/programs' do
    post 'transfer', action: :transfer_programs, as: :transfer_programs
  end
  post '/assets/rank', to: 'rank_assets#rank_assets', as: :rank_assets
  post '/units/close', to: 'close_units#close_units', as: :close_units
  post '/guests/activate', to: 'activate_guests#activate_guests', as: :activate_guests
  scope path: '/plans' do
    post 'unlock', to: 'unlock_plans#unlock_plans', as: :unlock_plans
  end
  post '/prices/duplicate', to: 'duplicate_prices#duplicate_prices', as: :duplicate_prices
  match('/expenses/review', to: 'review_expenses#review_expenses', via: :post, as: :review_expenses)
  resources :returns, only: [], path: 'returns', controller: 'review_returns' do
    post 'review', on: :collection, action: :review_returns, as: :review_returns
  end
  post '/coupons/track', to: 'track_coupons#track_coupons', as: :track_coupons
  post '/reservations/publish', to: 'publish_reservations#publish_reservations', as: :publish_reservations
  scope controller: :estimate_partners, path: '/partners' do
    post 'estimate', action: :estimate_partners, as: :estimate_partners
  end
  match('/promotions/tally/*id', to: 'tally_promotions#tally_promotions', via: :post, as: :tally_promotions, format: false)
  resources :menus, only: [], path: 'menus', controller: 'transfer_menus' do
    post 'transfer', on: :collection, action: :transfer_menus, as: :transfer_menus
  end
  scope path: '/visits' do
    post 'duplicate', to: 'duplicate_visits#duplicate_visits', as: :duplicate_visits
  end
  post '/visits/duplicate/draft', to: 'duplicate_visits#store_duplicate_visits', as: :store_duplicate_visits
  scope path: '/reservations' do
    post 'pin', to: 'pin_reservations#pin_reservations', as: :pin_reservations
  end
  scope path: '/bookings' do
    post 'hold/*id', to: 'hold_bookings#hold_bookings', as: :hold_bookings, format: false
  end
  post '/jobs/schedule', to: 'schedule_jobs#schedule_jobs', as: :schedule_jobs
  match('/expenses/close', to: 'close_expenses#close_expenses', via: :post, as: :close_expenses)
  post '/badges/suspend', to: 'suspend_badges#suspend_badges', as: :suspend_badges
  scope controller: :close_lessons, path: '/lessons' do
    post 'close', action: :close_lessons, as: :close_lessons
  end
  scope path: '/channels' do
    post 'update', to: 'update_channels#update_channels', as: :update_channels
  end
  resources :devices, only: [], path: 'devices', controller: 'submit_devices' do
    post 'submit', on: :collection, action: :submit_devices, as: :submit_devices
  end
  post '/packages/reserve/*id', to: 'reserve_packages#reserve_packages', as: :reserve_packages, format: false
  post '/fleets/reserve', to: 'reserve_fleets#reserve_fleets', as: :reserve_fleets
  scope path: '/trainings' do
    post 'update', to: 'update_trainings#update_trainings', as: :update_trainings
  end
  scope path: '/tasks' do
    post 'update', to: 'update_tasks#update_tasks', as: :update_tasks
  end
  match('/budgets/suspend', to: 'suspend_budgets#suspend_budgets', via: :post, as: :suspend_budgets)
  scope controller: :notify_discounts, path: '/discounts' do
    post 'notify', action: :notify_discounts, as: :notify_discounts
  end
  scope path: '/guests' do
    post 'resume', to: 'resume_guests#resume_guests', as: :resume_guests
  end
  resources :loans, only: [], path: 'loans', controller: 'settle_loans' do
    post 'settle', on: :collection, action: :settle_loans, as: :settle_loans
  end
  match('/budgets/review', to: 'review_budgets#review_budgets', via: :post, as: :review_budgets)
  post '/payouts/list', to: 'list_payouts#list_payouts', as: :list_payouts
  resources :contacts, only: [], path: 'contacts', controller: 'rank_contacts' do
    post 'rank', on: :collection, action: :rank_contacts, as: :rank_contacts
  end
  post '/warehouses/approve', to: 'approve_warehouses#approve_warehouses', as: :approve_warehouses
  scope path: '/teams' do
    post 'show/*id', to: 'show_teams#show_teams', as: :show_teams, format: false
  end
  post '/fleets/merge', to: 'merge_fleets#merge_fleets', as: :merge_fleets
  scope path: '/channels' do
    post 'publish', to: 'publish_channels#publish_channels', as: :publish_channels
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'submit_prescriptions' do
    post 'submit', on: :collection, action: :submit_prescriptions, as: :submit_prescriptions
  end
  post '/ratings/duplicate', to: 'duplicate_ratings#duplicate_ratings', as: :duplicate_ratings
  match('/tours/approve', to: 'approve_tours#approve_tours', via: :post, as: :approve_tours)
  post '/rosters/estimate', to: 'estimate_rosters#estimate_rosters', as: :estimate_rosters
  resources :tasks, only: [], path: 'tasks', controller: 'finalize_tasks' do
    post 'finalize', on: :collection, action: :finalize_tasks, as: :finalize_tasks
  end
  post '/accounts/pause', to: 'pause_accounts#pause_accounts', as: :pause_accounts
  scope path: '/programs' do
    post 'confirm', to: 'confirm_programs#confirm_programs', as: :confirm_programs
  end
  scope controller: :show_promotions, path: '/promotions' do
    post 'show', action: :show_promotions, as: :show_promotions
  end
  scope controller: :approve_grants, path: '/grants' do
    post 'approve', action: :approve_grants, as: :approve_grants
  end
  resources :bids, only: [], path: 'bids', controller: 'archive_bids' do
    post 'archive', on: :collection, action: :archive_bids, as: :archive_bids
  end
  resources :products, only: [], path: 'products', controller: 'restore_products' do
    post 'restore', on: :collection, action: :restore_products, as: :restore_products
  end
  scope controller: :prioritize_leads, path: '/leads' do
    post 'prioritize', action: :prioritize_leads, as: :prioritize_leads
  end
  resources :locations, only: [], path: 'locations', controller: 'restore_locations' do
    post 'restore', on: :collection, action: :restore_locations, as: :restore_locations
  end
  match('/rosters/assign', to: 'assign_rosters#assign_rosters', via: :post, as: :assign_rosters)
  scope path: '/venues' do
    post 'finalize', to: 'finalize_venues#finalize_venues', as: :finalize_venues
  end
  resources :teams, only: [], path: 'teams', controller: 'duplicate_teams' do
    post 'duplicate/*id', on: :collection, action: :duplicate_teams, as: :duplicate_teams, format: false
  end
  scope controller: :reschedule_returns, path: '/returns' do
    post 'reschedule', action: :reschedule_returns, as: :reschedule_returns
  end
  scope controller: :rate_payments, path: '/payments' do
    post 'rate', action: :rate_payments, as: :rate_payments
  end
  post '/installments/assign/*id', to: 'assign_installments#assign_installments', as: :assign_installments, format: false
  resources :expenses, only: [], path: 'expenses', controller: 'track_expenses' do
    post 'track', on: :collection, action: :track_expenses, as: :track_expenses
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'prioritize_prescriptions' do
    post 'prioritize', on: :collection, action: :prioritize_prescriptions, as: :prioritize_prescriptions
  end
  resources :rentals, only: [], path: 'rentals', controller: 'duplicate_rentals' do
    post 'duplicate/*id', on: :collection, action: :duplicate_rentals, as: :duplicate_rentals, format: false
  end
  scope controller: :pause_prescriptions, path: '/prescriptions' do
    post 'pause', action: :pause_prescriptions, as: :pause_prescriptions
  end
  post '/ratings/assign', to: 'assign_ratings#assign_ratings', as: :assign_ratings
  post '/ratings/assign/draft', to: 'assign_ratings#store_assign_ratings', as: :store_assign_ratings
  resources :wishlists, only: [], path: 'wishlists', controller: 'close_wishlists' do
    post 'close', on: :collection, action: :close_wishlists, as: :close_wishlists
  end
  match('/rentals/cancel', to: 'cancel_rentals#cancel_rentals', via: :post, as: :cancel_rentals)
  resources :itineraries, only: [], path: 'itineraries', controller: 'pause_itineraries' do
    post 'pause', on: :collection, action: :pause_itineraries, as: :pause_itineraries
  end
  scope controller: :batch_timesheets, path: '/timesheets' do
    post 'batch', action: :batch_timesheets, as: :batch_timesheets
  end
  scope path: '/shipments' do
    post 'suspend', to: 'suspend_shipments#suspend_shipments', as: :suspend_shipments
  end
  match('/warranties/approve', to: 'approve_warranties#approve_warranties', via: :post, as: :approve_warranties)
  resources :teams, only: [], path: 'teams', controller: 'prioritize_teams' do
    post 'prioritize', on: :collection, action: :prioritize_teams, as: :prioritize_teams
  end
  scope controller: :submit_tenants, path: '/tenants' do
    post 'submit', action: :submit_tenants, as: :submit_tenants
  end
  scope path: '/programs' do
    post 'estimate', to: 'estimate_programs#estimate_programs', as: :estimate_programs
  end
  match('/benefits/pause', to: 'pause_benefits#pause_benefits', via: :post, as: :pause_benefits)
  scope controller: :resume_carriers, path: '/carriers' do
    post 'resume', action: :resume_carriers, as: :resume_carriers
  end
  scope controller: :split_ratings, path: '/ratings' do
    post 'split', action: :split_ratings, as: :split_ratings
  end
  scope path: '/branches' do
    post 'rank', to: 'rank_branches#rank_branches', as: :rank_branches
  end
  post '/promotions/create', to: 'create_promotions#create_promotions', as: :create_promotions
  post '/clinics/rank/*id', to: 'rank_clinics#rank_clinics', as: :rank_clinics, format: false
  scope path: '/departments' do
    post 'confirm', to: 'confirm_departments#confirm_departments', as: :confirm_departments
  end
  scope path: '/bookings' do
    post 'confirm', to: 'confirm_bookings#confirm_bookings', as: :confirm_bookings
  end
  post '/installments/detail', to: 'detail_installments#detail_installments', as: :detail_installments
  post '/receipts/batch', to: 'batch_receipts#batch_receipts', as: :batch_receipts
  post '/rewards/approve', to: 'approve_rewards#approve_rewards', as: :approve_rewards
  scope controller: :assign_teams, path: '/teams' do
    post 'assign', action: :assign_teams, as: :assign_teams
  end
  post '/bookings/reopen', to: 'reopen_bookings#reopen_bookings', as: :reopen_bookings
  resources :payments, only: [], path: 'payments', controller: 'settle_payments' do
    post 'settle', on: :collection, action: :settle_payments, as: :settle_payments
  end
  scope controller: :submit_warranties, path: '/warranties' do
    post 'submit', action: :submit_warranties, as: :submit_warranties
  end
  post '/deposits/tally', to: 'tally_deposits#tally_deposits', as: :tally_deposits
  post '/vehicles/confirm', to: 'confirm_vehicles#confirm_vehicles', as: :confirm_vehicles
  scope path: '/forecasts' do
    post 'reconcile', to: 'reconcile_forecasts#reconcile_forecasts', as: :reconcile_forecasts
  end
  match('/stores/merge', to: 'merge_stores#merge_stores', via: :post, as: :merge_stores)
  resources :vehicles, only: [], path: 'vehicles', controller: 'show_vehicles' do
    post 'show', on: :collection, action: :show_vehicles, as: :show_vehicles
  end
  post '/leases/publish', to: 'publish_leases#publish_leases', as: :publish_leases
  resources :events, only: [], path: 'events', controller: 'detail_events' do
    post 'detail', on: :collection, action: :detail_events, as: :detail_events
  end
  match('/categories/suspend', to: 'suspend_categories#suspend_categories', via: :post, as: :suspend_categories)
  scope path: '/itineraries' do
    post 'reopen', to: 'reopen_itineraries#reopen_itineraries', as: :reopen_itineraries
  end
  resources :patients, only: [], path: 'patients', controller: 'estimate_patients' do
    post 'estimate', on: :collection, action: :estimate_patients, as: :estimate_patients
  end
  resources :lessons, only: [], path: 'lessons', controller: 'reserve_lessons' do
    post 'reserve', on: :collection, action: :reserve_lessons, as: :reserve_lessons
  end
  match('/purchases/hold', to: 'hold_purchases#hold_purchases', via: :post, as: :hold_purchases)
  resources :proposals, only: [], path: 'proposals', controller: 'archive_proposals' do
    post 'archive', on: :collection, action: :archive_proposals, as: :archive_proposals
  end
  scope controller: :reserve_locations, path: '/locations' do
    post 'reserve', action: :reserve_locations, as: :reserve_locations
  end
  scope controller: :suspend_products, path: '/products' do
    post 'suspend', action: :suspend_products, as: :suspend_products
  end
  scope path: '/shifts' do
    post 'reserve', to: 'reserve_shifts#reserve_shifts', as: :reserve_shifts
  end
  scope path: '/periods' do
    post 'settle', to: 'settle_periods#settle_periods', as: :settle_periods
  end
  post '/pickups/duplicate', to: 'duplicate_pickups#duplicate_pickups', as: :duplicate_pickups
  post '/vendors/reschedule', to: 'reschedule_vendors#reschedule_vendors', as: :reschedule_vendors
  scope path: '/receipts' do
    post 'reschedule', to: 'reschedule_receipts#reschedule_receipts', as: :reschedule_receipts
  end
  post '/appointments/reschedule', to: 'reschedule_appointments#reschedule_appointments', as: :reschedule_appointments
  match('/units/notify', to: 'notify_units#notify_units', via: :post, as: :notify_units)
  match('/appointments/finalize', to: 'finalize_appointments#finalize_appointments', via: :post, as: :finalize_appointments)
  post '/appointments/finalize/draft', to: 'finalize_appointments#store_finalize_appointments', as: :store_finalize_appointments
  scope controller: :notify_teams, path: '/teams' do
    post 'notify', action: :notify_teams, as: :notify_teams
  end
  resources :ratings, only: [], path: 'ratings', controller: 'suspend_ratings' do
    post 'suspend/*id', on: :collection, action: :suspend_ratings, as: :suspend_ratings, format: false
  end
  post '/coupons/schedule', to: 'schedule_coupons#schedule_coupons', as: :schedule_coupons
  match('/bookings/reassign', to: 'reassign_bookings#reassign_bookings', via: :post, as: :reassign_bookings)
  scope path: '/budgets' do
    post 'reserve', to: 'reserve_budgets#reserve_budgets', as: :reserve_budgets
  end
  scope path: '/timesheets' do
    post 'activate', to: 'activate_timesheets#activate_timesheets', as: :activate_timesheets
  end
  resources :refunds, only: [], path: 'refunds', controller: 'reserve_refunds' do
    post 'reserve', on: :collection, action: :reserve_refunds, as: :reserve_refunds
  end
  post '/portfolios/estimate', to: 'estimate_portfolios#estimate_portfolios', as: :estimate_portfolios
  resources :loans, only: [], path: 'loans', controller: 'hold_loans' do
    post 'hold', on: :collection, action: :hold_loans, as: :hold_loans
  end
  post '/visits/transfer', to: 'transfer_visits#transfer_visits', as: :transfer_visits
  scope path: '/claims' do
    post 'create', to: 'create_claims#create_claims', as: :create_claims
  end
  post '/devices/activate', to: 'activate_devices#activate_devices', as: :activate_devices
  scope path: '/dispatches' do
    post 'update', to: 'update_dispatches#update_dispatches', as: :update_dispatches
  end
  scope path: '/campaigns' do
    post 'tally', to: 'tally_campaigns#tally_campaigns', as: :tally_campaigns
  end
  post '/agreements/schedule', to: 'schedule_agreements#schedule_agreements', as: :schedule_agreements
  post '/prescriptions/reconcile/*id', to: 'reconcile_prescriptions#reconcile_prescriptions', as: :reconcile_prescriptions, format: false
  scope controller: :detail_teams, path: '/teams' do
    post 'detail', action: :detail_teams, as: :detail_teams
  end
  match('/credits/confirm', to: 'confirm_credits#confirm_credits', via: :post, as: :confirm_credits)
  resources :carts, only: [], path: 'carts', controller: 'rank_carts' do
    post 'rank', on: :collection, action: :rank_carts, as: :rank_carts
  end
  post '/badges/reserve', to: 'reserve_badges#reserve_badges', as: :reserve_badges
  match('/drivers/hold', to: 'hold_drivers#hold_drivers', via: :post, as: :hold_drivers)
  post '/warranties/track', to: 'track_warranties#track_warranties', as: :track_warranties
  scope path: '/lots' do
    post 'transfer', to: 'transfer_lots#transfer_lots', as: :transfer_lots
  end
  match('/warranties/settle', to: 'settle_warranties#settle_warranties', via: :post, as: :settle_warranties)
  match('/orders/reopen', to: 'reopen_orders#reopen_orders', via: :post, as: :reopen_orders)
  scope controller: :estimate_subscriptions, path: '/subscriptions' do
    post 'estimate', action: :estimate_subscriptions, as: :estimate_subscriptions
  end
  post '/purchases/batch', to: 'batch_purchases#batch_purchases', as: :batch_purchases
  post '/purchases/batch/draft', to: 'batch_purchases#store_batch_purchases', as: :store_batch_purchases
  scope controller: :reassign_departments, path: '/departments' do
    post 'reassign', action: :reassign_departments, as: :reassign_departments
  end
  scope path: '/leads' do
    post 'pin', to: 'pin_leads#pin_leads', as: :pin_leads
  end
  scope path: '/tasks' do
    post 'split', to: 'split_tasks#split_tasks', as: :split_tasks
  end
  post '/categories/cancel', to: 'cancel_categories#cancel_categories', as: :cancel_categories
  resources :partners, only: [], path: 'partners', controller: 'transfer_partners' do
    post 'transfer', on: :collection, action: :transfer_partners, as: :transfer_partners
  end
  scope path: '/registrations' do
    post 'reconcile', to: 'reconcile_registrations#reconcile_registrations', as: :reconcile_registrations
  end
  match('/guests/duplicate', to: 'duplicate_guests#duplicate_guests', via: :post, as: :duplicate_guests)
  match('/reservations/approve', to: 'approve_reservations#approve_reservations', via: :post, as: :approve_reservations)
  post '/memberships/detail', to: 'detail_memberships#detail_memberships', as: :detail_memberships
  post '/drivers/update', to: 'update_drivers#update_drivers', as: :update_drivers
  post '/terms/submit', to: 'submit_terms#submit_terms', as: :submit_terms
  scope controller: :duplicate_kits, path: '/kits' do
    post 'duplicate', action: :duplicate_kits, as: :duplicate_kits
  end
  scope controller: :schedule_patients, path: '/patients' do
    post 'schedule/*id', action: :schedule_patients, as: :schedule_patients, format: false
  end
  post '/leads/suspend', to: 'suspend_leads#suspend_leads', as: :suspend_leads
  scope path: '/facilities' do
    post 'create', to: 'create_facilities#create_facilities', as: :create_facilities
  end
  match('/milestones/cancel', to: 'cancel_milestones#cancel_milestones', via: :post, as: :cancel_milestones)
  match('/plans/cancel', to: 'cancel_plans#cancel_plans', via: :post, as: :cancel_plans)
  scope path: '/drivers' do
    post 'duplicate', to: 'duplicate_drivers#duplicate_drivers', as: :duplicate_drivers
  end
  scope controller: :duplicate_departments, path: '/departments' do
    post 'duplicate', action: :duplicate_departments, as: :duplicate_departments
  end
  scope path: '/periods' do
    post 'split', to: 'split_periods#split_periods', as: :split_periods
  end
  resources :bookings, only: [], path: 'bookings', controller: 'price_bookings' do
    post 'price', on: :collection, action: :price_bookings, as: :price_bookings
  end
  scope controller: :plan_grants, path: '/grants' do
    post 'plan', action: :plan_grants, as: :plan_grants
  end
  post '/enrollments/create', to: 'create_enrollments#create_enrollments', as: :create_enrollments
  post '/refunds/approve', to: 'approve_refunds#approve_refunds', as: :approve_refunds
  scope controller: :tally_milestones, path: '/milestones' do
    post 'tally', action: :tally_milestones, as: :tally_milestones
  end
  scope path: '/trainings' do
    post 'split', to: 'split_trainings#split_trainings', as: :split_trainings
  end
  match('/venues/rank/*id', to: 'rank_venues#rank_venues', via: :post, as: :rank_venues, format: false)
  match('/listings/reopen', to: 'reopen_listings#reopen_listings', via: :post, as: :reopen_listings)
  post '/payments/close', to: 'close_payments#close_payments', as: :close_payments
  match('/milestones/publish', to: 'publish_milestones#publish_milestones', via: :post, as: :publish_milestones)
  resources :shipments, only: [], path: 'shipments', controller: 'reassign_shipments' do
    post 'reassign', on: :collection, action: :reassign_shipments, as: :reassign_shipments
  end
  post '/drivers/confirm', to: 'confirm_drivers#confirm_drivers', as: :confirm_drivers
  match('/trainings/price', to: 'price_trainings#price_trainings', via: :post, as: :price_trainings)
  post '/projects/detail', to: 'detail_projects#detail_projects', as: :detail_projects
  post '/periods/batch', to: 'batch_periods#batch_periods', as: :batch_periods
  post '/invoices/prioritize', to: 'prioritize_invoices#prioritize_invoices', as: :prioritize_invoices
  match('/customers/batch', to: 'batch_customers#batch_customers', via: :post, as: :batch_customers)
  resources :registrations, only: [], path: 'registrations', controller: 'unlock_registrations' do
    post 'unlock', on: :collection, action: :unlock_registrations, as: :unlock_registrations
  end
  scope path: '/listings' do
    post 'rate', to: 'rate_listings#rate_listings', as: :rate_listings
  end
  match('/leases/batch', to: 'batch_leases#batch_leases', via: :post, as: :batch_leases)
  post '/leases/batch/draft', to: 'batch_leases#store_batch_leases', as: :store_batch_leases
  post '/deliveries/pause', to: 'pause_deliveries#pause_deliveries', as: :pause_deliveries
  match('/surveys/show', to: 'show_surveys#show_surveys', via: :post, as: :show_surveys)
  scope controller: :activate_packages, path: '/packages' do
    post 'activate', action: :activate_packages, as: :activate_packages
  end
  post '/venues/restore', to: 'restore_venues#restore_venues', as: :restore_venues
  scope controller: :estimate_devices, path: '/devices' do
    post 'estimate', action: :estimate_devices, as: :estimate_devices
  end
  scope path: '/invoices' do
    post 'activate', to: 'activate_invoices#activate_invoices', as: :activate_invoices
  end
  post '/addresses/schedule', to: 'schedule_addresses#schedule_addresses', as: :schedule_addresses
  scope path: '/venues' do
    post 'detail', to: 'detail_venues#detail_venues', as: :detail_venues
  end
  scope controller: :pin_carriers, path: '/carriers' do
    post 'pin', action: :pin_carriers, as: :pin_carriers
  end
  post '/returns/reserve', to: 'reserve_returns#reserve_returns', as: :reserve_returns
  resources :visits, only: [], path: 'visits', controller: 'suspend_visits' do
    post 'suspend', on: :collection, action: :suspend_visits, as: :suspend_visits
  end
  resources :grants, only: [], path: 'grants', controller: 'reconcile_grants' do
    post 'reconcile', on: :collection, action: :reconcile_grants, as: :reconcile_grants
  end
  post '/menus/suspend', to: 'suspend_menus#suspend_menus', as: :suspend_menus
  post '/estimates/duplicate', to: 'duplicate_estimates#duplicate_estimates', as: :duplicate_estimates
  resources :units, only: [], path: 'units', controller: 'restore_units' do
    post 'restore/*id', on: :collection, action: :restore_units, as: :restore_units, format: false
  end
  resources :clinics, only: [], path: 'clinics', controller: 'finalize_clinics' do
    post 'finalize', on: :collection, action: :finalize_clinics, as: :finalize_clinics
  end
  post '/trainings/hold', to: 'hold_trainings#hold_trainings', as: :hold_trainings
  scope path: '/portfolios' do
    post 'price', to: 'price_portfolios#price_portfolios', as: :price_portfolios
  end
  resources :courses, only: [], path: 'courses', controller: 'settle_courses' do
    post 'settle', on: :collection, action: :settle_courses, as: :settle_courses
  end
  scope path: '/drivers' do
    post 'tally', to: 'tally_drivers#tally_drivers', as: :tally_drivers
  end
  match('/lessons/rate', to: 'rate_lessons#rate_lessons', via: :post, as: :rate_lessons)
  scope controller: :finalize_programs, path: '/programs' do
    post 'finalize', action: :finalize_programs, as: :finalize_programs
  end
  resources :bids, only: [], path: 'bids', controller: 'reassign_bids' do
    post 'reassign', on: :collection, action: :reassign_bids, as: :reassign_bids
  end
  match('/lots/show', to: 'show_lots#show_lots', via: :post, as: :show_lots)
  scope path: '/timesheets' do
    post 'duplicate', to: 'duplicate_timesheets#duplicate_timesheets', as: :duplicate_timesheets
  end
  match('/prices/hold', to: 'hold_prices#hold_prices', via: :post, as: :hold_prices)
  post '/wishlists/unlock', to: 'unlock_wishlists#unlock_wishlists', as: :unlock_wishlists
  post '/wishlists/unlock/draft', to: 'unlock_wishlists#store_unlock_wishlists', as: :store_unlock_wishlists
  scope path: '/forecasts' do
    post 'transfer', to: 'transfer_forecasts#transfer_forecasts', as: :transfer_forecasts
  end
  post '/payments/track', to: 'track_payments#track_payments', as: :track_payments
  scope path: '/assets' do
    post 'show', to: 'show_assets#show_assets', as: :show_assets
  end
  scope path: '/registrations' do
    post 'hold', to: 'hold_registrations#hold_registrations', as: :hold_registrations
  end
  post '/registrations/hold/draft', to: 'hold_registrations#store_hold_registrations', as: :store_hold_registrations
  post '/parcels/lock', to: 'lock_parcels#lock_parcels', as: :lock_parcels
  resources :batches, only: [], path: 'batches', controller: 'extend_batches' do
    post 'extend', on: :collection, action: :extend_batches, as: :extend_batches
  end
  scope controller: :cancel_articles, path: '/articles' do
    post 'cancel', action: :cancel_articles, as: :cancel_articles
  end
  scope path: '/reservations' do
    post 'detail', to: 'detail_reservations#detail_reservations', as: :detail_reservations
  end
  resources :branches, only: [], path: 'branches', controller: 'pause_branches' do
    post 'pause', on: :collection, action: :pause_branches, as: :pause_branches
  end
  post '/segments/prioritize', to: 'prioritize_segments#prioritize_segments', as: :prioritize_segments
  resources :ratings, only: [], path: 'ratings', controller: 'notify_ratings' do
    post 'notify', on: :collection, action: :notify_ratings, as: :notify_ratings
  end
  post '/kits/pause', to: 'pause_kits#pause_kits', as: :pause_kits
  post '/kits/pause/draft', to: 'pause_kits#store_pause_kits', as: :store_pause_kits
  scope controller: :duplicate_badges, path: '/badges' do
    post 'duplicate', action: :duplicate_badges, as: :duplicate_badges
  end
  post '/courses/lock', to: 'lock_courses#lock_courses', as: :lock_courses
  post '/programs/reserve', to: 'reserve_programs#reserve_programs', as: :reserve_programs
  scope controller: :duplicate_categories, path: '/categories' do
    post 'duplicate', action: :duplicate_categories, as: :duplicate_categories
  end
  post '/branches/split', to: 'split_branches#split_branches', as: :split_branches
  match('/agreements/tally', to: 'tally_agreements#tally_agreements', via: :post, as: :tally_agreements)
  post '/batches/reserve', to: 'reserve_batches#reserve_batches', as: :reserve_batches
  scope controller: :split_menus, path: '/menus' do
    post 'split', action: :split_menus, as: :split_menus
  end
  resources :courses, only: [], path: 'courses', controller: 'track_courses' do
    post 'track', on: :collection, action: :track_courses, as: :track_courses
  end
  scope controller: :notify_leases, path: '/leases' do
    post 'notify', action: :notify_leases, as: :notify_leases
  end
  scope controller: :rate_appointments, path: '/appointments' do
    post 'rate', action: :rate_appointments, as: :rate_appointments
  end
  resources :pledges, only: [], path: 'pledges', controller: 'notify_pledges' do
    post 'notify', on: :collection, action: :notify_pledges, as: :notify_pledges
  end
  scope controller: :create_suppliers, path: '/suppliers' do
    post 'create', action: :create_suppliers, as: :create_suppliers
  end
  resources :warranties, only: [], path: 'warranties', controller: 'restore_warranties' do
    post 'restore', on: :collection, action: :restore_warranties, as: :restore_warranties
  end
  match('/agreements/resume', to: 'resume_agreements#resume_agreements', via: :post, as: :resume_agreements)
  match('/forecasts/publish', to: 'publish_forecasts#publish_forecasts', via: :post, as: :publish_forecasts)
  scope controller: :lock_agreements, path: '/agreements' do
    post 'lock', action: :lock_agreements, as: :lock_agreements
  end
  post '/pickups/reassign', to: 'reassign_pickups#reassign_pickups', as: :reassign_pickups
  post '/pickups/reassign/draft', to: 'reassign_pickups#store_reassign_pickups', as: :store_reassign_pickups
  resources :locations, only: [], path: 'locations', controller: 'plan_locations' do
    post 'plan', on: :collection, action: :plan_locations, as: :plan_locations
  end
  scope path: '/deliveries' do
    post 'suspend/*id', to: 'suspend_deliveries#suspend_deliveries', as: :suspend_deliveries, format: false
  end
  scope controller: :pin_timesheets, path: '/timesheets' do
    post 'pin/*id', action: :pin_timesheets, as: :pin_timesheets, format: false
  end
  post '/trips/resume', to: 'resume_trips#resume_trips', as: :resume_trips
  scope controller: :estimate_reservations, path: '/reservations' do
    post 'estimate', action: :estimate_reservations, as: :estimate_reservations
  end
  post '/deposits/review', to: 'review_deposits#review_deposits', as: :review_deposits
  match('/purchases/restore', to: 'restore_purchases#restore_purchases', via: :post, as: :restore_purchases)
  match('/benefits/duplicate', to: 'duplicate_benefits#duplicate_benefits', via: :post, as: :duplicate_benefits)
  match('/donations/rank', to: 'rank_donations#rank_donations', via: :post, as: :rank_donations)
  scope controller: :suspend_carriers, path: '/carriers' do
    post 'suspend', action: :suspend_carriers, as: :suspend_carriers
  end
  post '/locations/close', to: 'close_locations#close_locations', as: :close_locations
  scope path: '/positions' do
    post 'reconcile', to: 'reconcile_positions#reconcile_positions', as: :reconcile_positions
  end
  scope controller: :detail_listings, path: '/listings' do
    post 'detail', action: :detail_listings, as: :detail_listings
  end
  post '/accounts/reconcile', to: 'reconcile_accounts#reconcile_accounts', as: :reconcile_accounts
  scope path: '/appointments' do
    post 'unlock', to: 'unlock_appointments#unlock_appointments', as: :unlock_appointments
  end
  match('/patients/prioritize', to: 'prioritize_patients#prioritize_patients', via: :post, as: :prioritize_patients)
  post '/milestones/reassign', to: 'reassign_milestones#reassign_milestones', as: :reassign_milestones
  scope controller: :batch_collections, path: '/collections' do
    post 'batch', action: :batch_collections, as: :batch_collections
  end
  scope path: '/discounts' do
    post 'rate', to: 'rate_discounts#rate_discounts', as: :rate_discounts
  end
  scope controller: :update_installments, path: '/installments' do
    post 'update', action: :update_installments, as: :update_installments
  end
  scope path: '/forecasts' do
    post 'rate/*id', to: 'rate_forecasts#rate_forecasts', as: :rate_forecasts, format: false
  end
  match('/timesheets/submit', to: 'submit_timesheets#submit_timesheets', via: :post, as: :submit_timesheets)
  match('/segments/create', to: 'create_segments#create_segments', via: :post, as: :create_segments)
  post '/collections/restore', to: 'restore_collections#restore_collections', as: :restore_collections
  resources :products, only: [], path: 'products', controller: 'extend_products' do
    post 'extend', on: :collection, action: :extend_products, as: :extend_products
  end
  resources :units, only: [], path: 'units', controller: 'confirm_units' do
    post 'confirm', on: :collection, action: :confirm_units, as: :confirm_units
  end
  scope path: '/surveys' do
    post 'notify', to: 'notify_surveys#notify_surveys', as: :notify_surveys
  end
  scope path: '/parcels' do
    post 'pin', to: 'pin_parcels#pin_parcels', as: :pin_parcels
  end
  scope path: '/deposits' do
    post 'confirm', to: 'confirm_deposits#confirm_deposits', as: :confirm_deposits
  end
  resources :jobs, only: [], path: 'jobs', controller: 'suspend_jobs' do
    post 'suspend', on: :collection, action: :suspend_jobs, as: :suspend_jobs
  end
  resources :payments, only: [], path: 'payments', controller: 'restore_payments' do
    post 'restore', on: :collection, action: :restore_payments, as: :restore_payments
  end
  scope controller: :schedule_invoices, path: '/invoices' do
    post 'schedule', action: :schedule_invoices, as: :schedule_invoices
  end
  post '/pickups/show', to: 'show_pickups#show_pickups', as: :show_pickups
  post '/badges/merge', to: 'merge_badges#merge_badges', as: :merge_badges
  post '/bids/lock', to: 'lock_bids#lock_bids', as: :lock_bids
  post '/refunds/settle', to: 'settle_refunds#settle_refunds', as: :settle_refunds
  match('/addresses/restore', to: 'restore_addresses#restore_addresses', via: :post, as: :restore_addresses)
  scope path: '/contracts' do
    post 'prioritize', to: 'prioritize_contracts#prioritize_contracts', as: :prioritize_contracts
  end
  post '/contracts/prioritize/draft', to: 'prioritize_contracts#store_prioritize_contracts', as: :store_prioritize_contracts
  scope path: '/milestones' do
    post 'unlock', to: 'unlock_milestones#unlock_milestones', as: :unlock_milestones
  end
  resources :expenses, only: [], path: 'expenses', controller: 'estimate_expenses' do
    post 'estimate', on: :collection, action: :estimate_expenses, as: :estimate_expenses
  end
  scope path: '/receipts' do
    post 'rank', to: 'rank_receipts#rank_receipts', as: :rank_receipts
  end
  scope controller: :notify_registrations, path: '/registrations' do
    post 'notify', action: :notify_registrations, as: :notify_registrations
  end
  post '/addresses/rank', to: 'rank_addresses#rank_addresses', as: :rank_addresses
  scope path: '/articles' do
    post 'show', to: 'show_articles#show_articles', as: :show_articles
  end
  post '/assets/confirm', to: 'confirm_assets#confirm_assets', as: :confirm_assets
  scope controller: :hold_prescriptions, path: '/prescriptions' do
    post 'hold', action: :hold_prescriptions, as: :hold_prescriptions
  end
  match('/shipments/submit/*id', to: 'submit_shipments#submit_shipments', via: :post, as: :submit_shipments, format: false)
  post '/orders/cancel', to: 'cancel_orders#cancel_orders', as: :cancel_orders
  post '/installments/prioritize', to: 'prioritize_installments#prioritize_installments', as: :prioritize_installments
  scope path: '/transfers' do
    post 'rank', to: 'rank_transfers#rank_transfers', as: :rank_transfers
  end
  scope path: '/donations' do
    post 'update', to: 'update_donations#update_donations', as: :update_donations
  end
  scope controller: :prioritize_agreements, path: '/agreements' do
    post 'prioritize', action: :prioritize_agreements, as: :prioritize_agreements
  end
  scope path: '/menus' do
    post 'resume', to: 'resume_menus#resume_menus', as: :resume_menus
  end
  match('/enrollments/tally', to: 'tally_enrollments#tally_enrollments', via: :post, as: :tally_enrollments)
  post '/products/rate', to: 'rate_products#rate_products', as: :rate_products
  post '/proposals/track', to: 'track_proposals#track_proposals', as: :track_proposals
  post '/promotions/pin', to: 'pin_promotions#pin_promotions', as: :pin_promotions
  resources :channels, only: [], path: 'channels', controller: 'show_channels' do
    post 'show', on: :collection, action: :show_channels, as: :show_channels
  end
  scope path: '/vehicles' do
    post 'reopen', to: 'reopen_vehicles#reopen_vehicles', as: :reopen_vehicles
  end
  scope controller: :reschedule_badges, path: '/badges' do
    post 'reschedule', action: :reschedule_badges, as: :reschedule_badges
  end
  resources :menus, only: [], path: 'menus', controller: 'notify_menus' do
    post 'notify/*id', on: :collection, action: :notify_menus, as: :notify_menus, format: false
  end
  scope path: '/allocations' do
    post 'settle', to: 'settle_allocations#settle_allocations', as: :settle_allocations
  end
  resources :budgets, only: [], path: 'budgets', controller: 'price_budgets' do
    post 'price', on: :collection, action: :price_budgets, as: :price_budgets
  end
  scope path: '/memberships' do
    post 'create', to: 'create_memberships#create_memberships', as: :create_memberships
  end
  resources :tours, only: [], path: 'tours', controller: 'list_tours' do
    post 'list', on: :collection, action: :list_tours, as: :list_tours
  end
  resources :coupons, only: [], path: 'coupons', controller: 'extend_coupons' do
    post 'extend', on: :collection, action: :extend_coupons, as: :extend_coupons
  end
  resources :discounts, only: [], path: 'discounts', controller: 'tally_discounts' do
    post 'tally', on: :collection, action: :tally_discounts, as: :tally_discounts
  end
  scope path: '/lots' do
    post 'hold', to: 'hold_lots#hold_lots', as: :hold_lots
  end
  scope path: '/portfolios' do
    post 'activate/*id', to: 'activate_portfolios#activate_portfolios', as: :activate_portfolios, format: false
  end
  scope controller: :notify_projects, path: '/projects' do
    post 'notify', action: :notify_projects, as: :notify_projects
  end
  resources :vendors, only: [], path: 'vendors', controller: 'batch_vendors' do
    post 'batch', on: :collection, action: :batch_vendors, as: :batch_vendors
  end
  match('/lots/batch/*id', to: 'batch_lots#batch_lots', via: :post, as: :batch_lots, format: false)
  scope path: '/trips' do
    post 'reassign', to: 'reassign_trips#reassign_trips', as: :reassign_trips
  end
  post '/inspections/detail', to: 'detail_inspections#detail_inspections', as: :detail_inspections
  scope path: '/agreements' do
    post 'list', to: 'list_agreements#list_agreements', as: :list_agreements
  end
  scope path: '/jobs' do
    post 'archive', to: 'archive_jobs#archive_jobs', as: :archive_jobs
  end
  scope controller: :reconcile_rentals, path: '/rentals' do
    post 'reconcile', action: :reconcile_rentals, as: :reconcile_rentals
  end
  match('/agreements/summarize', to: 'summarize_agreements#summarize_agreements', via: :post, as: :summarize_agreements)
  post '/agreements/summarize/draft', to: 'summarize_agreements#store_summarize_agreements', as: :store_summarize_agreements
  scope controller: :settle_purchases, path: '/purchases' do
    post 'settle', action: :settle_purchases, as: :settle_purchases
  end
  post '/purchases/settle/draft', to: 'settle_purchases#store_settle_purchases', as: :store_settle_purchases
  post '/quotes/schedule', to: 'schedule_quotes#schedule_quotes', as: :schedule_quotes
  post '/quotes/schedule/draft', to: 'schedule_quotes#store_schedule_quotes', as: :store_schedule_quotes
  scope path: '/payments' do
    post 'plan/*id', to: 'plan_payments#plan_payments', as: :plan_payments, format: false
  end
  resources :bookings, only: [], path: 'bookings', controller: 'assign_bookings' do
    post 'assign', on: :collection, action: :assign_bookings, as: :assign_bookings
  end
  post '/credits/review', to: 'review_credits#review_credits', as: :review_credits
  post '/quotes/reschedule', to: 'reschedule_quotes#reschedule_quotes', as: :reschedule_quotes
  scope controller: :rate_rewards, path: '/rewards' do
    post 'rate', action: :rate_rewards, as: :rate_rewards
  end
  post '/expenses/reserve', to: 'reserve_expenses#reserve_expenses', as: :reserve_expenses
  scope controller: :summarize_itineraries, path: '/itineraries' do
    post 'summarize', action: :summarize_itineraries, as: :summarize_itineraries
  end
  resources :purchases, only: [], path: 'purchases', controller: 'merge_purchases' do
    post 'merge', on: :collection, action: :merge_purchases, as: :merge_purchases
  end
  match('/drivers/reserve', to: 'reserve_drivers#reserve_drivers', via: :post, as: :reserve_drivers)
  scope controller: :summarize_benefits, path: '/benefits' do
    post 'summarize', action: :summarize_benefits, as: :summarize_benefits
  end
  scope path: '/shifts' do
    post 'restore', to: 'restore_shifts#restore_shifts', as: :restore_shifts
  end
  post '/warehouses/submit', to: 'submit_warehouses#submit_warehouses', as: :submit_warehouses
  post '/dispatches/assign', to: 'assign_dispatches#assign_dispatches', as: :assign_dispatches
  resources :vouchers, only: [], path: 'vouchers', controller: 'publish_vouchers' do
    post 'publish', on: :collection, action: :publish_vouchers, as: :publish_vouchers
  end
  scope controller: :update_products, path: '/products' do
    post 'update', action: :update_products, as: :update_products
  end
  post '/reservations/activate', to: 'activate_reservations#activate_reservations', as: :activate_reservations
  match('/agreements/update', to: 'update_agreements#update_agreements', via: :post, as: :update_agreements)
  post '/wishlists/approve', to: 'approve_wishlists#approve_wishlists', as: :approve_wishlists
  scope path: '/lots' do
    post 'schedule', to: 'schedule_lots#schedule_lots', as: :schedule_lots
  end
  scope controller: :lock_credits, path: '/credits' do
    post 'lock', action: :lock_credits, as: :lock_credits
  end
  post '/credits/lock/draft', to: 'lock_credits#store_lock_credits', as: :store_lock_credits
  scope path: '/enrollments' do
    post 'lock', to: 'lock_enrollments#lock_enrollments', as: :lock_enrollments
  end
end
