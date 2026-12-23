from django.urls import include, path, re_path

from . import benchmark_test_00001
from . import benchmark_test_00003
from . import benchmark_test_00004
from . import benchmark_test_00005
from . import benchmark_test_00008
from . import benchmark_test_00009
from . import benchmark_test_00010
from . import benchmark_test_00011
from . import benchmark_test_00012
from . import benchmark_test_00013
from . import benchmark_test_00014
from . import benchmark_test_00015
from . import benchmark_test_00020
from . import benchmark_test_00021
from . import benchmark_test_00023
from . import benchmark_test_00024
from . import benchmark_test_00025
from . import benchmark_test_00026
from . import benchmark_test_00029
from . import benchmark_test_00030
from . import benchmark_test_00031
from . import benchmark_test_00032
from . import benchmark_test_00033
from . import benchmark_test_00036
from . import benchmark_test_00039
from . import benchmark_test_00040
from . import benchmark_test_00042
from . import benchmark_test_00043
from . import benchmark_test_00044
from . import benchmark_test_00045
from . import benchmark_test_00046
from . import benchmark_test_00048
from . import benchmark_test_00050
from . import benchmark_test_00051
from . import benchmark_test_00055
from . import benchmark_test_00056
from . import benchmark_test_00057
from . import benchmark_test_00059
from . import benchmark_test_00060
from . import benchmark_test_00062
from . import benchmark_test_00064
from . import benchmark_test_00065
from . import benchmark_test_00066
from . import benchmark_test_00069
from . import benchmark_test_00070
from . import benchmark_test_00071
from . import benchmark_test_00076
from . import benchmark_test_00077
from . import benchmark_test_00078
from . import benchmark_test_00080
from . import benchmark_test_00082
from . import benchmark_test_00083
from . import benchmark_test_00086
from . import benchmark_test_00087
from . import benchmark_test_00088
from . import benchmark_test_00089
from . import benchmark_test_00090
from . import benchmark_test_00091
from . import benchmark_test_00092
from . import benchmark_test_00093
from . import benchmark_test_00094
from . import benchmark_test_00095
from . import benchmark_test_00096
from . import benchmark_test_00097
from . import benchmark_test_00099
from . import benchmark_test_00100
from . import benchmark_test_00102
from . import benchmark_test_00104
from . import benchmark_test_00106
from . import benchmark_test_00110
from . import benchmark_test_00111
from . import benchmark_test_00112
from . import benchmark_test_00113
from . import benchmark_test_00114
from . import benchmark_test_00115
from . import benchmark_test_00117
from . import benchmark_test_00118
from . import benchmark_test_00119
from . import benchmark_test_00120
from . import benchmark_test_00122
from . import benchmark_test_00123
from . import benchmark_test_00124
from . import benchmark_test_00126
from . import benchmark_test_00127
from . import benchmark_test_00128
from . import benchmark_test_00129
from . import benchmark_test_00130
from . import benchmark_test_00133
from . import benchmark_test_00134
from . import benchmark_test_00138
from . import benchmark_test_00140
from . import benchmark_test_00141
from . import benchmark_test_00142
from . import benchmark_test_00144
from . import benchmark_test_00146
from . import benchmark_test_00148
from . import benchmark_test_00149
from . import benchmark_test_00150
from . import benchmark_test_00154
from . import benchmark_test_00159
from . import benchmark_test_00160
from . import benchmark_test_00161
from . import benchmark_test_00163
from . import benchmark_test_00164
from . import benchmark_test_00166
from . import benchmark_test_00169
from . import benchmark_test_00170
from . import benchmark_test_00173
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00181
from . import benchmark_test_00182
from . import benchmark_test_00183
from . import benchmark_test_00185
from . import benchmark_test_00186
from . import benchmark_test_00188
from . import benchmark_test_00190
from . import benchmark_test_00192
from . import benchmark_test_00193
from . import benchmark_test_00195
from . import benchmark_test_00196
from . import benchmark_test_00197
from . import benchmark_test_00201
from . import benchmark_test_00204
from . import benchmark_test_00205
from . import benchmark_test_00206
from . import benchmark_test_00207
from . import benchmark_test_00208
from . import benchmark_test_00209
from . import benchmark_test_00210
from . import benchmark_test_00211
from . import benchmark_test_00213
from . import benchmark_test_00214
from . import benchmark_test_00215
from . import benchmark_test_00216
from . import benchmark_test_00218
from . import benchmark_test_00219
from . import benchmark_test_00220
from . import benchmark_test_00221
from . import benchmark_test_00222
from . import benchmark_test_00223
from . import benchmark_test_00224
from . import benchmark_test_00226
from . import benchmark_test_00228
from . import benchmark_test_00229
from . import benchmark_test_00230
from . import benchmark_test_00231
from . import benchmark_test_00232
from . import benchmark_test_00233
from . import benchmark_test_00236
from . import benchmark_test_00238
from . import benchmark_test_00239
from . import benchmark_test_00240
from . import benchmark_test_00241
from . import benchmark_test_00242
from . import benchmark_test_00246
from . import benchmark_test_00247
from . import benchmark_test_00248
from . import benchmark_test_00249
from . import benchmark_test_00250
from . import benchmark_test_00251
from . import benchmark_test_00252
from . import benchmark_test_00254
from . import benchmark_test_00255
from . import benchmark_test_00256
from . import benchmark_test_00257
from . import benchmark_test_00259
from . import benchmark_test_00260
from . import benchmark_test_00261
from . import benchmark_test_00263
from . import benchmark_test_00265
from . import benchmark_test_00267
from . import benchmark_test_00269
from . import benchmark_test_00272
from . import benchmark_test_00273
from . import benchmark_test_00276
from . import benchmark_test_00277
from . import benchmark_test_00280
from . import benchmark_test_00283
from . import benchmark_test_00284
from . import benchmark_test_00287
from . import benchmark_test_00288
from . import benchmark_test_00289
from . import benchmark_test_00292
from . import benchmark_test_00296
from . import benchmark_test_00297
from . import benchmark_test_00298
from . import benchmark_test_00299
from . import benchmark_test_00300
from . import benchmark_test_00301
from . import benchmark_test_00306
from . import benchmark_test_00307
from . import benchmark_test_00308
from . import benchmark_test_00309
from . import benchmark_test_00310
from . import benchmark_test_00311
from . import benchmark_test_00312
from . import benchmark_test_00313
from . import benchmark_test_00315
from . import benchmark_test_00317
from . import benchmark_test_00318
from . import benchmark_test_00319
from . import benchmark_test_00322
from . import benchmark_test_00323
from . import benchmark_test_00326
from . import benchmark_test_00327
from . import benchmark_test_00328
from . import benchmark_test_00329
from . import benchmark_test_00332
from . import benchmark_test_00333
from . import benchmark_test_00334
from . import benchmark_test_00336
from . import benchmark_test_00343
from . import benchmark_test_00344
from . import benchmark_test_00345
from . import benchmark_test_00346
from . import benchmark_test_00347
from . import benchmark_test_00348
from . import benchmark_test_00349
from . import benchmark_test_00350
from . import benchmark_test_00351
from . import benchmark_test_00353
from . import benchmark_test_00355
from . import benchmark_test_00356
from . import benchmark_test_00358
from . import benchmark_test_00359
from . import benchmark_test_00361
from . import benchmark_test_00362
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00367
from . import benchmark_test_00368
from . import benchmark_test_00369
from . import benchmark_test_00371
from . import benchmark_test_00372
from . import benchmark_test_00374
from . import benchmark_test_00375
from . import benchmark_test_00376
from . import benchmark_test_00377
from . import benchmark_test_00378
from . import benchmark_test_00381
from . import benchmark_test_00383
from . import benchmark_test_00385
from . import benchmark_test_00386
from . import benchmark_test_00387
from . import benchmark_test_00388
from . import benchmark_test_00391
from . import benchmark_test_00392
from . import benchmark_test_00396
from . import benchmark_test_00398
from . import benchmark_test_00399
from . import benchmark_test_00400
from . import benchmark_test_00401
from . import benchmark_test_00404
from . import benchmark_test_00406
from . import benchmark_test_00409
from . import benchmark_test_00410
from . import benchmark_test_00411
from . import benchmark_test_00414
from . import benchmark_test_00416
from . import benchmark_test_00417
from . import benchmark_test_00419
from . import benchmark_test_00420
from . import benchmark_test_00424
from . import benchmark_test_00427
from . import benchmark_test_00429
from . import benchmark_test_00431
from . import benchmark_test_00432
from . import benchmark_test_00433
from . import benchmark_test_00434
from . import benchmark_test_00435
from . import benchmark_test_00437
from . import benchmark_test_00438
from . import benchmark_test_00441
from . import benchmark_test_00443
from . import benchmark_test_00444
from . import benchmark_test_00445
from . import benchmark_test_00446
from . import benchmark_test_00447
from . import benchmark_test_00448
from . import benchmark_test_00449
from . import benchmark_test_00451
from . import benchmark_test_00452
from . import benchmark_test_00454
from . import benchmark_test_00456
from . import benchmark_test_00458
from . import benchmark_test_00460
from . import benchmark_test_00461
from . import benchmark_test_00462
from . import benchmark_test_00463
from . import benchmark_test_00466
from . import benchmark_test_00467
from . import benchmark_test_00469
from . import benchmark_test_00470
from . import benchmark_test_00471
from . import benchmark_test_00474
from . import benchmark_test_00476
from . import benchmark_test_00479
from . import benchmark_test_00480
from . import benchmark_test_00481
from . import benchmark_test_00485
from . import benchmark_test_00486
from . import benchmark_test_00488
from . import benchmark_test_00490
from . import benchmark_test_00492
from . import benchmark_test_00494
from . import benchmark_test_00496
from . import benchmark_test_00498
from . import benchmark_test_00499
from . import benchmark_test_00500
from . import benchmark_test_00501
from . import benchmark_test_00503
from . import benchmark_test_00504
from . import benchmark_test_00505
from . import benchmark_test_00506
from . import benchmark_test_00507
from . import benchmark_test_00511
from . import benchmark_test_00512
from . import benchmark_test_00513
from . import benchmark_test_00514
from . import benchmark_test_00515
from . import benchmark_test_00517
from . import benchmark_test_00519
from . import benchmark_test_00521
from . import benchmark_test_00522
from . import benchmark_test_00524
from . import benchmark_test_00525
from . import benchmark_test_00527
from . import benchmark_test_00528
from . import benchmark_test_00529
from . import benchmark_test_00531
from . import benchmark_test_00532
from . import benchmark_test_00533
from . import benchmark_test_00538
from . import benchmark_test_00539
from . import benchmark_test_00541
from . import benchmark_test_00545
from . import benchmark_test_00548
from . import benchmark_test_00549
from . import benchmark_test_00550
from . import benchmark_test_00551
from . import benchmark_test_00552
from . import benchmark_test_00555
from . import benchmark_test_00557
from . import benchmark_test_00562
from . import benchmark_test_00563
from . import benchmark_test_00564
from . import benchmark_test_00568
from . import benchmark_test_00569
from . import benchmark_test_00572
from . import benchmark_test_00574
from .benchmark_test_00002 import review_installments
from .benchmark_test_00007 import lock_purchases, store_lock_purchases
from .benchmark_test_00027 import hold_fulfillments
from .benchmark_test_00028 import finalize_itineraries
from .benchmark_test_00034 import merge_payouts
from .benchmark_test_00035 import extend_units
from .benchmark_test_00047 import detail_terms, store_detail_terms
from .benchmark_test_00049 import prioritize_promotions
from .benchmark_test_00063 import rank_kits
from .benchmark_test_00067 import unlock_bids
from .benchmark_test_00068 import hold_deliveries
from .benchmark_test_00073 import summarize_clinics
from .benchmark_test_00075 import activate_purchases
from .benchmark_test_00081 import detail_fleets
from .benchmark_test_00085 import resume_listings
from .benchmark_test_00098 import rate_benefits
from .benchmark_test_00101 import review_enrollments
from .benchmark_test_00103 import extend_tours
from .benchmark_test_00116 import publish_venues
from .benchmark_test_00125 import cancel_discounts
from .benchmark_test_00135 import publish_shifts
from .benchmark_test_00136 import show_leases
from .benchmark_test_00137 import show_products
from .benchmark_test_00139 import merge_rewards
from .benchmark_test_00145 import reconcile_projects
from .benchmark_test_00152 import hold_terms
from .benchmark_test_00155 import transfer_carriers
from .benchmark_test_00157 import detail_purchases
from .benchmark_test_00171 import summarize_surveys
from .benchmark_test_00174 import finalize_tasks
from .benchmark_test_00176 import price_rentals
from .benchmark_test_00177 import publish_appointments
from .benchmark_test_00178 import detail_wishlists
from .benchmark_test_00187 import estimate_warehouses
from .benchmark_test_00189 import unlock_donations
from .benchmark_test_00191 import lock_vouchers
from .benchmark_test_00217 import batch_kits
from .benchmark_test_00227 import batch_bookings
from .benchmark_test_00243 import close_proposals
from .benchmark_test_00244 import reconcile_proposals
from .benchmark_test_00245 import notify_channels
from .benchmark_test_00262 import finalize_events
from .benchmark_test_00266 import pin_menus
from .benchmark_test_00274 import cancel_customers
from .benchmark_test_00279 import reopen_appointments
from .benchmark_test_00281 import schedule_grants
from .benchmark_test_00282 import assign_returns
from .benchmark_test_00285 import estimate_purchases
from .benchmark_test_00291 import merge_tenants
from .benchmark_test_00293 import close_departments
from .benchmark_test_00295 import reschedule_forecasts
from .benchmark_test_00303 import assign_accounts
from .benchmark_test_00304 import restore_leads
from .benchmark_test_00305 import create_estimates, store_create_estimates
from .benchmark_test_00316 import notify_leases
from .benchmark_test_00320 import archive_inspections
from .benchmark_test_00321 import prioritize_shifts
from .benchmark_test_00324 import estimate_enrollments, store_estimate_enrollments
from .benchmark_test_00330 import list_fleets
from .benchmark_test_00331 import update_assets
from .benchmark_test_00335 import cancel_estimates
from .benchmark_test_00337 import duplicate_units
from .benchmark_test_00338 import plan_payments
from .benchmark_test_00339 import prioritize_leases
from .benchmark_test_00340 import review_courses
from .benchmark_test_00341 import activate_tasks
from .benchmark_test_00352 import reconcile_prices
from .benchmark_test_00373 import activate_segments
from .benchmark_test_00389 import split_invoices
from .benchmark_test_00395 import pause_prescriptions
from .benchmark_test_00397 import assign_tours
from .benchmark_test_00402 import prioritize_ratings
from .benchmark_test_00405 import approve_bids
from .benchmark_test_00412 import split_articles
from .benchmark_test_00413 import archive_grants
from .benchmark_test_00415 import cancel_facilities
from .benchmark_test_00421 import assign_rewards
from .benchmark_test_00423 import assign_courses
from .benchmark_test_00425 import resume_coupons
from .benchmark_test_00428 import reopen_estimates
from .benchmark_test_00430 import detail_jobs
from .benchmark_test_00439 import publish_listings
from .benchmark_test_00440 import hold_bids
from .benchmark_test_00459 import duplicate_grants
from .benchmark_test_00472 import extend_receipts
from .benchmark_test_00475 import update_prescriptions
from .benchmark_test_00477 import price_assets
from .benchmark_test_00478 import lock_transfers
from .benchmark_test_00482 import rate_installments
from .benchmark_test_00484 import rate_accounts
from .benchmark_test_00497 import transfer_branches
from .benchmark_test_00509 import confirm_installments
from .benchmark_test_00510 import close_plans
from .benchmark_test_00516 import archive_milestones
from .benchmark_test_00523 import lock_plans, store_lock_plans
from .benchmark_test_00530 import create_surveys
from .benchmark_test_00537 import resume_purchases
from .benchmark_test_00542 import pin_quotes
from .benchmark_test_00543 import activate_periods
from .benchmark_test_00544 import pause_donations
from .benchmark_test_00547 import estimate_deposits
from .benchmark_test_00554 import extend_packages
from .benchmark_test_00556 import submit_claims
from .benchmark_test_00565 import reconcile_vehicles
from .benchmark_test_00570 import detail_suppliers
from .benchmark_test_00571 import pause_terms
from .benchmark_test_00573 import close_badges
from .benchmark_test_00575 import track_coupons

