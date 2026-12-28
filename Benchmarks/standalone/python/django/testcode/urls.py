from django.urls import include, path, re_path

from . import benchmark_test_00002
from . import benchmark_test_00003
from . import benchmark_test_00004
from . import benchmark_test_00006
from . import benchmark_test_00007
from . import benchmark_test_00008
from . import benchmark_test_00009
from . import benchmark_test_00012
from . import benchmark_test_00013
from . import benchmark_test_00016
from . import benchmark_test_00020
from . import benchmark_test_00023
from . import benchmark_test_00024
from . import benchmark_test_00025
from . import benchmark_test_00027
from . import benchmark_test_00028
from . import benchmark_test_00029
from . import benchmark_test_00031
from . import benchmark_test_00035
from . import benchmark_test_00037
from . import benchmark_test_00040
from . import benchmark_test_00041
from . import benchmark_test_00043
from . import benchmark_test_00044
from . import benchmark_test_00046
from . import benchmark_test_00048
from . import benchmark_test_00052
from . import benchmark_test_00056
from . import benchmark_test_00058
from . import benchmark_test_00060
from . import benchmark_test_00061
from . import benchmark_test_00062
from . import benchmark_test_00063
from . import benchmark_test_00066
from . import benchmark_test_00068
from . import benchmark_test_00069
from . import benchmark_test_00070
from . import benchmark_test_00071
from . import benchmark_test_00073
from . import benchmark_test_00076
from . import benchmark_test_00078
from . import benchmark_test_00079
from . import benchmark_test_00080
from . import benchmark_test_00082
from . import benchmark_test_00084
from . import benchmark_test_00085
from . import benchmark_test_00086
from . import benchmark_test_00087
from . import benchmark_test_00088
from . import benchmark_test_00089
from . import benchmark_test_00090
from . import benchmark_test_00091
from . import benchmark_test_00093
from . import benchmark_test_00096
from . import benchmark_test_00097
from . import benchmark_test_00098
from . import benchmark_test_00100
from . import benchmark_test_00102
from . import benchmark_test_00103
from . import benchmark_test_00104
from . import benchmark_test_00105
from . import benchmark_test_00107
from . import benchmark_test_00108
from . import benchmark_test_00109
from . import benchmark_test_00111
from . import benchmark_test_00112
from . import benchmark_test_00114
from . import benchmark_test_00119
from . import benchmark_test_00122
from . import benchmark_test_00124
from . import benchmark_test_00126
from . import benchmark_test_00127
from . import benchmark_test_00128
from . import benchmark_test_00129
from . import benchmark_test_00132
from . import benchmark_test_00133
from . import benchmark_test_00134
from . import benchmark_test_00137
from . import benchmark_test_00138
from . import benchmark_test_00140
from . import benchmark_test_00142
from . import benchmark_test_00143
from . import benchmark_test_00144
from . import benchmark_test_00145
from . import benchmark_test_00146
from . import benchmark_test_00147
from . import benchmark_test_00148
from . import benchmark_test_00150
from . import benchmark_test_00151
from . import benchmark_test_00154
from . import benchmark_test_00155
from . import benchmark_test_00156
from . import benchmark_test_00158
from . import benchmark_test_00159
from . import benchmark_test_00161
from . import benchmark_test_00163
from . import benchmark_test_00166
from . import benchmark_test_00167
from . import benchmark_test_00168
from . import benchmark_test_00169
from . import benchmark_test_00170
from . import benchmark_test_00173
from . import benchmark_test_00174
from . import benchmark_test_00175
from . import benchmark_test_00176
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00181
from . import benchmark_test_00182
from . import benchmark_test_00183
from . import benchmark_test_00185
from . import benchmark_test_00187
from . import benchmark_test_00188
from . import benchmark_test_00189
from . import benchmark_test_00192
from . import benchmark_test_00193
from . import benchmark_test_00195
from . import benchmark_test_00196
from . import benchmark_test_00197
from . import benchmark_test_00199
from . import benchmark_test_00204
from . import benchmark_test_00205
from . import benchmark_test_00206
from . import benchmark_test_00207
from . import benchmark_test_00208
from . import benchmark_test_00210
from . import benchmark_test_00211
from . import benchmark_test_00214
from . import benchmark_test_00217
from . import benchmark_test_00219
from . import benchmark_test_00220
from . import benchmark_test_00221
from . import benchmark_test_00223
from . import benchmark_test_00225
from . import benchmark_test_00227
from . import benchmark_test_00229
from . import benchmark_test_00230
from . import benchmark_test_00231
from . import benchmark_test_00234
from . import benchmark_test_00235
from . import benchmark_test_00236
from . import benchmark_test_00239
from . import benchmark_test_00241
from . import benchmark_test_00245
from . import benchmark_test_00248
from . import benchmark_test_00249
from . import benchmark_test_00250
from . import benchmark_test_00252
from . import benchmark_test_00253
from . import benchmark_test_00254
from . import benchmark_test_00256
from . import benchmark_test_00257
from . import benchmark_test_00259
from . import benchmark_test_00261
from . import benchmark_test_00263
from . import benchmark_test_00264
from . import benchmark_test_00265
from . import benchmark_test_00267
from . import benchmark_test_00269
from . import benchmark_test_00270
from . import benchmark_test_00271
from . import benchmark_test_00273
from . import benchmark_test_00275
from . import benchmark_test_00276
from . import benchmark_test_00277
from . import benchmark_test_00278
from . import benchmark_test_00279
from . import benchmark_test_00282
from . import benchmark_test_00284
from . import benchmark_test_00285
from . import benchmark_test_00286
from . import benchmark_test_00287
from . import benchmark_test_00289
from . import benchmark_test_00290
from . import benchmark_test_00291
from . import benchmark_test_00292
from . import benchmark_test_00294
from . import benchmark_test_00297
from . import benchmark_test_00301
from . import benchmark_test_00302
from . import benchmark_test_00303
from . import benchmark_test_00304
from . import benchmark_test_00305
from . import benchmark_test_00306
from . import benchmark_test_00309
from . import benchmark_test_00313
from . import benchmark_test_00314
from . import benchmark_test_00316
from . import benchmark_test_00318
from . import benchmark_test_00319
from . import benchmark_test_00321
from . import benchmark_test_00324
from . import benchmark_test_00327
from . import benchmark_test_00328
from . import benchmark_test_00329
from . import benchmark_test_00332
from . import benchmark_test_00333
from . import benchmark_test_00335
from . import benchmark_test_00338
from . import benchmark_test_00340
from . import benchmark_test_00341
from . import benchmark_test_00342
from . import benchmark_test_00343
from . import benchmark_test_00344
from . import benchmark_test_00347
from . import benchmark_test_00348
from . import benchmark_test_00349
from . import benchmark_test_00350
from . import benchmark_test_00352
from . import benchmark_test_00356
from . import benchmark_test_00358
from . import benchmark_test_00360
from . import benchmark_test_00362
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00367
from . import benchmark_test_00368
from . import benchmark_test_00369
from . import benchmark_test_00370
from . import benchmark_test_00371
from . import benchmark_test_00372
from . import benchmark_test_00373
from . import benchmark_test_00375
from . import benchmark_test_00378
from . import benchmark_test_00379
from . import benchmark_test_00381
from . import benchmark_test_00383
from . import benchmark_test_00384
from . import benchmark_test_00386
from . import benchmark_test_00387
from . import benchmark_test_00388
from . import benchmark_test_00389
from . import benchmark_test_00392
from . import benchmark_test_00394
from . import benchmark_test_00398
from . import benchmark_test_00400
from . import benchmark_test_00403
from . import benchmark_test_00404
from . import benchmark_test_00405
from . import benchmark_test_00406
from . import benchmark_test_00408
from . import benchmark_test_00409
from . import benchmark_test_00411
from . import benchmark_test_00413
from . import benchmark_test_00415
from . import benchmark_test_00416
from . import benchmark_test_00417
from . import benchmark_test_00420
from . import benchmark_test_00421
from . import benchmark_test_00422
from . import benchmark_test_00424
from . import benchmark_test_00426
from . import benchmark_test_00427
from . import benchmark_test_00432
from . import benchmark_test_00433
from . import benchmark_test_00434
from . import benchmark_test_00435
from . import benchmark_test_00436
from . import benchmark_test_00437
from . import benchmark_test_00438
from . import benchmark_test_00440
from . import benchmark_test_00443
from . import benchmark_test_00445
from . import benchmark_test_00446
from . import benchmark_test_00450
from . import benchmark_test_00453
from . import benchmark_test_00455
from . import benchmark_test_00456
from . import benchmark_test_00457
from . import benchmark_test_00458
from . import benchmark_test_00460
from . import benchmark_test_00462
from . import benchmark_test_00467
from . import benchmark_test_00469
from . import benchmark_test_00470
from . import benchmark_test_00472
from . import benchmark_test_00474
from . import benchmark_test_00475
from . import benchmark_test_00477
from . import benchmark_test_00478
from . import benchmark_test_00481
from . import benchmark_test_00482
from . import benchmark_test_00486
from . import benchmark_test_00488
from . import benchmark_test_00489
from . import benchmark_test_00490
from . import benchmark_test_00491
from . import benchmark_test_00492
from . import benchmark_test_00493
from . import benchmark_test_00500
from . import benchmark_test_00502
from . import benchmark_test_00504
from . import benchmark_test_00506
from . import benchmark_test_00508
from . import benchmark_test_00510
from . import benchmark_test_00511
from . import benchmark_test_00512
from . import benchmark_test_00514
from . import benchmark_test_00515
from . import benchmark_test_00519
from . import benchmark_test_00520
from . import benchmark_test_00521
from . import benchmark_test_00522
from . import benchmark_test_00525
from . import benchmark_test_00526
from . import benchmark_test_00527
from . import benchmark_test_00528
from .benchmark_test_00001 import activate_articles
from .benchmark_test_00005 import price_terms
from .benchmark_test_00010 import hold_surveys
from .benchmark_test_00011 import rate_donations
from .benchmark_test_00014 import extend_visits
from .benchmark_test_00015 import summarize_estimates
from .benchmark_test_00017 import lock_products
from .benchmark_test_00018 import list_tickets
from .benchmark_test_00019 import track_rentals
from .benchmark_test_00021 import pin_accounts
from .benchmark_test_00022 import submit_claims
from .benchmark_test_00030 import plan_rosters, store_plan_rosters
from .benchmark_test_00032 import rank_stores
from .benchmark_test_00036 import finalize_batches
from .benchmark_test_00042 import finalize_contracts
from .benchmark_test_00045 import batch_trainings
from .benchmark_test_00050 import track_agreements
from .benchmark_test_00051 import unlock_promotions
from .benchmark_test_00053 import cancel_shifts
from .benchmark_test_00057 import transfer_stores
from .benchmark_test_00067 import transfer_subscriptions
from .benchmark_test_00072 import activate_deliveries
from .benchmark_test_00074 import assign_categories
from .benchmark_test_00075 import submit_discounts
from .benchmark_test_00077 import plan_payments
from .benchmark_test_00094 import review_programs
from .benchmark_test_00095 import batch_segments
from .benchmark_test_00099 import suspend_milestones
from .benchmark_test_00106 import pause_batches
from .benchmark_test_00113 import show_menus
from .benchmark_test_00116 import price_portfolios
from .benchmark_test_00117 import review_locations
from .benchmark_test_00125 import reopen_carts
from .benchmark_test_00130 import finalize_rewards
from .benchmark_test_00135 import detail_locations
from .benchmark_test_00139 import lock_periods
from .benchmark_test_00141 import rank_registrations
from .benchmark_test_00152 import estimate_pledges
from .benchmark_test_00160 import transfer_periods
from .benchmark_test_00164 import list_warranties
from .benchmark_test_00172 import pin_programs
from .benchmark_test_00190 import suspend_lots
from .benchmark_test_00191 import track_ratings
from .benchmark_test_00194 import create_wishlists
from .benchmark_test_00198 import reserve_branches
from .benchmark_test_00200 import unlock_donations
from .benchmark_test_00201 import pin_allocations
from .benchmark_test_00203 import unlock_inspections
from .benchmark_test_00209 import finalize_credits
from .benchmark_test_00212 import update_deliveries
from .benchmark_test_00213 import lock_agreements
from .benchmark_test_00216 import prioritize_badges
from .benchmark_test_00218 import assign_carts
from .benchmark_test_00224 import detail_seasons
from .benchmark_test_00226 import notify_patients
from .benchmark_test_00232 import assign_wishlists
from .benchmark_test_00233 import price_contacts
from .benchmark_test_00237 import reschedule_jobs
from .benchmark_test_00242 import summarize_addresses
from .benchmark_test_00247 import approve_facilities
from .benchmark_test_00251 import summarize_tickets
from .benchmark_test_00255 import reserve_batches
from .benchmark_test_00258 import track_balances
from .benchmark_test_00260 import reserve_grants
from .benchmark_test_00262 import pause_receipts
from .benchmark_test_00266 import resume_prices, store_resume_prices
from .benchmark_test_00272 import settle_contacts
from .benchmark_test_00280 import create_drivers
from .benchmark_test_00283 import create_terms
from .benchmark_test_00288 import hold_timesheets
from .benchmark_test_00293 import restore_allocations
from .benchmark_test_00295 import track_purchases
from .benchmark_test_00300 import assign_warranties
from .benchmark_test_00307 import activate_devices
from .benchmark_test_00310 import cancel_plans
from .benchmark_test_00311 import reopen_returns
from .benchmark_test_00312 import batch_refunds
from .benchmark_test_00315 import hold_invoices
from .benchmark_test_00317 import tally_suppliers
from .benchmark_test_00320 import summarize_payouts
from .benchmark_test_00323 import duplicate_transfers
from .benchmark_test_00326 import create_teams
from .benchmark_test_00330 import merge_seasons
from .benchmark_test_00331 import unlock_discounts
from .benchmark_test_00334 import duplicate_listings
from .benchmark_test_00337 import finalize_positions
from .benchmark_test_00339 import price_promotions
from .benchmark_test_00345 import duplicate_contacts
from .benchmark_test_00346 import plan_discounts
from .benchmark_test_00355 import prioritize_inspections
from .benchmark_test_00357 import reschedule_lots
from .benchmark_test_00361 import create_locations
from .benchmark_test_00376 import reconcile_projects
from .benchmark_test_00382 import reserve_visits
from .benchmark_test_00385 import show_clinics
from .benchmark_test_00390 import rate_payments
from .benchmark_test_00391 import reassign_categories
from .benchmark_test_00395 import tally_products
from .benchmark_test_00396 import suspend_orders
from .benchmark_test_00397 import reconcile_budgets
from .benchmark_test_00399 import assign_donations
from .benchmark_test_00401 import extend_timesheets
from .benchmark_test_00402 import split_itineraries
from .benchmark_test_00407 import split_teams
from .benchmark_test_00410 import split_dispatches
from .benchmark_test_00412 import track_bids
from .benchmark_test_00414 import reserve_benefits
from .benchmark_test_00418 import reassign_partners
from .benchmark_test_00423 import schedule_parcels
from .benchmark_test_00429 import reassign_clinics
from .benchmark_test_00441 import submit_periods
from .benchmark_test_00442 import submit_leads
from .benchmark_test_00444 import price_vendors
from .benchmark_test_00447 import rank_warehouses
from .benchmark_test_00451 import pause_vehicles
from .benchmark_test_00454 import resume_payments
from .benchmark_test_00459 import create_portfolios, store_create_portfolios
from .benchmark_test_00464 import assign_purchases
from .benchmark_test_00465 import lock_bids
from .benchmark_test_00466 import create_deliveries
from .benchmark_test_00473 import reschedule_events
from .benchmark_test_00479 import resume_rentals
from .benchmark_test_00480 import track_memberships
from .benchmark_test_00484 import assign_allocations
from .benchmark_test_00487 import split_claims
from .benchmark_test_00494 import reopen_proposals
from .benchmark_test_00495 import batch_bids
from .benchmark_test_00499 import tally_credits
from .benchmark_test_00501 import reopen_branches
from .benchmark_test_00503 import hold_kits
from .benchmark_test_00513 import prioritize_memberships
from .benchmark_test_00517 import rate_memberships
from .benchmark_test_00523 import update_trainings
from .benchmark_test_00524 import activate_positions

