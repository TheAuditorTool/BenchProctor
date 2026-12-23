Rails.application.routes.draw do
  post '/units/reopen', to: 'reopen_units#reopen_units', as: :reopen_units
  post '/portfolios/submit', to: 'submit_portfolios#submit_portfolios', as: :submit_portfolios
  post '/contacts/duplicate', to: 'duplicate_contacts#duplicate_contacts', as: :duplicate_contacts
  scope path: '/loans' do
    post 'split', to: 'split_loans#split_loans', as: :split_loans
  end
  post '/rewards/create', to: 'create_rewards#create_rewards', as: :create_rewards
  resources :campaigns, only: [], path: 'campaigns', controller: 'approve_campaigns' do
    post 'approve', on: :collection, action: :approve_campaigns, as: :approve_campaigns
  end
  scope controller: :resume_claims, path: '/claims' do
    post 'resume', action: :resume_claims, as: :resume_claims
  end
  scope controller: :extend_stores, path: '/stores' do
    post 'extend', action: :extend_stores, as: :extend_stores
  end
  scope path: '/accounts' do
    post 'submit', to: 'submit_accounts#submit_accounts', as: :submit_accounts
  end
  post '/articles/plan', to: 'plan_articles#plan_articles', as: :plan_articles
  resources :agreements, only: [], path: 'agreements', controller: 'reconcile_agreements' do
    post 'reconcile', on: :collection, action: :reconcile_agreements, as: :reconcile_agreements
  end
  match('/estimates/notify', to: 'notify_estimates#notify_estimates', via: :post, as: :notify_estimates)
  match('/discounts/rank', to: 'rank_discounts#rank_discounts', via: :post, as: :rank_discounts)
  post '/terms/batch/*id', to: 'batch_terms#batch_terms', as: :batch_terms, format: false
  resources :balances, only: [], path: 'balances', controller: 'detail_balances' do
    post 'detail', on: :collection, action: :detail_balances, as: :detail_balances
  end
  scope path: '/tasks' do
    post 'cancel', to: 'cancel_tasks#cancel_tasks', as: :cancel_tasks
  end
  resources :itineraries, only: [], path: 'itineraries', controller: 'summarize_itineraries' do
    post 'summarize', on: :collection, action: :summarize_itineraries, as: :summarize_itineraries
  end
  scope path: '/portfolios' do
    post 'close', to: 'close_portfolios#close_portfolios', as: :close_portfolios
  end
  match('/balances/pause', to: 'pause_balances#pause_balances', via: :post, as: :pause_balances)
  match('/claims/assign', to: 'assign_claims#assign_claims', via: :post, as: :assign_claims)
  resources :lessons, only: [], path: 'lessons', controller: 'reserve_lessons' do
    post 'reserve', on: :collection, action: :reserve_lessons, as: :reserve_lessons
  end
  post '/fleets/finalize', to: 'finalize_fleets#finalize_fleets', as: :finalize_fleets
  resources :menus, only: [], path: 'menus', controller: 'extend_menus' do
    post 'extend', on: :collection, action: :extend_menus, as: :extend_menus
  end
  scope path: '/warehouses' do
    post 'activate', to: 'activate_warehouses#activate_warehouses', as: :activate_warehouses
  end
  match('/donations/prioritize', to: 'prioritize_donations#prioritize_donations', via: :post, as: :prioritize_donations)
  scope path: '/loans' do
    post 'hold', to: 'hold_loans#hold_loans', as: :hold_loans
  end
  resources :pickups, only: [], path: 'pickups', controller: 'summarize_pickups' do
    post 'summarize', on: :collection, action: :summarize_pickups, as: :summarize_pickups
  end
  match('/customers/pause', to: 'pause_customers#pause_customers', via: :post, as: :pause_customers)
  match('/workorders/extend', to: 'extend_workorders#extend_workorders', via: :post, as: :extend_workorders)
  resources :loans, only: [], path: 'loans', controller: 'tally_loans' do
    post 'tally', on: :collection, action: :tally_loans, as: :tally_loans
  end
  post '/periods/suspend', to: 'suspend_periods#suspend_periods', as: :suspend_periods
  match('/bids/reschedule', to: 'reschedule_bids#reschedule_bids', via: :post, as: :reschedule_bids)
  scope path: '/orders' do
    post 'rank', to: 'rank_orders#rank_orders', as: :rank_orders
  end
  match('/categories/submit', to: 'submit_categories#submit_categories', via: :post, as: :submit_categories)
  scope controller: :archive_patients, path: '/patients' do
    post 'archive', action: :archive_patients, as: :archive_patients
  end
  scope path: '/loans' do
    post 'activate', to: 'activate_loans#activate_loans', as: :activate_loans
  end
  post '/loans/activate/draft', to: 'activate_loans#store_activate_loans', as: :store_activate_loans
  match('/packages/review', to: 'review_packages#review_packages', via: :post, as: :review_packages)
  match('/rosters/tally', to: 'tally_rosters#tally_rosters', via: :post, as: :tally_rosters)
  scope path: '/partners' do
    post 'prioritize', to: 'prioritize_partners#prioritize_partners', as: :prioritize_partners
  end
  scope controller: :summarize_accounts, path: '/accounts' do
    post 'summarize', action: :summarize_accounts, as: :summarize_accounts
  end
  match('/addresses/reschedule', to: 'reschedule_addresses#reschedule_addresses', via: :post, as: :reschedule_addresses)
  post '/tenants/submit', to: 'submit_tenants#submit_tenants', as: :submit_tenants
  resources :visits, only: [], path: 'visits', controller: 'notify_visits' do
    post 'notify', on: :collection, action: :notify_visits, as: :notify_visits
  end
  scope path: '/inspections' do
    post 'transfer', to: 'transfer_inspections#transfer_inspections', as: :transfer_inspections
  end
  match('/bookings/pause', to: 'pause_bookings#pause_bookings', via: :post, as: :pause_bookings)
  scope controller: :transfer_timesheets, path: '/timesheets' do
    post 'transfer', action: :transfer_timesheets, as: :transfer_timesheets
  end
  scope path: '/rewards' do
    post 'update', to: 'update_rewards#update_rewards', as: :update_rewards
  end
  post '/rewards/update/draft', to: 'update_rewards#store_update_rewards', as: :store_update_rewards
  scope path: '/tasks' do
    post 'summarize', to: 'summarize_tasks#summarize_tasks', as: :summarize_tasks
  end
  post '/departments/assign', to: 'assign_departments#assign_departments', as: :assign_departments
  post '/prescriptions/review', to: 'review_prescriptions#review_prescriptions', as: :review_prescriptions
  scope controller: :settle_surveys, path: '/surveys' do
    post 'settle', action: :settle_surveys, as: :settle_surveys
  end
  post '/shipments/pin', to: 'pin_shipments#pin_shipments', as: :pin_shipments
  scope path: '/balances' do
    post 'summarize', to: 'summarize_balances#summarize_balances', as: :summarize_balances
  end
  post '/listings/reserve', to: 'reserve_listings#reserve_listings', as: :reserve_listings
  post '/orders/submit/*id', to: 'submit_orders#submit_orders', as: :submit_orders, format: false
  resources :claims, only: [], path: 'claims', controller: 'plan_claims' do
    post 'plan', on: :collection, action: :plan_claims, as: :plan_claims
  end
  match('/returns/publish', to: 'publish_returns#publish_returns', via: :post, as: :publish_returns)
  scope path: '/departments' do
    post 'reschedule', to: 'reschedule_departments#reschedule_departments', as: :reschedule_departments
  end
  resources :programs, only: [], path: 'programs', controller: 'restore_programs' do
    post 'restore', on: :collection, action: :restore_programs, as: :restore_programs
  end
  resources :memberships, only: [], path: 'memberships', controller: 'archive_memberships' do
    post 'archive', on: :collection, action: :archive_memberships, as: :archive_memberships
  end
  post '/installments/hold', to: 'hold_installments#hold_installments', as: :hold_installments
  post '/warehouses/estimate', to: 'estimate_warehouses#estimate_warehouses', as: :estimate_warehouses
  post '/leases/reserve', to: 'reserve_leases#reserve_leases', as: :reserve_leases
  match('/grants/review', to: 'review_grants#review_grants', via: :post, as: :review_grants)
  scope controller: :batch_surveys, path: '/surveys' do
    post 'batch', action: :batch_surveys, as: :batch_surveys
  end
  resources :devices, only: [], path: 'devices', controller: 'finalize_devices' do
    post 'finalize', on: :collection, action: :finalize_devices, as: :finalize_devices
  end
  match('/appointments/resume', to: 'resume_appointments#resume_appointments', via: :post, as: :resume_appointments)
  post '/budgets/summarize', to: 'summarize_budgets#summarize_budgets', as: :summarize_budgets
  scope path: '/clinics' do
    post 'detail', to: 'detail_clinics#detail_clinics', as: :detail_clinics
  end
  match('/lots/settle', to: 'settle_lots#settle_lots', via: :post, as: :settle_lots)
  scope path: '/proposals' do
    post 'cancel', to: 'cancel_proposals#cancel_proposals', as: :cancel_proposals
  end
  post '/projects/schedule', to: 'schedule_projects#schedule_projects', as: :schedule_projects
  match('/branches/finalize', to: 'finalize_branches#finalize_branches', via: :post, as: :finalize_branches)
  scope path: '/receipts' do
    post 'finalize', to: 'finalize_receipts#finalize_receipts', as: :finalize_receipts
  end
  post '/transfers/list', to: 'list_transfers#list_transfers', as: :list_transfers
  scope path: '/estimates' do
    post 'approve', to: 'approve_estimates#approve_estimates', as: :approve_estimates
  end
  post '/rewards/prioritize', to: 'prioritize_rewards#prioritize_rewards', as: :prioritize_rewards
  post '/memberships/pin', to: 'pin_memberships#pin_memberships', as: :pin_memberships
  resources :leads, only: [], path: 'leads', controller: 'reassign_leads' do
    post 'reassign', on: :collection, action: :reassign_leads, as: :reassign_leads
  end
  resources :fleets, only: [], path: 'fleets', controller: 'approve_fleets' do
    post 'approve', on: :collection, action: :approve_fleets, as: :approve_fleets
  end
  match('/promotions/publish', to: 'publish_promotions#publish_promotions', via: :post, as: :publish_promotions)
  post '/kits/prioritize', to: 'prioritize_kits#prioritize_kits', as: :prioritize_kits
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'hold_fulfillments' do
    post 'hold', on: :collection, action: :hold_fulfillments, as: :hold_fulfillments
  end
  resources :visits, only: [], path: 'visits', controller: 'extend_visits' do
    post 'extend', on: :collection, action: :extend_visits, as: :extend_visits
  end
  post '/deposits/summarize', to: 'summarize_deposits#summarize_deposits', as: :summarize_deposits
  resources :vendors, only: [], path: 'vendors', controller: 'reschedule_vendors' do
    post 'reschedule', on: :collection, action: :reschedule_vendors, as: :reschedule_vendors
  end
  post '/vendors/reschedule/draft', to: 'reschedule_vendors#store_reschedule_vendors', as: :store_reschedule_vendors
  post '/proposals/reconcile', to: 'reconcile_proposals#reconcile_proposals', as: :reconcile_proposals
  match('/customers/merge', to: 'merge_customers#merge_customers', via: :post, as: :merge_customers)
  resources :orders, only: [], path: 'orders', controller: 'estimate_orders' do
    post 'estimate', on: :collection, action: :estimate_orders, as: :estimate_orders
  end
  scope controller: :show_enrollments, path: '/enrollments' do
    post 'show', action: :show_enrollments, as: :show_enrollments
  end
  post '/rosters/confirm', to: 'confirm_rosters#confirm_rosters', as: :confirm_rosters
  match('/dispatches/rank', to: 'rank_dispatches#rank_dispatches', via: :post, as: :rank_dispatches)
  match('/events/resume', to: 'resume_events#resume_events', via: :post, as: :resume_events)
  resources :estimates, only: [], path: 'estimates', controller: 'cancel_estimates' do
    post 'cancel', on: :collection, action: :cancel_estimates, as: :cancel_estimates
  end
  scope path: '/products' do
    post 'reschedule', to: 'reschedule_products#reschedule_products', as: :reschedule_products
  end
  match('/warranties/update', to: 'update_warranties#update_warranties', via: :post, as: :update_warranties)
  post '/warranties/update/draft', to: 'update_warranties#store_update_warranties', as: :store_update_warranties
  match('/refunds/archive', to: 'archive_refunds#archive_refunds', via: :post, as: :archive_refunds)
  scope controller: :rank_prescriptions, path: '/prescriptions' do
    post 'rank', action: :rank_prescriptions, as: :rank_prescriptions
  end
  resources :menus, only: [], path: 'menus', controller: 'tally_menus' do
    post 'tally', on: :collection, action: :tally_menus, as: :tally_menus
  end
  resources :segments, only: [], path: 'segments', controller: 'activate_segments' do
    post 'activate', on: :collection, action: :activate_segments, as: :activate_segments
  end
  match('/articles/detail', to: 'detail_articles#detail_articles', via: :post, as: :detail_articles)
  match('/warehouses/approve', to: 'approve_warehouses#approve_warehouses', via: :post, as: :approve_warehouses)
  scope controller: :duplicate_tours, path: '/tours' do
    post 'duplicate/*id', action: :duplicate_tours, as: :duplicate_tours, format: false
  end
  match('/donations/split', to: 'split_donations#split_donations', via: :post, as: :split_donations)
  resources :forecasts, only: [], path: 'forecasts', controller: 'show_forecasts' do
    post 'show', on: :collection, action: :show_forecasts, as: :show_forecasts
  end
  scope controller: :archive_collections, path: '/collections' do
    post 'archive', action: :archive_collections, as: :archive_collections
  end
  scope path: '/subscriptions' do
    post 'hold/*id', to: 'hold_subscriptions#hold_subscriptions', as: :hold_subscriptions, format: false
  end
  scope controller: :schedule_trainings, path: '/trainings' do
    post 'schedule', action: :schedule_trainings, as: :schedule_trainings
  end
  scope controller: :pause_dispatches, path: '/dispatches' do
    post 'pause', action: :pause_dispatches, as: :pause_dispatches
  end
  post '/assets/unlock', to: 'unlock_assets#unlock_assets', as: :unlock_assets
  match('/subscriptions/submit', to: 'submit_subscriptions#submit_subscriptions', via: :post, as: :submit_subscriptions)
  scope controller: :transfer_bookings, path: '/bookings' do
    post 'transfer', action: :transfer_bookings, as: :transfer_bookings
  end
  post '/tours/confirm', to: 'confirm_tours#confirm_tours', as: :confirm_tours
  post '/orders/finalize', to: 'finalize_orders#finalize_orders', as: :finalize_orders
  post '/tenants/unlock', to: 'unlock_tenants#unlock_tenants', as: :unlock_tenants
  post '/enrollments/confirm', to: 'confirm_enrollments#confirm_enrollments', as: :confirm_enrollments
  resources :clinics, only: [], path: 'clinics', controller: 'reschedule_clinics' do
    post 'reschedule', on: :collection, action: :reschedule_clinics, as: :reschedule_clinics
  end
  scope path: '/batches' do
    post 'merge', to: 'merge_batches#merge_batches', as: :merge_batches
  end
  post '/kits/list', to: 'list_kits#list_kits', as: :list_kits
  post '/vendors/pin', to: 'pin_vendors#pin_vendors', as: :pin_vendors
  match('/events/summarize', to: 'summarize_events#summarize_events', via: :post, as: :summarize_events)
  match('/carts/archive', to: 'archive_carts#archive_carts', via: :post, as: :archive_carts)
  match('/articles/show', to: 'show_articles#show_articles', via: :post, as: :show_articles)
  resources :partners, only: [], path: 'partners', controller: 'archive_partners' do
    post 'archive', on: :collection, action: :archive_partners, as: :archive_partners
  end
  post '/events/create', to: 'create_events#create_events', as: :create_events
  post '/accounts/restore', to: 'restore_accounts#restore_accounts', as: :restore_accounts
  resources :loans, only: [], path: 'loans', controller: 'reassign_loans' do
    post 'reassign', on: :collection, action: :reassign_loans, as: :reassign_loans
  end
  post '/leases/tally', to: 'tally_leases#tally_leases', as: :tally_leases
  post '/leases/tally/draft', to: 'tally_leases#store_tally_leases', as: :store_tally_leases
  scope controller: :update_branches, path: '/branches' do
    post 'update', action: :update_branches, as: :update_branches
  end
  scope path: '/products' do
    post 'review', to: 'review_products#review_products', as: :review_products
  end
  resources :programs, only: [], path: 'programs', controller: 'publish_programs' do
    post 'publish', on: :collection, action: :publish_programs, as: :publish_programs
  end
  match('/quotes/unlock', to: 'unlock_quotes#unlock_quotes', via: :post, as: :unlock_quotes)
  scope path: '/promotions' do
    post 'tally', to: 'tally_promotions#tally_promotions', as: :tally_promotions
  end
  match('/accounts/plan', to: 'plan_accounts#plan_accounts', via: :post, as: :plan_accounts)
  scope controller: :finalize_tenants, path: '/tenants' do
    post 'finalize', action: :finalize_tenants, as: :finalize_tenants
  end
  post '/shifts/list', to: 'list_shifts#list_shifts', as: :list_shifts
  resources :units, only: [], path: 'units', controller: 'reassign_units' do
    post 'reassign/*id', on: :collection, action: :reassign_units, as: :reassign_units, format: false
  end
  scope path: '/rosters' do
    post 'pause', to: 'pause_rosters#pause_rosters', as: :pause_rosters
  end
  scope path: '/programs' do
    post 'pin', to: 'pin_programs#pin_programs', as: :pin_programs
  end
  scope controller: :update_carts, path: '/carts' do
    post 'update', action: :update_carts, as: :update_carts
  end
  match('/budgets/restore', to: 'restore_budgets#restore_budgets', via: :post, as: :restore_budgets)
  post '/allocations/split', to: 'split_allocations#split_allocations', as: :split_allocations
  post '/returns/reschedule', to: 'reschedule_returns#reschedule_returns', as: :reschedule_returns
  resources :bookings, only: [], path: 'bookings', controller: 'finalize_bookings' do
    post 'finalize', on: :collection, action: :finalize_bookings, as: :finalize_bookings
  end
  post '/proposals/merge', to: 'merge_proposals#merge_proposals', as: :merge_proposals
  scope controller: :rank_coupons, path: '/coupons' do
    post 'rank', action: :rank_coupons, as: :rank_coupons
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'restore_suppliers' do
    post 'restore', on: :collection, action: :restore_suppliers, as: :restore_suppliers
  end
  scope path: '/parcels' do
    post 'schedule', to: 'schedule_parcels#schedule_parcels', as: :schedule_parcels
  end
  match('/leads/create', to: 'create_leads#create_leads', via: :post, as: :create_leads)
  post '/batches/rate', to: 'rate_batches#rate_batches', as: :rate_batches
  resources :products, only: [], path: 'products', controller: 'confirm_products' do
    post 'confirm', on: :collection, action: :confirm_products, as: :confirm_products
  end
  post '/payments/track', to: 'track_payments#track_payments', as: :track_payments
  match('/agreements/activate', to: 'activate_agreements#activate_agreements', via: :post, as: :activate_agreements)
  post '/forecasts/rate', to: 'rate_forecasts#rate_forecasts', as: :rate_forecasts
  match('/tenants/assign', to: 'assign_tenants#assign_tenants', via: :post, as: :assign_tenants)
  resources :carts, only: [], path: 'carts', controller: 'schedule_carts' do
    post 'schedule', on: :collection, action: :schedule_carts, as: :schedule_carts
  end
  post '/memberships/unlock', to: 'unlock_memberships#unlock_memberships', as: :unlock_memberships
  post '/products/cancel', to: 'cancel_products#cancel_products', as: :cancel_products
  match('/ratings/submit', to: 'submit_ratings#submit_ratings', via: :post, as: :submit_ratings)
  scope path: '/quotes' do
    post 'tally', to: 'tally_quotes#tally_quotes', as: :tally_quotes
  end
  resources :badges, only: [], path: 'badges', controller: 'reassign_badges' do
    post 'reassign', on: :collection, action: :reassign_badges, as: :reassign_badges
  end
  post '/itineraries/split', to: 'split_itineraries#split_itineraries', as: :split_itineraries
  match('/warehouses/assign', to: 'assign_warehouses#assign_warehouses', via: :post, as: :assign_warehouses)
  match('/articles/suspend', to: 'suspend_articles#suspend_articles', via: :post, as: :suspend_articles)
  resources :reviews, only: [], path: 'reviews', controller: 'finalize_reviews' do
    post 'finalize', on: :collection, action: :finalize_reviews, as: :finalize_reviews
  end
  match('/promotions/resume', to: 'resume_promotions#resume_promotions', via: :post, as: :resume_promotions)
  post '/branches/estimate', to: 'estimate_branches#estimate_branches', as: :estimate_branches
  match('/donations/reschedule', to: 'reschedule_donations#reschedule_donations', via: :post, as: :reschedule_donations)
  resources :products, only: [], path: 'products', controller: 'detail_products' do
    post 'detail', on: :collection, action: :detail_products, as: :detail_products
  end
  post '/products/detail/draft', to: 'detail_products#store_detail_products', as: :store_detail_products
  scope controller: :batch_programs, path: '/programs' do
    post 'batch', action: :batch_programs, as: :batch_programs
  end
  resources :terms, only: [], path: 'terms', controller: 'confirm_terms' do
    post 'confirm', on: :collection, action: :confirm_terms, as: :confirm_terms
  end
  scope controller: :update_vouchers, path: '/vouchers' do
    post 'update', action: :update_vouchers, as: :update_vouchers
  end
  post '/courses/reconcile', to: 'reconcile_courses#reconcile_courses', as: :reconcile_courses
  resources :surveys, only: [], path: 'surveys', controller: 'pin_surveys' do
    post 'pin', on: :collection, action: :pin_surveys, as: :pin_surveys
  end
  post '/receipts/lock', to: 'lock_receipts#lock_receipts', as: :lock_receipts
  scope controller: :transfer_lessons, path: '/lessons' do
    post 'transfer', action: :transfer_lessons, as: :transfer_lessons
  end
  scope path: '/branches' do
    post 'list', to: 'list_branches#list_branches', as: :list_branches
  end
  resources :prescriptions, only: [], path: 'prescriptions', controller: 'submit_prescriptions' do
    post 'submit', on: :collection, action: :submit_prescriptions, as: :submit_prescriptions
  end
  resources :coupons, only: [], path: 'coupons', controller: 'transfer_coupons' do
    post 'transfer', on: :collection, action: :transfer_coupons, as: :transfer_coupons
  end
  scope path: '/accounts' do
    post 'review', to: 'review_accounts#review_accounts', as: :review_accounts
  end
  scope controller: :submit_rosters, path: '/rosters' do
    post 'submit', action: :submit_rosters, as: :submit_rosters
  end
  match('/categories/pin', to: 'pin_categories#pin_categories', via: :post, as: :pin_categories)
  scope controller: :reconcile_venues, path: '/venues' do
    post 'reconcile', action: :reconcile_venues, as: :reconcile_venues
  end
  resources :patients, only: [], path: 'patients', controller: 'tally_patients' do
    post 'tally/*id', on: :collection, action: :tally_patients, as: :tally_patients, format: false
  end
  scope path: '/lots' do
    post 'hold', to: 'hold_lots#hold_lots', as: :hold_lots
  end
  resources :quotes, only: [], path: 'quotes', controller: 'notify_quotes' do
    post 'notify', on: :collection, action: :notify_quotes, as: :notify_quotes
  end
  post '/rentals/estimate', to: 'estimate_rentals#estimate_rentals', as: :estimate_rentals
  scope path: '/rewards' do
    post 'publish', to: 'publish_rewards#publish_rewards', as: :publish_rewards
  end
  post '/bids/schedule', to: 'schedule_bids#schedule_bids', as: :schedule_bids
  scope path: '/rewards' do
    post 'extend', to: 'extend_rewards#extend_rewards', as: :extend_rewards
  end
  scope controller: :reschedule_leases, path: '/leases' do
    post 'reschedule/*id', action: :reschedule_leases, as: :reschedule_leases, format: false
  end
  match('/projects/pin', to: 'pin_projects#pin_projects', via: :post, as: :pin_projects)
  scope path: '/carts' do
    post 'unlock', to: 'unlock_carts#unlock_carts', as: :unlock_carts
  end
  scope path: '/terms' do
    post 'merge', to: 'merge_terms#merge_terms', as: :merge_terms
  end
  match('/products/finalize', to: 'finalize_products#finalize_products', via: :post, as: :finalize_products)
  resources :ratings, only: [], path: 'ratings', controller: 'schedule_ratings' do
    post 'schedule', on: :collection, action: :schedule_ratings, as: :schedule_ratings
  end
  scope controller: :cancel_addresses, path: '/addresses' do
    post 'cancel', action: :cancel_addresses, as: :cancel_addresses
  end
  scope path: '/units' do
    post 'suspend', to: 'suspend_units#suspend_units', as: :suspend_units
  end
  match('/balances/hold', to: 'hold_balances#hold_balances', via: :post, as: :hold_balances)
  resources :itineraries, only: [], path: 'itineraries', controller: 'reserve_itineraries' do
    post 'reserve', on: :collection, action: :reserve_itineraries, as: :reserve_itineraries
  end
  post '/campaigns/pin', to: 'pin_campaigns#pin_campaigns', as: :pin_campaigns
  post '/campaigns/pin/draft', to: 'pin_campaigns#store_pin_campaigns', as: :store_pin_campaigns
  scope controller: :close_workorders, path: '/workorders' do
    post 'close', action: :close_workorders, as: :close_workorders
  end
  post '/donations/plan', to: 'plan_donations#plan_donations', as: :plan_donations
  scope path: '/trips' do
    post 'review', to: 'review_trips#review_trips', as: :review_trips
  end
  scope controller: :estimate_accounts, path: '/accounts' do
    post 'estimate', action: :estimate_accounts, as: :estimate_accounts
  end
  scope controller: :update_payments, path: '/payments' do
    post 'update', action: :update_payments, as: :update_payments
  end
  post '/payments/update/draft', to: 'update_payments#store_update_payments', as: :store_update_payments
  resources :contacts, only: [], path: 'contacts', controller: 'split_contacts' do
    post 'split', on: :collection, action: :split_contacts, as: :split_contacts
  end
  resources :prices, only: [], path: 'prices', controller: 'hold_prices' do
    post 'hold', on: :collection, action: :hold_prices, as: :hold_prices
  end
  post '/receipts/split', to: 'split_receipts#split_receipts', as: :split_receipts
  post '/donations/schedule', to: 'schedule_donations#schedule_donations', as: :schedule_donations
  post '/units/batch', to: 'batch_units#batch_units', as: :batch_units
  post '/batches/schedule', to: 'schedule_batches#schedule_batches', as: :schedule_batches
  post '/deposits/reconcile', to: 'reconcile_deposits#reconcile_deposits', as: :reconcile_deposits
  scope controller: :publish_customers, path: '/customers' do
    post 'publish', action: :publish_customers, as: :publish_customers
  end
  scope controller: :approve_coupons, path: '/coupons' do
    post 'approve', action: :approve_coupons, as: :approve_coupons
  end
  scope path: '/contracts' do
    post 'submit', to: 'submit_contracts#submit_contracts', as: :submit_contracts
  end
  scope path: '/terms' do
    post 'split', to: 'split_terms#split_terms', as: :split_terms
  end
  match('/venues/lock', to: 'lock_venues#lock_venues', via: :post, as: :lock_venues)
  scope controller: :close_bids, path: '/bids' do
    post 'close', action: :close_bids, as: :close_bids
  end
  post '/workorders/notify', to: 'notify_workorders#notify_workorders', as: :notify_workorders
  resources :guests, only: [], path: 'guests', controller: 'price_guests' do
    post 'price', on: :collection, action: :price_guests, as: :price_guests
  end
  match('/facilities/extend', to: 'extend_facilities#extend_facilities', via: :post, as: :extend_facilities)
  match('/memberships/show', to: 'show_memberships#show_memberships', via: :post, as: :show_memberships)
  resources :addresses, only: [], path: 'addresses', controller: 'show_addresses' do
    post 'show', on: :collection, action: :show_addresses, as: :show_addresses
  end
  resources :leases, only: [], path: 'leases', controller: 'settle_leases' do
    post 'settle', on: :collection, action: :settle_leases, as: :settle_leases
  end
  scope controller: :rank_menus, path: '/menus' do
    post 'rank', action: :rank_menus, as: :rank_menus
  end
  match('/portfolios/create', to: 'create_portfolios#create_portfolios', via: :post, as: :create_portfolios)
  resources :carts, only: [], path: 'carts', controller: 'duplicate_carts' do
    post 'duplicate', on: :collection, action: :duplicate_carts, as: :duplicate_carts
  end
  scope path: '/positions' do
    post 'reassign', to: 'reassign_positions#reassign_positions', as: :reassign_positions
  end
  scope path: '/units' do
    post 'confirm', to: 'confirm_units#confirm_units', as: :confirm_units
  end
  scope controller: :review_workorders, path: '/workorders' do
    post 'review', action: :review_workorders, as: :review_workorders
  end
  match('/forecasts/track', to: 'track_forecasts#track_forecasts', via: :post, as: :track_forecasts)
  resources :tours, only: [], path: 'tours', controller: 'extend_tours' do
    post 'extend', on: :collection, action: :extend_tours, as: :extend_tours
  end
  match('/refunds/batch', to: 'batch_refunds#batch_refunds', via: :post, as: :batch_refunds)
  scope controller: :detail_discounts, path: '/discounts' do
    post 'detail', action: :detail_discounts, as: :detail_discounts
  end
  scope controller: :track_milestones, path: '/milestones' do
    post 'track', action: :track_milestones, as: :track_milestones
  end
  match('/workorders/plan', to: 'plan_workorders#plan_workorders', via: :post, as: :plan_workorders)
  resources :accounts, only: [], path: 'accounts', controller: 'pause_accounts' do
    post 'pause', on: :collection, action: :pause_accounts, as: :pause_accounts
  end
  match('/seasons/update', to: 'update_seasons#update_seasons', via: :post, as: :update_seasons)
  resources :locations, only: [], path: 'locations', controller: 'price_locations' do
    post 'price', on: :collection, action: :price_locations, as: :price_locations
  end
  post '/guests/lock', to: 'lock_guests#lock_guests', as: :lock_guests
  scope controller: :reassign_prescriptions, path: '/prescriptions' do
    post 'reassign', action: :reassign_prescriptions, as: :reassign_prescriptions
  end
  resources :purchases, only: [], path: 'purchases', controller: 'unlock_purchases' do
    post 'unlock', on: :collection, action: :unlock_purchases, as: :unlock_purchases
  end
  post '/benefits/reopen', to: 'reopen_benefits#reopen_benefits', as: :reopen_benefits
  post '/jobs/close', to: 'close_jobs#close_jobs', as: :close_jobs
  scope path: '/collections' do
    post 'rank', to: 'rank_collections#rank_collections', as: :rank_collections
  end
  match('/accounts/tally', to: 'tally_accounts#tally_accounts', via: :post, as: :tally_accounts)
  post '/accounts/tally/draft', to: 'tally_accounts#store_tally_accounts', as: :store_tally_accounts
  match('/registrations/track', to: 'track_registrations#track_registrations', via: :post, as: :track_registrations)
  resources :refunds, only: [], path: 'refunds', controller: 'estimate_refunds' do
    post 'estimate', on: :collection, action: :estimate_refunds, as: :estimate_refunds
  end
  post '/rentals/publish', to: 'publish_rentals#publish_rentals', as: :publish_rentals
  match('/vehicles/detail', to: 'detail_vehicles#detail_vehicles', via: :post, as: :detail_vehicles)
  match('/carriers/tally', to: 'tally_carriers#tally_carriers', via: :post, as: :tally_carriers)
  scope path: '/menus' do
    post 'reserve', to: 'reserve_menus#reserve_menus', as: :reserve_menus
  end
  post '/carriers/unlock', to: 'unlock_carriers#unlock_carriers', as: :unlock_carriers
  scope controller: :tally_projects, path: '/projects' do
    post 'tally', action: :tally_projects, as: :tally_projects
  end
  match('/accounts/extend/*id', to: 'extend_accounts#extend_accounts', via: :post, as: :extend_accounts, format: false)
  post '/vehicles/estimate', to: 'estimate_vehicles#estimate_vehicles', as: :estimate_vehicles
  scope controller: :hold_plans, path: '/plans' do
    post 'hold', action: :hold_plans, as: :hold_plans
  end
  scope controller: :price_badges, path: '/badges' do
    post 'price', action: :price_badges, as: :price_badges
  end
  resources :stores, only: [], path: 'stores', controller: 'track_stores' do
    post 'track', on: :collection, action: :track_stores, as: :track_stores
  end
  match('/carts/show', to: 'show_carts#show_carts', via: :post, as: :show_carts)
  post '/receipts/duplicate', to: 'duplicate_receipts#duplicate_receipts', as: :duplicate_receipts
  scope controller: :reassign_timesheets, path: '/timesheets' do
    post 'reassign', action: :reassign_timesheets, as: :reassign_timesheets
  end
  post '/facilities/confirm', to: 'confirm_facilities#confirm_facilities', as: :confirm_facilities
  match('/products/merge', to: 'merge_products#merge_products', via: :post, as: :merge_products)
  scope controller: :publish_teams, path: '/teams' do
    post 'publish', action: :publish_teams, as: :publish_teams
  end
  scope path: '/positions' do
    post 'settle', to: 'settle_positions#settle_positions', as: :settle_positions
  end
  scope controller: :lock_partners, path: '/partners' do
    post 'lock', action: :lock_partners, as: :lock_partners
  end
  scope path: '/facilities' do
    post 'finalize/*id', to: 'finalize_facilities#finalize_facilities', as: :finalize_facilities, format: false
  end
  scope path: '/receipts' do
    post 'notify', to: 'notify_receipts#notify_receipts', as: :notify_receipts
  end
  scope path: '/memberships' do
    post 'reschedule', to: 'reschedule_memberships#reschedule_memberships', as: :reschedule_memberships
  end
  scope controller: :batch_campaigns, path: '/campaigns' do
    post 'batch', action: :batch_campaigns, as: :batch_campaigns
  end
  match('/positions/prioritize', to: 'prioritize_positions#prioritize_positions', via: :post, as: :prioritize_positions)
  scope controller: :prioritize_tasks, path: '/tasks' do
    post 'prioritize', action: :prioritize_tasks, as: :prioritize_tasks
  end
  match('/carts/prioritize', to: 'prioritize_carts#prioritize_carts', via: :post, as: :prioritize_carts)
  resources :agreements, only: [], path: 'agreements', controller: 'reopen_agreements' do
    post 'reopen', on: :collection, action: :reopen_agreements, as: :reopen_agreements
  end
  scope controller: :create_surveys, path: '/surveys' do
    post 'create', action: :create_surveys, as: :create_surveys
  end
  resources :articles, only: [], path: 'articles', controller: 'schedule_articles' do
    post 'schedule', on: :collection, action: :schedule_articles, as: :schedule_articles
  end
  match('/ratings/reschedule', to: 'reschedule_ratings#reschedule_ratings', via: :post, as: :reschedule_ratings)
  post '/jobs/finalize', to: 'finalize_jobs#finalize_jobs', as: :finalize_jobs
  post '/jobs/finalize/draft', to: 'finalize_jobs#store_finalize_jobs', as: :store_finalize_jobs
  post '/appointments/transfer', to: 'transfer_appointments#transfer_appointments', as: :transfer_appointments
  post '/registrations/settle', to: 'settle_registrations#settle_registrations', as: :settle_registrations
  post '/registrations/settle/draft', to: 'settle_registrations#store_settle_registrations', as: :store_settle_registrations
  match('/payments/approve', to: 'approve_payments#approve_payments', via: :post, as: :approve_payments)
  resources :enrollments, only: [], path: 'enrollments', controller: 'estimate_enrollments' do
    post 'estimate', on: :collection, action: :estimate_enrollments, as: :estimate_enrollments
  end
  post '/bids/notify', to: 'notify_bids#notify_bids', as: :notify_bids
  scope path: '/bids' do
    post 'reserve', to: 'reserve_bids#reserve_bids', as: :reserve_bids
  end
  match('/carts/approve', to: 'approve_carts#approve_carts', via: :post, as: :approve_carts)
  match('/balances/plan', to: 'plan_balances#plan_balances', via: :post, as: :plan_balances)
  post '/forecasts/close', to: 'close_forecasts#close_forecasts', as: :close_forecasts
  scope controller: :plan_rosters, path: '/rosters' do
    post 'plan', action: :plan_rosters, as: :plan_rosters
  end
  resources :budgets, only: [], path: 'budgets', controller: 'reserve_budgets' do
    post 'reserve', on: :collection, action: :reserve_budgets, as: :reserve_budgets
  end
  post '/installments/activate', to: 'activate_installments#activate_installments', as: :activate_installments
  post '/estimates/extend', to: 'extend_estimates#extend_estimates', as: :extend_estimates
  post '/itineraries/tally', to: 'tally_itineraries#tally_itineraries', as: :tally_itineraries
  post '/carts/rank', to: 'rank_carts#rank_carts', as: :rank_carts
  resources :quotes, only: [], path: 'quotes', controller: 'duplicate_quotes' do
    post 'duplicate', on: :collection, action: :duplicate_quotes, as: :duplicate_quotes
  end
  resources :addresses, only: [], path: 'addresses', controller: 'activate_addresses' do
    post 'activate', on: :collection, action: :activate_addresses, as: :activate_addresses
  end
  post '/inspections/tally', to: 'tally_inspections#tally_inspections', as: :tally_inspections
  scope controller: :notify_agreements, path: '/agreements' do
    post 'notify/*id', action: :notify_agreements, as: :notify_agreements, format: false
  end
  scope path: '/warehouses' do
    post 'restore', to: 'restore_warehouses#restore_warehouses', as: :restore_warehouses
  end
  resources :itineraries, only: [], path: 'itineraries', controller: 'plan_itineraries' do
    post 'plan', on: :collection, action: :plan_itineraries, as: :plan_itineraries
  end
  resources :tours, only: [], path: 'tours', controller: 'schedule_tours' do
    post 'schedule', on: :collection, action: :schedule_tours, as: :schedule_tours
  end
  scope controller: :plan_tickets, path: '/tickets' do
    post 'plan', action: :plan_tickets, as: :plan_tickets
  end
  match('/batches/update', to: 'update_batches#update_batches', via: :post, as: :update_batches)
  match('/badges/unlock', to: 'unlock_badges#unlock_badges', via: :post, as: :unlock_badges)
  match('/customers/reserve', to: 'reserve_customers#reserve_customers', via: :post, as: :reserve_customers)
  match('/dispatches/unlock', to: 'unlock_dispatches#unlock_dispatches', via: :post, as: :unlock_dispatches)
  resources :tours, only: [], path: 'tours', controller: 'activate_tours' do
    post 'activate', on: :collection, action: :activate_tours, as: :activate_tours
  end
  post '/dispatches/finalize', to: 'finalize_dispatches#finalize_dispatches', as: :finalize_dispatches
  resources :allocations, only: [], path: 'allocations', controller: 'reconcile_allocations' do
    post 'reconcile', on: :collection, action: :reconcile_allocations, as: :reconcile_allocations
  end
  match('/addresses/summarize', to: 'summarize_addresses#summarize_addresses', via: :post, as: :summarize_addresses)
  post '/budgets/archive', to: 'archive_budgets#archive_budgets', as: :archive_budgets
  match('/rosters/settle', to: 'settle_rosters#settle_rosters', via: :post, as: :settle_rosters)
  resources :transfers, only: [], path: 'transfers', controller: 'tally_transfers' do
    post 'tally/*id', on: :collection, action: :tally_transfers, as: :tally_transfers, format: false
  end
  post '/pledges/detail', to: 'detail_pledges#detail_pledges', as: :detail_pledges
  scope controller: :list_projects, path: '/projects' do
    post 'list/*id', action: :list_projects, as: :list_projects, format: false
  end
  match('/vouchers/detail', to: 'detail_vouchers#detail_vouchers', via: :post, as: :detail_vouchers)
  scope controller: :split_bookings, path: '/bookings' do
    post 'split', action: :split_bookings, as: :split_bookings
  end
  post '/categories/rank', to: 'rank_categories#rank_categories', as: :rank_categories
  match('/inspections/split', to: 'split_inspections#split_inspections', via: :post, as: :split_inspections)
  post '/branches/confirm', to: 'confirm_branches#confirm_branches', as: :confirm_branches
  scope controller: :unlock_channels, path: '/channels' do
    post 'unlock/*id', action: :unlock_channels, as: :unlock_channels, format: false
  end
  scope controller: :submit_periods, path: '/periods' do
    post 'submit', action: :submit_periods, as: :submit_periods
  end
  scope path: '/warehouses' do
    post 'track', to: 'track_warehouses#track_warehouses', as: :track_warehouses
  end
  match('/lessons/archive', to: 'archive_lessons#archive_lessons', via: :post, as: :archive_lessons)
  scope controller: :reassign_locations, path: '/locations' do
    post 'reassign', action: :reassign_locations, as: :reassign_locations
  end
  post '/allocations/create', to: 'create_allocations#create_allocations', as: :create_allocations
  resources :parcels, only: [], path: 'parcels', controller: 'reserve_parcels' do
    post 'reserve', on: :collection, action: :reserve_parcels, as: :reserve_parcels
  end
  match('/partners/reconcile', to: 'reconcile_partners#reconcile_partners', via: :post, as: :reconcile_partners)
  scope controller: :resume_addresses, path: '/addresses' do
    post 'resume', action: :resume_addresses, as: :resume_addresses
  end
  resources :teams, only: [], path: 'teams', controller: 'lock_teams' do
    post 'lock', on: :collection, action: :lock_teams, as: :lock_teams
  end
  resources :budgets, only: [], path: 'budgets', controller: 'reassign_budgets' do
    post 'reassign', on: :collection, action: :reassign_budgets, as: :reassign_budgets
  end
  post '/budgets/reassign/draft', to: 'reassign_budgets#store_reassign_budgets', as: :store_reassign_budgets
  post '/branches/unlock', to: 'unlock_branches#unlock_branches', as: :unlock_branches
  post '/coupons/archive', to: 'archive_coupons#archive_coupons', as: :archive_coupons
  post '/milestones/restore', to: 'restore_milestones#restore_milestones', as: :restore_milestones
  match('/portfolios/price', to: 'price_portfolios#price_portfolios', via: :post, as: :price_portfolios)
  post '/tasks/publish', to: 'publish_tasks#publish_tasks', as: :publish_tasks
  resources :itineraries, only: [], path: 'itineraries', controller: 'cancel_itineraries' do
    post 'cancel', on: :collection, action: :cancel_itineraries, as: :cancel_itineraries
  end
  match('/deliveries/rank', to: 'rank_deliveries#rank_deliveries', via: :post, as: :rank_deliveries)
  scope controller: :prioritize_addresses, path: '/addresses' do
    post 'prioritize', action: :prioritize_addresses, as: :prioritize_addresses
  end
  scope controller: :hold_carriers, path: '/carriers' do
    post 'hold', action: :hold_carriers, as: :hold_carriers
  end
  scope controller: :lock_prescriptions, path: '/prescriptions' do
    post 'lock', action: :lock_prescriptions, as: :lock_prescriptions
  end
  scope controller: :close_deposits, path: '/deposits' do
    post 'close', action: :close_deposits, as: :close_deposits
  end
  match('/returns/show', to: 'show_returns#show_returns', via: :post, as: :show_returns)
  match('/periods/assign', to: 'assign_periods#assign_periods', via: :post, as: :assign_periods)
  post '/budgets/rate', to: 'rate_budgets#rate_budgets', as: :rate_budgets
  resources :agreements, only: [], path: 'agreements', controller: 'reserve_agreements' do
    post 'reserve', on: :collection, action: :reserve_agreements, as: :reserve_agreements
  end
  post '/reservations/detail', to: 'detail_reservations#detail_reservations', as: :detail_reservations
  match('/bookings/extend', to: 'extend_bookings#extend_bookings', via: :post, as: :extend_bookings)
  resources :events, only: [], path: 'events', controller: 'confirm_events' do
    post 'confirm', on: :collection, action: :confirm_events, as: :confirm_events
  end
  post '/courses/confirm', to: 'confirm_courses#confirm_courses', as: :confirm_courses
  post '/tours/reopen', to: 'reopen_tours#reopen_tours', as: :reopen_tours
  match('/periods/hold', to: 'hold_periods#hold_periods', via: :post, as: :hold_periods)
  match('/channels/resume/*id', to: 'resume_channels#resume_channels', via: :post, as: :resume_channels, format: false)
  resources :guests, only: [], path: 'guests', controller: 'review_guests' do
    post 'review', on: :collection, action: :review_guests, as: :review_guests
  end
  post '/discounts/extend', to: 'extend_discounts#extend_discounts', as: :extend_discounts
  resources :stores, only: [], path: 'stores', controller: 'hold_stores' do
    post 'hold', on: :collection, action: :hold_stores, as: :hold_stores
  end
  post '/refunds/approve', to: 'approve_refunds#approve_refunds', as: :approve_refunds
  scope controller: :track_appointments, path: '/appointments' do
    post 'track', action: :track_appointments, as: :track_appointments
  end
  post '/tickets/activate', to: 'activate_tickets#activate_tickets', as: :activate_tickets
  post '/lots/pin', to: 'pin_lots#pin_lots', as: :pin_lots
  scope controller: :merge_donations, path: '/donations' do
    post 'merge', action: :merge_donations, as: :merge_donations
  end
  match('/milestones/lock', to: 'lock_milestones#lock_milestones', via: :post, as: :lock_milestones)
  resources :tours, only: [], path: 'tours', controller: 'archive_tours' do
    post 'archive', on: :collection, action: :archive_tours, as: :archive_tours
  end
  post '/transfers/notify', to: 'notify_transfers#notify_transfers', as: :notify_transfers
  scope controller: :approve_trips, path: '/trips' do
    post 'approve', action: :approve_trips, as: :approve_trips
  end
  resources :deliveries, only: [], path: 'deliveries', controller: 'list_deliveries' do
    post 'list', on: :collection, action: :list_deliveries, as: :list_deliveries
  end
  match('/patients/notify', to: 'notify_patients#notify_patients', via: :post, as: :notify_patients)
  match('/assets/submit', to: 'submit_assets#submit_assets', via: :post, as: :submit_assets)
  post '/loans/update', to: 'update_loans#update_loans', as: :update_loans
  resources :seasons, only: [], path: 'seasons', controller: 'pin_seasons' do
    post 'pin', on: :collection, action: :pin_seasons, as: :pin_seasons
  end
  scope path: '/inspections' do
    post 'show/*id', to: 'show_inspections#show_inspections', as: :show_inspections, format: false
  end
  scope controller: :transfer_campaigns, path: '/campaigns' do
    post 'transfer', action: :transfer_campaigns, as: :transfer_campaigns
  end
  match('/orders/plan', to: 'plan_orders#plan_orders', via: :post, as: :plan_orders)
  resources :pledges, only: [], path: 'pledges', controller: 'rank_pledges' do
    post 'rank', on: :collection, action: :rank_pledges, as: :rank_pledges
  end
  scope controller: :plan_budgets, path: '/budgets' do
    post 'plan', action: :plan_budgets, as: :plan_budgets
  end
  resources :programs, only: [], path: 'programs', controller: 'estimate_programs' do
    post 'estimate', on: :collection, action: :estimate_programs, as: :estimate_programs
  end
  scope controller: :split_ratings, path: '/ratings' do
    post 'split', action: :split_ratings, as: :split_ratings
  end
  resources :listings, only: [], path: 'listings', controller: 'assign_listings' do
    post 'assign', on: :collection, action: :assign_listings, as: :assign_listings
  end
  scope path: '/milestones' do
    post 'settle', to: 'settle_milestones#settle_milestones', as: :settle_milestones
  end
  post '/kits/pin', to: 'pin_kits#pin_kits', as: :pin_kits
  post '/plans/suspend', to: 'suspend_plans#suspend_plans', as: :suspend_plans
  post '/plans/suspend/draft', to: 'suspend_plans#store_suspend_plans', as: :store_suspend_plans
  post '/teams/close', to: 'close_teams#close_teams', as: :close_teams
  match('/coupons/create', to: 'create_coupons#create_coupons', via: :post, as: :create_coupons)
  post '/devices/cancel', to: 'cancel_devices#cancel_devices', as: :cancel_devices
  match('/portfolios/update', to: 'update_portfolios#update_portfolios', via: :post, as: :update_portfolios)
  scope controller: :resume_partners, path: '/partners' do
    post 'resume', action: :resume_partners, as: :resume_partners
  end
  scope path: '/vendors' do
    post 'hold', to: 'hold_vendors#hold_vendors', as: :hold_vendors
  end
  post '/periods/plan', to: 'plan_periods#plan_periods', as: :plan_periods
  scope controller: :tally_seasons, path: '/seasons' do
    post 'tally', action: :tally_seasons, as: :tally_seasons
  end
  post '/discounts/lock', to: 'lock_discounts#lock_discounts', as: :lock_discounts
  resources :contracts, only: [], path: 'contracts', controller: 'finalize_contracts' do
    post 'finalize', on: :collection, action: :finalize_contracts, as: :finalize_contracts
  end
  resources :units, only: [], path: 'units', controller: 'merge_units' do
    post 'merge', on: :collection, action: :merge_units, as: :merge_units
  end
  post '/units/merge/draft', to: 'merge_units#store_merge_units', as: :store_merge_units
  scope path: '/packages' do
    post 'hold', to: 'hold_packages#hold_packages', as: :hold_packages
  end
  resources :stores, only: [], path: 'stores', controller: 'archive_stores' do
    post 'archive', on: :collection, action: :archive_stores, as: :archive_stores
  end
  resources :units, only: [], path: 'units', controller: 'price_units' do
    post 'price', on: :collection, action: :price_units, as: :price_units
  end
  scope path: '/teams' do
    post 'reserve', to: 'reserve_teams#reserve_teams', as: :reserve_teams
  end
  resources :contracts, only: [], path: 'contracts', controller: 'reschedule_contracts' do
    post 'reschedule', on: :collection, action: :reschedule_contracts, as: :reschedule_contracts
  end
  match('/facilities/notify', to: 'notify_facilities#notify_facilities', via: :post, as: :notify_facilities)
  scope path: '/tasks' do
    post 'assign/*id', to: 'assign_tasks#assign_tasks', as: :assign_tasks, format: false
  end
  resources :lots, only: [], path: 'lots', controller: 'rank_lots' do
    post 'rank', on: :collection, action: :rank_lots, as: :rank_lots
  end
  match('/facilities/settle', to: 'settle_facilities#settle_facilities', via: :post, as: :settle_facilities)
  resources :rentals, only: [], path: 'rentals', controller: 'reassign_rentals' do
    post 'reassign', on: :collection, action: :reassign_rentals, as: :reassign_rentals
  end
  resources :badges, only: [], path: 'badges', controller: 'merge_badges' do
    post 'merge', on: :collection, action: :merge_badges, as: :merge_badges
  end
  post '/discounts/merge', to: 'merge_discounts#merge_discounts', as: :merge_discounts
  post '/vouchers/restore', to: 'restore_vouchers#restore_vouchers', as: :restore_vouchers
  post '/programs/duplicate', to: 'duplicate_programs#duplicate_programs', as: :duplicate_programs
  scope controller: :rate_estimates, path: '/estimates' do
    post 'rate', action: :rate_estimates, as: :rate_estimates
  end
  match('/tours/track', to: 'track_tours#track_tours', via: :post, as: :track_tours)
  post '/milestones/notify', to: 'notify_milestones#notify_milestones', as: :notify_milestones
  post '/refunds/rank', to: 'rank_refunds#rank_refunds', as: :rank_refunds
  post '/patients/schedule', to: 'schedule_patients#schedule_patients', as: :schedule_patients
  scope path: '/tickets' do
    post 'resume', to: 'resume_tickets#resume_tickets', as: :resume_tickets
  end
  scope path: '/reservations' do
    post 'show', to: 'show_reservations#show_reservations', as: :show_reservations
  end
  scope controller: :detail_claims, path: '/claims' do
    post 'detail', action: :detail_claims, as: :detail_claims
  end
  post '/patients/rank', to: 'rank_patients#rank_patients', as: :rank_patients
  scope controller: :reassign_surveys, path: '/surveys' do
    post 'reassign', action: :reassign_surveys, as: :reassign_surveys
  end
  match('/programs/extend', to: 'extend_programs#extend_programs', via: :post, as: :extend_programs)
  scope controller: :duplicate_parcels, path: '/parcels' do
    post 'duplicate', action: :duplicate_parcels, as: :duplicate_parcels
  end
  scope controller: :update_shifts, path: '/shifts' do
    post 'update', action: :update_shifts, as: :update_shifts
  end
  post '/installments/notify', to: 'notify_installments#notify_installments', as: :notify_installments
  scope path: '/guests' do
    post 'cancel', to: 'cancel_guests#cancel_guests', as: :cancel_guests
  end
  post '/reviews/schedule', to: 'schedule_reviews#schedule_reviews', as: :schedule_reviews
  match('/payouts/finalize', to: 'finalize_payouts#finalize_payouts', via: :post, as: :finalize_payouts)
  post '/payouts/finalize/draft', to: 'finalize_payouts#store_finalize_payouts', as: :store_finalize_payouts
  scope controller: :reserve_tickets, path: '/tickets' do
    post 'reserve', action: :reserve_tickets, as: :reserve_tickets
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'split_enrollments' do
    post 'split', on: :collection, action: :split_enrollments, as: :split_enrollments
  end
  post '/reservations/extend', to: 'extend_reservations#extend_reservations', as: :extend_reservations
  post '/units/activate', to: 'activate_units#activate_units', as: :activate_units
  match('/units/restore', to: 'restore_units#restore_units', via: :post, as: :restore_units)
  post '/warranties/rank', to: 'rank_warranties#rank_warranties', as: :rank_warranties
  match('/clinics/list', to: 'list_clinics#list_clinics', via: :post, as: :list_clinics)
  scope controller: :schedule_events, path: '/events' do
    post 'schedule', action: :schedule_events, as: :schedule_events
  end
  post '/allocations/cancel', to: 'cancel_allocations#cancel_allocations', as: :cancel_allocations
  match('/suppliers/approve', to: 'approve_suppliers#approve_suppliers', via: :post, as: :approve_suppliers)
  scope path: '/pledges' do
    post 'split', to: 'split_pledges#split_pledges', as: :split_pledges
  end
  scope controller: :prioritize_claims, path: '/claims' do
    post 'prioritize', action: :prioritize_claims, as: :prioritize_claims
  end
  match('/wishlists/schedule', to: 'schedule_wishlists#schedule_wishlists', via: :post, as: :schedule_wishlists)
  match('/guests/update', to: 'update_guests#update_guests', via: :post, as: :update_guests)
  post '/claims/rank', to: 'rank_claims#rank_claims', as: :rank_claims
  post '/itineraries/detail', to: 'detail_itineraries#detail_itineraries', as: :detail_itineraries
  scope controller: :unlock_shifts, path: '/shifts' do
    post 'unlock', action: :unlock_shifts, as: :unlock_shifts
  end
  post '/workorders/duplicate', to: 'duplicate_workorders#duplicate_workorders', as: :duplicate_workorders
  post '/workorders/duplicate/draft', to: 'duplicate_workorders#store_duplicate_workorders', as: :store_duplicate_workorders
  scope controller: :unlock_leases, path: '/leases' do
    post 'unlock', action: :unlock_leases, as: :unlock_leases
  end
  scope controller: :reassign_periods, path: '/periods' do
    post 'reassign', action: :reassign_periods, as: :reassign_periods
  end
  resources :deposits, only: [], path: 'deposits', controller: 'review_deposits' do
    post 'review', on: :collection, action: :review_deposits, as: :review_deposits
  end
  match('/deliveries/lock', to: 'lock_deliveries#lock_deliveries', via: :post, as: :lock_deliveries)
  match('/branches/settle', to: 'settle_branches#settle_branches', via: :post, as: :settle_branches)
  post '/allocations/reassign', to: 'reassign_allocations#reassign_allocations', as: :reassign_allocations
  match('/warranties/track', to: 'track_warranties#track_warranties', via: :post, as: :track_warranties)
  scope path: '/terms' do
    post 'pin', to: 'pin_terms#pin_terms', as: :pin_terms
  end
  scope controller: :rate_balances, path: '/balances' do
    post 'rate', action: :rate_balances, as: :rate_balances
  end
  scope path: '/locations' do
    post 'update', to: 'update_locations#update_locations', as: :update_locations
  end
  resources :channels, only: [], path: 'channels', controller: 'duplicate_channels' do
    post 'duplicate', on: :collection, action: :duplicate_channels, as: :duplicate_channels
  end
  resources :events, only: [], path: 'events', controller: 'assign_events' do
    post 'assign', on: :collection, action: :assign_events, as: :assign_events
  end
  post '/itineraries/price', to: 'price_itineraries#price_itineraries', as: :price_itineraries
  scope controller: :confirm_lots, path: '/lots' do
    post 'confirm', action: :confirm_lots, as: :confirm_lots
  end
  scope path: '/fulfillments' do
    post 'reconcile', to: 'reconcile_fulfillments#reconcile_fulfillments', as: :reconcile_fulfillments
  end
  scope path: '/batches' do
    post 'transfer', to: 'transfer_batches#transfer_batches', as: :transfer_batches
  end
  scope path: '/inspections' do
    post 'create', to: 'create_inspections#create_inspections', as: :create_inspections
  end
  post '/channels/archive', to: 'archive_channels#archive_channels', as: :archive_channels
  post '/surveys/prioritize', to: 'prioritize_surveys#prioritize_surveys', as: :prioritize_surveys
  match('/fleets/notify', to: 'notify_fleets#notify_fleets', via: :post, as: :notify_fleets)
  match('/claims/show', to: 'show_claims#show_claims', via: :post, as: :show_claims)
  match('/seasons/split', to: 'split_seasons#split_seasons', via: :post, as: :split_seasons)
  resources :tasks, only: [], path: 'tasks', controller: 'tally_tasks' do
    post 'tally/*id', on: :collection, action: :tally_tasks, as: :tally_tasks, format: false
  end
  post '/clinics/close', to: 'close_clinics#close_clinics', as: :close_clinics
  match('/stores/price', to: 'price_stores#price_stores', via: :post, as: :price_stores)
  post '/stores/price/draft', to: 'price_stores#store_price_stores', as: :store_price_stores
  resources :promotions, only: [], path: 'promotions', controller: 'rank_promotions' do
    post 'rank', on: :collection, action: :rank_promotions, as: :rank_promotions
  end
  scope controller: :reconcile_jobs, path: '/jobs' do
    post 'reconcile', action: :reconcile_jobs, as: :reconcile_jobs
  end
  scope controller: :hold_rosters, path: '/rosters' do
    post 'hold', action: :hold_rosters, as: :hold_rosters
  end
  resources :enrollments, only: [], path: 'enrollments', controller: 'merge_enrollments' do
    post 'merge', on: :collection, action: :merge_enrollments, as: :merge_enrollments
  end
  post '/partners/price', to: 'price_partners#price_partners', as: :price_partners
  scope path: '/tickets' do
    post 'tally', to: 'tally_tickets#tally_tickets', as: :tally_tickets
  end
  match('/contracts/reconcile', to: 'reconcile_contracts#reconcile_contracts', via: :post, as: :reconcile_contracts)
  scope controller: :pin_reservations, path: '/reservations' do
    post 'pin', action: :pin_reservations, as: :pin_reservations
  end
  post '/reservations/pin/draft', to: 'pin_reservations#store_pin_reservations', as: :store_pin_reservations
  resources :pickups, only: [], path: 'pickups', controller: 'extend_pickups' do
    post 'extend', on: :collection, action: :extend_pickups, as: :extend_pickups
  end
  match('/expenses/update', to: 'update_expenses#update_expenses', via: :post, as: :update_expenses)
  post '/courses/notify', to: 'notify_courses#notify_courses', as: :notify_courses
  post '/courses/notify/draft', to: 'notify_courses#store_notify_courses', as: :store_notify_courses
  match('/vouchers/merge', to: 'merge_vouchers#merge_vouchers', via: :post, as: :merge_vouchers)
  post '/contacts/pause', to: 'pause_contacts#pause_contacts', as: :pause_contacts
  post '/plans/unlock', to: 'unlock_plans#unlock_plans', as: :unlock_plans
  post '/assets/estimate', to: 'estimate_assets#estimate_assets', as: :estimate_assets
  scope path: '/collections' do
    post 'split', to: 'split_collections#split_collections', as: :split_collections
  end
  post '/timesheets/price', to: 'price_timesheets#price_timesheets', as: :price_timesheets
  match('/events/list', to: 'list_events#list_events', via: :post, as: :list_events)
  resources :shifts, only: [], path: 'shifts', controller: 'batch_shifts' do
    post 'batch', on: :collection, action: :batch_shifts, as: :batch_shifts
  end
  post '/pledges/reschedule', to: 'reschedule_pledges#reschedule_pledges', as: :reschedule_pledges
  scope controller: :publish_periods, path: '/periods' do
    post 'publish', action: :publish_periods, as: :publish_periods
  end
  match('/categories/hold', to: 'hold_categories#hold_categories', via: :post, as: :hold_categories)
  post '/fleets/publish', to: 'publish_fleets#publish_fleets', as: :publish_fleets
  resources :assets, only: [], path: 'assets', controller: 'prioritize_assets' do
    post 'prioritize', on: :collection, action: :prioritize_assets, as: :prioritize_assets
  end
  post '/bookings/confirm', to: 'confirm_bookings#confirm_bookings', as: :confirm_bookings
  scope path: '/appointments' do
    post 'approve', to: 'approve_appointments#approve_appointments', as: :approve_appointments
  end
  match('/subscriptions/price', to: 'price_subscriptions#price_subscriptions', via: :post, as: :price_subscriptions)
  resources :prices, only: [], path: 'prices', controller: 'reopen_prices' do
    post 'reopen', on: :collection, action: :reopen_prices, as: :reopen_prices
  end
  scope controller: :schedule_appointments, path: '/appointments' do
    post 'schedule', action: :schedule_appointments, as: :schedule_appointments
  end
  resources :receipts, only: [], path: 'receipts', controller: 'reopen_receipts' do
    post 'reopen', on: :collection, action: :reopen_receipts, as: :reopen_receipts
  end
  post '/leads/split', to: 'split_leads#split_leads', as: :split_leads
  post '/channels/lock', to: 'lock_channels#lock_channels', as: :lock_channels
  post '/donations/hold', to: 'hold_donations#hold_donations', as: :hold_donations
  post '/purchases/approve', to: 'approve_purchases#approve_purchases', as: :approve_purchases
  match('/pickups/reserve', to: 'reserve_pickups#reserve_pickups', via: :post, as: :reserve_pickups)
  resources :promotions, only: [], path: 'promotions', controller: 'transfer_promotions' do
    post 'transfer', on: :collection, action: :transfer_promotions, as: :transfer_promotions
  end
  match('/reservations/restore', to: 'restore_reservations#restore_reservations', via: :post, as: :restore_reservations)
  scope path: '/fleets' do
    post 'settle', to: 'settle_fleets#settle_fleets', as: :settle_fleets
  end
  scope path: '/coupons' do
    post 'extend', to: 'extend_coupons#extend_coupons', as: :extend_coupons
  end
  scope path: '/fulfillments' do
    post 'rank', to: 'rank_fulfillments#rank_fulfillments', as: :rank_fulfillments
  end
  post '/registrations/rate', to: 'rate_registrations#rate_registrations', as: :rate_registrations
  resources :portfolios, only: [], path: 'portfolios', controller: 'rate_portfolios' do
    post 'rate', on: :collection, action: :rate_portfolios, as: :rate_portfolios
  end
  resources :seasons, only: [], path: 'seasons', controller: 'summarize_seasons' do
    post 'summarize', on: :collection, action: :summarize_seasons, as: :summarize_seasons
  end
  scope path: '/addresses' do
    post 'price', to: 'price_addresses#price_addresses', as: :price_addresses
  end
  resources :locations, only: [], path: 'locations', controller: 'lock_locations' do
    post 'lock', on: :collection, action: :lock_locations, as: :lock_locations
  end
  post '/locations/lock/draft', to: 'lock_locations#store_lock_locations', as: :store_lock_locations
  scope controller: :hold_fleets, path: '/fleets' do
    post 'hold', action: :hold_fleets, as: :hold_fleets
  end
  post '/badges/submit', to: 'submit_badges#submit_badges', as: :submit_badges
  scope controller: :cancel_stores, path: '/stores' do
    post 'cancel', action: :cancel_stores, as: :cancel_stores
  end
  match('/fleets/split', to: 'split_fleets#split_fleets', via: :post, as: :split_fleets)
  match('/enrollments/hold', to: 'hold_enrollments#hold_enrollments', via: :post, as: :hold_enrollments)
  scope controller: :schedule_allocations, path: '/allocations' do
    post 'schedule', action: :schedule_allocations, as: :schedule_allocations
  end
  scope controller: :activate_payments, path: '/payments' do
    post 'activate/*id', action: :activate_payments, as: :activate_payments, format: false
  end
  post '/departments/show', to: 'show_departments#show_departments', as: :show_departments
  post '/balances/activate', to: 'activate_balances#activate_balances', as: :activate_balances
  post '/balances/activate/draft', to: 'activate_balances#store_activate_balances', as: :store_activate_balances
  scope controller: :assign_loans, path: '/loans' do
    post 'assign/*id', action: :assign_loans, as: :assign_loans, format: false
  end
  scope controller: :cancel_periods, path: '/periods' do
    post 'cancel', action: :cancel_periods, as: :cancel_periods
  end
  post '/campaigns/finalize', to: 'finalize_campaigns#finalize_campaigns', as: :finalize_campaigns
  resources :venues, only: [], path: 'venues', controller: 'schedule_venues' do
    post 'schedule', on: :collection, action: :schedule_venues, as: :schedule_venues
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'estimate_dispatches' do
    post 'estimate', on: :collection, action: :estimate_dispatches, as: :estimate_dispatches
  end
  match('/locations/finalize', to: 'finalize_locations#finalize_locations', via: :post, as: :finalize_locations)
  post '/seasons/reopen', to: 'reopen_seasons#reopen_seasons', as: :reopen_seasons
  match('/invoices/reconcile', to: 'reconcile_invoices#reconcile_invoices', via: :post, as: :reconcile_invoices)
  scope controller: :detail_returns, path: '/returns' do
    post 'detail', action: :detail_returns, as: :detail_returns
  end
  resources :tenants, only: [], path: 'tenants', controller: 'reconcile_tenants' do
    post 'reconcile', on: :collection, action: :reconcile_tenants, as: :reconcile_tenants
  end
  scope path: '/coupons' do
    post 'hold', to: 'hold_coupons#hold_coupons', as: :hold_coupons
  end
  match('/agreements/detail', to: 'detail_agreements#detail_agreements', via: :post, as: :detail_agreements)
  resources :loans, only: [], path: 'loans', controller: 'track_loans' do
    post 'track', on: :collection, action: :track_loans, as: :track_loans
  end
  scope controller: :reconcile_prices, path: '/prices' do
    post 'reconcile', action: :reconcile_prices, as: :reconcile_prices
  end
  match('/surveys/notify', to: 'notify_surveys#notify_surveys', via: :post, as: :notify_surveys)
  resources :inspections, only: [], path: 'inspections', controller: 'rank_inspections' do
    post 'rank', on: :collection, action: :rank_inspections, as: :rank_inspections
  end
  post '/vouchers/list', to: 'list_vouchers#list_vouchers', as: :list_vouchers
  scope controller: :rank_payouts, path: '/payouts' do
    post 'rank', action: :rank_payouts, as: :rank_payouts
  end
  match('/warehouses/detail', to: 'detail_warehouses#detail_warehouses', via: :post, as: :detail_warehouses)
  post '/categories/summarize', to: 'summarize_categories#summarize_categories', as: :summarize_categories
  scope controller: :resume_teams, path: '/teams' do
    post 'resume', action: :resume_teams, as: :resume_teams
  end
  scope path: '/fulfillments' do
    post 'settle', to: 'settle_fulfillments#settle_fulfillments', as: :settle_fulfillments
  end
  resources :surveys, only: [], path: 'surveys', controller: 'lock_surveys' do
    post 'lock', on: :collection, action: :lock_surveys, as: :lock_surveys
  end
  resources :rosters, only: [], path: 'rosters', controller: 'unlock_rosters' do
    post 'unlock', on: :collection, action: :unlock_rosters, as: :unlock_rosters
  end
  post '/deliveries/settle', to: 'settle_deliveries#settle_deliveries', as: :settle_deliveries
  match('/shifts/prioritize', to: 'prioritize_shifts#prioritize_shifts', via: :post, as: :prioritize_shifts)
  scope controller: :unlock_receipts, path: '/receipts' do
    post 'unlock', action: :unlock_receipts, as: :unlock_receipts
  end
  post '/warehouses/rank', to: 'rank_warehouses#rank_warehouses', as: :rank_warehouses
  scope controller: :duplicate_projects, path: '/projects' do
    post 'duplicate', action: :duplicate_projects, as: :duplicate_projects
  end
  scope path: '/grants' do
    post 'close', to: 'close_grants#close_grants', as: :close_grants
  end
  scope controller: :pin_benefits, path: '/benefits' do
    post 'pin', action: :pin_benefits, as: :pin_benefits
  end
  post '/leads/restore', to: 'restore_leads#restore_leads', as: :restore_leads
  resources :carts, only: [], path: 'carts', controller: 'merge_carts' do
    post 'merge', on: :collection, action: :merge_carts, as: :merge_carts
  end
  scope controller: :reserve_projects, path: '/projects' do
    post 'reserve/*id', action: :reserve_projects, as: :reserve_projects, format: false
  end
  match('/quotes/plan', to: 'plan_quotes#plan_quotes', via: :post, as: :plan_quotes)
  post '/clinics/estimate', to: 'estimate_clinics#estimate_clinics', as: :estimate_clinics
  resources :bids, only: [], path: 'bids', controller: 'update_bids' do
    post 'update', on: :collection, action: :update_bids, as: :update_bids
  end
  scope path: '/benefits' do
    post 'suspend', to: 'suspend_benefits#suspend_benefits', as: :suspend_benefits
  end
  scope path: '/seasons' do
    post 'extend', to: 'extend_seasons#extend_seasons', as: :extend_seasons
  end
  resources :channels, only: [], path: 'channels', controller: 'summarize_channels' do
    post 'summarize', on: :collection, action: :summarize_channels, as: :summarize_channels
  end
  match('/drivers/batch', to: 'batch_drivers#batch_drivers', via: :post, as: :batch_drivers)
  scope path: '/contracts' do
    post 'approve', to: 'approve_contracts#approve_contracts', as: :approve_contracts
  end
  match('/positions/reschedule', to: 'reschedule_positions#reschedule_positions', via: :post, as: :reschedule_positions)
  scope controller: :lock_articles, path: '/articles' do
    post 'lock', action: :lock_articles, as: :lock_articles
  end
  post '/warehouses/confirm/*id', to: 'confirm_warehouses#confirm_warehouses', as: :confirm_warehouses, format: false
  match('/shipments/summarize', to: 'summarize_shipments#summarize_shipments', via: :post, as: :summarize_shipments)
  match('/categories/update', to: 'update_categories#update_categories', via: :post, as: :update_categories)
  post '/pledges/unlock', to: 'unlock_pledges#unlock_pledges', as: :unlock_pledges
  resources :proposals, only: [], path: 'proposals', controller: 'batch_proposals' do
    post 'batch', on: :collection, action: :batch_proposals, as: :batch_proposals
  end
  scope controller: :reconcile_articles, path: '/articles' do
    post 'reconcile', action: :reconcile_articles, as: :reconcile_articles
  end
  scope controller: :create_vendors, path: '/vendors' do
    post 'create', action: :create_vendors, as: :create_vendors
  end
  match('/expenses/publish', to: 'publish_expenses#publish_expenses', via: :post, as: :publish_expenses)
  resources :facilities, only: [], path: 'facilities', controller: 'close_facilities' do
    post 'close', on: :collection, action: :close_facilities, as: :close_facilities
  end
  post '/prices/list', to: 'list_prices#list_prices', as: :list_prices
  scope path: '/listings' do
    post 'suspend/*id', to: 'suspend_listings#suspend_listings', as: :suspend_listings, format: false
  end
  resources :ratings, only: [], path: 'ratings', controller: 'show_ratings' do
    post 'show', on: :collection, action: :show_ratings, as: :show_ratings
  end
  post '/ratings/show/draft', to: 'show_ratings#store_show_ratings', as: :store_show_ratings
  scope controller: :review_branches, path: '/branches' do
    post 'review', action: :review_branches, as: :review_branches
  end
  scope controller: :update_coupons, path: '/coupons' do
    post 'update', action: :update_coupons, as: :update_coupons
  end
  scope controller: :close_discounts, path: '/discounts' do
    post 'close', action: :close_discounts, as: :close_discounts
  end
  scope controller: :update_fleets, path: '/fleets' do
    post 'update', action: :update_fleets, as: :update_fleets
  end
  scope path: '/units' do
    post 'submit', to: 'submit_units#submit_units', as: :submit_units
  end
  match('/wishlists/approve', to: 'approve_wishlists#approve_wishlists', via: :post, as: :approve_wishlists)
  scope controller: :rate_discounts, path: '/discounts' do
    post 'rate', action: :rate_discounts, as: :rate_discounts
  end
  match('/timesheets/activate', to: 'activate_timesheets#activate_timesheets', via: :post, as: :activate_timesheets)
  post '/lots/submit', to: 'submit_lots#submit_lots', as: :submit_lots
  post '/credits/estimate', to: 'estimate_credits#estimate_credits', as: :estimate_credits
  match('/units/schedule', to: 'schedule_units#schedule_units', via: :post, as: :schedule_units)
  match('/proposals/reschedule', to: 'reschedule_proposals#reschedule_proposals', via: :post, as: :reschedule_proposals)
  scope controller: :plan_contacts, path: '/contacts' do
    post 'plan', action: :plan_contacts, as: :plan_contacts
  end
  post '/seasons/duplicate', to: 'duplicate_seasons#duplicate_seasons', as: :duplicate_seasons
  match('/promotions/close', to: 'close_promotions#close_promotions', via: :post, as: :close_promotions)
  scope controller: :rate_benefits, path: '/benefits' do
    post 'rate', action: :rate_benefits, as: :rate_benefits
  end
  scope controller: :close_units, path: '/units' do
    post 'close', action: :close_units, as: :close_units
  end
  scope controller: :reconcile_grants, path: '/grants' do
    post 'reconcile', action: :reconcile_grants, as: :reconcile_grants
  end
  post '/shipments/pause', to: 'pause_shipments#pause_shipments', as: :pause_shipments
  scope path: '/segments' do
    post 'schedule', to: 'schedule_segments#schedule_segments', as: :schedule_segments
  end
  match('/refunds/reopen', to: 'reopen_refunds#reopen_refunds', via: :post, as: :reopen_refunds)
  scope path: '/categories' do
    post 'publish', to: 'publish_categories#publish_categories', as: :publish_categories
  end
  match('/branches/cancel', to: 'cancel_branches#cancel_branches', via: :post, as: :cancel_branches)
  resources :clinics, only: [], path: 'clinics', controller: 'lock_clinics' do
    post 'lock', on: :collection, action: :lock_clinics, as: :lock_clinics
  end
  match('/purchases/finalize', to: 'finalize_purchases#finalize_purchases', via: :post, as: :finalize_purchases)
  scope path: '/courses' do
    post 'show', to: 'show_courses#show_courses', as: :show_courses
  end
  scope controller: :archive_courses, path: '/courses' do
    post 'archive', action: :archive_courses, as: :archive_courses
  end
  scope controller: :notify_inspections, path: '/inspections' do
    post 'notify', action: :notify_inspections, as: :notify_inspections
  end
  match('/units/extend', to: 'extend_units#extend_units', via: :post, as: :extend_units)
  match('/returns/list', to: 'list_returns#list_returns', via: :post, as: :list_returns)
  scope controller: :tally_trainings, path: '/trainings' do
    post 'tally', action: :tally_trainings, as: :tally_trainings
  end
  scope controller: :reopen_campaigns, path: '/campaigns' do
    post 'reopen', action: :reopen_campaigns, as: :reopen_campaigns
  end
  scope path: '/partners' do
    post 'close', to: 'close_partners#close_partners', as: :close_partners
  end
  resources :installments, only: [], path: 'installments', controller: 'approve_installments' do
    post 'approve', on: :collection, action: :approve_installments, as: :approve_installments
  end
  match('/drivers/reserve', to: 'reserve_drivers#reserve_drivers', via: :post, as: :reserve_drivers)
  match('/lots/plan/*id', to: 'plan_lots#plan_lots', via: :post, as: :plan_lots, format: false)
  post '/deliveries/split', to: 'split_deliveries#split_deliveries', as: :split_deliveries
  match('/expenses/batch', to: 'batch_expenses#batch_expenses', via: :post, as: :batch_expenses)
  post '/terms/create', to: 'create_terms#create_terms', as: :create_terms
  resources :bookings, only: [], path: 'bookings', controller: 'lock_bookings' do
    post 'lock', on: :collection, action: :lock_bookings, as: :lock_bookings
  end
  scope controller: :pause_stores, path: '/stores' do
    post 'pause', action: :pause_stores, as: :pause_stores
  end
  post '/tasks/notify', to: 'notify_tasks#notify_tasks', as: :notify_tasks
  scope path: '/reviews' do
    post 'estimate/*id', to: 'estimate_reviews#estimate_reviews', as: :estimate_reviews, format: false
  end
  post '/parcels/pin/*id', to: 'pin_parcels#pin_parcels', as: :pin_parcels, format: false
  post '/jobs/reschedule', to: 'reschedule_jobs#reschedule_jobs', as: :reschedule_jobs
  scope controller: :publish_surveys, path: '/surveys' do
    post 'publish', action: :publish_surveys, as: :publish_surveys
  end
  match('/batches/assign', to: 'assign_batches#assign_batches', via: :post, as: :assign_batches)
  scope path: '/shipments' do
    post 'confirm', to: 'confirm_shipments#confirm_shipments', as: :confirm_shipments
  end
  match('/vouchers/batch', to: 'batch_vouchers#batch_vouchers', via: :post, as: :batch_vouchers)
  resources :grants, only: [], path: 'grants', controller: 'update_grants' do
    post 'update', on: :collection, action: :update_grants, as: :update_grants
  end
  post '/grants/update/draft', to: 'update_grants#store_update_grants', as: :store_update_grants
  scope path: '/receipts' do
    post 'activate', to: 'activate_receipts#activate_receipts', as: :activate_receipts
  end
  scope controller: :close_subscriptions, path: '/subscriptions' do
    post 'close', action: :close_subscriptions, as: :close_subscriptions
  end
  scope controller: :suspend_promotions, path: '/promotions' do
    post 'suspend', action: :suspend_promotions, as: :suspend_promotions
  end
  scope controller: :unlock_portfolios, path: '/portfolios' do
    post 'unlock', action: :unlock_portfolios, as: :unlock_portfolios
  end
  match('/visits/detail', to: 'detail_visits#detail_visits', via: :post, as: :detail_visits)
  scope controller: :price_donations, path: '/donations' do
    post 'price', action: :price_donations, as: :price_donations
  end
  scope controller: :settle_orders, path: '/orders' do
    post 'settle', action: :settle_orders, as: :settle_orders
  end
  post '/branches/restore', to: 'restore_branches#restore_branches', as: :restore_branches
  scope path: '/reviews' do
    post 'reschedule', to: 'reschedule_reviews#reschedule_reviews', as: :reschedule_reviews
  end
  resources :donations, only: [], path: 'donations', controller: 'resume_donations' do
    post 'resume', on: :collection, action: :resume_donations, as: :resume_donations
  end
  match('/donations/estimate', to: 'estimate_donations#estimate_donations', via: :post, as: :estimate_donations)
  match('/allocations/resume', to: 'resume_allocations#resume_allocations', via: :post, as: :resume_allocations)
  scope controller: :show_fulfillments, path: '/fulfillments' do
    post 'show', action: :show_fulfillments, as: :show_fulfillments
  end
  resources :periods, only: [], path: 'periods', controller: 'prioritize_periods' do
    post 'prioritize', on: :collection, action: :prioritize_periods, as: :prioritize_periods
  end
  resources :courses, only: [], path: 'courses', controller: 'merge_courses' do
    post 'merge', on: :collection, action: :merge_courses, as: :merge_courses
  end
  scope controller: :rank_articles, path: '/articles' do
    post 'rank', action: :rank_articles, as: :rank_articles
  end
  match('/jobs/archive', to: 'archive_jobs#archive_jobs', via: :post, as: :archive_jobs)
  post '/packages/notify', to: 'notify_packages#notify_packages', as: :notify_packages
  resources :locations, only: [], path: 'locations', controller: 'archive_locations' do
    post 'archive', on: :collection, action: :archive_locations, as: :archive_locations
  end
  post '/leads/rate', to: 'rate_leads#rate_leads', as: :rate_leads
  scope path: '/wishlists' do
    post 'submit', to: 'submit_wishlists#submit_wishlists', as: :submit_wishlists
  end
  resources :credits, only: [], path: 'credits', controller: 'update_credits' do
    post 'update', on: :collection, action: :update_credits, as: :update_credits
  end
  resources :bids, only: [], path: 'bids', controller: 'prioritize_bids' do
    post 'prioritize', on: :collection, action: :prioritize_bids, as: :prioritize_bids
  end
  match('/estimates/reopen', to: 'reopen_estimates#reopen_estimates', via: :post, as: :reopen_estimates)
  scope path: '/registrations' do
    post 'reserve', to: 'reserve_registrations#reserve_registrations', as: :reserve_registrations
  end
  resources :leases, only: [], path: 'leases', controller: 'detail_leases' do
    post 'detail', on: :collection, action: :detail_leases, as: :detail_leases
  end
  scope controller: :price_wishlists, path: '/wishlists' do
    post 'price', action: :price_wishlists, as: :price_wishlists
  end
  scope path: '/courses' do
    post 'review', to: 'review_courses#review_courses', as: :review_courses
  end
  post '/plans/rate', to: 'rate_plans#rate_plans', as: :rate_plans
  post '/guests/prioritize', to: 'prioritize_guests#prioritize_guests', as: :prioritize_guests
  scope controller: :review_facilities, path: '/facilities' do
    post 'review', action: :review_facilities, as: :review_facilities
  end
  scope path: '/programs' do
    post 'resume', to: 'resume_programs#resume_programs', as: :resume_programs
  end
  scope controller: :create_badges, path: '/badges' do
    post 'create', action: :create_badges, as: :create_badges
  end
  match('/prices/merge', to: 'merge_prices#merge_prices', via: :post, as: :merge_prices)
  scope path: '/menus' do
    post 'create', to: 'create_menus#create_menus', as: :create_menus
  end
  scope path: '/stores' do
    post 'submit', to: 'submit_stores#submit_stores', as: :submit_stores
  end
  resources :plans, only: [], path: 'plans', controller: 'reschedule_plans' do
    post 'reschedule', on: :collection, action: :reschedule_plans, as: :reschedule_plans
  end
  scope controller: :create_vehicles, path: '/vehicles' do
    post 'create', action: :create_vehicles, as: :create_vehicles
  end
  resources :pickups, only: [], path: 'pickups', controller: 'suspend_pickups' do
    post 'suspend', on: :collection, action: :suspend_pickups, as: :suspend_pickups
  end
  match('/leads/close', to: 'close_leads#close_leads', via: :post, as: :close_leads)
  match('/events/reassign', to: 'reassign_events#reassign_events', via: :post, as: :reassign_events)
  match('/fleets/prioritize', to: 'prioritize_fleets#prioritize_fleets', via: :post, as: :prioritize_fleets)
  match('/enrollments/detail', to: 'detail_enrollments#detail_enrollments', via: :post, as: :detail_enrollments)
  scope path: '/transfers' do
    post 'finalize', to: 'finalize_transfers#finalize_transfers', as: :finalize_transfers
  end
  match('/programs/reschedule', to: 'reschedule_programs#reschedule_programs', via: :post, as: :reschedule_programs)
  match('/jobs/split', to: 'split_jobs#split_jobs', via: :post, as: :split_jobs)
  scope controller: :settle_ratings, path: '/ratings' do
    post 'settle', action: :settle_ratings, as: :settle_ratings
  end
  scope path: '/collections' do
    post 'reconcile', to: 'reconcile_collections#reconcile_collections', as: :reconcile_collections
  end
  post '/drivers/create', to: 'create_drivers#create_drivers', as: :create_drivers
  match('/lessons/merge/*id', to: 'merge_lessons#merge_lessons', via: :post, as: :merge_lessons, format: false)
  scope path: '/credits' do
    post 'price/*id', to: 'price_credits#price_credits', as: :price_credits, format: false
  end
  resources :departments, only: [], path: 'departments', controller: 'estimate_departments' do
    post 'estimate', on: :collection, action: :estimate_departments, as: :estimate_departments
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'suspend_warehouses' do
    post 'suspend/*id', on: :collection, action: :suspend_warehouses, as: :suspend_warehouses, format: false
  end
  scope controller: :track_prices, path: '/prices' do
    post 'track', action: :track_prices, as: :track_prices
  end
  post '/devices/notify', to: 'notify_devices#notify_devices', as: :notify_devices
  scope controller: :hold_articles, path: '/articles' do
    post 'hold', action: :hold_articles, as: :hold_articles
  end
  post '/orders/publish', to: 'publish_orders#publish_orders', as: :publish_orders
  scope controller: :notify_donations, path: '/donations' do
    post 'notify', action: :notify_donations, as: :notify_donations
  end
  post '/donations/notify/draft', to: 'notify_donations#store_notify_donations', as: :store_notify_donations
  post '/trips/price', to: 'price_trips#price_trips', as: :price_trips
  post '/drivers/settle', to: 'settle_drivers#settle_drivers', as: :settle_drivers
  match('/trainings/activate', to: 'activate_trainings#activate_trainings', via: :post, as: :activate_trainings)
  post '/plans/price', to: 'price_plans#price_plans', as: :price_plans
  post '/portfolios/approve', to: 'approve_portfolios#approve_portfolios', as: :approve_portfolios
  resources :programs, only: [], path: 'programs', controller: 'settle_programs' do
    post 'settle', on: :collection, action: :settle_programs, as: :settle_programs
  end
  scope path: '/budgets' do
    post 'tally', to: 'tally_budgets#tally_budgets', as: :tally_budgets
  end
  scope path: '/contacts' do
    post 'notify', to: 'notify_contacts#notify_contacts', as: :notify_contacts
  end
  scope path: '/teams' do
    post 'plan', to: 'plan_teams#plan_teams', as: :plan_teams
  end
  scope path: '/shipments' do
    post 'show', to: 'show_shipments#show_shipments', as: :show_shipments
  end
  post '/pledges/pin', to: 'pin_pledges#pin_pledges', as: :pin_pledges
  scope controller: :update_reservations, path: '/reservations' do
    post 'update', action: :update_reservations, as: :update_reservations
  end
  resources :patients, only: [], path: 'patients', controller: 'plan_patients' do
    post 'plan', on: :collection, action: :plan_patients, as: :plan_patients
  end
  post '/branches/plan', to: 'plan_branches#plan_branches', as: :plan_branches
  match('/forecasts/hold', to: 'hold_forecasts#hold_forecasts', via: :post, as: :hold_forecasts)
  resources :tenants, only: [], path: 'tenants', controller: 'update_tenants' do
    post 'update', on: :collection, action: :update_tenants, as: :update_tenants
  end
  match('/forecasts/summarize', to: 'summarize_forecasts#summarize_forecasts', via: :post, as: :summarize_forecasts)
  post '/receipts/assign', to: 'assign_receipts#assign_receipts', as: :assign_receipts
  resources :quotes, only: [], path: 'quotes', controller: 'archive_quotes' do
    post 'archive', on: :collection, action: :archive_quotes, as: :archive_quotes
  end
  scope controller: :lock_tickets, path: '/tickets' do
    post 'lock/*id', action: :lock_tickets, as: :lock_tickets, format: false
  end
  resources :prices, only: [], path: 'prices', controller: 'archive_prices' do
    post 'archive', on: :collection, action: :archive_prices, as: :archive_prices
  end
  scope controller: :confirm_locations, path: '/locations' do
    post 'confirm', action: :confirm_locations, as: :confirm_locations
  end
  resources :devices, only: [], path: 'devices', controller: 'pin_devices' do
    post 'pin', on: :collection, action: :pin_devices, as: :pin_devices
  end
  post '/batches/publish', to: 'publish_batches#publish_batches', as: :publish_batches
  scope path: '/plans' do
    post 'reconcile', to: 'reconcile_plans#reconcile_plans', as: :reconcile_plans
  end
  match('/trips/detail', to: 'detail_trips#detail_trips', via: :post, as: :detail_trips)
  scope path: '/badges' do
    post 'rate', to: 'rate_badges#rate_badges', as: :rate_badges
  end
  resources :departments, only: [], path: 'departments', controller: 'duplicate_departments' do
    post 'duplicate', on: :collection, action: :duplicate_departments, as: :duplicate_departments
  end
  post '/inspections/lock', to: 'lock_inspections#lock_inspections', as: :lock_inspections
  match('/menus/schedule', to: 'schedule_menus#schedule_menus', via: :post, as: :schedule_menus)
  scope controller: :reconcile_facilities, path: '/facilities' do
    post 'reconcile', action: :reconcile_facilities, as: :reconcile_facilities
  end
  post '/expenses/restore', to: 'restore_expenses#restore_expenses', as: :restore_expenses
  match('/registrations/lock', to: 'lock_registrations#lock_registrations', via: :post, as: :lock_registrations)
  match('/leases/create', to: 'create_leases#create_leases', via: :post, as: :create_leases)
  scope path: '/rewards' do
    post 'plan', to: 'plan_rewards#plan_rewards', as: :plan_rewards
  end
  resources :departments, only: [], path: 'departments', controller: 'close_departments' do
    post 'close', on: :collection, action: :close_departments, as: :close_departments
  end
  match('/tours/settle/*id', to: 'settle_tours#settle_tours', via: :post, as: :settle_tours, format: false)
  post '/locations/summarize', to: 'summarize_locations#summarize_locations', as: :summarize_locations
  resources :payouts, only: [], path: 'payouts', controller: 'prioritize_payouts' do
    post 'prioritize', on: :collection, action: :prioritize_payouts, as: :prioritize_payouts
  end
  scope path: '/batches' do
    post 'resume', to: 'resume_batches#resume_batches', as: :resume_batches
  end
  resources :trips, only: [], path: 'trips', controller: 'schedule_trips' do
    post 'schedule', on: :collection, action: :schedule_trips, as: :schedule_trips
  end
  resources :tasks, only: [], path: 'tasks', controller: 'split_tasks' do
    post 'split', on: :collection, action: :split_tasks, as: :split_tasks
  end
  post '/tasks/split/draft', to: 'split_tasks#store_split_tasks', as: :store_split_tasks
  scope path: '/shifts' do
    post 'assign', to: 'assign_shifts#assign_shifts', as: :assign_shifts
  end
  match('/seasons/resume', to: 'resume_seasons#resume_seasons', via: :post, as: :resume_seasons)
  match('/loans/duplicate', to: 'duplicate_loans#duplicate_loans', via: :post, as: :duplicate_loans)
  post '/partners/rate', to: 'rate_partners#rate_partners', as: :rate_partners
  match('/workorders/unlock', to: 'unlock_workorders#unlock_workorders', via: :post, as: :unlock_workorders)
  scope path: '/receipts' do
    post 'schedule', to: 'schedule_receipts#schedule_receipts', as: :schedule_receipts
  end
  scope controller: :batch_pickups, path: '/pickups' do
    post 'batch', action: :batch_pickups, as: :batch_pickups
  end
  resources :locations, only: [], path: 'locations', controller: 'batch_locations' do
    post 'batch', on: :collection, action: :batch_locations, as: :batch_locations
  end
  post '/locations/batch/draft', to: 'batch_locations#store_batch_locations', as: :store_batch_locations
  resources :vehicles, only: [], path: 'vehicles', controller: 'suspend_vehicles' do
    post 'suspend/*id', on: :collection, action: :suspend_vehicles, as: :suspend_vehicles, format: false
  end
  scope controller: :review_devices, path: '/devices' do
    post 'review', action: :review_devices, as: :review_devices
  end
  scope controller: :finalize_workorders, path: '/workorders' do
    post 'finalize', action: :finalize_workorders, as: :finalize_workorders
  end
  scope controller: :notify_programs, path: '/programs' do
    post 'notify', action: :notify_programs, as: :notify_programs
  end
  post '/appointments/reassign', to: 'reassign_appointments#reassign_appointments', as: :reassign_appointments
  match('/vouchers/hold', to: 'hold_vouchers#hold_vouchers', via: :post, as: :hold_vouchers)
  resources :invoices, only: [], path: 'invoices', controller: 'plan_invoices' do
    post 'plan', on: :collection, action: :plan_invoices, as: :plan_invoices
  end
  resources :quotes, only: [], path: 'quotes', controller: 'reserve_quotes' do
    post 'reserve', on: :collection, action: :reserve_quotes, as: :reserve_quotes
  end
  scope controller: :reschedule_trips, path: '/trips' do
    post 'reschedule', action: :reschedule_trips, as: :reschedule_trips
  end
  match('/jobs/reserve', to: 'reserve_jobs#reserve_jobs', via: :post, as: :reserve_jobs)
  post '/rosters/show', to: 'show_rosters#show_rosters', as: :show_rosters
  match('/loans/plan', to: 'plan_loans#plan_loans', via: :post, as: :plan_loans)
  resources :visits, only: [], path: 'visits', controller: 'finalize_visits' do
    post 'finalize', on: :collection, action: :finalize_visits, as: :finalize_visits
  end
  post '/lessons/pause', to: 'pause_lessons#pause_lessons', as: :pause_lessons
  post '/surveys/approve', to: 'approve_surveys#approve_surveys', as: :approve_surveys
  match('/payouts/resume', to: 'resume_payouts#resume_payouts', via: :post, as: :resume_payouts)
  post '/promotions/merge', to: 'merge_promotions#merge_promotions', as: :merge_promotions
  scope path: '/guests' do
    post 'merge', to: 'merge_guests#merge_guests', as: :merge_guests
  end
  scope controller: :update_trainings, path: '/trainings' do
    post 'update', action: :update_trainings, as: :update_trainings
  end
  post '/forecasts/confirm', to: 'confirm_forecasts#confirm_forecasts', as: :confirm_forecasts
  post '/units/prioritize', to: 'prioritize_units#prioritize_units', as: :prioritize_units
  post '/shifts/confirm', to: 'confirm_shifts#confirm_shifts', as: :confirm_shifts
  scope controller: :transfer_payments, path: '/payments' do
    post 'transfer', action: :transfer_payments, as: :transfer_payments
  end
  scope controller: :cancel_channels, path: '/channels' do
    post 'cancel', action: :cancel_channels, as: :cancel_channels
  end
  post '/returns/batch', to: 'batch_returns#batch_returns', as: :batch_returns
  post '/purchases/track', to: 'track_purchases#track_purchases', as: :track_purchases
  resources :rewards, only: [], path: 'rewards', controller: 'track_rewards' do
    post 'track', on: :collection, action: :track_rewards, as: :track_rewards
  end
  match('/agreements/finalize', to: 'finalize_agreements#finalize_agreements', via: :post, as: :finalize_agreements)
  scope path: '/packages' do
    post 'unlock', to: 'unlock_packages#unlock_packages', as: :unlock_packages
  end
  post '/fleets/restore', to: 'restore_fleets#restore_fleets', as: :restore_fleets
  match('/stores/update', to: 'update_stores#update_stores', via: :post, as: :update_stores)
  post '/payments/review/*id', to: 'review_payments#review_payments', as: :review_payments, format: false
  post '/clinics/plan', to: 'plan_clinics#plan_clinics', as: :plan_clinics
  post '/tickets/duplicate', to: 'duplicate_tickets#duplicate_tickets', as: :duplicate_tickets
  resources :surveys, only: [], path: 'surveys', controller: 'track_surveys' do
    post 'track', on: :collection, action: :track_surveys, as: :track_surveys
  end
  post '/tours/plan', to: 'plan_tours#plan_tours', as: :plan_tours
  scope path: '/leads' do
    post 'hold', to: 'hold_leads#hold_leads', as: :hold_leads
  end
  post '/positions/submit', to: 'submit_positions#submit_positions', as: :submit_positions
  match('/tenants/review', to: 'review_tenants#review_tenants', via: :post, as: :review_tenants)
  resources :menus, only: [], path: 'menus', controller: 'finalize_menus' do
    post 'finalize', on: :collection, action: :finalize_menus, as: :finalize_menus
  end
  resources :customers, only: [], path: 'customers', controller: 'update_customers' do
    post 'update', on: :collection, action: :update_customers, as: :update_customers
  end
  scope controller: :unlock_pickups, path: '/pickups' do
    post 'unlock', action: :unlock_pickups, as: :unlock_pickups
  end
  scope path: '/inspections' do
    post 'summarize', to: 'summarize_inspections#summarize_inspections', as: :summarize_inspections
  end
  post '/donations/tally', to: 'tally_donations#tally_donations', as: :tally_donations
  post '/tours/pause', to: 'pause_tours#pause_tours', as: :pause_tours
  match('/carriers/reserve', to: 'reserve_carriers#reserve_carriers', via: :post, as: :reserve_carriers)
  post '/warranties/suspend', to: 'suspend_warranties#suspend_warranties', as: :suspend_warranties
end
