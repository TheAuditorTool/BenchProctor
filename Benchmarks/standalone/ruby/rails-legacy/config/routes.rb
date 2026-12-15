Rails.application.routes.draw do
  resources :locations, only: [], path: 'locations', controller: 'price_locations' do
    post 'price', on: :collection, action: :price_locations, as: :price_locations
  end
  post '/locations/price/draft', to: 'price_locations#store_price_locations', as: :store_price_locations
  match('/badges/settle', to: 'settle_badges#settle_badges', via: :post, as: :settle_badges)
  resources :lots, only: [], path: 'lots', controller: 'show_lots' do
    post 'show', on: :collection, action: :show_lots, as: :show_lots
  end
  post '/lots/show/draft', to: 'show_lots#store_show_lots', as: :store_show_lots
  resources :courses, only: [], path: 'courses', controller: 'lock_courses' do
    post 'lock', on: :collection, action: :lock_courses, as: :lock_courses
  end
  resources :units, only: [], path: 'units', controller: 'submit_units' do
    post 'submit', on: :collection, action: :submit_units, as: :submit_units
  end
  resources :balances, only: [], path: 'balances', controller: 'tally_balances' do
    post 'tally/*id', on: :collection, action: :tally_balances, as: :tally_balances, format: false
  end
  resources :timesheets, only: [], path: 'timesheets', controller: 'archive_timesheets' do
    post 'archive', on: :collection, action: :archive_timesheets, as: :archive_timesheets
  end
  resources :facilities, only: [], path: 'facilities', controller: 'show_facilities' do
    post 'show', on: :collection, action: :show_facilities, as: :show_facilities
  end
  match('/surveys/plan', to: 'plan_surveys#plan_surveys', via: :post, as: :plan_surveys)
  resources :warehouses, only: [], path: 'warehouses', controller: 'schedule_warehouses' do
    post 'schedule', on: :collection, action: :schedule_warehouses, as: :schedule_warehouses
  end
  post '/positions/rate', to: 'rate_positions#rate_positions', as: :rate_positions
  resources :tenants, only: [], path: 'tenants', controller: 'detail_tenants' do
    post 'detail', on: :collection, action: :detail_tenants, as: :detail_tenants
  end
  match('/reviews/reconcile', to: 'reconcile_reviews#reconcile_reviews', via: :post, as: :reconcile_reviews)
  match('/devices/create', to: 'create_devices#create_devices', via: :post, as: :create_devices)
  post '/donations/reschedule', to: 'reschedule_donations#reschedule_donations', as: :reschedule_donations
  resources :tenants, only: [], path: 'tenants', controller: 'duplicate_tenants' do
    post 'duplicate', on: :collection, action: :duplicate_tenants, as: :duplicate_tenants
  end
  post '/prices/publish', to: 'publish_prices#publish_prices', as: :publish_prices
  resources :branches, only: [], path: 'branches', controller: 'extend_branches' do
    post 'extend', on: :collection, action: :extend_branches, as: :extend_branches
  end
  resources :receipts, only: [], path: 'receipts', controller: 'restore_receipts' do
    post 'restore', on: :collection, action: :restore_receipts, as: :restore_receipts
  end
  resources :promotions, only: [], path: 'promotions', controller: 'suspend_promotions' do
    post 'suspend', on: :collection, action: :suspend_promotions, as: :suspend_promotions
  end
  post '/visits/pause', to: 'pause_visits#pause_visits', as: :pause_visits
  resources :carts, only: [], path: 'carts', controller: 'schedule_carts' do
    post 'schedule', on: :collection, action: :schedule_carts, as: :schedule_carts
  end
  post '/branches/suspend', to: 'suspend_branches#suspend_branches', as: :suspend_branches
  resources :accounts, only: [], path: 'accounts', controller: 'close_accounts' do
    post 'close', on: :collection, action: :close_accounts, as: :close_accounts
  end
  resources :programs, only: [], path: 'programs', controller: 'unlock_programs' do
    post 'unlock', on: :collection, action: :unlock_programs, as: :unlock_programs
  end
  match('/reservations/duplicate', to: 'duplicate_reservations#duplicate_reservations', via: :post, as: :duplicate_reservations)
  resources :courses, only: [], path: 'courses', controller: 'pin_courses' do
    post 'pin', on: :collection, action: :pin_courses, as: :pin_courses
  end
  post '/reviews/rank', to: 'rank_reviews#rank_reviews', as: :rank_reviews
  post '/enrollments/submit', to: 'submit_enrollments#submit_enrollments', as: :submit_enrollments
  match('/bookings/split', to: 'split_bookings#split_bookings', via: :post, as: :split_bookings)
  post '/bookings/split/draft', to: 'split_bookings#store_split_bookings', as: :store_split_bookings
  resources :refunds, only: [], path: 'refunds', controller: 'confirm_refunds' do
    post 'confirm', on: :collection, action: :confirm_refunds, as: :confirm_refunds
  end
  post '/bookings/extend', to: 'extend_bookings#extend_bookings', as: :extend_bookings
  resources :rentals, only: [], path: 'rentals', controller: 'reconcile_rentals' do
    post 'reconcile', on: :collection, action: :reconcile_rentals, as: :reconcile_rentals
  end
  resources :pledges, only: [], path: 'pledges', controller: 'duplicate_pledges' do
    post 'duplicate', on: :collection, action: :duplicate_pledges, as: :duplicate_pledges
  end
  resources :warehouses, only: [], path: 'warehouses', controller: 'price_warehouses' do
    post 'price', on: :collection, action: :price_warehouses, as: :price_warehouses
  end
  post '/clinics/extend', to: 'extend_clinics#extend_clinics', as: :extend_clinics
  post '/clinics/extend/draft', to: 'extend_clinics#store_extend_clinics', as: :store_extend_clinics
  match('/refunds/lock', to: 'lock_refunds#lock_refunds', via: :post, as: :lock_refunds)
  resources :jobs, only: [], path: 'jobs', controller: 'cancel_jobs' do
    post 'cancel', on: :collection, action: :cancel_jobs, as: :cancel_jobs
  end
  resources :kits, only: [], path: 'kits', controller: 'notify_kits' do
    post 'notify', on: :collection, action: :notify_kits, as: :notify_kits
  end
  match('/rosters/track', to: 'track_rosters#track_rosters', via: :post, as: :track_rosters)
  match('/milestones/rate', to: 'rate_milestones#rate_milestones', via: :post, as: :rate_milestones)
  resources :suppliers, only: [], path: 'suppliers', controller: 'pin_suppliers' do
    post 'pin', on: :collection, action: :pin_suppliers, as: :pin_suppliers
  end
  scope path: '/appointments' do
    post 'schedule', to: 'schedule_appointments#schedule_appointments', as: :schedule_appointments
  end
  post '/vendors/archive', to: 'archive_vendors#archive_vendors', as: :archive_vendors
  resources :enrollments, only: [], path: 'enrollments', controller: 'prioritize_enrollments' do
    post 'prioritize', on: :collection, action: :prioritize_enrollments, as: :prioritize_enrollments
  end
  post '/prescriptions/track', to: 'track_prescriptions#track_prescriptions', as: :track_prescriptions
  scope path: '/venues' do
    post 'reconcile', to: 'reconcile_venues#reconcile_venues', as: :reconcile_venues
  end
  match('/products/resume', to: 'resume_products#resume_products', via: :post, as: :resume_products)
  scope path: '/purchases' do
    post 'schedule', to: 'schedule_purchases#schedule_purchases', as: :schedule_purchases
  end
  post '/deliveries/pin', to: 'pin_deliveries#pin_deliveries', as: :pin_deliveries
  match('/wishlists/duplicate', to: 'duplicate_wishlists#duplicate_wishlists', via: :post, as: :duplicate_wishlists)
  resources :rentals, only: [], path: 'rentals', controller: 'tally_rentals' do
    post 'tally', on: :collection, action: :tally_rentals, as: :tally_rentals
  end
  match('/collections/hold', to: 'hold_collections#hold_collections', via: :post, as: :hold_collections)
  post '/carts/reconcile', to: 'reconcile_carts#reconcile_carts', as: :reconcile_carts
  post '/lots/duplicate', to: 'duplicate_lots#duplicate_lots', as: :duplicate_lots
  resources :clinics, only: [], path: 'clinics', controller: 'split_clinics' do
    post 'split', on: :collection, action: :split_clinics, as: :split_clinics
  end
  match('/memberships/hold', to: 'hold_memberships#hold_memberships', via: :post, as: :hold_memberships)
  resources :collections, only: [], path: 'collections', controller: 'restore_collections' do
    post 'restore', on: :collection, action: :restore_collections, as: :restore_collections
  end
  post '/collections/restore/draft', to: 'restore_collections#store_restore_collections', as: :store_restore_collections
  scope path: '/patients' do
    post 'pause', to: 'pause_patients#pause_patients', as: :pause_patients
  end
  post '/channels/reopen', to: 'reopen_channels#reopen_channels', as: :reopen_channels
  post '/ratings/resume', to: 'resume_ratings#resume_ratings', as: :resume_ratings
  scope path: '/carts' do
    post 'pause', to: 'pause_carts#pause_carts', as: :pause_carts
  end
  scope path: '/credits' do
    post 'archive', to: 'archive_credits#archive_credits', as: :archive_credits
  end
  match('/balances/assign', to: 'assign_balances#assign_balances', via: :post, as: :assign_balances)
  scope path: '/grants' do
    post 'pause', to: 'pause_grants#pause_grants', as: :pause_grants
  end
  match('/claims/assign', to: 'assign_claims#assign_claims', via: :post, as: :assign_claims)
  scope path: '/addresses' do
    post 'resume', to: 'resume_addresses#resume_addresses', as: :resume_addresses
  end
  resources :segments, only: [], path: 'segments', controller: 'pin_segments' do
    post 'pin', on: :collection, action: :pin_segments, as: :pin_segments
  end
  post '/packages/pause', to: 'pause_packages#pause_packages', as: :pause_packages
  post '/ratings/schedule', to: 'schedule_ratings#schedule_ratings', as: :schedule_ratings
  resources :payouts, only: [], path: 'payouts', controller: 'transfer_payouts' do
    post 'transfer', on: :collection, action: :transfer_payouts, as: :transfer_payouts
  end
  post '/balances/reassign/*id', to: 'reassign_balances#reassign_balances', as: :reassign_balances, format: false
  match('/suppliers/reserve', to: 'reserve_suppliers#reserve_suppliers', via: :post, as: :reserve_suppliers)
  resources :venues, only: [], path: 'venues', controller: 'track_venues' do
    post 'track', on: :collection, action: :track_venues, as: :track_venues
  end
  post '/receipts/suspend', to: 'suspend_receipts#suspend_receipts', as: :suspend_receipts
  match('/listings/approve', to: 'approve_listings#approve_listings', via: :post, as: :approve_listings)
  match('/terms/extend', to: 'extend_terms#extend_terms', via: :post, as: :extend_terms)
  post '/rentals/publish', to: 'publish_rentals#publish_rentals', as: :publish_rentals
  scope path: '/purchases' do
    post 'update', to: 'update_purchases#update_purchases', as: :update_purchases
  end
  match('/deposits/lock', to: 'lock_deposits#lock_deposits', via: :post, as: :lock_deposits)
  match('/purchases/plan', to: 'plan_purchases#plan_purchases', via: :post, as: :plan_purchases)
  resources :contacts, only: [], path: 'contacts', controller: 'archive_contacts' do
    post 'archive', on: :collection, action: :archive_contacts, as: :archive_contacts
  end
  post '/contacts/archive/draft', to: 'archive_contacts#store_archive_contacts', as: :store_archive_contacts
  post '/itineraries/reserve', to: 'reserve_itineraries#reserve_itineraries', as: :reserve_itineraries
  post '/prices/rank/*id', to: 'rank_prices#rank_prices', as: :rank_prices, format: false
  scope path: '/articles' do
    post 'restore', to: 'restore_articles#restore_articles', as: :restore_articles
  end
  scope path: '/rosters' do
    post 'hold/*id', to: 'hold_rosters#hold_rosters', as: :hold_rosters, format: false
  end
  scope path: '/trainings' do
    post 'hold', to: 'hold_trainings#hold_trainings', as: :hold_trainings
  end
  match('/channels/transfer', to: 'transfer_channels#transfer_channels', via: :post, as: :transfer_channels)
  resources :venues, only: [], path: 'venues', controller: 'reschedule_venues' do
    post 'reschedule', on: :collection, action: :reschedule_venues, as: :reschedule_venues
  end
  match('/categories/unlock', to: 'unlock_categories#unlock_categories', via: :post, as: :unlock_categories)
  scope controller: :merge_inspections, path: '/inspections' do
    post 'merge', action: :merge_inspections, as: :merge_inspections
  end
  match('/proposals/resume', to: 'resume_proposals#resume_proposals', via: :post, as: :resume_proposals)
  match('/orders/transfer', to: 'transfer_orders#transfer_orders', via: :post, as: :transfer_orders)
  resources :guests, only: [], path: 'guests', controller: 'extend_guests' do
    post 'extend', on: :collection, action: :extend_guests, as: :extend_guests
  end
  match('/proposals/suspend', to: 'suspend_proposals#suspend_proposals', via: :post, as: :suspend_proposals)
  resources :products, only: [], path: 'products', controller: 'summarize_products' do
    post 'summarize', on: :collection, action: :summarize_products, as: :summarize_products
  end
  post '/enrollments/publish', to: 'publish_enrollments#publish_enrollments', as: :publish_enrollments
  scope path: '/events' do
    post 'reconcile', to: 'reconcile_events#reconcile_events', as: :reconcile_events
  end
  post '/fulfillments/tally', to: 'tally_fulfillments#tally_fulfillments', as: :tally_fulfillments
  match('/plans/publish/*id', to: 'publish_plans#publish_plans', via: :post, as: :publish_plans, format: false)
  scope controller: :duplicate_surveys, path: '/surveys' do
    post 'duplicate', action: :duplicate_surveys, as: :duplicate_surveys
  end
  resources :badges, only: [], path: 'badges', controller: 'price_badges' do
    post 'price', on: :collection, action: :price_badges, as: :price_badges
  end
  match('/trainings/reschedule', to: 'reschedule_trainings#reschedule_trainings', via: :post, as: :reschedule_trainings)
  scope controller: :approve_balances, path: '/balances' do
    post 'approve', action: :approve_balances, as: :approve_balances
  end
  match('/periods/detail', to: 'detail_periods#detail_periods', via: :post, as: :detail_periods)
  scope path: '/installments' do
    post 'duplicate', to: 'duplicate_installments#duplicate_installments', as: :duplicate_installments
  end
  scope controller: :notify_courses, path: '/courses' do
    post 'notify', action: :notify_courses, as: :notify_courses
  end
  scope path: '/timesheets' do
    post 'restore', to: 'restore_timesheets#restore_timesheets', as: :restore_timesheets
  end
  post '/prices/activate', to: 'activate_prices#activate_prices', as: :activate_prices
  match('/transfers/rank', to: 'rank_transfers#rank_transfers', via: :post, as: :rank_transfers)
  post '/contracts/finalize', to: 'finalize_contracts#finalize_contracts', as: :finalize_contracts
  post '/milestones/reconcile', to: 'reconcile_milestones#reconcile_milestones', as: :reconcile_milestones
  scope controller: :close_deposits, path: '/deposits' do
    post 'close', action: :close_deposits, as: :close_deposits
  end
  match('/prices/estimate', to: 'estimate_prices#estimate_prices', via: :post, as: :estimate_prices)
  post '/periods/hold', to: 'hold_periods#hold_periods', as: :hold_periods
  scope path: '/lots' do
    post 'pin', to: 'pin_lots#pin_lots', as: :pin_lots
  end
  post '/units/close/*id', to: 'close_units#close_units', as: :close_units, format: false
  match('/programs/reconcile', to: 'reconcile_programs#reconcile_programs', via: :post, as: :reconcile_programs)
  scope path: '/tours' do
    post 'suspend', to: 'suspend_tours#suspend_tours', as: :suspend_tours
  end
  scope path: '/teams' do
    post 'merge', to: 'merge_teams#merge_teams', as: :merge_teams
  end
  post '/loans/rate', to: 'rate_loans#rate_loans', as: :rate_loans
  scope path: '/departments' do
    post 'archive', to: 'archive_departments#archive_departments', as: :archive_departments
  end
  match('/visits/pin', to: 'pin_visits#pin_visits', via: :post, as: :pin_visits)
  match('/lots/plan', to: 'plan_lots#plan_lots', via: :post, as: :plan_lots)
  post '/tours/detail', to: 'detail_tours#detail_tours', as: :detail_tours
  post '/kits/duplicate', to: 'duplicate_kits#duplicate_kits', as: :duplicate_kits
  resources :kits, only: [], path: 'kits', controller: 'assign_kits' do
    post 'assign', on: :collection, action: :assign_kits, as: :assign_kits
  end
  match('/loans/reschedule', to: 'reschedule_loans#reschedule_loans', via: :post, as: :reschedule_loans)
  resources :tours, only: [], path: 'tours', controller: 'archive_tours' do
    post 'archive', on: :collection, action: :archive_tours, as: :archive_tours
  end
  resources :credits, only: [], path: 'credits', controller: 'pin_credits' do
    post 'pin', on: :collection, action: :pin_credits, as: :pin_credits
  end
  scope controller: :review_expenses, path: '/expenses' do
    post 'review', action: :review_expenses, as: :review_expenses
  end
  scope controller: :lock_stores, path: '/stores' do
    post 'lock', action: :lock_stores, as: :lock_stores
  end
  scope path: '/memberships' do
    post 'tally', to: 'tally_memberships#tally_memberships', as: :tally_memberships
  end
  scope path: '/forecasts' do
    post 'reserve', to: 'reserve_forecasts#reserve_forecasts', as: :reserve_forecasts
  end
  scope path: '/budgets' do
    post 'suspend', to: 'suspend_budgets#suspend_budgets', as: :suspend_budgets
  end
  post '/bids/transfer', to: 'transfer_bids#transfer_bids', as: :transfer_bids
  scope controller: :split_products, path: '/products' do
    post 'split', action: :split_products, as: :split_products
  end
  scope path: '/reservations' do
    post 'submit', to: 'submit_reservations#submit_reservations', as: :submit_reservations
  end
  match('/bids/create/*id', to: 'create_bids#create_bids', via: :post, as: :create_bids, format: false)
  scope path: '/ratings' do
    post 'restore', to: 'restore_ratings#restore_ratings', as: :restore_ratings
  end
  scope path: '/timesheets' do
    post 'approve', to: 'approve_timesheets#approve_timesheets', as: :approve_timesheets
  end
  post '/timesheets/approve/draft', to: 'approve_timesheets#store_approve_timesheets', as: :store_approve_timesheets
  scope path: '/contacts' do
    post 'reopen', to: 'reopen_contacts#reopen_contacts', as: :reopen_contacts
  end
  match('/products/reschedule', to: 'reschedule_products#reschedule_products', via: :post, as: :reschedule_products)
  scope controller: :notify_fulfillments, path: '/fulfillments' do
    post 'notify', action: :notify_fulfillments, as: :notify_fulfillments
  end
  post '/purchases/notify', to: 'notify_purchases#notify_purchases', as: :notify_purchases
  scope controller: :tally_agreements, path: '/agreements' do
    post 'tally', action: :tally_agreements, as: :tally_agreements
  end
  scope path: '/pledges' do
    post 'review/*id', to: 'review_pledges#review_pledges', as: :review_pledges, format: false
  end
  match('/vehicles/batch', to: 'batch_vehicles#batch_vehicles', via: :post, as: :batch_vehicles)
  post '/shifts/settle', to: 'settle_shifts#settle_shifts', as: :settle_shifts
  scope controller: :close_installments, path: '/installments' do
    post 'close', action: :close_installments, as: :close_installments
  end
  resources :pledges, only: [], path: 'pledges', controller: 'transfer_pledges' do
    post 'transfer', on: :collection, action: :transfer_pledges, as: :transfer_pledges
  end
  scope controller: :transfer_installments, path: '/installments' do
    post 'transfer', action: :transfer_installments, as: :transfer_installments
  end
  post '/loans/reconcile', to: 'reconcile_loans#reconcile_loans', as: :reconcile_loans
  post '/loans/reconcile/draft', to: 'reconcile_loans#store_reconcile_loans', as: :store_reconcile_loans
  resources :rosters, only: [], path: 'rosters', controller: 'confirm_rosters' do
    post 'confirm', on: :collection, action: :confirm_rosters, as: :confirm_rosters
  end
  scope path: '/positions' do
    post 'duplicate', to: 'duplicate_positions#duplicate_positions', as: :duplicate_positions
  end
  scope controller: :activate_trainings, path: '/trainings' do
    post 'activate', action: :activate_trainings, as: :activate_trainings
  end
  scope path: '/addresses' do
    post 'unlock', to: 'unlock_addresses#unlock_addresses', as: :unlock_addresses
  end
  match('/budgets/tally', to: 'tally_budgets#tally_budgets', via: :post, as: :tally_budgets)
  post '/payments/publish', to: 'publish_payments#publish_payments', as: :publish_payments
  scope controller: :reserve_pledges, path: '/pledges' do
    post 'reserve', action: :reserve_pledges, as: :reserve_pledges
  end
  scope path: '/vouchers' do
    post 'reassign', to: 'reassign_vouchers#reassign_vouchers', as: :reassign_vouchers
  end
  post '/reservations/extend', to: 'extend_reservations#extend_reservations', as: :extend_reservations
  scope controller: :restore_visits, path: '/visits' do
    post 'restore', action: :restore_visits, as: :restore_visits
  end
  scope path: '/vouchers' do
    post 'lock', to: 'lock_vouchers#lock_vouchers', as: :lock_vouchers
  end
  scope controller: :suspend_suppliers, path: '/suppliers' do
    post 'suspend', action: :suspend_suppliers, as: :suspend_suppliers
  end
  scope path: '/transfers' do
    post 'pause', to: 'pause_transfers#pause_transfers', as: :pause_transfers
  end
  post '/wishlists/detail', to: 'detail_wishlists#detail_wishlists', as: :detail_wishlists
  post '/stores/suspend', to: 'suspend_stores#suspend_stores', as: :suspend_stores
  match('/appointments/activate', to: 'activate_appointments#activate_appointments', via: :post, as: :activate_appointments)
  post '/registrations/archive', to: 'archive_registrations#archive_registrations', as: :archive_registrations
  match('/registrations/track', to: 'track_registrations#track_registrations', via: :post, as: :track_registrations)
  scope path: '/workorders' do
    post 'reopen', to: 'reopen_workorders#reopen_workorders', as: :reopen_workorders
  end
  scope path: '/articles' do
    post 'show', to: 'show_articles#show_articles', as: :show_articles
  end
  post '/accounts/reschedule', to: 'reschedule_accounts#reschedule_accounts', as: :reschedule_accounts
  post '/segments/assign', to: 'assign_segments#assign_segments', as: :assign_segments
  scope controller: :detail_plans, path: '/plans' do
    post 'detail', action: :detail_plans, as: :detail_plans
  end
  post '/receipts/prioritize', to: 'prioritize_receipts#prioritize_receipts', as: :prioritize_receipts
  scope controller: :detail_vendors, path: '/vendors' do
    post 'detail', action: :detail_vendors, as: :detail_vendors
  end
  post '/batches/schedule', to: 'schedule_batches#schedule_batches', as: :schedule_batches
  resources :tasks, only: [], path: 'tasks', controller: 'reconcile_tasks' do
    post 'reconcile', on: :collection, action: :reconcile_tasks, as: :reconcile_tasks
  end
  scope path: '/campaigns' do
    post 'merge', to: 'merge_campaigns#merge_campaigns', as: :merge_campaigns
  end
  scope path: '/inspections' do
    post 'resume', to: 'resume_inspections#resume_inspections', as: :resume_inspections
  end
  scope controller: :notify_quotes, path: '/quotes' do
    post 'notify', action: :notify_quotes, as: :notify_quotes
  end
  post '/quotes/notify/draft', to: 'notify_quotes#store_notify_quotes', as: :store_notify_quotes
  scope controller: :restore_packages, path: '/packages' do
    post 'restore', action: :restore_packages, as: :restore_packages
  end
  post '/positions/rank', to: 'rank_positions#rank_positions', as: :rank_positions
  scope controller: :unlock_credits, path: '/credits' do
    post 'unlock', action: :unlock_credits, as: :unlock_credits
  end
  match('/clinics/confirm', to: 'confirm_clinics#confirm_clinics', via: :post, as: :confirm_clinics)
  resources :parcels, only: [], path: 'parcels', controller: 'notify_parcels' do
    post 'notify', on: :collection, action: :notify_parcels, as: :notify_parcels
  end
  scope controller: :schedule_addresses, path: '/addresses' do
    post 'schedule', action: :schedule_addresses, as: :schedule_addresses
  end
  scope path: '/accounts' do
    post 'extend', to: 'extend_accounts#extend_accounts', as: :extend_accounts
  end
  scope controller: :review_enrollments, path: '/enrollments' do
    post 'review', action: :review_enrollments, as: :review_enrollments
  end
  scope controller: :review_workorders, path: '/workorders' do
    post 'review', action: :review_workorders, as: :review_workorders
  end
  scope path: '/reservations' do
    post 'reassign', to: 'reassign_reservations#reassign_reservations', as: :reassign_reservations
  end
  post '/prices/pin', to: 'pin_prices#pin_prices', as: :pin_prices
  scope controller: :archive_vehicles, path: '/vehicles' do
    post 'archive', action: :archive_vehicles, as: :archive_vehicles
  end
  scope controller: :show_plans, path: '/plans' do
    post 'show', action: :show_plans, as: :show_plans
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'schedule_dispatches' do
    post 'schedule', on: :collection, action: :schedule_dispatches, as: :schedule_dispatches
  end
  scope path: '/loans' do
    post 'suspend', to: 'suspend_loans#suspend_loans', as: :suspend_loans
  end
  scope path: '/promotions' do
    post 'split', to: 'split_promotions#split_promotions', as: :split_promotions
  end
  resources :carts, only: [], path: 'carts', controller: 'assign_carts' do
    post 'assign', on: :collection, action: :assign_carts, as: :assign_carts
  end
  scope path: '/lessons' do
    post 'cancel', to: 'cancel_lessons#cancel_lessons', as: :cancel_lessons
  end
  scope path: '/periods' do
    post 'batch', to: 'batch_periods#batch_periods', as: :batch_periods
  end
  post '/packages/publish', to: 'publish_packages#publish_packages', as: :publish_packages
  post '/subscriptions/split/*id', to: 'split_subscriptions#split_subscriptions', as: :split_subscriptions, format: false
  scope path: '/terms' do
    post 'assign', to: 'assign_terms#assign_terms', as: :assign_terms
  end
  scope path: '/terms' do
    post 'plan', to: 'plan_terms#plan_terms', as: :plan_terms
  end
  scope controller: :reschedule_budgets, path: '/budgets' do
    post 'reschedule', action: :reschedule_budgets, as: :reschedule_budgets
  end
  scope controller: :pause_programs, path: '/programs' do
    post 'pause', action: :pause_programs, as: :pause_programs
  end
  scope controller: :duplicate_categories, path: '/categories' do
    post 'duplicate', action: :duplicate_categories, as: :duplicate_categories
  end
  scope path: '/prescriptions' do
    post 'reopen', to: 'reopen_prescriptions#reopen_prescriptions', as: :reopen_prescriptions
  end
  match('/listings/hold', to: 'hold_listings#hold_listings', via: :post, as: :hold_listings)
  scope controller: :reschedule_facilities, path: '/facilities' do
    post 'reschedule', action: :reschedule_facilities, as: :reschedule_facilities
  end
  scope controller: :create_memberships, path: '/memberships' do
    post 'create', action: :create_memberships, as: :create_memberships
  end
  post '/seasons/pin', to: 'pin_seasons#pin_seasons', as: :pin_seasons
  scope controller: :reconcile_registrations, path: '/registrations' do
    post 'reconcile', action: :reconcile_registrations, as: :reconcile_registrations
  end
  resources :contacts, only: [], path: 'contacts', controller: 'pin_contacts' do
    post 'pin', on: :collection, action: :pin_contacts, as: :pin_contacts
  end
  match('/discounts/track', to: 'track_discounts#track_discounts', via: :post, as: :track_discounts)
  match('/deposits/approve', to: 'approve_deposits#approve_deposits', via: :post, as: :approve_deposits)
  scope path: '/vendors' do
    post 'publish', to: 'publish_vendors#publish_vendors', as: :publish_vendors
  end
  scope path: '/balances' do
    post 'plan', to: 'plan_balances#plan_balances', as: :plan_balances
  end
  post '/tickets/activate', to: 'activate_tickets#activate_tickets', as: :activate_tickets
  resources :vendors, only: [], path: 'vendors', controller: 'summarize_vendors' do
    post 'summarize', on: :collection, action: :summarize_vendors, as: :summarize_vendors
  end
  post '/vendors/summarize/draft', to: 'summarize_vendors#store_summarize_vendors', as: :store_summarize_vendors
  scope controller: :settle_terms, path: '/terms' do
    post 'settle', action: :settle_terms, as: :settle_terms
  end
  match('/contracts/detail', to: 'detail_contracts#detail_contracts', via: :post, as: :detail_contracts)
  scope path: '/balances' do
    post 'update', to: 'update_balances#update_balances', as: :update_balances
  end
  scope path: '/clinics' do
    post 'publish', to: 'publish_clinics#publish_clinics', as: :publish_clinics
  end
  scope controller: :schedule_donations, path: '/donations' do
    post 'schedule', action: :schedule_donations, as: :schedule_donations
  end
  scope path: '/benefits' do
    post 'confirm', to: 'confirm_benefits#confirm_benefits', as: :confirm_benefits
  end
  post '/terms/finalize', to: 'finalize_terms#finalize_terms', as: :finalize_terms
  match('/vehicles/track', to: 'track_vehicles#track_vehicles', via: :post, as: :track_vehicles)
  match('/projects/confirm', to: 'confirm_projects#confirm_projects', via: :post, as: :confirm_projects)
  scope path: '/milestones' do
    post 'review', to: 'review_milestones#review_milestones', as: :review_milestones
  end
  post '/parcels/lock', to: 'lock_parcels#lock_parcels', as: :lock_parcels
  scope controller: :tally_drivers, path: '/drivers' do
    post 'tally', action: :tally_drivers, as: :tally_drivers
  end
  scope path: '/projects' do
    post 'assign', to: 'assign_projects#assign_projects', as: :assign_projects
  end
  scope path: '/patients' do
    post 'close', to: 'close_patients#close_patients', as: :close_patients
  end
  scope controller: :batch_vouchers, path: '/vouchers' do
    post 'batch', action: :batch_vouchers, as: :batch_vouchers
  end
  match('/coupons/reassign', to: 'reassign_coupons#reassign_coupons', via: :post, as: :reassign_coupons)
  match('/reservations/price/*id', to: 'price_reservations#price_reservations', via: :post, as: :price_reservations, format: false)
  scope path: '/vendors' do
    post 'merge', to: 'merge_vendors#merge_vendors', as: :merge_vendors
  end
  resources :shifts, only: [], path: 'shifts', controller: 'publish_shifts' do
    post 'publish', on: :collection, action: :publish_shifts, as: :publish_shifts
  end
  scope controller: :split_assets, path: '/assets' do
    post 'split', action: :split_assets, as: :split_assets
  end
  scope controller: :track_customers, path: '/customers' do
    post 'track', action: :track_customers, as: :track_customers
  end
  scope controller: :price_estimates, path: '/estimates' do
    post 'price', action: :price_estimates, as: :price_estimates
  end
  post '/accounts/lock', to: 'lock_accounts#lock_accounts', as: :lock_accounts
  post '/loans/pause', to: 'pause_loans#pause_loans', as: :pause_loans
  match('/deliveries/review', to: 'review_deliveries#review_deliveries', via: :post, as: :review_deliveries)
  scope controller: :schedule_transfers, path: '/transfers' do
    post 'schedule', action: :schedule_transfers, as: :schedule_transfers
  end
  match('/visits/reschedule', to: 'reschedule_visits#reschedule_visits', via: :post, as: :reschedule_visits)
  post '/visits/reschedule/draft', to: 'reschedule_visits#store_reschedule_visits', as: :store_reschedule_visits
  resources :deposits, only: [], path: 'deposits', controller: 'activate_deposits' do
    post 'activate', on: :collection, action: :activate_deposits, as: :activate_deposits
  end
  post '/deposits/activate/draft', to: 'activate_deposits#store_activate_deposits', as: :store_activate_deposits
  scope path: '/accounts' do
    post 'archive', to: 'archive_accounts#archive_accounts', as: :archive_accounts
  end
  scope controller: :pause_courses, path: '/courses' do
    post 'pause', action: :pause_courses, as: :pause_courses
  end
  scope path: '/portfolios' do
    post 'pause', to: 'pause_portfolios#pause_portfolios', as: :pause_portfolios
  end
  scope path: '/tours' do
    post 'pin', to: 'pin_tours#pin_tours', as: :pin_tours
  end
  scope path: '/claims' do
    post 'extend/*id', to: 'extend_claims#extend_claims', as: :extend_claims, format: false
  end
  resources :tenants, only: [], path: 'tenants', controller: 'publish_tenants' do
    post 'publish', on: :collection, action: :publish_tenants, as: :publish_tenants
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'settle_vouchers' do
    post 'settle', on: :collection, action: :settle_vouchers, as: :settle_vouchers
  end
  scope controller: :show_guests, path: '/guests' do
    post 'show/*id', action: :show_guests, as: :show_guests, format: false
  end
  scope controller: :restore_tasks, path: '/tasks' do
    post 'restore', action: :restore_tasks, as: :restore_tasks
  end
  scope controller: :publish_reviews, path: '/reviews' do
    post 'publish', action: :publish_reviews, as: :publish_reviews
  end
  scope controller: :reassign_promotions, path: '/promotions' do
    post 'reassign', action: :reassign_promotions, as: :reassign_promotions
  end
  scope path: '/branches' do
    post 'notify', to: 'notify_branches#notify_branches', as: :notify_branches
  end
  scope controller: :batch_shifts, path: '/shifts' do
    post 'batch', action: :batch_shifts, as: :batch_shifts
  end
  match('/channels/show', to: 'show_channels#show_channels', via: :post, as: :show_channels)
  scope controller: :rank_projects, path: '/projects' do
    post 'rank', action: :rank_projects, as: :rank_projects
  end
  scope path: '/bids' do
    post 'notify', to: 'notify_bids#notify_bids', as: :notify_bids
  end
  scope path: '/installments' do
    post 'create', to: 'create_installments#create_installments', as: :create_installments
  end
  post '/tasks/merge', to: 'merge_tasks#merge_tasks', as: :merge_tasks
  post '/devices/suspend', to: 'suspend_devices#suspend_devices', as: :suspend_devices
  scope controller: :reserve_contracts, path: '/contracts' do
    post 'reserve', action: :reserve_contracts, as: :reserve_contracts
  end
  scope controller: :activate_locations, path: '/locations' do
    post 'activate', action: :activate_locations, as: :activate_locations
  end
  resources :itineraries, only: [], path: 'itineraries', controller: 'resume_itineraries' do
    post 'resume', on: :collection, action: :resume_itineraries, as: :resume_itineraries
  end
  post '/memberships/finalize', to: 'finalize_memberships#finalize_memberships', as: :finalize_memberships
  resources :reviews, only: [], path: 'reviews', controller: 'list_reviews' do
    post 'list', on: :collection, action: :list_reviews, as: :list_reviews
  end
  scope controller: :restore_drivers, path: '/drivers' do
    post 'restore', action: :restore_drivers, as: :restore_drivers
  end
  scope path: '/enrollments' do
    post 'finalize', to: 'finalize_enrollments#finalize_enrollments', as: :finalize_enrollments
  end
  match('/balances/lock', to: 'lock_balances#lock_balances', via: :post, as: :lock_balances)
  scope path: '/articles' do
    post 'notify', to: 'notify_articles#notify_articles', as: :notify_articles
  end
  post '/surveys/reopen', to: 'reopen_surveys#reopen_surveys', as: :reopen_surveys
  scope path: '/promotions' do
    post 'price', to: 'price_promotions#price_promotions', as: :price_promotions
  end
  scope path: '/prices' do
    post 'rate', to: 'rate_prices#rate_prices', as: :rate_prices
  end
  scope controller: :resume_segments, path: '/segments' do
    post 'resume', action: :resume_segments, as: :resume_segments
  end
  scope controller: :resume_badges, path: '/badges' do
    post 'resume', action: :resume_badges, as: :resume_badges
  end
  resources :donations, only: [], path: 'donations', controller: 'rate_donations' do
    post 'rate', on: :collection, action: :rate_donations, as: :rate_donations
  end
  scope path: '/agreements' do
    post 'suspend', to: 'suspend_agreements#suspend_agreements', as: :suspend_agreements
  end
  scope controller: :approve_courses, path: '/courses' do
    post 'approve', action: :approve_courses, as: :approve_courses
  end
  post '/prices/submit', to: 'submit_prices#submit_prices', as: :submit_prices
  scope controller: :unlock_payouts, path: '/payouts' do
    post 'unlock', action: :unlock_payouts, as: :unlock_payouts
  end
  post '/payouts/unlock/draft', to: 'unlock_payouts#store_unlock_payouts', as: :store_unlock_payouts
  scope controller: :reopen_wishlists, path: '/wishlists' do
    post 'reopen', action: :reopen_wishlists, as: :reopen_wishlists
  end
  post '/vendors/reconcile', to: 'reconcile_vendors#reconcile_vendors', as: :reconcile_vendors
  resources :rewards, only: [], path: 'rewards', controller: 'archive_rewards' do
    post 'archive', on: :collection, action: :archive_rewards, as: :archive_rewards
  end
  post '/deliveries/rate', to: 'rate_deliveries#rate_deliveries', as: :rate_deliveries
  post '/installments/confirm/*id', to: 'confirm_installments#confirm_installments', as: :confirm_installments, format: false
  resources :leads, only: [], path: 'leads', controller: 'extend_leads' do
    post 'extend', on: :collection, action: :extend_leads, as: :extend_leads
  end
  scope controller: :schedule_deliveries, path: '/deliveries' do
    post 'schedule', action: :schedule_deliveries, as: :schedule_deliveries
  end
  scope controller: :rank_courses, path: '/courses' do
    post 'rank', action: :rank_courses, as: :rank_courses
  end
  scope path: '/branches' do
    post 'rate', to: 'rate_branches#rate_branches', as: :rate_branches
  end
  scope path: '/transfers' do
    post 'suspend', to: 'suspend_transfers#suspend_transfers', as: :suspend_transfers
  end
  resources :collections, only: [], path: 'collections', controller: 'transfer_collections' do
    post 'transfer', on: :collection, action: :transfer_collections, as: :transfer_collections
  end
  resources :rosters, only: [], path: 'rosters', controller: 'duplicate_rosters' do
    post 'duplicate', on: :collection, action: :duplicate_rosters, as: :duplicate_rosters
  end
  match('/batches/finalize', to: 'finalize_batches#finalize_batches', via: :post, as: :finalize_batches)
  match('/enrollments/transfer', to: 'transfer_enrollments#transfer_enrollments', via: :post, as: :transfer_enrollments)
  match('/departments/settle', to: 'settle_departments#settle_departments', via: :post, as: :settle_departments)
  match('/loans/track', to: 'track_loans#track_loans', via: :post, as: :track_loans)
  scope controller: :settle_pickups, path: '/pickups' do
    post 'settle', action: :settle_pickups, as: :settle_pickups
  end
  post '/estimates/suspend', to: 'suspend_estimates#suspend_estimates', as: :suspend_estimates
  match('/tenants/activate', to: 'activate_tenants#activate_tenants', via: :post, as: :activate_tenants)
  post '/categories/show', to: 'show_categories#show_categories', as: :show_categories
  post '/drivers/schedule', to: 'schedule_drivers#schedule_drivers', as: :schedule_drivers
  post '/drivers/schedule/draft', to: 'schedule_drivers#store_schedule_drivers', as: :store_schedule_drivers
  scope path: '/terms' do
    post 'list', to: 'list_terms#list_terms', as: :list_terms
  end
  scope path: '/plans' do
    post 'merge', to: 'merge_plans#merge_plans', as: :merge_plans
  end
  scope path: '/purchases' do
    post 'hold', to: 'hold_purchases#hold_purchases', as: :hold_purchases
  end
  post '/purchases/hold/draft', to: 'hold_purchases#store_hold_purchases', as: :store_hold_purchases
  scope path: '/guests' do
    post 'review', to: 'review_guests#review_guests', as: :review_guests
  end
  post '/assets/activate', to: 'activate_assets#activate_assets', as: :activate_assets
  scope controller: :approve_orders, path: '/orders' do
    post 'approve', action: :approve_orders, as: :approve_orders
  end
  post '/purchases/reopen', to: 'reopen_purchases#reopen_purchases', as: :reopen_purchases
  resources :trips, only: [], path: 'trips', controller: 'review_trips' do
    post 'review', on: :collection, action: :review_trips, as: :review_trips
  end
  match('/forecasts/track', to: 'track_forecasts#track_forecasts', via: :post, as: :track_forecasts)
  post '/locations/unlock', to: 'unlock_locations#unlock_locations', as: :unlock_locations
  scope controller: :update_patients, path: '/patients' do
    post 'update', action: :update_patients, as: :update_patients
  end
  scope path: '/tasks' do
    post 'activate', to: 'activate_tasks#activate_tasks', as: :activate_tasks
  end
  resources :payments, only: [], path: 'payments', controller: 'show_payments' do
    post 'show', on: :collection, action: :show_payments, as: :show_payments
  end
  match('/collections/publish', to: 'publish_collections#publish_collections', via: :post, as: :publish_collections)
  scope path: '/benefits' do
    post 'unlock', to: 'unlock_benefits#unlock_benefits', as: :unlock_benefits
  end
  resources :orders, only: [], path: 'orders', controller: 'unlock_orders' do
    post 'unlock', on: :collection, action: :unlock_orders, as: :unlock_orders
  end
  scope controller: :schedule_parcels, path: '/parcels' do
    post 'schedule', action: :schedule_parcels, as: :schedule_parcels
  end
  match('/portfolios/reassign', to: 'reassign_portfolios#reassign_portfolios', via: :post, as: :reassign_portfolios)
  resources :addresses, only: [], path: 'addresses', controller: 'hold_addresses' do
    post 'hold', on: :collection, action: :hold_addresses, as: :hold_addresses
  end
  match('/partners/reopen', to: 'reopen_partners#reopen_partners', via: :post, as: :reopen_partners)
  scope controller: :tally_bookings, path: '/bookings' do
    post 'tally/*id', action: :tally_bookings, as: :tally_bookings, format: false
  end
  match('/menus/confirm', to: 'confirm_menus#confirm_menus', via: :post, as: :confirm_menus)
  post '/menus/confirm/draft', to: 'confirm_menus#store_confirm_menus', as: :store_confirm_menus
  post '/tenants/pin', to: 'pin_tenants#pin_tenants', as: :pin_tenants
  scope controller: :restore_deposits, path: '/deposits' do
    post 'restore', action: :restore_deposits, as: :restore_deposits
  end
  match('/subscriptions/hold/*id', to: 'hold_subscriptions#hold_subscriptions', via: :post, as: :hold_subscriptions, format: false)
  post '/reviews/settle', to: 'settle_reviews#settle_reviews', as: :settle_reviews
  resources :devices, only: [], path: 'devices', controller: 'submit_devices' do
    post 'submit', on: :collection, action: :submit_devices, as: :submit_devices
  end
  scope path: '/enrollments' do
    post 'track', to: 'track_enrollments#track_enrollments', as: :track_enrollments
  end
  scope controller: :review_badges, path: '/badges' do
    post 'review', action: :review_badges, as: :review_badges
  end
  post '/carts/reopen', to: 'reopen_carts#reopen_carts', as: :reopen_carts
  scope path: '/rewards' do
    post 'cancel', to: 'cancel_rewards#cancel_rewards', as: :cancel_rewards
  end
  resources :deposits, only: [], path: 'deposits', controller: 'rate_deposits' do
    post 'rate', on: :collection, action: :rate_deposits, as: :rate_deposits
  end
  post '/clinics/batch', to: 'batch_clinics#batch_clinics', as: :batch_clinics
  resources :categories, only: [], path: 'categories', controller: 'create_categories' do
    post 'create', on: :collection, action: :create_categories, as: :create_categories
  end
  match('/deliveries/list', to: 'list_deliveries#list_deliveries', via: :post, as: :list_deliveries)
  scope path: '/customers' do
    post 'lock', to: 'lock_customers#lock_customers', as: :lock_customers
  end
  scope path: '/fleets' do
    post 'close', to: 'close_fleets#close_fleets', as: :close_fleets
  end
  post '/plans/notify', to: 'notify_plans#notify_plans', as: :notify_plans
  post '/badges/reassign', to: 'reassign_badges#reassign_badges', as: :reassign_badges
  match('/estimates/list', to: 'list_estimates#list_estimates', via: :post, as: :list_estimates)
  post '/estimates/list/draft', to: 'list_estimates#store_list_estimates', as: :store_list_estimates
  scope controller: :list_forecasts, path: '/forecasts' do
    post 'list', action: :list_forecasts, as: :list_forecasts
  end
  scope controller: :rate_claims, path: '/claims' do
    post 'rate', action: :rate_claims, as: :rate_claims
  end
  match('/packages/summarize', to: 'summarize_packages#summarize_packages', via: :post, as: :summarize_packages)
  scope controller: :notify_portfolios, path: '/portfolios' do
    post 'notify', action: :notify_portfolios, as: :notify_portfolios
  end
  resources :facilities, only: [], path: 'facilities', controller: 'cancel_facilities' do
    post 'cancel', on: :collection, action: :cancel_facilities, as: :cancel_facilities
  end
  post '/units/merge/*id', to: 'merge_units#merge_units', as: :merge_units, format: false
  resources :credits, only: [], path: 'credits', controller: 'notify_credits' do
    post 'notify/*id', on: :collection, action: :notify_credits, as: :notify_credits, format: false
  end
  post '/parcels/split', to: 'split_parcels#split_parcels', as: :split_parcels
  scope path: '/proposals' do
    post 'assign', to: 'assign_proposals#assign_proposals', as: :assign_proposals
  end
  match('/vendors/settle', to: 'settle_vendors#settle_vendors', via: :post, as: :settle_vendors)
  post '/memberships/resume', to: 'resume_memberships#resume_memberships', as: :resume_memberships
  scope path: '/memberships' do
    post 'reopen', to: 'reopen_memberships#reopen_memberships', as: :reopen_memberships
  end
  scope controller: :unlock_coupons, path: '/coupons' do
    post 'unlock', action: :unlock_coupons, as: :unlock_coupons
  end
  post '/itineraries/confirm/*id', to: 'confirm_itineraries#confirm_itineraries', as: :confirm_itineraries, format: false
  scope path: '/deliveries' do
    post 'unlock', to: 'unlock_deliveries#unlock_deliveries', as: :unlock_deliveries
  end
  post '/clinics/track', to: 'track_clinics#track_clinics', as: :track_clinics
  post '/claims/batch', to: 'batch_claims#batch_claims', as: :batch_claims
  scope controller: :update_coupons, path: '/coupons' do
    post 'update', action: :update_coupons, as: :update_coupons
  end
  match('/partners/restore', to: 'restore_partners#restore_partners', via: :post, as: :restore_partners)
  scope controller: :create_events, path: '/events' do
    post 'create', action: :create_events, as: :create_events
  end
  scope path: '/quotes' do
    post 'rate', to: 'rate_quotes#rate_quotes', as: :rate_quotes
  end
  scope path: '/leads' do
    post 'list', to: 'list_leads#list_leads', as: :list_leads
  end
  post '/invoices/estimate', to: 'estimate_invoices#estimate_invoices', as: :estimate_invoices
  match('/portfolios/finalize', to: 'finalize_portfolios#finalize_portfolios', via: :post, as: :finalize_portfolios)
  scope controller: :split_collections, path: '/collections' do
    post 'split/*id', action: :split_collections, as: :split_collections, format: false
  end
  scope controller: :schedule_segments, path: '/segments' do
    post 'schedule', action: :schedule_segments, as: :schedule_segments
  end
  scope controller: :plan_proposals, path: '/proposals' do
    post 'plan', action: :plan_proposals, as: :plan_proposals
  end
  post '/parcels/prioritize', to: 'prioritize_parcels#prioritize_parcels', as: :prioritize_parcels
  match('/deposits/create', to: 'create_deposits#create_deposits', via: :post, as: :create_deposits)
  scope controller: :detail_credits, path: '/credits' do
    post 'detail', action: :detail_credits, as: :detail_credits
  end
  resources :installments, only: [], path: 'installments', controller: 'approve_installments' do
    post 'approve', on: :collection, action: :approve_installments, as: :approve_installments
  end
  resources :rentals, only: [], path: 'rentals', controller: 'batch_rentals' do
    post 'batch', on: :collection, action: :batch_rentals, as: :batch_rentals
  end
  scope controller: :finalize_deliveries, path: '/deliveries' do
    post 'finalize', action: :finalize_deliveries, as: :finalize_deliveries
  end
  resources :workorders, only: [], path: 'workorders', controller: 'activate_workorders' do
    post 'activate', on: :collection, action: :activate_workorders, as: :activate_workorders
  end
  scope path: '/grants' do
    post 'archive', to: 'archive_grants#archive_grants', as: :archive_grants
  end
  scope controller: :plan_collections, path: '/collections' do
    post 'plan', action: :plan_collections, as: :plan_collections
  end
  scope controller: :extend_periods, path: '/periods' do
    post 'extend', action: :extend_periods, as: :extend_periods
  end
  match('/balances/reschedule', to: 'reschedule_balances#reschedule_balances', via: :post, as: :reschedule_balances)
  post '/workorders/create', to: 'create_workorders#create_workorders', as: :create_workorders
  post '/enrollments/reschedule', to: 'reschedule_enrollments#reschedule_enrollments', as: :reschedule_enrollments
  scope path: '/proposals' do
    post 'detail', to: 'detail_proposals#detail_proposals', as: :detail_proposals
  end
  scope controller: :settle_donations, path: '/donations' do
    post 'settle', action: :settle_donations, as: :settle_donations
  end
  scope controller: :plan_channels, path: '/channels' do
    post 'plan', action: :plan_channels, as: :plan_channels
  end
  scope path: '/enrollments' do
    post 'close', to: 'close_enrollments#close_enrollments', as: :close_enrollments
  end
  scope path: '/forecasts' do
    post 'summarize', to: 'summarize_forecasts#summarize_forecasts', as: :summarize_forecasts
  end
  post '/forecasts/summarize/draft', to: 'summarize_forecasts#store_summarize_forecasts', as: :store_summarize_forecasts
  scope controller: :restore_units, path: '/units' do
    post 'restore', action: :restore_units, as: :restore_units
  end
  post '/seasons/prioritize', to: 'prioritize_seasons#prioritize_seasons', as: :prioritize_seasons
  post '/carriers/approve', to: 'approve_carriers#approve_carriers', as: :approve_carriers
  match('/positions/review', to: 'review_positions#review_positions', via: :post, as: :review_positions)
  match('/tasks/approve', to: 'approve_tasks#approve_tasks', via: :post, as: :approve_tasks)
  post '/receipts/detail', to: 'detail_receipts#detail_receipts', as: :detail_receipts
  scope controller: :reopen_discounts, path: '/discounts' do
    post 'reopen', action: :reopen_discounts, as: :reopen_discounts
  end
  post '/fulfillments/price', to: 'price_fulfillments#price_fulfillments', as: :price_fulfillments
  scope controller: :extend_enrollments, path: '/enrollments' do
    post 'extend', action: :extend_enrollments, as: :extend_enrollments
  end
  match('/tenants/reopen', to: 'reopen_tenants#reopen_tenants', via: :post, as: :reopen_tenants)
  scope path: '/bookings' do
    post 'list', to: 'list_bookings#list_bookings', as: :list_bookings
  end
  scope controller: :cancel_forecasts, path: '/forecasts' do
    post 'cancel/*id', action: :cancel_forecasts, as: :cancel_forecasts, format: false
  end
  scope controller: :list_courses, path: '/courses' do
    post 'list', action: :list_courses, as: :list_courses
  end
  post '/warranties/settle', to: 'settle_warranties#settle_warranties', as: :settle_warranties
  scope controller: :unlock_assets, path: '/assets' do
    post 'unlock', action: :unlock_assets, as: :unlock_assets
  end
  match('/bookings/create', to: 'create_bookings#create_bookings', via: :post, as: :create_bookings)
  match('/fulfillments/show', to: 'show_fulfillments#show_fulfillments', via: :post, as: :show_fulfillments)
  post '/payments/tally', to: 'tally_payments#tally_payments', as: :tally_payments
  post '/leases/plan', to: 'plan_leases#plan_leases', as: :plan_leases
  resources :products, only: [], path: 'products', controller: 'rank_products' do
    post 'rank', on: :collection, action: :rank_products, as: :rank_products
  end
  scope path: '/customers' do
    post 'submit', to: 'submit_customers#submit_customers', as: :submit_customers
  end
  scope path: '/inspections' do
    post 'reschedule', to: 'reschedule_inspections#reschedule_inspections', as: :reschedule_inspections
  end
  match('/enrollments/tally', to: 'tally_enrollments#tally_enrollments', via: :post, as: :tally_enrollments)
  scope path: '/terms' do
    post 'cancel', to: 'cancel_terms#cancel_terms', as: :cancel_terms
  end
  scope controller: :duplicate_budgets, path: '/budgets' do
    post 'duplicate/*id', action: :duplicate_budgets, as: :duplicate_budgets, format: false
  end
  resources :purchases, only: [], path: 'purchases', controller: 'submit_purchases' do
    post 'submit', on: :collection, action: :submit_purchases, as: :submit_purchases
  end
  scope controller: :batch_seasons, path: '/seasons' do
    post 'batch', action: :batch_seasons, as: :batch_seasons
  end
  scope controller: :suspend_purchases, path: '/purchases' do
    post 'suspend', action: :suspend_purchases, as: :suspend_purchases
  end
  scope path: '/lots' do
    post 'archive', to: 'archive_lots#archive_lots', as: :archive_lots
  end
  post '/lots/archive/draft', to: 'archive_lots#store_archive_lots', as: :store_archive_lots
  post '/bookings/pause', to: 'pause_bookings#pause_bookings', as: :pause_bookings
  resources :collections, only: [], path: 'collections', controller: 'review_collections' do
    post 'review', on: :collection, action: :review_collections, as: :review_collections
  end
  post '/collections/review/draft', to: 'review_collections#store_review_collections', as: :store_review_collections
  scope controller: :pause_allocations, path: '/allocations' do
    post 'pause', action: :pause_allocations, as: :pause_allocations
  end
  match('/promotions/show', to: 'show_promotions#show_promotions', via: :post, as: :show_promotions)
  post '/leases/reconcile', to: 'reconcile_leases#reconcile_leases', as: :reconcile_leases
  scope path: '/vehicles' do
    post 'reschedule', to: 'reschedule_vehicles#reschedule_vehicles', as: :reschedule_vehicles
  end
  scope path: '/batches' do
    post 'assign', to: 'assign_batches#assign_batches', as: :assign_batches
  end
  post '/benefits/approve', to: 'approve_benefits#approve_benefits', as: :approve_benefits
  post '/fulfillments/reassign', to: 'reassign_fulfillments#reassign_fulfillments', as: :reassign_fulfillments
  match('/contacts/schedule', to: 'schedule_contacts#schedule_contacts', via: :post, as: :schedule_contacts)
  scope controller: :batch_categories, path: '/categories' do
    post 'batch', action: :batch_categories, as: :batch_categories
  end
  resources :plans, only: [], path: 'plans', controller: 'estimate_plans' do
    post 'estimate', on: :collection, action: :estimate_plans, as: :estimate_plans
  end
  scope path: '/registrations' do
    post 'confirm', to: 'confirm_registrations#confirm_registrations', as: :confirm_registrations
  end
  scope path: '/deliveries' do
    post 'approve', to: 'approve_deliveries#approve_deliveries', as: :approve_deliveries
  end
  post '/projects/plan', to: 'plan_projects#plan_projects', as: :plan_projects
  scope path: '/packages' do
    post 'resume', to: 'resume_packages#resume_packages', as: :resume_packages
  end
  post '/packages/resume/draft', to: 'resume_packages#store_resume_packages', as: :store_resume_packages
  resources :refunds, only: [], path: 'refunds', controller: 'track_refunds' do
    post 'track', on: :collection, action: :track_refunds, as: :track_refunds
  end
  post '/tasks/update', to: 'update_tasks#update_tasks', as: :update_tasks
  post '/trainings/finalize/*id', to: 'finalize_trainings#finalize_trainings', as: :finalize_trainings, format: false
  post '/periods/reopen', to: 'reopen_periods#reopen_periods', as: :reopen_periods
  match('/bookings/finalize', to: 'finalize_bookings#finalize_bookings', via: :post, as: :finalize_bookings)
  scope path: '/forecasts' do
    post 'estimate', to: 'estimate_forecasts#estimate_forecasts', as: :estimate_forecasts
  end
  scope path: '/vouchers' do
    post 'close', to: 'close_vouchers#close_vouchers', as: :close_vouchers
  end
  resources :menus, only: [], path: 'menus', controller: 'rank_menus' do
    post 'rank', on: :collection, action: :rank_menus, as: :rank_menus
  end
  match('/balances/hold', to: 'hold_balances#hold_balances', via: :post, as: :hold_balances)
  resources :proposals, only: [], path: 'proposals', controller: 'extend_proposals' do
    post 'extend', on: :collection, action: :extend_proposals, as: :extend_proposals
  end
  post '/proposals/extend/draft', to: 'extend_proposals#store_extend_proposals', as: :store_extend_proposals
  post '/menus/reserve', to: 'reserve_menus#reserve_menus', as: :reserve_menus
  post '/menus/reserve/draft', to: 'reserve_menus#store_reserve_menus', as: :store_reserve_menus
  resources :jobs, only: [], path: 'jobs', controller: 'transfer_jobs' do
    post 'transfer', on: :collection, action: :transfer_jobs, as: :transfer_jobs
  end
  scope path: '/stores' do
    post 'approve', to: 'approve_stores#approve_stores', as: :approve_stores
  end
  resources :dispatches, only: [], path: 'dispatches', controller: 'plan_dispatches' do
    post 'plan', on: :collection, action: :plan_dispatches, as: :plan_dispatches
  end
  scope path: '/courses' do
    post 'extend', to: 'extend_courses#extend_courses', as: :extend_courses
  end
  match('/reservations/reserve', to: 'reserve_reservations#reserve_reservations', via: :post, as: :reserve_reservations)
  post '/drivers/resume', to: 'resume_drivers#resume_drivers', as: :resume_drivers
  scope controller: :duplicate_leases, path: '/leases' do
    post 'duplicate', action: :duplicate_leases, as: :duplicate_leases
  end
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'reopen_fulfillments' do
    post 'reopen', on: :collection, action: :reopen_fulfillments, as: :reopen_fulfillments
  end
  scope controller: :track_partners, path: '/partners' do
    post 'track', action: :track_partners, as: :track_partners
  end
  resources :purchases, only: [], path: 'purchases', controller: 'finalize_purchases' do
    post 'finalize', on: :collection, action: :finalize_purchases, as: :finalize_purchases
  end
  post '/clinics/pause', to: 'pause_clinics#pause_clinics', as: :pause_clinics
  match('/ratings/duplicate', to: 'duplicate_ratings#duplicate_ratings', via: :post, as: :duplicate_ratings)
  scope path: '/leads' do
    post 'lock', to: 'lock_leads#lock_leads', as: :lock_leads
  end
  scope path: '/leases' do
    post 'merge', to: 'merge_leases#merge_leases', as: :merge_leases
  end
  scope controller: :confirm_workorders, path: '/workorders' do
    post 'confirm', action: :confirm_workorders, as: :confirm_workorders
  end
  scope path: '/segments' do
    post 'detail/*id', to: 'detail_segments#detail_segments', as: :detail_segments, format: false
  end
  scope path: '/pledges' do
    post 'price', to: 'price_pledges#price_pledges', as: :price_pledges
  end
  post '/leads/hold', to: 'hold_leads#hold_leads', as: :hold_leads
  post '/branches/cancel', to: 'cancel_branches#cancel_branches', as: :cancel_branches
  post '/terms/track', to: 'track_terms#track_terms', as: :track_terms
  scope path: '/programs' do
    post 'detail', to: 'detail_programs#detail_programs', as: :detail_programs
  end
  post '/benefits/suspend', to: 'suspend_benefits#suspend_benefits', as: :suspend_benefits
  match('/channels/reassign', to: 'reassign_channels#reassign_channels', via: :post, as: :reassign_channels)
  scope controller: :show_quotes, path: '/quotes' do
    post 'show', action: :show_quotes, as: :show_quotes
  end
  post '/contracts/list', to: 'list_contracts#list_contracts', as: :list_contracts
  match('/programs/list/*id', to: 'list_programs#list_programs', via: :post, as: :list_programs, format: false)
  match('/reviews/schedule', to: 'schedule_reviews#schedule_reviews', via: :post, as: :schedule_reviews)
  scope path: '/deposits' do
    post 'reserve', to: 'reserve_deposits#reserve_deposits', as: :reserve_deposits
  end
  match('/projects/lock', to: 'lock_projects#lock_projects', via: :post, as: :lock_projects)
  post '/registrations/rank', to: 'rank_registrations#rank_registrations', as: :rank_registrations
  match('/agreements/transfer', to: 'transfer_agreements#transfer_agreements', via: :post, as: :transfer_agreements)
  match('/projects/hold', to: 'hold_projects#hold_projects', via: :post, as: :hold_projects)
  resources :itineraries, only: [], path: 'itineraries', controller: 'show_itineraries' do
    post 'show', on: :collection, action: :show_itineraries, as: :show_itineraries
  end
  post '/itineraries/show/draft', to: 'show_itineraries#store_show_itineraries', as: :store_show_itineraries
  scope controller: :hold_installments, path: '/installments' do
    post 'hold', action: :hold_installments, as: :hold_installments
  end
  scope path: '/payouts' do
    post 'reschedule', to: 'reschedule_payouts#reschedule_payouts', as: :reschedule_payouts
  end
  match('/kits/rank', to: 'rank_kits#rank_kits', via: :post, as: :rank_kits)
  post '/events/reserve', to: 'reserve_events#reserve_events', as: :reserve_events
  match('/rentals/resume', to: 'resume_rentals#resume_rentals', via: :post, as: :resume_rentals)
  post '/allocations/show', to: 'show_allocations#show_allocations', as: :show_allocations
  post '/segments/price', to: 'price_segments#price_segments', as: :price_segments
  scope path: '/payments' do
    post 'confirm/*id', to: 'confirm_payments#confirm_payments', as: :confirm_payments, format: false
  end
  post '/coupons/assign', to: 'assign_coupons#assign_coupons', as: :assign_coupons
  scope controller: :split_forecasts, path: '/forecasts' do
    post 'split', action: :split_forecasts, as: :split_forecasts
  end
  scope controller: :publish_refunds, path: '/refunds' do
    post 'publish', action: :publish_refunds, as: :publish_refunds
  end
  scope path: '/addresses' do
    post 'batch', to: 'batch_addresses#batch_addresses', as: :batch_addresses
  end
  scope controller: :rank_promotions, path: '/promotions' do
    post 'rank', action: :rank_promotions, as: :rank_promotions
  end
  match('/benefits/publish', to: 'publish_benefits#publish_benefits', via: :post, as: :publish_benefits)
  post '/benefits/publish/draft', to: 'publish_benefits#store_publish_benefits', as: :store_publish_benefits
  scope controller: :reconcile_refunds, path: '/refunds' do
    post 'reconcile', action: :reconcile_refunds, as: :reconcile_refunds
  end
  scope controller: :detail_terms, path: '/terms' do
    post 'detail', action: :detail_terms, as: :detail_terms
  end
  resources :receipts, only: [], path: 'receipts', controller: 'approve_receipts' do
    post 'approve', on: :collection, action: :approve_receipts, as: :approve_receipts
  end
  scope path: '/quotes' do
    post 'settle', to: 'settle_quotes#settle_quotes', as: :settle_quotes
  end
  resources :budgets, only: [], path: 'budgets', controller: 'price_budgets' do
    post 'price', on: :collection, action: :price_budgets, as: :price_budgets
  end
  post '/locations/assign', to: 'assign_locations#assign_locations', as: :assign_locations
  scope controller: :settle_workorders, path: '/workorders' do
    post 'settle', action: :settle_workorders, as: :settle_workorders
  end
  post '/portfolios/approve', to: 'approve_portfolios#approve_portfolios', as: :approve_portfolios
  post '/pickups/restore', to: 'restore_pickups#restore_pickups', as: :restore_pickups
  scope controller: :estimate_ratings, path: '/ratings' do
    post 'estimate', action: :estimate_ratings, as: :estimate_ratings
  end
  match('/guests/reserve', to: 'reserve_guests#reserve_guests', via: :post, as: :reserve_guests)
  scope controller: :detail_shifts, path: '/shifts' do
    post 'detail', action: :detail_shifts, as: :detail_shifts
  end
  scope path: '/vendors' do
    post 'prioritize', to: 'prioritize_vendors#prioritize_vendors', as: :prioritize_vendors
  end
  resources :tickets, only: [], path: 'tickets', controller: 'extend_tickets' do
    post 'extend', on: :collection, action: :extend_tickets, as: :extend_tickets
  end
  scope path: '/fleets' do
    post 'show', to: 'show_fleets#show_fleets', as: :show_fleets
  end
  resources :wishlists, only: [], path: 'wishlists', controller: 'prioritize_wishlists' do
    post 'prioritize', on: :collection, action: :prioritize_wishlists, as: :prioritize_wishlists
  end
  post '/patients/reserve', to: 'reserve_patients#reserve_patients', as: :reserve_patients
  scope controller: :pause_carriers, path: '/carriers' do
    post 'pause', action: :pause_carriers, as: :pause_carriers
  end
  match('/kits/split', to: 'split_kits#split_kits', via: :post, as: :split_kits)
  scope path: '/discounts' do
    post 'finalize', to: 'finalize_discounts#finalize_discounts', as: :finalize_discounts
  end
  resources :customers, only: [], path: 'customers', controller: 'prioritize_customers' do
    post 'prioritize', on: :collection, action: :prioritize_customers, as: :prioritize_customers
  end
  scope path: '/budgets' do
    post 'pause', to: 'pause_budgets#pause_budgets', as: :pause_budgets
  end
  resources :assets, only: [], path: 'assets', controller: 'restore_assets' do
    post 'restore', on: :collection, action: :restore_assets, as: :restore_assets
  end
  match('/coupons/cancel', to: 'cancel_coupons#cancel_coupons', via: :post, as: :cancel_coupons)
  scope controller: :submit_bookings, path: '/bookings' do
    post 'submit', action: :submit_bookings, as: :submit_bookings
  end
  post '/articles/publish', to: 'publish_articles#publish_articles', as: :publish_articles
  match('/milestones/duplicate', to: 'duplicate_milestones#duplicate_milestones', via: :post, as: :duplicate_milestones)
  scope controller: :assign_prescriptions, path: '/prescriptions' do
    post 'assign', action: :assign_prescriptions, as: :assign_prescriptions
  end
  post '/prescriptions/assign/draft', to: 'assign_prescriptions#store_assign_prescriptions', as: :store_assign_prescriptions
  resources :fulfillments, only: [], path: 'fulfillments', controller: 'schedule_fulfillments' do
    post 'schedule', on: :collection, action: :schedule_fulfillments, as: :schedule_fulfillments
  end
  scope path: '/shifts' do
    post 'reassign', to: 'reassign_shifts#reassign_shifts', as: :reassign_shifts
  end
  scope path: '/contracts' do
    post 'schedule', to: 'schedule_contracts#schedule_contracts', as: :schedule_contracts
  end
  scope controller: :rate_portfolios, path: '/portfolios' do
    post 'rate', action: :rate_portfolios, as: :rate_portfolios
  end
  resources :appointments, only: [], path: 'appointments', controller: 'summarize_appointments' do
    post 'summarize', on: :collection, action: :summarize_appointments, as: :summarize_appointments
  end
  post '/pickups/hold', to: 'hold_pickups#hold_pickups', as: :hold_pickups
  scope path: '/lessons' do
    post 'settle', to: 'settle_lessons#settle_lessons', as: :settle_lessons
  end
  post '/courses/close', to: 'close_courses#close_courses', as: :close_courses
  scope path: '/warehouses' do
    post 'reconcile', to: 'reconcile_warehouses#reconcile_warehouses', as: :reconcile_warehouses
  end
  scope path: '/warranties' do
    post 'restore', to: 'restore_warranties#restore_warranties', as: :restore_warranties
  end
  resources :jobs, only: [], path: 'jobs', controller: 'split_jobs' do
    post 'split', on: :collection, action: :split_jobs, as: :split_jobs
  end
  scope path: '/lots' do
    post 'assign', to: 'assign_lots#assign_lots', as: :assign_lots
  end
  scope controller: :lock_tenants, path: '/tenants' do
    post 'lock', action: :lock_tenants, as: :lock_tenants
  end
  scope path: '/projects' do
    post 'review', to: 'review_projects#review_projects', as: :review_projects
  end
  post '/projects/review/draft', to: 'review_projects#store_review_projects', as: :store_review_projects
  post '/agreements/reconcile', to: 'reconcile_agreements#reconcile_agreements', as: :reconcile_agreements
  resources :lessons, only: [], path: 'lessons', controller: 'suspend_lessons' do
    post 'suspend', on: :collection, action: :suspend_lessons, as: :suspend_lessons
  end
  match('/seasons/lock', to: 'lock_seasons#lock_seasons', via: :post, as: :lock_seasons)
  scope controller: :rate_lessons, path: '/lessons' do
    post 'rate', action: :rate_lessons, as: :rate_lessons
  end
  post '/lessons/rate/draft', to: 'rate_lessons#store_rate_lessons', as: :store_rate_lessons
  resources :patients, only: [], path: 'patients', controller: 'reschedule_patients' do
    post 'reschedule/*id', on: :collection, action: :reschedule_patients, as: :reschedule_patients, format: false
  end
  match('/payments/reconcile', to: 'reconcile_payments#reconcile_payments', via: :post, as: :reconcile_payments)
  scope path: '/programs' do
    post 'activate', to: 'activate_programs#activate_programs', as: :activate_programs
  end
  scope controller: :reopen_batches, path: '/batches' do
    post 'reopen', action: :reopen_batches, as: :reopen_batches
  end
  match('/estimates/batch', to: 'batch_estimates#batch_estimates', via: :post, as: :batch_estimates)
  match('/surveys/hold', to: 'hold_surveys#hold_surveys', via: :post, as: :hold_surveys)
  scope controller: :pause_proposals, path: '/proposals' do
    post 'pause', action: :pause_proposals, as: :pause_proposals
  end
  resources :discounts, only: [], path: 'discounts', controller: 'batch_discounts' do
    post 'batch', on: :collection, action: :batch_discounts, as: :batch_discounts
  end
  match('/shipments/publish', to: 'publish_shipments#publish_shipments', via: :post, as: :publish_shipments)
  resources :quotes, only: [], path: 'quotes', controller: 'archive_quotes' do
    post 'archive', on: :collection, action: :archive_quotes, as: :archive_quotes
  end
  match('/periods/summarize', to: 'summarize_periods#summarize_periods', via: :post, as: :summarize_periods)
  scope path: '/reviews' do
    post 'restore', to: 'restore_reviews#restore_reviews', as: :restore_reviews
  end
  scope path: '/patients' do
    post 'batch', to: 'batch_patients#batch_patients', as: :batch_patients
  end
  scope controller: :reserve_registrations, path: '/registrations' do
    post 'reserve', action: :reserve_registrations, as: :reserve_registrations
  end
  match('/memberships/pause/*id', to: 'pause_memberships#pause_memberships', via: :post, as: :pause_memberships, format: false)
  post '/rewards/confirm', to: 'confirm_rewards#confirm_rewards', as: :confirm_rewards
  scope path: '/segments' do
    post 'suspend', to: 'suspend_segments#suspend_segments', as: :suspend_segments
  end
  scope path: '/carts' do
    post 'estimate', to: 'estimate_carts#estimate_carts', as: :estimate_carts
  end
  post '/carts/estimate/draft', to: 'estimate_carts#store_estimate_carts', as: :store_estimate_carts
  post '/facilities/merge', to: 'merge_facilities#merge_facilities', as: :merge_facilities
  resources :rentals, only: [], path: 'rentals', controller: 'cancel_rentals' do
    post 'cancel', on: :collection, action: :cancel_rentals, as: :cancel_rentals
  end
  scope path: '/trips' do
    post 'show', to: 'show_trips#show_trips', as: :show_trips
  end
  match('/parcels/summarize', to: 'summarize_parcels#summarize_parcels', via: :post, as: :summarize_parcels)
  scope path: '/subscriptions' do
    post 'transfer', to: 'transfer_subscriptions#transfer_subscriptions', as: :transfer_subscriptions
  end
  post '/accounts/track', to: 'track_accounts#track_accounts', as: :track_accounts
  match('/workorders/reserve', to: 'reserve_workorders#reserve_workorders', via: :post, as: :reserve_workorders)
  resources :deposits, only: [], path: 'deposits', controller: 'estimate_deposits' do
    post 'estimate', on: :collection, action: :estimate_deposits, as: :estimate_deposits
  end
  post '/visits/detail', to: 'detail_visits#detail_visits', as: :detail_visits
  scope path: '/wishlists' do
    post 'tally', to: 'tally_wishlists#tally_wishlists', as: :tally_wishlists
  end
  scope controller: :activate_products, path: '/products' do
    post 'activate', action: :activate_products, as: :activate_products
  end
  resources :clinics, only: [], path: 'clinics', controller: 'rate_clinics' do
    post 'rate', on: :collection, action: :rate_clinics, as: :rate_clinics
  end
  post '/partners/cancel', to: 'cancel_partners#cancel_partners', as: :cancel_partners
  scope path: '/enrollments' do
    post 'suspend', to: 'suspend_enrollments#suspend_enrollments', as: :suspend_enrollments
  end
  post '/returns/assign', to: 'assign_returns#assign_returns', as: :assign_returns
  scope path: '/jobs' do
    post 'finalize', to: 'finalize_jobs#finalize_jobs', as: :finalize_jobs
  end
  scope controller: :approve_shipments, path: '/shipments' do
    post 'approve', action: :approve_shipments, as: :approve_shipments
  end
  resources :periods, only: [], path: 'periods', controller: 'assign_periods' do
    post 'assign', on: :collection, action: :assign_periods, as: :assign_periods
  end
  resources :assets, only: [], path: 'assets', controller: 'approve_assets' do
    post 'approve', on: :collection, action: :approve_assets, as: :approve_assets
  end
  scope path: '/lots' do
    post 'hold', to: 'hold_lots#hold_lots', as: :hold_lots
  end
  scope path: '/parcels' do
    post 'rank', to: 'rank_parcels#rank_parcels', as: :rank_parcels
  end
  scope controller: :approve_parcels, path: '/parcels' do
    post 'approve', action: :approve_parcels, as: :approve_parcels
  end
  match('/enrollments/reserve', to: 'reserve_enrollments#reserve_enrollments', via: :post, as: :reserve_enrollments)
  scope controller: :reassign_tickets, path: '/tickets' do
    post 'reassign', action: :reassign_tickets, as: :reassign_tickets
  end
  match('/prices/cancel', to: 'cancel_prices#cancel_prices', via: :post, as: :cancel_prices)
  match('/categories/confirm', to: 'confirm_categories#confirm_categories', via: :post, as: :confirm_categories)
  scope controller: :pin_programs, path: '/programs' do
    post 'pin', action: :pin_programs, as: :pin_programs
  end
  match('/courses/review', to: 'review_courses#review_courses', via: :post, as: :review_courses)
  resources :contacts, only: [], path: 'contacts', controller: 'finalize_contacts' do
    post 'finalize', on: :collection, action: :finalize_contacts, as: :finalize_contacts
  end
  resources :clinics, only: [], path: 'clinics', controller: 'resume_clinics' do
    post 'resume', on: :collection, action: :resume_clinics, as: :resume_clinics
  end
  post '/clinics/resume/draft', to: 'resume_clinics#store_resume_clinics', as: :store_resume_clinics
  post '/appointments/publish', to: 'publish_appointments#publish_appointments', as: :publish_appointments
  scope controller: :transfer_shipments, path: '/shipments' do
    post 'transfer', action: :transfer_shipments, as: :transfer_shipments
  end
  post '/shipments/transfer/draft', to: 'transfer_shipments#store_transfer_shipments', as: :store_transfer_shipments
  scope path: '/subscriptions' do
    post 'close', to: 'close_subscriptions#close_subscriptions', as: :close_subscriptions
  end
  post '/trainings/suspend', to: 'suspend_trainings#suspend_trainings', as: :suspend_trainings
  post '/trips/archive', to: 'archive_trips#archive_trips', as: :archive_trips
  match('/lessons/activate', to: 'activate_lessons#activate_lessons', via: :post, as: :activate_lessons)
  resources :portfolios, only: [], path: 'portfolios', controller: 'reconcile_portfolios' do
    post 'reconcile', on: :collection, action: :reconcile_portfolios, as: :reconcile_portfolios
  end
  post '/returns/notify', to: 'notify_returns#notify_returns', as: :notify_returns
  post '/estimates/prioritize', to: 'prioritize_estimates#prioritize_estimates', as: :prioritize_estimates
  resources :registrations, only: [], path: 'registrations', controller: 'finalize_registrations' do
    post 'finalize/*id', on: :collection, action: :finalize_registrations, as: :finalize_registrations, format: false
  end
  scope controller: :tally_badges, path: '/badges' do
    post 'tally', action: :tally_badges, as: :tally_badges
  end
  resources :visits, only: [], path: 'visits', controller: 'notify_visits' do
    post 'notify', on: :collection, action: :notify_visits, as: :notify_visits
  end
  scope path: '/tickets' do
    post 'settle/*id', to: 'settle_tickets#settle_tickets', as: :settle_tickets, format: false
  end
  resources :milestones, only: [], path: 'milestones', controller: 'close_milestones' do
    post 'close', on: :collection, action: :close_milestones, as: :close_milestones
  end
  resources :suppliers, only: [], path: 'suppliers', controller: 'reschedule_suppliers' do
    post 'reschedule', on: :collection, action: :reschedule_suppliers, as: :reschedule_suppliers
  end
  resources :venues, only: [], path: 'venues', controller: 'summarize_venues' do
    post 'summarize', on: :collection, action: :summarize_venues, as: :summarize_venues
  end
  resources :deliveries, only: [], path: 'deliveries', controller: 'restore_deliveries' do
    post 'restore', on: :collection, action: :restore_deliveries, as: :restore_deliveries
  end
  scope path: '/wishlists' do
    post 'summarize', to: 'summarize_wishlists#summarize_wishlists', as: :summarize_wishlists
  end
  scope path: '/forecasts' do
    post 'plan', to: 'plan_forecasts#plan_forecasts', as: :plan_forecasts
  end
  match('/tickets/prioritize', to: 'prioritize_tickets#prioritize_tickets', via: :post, as: :prioritize_tickets)
  scope path: '/carts' do
    post 'notify', to: 'notify_carts#notify_carts', as: :notify_carts
  end
  scope path: '/ratings' do
    post 'finalize', to: 'finalize_ratings#finalize_ratings', as: :finalize_ratings
  end
  match('/milestones/finalize', to: 'finalize_milestones#finalize_milestones', via: :post, as: :finalize_milestones)
  scope controller: :reassign_venues, path: '/venues' do
    post 'reassign', action: :reassign_venues, as: :reassign_venues
  end
  match('/tasks/extend', to: 'extend_tasks#extend_tasks', via: :post, as: :extend_tasks)
  post '/surveys/confirm', to: 'confirm_surveys#confirm_surveys', as: :confirm_surveys
  post '/customers/merge', to: 'merge_customers#merge_customers', as: :merge_customers
  scope controller: :batch_parcels, path: '/parcels' do
    post 'batch', action: :batch_parcels, as: :batch_parcels
  end
  scope path: '/shifts' do
    post 'duplicate', to: 'duplicate_shifts#duplicate_shifts', as: :duplicate_shifts
  end
  scope controller: :show_workorders, path: '/workorders' do
    post 'show', action: :show_workorders, as: :show_workorders
  end
  post '/workorders/rank', to: 'rank_workorders#rank_workorders', as: :rank_workorders
  scope controller: :review_periods, path: '/periods' do
    post 'review', action: :review_periods, as: :review_periods
  end
  post '/campaigns/duplicate', to: 'duplicate_campaigns#duplicate_campaigns', as: :duplicate_campaigns
  post '/campaigns/duplicate/draft', to: 'duplicate_campaigns#store_duplicate_campaigns', as: :store_duplicate_campaigns
  scope controller: :unlock_guests, path: '/guests' do
    post 'unlock', action: :unlock_guests, as: :unlock_guests
  end
  post '/tasks/schedule', to: 'schedule_tasks#schedule_tasks', as: :schedule_tasks
  match('/collections/pause', to: 'pause_collections#pause_collections', via: :post, as: :pause_collections)
  post '/collections/pause/draft', to: 'pause_collections#store_pause_collections', as: :store_pause_collections
  scope controller: :hold_warranties, path: '/warranties' do
    post 'hold', action: :hold_warranties, as: :hold_warranties
  end
  post '/carriers/tally', to: 'tally_carriers#tally_carriers', as: :tally_carriers
  post '/pickups/finalize', to: 'finalize_pickups#finalize_pickups', as: :finalize_pickups
  scope controller: :summarize_bookings, path: '/bookings' do
    post 'summarize', action: :summarize_bookings, as: :summarize_bookings
  end
  scope path: '/surveys' do
    post 'detail', to: 'detail_surveys#detail_surveys', as: :detail_surveys
  end
  post '/surveys/detail/draft', to: 'detail_surveys#store_detail_surveys', as: :store_detail_surveys
  post '/dispatches/suspend', to: 'suspend_dispatches#suspend_dispatches', as: :suspend_dispatches
  match('/articles/finalize', to: 'finalize_articles#finalize_articles', via: :post, as: :finalize_articles)
  post '/orders/review', to: 'review_orders#review_orders', as: :review_orders
  scope path: '/allocations' do
    post 'detail', to: 'detail_allocations#detail_allocations', as: :detail_allocations
  end
  scope path: '/suppliers' do
    post 'plan', to: 'plan_suppliers#plan_suppliers', as: :plan_suppliers
  end
  resources :campaigns, only: [], path: 'campaigns', controller: 'reconcile_campaigns' do
    post 'reconcile/*id', on: :collection, action: :reconcile_campaigns, as: :reconcile_campaigns, format: false
  end
  scope path: '/customers' do
    post 'reschedule', to: 'reschedule_customers#reschedule_customers', as: :reschedule_customers
  end
  match('/memberships/approve', to: 'approve_memberships#approve_memberships', via: :post, as: :approve_memberships)
  scope controller: :assign_ratings, path: '/ratings' do
    post 'assign', action: :assign_ratings, as: :assign_ratings
  end
  post '/leads/reconcile', to: 'reconcile_leads#reconcile_leads', as: :reconcile_leads
  post '/leads/reconcile/draft', to: 'reconcile_leads#store_reconcile_leads', as: :store_reconcile_leads
  scope controller: :summarize_agreements, path: '/agreements' do
    post 'summarize', action: :summarize_agreements, as: :summarize_agreements
  end
  resources :customers, only: [], path: 'customers', controller: 'cancel_customers' do
    post 'cancel', on: :collection, action: :cancel_customers, as: :cancel_customers
  end
  scope controller: :publish_lots, path: '/lots' do
    post 'publish/*id', action: :publish_lots, as: :publish_lots, format: false
  end
  resources :vouchers, only: [], path: 'vouchers', controller: 'unlock_vouchers' do
    post 'unlock', on: :collection, action: :unlock_vouchers, as: :unlock_vouchers
  end
  post '/badges/estimate', to: 'estimate_badges#estimate_badges', as: :estimate_badges
  post '/projects/reserve', to: 'reserve_projects#reserve_projects', as: :reserve_projects
  resources :bids, only: [], path: 'bids', controller: 'submit_bids' do
    post 'submit', on: :collection, action: :submit_bids, as: :submit_bids
  end
  scope path: '/menus' do
    post 'reconcile', to: 'reconcile_menus#reconcile_menus', as: :reconcile_menus
  end
  scope controller: :review_menus, path: '/menus' do
    post 'review', action: :review_menus, as: :review_menus
  end
  resources :batches, only: [], path: 'batches', controller: 'rate_batches' do
    post 'rate/*id', on: :collection, action: :rate_batches, as: :rate_batches, format: false
  end
  scope controller: :cancel_categories, path: '/categories' do
    post 'cancel', action: :cancel_categories, as: :cancel_categories
  end
  scope controller: :assign_credits, path: '/credits' do
    post 'assign', action: :assign_credits, as: :assign_credits
  end
  match('/badges/unlock', to: 'unlock_badges#unlock_badges', via: :post, as: :unlock_badges)
  scope path: '/surveys' do
    post 'resume', to: 'resume_surveys#resume_surveys', as: :resume_surveys
  end
  post '/branches/summarize', to: 'summarize_branches#summarize_branches', as: :summarize_branches
  scope path: '/products' do
    post 'price', to: 'price_products#price_products', as: :price_products
  end
  scope path: '/credits' do
    post 'update', to: 'update_credits#update_credits', as: :update_credits
  end
  post '/appointments/rank', to: 'rank_appointments#rank_appointments', as: :rank_appointments
  scope controller: :list_venues, path: '/venues' do
    post 'list', action: :list_venues, as: :list_venues
  end
  resources :seasons, only: [], path: 'seasons', controller: 'update_seasons' do
    post 'update', on: :collection, action: :update_seasons, as: :update_seasons
  end
  resources :branches, only: [], path: 'branches', controller: 'show_branches' do
    post 'show', on: :collection, action: :show_branches, as: :show_branches
  end
  post '/suppliers/lock', to: 'lock_suppliers#lock_suppliers', as: :lock_suppliers
  scope path: '/ratings' do
    post 'batch/*id', to: 'batch_ratings#batch_ratings', as: :batch_ratings, format: false
  end
  scope path: '/lessons' do
    post 'notify', to: 'notify_lessons#notify_lessons', as: :notify_lessons
  end
  match('/reservations/assign', to: 'assign_reservations#assign_reservations', via: :post, as: :assign_reservations)
  match('/units/approve', to: 'approve_units#approve_units', via: :post, as: :approve_units)
  scope path: '/bids' do
    post 'settle', to: 'settle_bids#settle_bids', as: :settle_bids
  end
  match('/batches/show', to: 'show_batches#show_batches', via: :post, as: :show_batches)
  scope path: '/fulfillments' do
    post 'reserve', to: 'reserve_fulfillments#reserve_fulfillments', as: :reserve_fulfillments
  end
  scope path: '/trips' do
    post 'approve', to: 'approve_trips#approve_trips', as: :approve_trips
  end
  scope path: '/customers' do
    post 'extend', to: 'extend_customers#extend_customers', as: :extend_customers
  end
  scope path: '/workorders' do
    post 'assign', to: 'assign_workorders#assign_workorders', as: :assign_workorders
  end
  match('/jobs/unlock', to: 'unlock_jobs#unlock_jobs', via: :post, as: :unlock_jobs)
  match('/rosters/price', to: 'price_rosters#price_rosters', via: :post, as: :price_rosters)
  resources :coupons, only: [], path: 'coupons', controller: 'estimate_coupons' do
    post 'estimate', on: :collection, action: :estimate_coupons, as: :estimate_coupons
  end
  scope path: '/refunds' do
    post 'tally', to: 'tally_refunds#tally_refunds', as: :tally_refunds
  end
  scope controller: :merge_timesheets, path: '/timesheets' do
    post 'merge', action: :merge_timesheets, as: :merge_timesheets
  end
  post '/carriers/lock', to: 'lock_carriers#lock_carriers', as: :lock_carriers
  post '/benefits/finalize', to: 'finalize_benefits#finalize_benefits', as: :finalize_benefits
  scope path: '/leads' do
    post 'resume', to: 'resume_leads#resume_leads', as: :resume_leads
  end
  resources :visits, only: [], path: 'visits', controller: 'summarize_visits' do
    post 'summarize', on: :collection, action: :summarize_visits, as: :summarize_visits
  end
  post '/facilities/pause', to: 'pause_facilities#pause_facilities', as: :pause_facilities
  match('/accounts/detail', to: 'detail_accounts#detail_accounts', via: :post, as: :detail_accounts)
  scope controller: :duplicate_orders, path: '/orders' do
    post 'duplicate', action: :duplicate_orders, as: :duplicate_orders
  end
  scope path: '/products' do
    post 'schedule', to: 'schedule_products#schedule_products', as: :schedule_products
  end
  match('/tickets/finalize/*id', to: 'finalize_tickets#finalize_tickets', via: :post, as: :finalize_tickets, format: false)
  scope path: '/grants' do
    post 'update', to: 'update_grants#update_grants', as: :update_grants
  end
  resources :quotes, only: [], path: 'quotes', controller: 'rank_quotes' do
    post 'rank', on: :collection, action: :rank_quotes, as: :rank_quotes
  end
  post '/quotes/rank/draft', to: 'rank_quotes#store_rank_quotes', as: :store_rank_quotes
  scope path: '/fleets' do
    post 'track', to: 'track_fleets#track_fleets', as: :track_fleets
  end
  post '/fleets/track/draft', to: 'track_fleets#store_track_fleets', as: :store_track_fleets
  scope path: '/listings' do
    post 'assign', to: 'assign_listings#assign_listings', as: :assign_listings
  end
  resources :forecasts, only: [], path: 'forecasts', controller: 'reschedule_forecasts' do
    post 'reschedule', on: :collection, action: :reschedule_forecasts, as: :reschedule_forecasts
  end
  resources :receipts, only: [], path: 'receipts', controller: 'close_receipts' do
    post 'close', on: :collection, action: :close_receipts, as: :close_receipts
  end
  resources :packages, only: [], path: 'packages', controller: 'cancel_packages' do
    post 'cancel', on: :collection, action: :cancel_packages, as: :cancel_packages
  end
  resources :facilities, only: [], path: 'facilities', controller: 'detail_facilities' do
    post 'detail', on: :collection, action: :detail_facilities, as: :detail_facilities
  end
  scope path: '/installments' do
    post 'notify', to: 'notify_installments#notify_installments', as: :notify_installments
  end
  resources :benefits, only: [], path: 'benefits', controller: 'create_benefits' do
    post 'create', on: :collection, action: :create_benefits, as: :create_benefits
  end
  scope path: '/appointments' do
    post 'price', to: 'price_appointments#price_appointments', as: :price_appointments
  end
  resources :transfers, only: [], path: 'transfers', controller: 'show_transfers' do
    post 'show', on: :collection, action: :show_transfers, as: :show_transfers
  end
  post '/kits/restore', to: 'restore_kits#restore_kits', as: :restore_kits
  match('/reviews/activate', to: 'activate_reviews#activate_reviews', via: :post, as: :activate_reviews)
  match('/tasks/plan', to: 'plan_tasks#plan_tasks', via: :post, as: :plan_tasks)
  post '/tasks/plan/draft', to: 'plan_tasks#store_plan_tasks', as: :store_plan_tasks
  resources :shifts, only: [], path: 'shifts', controller: 'finalize_shifts' do
    post 'finalize', on: :collection, action: :finalize_shifts, as: :finalize_shifts
  end
  scope path: '/carriers' do
    post 'close', to: 'close_carriers#close_carriers', as: :close_carriers
  end
  scope path: '/plans' do
    post 'update', to: 'update_plans#update_plans', as: :update_plans
  end
  post '/events/pin', to: 'pin_events#pin_events', as: :pin_events
  post '/reservations/reschedule', to: 'reschedule_reservations#reschedule_reservations', as: :reschedule_reservations
  post '/allocations/restore', to: 'restore_allocations#restore_allocations', as: :restore_allocations
  post '/carriers/cancel', to: 'cancel_carriers#cancel_carriers', as: :cancel_carriers
  match('/quotes/tally', to: 'tally_quotes#tally_quotes', via: :post, as: :tally_quotes)
  match('/itineraries/activate/*id', to: 'activate_itineraries#activate_itineraries', via: :post, as: :activate_itineraries, format: false)
  match('/projects/show', to: 'show_projects#show_projects', via: :post, as: :show_projects)
  scope path: '/shipments' do
    post 'create', to: 'create_shipments#create_shipments', as: :create_shipments
  end
  scope path: '/guests' do
    post 'activate', to: 'activate_guests#activate_guests', as: :activate_guests
  end
  scope controller: :tally_rosters, path: '/rosters' do
    post 'tally', action: :tally_rosters, as: :tally_rosters
  end
  match('/allocations/merge', to: 'merge_allocations#merge_allocations', via: :post, as: :merge_allocations)
  match('/timesheets/pin', to: 'pin_timesheets#pin_timesheets', via: :post, as: :pin_timesheets)
  match('/purchases/activate', to: 'activate_purchases#activate_purchases', via: :post, as: :activate_purchases)
  post '/trips/submit', to: 'submit_trips#submit_trips', as: :submit_trips
  match('/patients/split', to: 'split_patients#split_patients', via: :post, as: :split_patients)
  scope path: '/terms' do
    post 'prioritize', to: 'prioritize_terms#prioritize_terms', as: :prioritize_terms
  end
  resources :rewards, only: [], path: 'rewards', controller: 'estimate_rewards' do
    post 'estimate', on: :collection, action: :estimate_rewards, as: :estimate_rewards
  end
  scope path: '/loans' do
    post 'batch', to: 'batch_loans#batch_loans', as: :batch_loans
  end
  post '/facilities/close', to: 'close_facilities#close_facilities', as: :close_facilities
  match('/milestones/price', to: 'price_milestones#price_milestones', via: :post, as: :price_milestones)
  post '/portfolios/suspend', to: 'suspend_portfolios#suspend_portfolios', as: :suspend_portfolios
  post '/deposits/reassign', to: 'reassign_deposits#reassign_deposits', as: :reassign_deposits
  match('/vendors/schedule', to: 'schedule_vendors#schedule_vendors', via: :post, as: :schedule_vendors)
  scope controller: :submit_quotes, path: '/quotes' do
    post 'submit', action: :submit_quotes, as: :submit_quotes
  end
  match('/appointments/list', to: 'list_appointments#list_appointments', via: :post, as: :list_appointments)
  scope controller: :create_leases, path: '/leases' do
    post 'create', action: :create_leases, as: :create_leases
  end
  post '/payouts/prioritize', to: 'prioritize_payouts#prioritize_payouts', as: :prioritize_payouts
  scope controller: :batch_products, path: '/products' do
    post 'batch', action: :batch_products, as: :batch_products
  end
  scope controller: :rate_warranties, path: '/warranties' do
    post 'rate', action: :rate_warranties, as: :rate_warranties
  end
  post '/bookings/cancel', to: 'cancel_bookings#cancel_bookings', as: :cancel_bookings
  scope path: '/menus' do
    post 'pin', to: 'pin_menus#pin_menus', as: :pin_menus
  end
  scope path: '/kits' do
    post 'list', to: 'list_kits#list_kits', as: :list_kits
  end
  scope path: '/shipments' do
    post 'reassign', to: 'reassign_shipments#reassign_shipments', as: :reassign_shipments
  end
  match('/pledges/assign', to: 'assign_pledges#assign_pledges', via: :post, as: :assign_pledges)
  resources :deliveries, only: [], path: 'deliveries', controller: 'reassign_deliveries' do
    post 'reassign', on: :collection, action: :reassign_deliveries, as: :reassign_deliveries
  end
  scope path: '/allocations' do
    post 'rank', to: 'rank_allocations#rank_allocations', as: :rank_allocations
  end
  match('/leads/unlock', to: 'unlock_leads#unlock_leads', via: :post, as: :unlock_leads)
  scope controller: :reserve_units, path: '/units' do
    post 'reserve/*id', action: :reserve_units, as: :reserve_units, format: false
  end
  scope path: '/milestones' do
    post 'estimate', to: 'estimate_milestones#estimate_milestones', as: :estimate_milestones
  end
  post '/bookings/notify', to: 'notify_bookings#notify_bookings', as: :notify_bookings
  scope path: '/ratings' do
    post 'pause', to: 'pause_ratings#pause_ratings', as: :pause_ratings
  end
  scope controller: :publish_menus, path: '/menus' do
    post 'publish/*id', action: :publish_menus, as: :publish_menus, format: false
  end
  post '/tickets/rank', to: 'rank_tickets#rank_tickets', as: :rank_tickets
  scope path: '/events' do
    post 'show', to: 'show_events#show_events', as: :show_events
  end
  resources :branches, only: [], path: 'branches', controller: 'restore_branches' do
    post 'restore', on: :collection, action: :restore_branches, as: :restore_branches
  end
  post '/addresses/finalize', to: 'finalize_addresses#finalize_addresses', as: :finalize_addresses
  scope path: '/proposals' do
    post 'transfer', to: 'transfer_proposals#transfer_proposals', as: :transfer_proposals
  end
  scope path: '/appointments' do
    post 'update', to: 'update_appointments#update_appointments', as: :update_appointments
  end
  resources :proposals, only: [], path: 'proposals', controller: 'reassign_proposals' do
    post 'reassign', on: :collection, action: :reassign_proposals, as: :reassign_proposals
  end
  post '/contracts/track/*id', to: 'track_contracts#track_contracts', as: :track_contracts, format: false
  match('/stores/merge', to: 'merge_stores#merge_stores', via: :post, as: :merge_stores)
  match('/dispatches/close', to: 'close_dispatches#close_dispatches', via: :post, as: :close_dispatches)
  post '/fulfillments/assign', to: 'assign_fulfillments#assign_fulfillments', as: :assign_fulfillments
  post '/trips/resume', to: 'resume_trips#resume_trips', as: :resume_trips
  scope controller: :create_locations, path: '/locations' do
    post 'create', action: :create_locations, as: :create_locations
  end
  resources :promotions, only: [], path: 'promotions', controller: 'extend_promotions' do
    post 'extend', on: :collection, action: :extend_promotions, as: :extend_promotions
  end
  resources :seasons, only: [], path: 'seasons', controller: 'price_seasons' do
    post 'price', on: :collection, action: :price_seasons, as: :price_seasons
  end
  post '/guests/track', to: 'track_guests#track_guests', as: :track_guests
  post '/guests/track/draft', to: 'track_guests#store_track_guests', as: :store_track_guests
  post '/packages/tally', to: 'tally_packages#tally_packages', as: :tally_packages
  scope path: '/discounts' do
    post 'merge', to: 'merge_discounts#merge_discounts', as: :merge_discounts
  end
  scope path: '/forecasts' do
    post 'restore', to: 'restore_forecasts#restore_forecasts', as: :restore_forecasts
  end
  post '/tickets/split', to: 'split_tickets#split_tickets', as: :split_tickets
  post '/expenses/reopen', to: 'reopen_expenses#reopen_expenses', as: :reopen_expenses
  match('/milestones/lock', to: 'lock_milestones#lock_milestones', via: :post, as: :lock_milestones)
  resources :stores, only: [], path: 'stores', controller: 'restore_stores' do
    post 'restore', on: :collection, action: :restore_stores, as: :restore_stores
  end
  match('/shipments/summarize', to: 'summarize_shipments#summarize_shipments', via: :post, as: :summarize_shipments)
  scope controller: :pin_donations, path: '/donations' do
    post 'pin', action: :pin_donations, as: :pin_donations
  end
  scope controller: :transfer_branches, path: '/branches' do
    post 'transfer', action: :transfer_branches, as: :transfer_branches
  end
  scope path: '/forecasts' do
    post 'transfer', to: 'transfer_forecasts#transfer_forecasts', as: :transfer_forecasts
  end
  resources :badges, only: [], path: 'badges', controller: 'cancel_badges' do
    post 'cancel/*id', on: :collection, action: :cancel_badges, as: :cancel_badges, format: false
  end
  match('/pledges/finalize', to: 'finalize_pledges#finalize_pledges', via: :post, as: :finalize_pledges)
  scope controller: :archive_parcels, path: '/parcels' do
    post 'archive', action: :archive_parcels, as: :archive_parcels
  end
  resources :claims, only: [], path: 'claims', controller: 'transfer_claims' do
    post 'transfer/*id', on: :collection, action: :transfer_claims, as: :transfer_claims, format: false
  end
  post '/proposals/tally', to: 'tally_proposals#tally_proposals', as: :tally_proposals
  scope path: '/periods' do
    post 'publish', to: 'publish_periods#publish_periods', as: :publish_periods
  end
  post '/vehicles/settle', to: 'settle_vehicles#settle_vehicles', as: :settle_vehicles
  resources :customers, only: [], path: 'customers', controller: 'rank_customers' do
    post 'rank/*id', on: :collection, action: :rank_customers, as: :rank_customers, format: false
  end
  match('/suppliers/activate', to: 'activate_suppliers#activate_suppliers', via: :post, as: :activate_suppliers)
  scope path: '/leases' do
    post 'split', to: 'split_leases#split_leases', as: :split_leases
  end
  match('/teams/lock', to: 'lock_teams#lock_teams', via: :post, as: :lock_teams)
  resources :tickets, only: [], path: 'tickets', controller: 'resume_tickets' do
    post 'resume', on: :collection, action: :resume_tickets, as: :resume_tickets
  end
  scope path: '/venues' do
    post 'create', to: 'create_venues#create_venues', as: :create_venues
  end
  post '/assets/assign', to: 'assign_assets#assign_assets', as: :assign_assets
  scope path: '/devices' do
    post 'batch', to: 'batch_devices#batch_devices', as: :batch_devices
  end
  match('/pickups/close', to: 'close_pickups#close_pickups', via: :post, as: :close_pickups)
  post '/pickups/unlock', to: 'unlock_pickups#unlock_pickups', as: :unlock_pickups
  post '/reviews/summarize', to: 'summarize_reviews#summarize_reviews', as: :summarize_reviews
  scope controller: :show_claims, path: '/claims' do
    post 'show', action: :show_claims, as: :show_claims
  end
  scope controller: :prioritize_installments, path: '/installments' do
    post 'prioritize', action: :prioritize_installments, as: :prioritize_installments
  end
  resources :terms, only: [], path: 'terms', controller: 'rank_terms' do
    post 'rank/*id', on: :collection, action: :rank_terms, as: :rank_terms, format: false
  end
  scope controller: :settle_expenses, path: '/expenses' do
    post 'settle', action: :settle_expenses, as: :settle_expenses
  end
  scope controller: :settle_courses, path: '/courses' do
    post 'settle', action: :settle_courses, as: :settle_courses
  end
  post '/events/duplicate', to: 'duplicate_events#duplicate_events', as: :duplicate_events
  match('/itineraries/submit', to: 'submit_itineraries#submit_itineraries', via: :post, as: :submit_itineraries)
  match('/reviews/suspend', to: 'suspend_reviews#suspend_reviews', via: :post, as: :suspend_reviews)
  scope path: '/lessons' do
    post 'hold', to: 'hold_lessons#hold_lessons', as: :hold_lessons
  end
  post '/transfers/approve', to: 'approve_transfers#approve_transfers', as: :approve_transfers
  scope path: '/proposals' do
    post 'approve', to: 'approve_proposals#approve_proposals', as: :approve_proposals
  end
  scope path: '/donations' do
    post 'resume', to: 'resume_donations#resume_donations', as: :resume_donations
  end
  resources :patients, only: [], path: 'patients', controller: 'finalize_patients' do
    post 'finalize', on: :collection, action: :finalize_patients, as: :finalize_patients
  end
  scope controller: :archive_ratings, path: '/ratings' do
    post 'archive', action: :archive_ratings, as: :archive_ratings
  end
  post '/terms/reschedule', to: 'reschedule_terms#reschedule_terms', as: :reschedule_terms
  post '/pickups/notify', to: 'notify_pickups#notify_pickups', as: :notify_pickups
  resources :packages, only: [], path: 'packages', controller: 'unlock_packages' do
    post 'unlock', on: :collection, action: :unlock_packages, as: :unlock_packages
  end
  post '/venues/detail', to: 'detail_venues#detail_venues', as: :detail_venues
  resources :wishlists, only: [], path: 'wishlists', controller: 'publish_wishlists' do
    post 'publish', on: :collection, action: :publish_wishlists, as: :publish_wishlists
  end
  match('/bookings/unlock', to: 'unlock_bookings#unlock_bookings', via: :post, as: :unlock_bookings)
  post '/visits/extend', to: 'extend_visits#extend_visits', as: :extend_visits
  match('/rentals/schedule', to: 'schedule_rentals#schedule_rentals', via: :post, as: :schedule_rentals)
  resources :balances, only: [], path: 'balances', controller: 'pin_balances' do
    post 'pin', on: :collection, action: :pin_balances, as: :pin_balances
  end
  scope controller: :list_rosters, path: '/rosters' do
    post 'list', action: :list_rosters, as: :list_rosters
  end
  post '/branches/merge', to: 'merge_branches#merge_branches', as: :merge_branches
  post '/wishlists/transfer', to: 'transfer_wishlists#transfer_wishlists', as: :transfer_wishlists
  scope controller: :detail_trainings, path: '/trainings' do
    post 'detail', action: :detail_trainings, as: :detail_trainings
  end
  scope path: '/leases' do
    post 'price', to: 'price_leases#price_leases', as: :price_leases
  end
  resources :shipments, only: [], path: 'shipments', controller: 'pause_shipments' do
    post 'pause', on: :collection, action: :pause_shipments, as: :pause_shipments
  end
  resources :collections, only: [], path: 'collections', controller: 'detail_collections' do
    post 'detail', on: :collection, action: :detail_collections, as: :detail_collections
  end
  scope path: '/departments' do
    post 'track', to: 'track_departments#track_departments', as: :track_departments
  end
  match('/warranties/suspend', to: 'suspend_warranties#suspend_warranties', via: :post, as: :suspend_warranties)
  scope path: '/itineraries' do
    post 'review', to: 'review_itineraries#review_itineraries', as: :review_itineraries
  end
  scope controller: :finalize_lots, path: '/lots' do
    post 'finalize', action: :finalize_lots, as: :finalize_lots
  end
  post '/contacts/estimate', to: 'estimate_contacts#estimate_contacts', as: :estimate_contacts
end