urlpatterns = [
    re_path(r"^articles/activate$", activate_articles),
    path("facilities/transfer", benchmark_test_00002.transfer_facilities),
    path(route="customers/pin", view=benchmark_test_00003.PinCustomers.as_view(), name="customers-pin"),
    path(route="expenses/reschedule", view=benchmark_test_00004.RescheduleExpenses.as_view(), name="expenses-reschedule"),
    re_path(r"^terms/price$", price_terms),
    path(route="invoices/publish", view=benchmark_test_00006.PublishInvoices.as_view(), name="invoices-publish"),
    path(route="carriers/plan", view=benchmark_test_00007.PlanCarriers.as_view(), name="carriers-plan"),
    path(route="shifts/approve", view=benchmark_test_00008.ApproveShifts.as_view(), name="shifts-approve"),
    path("milestones/estimate", benchmark_test_00009.estimate_milestones),
    re_path(r"^surveys/hold$", hold_surveys),
    re_path(r"^donations/rate/(?P<path_param>.+)$", rate_donations),
    path(route="products/review", view=benchmark_test_00012.ReviewProducts.as_view(), name="products-review"),
    path("badges/", include([path("summarize", benchmark_test_00013.summarize_badges)])),
    re_path(r"^visits/extend$", extend_visits),
    re_path(r"^estimates/summarize$", summarize_estimates),
    path("prices/merge", benchmark_test_00016.merge_prices),
    re_path(r"^products/lock$", lock_products),
    re_path(r"^tickets/list$", list_tickets),
    re_path(r"^rentals/track$", track_rentals),
    path("appointments/", include([path("transfer", benchmark_test_00020.transfer_appointments)])),
    re_path(r"^accounts/pin$", pin_accounts),
    re_path(r"^claims/submit$", submit_claims),
    path("warranties/transfer", benchmark_test_00023.transfer_warranties),
    path(route="campaigns/review", view=benchmark_test_00024.ReviewCampaigns.as_view(), name="campaigns-review"),
    path(route="shipments/confirm", view=benchmark_test_00025.ConfirmShipments.as_view(), name="shipments-confirm"),
    path("customers/", include([path("reassign", benchmark_test_00027.reassign_customers)])),
    path(route="warehouses/restore", view=benchmark_test_00028.RestoreWarehouses.as_view(), name="warehouses-restore"),
    path("forecasts/review", benchmark_test_00029.review_forecasts),
    re_path(r"^rosters/plan$", plan_rosters),
    re_path(r"^rosters/plan/draft$", store_plan_rosters),
    path("shipments/settle", benchmark_test_00031.settle_shipments),
    re_path(r"^stores/rank$", rank_stores),
    path("teams/", include([path("pause", benchmark_test_00035.pause_teams)])),
    re_path(r"^batches/finalize$", finalize_batches),
    path("pledges/", include([path("reopen", benchmark_test_00037.reopen_pledges)])),
    path(route="vendors/approve", view=benchmark_test_00040.ApproveVendors.as_view(), name="vendors-approve"),
    path(route="parcels/estimate", view=benchmark_test_00041.EstimateParcels.as_view(), name="parcels-estimate"),
    re_path(r"^contracts/finalize$", finalize_contracts),
    path("campaigns/", include([path("hold", benchmark_test_00043.hold_campaigns)])),
    path("surveys/publish", benchmark_test_00044.publish_surveys),
    path("surveys/publish/draft", benchmark_test_00044.store_publish_surveys),
    re_path(r"^trainings/batch$", batch_trainings),
    path("units/estimate", benchmark_test_00046.estimate_units),
    path(route="devices/lock", view=benchmark_test_00048.LockDevices.as_view(), name="devices-lock"),
    path(route="devices/lock/draft", view=benchmark_test_00048.StoreLockDevices.as_view(), name="devices-lock-draft"),
    re_path(r"^agreements/track$", track_agreements),
    re_path(r"^promotions/unlock$", unlock_promotions),
    path("reservations/confirm", benchmark_test_00052.confirm_reservations),
    re_path(r"^shifts/cancel$", cancel_shifts),
    path(route="devices/plan", view=benchmark_test_00056.PlanDevices.as_view(), name="devices-plan"),
    re_path(r"^stores/transfer$", transfer_stores),
    path(route="bookings/assign", view=benchmark_test_00058.AssignBookings.as_view(), name="bookings-assign"),
    path("plans/", include([path("prioritize", benchmark_test_00060.prioritize_plans)])),
    path("tours/transfer", benchmark_test_00061.transfer_tours),
    path(route="seasons/track", view=benchmark_test_00062.TrackSeasons.as_view(), name="seasons-track"),
    path("registrations/", include([path("review", benchmark_test_00063.review_registrations)])),
    path(route="kits/review", view=benchmark_test_00066.ReviewKits.as_view(), name="kits-review"),
    re_path(r"^subscriptions/transfer$", transfer_subscriptions),
    path(route="contracts/pin", view=benchmark_test_00068.PinContracts.as_view(), name="contracts-pin"),
    path(route="carts/pause", view=benchmark_test_00069.PauseCarts.as_view(), name="carts-pause"),
    path("packages/split/<path:path_param>", benchmark_test_00070.split_packages),
    path(route="enrollments/suspend", view=benchmark_test_00071.SuspendEnrollments.as_view(), name="enrollments-suspend"),
    re_path(r"^deliveries/activate$", activate_deliveries),
    path(route="campaigns/resume", view=benchmark_test_00073.ResumeCampaigns.as_view(), name="campaigns-resume"),
    re_path(r"^categories/assign$", assign_categories),
    re_path(r"^discounts/submit$", submit_discounts),
    path("events/approve", benchmark_test_00076.approve_events),
    re_path(r"^payments/plan$", plan_payments),
    path(route="vouchers/confirm", view=benchmark_test_00078.ConfirmVouchers.as_view(), name="vouchers-confirm"),
    path("deliveries/summarize", benchmark_test_00079.summarize_deliveries),
    path(route="programs/merge", view=benchmark_test_00080.MergePrograms.as_view(), name="programs-merge"),
    path("memberships/split", benchmark_test_00082.split_memberships),
    path("assets/plan", benchmark_test_00084.plan_assets),
    path(route="plans/summarize", view=benchmark_test_00085.SummarizePlans.as_view(), name="plans-summarize"),
    path(route="units/merge", view=benchmark_test_00086.MergeUnits.as_view(), name="units-merge"),
    path("timesheets/", include([path("reassign", benchmark_test_00087.reassign_timesheets)])),
    path("seasons/settle", benchmark_test_00088.settle_seasons),
    path(route="estimates/show", view=benchmark_test_00089.ShowEstimates.as_view(), name="estimates-show"),
    path("positions/", include([path("archive", benchmark_test_00090.archive_positions)])),
    path(route="shipments/review", view=benchmark_test_00091.ReviewShipments.as_view(), name="shipments-review"),
    path("suppliers/", include([path("update", benchmark_test_00093.update_suppliers)])),
    re_path(r"^programs/review$", review_programs),
    re_path(r"^segments/batch$", batch_segments),
    path("carts/unlock", benchmark_test_00096.unlock_carts),
    path("shipments/close", benchmark_test_00097.close_shipments),
    path("products/", include([path("show", benchmark_test_00098.show_products)])),
    re_path(r"^milestones/suspend$", suspend_milestones),
    path("grants/suspend", benchmark_test_00100.suspend_grants),
    path("tickets/", include([path("settle", benchmark_test_00102.settle_tickets)])),
    path("tickets/", include([path("settle/draft", benchmark_test_00102.store_settle_tickets)])),
    path(route="inspections/detail", view=benchmark_test_00103.DetailInspections.as_view(), name="inspections-detail"),
    path(route="invoices/notify", view=benchmark_test_00104.NotifyInvoices.as_view(), name="invoices-notify"),
    path("carriers/", include([path("list", benchmark_test_00105.list_carriers)])),
    re_path(r"^batches/pause$", pause_batches),
    path("agreements/", include([path("close", benchmark_test_00107.close_agreements)])),
    path("rewards/", include([path("reserve", benchmark_test_00108.reserve_rewards)])),
    path("agreements/", include([path("hold", benchmark_test_00109.hold_agreements)])),
    path("dispatches/", include([path("plan", benchmark_test_00111.plan_dispatches)])),
    path("shipments/", include([path("unlock/<path:path_param>", benchmark_test_00112.unlock_shipments)])),
    re_path(r"^menus/show$", show_menus),
    path("departments/", include([path("show", benchmark_test_00114.show_departments)])),
    re_path(r"^portfolios/price$", price_portfolios),
    re_path(r"^locations/review$", review_locations),
    path("tenants/", include([path("split", benchmark_test_00119.split_tenants)])),
    path(route="returns/split", view=benchmark_test_00122.SplitReturns.as_view(), name="returns-split"),
    path("itineraries/extend", benchmark_test_00124.extend_itineraries),
    re_path(r"^carts/reopen$", reopen_carts),
    path(route="grants/detail/<path:path_param>", view=benchmark_test_00126.DetailGrants.as_view(), name="grants-detail"),
    path("collections/", include([path("approve", benchmark_test_00127.approve_collections)])),
    path(route="coupons/prioritize", view=benchmark_test_00128.PrioritizeCoupons.as_view(), name="coupons-prioritize"),
    path(route="donations/suspend", view=benchmark_test_00129.SuspendDonations.as_view(), name="donations-suspend"),
    re_path(r"^rewards/finalize/(?P<path_param>.+)$", finalize_rewards),
    path("teams/publish", benchmark_test_00132.publish_teams),
    path(route="orders/review", view=benchmark_test_00133.ReviewOrders.as_view(), name="orders-review"),
    path("devices/create", benchmark_test_00134.create_devices),
    re_path(r"^locations/detail$", detail_locations),
    path(route="patients/create", view=benchmark_test_00137.CreatePatients.as_view(), name="patients-create"),
    path("appointments/notify", benchmark_test_00138.notify_appointments),
    re_path(r"^periods/lock$", lock_periods),
    path(route="patients/reserve", view=benchmark_test_00140.ReservePatients.as_view(), name="patients-reserve"),
    re_path(r"^registrations/rank$", rank_registrations),
    path("segments/", include([path("pause", benchmark_test_00142.pause_segments)])),
    path("vendors/schedule", benchmark_test_00143.schedule_vendors),
    path("vendors/schedule/draft", benchmark_test_00143.store_schedule_vendors),
    path("lots/", include([path("resume", benchmark_test_00144.resume_lots)])),
    path("badges/duplicate", benchmark_test_00145.duplicate_badges),
    path(route="articles/hold", view=benchmark_test_00146.HoldArticles.as_view(), name="articles-hold"),
    path("coupons/pin", benchmark_test_00147.pin_coupons),
    path("shipments/", include([path("lock", benchmark_test_00148.lock_shipments)])),
    path(route="terms/schedule", view=benchmark_test_00150.ScheduleTerms.as_view(), name="terms-schedule"),
    path(route="terms/pin", view=benchmark_test_00151.PinTerms.as_view(), name="terms-pin"),
    re_path(r"^pledges/estimate$", estimate_pledges),
    path("forecasts/", include([path("restore", benchmark_test_00154.restore_forecasts)])),
    path(route="quotes/track/<path:path_param>", view=benchmark_test_00155.TrackQuotes.as_view(), name="quotes-track"),
    path("bookings/schedule", benchmark_test_00156.schedule_bookings),
    path("pickups/submit/<path:path_param>", benchmark_test_00158.submit_pickups),
    path("estimates/duplicate", benchmark_test_00159.duplicate_estimates),
    re_path(r"^periods/transfer$", transfer_periods),
    path(route="rosters/activate", view=benchmark_test_00161.ActivateRosters.as_view(), name="rosters-activate"),
    path("guests/list", benchmark_test_00163.list_guests),
    re_path(r"^warranties/list$", list_warranties),
    path(route="vouchers/hold/<path:path_param>", view=benchmark_test_00166.HoldVouchers.as_view(), name="vouchers-hold"),
    path("deposits/", include([path("plan", benchmark_test_00167.plan_deposits)])),
    path("prices/schedule", benchmark_test_00168.schedule_prices),
    path("promotions/", include([path("track", benchmark_test_00169.track_promotions)])),
    path("estimates/cancel", benchmark_test_00170.cancel_estimates),
    path("estimates/cancel/draft", benchmark_test_00170.store_cancel_estimates),
    re_path(r"^programs/pin$", pin_programs),
    path("guests/track", benchmark_test_00173.track_guests),
    path("teams/resume", benchmark_test_00174.resume_teams),
    path("quotes/resume", benchmark_test_00175.resume_quotes),
    path("seasons/", include([path("archive", benchmark_test_00176.archive_seasons)])),
    path("batches/transfer", benchmark_test_00179.transfer_batches),
    path("devices/schedule/<path:path_param>", benchmark_test_00180.schedule_devices),
    path("shipments/assign", benchmark_test_00181.assign_shipments),
    path("shipments/assign/draft", benchmark_test_00181.store_assign_shipments),
    path(route="rentals/estimate", view=benchmark_test_00182.EstimateRentals.as_view(), name="rentals-estimate"),
    path(route="seasons/reschedule", view=benchmark_test_00183.RescheduleSeasons.as_view(), name="seasons-reschedule"),
    path(route="payouts/assign", view=benchmark_test_00185.AssignPayouts.as_view(), name="payouts-assign"),
    path("benefits/approve", benchmark_test_00187.approve_benefits),
    path("seasons/transfer", benchmark_test_00188.transfer_seasons),
    path(route="pledges/tally", view=benchmark_test_00189.TallyPledges.as_view(), name="pledges-tally"),
    re_path(r"^lots/suspend$", suspend_lots),
    re_path(r"^ratings/track$", track_ratings),
    path("listings/", include([path("cancel", benchmark_test_00192.cancel_listings)])),
    path(route="tours/approve", view=benchmark_test_00193.ApproveTours.as_view(), name="tours-approve"),
    re_path(r"^wishlists/create$", create_wishlists),
    path("reviews/close/<path:path_param>", benchmark_test_00195.close_reviews),
    path(route="packages/estimate", view=benchmark_test_00196.EstimatePackages.as_view(), name="packages-estimate"),
    path("forecasts/pause", benchmark_test_00197.pause_forecasts),
    re_path(r"^branches/reserve$", reserve_branches),
    path("deposits/unlock", benchmark_test_00199.unlock_deposits),
    re_path(r"^donations/unlock$", unlock_donations),
    re_path(r"^allocations/pin$", pin_allocations),
    re_path(r"^inspections/unlock$", unlock_inspections),
    path(route="accounts/update", view=benchmark_test_00204.UpdateAccounts.as_view(), name="accounts-update"),
    path(route="surveys/rank", view=benchmark_test_00205.RankSurveys.as_view(), name="surveys-rank"),
    path(route="trips/update", view=benchmark_test_00206.UpdateTrips.as_view(), name="trips-update"),
    path("trainings/estimate", benchmark_test_00207.estimate_trainings),
    path("balances/plan", benchmark_test_00208.plan_balances),
    re_path(r"^credits/finalize$", finalize_credits),
    path(route="devices/list", view=benchmark_test_00210.ListDevices.as_view(), name="devices-list"),
    path("products/", include([path("approve", benchmark_test_00211.approve_products)])),
    re_path(r"^deliveries/update$", update_deliveries),
    re_path(r"^agreements/lock$", lock_agreements),
    path(route="listings/transfer", view=benchmark_test_00214.TransferListings.as_view(), name="listings-transfer"),
    re_path(r"^badges/prioritize$", prioritize_badges),
    path(route="invoices/restore", view=benchmark_test_00217.RestoreInvoices.as_view(), name="invoices-restore"),
    re_path(r"^carts/assign$", assign_carts),
    path("installments/settle", benchmark_test_00219.settle_installments),
    path(route="parcels/prioritize", view=benchmark_test_00220.PrioritizeParcels.as_view(), name="parcels-prioritize"),
    path("branches/extend", benchmark_test_00221.extend_branches),
    path("tours/", include([path("show", benchmark_test_00223.show_tours)])),
    re_path(r"^seasons/detail$", detail_seasons),
    path(route="venues/approve", view=benchmark_test_00225.ApproveVenues.as_view(), name="venues-approve"),
    path(route="venues/approve/draft", view=benchmark_test_00225.StoreApproveVenues.as_view(), name="venues-approve-draft"),
    re_path(r"^patients/notify$", notify_patients),
    path("menus/hold", benchmark_test_00227.hold_menus),
    path("categories/create", benchmark_test_00229.create_categories),
    path("shifts/list/<path:path_param>", benchmark_test_00230.list_shifts),
    path("branches/lock", benchmark_test_00231.lock_branches),
    re_path(r"^wishlists/assign$", assign_wishlists),
    re_path(r"^contacts/price$", price_contacts),
    path("leads/pause", benchmark_test_00234.pause_leads),
    path(route="collections/review", view=benchmark_test_00235.ReviewCollections.as_view(), name="collections-review"),
    path("tasks/rate", benchmark_test_00236.rate_tasks),
    re_path(r"^jobs/reschedule$", reschedule_jobs),
    path("tickets/", include([path("show", benchmark_test_00239.show_tickets)])),
    path("teams/archive/<path:path_param>", benchmark_test_00241.archive_teams),
    re_path(r"^addresses/summarize$", summarize_addresses),
    path("claims/close", benchmark_test_00245.close_claims),
    re_path(r"^facilities/approve/(?P<path_param>.+)$", approve_facilities),
    path("budgets/", include([path("tally", benchmark_test_00248.tally_budgets)])),
    path(route="addresses/assign", view=benchmark_test_00249.AssignAddresses.as_view(), name="addresses-assign"),
    path("milestones/", include([path("price", benchmark_test_00250.price_milestones)])),
    re_path(r"^tickets/summarize$", summarize_tickets),
    path(route="products/extend", view=benchmark_test_00252.ExtendProducts.as_view(), name="products-extend"),
    path(route="forecasts/unlock", view=benchmark_test_00253.UnlockForecasts.as_view(), name="forecasts-unlock"),
    path(route="estimates/unlock", view=benchmark_test_00254.UnlockEstimates.as_view(), name="estimates-unlock"),
    re_path(r"^batches/reserve$", reserve_batches),
    path("registrations/summarize", benchmark_test_00256.summarize_registrations),
    path(route="lessons/assign", view=benchmark_test_00257.AssignLessons.as_view(), name="lessons-assign"),
    re_path(r"^balances/track$", track_balances),
    path("subscriptions/finalize", benchmark_test_00259.finalize_subscriptions),
    re_path(r"^grants/reserve$", reserve_grants),
    path("branches/prioritize", benchmark_test_00261.prioritize_branches),
    re_path(r"^receipts/pause$", pause_receipts),
    path(route="quotes/reserve", view=benchmark_test_00263.ReserveQuotes.as_view(), name="quotes-reserve"),
    path("rewards/close", benchmark_test_00264.close_rewards),
    path("enrollments/", include([path("track", benchmark_test_00265.track_enrollments)])),
    re_path(r"^prices/resume$", resume_prices),
    re_path(r"^prices/resume/draft$", store_resume_prices),
    path(route="categories/reconcile", view=benchmark_test_00267.ReconcileCategories.as_view(), name="categories-reconcile"),
    path(route="suppliers/list", view=benchmark_test_00269.ListSuppliers.as_view(), name="suppliers-list"),
    path(route="memberships/list", view=benchmark_test_00270.ListMemberships.as_view(), name="memberships-list"),
    path("periods/activate", benchmark_test_00271.activate_periods),
    re_path(r"^contacts/settle$", settle_contacts),
    path(route="prescriptions/reconcile", view=benchmark_test_00273.ReconcilePrescriptions.as_view(), name="prescriptions-reconcile"),
    path(route="grants/plan", view=benchmark_test_00275.PlanGrants.as_view(), name="grants-plan"),
    path("appointments/approve", benchmark_test_00276.approve_appointments),
    path(route="projects/confirm", view=benchmark_test_00277.ConfirmProjects.as_view(), name="projects-confirm"),
    path("suppliers/detail", benchmark_test_00278.detail_suppliers),
    path(route="leads/rate", view=benchmark_test_00279.RateLeads.as_view(), name="leads-rate"),
    path(route="leads/rate/draft", view=benchmark_test_00279.StoreRateLeads.as_view(), name="leads-rate-draft"),
    re_path(r"^drivers/create$", create_drivers),
    path(route="departments/hold", view=benchmark_test_00282.HoldDepartments.as_view(), name="departments-hold"),
    re_path(r"^terms/create$", create_terms),
    path(route="portfolios/prioritize/<path:path_param>", view=benchmark_test_00284.PrioritizePortfolios.as_view(), name="portfolios-prioritize"),
    path("orders/lock", benchmark_test_00285.lock_orders),
    path(route="periods/suspend", view=benchmark_test_00286.SuspendPeriods.as_view(), name="periods-suspend"),
    path("projects/assign/<path:path_param>", benchmark_test_00287.assign_projects),
    re_path(r"^timesheets/hold$", hold_timesheets),
    path("programs/list", benchmark_test_00289.list_programs),
    path("reviews/", include([path("review", benchmark_test_00290.review_reviews)])),
    path("balances/schedule", benchmark_test_00291.schedule_balances),
    path("programs/", include([path("unlock/<path:path_param>", benchmark_test_00292.unlock_programs)])),
    re_path(r"^allocations/restore$", restore_allocations),
    path("payments/tally", benchmark_test_00294.tally_payments),
    re_path(r"^purchases/track$", track_purchases),
    path("forecasts/publish", benchmark_test_00297.publish_forecasts),
    re_path(r"^warranties/assign$", assign_warranties),
    path("tenants/lock", benchmark_test_00301.lock_tenants),
    path("tenants/lock/draft", benchmark_test_00301.store_lock_tenants),
    path("shifts/", include([path("close", benchmark_test_00302.close_shifts)])),
    path(route="articles/confirm", view=benchmark_test_00303.ConfirmArticles.as_view(), name="articles-confirm"),
    path("deposits/", include([path("transfer", benchmark_test_00304.transfer_deposits)])),
    path("receipts/", include([path("merge", benchmark_test_00305.merge_receipts)])),
    path(route="receipts/archive", view=benchmark_test_00306.ArchiveReceipts.as_view(), name="receipts-archive"),
    re_path(r"^devices/activate$", activate_devices),
    path(route="stores/track", view=benchmark_test_00309.TrackStores.as_view(), name="stores-track"),
    re_path(r"^plans/cancel/(?P<path_param>.+)$", cancel_plans),
    re_path(r"^returns/reopen$", reopen_returns),
    re_path(r"^refunds/batch$", batch_refunds),
    path(route="bids/unlock", view=benchmark_test_00313.UnlockBids.as_view(), name="bids-unlock"),
    path("invoices/", include([path("extend", benchmark_test_00314.extend_invoices)])),
    re_path(r"^invoices/hold$", hold_invoices),
    path("estimates/", include([path("lock", benchmark_test_00316.lock_estimates)])),
    re_path(r"^suppliers/tally$", tally_suppliers),
    path("orders/list", benchmark_test_00318.list_orders),
    path("warehouses/assign", benchmark_test_00319.assign_warehouses),
    re_path(r"^payouts/summarize$", summarize_payouts),
    path(route="rewards/tally", view=benchmark_test_00321.TallyRewards.as_view(), name="rewards-tally"),
    re_path(r"^transfers/duplicate$", duplicate_transfers),
    path("locations/list", benchmark_test_00324.list_locations),
    re_path(r"^teams/create$", create_teams),
    path("plans/", include([path("review", benchmark_test_00327.review_plans)])),
    path("products/reassign", benchmark_test_00328.reassign_products),
    path("enrollments/reassign", benchmark_test_00329.reassign_enrollments),
    re_path(r"^seasons/merge$", merge_seasons),
    re_path(r"^discounts/unlock$", unlock_discounts),
    path("returns/unlock", benchmark_test_00332.unlock_returns),
    path("pledges/", include([path("suspend", benchmark_test_00333.suspend_pledges)])),
    re_path(r"^listings/duplicate$", duplicate_listings),
    path("departments/", include([path("extend", benchmark_test_00335.extend_departments)])),
    re_path(r"^positions/finalize$", finalize_positions),
    path("workorders/tally", benchmark_test_00338.tally_workorders),
    re_path(r"^promotions/price$", price_promotions),
    path(route="articles/cancel", view=benchmark_test_00340.CancelArticles.as_view(), name="articles-cancel"),
    path(route="enrollments/estimate", view=benchmark_test_00341.EstimateEnrollments.as_view(), name="enrollments-estimate"),
    path("warranties/", include([path("create", benchmark_test_00342.create_warranties)])),
    path("tenants/", include([path("track", benchmark_test_00343.track_tenants)])),
    path(route="tenants/cancel", view=benchmark_test_00344.CancelTenants.as_view(), name="tenants-cancel"),
    re_path(r"^contacts/duplicate$", duplicate_contacts),
    re_path(r"^discounts/plan$", plan_discounts),
    path("departments/", include([path("batch", benchmark_test_00347.batch_departments)])),
    path(route="stores/tally", view=benchmark_test_00348.TallyStores.as_view(), name="stores-tally"),
    path("articles/", include([path("extend", benchmark_test_00349.extend_articles)])),
    path(route="events/submit", view=benchmark_test_00350.SubmitEvents.as_view(), name="events-submit"),
    path("contracts/", include([path("rank", benchmark_test_00352.rank_contracts)])),
    re_path(r"^inspections/prioritize$", prioritize_inspections),
    path("coupons/", include([path("publish", benchmark_test_00356.publish_coupons)])),
    re_path(r"^lots/reschedule$", reschedule_lots),
    path("listings/price", benchmark_test_00358.price_listings),
    path("patients/unlock", benchmark_test_00360.unlock_patients),
    re_path(r"^locations/create$", create_locations),
    path("orders/pin", benchmark_test_00362.pin_orders),
    path(route="coupons/transfer", view=benchmark_test_00364.TransferCoupons.as_view(), name="coupons-transfer"),
    path("programs/update", benchmark_test_00365.update_programs),
    path("assets/", include([path("show", benchmark_test_00366.show_assets)])),
    path("projects/", include([path("estimate", benchmark_test_00367.estimate_projects)])),
    path("accounts/assign", benchmark_test_00368.assign_accounts),
    path(route="dispatches/finalize/<path:path_param>", view=benchmark_test_00369.FinalizeDispatches.as_view(), name="dispatches-finalize"),
    path(route="facilities/activate", view=benchmark_test_00370.ActivateFacilities.as_view(), name="facilities-activate"),
    path("invoices/prioritize", benchmark_test_00371.prioritize_invoices),
    path("positions/", include([path("submit", benchmark_test_00372.submit_positions)])),
    path("positions/", include([path("submit/draft", benchmark_test_00372.store_submit_positions)])),
    path("leases/", include([path("rate", benchmark_test_00373.rate_leases)])),
    path("courses/", include([path("submit", benchmark_test_00375.submit_courses)])),
    re_path(r"^projects/reconcile$", reconcile_projects),
    path(route="appointments/cancel", view=benchmark_test_00378.CancelAppointments.as_view(), name="appointments-cancel"),
    path(route="reviews/confirm", view=benchmark_test_00379.ConfirmReviews.as_view(), name="reviews-confirm"),
    path(route="contracts/hold", view=benchmark_test_00381.HoldContracts.as_view(), name="contracts-hold"),
    path(route="contracts/hold/draft", view=benchmark_test_00381.StoreHoldContracts.as_view(), name="contracts-hold-draft"),
    re_path(r"^visits/reserve$", reserve_visits),
    path("units/schedule", benchmark_test_00383.schedule_units),
    path("allocations/", include([path("close", benchmark_test_00384.close_allocations)])),
    re_path(r"^clinics/show$", show_clinics),
    path("estimates/", include([path("tally", benchmark_test_00386.tally_estimates)])),
    path(route="carriers/review", view=benchmark_test_00387.ReviewCarriers.as_view(), name="carriers-review"),
    path(route="deposits/hold", view=benchmark_test_00388.HoldDeposits.as_view(), name="deposits-hold"),
    path(route="returns/detail", view=benchmark_test_00389.DetailReturns.as_view(), name="returns-detail"),
    re_path(r"^payments/rate$", rate_payments),
    re_path(r"^categories/reassign$", reassign_categories),
    path("expenses/", include([path("track", benchmark_test_00392.track_expenses)])),
    path("vehicles/", include([path("detail", benchmark_test_00394.detail_vehicles)])),
    re_path(r"^products/tally$", tally_products),
    re_path(r"^orders/suspend$", suspend_orders),
    re_path(r"^budgets/reconcile$", reconcile_budgets),
    path("contracts/reconcile", benchmark_test_00398.reconcile_contracts),
    re_path(r"^donations/assign$", assign_donations),
    path(route="memberships/tally", view=benchmark_test_00400.TallyMemberships.as_view(), name="memberships-tally"),
    re_path(r"^timesheets/extend$", extend_timesheets),
    re_path(r"^itineraries/split$", split_itineraries),
    path("warehouses/", include([path("pin", benchmark_test_00403.pin_warehouses)])),
    path("bids/resume", benchmark_test_00404.resume_bids),
    path(route="subscriptions/pin", view=benchmark_test_00405.PinSubscriptions.as_view(), name="subscriptions-pin"),
    path(route="lots/hold", view=benchmark_test_00406.HoldLots.as_view(), name="lots-hold"),
    re_path(r"^teams/split$", split_teams),
    path("contracts/", include([path("pause", benchmark_test_00408.pause_contracts)])),
    path("addresses/", include([path("reserve", benchmark_test_00409.reserve_addresses)])),
    re_path(r"^dispatches/split$", split_dispatches),
    path(route="shifts/unlock", view=benchmark_test_00411.UnlockShifts.as_view(), name="shifts-unlock"),
    re_path(r"^bids/track$", track_bids),
    path("venues/notify", benchmark_test_00413.notify_venues),
    re_path(r"^benefits/reserve$", reserve_benefits),
    path("facilities/notify", benchmark_test_00415.notify_facilities),
    path(route="carriers/show", view=benchmark_test_00416.ShowCarriers.as_view(), name="carriers-show"),
    path("facilities/", include([path("reconcile", benchmark_test_00417.reconcile_facilities)])),
    re_path(r"^partners/reassign$", reassign_partners),
    path("bookings/extend", benchmark_test_00420.extend_bookings),
    path(route="wishlists/settle", view=benchmark_test_00421.SettleWishlists.as_view(), name="wishlists-settle"),
    path("fleets/track", benchmark_test_00422.track_fleets),
    re_path(r"^parcels/schedule$", schedule_parcels),
    path(route="subscriptions/restore", view=benchmark_test_00424.RestoreSubscriptions.as_view(), name="subscriptions-restore"),
    path("clinics/", include([path("extend", benchmark_test_00426.extend_clinics)])),
    path("events/", include([path("reassign", benchmark_test_00427.reassign_events)])),
    path("events/", include([path("reassign/draft", benchmark_test_00427.store_reassign_events)])),
    re_path(r"^clinics/reassign$", reassign_clinics),
    path(route="prescriptions/batch", view=benchmark_test_00432.BatchPrescriptions.as_view(), name="prescriptions-batch"),
    path(route="quotes/reassign", view=benchmark_test_00433.ReassignQuotes.as_view(), name="quotes-reassign"),
    path("installments/reserve", benchmark_test_00434.reserve_installments),
    path(route="plans/list", view=benchmark_test_00435.ListPlans.as_view(), name="plans-list"),
    path(route="orders/update", view=benchmark_test_00436.UpdateOrders.as_view(), name="orders-update"),
    path("jobs/batch", benchmark_test_00437.batch_jobs),
    path("accounts/", include([path("duplicate", benchmark_test_00438.duplicate_accounts)])),
    path("addresses/", include([path("extend", benchmark_test_00440.extend_addresses)])),
    re_path(r"^periods/submit$", submit_periods),
    re_path(r"^leads/submit$", submit_leads),
    path(route="payments/hold", view=benchmark_test_00443.HoldPayments.as_view(), name="payments-hold"),
    re_path(r"^vendors/price$", price_vendors),
    path("segments/reopen", benchmark_test_00445.reopen_segments),
    path("segments/reopen/draft", benchmark_test_00445.store_reopen_segments),
    path("vouchers/", include([path("reserve", benchmark_test_00446.reserve_vouchers)])),
    re_path(r"^warehouses/rank$", rank_warehouses),
    path("wishlists/", include([path("restore", benchmark_test_00450.restore_wishlists)])),
    re_path(r"^vehicles/pause$", pause_vehicles),
    path("fulfillments/", include([path("cancel", benchmark_test_00453.cancel_fulfillments)])),
    re_path(r"^payments/resume$", resume_payments),
    path("allocations/", include([path("submit", benchmark_test_00455.submit_allocations)])),
    path(route="lots/rank", view=benchmark_test_00456.RankLots.as_view(), name="lots-rank"),
    path("timesheets/pause", benchmark_test_00457.pause_timesheets),
    path(route="leads/pin", view=benchmark_test_00458.PinLeads.as_view(), name="leads-pin"),
    path(route="leads/pin/draft", view=benchmark_test_00458.StorePinLeads.as_view(), name="leads-pin-draft"),
    re_path(r"^portfolios/create$", create_portfolios),
    re_path(r"^portfolios/create/draft$", store_create_portfolios),
    path(route="claims/reassign", view=benchmark_test_00460.ReassignClaims.as_view(), name="claims-reassign"),
    path("drivers/", include([path("review", benchmark_test_00462.review_drivers)])),
    re_path(r"^purchases/assign$", assign_purchases),
    re_path(r"^bids/lock/(?P<path_param>.+)$", lock_bids),
    re_path(r"^deliveries/create$", create_deliveries),
    path(route="leases/detail", view=benchmark_test_00467.DetailLeases.as_view(), name="leases-detail"),
    path(route="drivers/plan", view=benchmark_test_00469.PlanDrivers.as_view(), name="drivers-plan"),
    path("benefits/", include([path("estimate", benchmark_test_00470.estimate_benefits)])),
    path("parcels/unlock", benchmark_test_00472.unlock_parcels),
    re_path(r"^events/reschedule$", reschedule_events),
    path(route="customers/unlock", view=benchmark_test_00474.UnlockCustomers.as_view(), name="customers-unlock"),
    path("drivers/resume", benchmark_test_00475.resume_drivers),
    path("menus/", include([path("close", benchmark_test_00477.close_menus)])),
    path("menus/", include([path("close/draft", benchmark_test_00477.store_close_menus)])),
    path("contacts/", include([path("merge", benchmark_test_00478.merge_contacts)])),
    re_path(r"^rentals/resume$", resume_rentals),
    re_path(r"^memberships/track$", track_memberships),
    path("bookings/approve", benchmark_test_00481.approve_bookings),
    path("enrollments/show", benchmark_test_00482.show_enrollments),
    re_path(r"^allocations/assign$", assign_allocations),
    path("leads/approve", benchmark_test_00486.approve_leads),
    re_path(r"^claims/split$", split_claims),
    path(route="carts/approve", view=benchmark_test_00488.ApproveCarts.as_view(), name="carts-approve"),
    path("carriers/merge", benchmark_test_00489.merge_carriers),
    path("allocations/plan", benchmark_test_00490.plan_allocations),
    path("events/", include([path("track", benchmark_test_00491.track_events)])),
    path("events/", include([path("track/draft", benchmark_test_00491.store_track_events)])),
    path(route="articles/reschedule/<path:path_param>", view=benchmark_test_00492.RescheduleArticles.as_view(), name="articles-reschedule"),
    path("projects/price", benchmark_test_00493.price_projects),
    re_path(r"^proposals/reopen$", reopen_proposals),
    re_path(r"^bids/batch$", batch_bids),
    re_path(r"^credits/tally$", tally_credits),
    path(route="departments/suspend", view=benchmark_test_00500.SuspendDepartments.as_view(), name="departments-suspend"),
    re_path(r"^branches/reopen$", reopen_branches),
    path("kits/track", benchmark_test_00502.track_kits),
    re_path(r"^kits/hold$", hold_kits),
    path("surveys/", include([path("update", benchmark_test_00504.update_surveys)])),
    path(route="surveys/extend", view=benchmark_test_00506.ExtendSurveys.as_view(), name="surveys-extend"),
    path(route="dispatches/hold", view=benchmark_test_00508.HoldDispatches.as_view(), name="dispatches-hold"),
    path("fulfillments/summarize", benchmark_test_00510.summarize_fulfillments),
    path(route="channels/reconcile", view=benchmark_test_00511.ReconcileChannels.as_view(), name="channels-reconcile"),
    path("forecasts/plan", benchmark_test_00512.plan_forecasts),
    re_path(r"^memberships/prioritize$", prioritize_memberships),
    path("vendors/cancel", benchmark_test_00514.cancel_vendors),
    path("programs/approve", benchmark_test_00515.approve_programs),
    re_path(r"^memberships/rate$", rate_memberships),
    path("timesheets/", include([path("assign", benchmark_test_00519.assign_timesheets)])),
    path("fulfillments/", include([path("hold", benchmark_test_00520.hold_fulfillments)])),
    path("locations/confirm", benchmark_test_00521.confirm_locations),
    path("jobs/", include([path("confirm", benchmark_test_00522.confirm_jobs)])),
    re_path(r"^trainings/update$", update_trainings),
    re_path(r"^positions/activate$", activate_positions),
    path("rewards/submit", benchmark_test_00525.submit_rewards),
    path("estimates/", include([path("price", benchmark_test_00526.price_estimates)])),
    path(route="badges/create", view=benchmark_test_00527.CreateBadges.as_view(), name="badges-create"),
    path("channels/", include([path("reassign", benchmark_test_00528.reassign_channels)])),
    path("", include("testcode.benchmark_test_00026")),
    path("", include("testcode.benchmark_test_00033")),
    path("", include("testcode.benchmark_test_00034")),
    path("", include("testcode.benchmark_test_00038")),
    path("", include("testcode.benchmark_test_00039")),
    path("", include("testcode.benchmark_test_00047")),
    path("", include("testcode.benchmark_test_00049")),
    path("", include("testcode.benchmark_test_00054")),
    path("", include("testcode.benchmark_test_00055")),
    path("", include("testcode.benchmark_test_00059")),
    path("", include("testcode.benchmark_test_00064")),
    path("", include("testcode.benchmark_test_00065")),
    path("", include("testcode.benchmark_test_00081")),
    path("", include("testcode.benchmark_test_00083")),
    path("", include("testcode.benchmark_test_00092")),
    path("", include("testcode.benchmark_test_00101")),
    path("", include("testcode.benchmark_test_00110")),
    path("", include("testcode.benchmark_test_00115")),
    path("", include("testcode.benchmark_test_00118")),
    path("", include("testcode.benchmark_test_00120")),
    path("", include("testcode.benchmark_test_00121")),
    path("", include("testcode.benchmark_test_00123")),
    path("", include("testcode.benchmark_test_00131")),
    path("", include("testcode.benchmark_test_00136")),
    path("", include("testcode.benchmark_test_00149")),
    path("", include("testcode.benchmark_test_00153")),
    path("", include("testcode.benchmark_test_00157")),
    path("", include("testcode.benchmark_test_00162")),
    path("", include("testcode.benchmark_test_00165")),
    path("", include("testcode.benchmark_test_00171")),
    path("", include("testcode.benchmark_test_00177")),
    path("", include("testcode.benchmark_test_00178")),
    path("", include("testcode.benchmark_test_00184")),
    path("", include("testcode.benchmark_test_00186")),
    path("", include("testcode.benchmark_test_00202")),
    path("", include("testcode.benchmark_test_00215")),
    path("", include("testcode.benchmark_test_00222")),
    path("", include("testcode.benchmark_test_00228")),
    path("", include("testcode.benchmark_test_00238")),
    path("", include("testcode.benchmark_test_00240")),
    path("", include("testcode.benchmark_test_00243")),
    path("", include("testcode.benchmark_test_00244")),
    path("", include("testcode.benchmark_test_00246")),
    path("", include("testcode.benchmark_test_00268")),
    path("", include("testcode.benchmark_test_00274")),
    path("", include("testcode.benchmark_test_00281")),
    path("", include("testcode.benchmark_test_00296")),
    path("", include("testcode.benchmark_test_00298")),
    path("", include("testcode.benchmark_test_00299")),
    path("", include("testcode.benchmark_test_00308")),
    path("", include("testcode.benchmark_test_00322")),
    path("", include("testcode.benchmark_test_00325")),
    path("", include("testcode.benchmark_test_00336")),
    path("", include("testcode.benchmark_test_00351")),
    path("", include("testcode.benchmark_test_00353")),
    path("", include("testcode.benchmark_test_00354")),
    path("", include("testcode.benchmark_test_00359")),
    path("", include("testcode.benchmark_test_00363")),
    path("", include("testcode.benchmark_test_00374")),
    path("", include("testcode.benchmark_test_00377")),
    path("", include("testcode.benchmark_test_00380")),
    path("", include("testcode.benchmark_test_00393")),
    path("", include("testcode.benchmark_test_00419")),
    path("", include("testcode.benchmark_test_00425")),
    path("", include("testcode.benchmark_test_00428")),
    path("", include("testcode.benchmark_test_00430")),
    path("", include("testcode.benchmark_test_00431")),
    path("", include("testcode.benchmark_test_00439")),
    path("", include("testcode.benchmark_test_00448")),
    path("", include("testcode.benchmark_test_00449")),
    path("", include("testcode.benchmark_test_00452")),
    path("", include("testcode.benchmark_test_00461")),
    path("", include("testcode.benchmark_test_00463")),
    path("", include("testcode.benchmark_test_00468")),
    path("", include("testcode.benchmark_test_00471")),
    path("", include("testcode.benchmark_test_00476")),
    path("", include("testcode.benchmark_test_00483")),
    path("", include("testcode.benchmark_test_00485")),
    path("", include("testcode.benchmark_test_00496")),
    path("", include("testcode.benchmark_test_00497")),
    path("", include("testcode.benchmark_test_00498")),
    path("", include("testcode.benchmark_test_00505")),
    path("", include("testcode.benchmark_test_00507")),
    path("", include("testcode.benchmark_test_00509")),
    path("", include("testcode.benchmark_test_00516")),
    path("", include("testcode.benchmark_test_00518")),
]