urlpatterns = [
    path(route="claims/create", view=benchmark_test_00001.CreateClaims.as_view(), name="claims-create"),
    re_path(r"^installments/review$", review_installments),
    path("budgets/", include([path("transfer", benchmark_test_00003.transfer_budgets)])),
    path(route="drivers/reassign", view=benchmark_test_00004.ReassignDrivers.as_view(), name="drivers-reassign"),
    path("deposits/settle", benchmark_test_00005.settle_deposits),
    re_path(r"^purchases/lock$", lock_purchases),
    re_path(r"^purchases/lock/draft$", store_lock_purchases),
    path("milestones/close", benchmark_test_00008.close_milestones),
    path(route="wishlists/merge", view=benchmark_test_00009.MergeWishlists.as_view(), name="wishlists-merge"),
    path(route="tickets/finalize", view=benchmark_test_00010.FinalizeTickets.as_view(), name="tickets-finalize"),
    path(route="workorders/cancel", view=benchmark_test_00011.CancelWorkorders.as_view(), name="workorders-cancel"),
    path("payments/", include([path("unlock", benchmark_test_00012.unlock_payments)])),
    path("payments/", include([path("unlock/draft", benchmark_test_00012.store_unlock_payments)])),
    path("subscriptions/", include([path("assign", benchmark_test_00013.assign_subscriptions)])),
    path("locations/unlock", benchmark_test_00014.unlock_locations),
    path(route="listings/extend", view=benchmark_test_00015.ExtendListings.as_view(), name="listings-extend"),
    path("tours/", include([path("create", benchmark_test_00020.create_tours)])),
    path("events/", include([path("rate/<path:path_param>", benchmark_test_00021.rate_events)])),
    path("teams/", include([path("confirm", benchmark_test_00023.confirm_teams)])),
    path("accounts/submit", benchmark_test_00024.submit_accounts),
    path("reviews/track", benchmark_test_00025.track_reviews),
    path("addresses/duplicate", benchmark_test_00026.duplicate_addresses),
    re_path(r"^fulfillments/hold$", hold_fulfillments),
    re_path(r"^itineraries/finalize$", finalize_itineraries),
    path(route="carriers/activate", view=benchmark_test_00029.ActivateCarriers.as_view(), name="carriers-activate"),
    path("menus/plan", benchmark_test_00030.plan_menus),
    path(route="fulfillments/extend", view=benchmark_test_00031.ExtendFulfillments.as_view(), name="fulfillments-extend"),
    path(route="jobs/rank", view=benchmark_test_00032.RankJobs.as_view(), name="jobs-rank"),
    path(route="loans/rate", view=benchmark_test_00033.RateLoans.as_view(), name="loans-rate"),
    re_path(r"^payouts/merge$", merge_payouts),
    re_path(r"^units/extend$", extend_units),
    path("courses/", include([path("pause", benchmark_test_00036.pause_courses)])),
    path("partners/", include([path("notify", benchmark_test_00039.notify_partners)])),
    path("prescriptions/", include([path("lock", benchmark_test_00040.lock_prescriptions)])),
    path("vehicles/notify", benchmark_test_00042.notify_vehicles),
    path("leases/", include([path("close", benchmark_test_00043.close_leases)])),
    path("bids/schedule", benchmark_test_00044.schedule_bids),
    path("trainings/", include([path("resume", benchmark_test_00045.resume_trainings)])),
    path(route="menus/split/<path:path_param>", view=benchmark_test_00046.SplitMenus.as_view(), name="menus-split"),
    re_path(r"^terms/detail$", detail_terms),
    re_path(r"^terms/detail/draft$", store_detail_terms),
    path("events/pin", benchmark_test_00048.pin_events),
    re_path(r"^promotions/prioritize$", prioritize_promotions),
    path(route="loans/detail", view=benchmark_test_00050.DetailLoans.as_view(), name="loans-detail"),
    path("inspections/plan", benchmark_test_00051.plan_inspections),
    path("discounts/tally", benchmark_test_00055.tally_discounts),
    path("donations/", include([path("archive", benchmark_test_00056.archive_donations)])),
    path(route="listings/list", view=benchmark_test_00057.ListListings.as_view(), name="listings-list"),
    path("receipts/batch", benchmark_test_00059.batch_receipts),
    path("payments/", include([path("publish", benchmark_test_00060.publish_payments)])),
    path("clinics/", include([path("price", benchmark_test_00062.price_clinics)])),
    re_path(r"^kits/rank$", rank_kits),
    path("seasons/create/<path:path_param>", benchmark_test_00064.create_seasons),
    path("rewards/", include([path("reserve", benchmark_test_00065.reserve_rewards)])),
    path("inspections/", include([path("approve", benchmark_test_00066.approve_inspections)])),
    re_path(r"^bids/unlock$", unlock_bids),
    re_path(r"^deliveries/hold$", hold_deliveries),
    path(route="proposals/summarize", view=benchmark_test_00069.SummarizeProposals.as_view(), name="proposals-summarize"),
    path(route="refunds/track", view=benchmark_test_00070.TrackRefunds.as_view(), name="refunds-track"),
    path("coupons/review", benchmark_test_00071.review_coupons),
    re_path(r"^clinics/summarize$", summarize_clinics),
    re_path(r"^purchases/activate$", activate_purchases),
    path("bookings/", include([path("review", benchmark_test_00076.review_bookings)])),
    path("bids/publish", benchmark_test_00077.publish_bids),
    path(route="fleets/review", view=benchmark_test_00078.ReviewFleets.as_view(), name="fleets-review"),
    path("packages/", include([path("unlock", benchmark_test_00080.unlock_packages)])),
    re_path(r"^fleets/detail$", detail_fleets),
    path(route="grants/summarize", view=benchmark_test_00082.SummarizeGrants.as_view(), name="grants-summarize"),
    path("inspections/cancel", benchmark_test_00083.cancel_inspections),
    re_path(r"^listings/resume$", resume_listings),
    path("tours/", include([path("finalize", benchmark_test_00086.finalize_tours)])),
    path("agreements/", include([path("submit", benchmark_test_00087.submit_agreements)])),
    path(route="courses/lock", view=benchmark_test_00088.LockCourses.as_view(), name="courses-lock"),
    path(route="orders/show", view=benchmark_test_00089.ShowOrders.as_view(), name="orders-show"),
    path(route="periods/archive/<path:path_param>", view=benchmark_test_00090.ArchivePeriods.as_view(), name="periods-archive"),
    path(route="estimates/rank", view=benchmark_test_00091.RankEstimates.as_view(), name="estimates-rank"),
    path("rosters/suspend", benchmark_test_00092.suspend_rosters),
    path("registrations/", include([path("reschedule", benchmark_test_00093.reschedule_registrations)])),
    path("registrations/", include([path("reschedule/draft", benchmark_test_00093.store_reschedule_registrations)])),
    path("bookings/track", benchmark_test_00094.track_bookings),
    path(route="payments/activate", view=benchmark_test_00095.ActivatePayments.as_view(), name="payments-activate"),
    path("devices/", include([path("finalize", benchmark_test_00096.finalize_devices)])),
    path("reviews/", include([path("schedule", benchmark_test_00097.schedule_reviews)])),
    re_path(r"^benefits/rate$", rate_benefits),
    path("expenses/detail", benchmark_test_00099.detail_expenses),
    path("stores/rank", benchmark_test_00100.rank_stores),
    re_path(r"^enrollments/review$", review_enrollments),
    path(route="periods/review", view=benchmark_test_00102.ReviewPeriods.as_view(), name="periods-review"),
    re_path(r"^tours/extend$", extend_tours),
    path(route="wishlists/price", view=benchmark_test_00104.PriceWishlists.as_view(), name="wishlists-price"),
    path("leads/", include([path("rate", benchmark_test_00106.rate_leads)])),
    path(route="lots/rate", view=benchmark_test_00110.RateLots.as_view(), name="lots-rate"),
    path(route="workorders/tally", view=benchmark_test_00111.TallyWorkorders.as_view(), name="workorders-tally"),
    path("facilities/", include([path("pause", benchmark_test_00112.pause_facilities)])),
    path("stores/restore", benchmark_test_00113.restore_stores),
    path("teams/rate", benchmark_test_00114.rate_teams),
    path("benefits/", include([path("track", benchmark_test_00115.track_benefits)])),
    re_path(r"^venues/publish$", publish_venues),
    path("coupons/", include([path("publish", benchmark_test_00117.publish_coupons)])),
    path(route="appointments/show", view=benchmark_test_00118.ShowAppointments.as_view(), name="appointments-show"),
    path(route="grants/suspend", view=benchmark_test_00119.SuspendGrants.as_view(), name="grants-suspend"),
    path("rentals/reconcile", benchmark_test_00120.reconcile_rentals),
    path("credits/show", benchmark_test_00122.show_credits),
    path("pledges/transfer", benchmark_test_00123.transfer_pledges),
    path("vouchers/confirm", benchmark_test_00124.confirm_vouchers),
    re_path(r"^discounts/cancel$", cancel_discounts),
    path("returns/summarize", benchmark_test_00126.summarize_returns),
    path("packages/", include([path("show", benchmark_test_00127.show_packages)])),
    path("units/update", benchmark_test_00128.update_units),
    path("wishlists/", include([path("submit", benchmark_test_00129.submit_wishlists)])),
    path(route="collections/plan", view=benchmark_test_00130.PlanCollections.as_view(), name="collections-plan"),
    path("channels/batch", benchmark_test_00133.batch_channels),
    path("batches/confirm", benchmark_test_00134.confirm_batches),
    re_path(r"^shifts/publish$", publish_shifts),
    re_path(r"^leases/show$", show_leases),
    re_path(r"^products/show$", show_products),
    path("memberships/unlock", benchmark_test_00138.unlock_memberships),
    re_path(r"^rewards/merge$", merge_rewards),
    path("benefits/hold", benchmark_test_00140.hold_benefits),
    path("facilities/create", benchmark_test_00141.create_facilities),
    path("tasks/", include([path("plan", benchmark_test_00142.plan_tasks)])),
    path("tasks/", include([path("plan/draft", benchmark_test_00142.store_plan_tasks)])),
    path("jobs/update", benchmark_test_00144.update_jobs),
    re_path(r"^projects/reconcile$", reconcile_projects),
    path("deliveries/close", benchmark_test_00146.close_deliveries),
    path(route="appointments/reserve", view=benchmark_test_00148.ReserveAppointments.as_view(), name="appointments-reserve"),
    path("itineraries/", include([path("reopen", benchmark_test_00149.reopen_itineraries)])),
    path("accounts/", include([path("detail", benchmark_test_00150.detail_accounts)])),
    re_path(r"^terms/hold$", hold_terms),
    path("quotes/lock", benchmark_test_00154.lock_quotes),
    re_path(r"^carriers/transfer$", transfer_carriers),
    re_path(r"^purchases/detail$", detail_purchases),
    path("teams/", include([path("track", benchmark_test_00159.track_teams)])),
    path(route="installments/create", view=benchmark_test_00160.CreateInstallments.as_view(), name="installments-create"),
    path(route="promotions/reassign", view=benchmark_test_00161.ReassignPromotions.as_view(), name="promotions-reassign"),
    path(route="lessons/detail", view=benchmark_test_00163.DetailLessons.as_view(), name="lessons-detail"),
    path(route="enrollments/finalize", view=benchmark_test_00164.FinalizeEnrollments.as_view(), name="enrollments-finalize"),
    path("vouchers/schedule", benchmark_test_00166.schedule_vouchers),
    path("shifts/", include([path("notify", benchmark_test_00169.notify_shifts)])),
    path("enrollments/", include([path("detail", benchmark_test_00170.detail_enrollments)])),
    re_path(r"^surveys/summarize$", summarize_surveys),
    path("teams/", include([path("estimate", benchmark_test_00173.estimate_teams)])),
    re_path(r"^tasks/finalize$", finalize_tasks),
    re_path(r"^rentals/price$", price_rentals),
    re_path(r"^appointments/publish$", publish_appointments),
    re_path(r"^wishlists/detail$", detail_wishlists),
    path("deposits/", include([path("resume", benchmark_test_00179.resume_deposits)])),
    path("reservations/", include([path("cancel", benchmark_test_00180.cancel_reservations)])),
    path("itineraries/show", benchmark_test_00181.show_itineraries),
    path("assets/", include([path("rank", benchmark_test_00182.rank_assets)])),
    path("dispatches/activate", benchmark_test_00183.activate_dispatches),
    path("warehouses/reserve", benchmark_test_00185.reserve_warehouses),
    path("expenses/", include([path("reassign", benchmark_test_00186.reassign_expenses)])),
    re_path(r"^warehouses/estimate$", estimate_warehouses),
    path("agreements/finalize/<path:path_param>", benchmark_test_00188.finalize_agreements),
    re_path(r"^donations/unlock$", unlock_donations),
    path("dispatches/confirm", benchmark_test_00190.confirm_dispatches),
    re_path(r"^vouchers/lock$", lock_vouchers),
    path("courses/", include([path("close/<path:path_param>", benchmark_test_00192.close_courses)])),
    path(route="listings/estimate", view=benchmark_test_00193.EstimateListings.as_view(), name="listings-estimate"),
    path(route="portfolios/review", view=benchmark_test_00195.ReviewPortfolios.as_view(), name="portfolios-review"),
    path("portfolios/batch", benchmark_test_00196.batch_portfolios),
    path("trainings/", include([path("close", benchmark_test_00197.close_trainings)])),
    path(route="appointments/detail", view=benchmark_test_00201.DetailAppointments.as_view(), name="appointments-detail"),
    path("articles/summarize", benchmark_test_00204.summarize_articles),
    path("grants/", include([path("restore", benchmark_test_00205.restore_grants)])),
    path(route="payments/finalize", view=benchmark_test_00206.FinalizePayments.as_view(), name="payments-finalize"),
    path("bookings/", include([path("pause", benchmark_test_00207.pause_bookings)])),
    path("pickups/", include([path("hold", benchmark_test_00208.hold_pickups)])),
    path(route="leases/settle", view=benchmark_test_00209.SettleLeases.as_view(), name="leases-settle"),
    path(route="warranties/activate", view=benchmark_test_00210.ActivateWarranties.as_view(), name="warranties-activate"),
    path(route="payouts/reconcile", view=benchmark_test_00211.ReconcilePayouts.as_view(), name="payouts-reconcile"),
    path(route="tenants/settle", view=benchmark_test_00213.SettleTenants.as_view(), name="tenants-settle"),
    path(route="tenants/settle/draft", view=benchmark_test_00213.StoreSettleTenants.as_view(), name="tenants-settle-draft"),
    path(route="tasks/notify", view=benchmark_test_00214.NotifyTasks.as_view(), name="tasks-notify"),
    path("segments/", include([path("show", benchmark_test_00215.show_segments)])),
    path("credits/", include([path("notify", benchmark_test_00216.notify_credits)])),
    re_path(r"^kits/batch$", batch_kits),
    path("segments/price", benchmark_test_00218.price_segments),
    path(route="deposits/merge", view=benchmark_test_00219.MergeDeposits.as_view(), name="deposits-merge"),
    path(route="projects/close", view=benchmark_test_00220.CloseProjects.as_view(), name="projects-close"),
    path(route="memberships/activate", view=benchmark_test_00221.ActivateMemberships.as_view(), name="memberships-activate"),
    path("vouchers/", include([path("submit", benchmark_test_00222.submit_vouchers)])),
    path("workorders/publish", benchmark_test_00223.publish_workorders),
    path("lessons/schedule", benchmark_test_00224.schedule_lessons),
    path(route="allocations/pause", view=benchmark_test_00226.PauseAllocations.as_view(), name="allocations-pause"),
    re_path(r"^bookings/batch$", batch_bookings),
    path("invoices/", include([path("create", benchmark_test_00228.create_invoices)])),
    path(route="branches/detail", view=benchmark_test_00229.DetailBranches.as_view(), name="branches-detail"),
    path(route="vouchers/tally", view=benchmark_test_00230.TallyVouchers.as_view(), name="vouchers-tally"),
    path(route="packages/schedule", view=benchmark_test_00231.SchedulePackages.as_view(), name="packages-schedule"),
    path("workorders/", include([path("schedule", benchmark_test_00232.schedule_workorders)])),
    path(route="rewards/finalize", view=benchmark_test_00233.FinalizeRewards.as_view(), name="rewards-finalize"),
    path(route="surveys/archive", view=benchmark_test_00236.ArchiveSurveys.as_view(), name="surveys-archive"),
    path("estimates/confirm", benchmark_test_00238.confirm_estimates),
    path("estimates/confirm/draft", benchmark_test_00238.store_confirm_estimates),
    path("seasons/", include([path("show", benchmark_test_00239.show_seasons)])),
    path("bookings/", include([path("show", benchmark_test_00240.show_bookings)])),
    path("tickets/", include([path("restore", benchmark_test_00241.restore_tickets)])),
    path(route="accounts/settle", view=benchmark_test_00242.SettleAccounts.as_view(), name="accounts-settle"),
    re_path(r"^proposals/close$", close_proposals),
    re_path(r"^proposals/reconcile$", reconcile_proposals),
    re_path(r"^channels/notify$", notify_channels),
    path("patients/", include([path("reopen", benchmark_test_00246.reopen_patients)])),
    path(route="wishlists/show", view=benchmark_test_00247.ShowWishlists.as_view(), name="wishlists-show"),
    path("listings/", include([path("create", benchmark_test_00248.create_listings)])),
    path("assets/detail", benchmark_test_00249.detail_assets),
    path("trips/reopen/<path:path_param>", benchmark_test_00250.reopen_trips),
    path("courses/activate", benchmark_test_00251.activate_courses),
    path("discounts/activate", benchmark_test_00252.activate_discounts),
    path("credits/pin", benchmark_test_00254.pin_credits),
    path("bids/", include([path("extend", benchmark_test_00255.extend_bids)])),
    path("leases/", include([path("extend", benchmark_test_00256.extend_leases)])),
    path(route="milestones/submit", view=benchmark_test_00257.SubmitMilestones.as_view(), name="milestones-submit"),
    path("courses/reserve", benchmark_test_00259.reserve_courses),
    path(route="transfers/plan", view=benchmark_test_00260.PlanTransfers.as_view(), name="transfers-plan"),
    path("wishlists/", include([path("reschedule", benchmark_test_00261.reschedule_wishlists)])),
    re_path(r"^events/finalize$", finalize_events),
    path("transfers/", include([path("split", benchmark_test_00263.split_transfers)])),
    path("suppliers/", include([path("rank", benchmark_test_00265.rank_suppliers)])),
    re_path(r"^menus/pin$", pin_menus),
    path("channels/finalize", benchmark_test_00267.finalize_channels),
    path("agreements/merge", benchmark_test_00269.merge_agreements),
    path(route="transfers/estimate", view=benchmark_test_00272.EstimateTransfers.as_view(), name="transfers-estimate"),
    path("pickups/resume", benchmark_test_00273.resume_pickups),
    re_path(r"^customers/cancel$", cancel_customers),
    path(route="pickups/close", view=benchmark_test_00276.ClosePickups.as_view(), name="pickups-close"),
    path("quotes/", include([path("suspend", benchmark_test_00277.suspend_quotes)])),
    re_path(r"^appointments/reopen$", reopen_appointments),
    path("teams/", include([path("summarize", benchmark_test_00280.summarize_teams)])),
    re_path(r"^grants/schedule$", schedule_grants),
    re_path(r"^returns/assign$", assign_returns),
    path("positions/transfer", benchmark_test_00283.transfer_positions),
    path("menus/merge", benchmark_test_00284.merge_menus),
    re_path(r"^purchases/estimate$", estimate_purchases),
    path(route="expenses/close", view=benchmark_test_00287.CloseExpenses.as_view(), name="expenses-close"),
    path("guests/", include([path("assign", benchmark_test_00288.assign_guests)])),
    path("portfolios/split", benchmark_test_00289.split_portfolios),
    re_path(r"^tenants/merge$", merge_tenants),
    path("donations/", include([path("cancel", benchmark_test_00292.cancel_donations)])),
    re_path(r"^departments/close$", close_departments),
    re_path(r"^forecasts/reschedule$", reschedule_forecasts),
    path("departments/batch", benchmark_test_00296.batch_departments),
    path("pickups/", include([path("track", benchmark_test_00297.track_pickups)])),
    path("venues/update", benchmark_test_00298.update_venues),
    path(route="quotes/schedule", view=benchmark_test_00299.ScheduleQuotes.as_view(), name="quotes-schedule"),
    path("promotions/", include([path("summarize", benchmark_test_00300.summarize_promotions)])),
    path("addresses/", include([path("assign", benchmark_test_00301.assign_addresses)])),
    re_path(r"^accounts/assign$", assign_accounts),
    re_path(r"^leads/restore$", restore_leads),
    re_path(r"^estimates/create$", create_estimates),
    re_path(r"^estimates/create/draft$", store_create_estimates),
    path("branches/", include([path("rank", benchmark_test_00306.rank_branches)])),
    path(route="vouchers/hold", view=benchmark_test_00307.HoldVouchers.as_view(), name="vouchers-hold"),
    path("payments/", include([path("reopen/<path:path_param>", benchmark_test_00308.reopen_payments)])),
    path(route="articles/review", view=benchmark_test_00309.ReviewArticles.as_view(), name="articles-review"),
    path(route="discounts/suspend", view=benchmark_test_00310.SuspendDiscounts.as_view(), name="discounts-suspend"),
    path("badges/", include([path("split", benchmark_test_00311.split_badges)])),
    path("wishlists/", include([path("cancel", benchmark_test_00312.cancel_wishlists)])),
    path("leads/hold", benchmark_test_00313.hold_leads),
    path("milestones/", include([path("tally", benchmark_test_00315.tally_milestones)])),
    re_path(r"^leases/notify$", notify_leases),
    path("invoices/", include([path("detail", benchmark_test_00317.detail_invoices)])),
    path("jobs/", include([path("cancel", benchmark_test_00318.cancel_jobs)])),
    path("vendors/unlock", benchmark_test_00319.unlock_vendors),
    re_path(r"^inspections/archive$", archive_inspections),
    re_path(r"^shifts/prioritize$", prioritize_shifts),
    path(route="installments/schedule", view=benchmark_test_00322.ScheduleInstallments.as_view(), name="installments-schedule"),
    path("collections/", include([path("reschedule", benchmark_test_00323.reschedule_collections)])),
    re_path(r"^enrollments/estimate$", estimate_enrollments),
    re_path(r"^enrollments/estimate/draft$", store_estimate_enrollments),
    path("parcels/", include([path("list", benchmark_test_00326.list_parcels)])),
    path("suppliers/unlock", benchmark_test_00327.unlock_suppliers),
    path(route="plans/reassign", view=benchmark_test_00328.ReassignPlans.as_view(), name="plans-reassign"),
    path("jobs/", include([path("archive", benchmark_test_00329.archive_jobs)])),
    re_path(r"^fleets/list$", list_fleets),
    re_path(r"^assets/update$", update_assets),
    path("categories/", include([path("prioritize", benchmark_test_00332.prioritize_categories)])),
    path("leases/", include([path("list", benchmark_test_00333.list_leases)])),
    path("products/", include([path("split", benchmark_test_00334.split_products)])),
    re_path(r"^estimates/cancel$", cancel_estimates),
    path("articles/unlock", benchmark_test_00336.unlock_articles),
    re_path(r"^units/duplicate$", duplicate_units),
    re_path(r"^payments/plan$", plan_payments),
    re_path(r"^leases/prioritize$", prioritize_leases),
    re_path(r"^courses/review$", review_courses),
    re_path(r"^tasks/activate$", activate_tasks),
    path("benefits/", include([path("tally", benchmark_test_00343.tally_benefits)])),
    path(route="benefits/price/<path:path_param>", view=benchmark_test_00344.PriceBenefits.as_view(), name="benefits-price"),
    path(route="batches/activate", view=benchmark_test_00345.ActivateBatches.as_view(), name="batches-activate"),
    path("donations/", include([path("price", benchmark_test_00346.price_donations)])),
    path("fulfillments/rank", benchmark_test_00347.rank_fulfillments),
    path("bids/tally", benchmark_test_00348.tally_bids),
    path("customers/activate", benchmark_test_00349.activate_customers),
    path("prices/publish", benchmark_test_00350.publish_prices),
    path(route="promotions/lock", view=benchmark_test_00351.LockPromotions.as_view(), name="promotions-lock"),
    re_path(r"^prices/reconcile$", reconcile_prices),
    path(route="packages/assign", view=benchmark_test_00353.AssignPackages.as_view(), name="packages-assign"),
    path("leases/", include([path("archive", benchmark_test_00355.archive_leases)])),
    path("leases/", include([path("detail", benchmark_test_00356.detail_leases)])),
    path("rentals/", include([path("close", benchmark_test_00358.close_rentals)])),
    path(route="menus/extend", view=benchmark_test_00359.ExtendMenus.as_view(), name="menus-extend"),
    path("seasons/", include([path("suspend", benchmark_test_00361.suspend_seasons)])),
    path("patients/", include([path("restore", benchmark_test_00362.restore_patients)])),
    path("segments/reserve", benchmark_test_00364.reserve_segments),
    path("segments/reserve/draft", benchmark_test_00364.store_reserve_segments),
    path("shifts/", include([path("detail", benchmark_test_00365.detail_shifts)])),
    path("reviews/reopen", benchmark_test_00366.reopen_reviews),
    path("reservations/restore", benchmark_test_00367.restore_reservations),
    path(route="stores/reassign", view=benchmark_test_00368.ReassignStores.as_view(), name="stores-reassign"),
    path(route="prices/pin", view=benchmark_test_00369.PinPrices.as_view(), name="prices-pin"),
    path(route="warranties/reserve", view=benchmark_test_00371.ReserveWarranties.as_view(), name="warranties-reserve"),
    path(route="terms/restore", view=benchmark_test_00372.RestoreTerms.as_view(), name="terms-restore"),
    re_path(r"^segments/activate$", activate_segments),
    path("venues/pause", benchmark_test_00374.pause_venues),
    path("rewards/", include([path("cancel", benchmark_test_00375.cancel_rewards)])),
    path(route="articles/approve", view=benchmark_test_00376.ApproveArticles.as_view(), name="articles-approve"),
    path("departments/", include([path("publish", benchmark_test_00377.publish_departments)])),
    path(route="purchases/settle", view=benchmark_test_00378.SettlePurchases.as_view(), name="purchases-settle"),
    path("purchases/", include([path("plan", benchmark_test_00381.plan_purchases)])),
    path("menus/", include([path("update", benchmark_test_00383.update_menus)])),
    path("articles/notify", benchmark_test_00385.notify_articles),
    path("articles/notify/draft", benchmark_test_00385.store_notify_articles),
    path(route="listings/reopen", view=benchmark_test_00386.ReopenListings.as_view(), name="listings-reopen"),
    path("articles/", include([path("restore", benchmark_test_00387.restore_articles)])),
    path(route="donations/hold", view=benchmark_test_00388.HoldDonations.as_view(), name="donations-hold"),
    re_path(r"^invoices/split$", split_invoices),
    path("payouts/", include([path("batch", benchmark_test_00391.batch_payouts)])),
    path("deposits/", include([path("reassign", benchmark_test_00392.reassign_deposits)])),
    re_path(r"^prescriptions/pause$", pause_prescriptions),
    path("wishlists/", include([path("approve", benchmark_test_00396.approve_wishlists)])),
    re_path(r"^tours/assign$", assign_tours),
    path(route="rentals/track", view=benchmark_test_00398.TrackRentals.as_view(), name="rentals-track"),
    path(route="invoices/list", view=benchmark_test_00399.ListInvoices.as_view(), name="invoices-list"),
    path(route="warranties/plan", view=benchmark_test_00400.PlanWarranties.as_view(), name="warranties-plan"),
    path("installments/", include([path("resume", benchmark_test_00401.resume_installments)])),
    re_path(r"^ratings/prioritize$", prioritize_ratings),
    path("projects/", include([path("estimate", benchmark_test_00404.estimate_projects)])),
    re_path(r"^bids/approve$", approve_bids),
    path("pickups/", include([path("finalize", benchmark_test_00406.finalize_pickups)])),
    path("tasks/", include([path("duplicate", benchmark_test_00409.duplicate_tasks)])),
    path("tasks/", include([path("duplicate/draft", benchmark_test_00409.store_duplicate_tasks)])),
    path("itineraries/estimate", benchmark_test_00410.estimate_itineraries),
    path("vendors/", include([path("tally", benchmark_test_00411.tally_vendors)])),
    re_path(r"^articles/split$", split_articles),
    re_path(r"^grants/archive$", archive_grants),
    path("installments/", include([path("split", benchmark_test_00414.split_installments)])),
    re_path(r"^facilities/cancel$", cancel_facilities),
    path(route="programs/price", view=benchmark_test_00416.PricePrograms.as_view(), name="programs-price"),
    path("returns/cancel", benchmark_test_00417.cancel_returns),
    path("memberships/", include([path("publish", benchmark_test_00419.publish_memberships)])),
    path(route="rentals/prioritize", view=benchmark_test_00420.PrioritizeRentals.as_view(), name="rentals-prioritize"),
    re_path(r"^rewards/assign$", assign_rewards),
    re_path(r"^courses/assign$", assign_courses),
    path("budgets/show", benchmark_test_00424.show_budgets),
    re_path(r"^coupons/resume$", resume_coupons),
    path("jobs/", include([path("lock", benchmark_test_00427.lock_jobs)])),
    re_path(r"^estimates/reopen$", reopen_estimates),
    path("tasks/", include([path("close", benchmark_test_00429.close_tasks)])),
    re_path(r"^jobs/detail$", detail_jobs),
    path(route="coupons/assign", view=benchmark_test_00431.AssignCoupons.as_view(), name="coupons-assign"),
    path("tenants/assign", benchmark_test_00432.assign_tenants),
    path(route="projects/price", view=benchmark_test_00433.PriceProjects.as_view(), name="projects-price"),
    path(route="coupons/lock", view=benchmark_test_00434.LockCoupons.as_view(), name="coupons-lock"),
    path("reviews/transfer", benchmark_test_00435.transfer_reviews),
    path("products/duplicate", benchmark_test_00437.duplicate_products),
    path("claims/", include([path("extend", benchmark_test_00438.extend_claims)])),
    re_path(r"^listings/publish$", publish_listings),
    re_path(r"^bids/hold$", hold_bids),
    path("teams/", include([path("extend", benchmark_test_00441.extend_teams)])),
    path("warehouses/show", benchmark_test_00443.show_warehouses),
    path("menus/", include([path("lock", benchmark_test_00444.lock_menus)])),
    path("budgets/reopen", benchmark_test_00445.reopen_budgets),
    path("bookings/", include([path("summarize", benchmark_test_00446.summarize_bookings)])),
    path("itineraries/", include([path("settle", benchmark_test_00447.settle_itineraries)])),
    path("promotions/track", benchmark_test_00448.track_promotions),
    path("packages/", include([path("activate/<path:path_param>", benchmark_test_00449.activate_packages)])),
    path(route="visits/confirm", view=benchmark_test_00451.ConfirmVisits.as_view(), name="visits-confirm"),
    path(route="clinics/duplicate", view=benchmark_test_00452.DuplicateClinics.as_view(), name="clinics-duplicate"),
    path("categories/", include([path("price", benchmark_test_00454.price_categories)])),
    path("departments/", include([path("track", benchmark_test_00456.track_departments)])),
    path("vendors/approve", benchmark_test_00458.approve_vendors),
    re_path(r"^grants/duplicate$", duplicate_grants),
    path(route="credits/price", view=benchmark_test_00460.PriceCredits.as_view(), name="credits-price"),
    path(route="vouchers/rate", view=benchmark_test_00461.RateVouchers.as_view(), name="vouchers-rate"),
    path(route="allocations/list", view=benchmark_test_00462.ListAllocations.as_view(), name="allocations-list"),
    path(route="tenants/pin", view=benchmark_test_00463.PinTenants.as_view(), name="tenants-pin"),
    path("payments/", include([path("archive", benchmark_test_00466.archive_payments)])),
    path("pickups/notify", benchmark_test_00467.notify_pickups),
    path("purchases/summarize", benchmark_test_00469.summarize_purchases),
    path("departments/estimate", benchmark_test_00470.estimate_departments),
    path("devices/", include([path("reopen", benchmark_test_00471.reopen_devices)])),
    re_path(r"^receipts/extend$", extend_receipts),
    path(route="shipments/create", view=benchmark_test_00474.CreateShipments.as_view(), name="shipments-create"),
    re_path(r"^prescriptions/update$", update_prescriptions),
    path("branches/", include([path("close", benchmark_test_00476.close_branches)])),
    path("branches/", include([path("close/draft", benchmark_test_00476.store_close_branches)])),
    re_path(r"^assets/price$", price_assets),
    re_path(r"^transfers/lock$", lock_transfers),
    path("positions/", include([path("review", benchmark_test_00479.review_positions)])),
    path(route="stores/hold", view=benchmark_test_00480.HoldStores.as_view(), name="stores-hold"),
    path(route="customers/estimate", view=benchmark_test_00481.EstimateCustomers.as_view(), name="customers-estimate"),
    re_path(r"^installments/rate$", rate_installments),
    re_path(r"^accounts/rate$", rate_accounts),
    path("tenants/", include([path("cancel", benchmark_test_00485.cancel_tenants)])),
    path("tenants/", include([path("cancel/draft", benchmark_test_00485.store_cancel_tenants)])),
    path(route="lessons/reserve", view=benchmark_test_00486.ReserveLessons.as_view(), name="lessons-reserve"),
    path("reviews/update", benchmark_test_00488.update_reviews),
    path("carts/", include([path("extend", benchmark_test_00490.extend_carts)])),
    path("venues/merge", benchmark_test_00492.merge_venues),
    path("categories/schedule", benchmark_test_00494.schedule_categories),
    path("forecasts/show", benchmark_test_00496.show_forecasts),
    re_path(r"^branches/transfer$", transfer_branches),
    path("installments/", include([path("reconcile", benchmark_test_00498.reconcile_installments)])),
    path(route="departments/pause", view=benchmark_test_00499.PauseDepartments.as_view(), name="departments-pause"),
    path("portfolios/", include([path("notify", benchmark_test_00500.notify_portfolios)])),
    path(route="teams/reopen", view=benchmark_test_00501.ReopenTeams.as_view(), name="teams-reopen"),
    path(route="listings/restore", view=benchmark_test_00503.RestoreListings.as_view(), name="listings-restore"),
    path("accounts/", include([path("rank", benchmark_test_00504.rank_accounts)])),
    path("portfolios/pin", benchmark_test_00505.pin_portfolios),
    path("memberships/", include([path("prioritize", benchmark_test_00506.prioritize_memberships)])),
    path("positions/settle", benchmark_test_00507.settle_positions),
    re_path(r"^installments/confirm$", confirm_installments),
    re_path(r"^plans/close$", close_plans),
    path("seasons/", include([path("list", benchmark_test_00511.list_seasons)])),
    path("forecasts/", include([path("assign", benchmark_test_00512.assign_forecasts)])),
    path("deposits/", include([path("archive", benchmark_test_00513.archive_deposits)])),
    path("subscriptions/duplicate", benchmark_test_00514.duplicate_subscriptions),
    path("partners/", include([path("reconcile", benchmark_test_00515.reconcile_partners)])),
    path("partners/", include([path("reconcile/draft", benchmark_test_00515.store_reconcile_partners)])),
    re_path(r"^milestones/archive$", archive_milestones),
    path(route="prices/extend/<path:path_param>", view=benchmark_test_00517.ExtendPrices.as_view(), name="prices-extend"),
    path("timesheets/", include([path("reschedule", benchmark_test_00519.reschedule_timesheets)])),
    path(route="payouts/approve", view=benchmark_test_00521.ApprovePayouts.as_view(), name="payouts-approve"),
    path("allocations/", include([path("notify", benchmark_test_00522.notify_allocations)])),
    re_path(r"^plans/lock$", lock_plans),
    re_path(r"^plans/lock/draft$", store_lock_plans),
    path("carts/", include([path("review", benchmark_test_00524.review_carts)])),
    path("warranties/", include([path("publish/<path:path_param>", benchmark_test_00525.publish_warranties)])),
    path(route="ratings/review", view=benchmark_test_00527.ReviewRatings.as_view(), name="ratings-review"),
    path("branches/", include([path("resume", benchmark_test_00528.resume_branches)])),
    path("ratings/duplicate", benchmark_test_00529.duplicate_ratings),
    re_path(r"^surveys/create$", create_surveys),
    path("receipts/reconcile", benchmark_test_00531.reconcile_receipts),
    path("segments/suspend", benchmark_test_00532.suspend_segments),
    path("deposits/schedule", benchmark_test_00533.schedule_deposits),
    re_path(r"^purchases/resume$", resume_purchases),
    path("campaigns/reopen", benchmark_test_00538.reopen_campaigns),
    path(route="clinics/pause", view=benchmark_test_00539.PauseClinics.as_view(), name="clinics-pause"),
    path(route="clinics/pause/draft", view=benchmark_test_00539.StorePauseClinics.as_view(), name="clinics-pause-draft"),
    path("patients/", include([path("notify", benchmark_test_00541.notify_patients)])),
    re_path(r"^quotes/pin$", pin_quotes),
    re_path(r"^periods/activate$", activate_periods),
    re_path(r"^donations/pause$", pause_donations),
    path("discounts/", include([path("list", benchmark_test_00545.list_discounts)])),
    re_path(r"^deposits/estimate$", estimate_deposits),
    path("prices/update", benchmark_test_00548.update_prices),
    path("payouts/", include([path("resume", benchmark_test_00549.resume_payouts)])),
    path(route="enrollments/split", view=benchmark_test_00550.SplitEnrollments.as_view(), name="enrollments-split"),
    path("fleets/split", benchmark_test_00551.split_fleets),
    path(route="accounts/list", view=benchmark_test_00552.ListAccounts.as_view(), name="accounts-list"),
    re_path(r"^packages/extend$", extend_packages),
    path(route="events/tally", view=benchmark_test_00555.TallyEvents.as_view(), name="events-tally"),
    re_path(r"^claims/submit$", submit_claims),
    path("seasons/lock", benchmark_test_00557.lock_seasons),
    path(route="assets/unlock", view=benchmark_test_00562.UnlockAssets.as_view(), name="assets-unlock"),
    path("contracts/", include([path("detail", benchmark_test_00563.detail_contracts)])),
    path("shifts/hold", benchmark_test_00564.hold_shifts),
    re_path(r"^vehicles/reconcile$", reconcile_vehicles),
    path("vendors/", include([path("split", benchmark_test_00568.split_vendors)])),
    path("contracts/", include([path("reserve", benchmark_test_00569.reserve_contracts)])),
    re_path(r"^suppliers/detail$", detail_suppliers),
    re_path(r"^terms/pause$", pause_terms),
    path(route="visits/restore", view=benchmark_test_00572.RestoreVisits.as_view(), name="visits-restore"),
    re_path(r"^badges/close$", close_badges),
    path("agreements/reassign", benchmark_test_00574.reassign_agreements),
    re_path(r"^coupons/track$", track_coupons),
    path("", include("testcode.benchmark_test_00006")),
    path("", include("testcode.benchmark_test_00016")),
    path("", include("testcode.benchmark_test_00017")),
    path("", include("testcode.benchmark_test_00018")),
    path("", include("testcode.benchmark_test_00019")),
    path("", include("testcode.benchmark_test_00022")),
    path("", include("testcode.benchmark_test_00037")),
    path("", include("testcode.benchmark_test_00038")),
    path("", include("testcode.benchmark_test_00041")),
    path("", include("testcode.benchmark_test_00052")),
    path("", include("testcode.benchmark_test_00053")),
    path("", include("testcode.benchmark_test_00054")),
    path("", include("testcode.benchmark_test_00058")),
    path("", include("testcode.benchmark_test_00061")),
    path("", include("testcode.benchmark_test_00072")),
    path("", include("testcode.benchmark_test_00074")),
    path("", include("testcode.benchmark_test_00079")),
    path("", include("testcode.benchmark_test_00084")),
    path("", include("testcode.benchmark_test_00105")),
    path("", include("testcode.benchmark_test_00107")),
    path("", include("testcode.benchmark_test_00108")),
    path("", include("testcode.benchmark_test_00109")),
    path("", include("testcode.benchmark_test_00121")),
    path("", include("testcode.benchmark_test_00131")),
    path("", include("testcode.benchmark_test_00132")),
    path("", include("testcode.benchmark_test_00143")),
    path("", include("testcode.benchmark_test_00147")),
    path("", include("testcode.benchmark_test_00151")),
    path("", include("testcode.benchmark_test_00153")),
    path("", include("testcode.benchmark_test_00156")),
    path("", include("testcode.benchmark_test_00158")),
    path("", include("testcode.benchmark_test_00162")),
    path("", include("testcode.benchmark_test_00165")),
    path("", include("testcode.benchmark_test_00167")),
    path("", include("testcode.benchmark_test_00168")),
    path("", include("testcode.benchmark_test_00172")),
    path("", include("testcode.benchmark_test_00175")),
    path("", include("testcode.benchmark_test_00184")),
    path("", include("testcode.benchmark_test_00194")),
    path("", include("testcode.benchmark_test_00198")),
    path("", include("testcode.benchmark_test_00199")),
    path("", include("testcode.benchmark_test_00200")),
    path("", include("testcode.benchmark_test_00202")),
    path("", include("testcode.benchmark_test_00203")),
    path("", include("testcode.benchmark_test_00212")),
    path("", include("testcode.benchmark_test_00225")),
    path("", include("testcode.benchmark_test_00234")),
    path("", include("testcode.benchmark_test_00235")),
    path("", include("testcode.benchmark_test_00237")),
    path("", include("testcode.benchmark_test_00253")),
    path("", include("testcode.benchmark_test_00258")),
    path("", include("testcode.benchmark_test_00264")),
    path("", include("testcode.benchmark_test_00268")),
    path("", include("testcode.benchmark_test_00270")),
    path("", include("testcode.benchmark_test_00271")),
    path("", include("testcode.benchmark_test_00275")),
    path("", include("testcode.benchmark_test_00278")),
    path("", include("testcode.benchmark_test_00286")),
    path("", include("testcode.benchmark_test_00290")),
    path("", include("testcode.benchmark_test_00294")),
    path("", include("testcode.benchmark_test_00302")),
    path("", include("testcode.benchmark_test_00314")),
    path("", include("testcode.benchmark_test_00325")),
    path("", include("testcode.benchmark_test_00342")),
    path("", include("testcode.benchmark_test_00354")),
    path("", include("testcode.benchmark_test_00357")),
    path("", include("testcode.benchmark_test_00360")),
    path("", include("testcode.benchmark_test_00363")),
    path("", include("testcode.benchmark_test_00370")),
    path("", include("testcode.benchmark_test_00379")),
    path("", include("testcode.benchmark_test_00380")),
    path("", include("testcode.benchmark_test_00382")),
    path("", include("testcode.benchmark_test_00384")),
    path("", include("testcode.benchmark_test_00390")),
    path("", include("testcode.benchmark_test_00393")),
    path("", include("testcode.benchmark_test_00394")),
    path("", include("testcode.benchmark_test_00403")),
    path("", include("testcode.benchmark_test_00407")),
    path("", include("testcode.benchmark_test_00408")),
    path("", include("testcode.benchmark_test_00418")),
    path("", include("testcode.benchmark_test_00422")),
    path("", include("testcode.benchmark_test_00426")),
    path("", include("testcode.benchmark_test_00436")),
    path("", include("testcode.benchmark_test_00442")),
    path("", include("testcode.benchmark_test_00450")),
    path("", include("testcode.benchmark_test_00453")),
    path("", include("testcode.benchmark_test_00455")),
    path("", include("testcode.benchmark_test_00457")),
    path("", include("testcode.benchmark_test_00464")),
    path("", include("testcode.benchmark_test_00465")),
    path("", include("testcode.benchmark_test_00468")),
    path("", include("testcode.benchmark_test_00473")),
    path("", include("testcode.benchmark_test_00483")),
    path("", include("testcode.benchmark_test_00487")),
    path("", include("testcode.benchmark_test_00489")),
    path("", include("testcode.benchmark_test_00491")),
    path("", include("testcode.benchmark_test_00493")),
    path("", include("testcode.benchmark_test_00495")),
    path("", include("testcode.benchmark_test_00502")),
    path("", include("testcode.benchmark_test_00508")),
    path("", include("testcode.benchmark_test_00518")),
    path("", include("testcode.benchmark_test_00520")),
    path("", include("testcode.benchmark_test_00526")),
    path("", include("testcode.benchmark_test_00534")),
    path("", include("testcode.benchmark_test_00535")),
    path("", include("testcode.benchmark_test_00536")),
    path("", include("testcode.benchmark_test_00540")),
    path("", include("testcode.benchmark_test_00546")),
    path("", include("testcode.benchmark_test_00553")),
    path("", include("testcode.benchmark_test_00558")),
    path("", include("testcode.benchmark_test_00559")),
    path("", include("testcode.benchmark_test_00560")),
    path("", include("testcode.benchmark_test_00561")),
    path("", include("testcode.benchmark_test_00566")),
    path("", include("testcode.benchmark_test_00567")),
    path("", include("testcode.benchmark_test_00576")),
]
