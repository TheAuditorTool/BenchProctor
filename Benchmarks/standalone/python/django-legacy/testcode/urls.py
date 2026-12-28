from django.urls import include, path, re_path

from . import benchmark_test_00002
from . import benchmark_test_00004
from . import benchmark_test_00005
from . import benchmark_test_00006
from . import benchmark_test_00011
from . import benchmark_test_00012
from . import benchmark_test_00013
from . import benchmark_test_00014
from . import benchmark_test_00015
from . import benchmark_test_00016
from . import benchmark_test_00017
from . import benchmark_test_00019
from . import benchmark_test_00020
from . import benchmark_test_00022
from . import benchmark_test_00023
from . import benchmark_test_00024
from . import benchmark_test_00026
from . import benchmark_test_00027
from . import benchmark_test_00028
from . import benchmark_test_00029
from . import benchmark_test_00030
from . import benchmark_test_00032
from . import benchmark_test_00033
from . import benchmark_test_00034
from . import benchmark_test_00036
from . import benchmark_test_00039
from . import benchmark_test_00041
from . import benchmark_test_00042
from . import benchmark_test_00043
from . import benchmark_test_00044
from . import benchmark_test_00047
from . import benchmark_test_00049
from . import benchmark_test_00051
from . import benchmark_test_00052
from . import benchmark_test_00053
from . import benchmark_test_00055
from . import benchmark_test_00056
from . import benchmark_test_00058
from . import benchmark_test_00060
from . import benchmark_test_00061
from . import benchmark_test_00062
from . import benchmark_test_00063
from . import benchmark_test_00065
from . import benchmark_test_00066
from . import benchmark_test_00068
from . import benchmark_test_00069
from . import benchmark_test_00071
from . import benchmark_test_00072
from . import benchmark_test_00073
from . import benchmark_test_00074
from . import benchmark_test_00075
from . import benchmark_test_00076
from . import benchmark_test_00078
from . import benchmark_test_00079
from . import benchmark_test_00080
from . import benchmark_test_00081
from . import benchmark_test_00082
from . import benchmark_test_00083
from . import benchmark_test_00084
from . import benchmark_test_00088
from . import benchmark_test_00090
from . import benchmark_test_00091
from . import benchmark_test_00092
from . import benchmark_test_00095
from . import benchmark_test_00096
from . import benchmark_test_00097
from . import benchmark_test_00099
from . import benchmark_test_00101
from . import benchmark_test_00102
from . import benchmark_test_00104
from . import benchmark_test_00105
from . import benchmark_test_00106
from . import benchmark_test_00108
from . import benchmark_test_00109
from . import benchmark_test_00110
from . import benchmark_test_00111
from . import benchmark_test_00112
from . import benchmark_test_00113
from . import benchmark_test_00115
from . import benchmark_test_00116
from . import benchmark_test_00119
from . import benchmark_test_00120
from . import benchmark_test_00122
from . import benchmark_test_00124
from . import benchmark_test_00125
from . import benchmark_test_00126
from . import benchmark_test_00128
from . import benchmark_test_00131
from . import benchmark_test_00133
from . import benchmark_test_00134
from . import benchmark_test_00136
from . import benchmark_test_00140
from . import benchmark_test_00141
from . import benchmark_test_00142
from . import benchmark_test_00144
from . import benchmark_test_00145
from . import benchmark_test_00146
from . import benchmark_test_00147
from . import benchmark_test_00149
from . import benchmark_test_00150
from . import benchmark_test_00151
from . import benchmark_test_00152
from . import benchmark_test_00155
from . import benchmark_test_00157
from . import benchmark_test_00158
from . import benchmark_test_00160
from . import benchmark_test_00164
from . import benchmark_test_00165
from . import benchmark_test_00166
from . import benchmark_test_00167
from . import benchmark_test_00170
from . import benchmark_test_00172
from . import benchmark_test_00173
from . import benchmark_test_00174
from . import benchmark_test_00175
from . import benchmark_test_00177
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00181
from . import benchmark_test_00183
from . import benchmark_test_00187
from . import benchmark_test_00189
from . import benchmark_test_00191
from . import benchmark_test_00193
from . import benchmark_test_00197
from . import benchmark_test_00198
from . import benchmark_test_00199
from . import benchmark_test_00200
from . import benchmark_test_00201
from . import benchmark_test_00205
from . import benchmark_test_00206
from . import benchmark_test_00207
from . import benchmark_test_00208
from . import benchmark_test_00209
from . import benchmark_test_00210
from . import benchmark_test_00214
from . import benchmark_test_00216
from . import benchmark_test_00217
from . import benchmark_test_00218
from . import benchmark_test_00219
from . import benchmark_test_00222
from . import benchmark_test_00223
from . import benchmark_test_00227
from . import benchmark_test_00228
from . import benchmark_test_00230
from . import benchmark_test_00231
from . import benchmark_test_00232
from . import benchmark_test_00235
from . import benchmark_test_00240
from . import benchmark_test_00241
from . import benchmark_test_00245
from . import benchmark_test_00246
from . import benchmark_test_00249
from . import benchmark_test_00250
from . import benchmark_test_00252
from . import benchmark_test_00253
from . import benchmark_test_00255
from . import benchmark_test_00258
from . import benchmark_test_00261
from . import benchmark_test_00264
from . import benchmark_test_00265
from . import benchmark_test_00266
from . import benchmark_test_00267
from . import benchmark_test_00268
from . import benchmark_test_00270
from . import benchmark_test_00271
from . import benchmark_test_00273
from . import benchmark_test_00274
from . import benchmark_test_00275
from . import benchmark_test_00276
from . import benchmark_test_00277
from . import benchmark_test_00278
from . import benchmark_test_00279
from . import benchmark_test_00281
from . import benchmark_test_00282
from . import benchmark_test_00287
from . import benchmark_test_00290
from . import benchmark_test_00292
from . import benchmark_test_00293
from . import benchmark_test_00294
from . import benchmark_test_00295
from . import benchmark_test_00300
from . import benchmark_test_00303
from . import benchmark_test_00304
from . import benchmark_test_00305
from . import benchmark_test_00307
from . import benchmark_test_00309
from . import benchmark_test_00311
from . import benchmark_test_00312
from . import benchmark_test_00313
from . import benchmark_test_00315
from . import benchmark_test_00316
from . import benchmark_test_00321
from . import benchmark_test_00322
from . import benchmark_test_00323
from . import benchmark_test_00328
from . import benchmark_test_00330
from . import benchmark_test_00331
from . import benchmark_test_00333
from . import benchmark_test_00334
from . import benchmark_test_00336
from . import benchmark_test_00342
from . import benchmark_test_00343
from . import benchmark_test_00346
from . import benchmark_test_00347
from . import benchmark_test_00348
from . import benchmark_test_00350
from . import benchmark_test_00352
from . import benchmark_test_00353
from . import benchmark_test_00354
from . import benchmark_test_00355
from . import benchmark_test_00356
from . import benchmark_test_00359
from . import benchmark_test_00360
from . import benchmark_test_00362
from . import benchmark_test_00363
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00367
from . import benchmark_test_00368
from . import benchmark_test_00369
from . import benchmark_test_00370
from . import benchmark_test_00372
from . import benchmark_test_00375
from . import benchmark_test_00377
from . import benchmark_test_00378
from . import benchmark_test_00379
from . import benchmark_test_00384
from . import benchmark_test_00385
from . import benchmark_test_00386
from . import benchmark_test_00390
from . import benchmark_test_00391
from . import benchmark_test_00392
from . import benchmark_test_00393
from . import benchmark_test_00395
from . import benchmark_test_00396
from . import benchmark_test_00399
from . import benchmark_test_00402
from . import benchmark_test_00403
from . import benchmark_test_00405
from . import benchmark_test_00406
from . import benchmark_test_00408
from . import benchmark_test_00410
from . import benchmark_test_00412
from . import benchmark_test_00414
from . import benchmark_test_00417
from . import benchmark_test_00418
from . import benchmark_test_00419
from . import benchmark_test_00421
from . import benchmark_test_00423
from . import benchmark_test_00424
from . import benchmark_test_00425
from . import benchmark_test_00426
from . import benchmark_test_00427
from . import benchmark_test_00431
from . import benchmark_test_00433
from . import benchmark_test_00434
from . import benchmark_test_00435
from . import benchmark_test_00436
from . import benchmark_test_00437
from . import benchmark_test_00438
from . import benchmark_test_00439
from . import benchmark_test_00441
from . import benchmark_test_00445
from . import benchmark_test_00446
from . import benchmark_test_00447
from . import benchmark_test_00448
from . import benchmark_test_00450
from . import benchmark_test_00452
from . import benchmark_test_00454
from . import benchmark_test_00455
from . import benchmark_test_00456
from . import benchmark_test_00457
from . import benchmark_test_00458
from . import benchmark_test_00464
from . import benchmark_test_00465
from . import benchmark_test_00467
from . import benchmark_test_00468
from . import benchmark_test_00471
from . import benchmark_test_00473
from . import benchmark_test_00474
from . import benchmark_test_00475
from . import benchmark_test_00476
from . import benchmark_test_00477
from . import benchmark_test_00478
from . import benchmark_test_00480
from . import benchmark_test_00481
from . import benchmark_test_00482
from . import benchmark_test_00483
from . import benchmark_test_00486
from . import benchmark_test_00487
from . import benchmark_test_00488
from . import benchmark_test_00489
from . import benchmark_test_00491
from . import benchmark_test_00492
from . import benchmark_test_00494
from . import benchmark_test_00495
from . import benchmark_test_00496
from . import benchmark_test_00497
from . import benchmark_test_00500
from . import benchmark_test_00502
from . import benchmark_test_00505
from . import benchmark_test_00506
from . import benchmark_test_00507
from . import benchmark_test_00508
from . import benchmark_test_00509
from . import benchmark_test_00510
from . import benchmark_test_00511
from . import benchmark_test_00513
from . import benchmark_test_00516
from . import benchmark_test_00517
from . import benchmark_test_00518
from . import benchmark_test_00521
from . import benchmark_test_00522
from . import benchmark_test_00523
from . import benchmark_test_00524
from . import benchmark_test_00526
from . import benchmark_test_00529
from . import benchmark_test_00530
from . import benchmark_test_00531
from . import benchmark_test_00532
from . import benchmark_test_00534
from . import benchmark_test_00541
from . import benchmark_test_00542
from . import benchmark_test_00544
from . import benchmark_test_00546
from . import benchmark_test_00548
from . import benchmark_test_00549
from . import benchmark_test_00550
from . import benchmark_test_00551
from . import benchmark_test_00554
from . import benchmark_test_00556
from . import benchmark_test_00557
from . import benchmark_test_00561
from . import benchmark_test_00567
from . import benchmark_test_00568
from . import benchmark_test_00570
from . import benchmark_test_00571
from . import benchmark_test_00573
from . import benchmark_test_00575
from . import benchmark_test_00576
from .benchmark_test_00010 import approve_payments
from .benchmark_test_00018 import detail_quotes
from .benchmark_test_00031 import batch_quotes
from .benchmark_test_00035 import reconcile_clinics
from .benchmark_test_00037 import notify_jobs
from .benchmark_test_00038 import reserve_addresses
from .benchmark_test_00045 import pin_venues
from .benchmark_test_00050 import transfer_addresses
from .benchmark_test_00059 import lock_partners
from .benchmark_test_00064 import extend_channels, store_extend_channels
from .benchmark_test_00086 import summarize_facilities
from .benchmark_test_00087 import plan_prescriptions
from .benchmark_test_00093 import summarize_memberships
from .benchmark_test_00098 import reopen_purchases
from .benchmark_test_00100 import hold_plans
from .benchmark_test_00103 import batch_deposits, store_batch_deposits
from .benchmark_test_00107 import price_vendors, store_price_vendors
from .benchmark_test_00117 import review_products
from .benchmark_test_00118 import detail_dispatches
from .benchmark_test_00137 import batch_transfers
from .benchmark_test_00139 import reconcile_wishlists
from .benchmark_test_00143 import list_deposits, store_list_deposits
from .benchmark_test_00153 import show_pickups
from .benchmark_test_00154 import summarize_orders
from .benchmark_test_00156 import list_courses
from .benchmark_test_00162 import estimate_stores
from .benchmark_test_00163 import estimate_teams
from .benchmark_test_00169 import approve_suppliers
from .benchmark_test_00171 import track_units
from .benchmark_test_00178 import reassign_transfers
from .benchmark_test_00186 import pause_receipts
from .benchmark_test_00192 import review_devices
from .benchmark_test_00195 import reschedule_partners
from .benchmark_test_00202 import create_contracts
from .benchmark_test_00203 import submit_benefits
from .benchmark_test_00204 import publish_venues
from .benchmark_test_00215 import extend_prescriptions
from .benchmark_test_00221 import merge_badges
from .benchmark_test_00224 import split_partners
from .benchmark_test_00242 import rate_vendors
from .benchmark_test_00244 import assign_prescriptions
from .benchmark_test_00248 import settle_seasons
from .benchmark_test_00254 import activate_seasons
from .benchmark_test_00257 import rank_warehouses
from .benchmark_test_00269 import settle_receipts
from .benchmark_test_00272 import pin_carriers
from .benchmark_test_00283 import resume_pledges
from .benchmark_test_00284 import submit_articles
from .benchmark_test_00289 import batch_rewards
from .benchmark_test_00291 import submit_grants
from .benchmark_test_00296 import restore_positions
from .benchmark_test_00299 import tally_donations
from .benchmark_test_00308 import publish_vehicles
from .benchmark_test_00314 import rank_visits
from .benchmark_test_00318 import close_dispatches
from .benchmark_test_00320 import price_returns
from .benchmark_test_00325 import estimate_expenses
from .benchmark_test_00335 import finalize_vendors
from .benchmark_test_00340 import price_batches
from .benchmark_test_00344 import restore_branches
from .benchmark_test_00345 import rate_allocations
from .benchmark_test_00351 import transfer_estimates
from .benchmark_test_00357 import tally_wishlists
from .benchmark_test_00358 import tally_lessons
from .benchmark_test_00361 import notify_addresses
from .benchmark_test_00371 import finalize_kits
from .benchmark_test_00374 import reconcile_rosters
from .benchmark_test_00380 import split_milestones
from .benchmark_test_00383 import extend_credits
from .benchmark_test_00389 import publish_enrollments
from .benchmark_test_00394 import approve_surveys
from .benchmark_test_00397 import submit_guests
from .benchmark_test_00401 import reopen_shifts
from .benchmark_test_00404 import close_deposits
from .benchmark_test_00411 import detail_venues
from .benchmark_test_00420 import close_discounts
from .benchmark_test_00422 import pin_bids
from .benchmark_test_00428 import summarize_kits
from .benchmark_test_00440 import lock_memberships
from .benchmark_test_00442 import approve_assets
from .benchmark_test_00443 import estimate_registrations
from .benchmark_test_00444 import settle_prescriptions
from .benchmark_test_00449 import estimate_jobs
from .benchmark_test_00459 import extend_departments
from .benchmark_test_00460 import confirm_positions
from .benchmark_test_00463 import batch_wishlists
from .benchmark_test_00469 import track_pledges
from .benchmark_test_00472 import reconcile_periods
from .benchmark_test_00484 import split_customers
from .benchmark_test_00485 import rank_lessons
from .benchmark_test_00498 import submit_deliveries
from .benchmark_test_00499 import tally_collections
from .benchmark_test_00501 import transfer_reservations
from .benchmark_test_00503 import reschedule_promotions
from .benchmark_test_00514 import track_portfolios
from .benchmark_test_00527 import archive_badges
from .benchmark_test_00533 import split_facilities
from .benchmark_test_00535 import pause_appointments
from .benchmark_test_00536 import estimate_lessons
from .benchmark_test_00537 import suspend_balances
from .benchmark_test_00538 import detail_workorders
from .benchmark_test_00539 import batch_periods
from .benchmark_test_00543 import duplicate_events
from .benchmark_test_00545 import pin_teams
from .benchmark_test_00553 import finalize_estimates
from .benchmark_test_00555 import unlock_terms
from .benchmark_test_00558 import suspend_partners
from .benchmark_test_00559 import settle_rosters
from .benchmark_test_00565 import transfer_categories
from .benchmark_test_00566 import notify_bids
from .benchmark_test_00572 import rank_programs
from .benchmark_test_00574 import confirm_rewards

urlpatterns = [
    path(route="assets/rank", view=benchmark_test_00002.RankAssets.as_view(), name="assets-rank"),
    path(route="wishlists/track", view=benchmark_test_00004.TrackWishlists.as_view(), name="wishlists-track"),
    path(route="wishlists/track/draft", view=benchmark_test_00004.StoreTrackWishlists.as_view(), name="wishlists-track-draft"),
    path("addresses/rate", benchmark_test_00005.rate_addresses),
    path(route="bids/price", view=benchmark_test_00006.PriceBids.as_view(), name="bids-price"),
    re_path(r"^payments/approve$", approve_payments),
    path("branches/batch", benchmark_test_00011.batch_branches),
    path(route="discounts/pin", view=benchmark_test_00012.PinDiscounts.as_view(), name="discounts-pin"),
    path("jobs/activate", benchmark_test_00013.activate_jobs),
    path(route="proposals/reassign", view=benchmark_test_00014.ReassignProposals.as_view(), name="proposals-reassign"),
    path("campaigns/", include([path("archive", benchmark_test_00015.archive_campaigns)])),
    path("departments/", include([path("resume", benchmark_test_00016.resume_departments)])),
    path("carts/create", benchmark_test_00017.create_carts),
    re_path(r"^quotes/detail$", detail_quotes),
    path("suppliers/", include([path("review", benchmark_test_00019.review_suppliers)])),
    path("reviews/", include([path("batch", benchmark_test_00020.batch_reviews)])),
    path(route="facilities/submit", view=benchmark_test_00022.SubmitFacilities.as_view(), name="facilities-submit"),
    path("rewards/", include([path("close", benchmark_test_00023.close_rewards)])),
    path(route="timesheets/price", view=benchmark_test_00024.PriceTimesheets.as_view(), name="timesheets-price"),
    path("addresses/", include([path("restore", benchmark_test_00026.restore_addresses)])),
    path("programs/tally", benchmark_test_00027.tally_programs),
    path("itineraries/", include([path("close", benchmark_test_00028.close_itineraries)])),
    path(route="guests/confirm", view=benchmark_test_00029.ConfirmGuests.as_view(), name="guests-confirm"),
    path("lots/", include([path("approve", benchmark_test_00030.approve_lots)])),
    re_path(r"^quotes/batch$", batch_quotes),
    path("periods/plan", benchmark_test_00032.plan_periods),
    path("periods/plan/draft", benchmark_test_00032.store_plan_periods),
    path("refunds/", include([path("summarize", benchmark_test_00033.summarize_refunds)])),
    path(route="channels/estimate", view=benchmark_test_00034.EstimateChannels.as_view(), name="channels-estimate"),
    re_path(r"^clinics/reconcile$", reconcile_clinics),
    path(route="ratings/submit", view=benchmark_test_00036.SubmitRatings.as_view(), name="ratings-submit"),
    re_path(r"^jobs/notify$", notify_jobs),
    re_path(r"^addresses/reserve$", reserve_addresses),
    path(route="patients/lock", view=benchmark_test_00039.LockPatients.as_view(), name="patients-lock"),
    path("forecasts/", include([path("close", benchmark_test_00041.close_forecasts)])),
    path("carriers/", include([path("cancel", benchmark_test_00042.cancel_carriers)])),
    path("programs/", include([path("close", benchmark_test_00043.close_programs)])),
    path("projects/", include([path("pause", benchmark_test_00044.pause_projects)])),
    re_path(r"^venues/pin$", pin_venues),
    path(route="branches/create", view=benchmark_test_00047.CreateBranches.as_view(), name="branches-create"),
    path("projects/estimate", benchmark_test_00049.estimate_projects),
    path("projects/estimate/draft", benchmark_test_00049.store_estimate_projects),
    re_path(r"^addresses/transfer$", transfer_addresses),
    path(route="discounts/prioritize", view=benchmark_test_00051.PrioritizeDiscounts.as_view(), name="discounts-prioritize"),
    path("departments/", include([path("close", benchmark_test_00052.close_departments)])),
    path(route="reservations/price", view=benchmark_test_00053.PriceReservations.as_view(), name="reservations-price"),
    path(route="payouts/extend", view=benchmark_test_00055.ExtendPayouts.as_view(), name="payouts-extend"),
    path("partners/approve", benchmark_test_00056.approve_partners),
    path("seasons/", include([path("show", benchmark_test_00058.show_seasons)])),
    re_path(r"^partners/lock$", lock_partners),
    path(route="lots/resume", view=benchmark_test_00060.ResumeLots.as_view(), name="lots-resume"),
    path(route="appointments/restore", view=benchmark_test_00061.RestoreAppointments.as_view(), name="appointments-restore"),
    path("orders/pin", benchmark_test_00062.pin_orders),
    path("timesheets/reserve", benchmark_test_00063.reserve_timesheets),
    re_path(r"^channels/extend$", extend_channels),
    re_path(r"^channels/extend/draft$", store_extend_channels),
    path(route="fulfillments/hold", view=benchmark_test_00065.HoldFulfillments.as_view(), name="fulfillments-hold"),
    path("kits/submit", benchmark_test_00066.submit_kits),
    path("kits/submit/draft", benchmark_test_00066.store_submit_kits),
    path(route="refunds/lock", view=benchmark_test_00068.LockRefunds.as_view(), name="refunds-lock"),
    path("deliveries/close", benchmark_test_00069.close_deliveries),
    path("segments/hold", benchmark_test_00071.hold_segments),
    path(route="shipments/hold", view=benchmark_test_00072.HoldShipments.as_view(), name="shipments-hold"),
    path("parcels/", include([path("rank", benchmark_test_00073.rank_parcels)])),
    path("leads/reassign", benchmark_test_00074.reassign_leads),
    path("leads/reassign/draft", benchmark_test_00074.store_reassign_leads),
    path("receipts/duplicate", benchmark_test_00075.duplicate_receipts),
    path("collections/", include([path("schedule", benchmark_test_00076.schedule_collections)])),
    path("deposits/archive", benchmark_test_00078.archive_deposits),
    path("locations/", include([path("reconcile", benchmark_test_00079.reconcile_locations)])),
    path(route="payouts/estimate", view=benchmark_test_00080.EstimatePayouts.as_view(), name="payouts-estimate"),
    path(route="guests/extend", view=benchmark_test_00081.ExtendGuests.as_view(), name="guests-extend"),
    path(route="shifts/close", view=benchmark_test_00082.CloseShifts.as_view(), name="shifts-close"),
    path("addresses/", include([path("hold", benchmark_test_00083.hold_addresses)])),
    path(route="wishlists/price", view=benchmark_test_00084.PriceWishlists.as_view(), name="wishlists-price"),
    re_path(r"^facilities/summarize$", summarize_facilities),
    re_path(r"^prescriptions/plan$", plan_prescriptions),
    path("expenses/summarize", benchmark_test_00088.summarize_expenses),
    path("rosters/", include([path("extend", benchmark_test_00090.extend_rosters)])),
    path("memberships/split", benchmark_test_00091.split_memberships),
    path("prices/", include([path("cancel", benchmark_test_00092.cancel_prices)])),
    re_path(r"^memberships/summarize$", summarize_memberships),
    path("purchases/", include([path("assign", benchmark_test_00095.assign_purchases)])),
    path("milestones/", include([path("unlock", benchmark_test_00096.unlock_milestones)])),
    path(route="parcels/reconcile", view=benchmark_test_00097.ReconcileParcels.as_view(), name="parcels-reconcile"),
    re_path(r"^purchases/reopen$", reopen_purchases),
    path("budgets/", include([path("cancel", benchmark_test_00099.cancel_budgets)])),
    re_path(r"^plans/hold$", hold_plans),
    path("tours/reserve", benchmark_test_00101.reserve_tours),
    path("loans/", include([path("rank/<path:path_param>", benchmark_test_00102.rank_loans)])),
    re_path(r"^deposits/batch$", batch_deposits),
    re_path(r"^deposits/batch/draft$", store_batch_deposits),
    path(route="lots/schedule", view=benchmark_test_00104.ScheduleLots.as_view(), name="lots-schedule"),
    path(route="fulfillments/price", view=benchmark_test_00105.PriceFulfillments.as_view(), name="fulfillments-price"),
    path("categories/", include([path("assign", benchmark_test_00106.assign_categories)])),
    re_path(r"^vendors/price$", price_vendors),
    re_path(r"^vendors/price/draft$", store_price_vendors),
    path("budgets/", include([path("hold", benchmark_test_00108.hold_budgets)])),
    path(route="transfers/hold", view=benchmark_test_00109.HoldTransfers.as_view(), name="transfers-hold"),
    path(route="campaigns/create", view=benchmark_test_00110.CreateCampaigns.as_view(), name="campaigns-create"),
    path("donations/", include([path("close", benchmark_test_00111.close_donations)])),
    path(route="parcels/publish", view=benchmark_test_00112.PublishParcels.as_view(), name="parcels-publish"),
    path("rosters/schedule", benchmark_test_00113.schedule_rosters),
    path("teams/", include([path("duplicate", benchmark_test_00115.duplicate_teams)])),
    path(route="wishlists/notify", view=benchmark_test_00116.NotifyWishlists.as_view(), name="wishlists-notify"),
    re_path(r"^products/review$", review_products),
    re_path(r"^dispatches/detail$", detail_dispatches),
    path("coupons/", include([path("prioritize", benchmark_test_00119.prioritize_coupons)])),
    path(route="carriers/review", view=benchmark_test_00120.ReviewCarriers.as_view(), name="carriers-review"),
    path("fulfillments/finalize/<path:path_param>", benchmark_test_00122.finalize_fulfillments),
    path("refunds/publish", benchmark_test_00124.publish_refunds),
    path("parcels/", include([path("show", benchmark_test_00125.show_parcels)])),
    path("reviews/hold", benchmark_test_00126.hold_reviews),
    path("inspections/", include([path("close", benchmark_test_00128.close_inspections)])),
    path(route="rewards/publish", view=benchmark_test_00131.PublishRewards.as_view(), name="rewards-publish"),
    path(route="carriers/tally", view=benchmark_test_00133.TallyCarriers.as_view(), name="carriers-tally"),
    path(route="channels/show", view=benchmark_test_00134.ShowChannels.as_view(), name="channels-show"),
    path(route="rentals/confirm", view=benchmark_test_00136.ConfirmRentals.as_view(), name="rentals-confirm"),
    re_path(r"^transfers/batch$", batch_transfers),
    re_path(r"^wishlists/reconcile$", reconcile_wishlists),
    path("prices/", include([path("pin", benchmark_test_00140.pin_prices)])),
    path("transfers/", include([path("finalize", benchmark_test_00141.finalize_transfers)])),
    path(route="workorders/transfer", view=benchmark_test_00142.TransferWorkorders.as_view(), name="workorders-transfer"),
    re_path(r"^deposits/list$", list_deposits),
    re_path(r"^deposits/list/draft$", store_list_deposits),
    path(route="bookings/split", view=benchmark_test_00144.SplitBookings.as_view(), name="bookings-split"),
    path("promotions/pause", benchmark_test_00145.pause_promotions),
    path("products/split", benchmark_test_00146.split_products),
    path(route="shipments/merge", view=benchmark_test_00147.MergeShipments.as_view(), name="shipments-merge"),
    path(route="shipments/merge/draft", view=benchmark_test_00147.StoreMergeShipments.as_view(), name="shipments-merge-draft"),
    path("registrations/", include([path("create", benchmark_test_00149.create_registrations)])),
    path("donations/", include([path("pin", benchmark_test_00150.pin_donations)])),
    path(route="carriers/suspend", view=benchmark_test_00151.SuspendCarriers.as_view(), name="carriers-suspend"),
    path("facilities/", include([path("pin", benchmark_test_00152.pin_facilities)])),
    re_path(r"^pickups/show$", show_pickups),
    re_path(r"^orders/summarize$", summarize_orders),
    path("rewards/", include([path("transfer", benchmark_test_00155.transfer_rewards)])),
    re_path(r"^courses/list$", list_courses),
    path("channels/rate", benchmark_test_00157.rate_channels),
    path(route="reviews/settle", view=benchmark_test_00158.SettleReviews.as_view(), name="reviews-settle"),
    path(route="lots/list", view=benchmark_test_00160.ListLots.as_view(), name="lots-list"),
    re_path(r"^stores/estimate/(?P<path_param>.+)$", estimate_stores),
    re_path(r"^teams/estimate/(?P<path_param>.+)$", estimate_teams),
    path("deliveries/restore", benchmark_test_00164.restore_deliveries),
    path(route="packages/lock", view=benchmark_test_00165.LockPackages.as_view(), name="packages-lock"),
    path("dispatches/", include([path("pause", benchmark_test_00166.pause_dispatches)])),
    path("locations/", include([path("batch", benchmark_test_00167.batch_locations)])),
    re_path(r"^suppliers/approve$", approve_suppliers),
    path("benefits/", include([path("tally", benchmark_test_00170.tally_benefits)])),
    re_path(r"^units/track$", track_units),
    path("rosters/", include([path("notify", benchmark_test_00172.notify_rosters)])),
    path("clinics/", include([path("split/<path:path_param>", benchmark_test_00173.split_clinics)])),
    path(route="promotions/submit", view=benchmark_test_00174.SubmitPromotions.as_view(), name="promotions-submit"),
    path("milestones/price", benchmark_test_00175.price_milestones),
    path("contacts/", include([path("unlock", benchmark_test_00177.unlock_contacts)])),
    re_path(r"^transfers/reassign/(?P<path_param>.+)$", reassign_transfers),
    path("segments/", include([path("prioritize", benchmark_test_00179.prioritize_segments)])),
    path("articles/", include([path("rank", benchmark_test_00180.rank_articles)])),
    path(route="menus/cancel", view=benchmark_test_00181.CancelMenus.as_view(), name="menus-cancel"),
    path("collections/reconcile", benchmark_test_00183.reconcile_collections),
    re_path(r"^receipts/pause$", pause_receipts),
    path("surveys/", include([path("prioritize", benchmark_test_00187.prioritize_surveys)])),
    path("surveys/", include([path("prioritize/draft", benchmark_test_00187.store_prioritize_surveys)])),
    path("subscriptions/", include([path("reschedule", benchmark_test_00189.reschedule_subscriptions)])),
    path(route="parcels/transfer", view=benchmark_test_00191.TransferParcels.as_view(), name="parcels-transfer"),
    re_path(r"^devices/review$", review_devices),
    path("inspections/show", benchmark_test_00193.show_inspections),
    path("inspections/show/draft", benchmark_test_00193.store_show_inspections),
    re_path(r"^partners/reschedule$", reschedule_partners),
    path("workorders/pause", benchmark_test_00197.pause_workorders),
    path("tickets/detail", benchmark_test_00198.detail_tickets),
    path(route="balances/pause", view=benchmark_test_00199.PauseBalances.as_view(), name="balances-pause"),
    path(route="vouchers/publish", view=benchmark_test_00200.PublishVouchers.as_view(), name="vouchers-publish"),
    path(route="contracts/finalize", view=benchmark_test_00201.FinalizeContracts.as_view(), name="contracts-finalize"),
    re_path(r"^contracts/create$", create_contracts),
    re_path(r"^benefits/submit$", submit_benefits),
    re_path(r"^venues/publish$", publish_venues),
    path("projects/resume", benchmark_test_00205.resume_projects),
    path(route="guests/transfer", view=benchmark_test_00206.TransferGuests.as_view(), name="guests-transfer"),
    path("suppliers/", include([path("price", benchmark_test_00207.price_suppliers)])),
    path("tasks/", include([path("split", benchmark_test_00208.split_tasks)])),
    path(route="wishlists/create", view=benchmark_test_00209.CreateWishlists.as_view(), name="wishlists-create"),
    path("deliveries/", include([path("cancel", benchmark_test_00210.cancel_deliveries)])),
    path("customers/", include([path("schedule", benchmark_test_00214.schedule_customers)])),
    re_path(r"^prescriptions/extend$", extend_prescriptions),
    path("rewards/", include([path("cancel", benchmark_test_00216.cancel_rewards)])),
    path("prescriptions/split", benchmark_test_00217.split_prescriptions),
    path("orders/", include([path("assign", benchmark_test_00218.assign_orders)])),
    path(route="segments/reassign", view=benchmark_test_00219.ReassignSegments.as_view(), name="segments-reassign"),
    re_path(r"^badges/merge$", merge_badges),
    path(route="payouts/split", view=benchmark_test_00222.SplitPayouts.as_view(), name="payouts-split"),
    path(route="rentals/split", view=benchmark_test_00223.SplitRentals.as_view(), name="rentals-split"),
    re_path(r"^partners/split$", split_partners),
    path("proposals/", include([path("create", benchmark_test_00227.create_proposals)])),
    path(route="channels/schedule", view=benchmark_test_00228.ScheduleChannels.as_view(), name="channels-schedule"),
    path("suppliers/", include([path("publish", benchmark_test_00230.publish_suppliers)])),
    path(route="categories/pause", view=benchmark_test_00231.PauseCategories.as_view(), name="categories-pause"),
    path("categories/", include([path("lock", benchmark_test_00232.lock_categories)])),
    path("venues/", include([path("finalize", benchmark_test_00235.finalize_venues)])),
    path("facilities/", include([path("estimate", benchmark_test_00240.estimate_facilities)])),
    path("portfolios/", include([path("detail", benchmark_test_00241.detail_portfolios)])),
    re_path(r"^vendors/rate$", rate_vendors),
    re_path(r"^prescriptions/assign$", assign_prescriptions),
    path("visits/", include([path("archive", benchmark_test_00245.archive_visits)])),
    path("drivers/prioritize/<path:path_param>", benchmark_test_00246.prioritize_drivers),
    re_path(r"^seasons/settle$", settle_seasons),
    path("loans/prioritize", benchmark_test_00249.prioritize_loans),
    path("claims/plan", benchmark_test_00250.plan_claims),
    path("discounts/hold", benchmark_test_00252.hold_discounts),
    path("refunds/", include([path("cancel", benchmark_test_00253.cancel_refunds)])),
    path("refunds/", include([path("cancel/draft", benchmark_test_00253.store_cancel_refunds)])),
    re_path(r"^seasons/activate$", activate_seasons),
    path(route="channels/list", view=benchmark_test_00255.ListChannels.as_view(), name="channels-list"),
    path(route="channels/list/draft", view=benchmark_test_00255.StoreListChannels.as_view(), name="channels-list-draft"),
    re_path(r"^warehouses/rank$", rank_warehouses),
    path("campaigns/", include([path("unlock/<path:path_param>", benchmark_test_00258.unlock_campaigns)])),
    path("vendors/schedule", benchmark_test_00261.schedule_vendors),
    path("campaigns/rank/<path:path_param>", benchmark_test_00264.rank_campaigns),
    path("clinics/", include([path("transfer", benchmark_test_00265.transfer_clinics)])),
    path(route="teams/submit", view=benchmark_test_00266.SubmitTeams.as_view(), name="teams-submit"),
    path("packages/track", benchmark_test_00267.track_packages),
    path("lots/", include([path("lock", benchmark_test_00268.lock_lots)])),
    re_path(r"^receipts/settle/(?P<path_param>.+)$", settle_receipts),
    path(route="agreements/reconcile", view=benchmark_test_00270.ReconcileAgreements.as_view(), name="agreements-reconcile"),
    path(route="agreements/reconcile/draft", view=benchmark_test_00270.StoreReconcileAgreements.as_view(), name="agreements-reconcile-draft"),
    path("installments/close", benchmark_test_00271.close_installments),
    re_path(r"^carriers/pin$", pin_carriers),
    path("leases/", include([path("activate", benchmark_test_00273.activate_leases)])),
    path(route="ratings/unlock", view=benchmark_test_00274.UnlockRatings.as_view(), name="ratings-unlock"),
    path("segments/assign", benchmark_test_00275.assign_segments),
    path("contacts/", include([path("create", benchmark_test_00276.create_contacts)])),
    path("suppliers/", include([path("close", benchmark_test_00277.close_suppliers)])),
    path("teams/create/<path:path_param>", benchmark_test_00278.create_teams),
    path("timesheets/", include([path("show", benchmark_test_00279.show_timesheets)])),
    path(route="agreements/cancel", view=benchmark_test_00281.CancelAgreements.as_view(), name="agreements-cancel"),
    path("coupons/schedule", benchmark_test_00282.schedule_coupons),
    re_path(r"^pledges/resume$", resume_pledges),
    re_path(r"^articles/submit$", submit_articles),
    path("bookings/hold", benchmark_test_00287.hold_bookings),
    re_path(r"^rewards/batch$", batch_rewards),
    path("accounts/plan", benchmark_test_00290.plan_accounts),
    re_path(r"^grants/submit$", submit_grants),
    path("receipts/", include([path("plan", benchmark_test_00292.plan_receipts)])),
    path(route="patients/close", view=benchmark_test_00293.ClosePatients.as_view(), name="patients-close"),
    path("projects/", include([path("approve", benchmark_test_00294.approve_projects)])),
    path("jobs/price", benchmark_test_00295.price_jobs),
    re_path(r"^positions/restore$", restore_positions),
    re_path(r"^donations/tally$", tally_donations),
    path("warranties/", include([path("unlock", benchmark_test_00300.unlock_warranties)])),
    path("terms/", include([path("prioritize", benchmark_test_00303.prioritize_terms)])),
    path("tickets/schedule", benchmark_test_00304.schedule_tickets),
    path("fulfillments/detail", benchmark_test_00305.detail_fulfillments),
    path(route="articles/reserve", view=benchmark_test_00307.ReserveArticles.as_view(), name="articles-reserve"),
    re_path(r"^vehicles/publish$", publish_vehicles),
    path("visits/restore", benchmark_test_00309.restore_visits),
    path("credits/", include([path("notify", benchmark_test_00311.notify_credits)])),
    path("accounts/", include([path("pin", benchmark_test_00312.pin_accounts)])),
    path("products/", include([path("pause", benchmark_test_00313.pause_products)])),
    re_path(r"^visits/rank$", rank_visits),
    path(route="appointments/confirm", view=benchmark_test_00315.ConfirmAppointments.as_view(), name="appointments-confirm"),
    path(route="appointments/confirm/draft", view=benchmark_test_00315.StoreConfirmAppointments.as_view(), name="appointments-confirm-draft"),
    path(route="dispatches/reconcile", view=benchmark_test_00316.ReconcileDispatches.as_view(), name="dispatches-reconcile"),
    re_path(r"^dispatches/close$", close_dispatches),
    re_path(r"^returns/price$", price_returns),
    path(route="fulfillments/lock", view=benchmark_test_00321.LockFulfillments.as_view(), name="fulfillments-lock"),
    path("fulfillments/list", benchmark_test_00322.list_fulfillments),
    path("donations/", include([path("resume", benchmark_test_00323.resume_donations)])),
    re_path(r"^expenses/estimate$", estimate_expenses),
    path("menus/", include([path("merge", benchmark_test_00328.merge_menus)])),
    path(route="tours/restore", view=benchmark_test_00330.RestoreTours.as_view(), name="tours-restore"),
    path("budgets/", include([path("reserve", benchmark_test_00331.reserve_budgets)])),
    path("segments/", include([path("unlock", benchmark_test_00333.unlock_segments)])),
    path("badges/", include([path("detail", benchmark_test_00334.detail_badges)])),
    re_path(r"^vendors/finalize$", finalize_vendors),
    path(route="campaigns/track", view=benchmark_test_00336.TrackCampaigns.as_view(), name="campaigns-track"),
    re_path(r"^batches/price$", price_batches),
    path("contracts/", include([path("suspend", benchmark_test_00342.suspend_contracts)])),
    path("allocations/", include([path("tally", benchmark_test_00343.tally_allocations)])),
    re_path(r"^branches/restore$", restore_branches),
    re_path(r"^allocations/rate$", rate_allocations),
    path("bookings/", include([path("restore", benchmark_test_00346.restore_bookings)])),
    path("allocations/", include([path("suspend", benchmark_test_00347.suspend_allocations)])),
    path("transfers/", include([path("summarize", benchmark_test_00348.summarize_transfers)])),
    path("registrations/duplicate", benchmark_test_00350.duplicate_registrations),
    re_path(r"^estimates/transfer$", transfer_estimates),
    path("memberships/", include([path("extend", benchmark_test_00352.extend_memberships)])),
    path(route="vehicles/reserve", view=benchmark_test_00353.ReserveVehicles.as_view(), name="vehicles-reserve"),
    path("periods/merge", benchmark_test_00354.merge_periods),
    path(route="budgets/publish", view=benchmark_test_00355.PublishBudgets.as_view(), name="budgets-publish"),
    path("departments/", include([path("batch", benchmark_test_00356.batch_departments)])),
    re_path(r"^wishlists/tally/(?P<path_param>.+)$", tally_wishlists),
    re_path(r"^lessons/tally$", tally_lessons),
    path(route="kits/split", view=benchmark_test_00359.SplitKits.as_view(), name="kits-split"),
    path(route="parcels/hold", view=benchmark_test_00360.HoldParcels.as_view(), name="parcels-hold"),
    re_path(r"^addresses/notify$", notify_addresses),
    path(route="vouchers/summarize", view=benchmark_test_00362.SummarizeVouchers.as_view(), name="vouchers-summarize"),
    path("reservations/close", benchmark_test_00363.close_reservations),
    path("collections/unlock", benchmark_test_00364.unlock_collections),
    path(route="receipts/notify", view=benchmark_test_00365.NotifyReceipts.as_view(), name="receipts-notify"),
    path("courses/", include([path("notify", benchmark_test_00366.notify_courses)])),
    path("visits/list", benchmark_test_00367.list_visits),
    path("segments/show", benchmark_test_00368.show_segments),
    path("payments/publish", benchmark_test_00369.publish_payments),
    path("articles/", include([path("show", benchmark_test_00370.show_articles)])),
    re_path(r"^kits/finalize$", finalize_kits),
    path("clinics/", include([path("schedule", benchmark_test_00372.schedule_clinics)])),
    re_path(r"^rosters/reconcile$", reconcile_rosters),
    path("forecasts/", include([path("reconcile", benchmark_test_00375.reconcile_forecasts)])),
    path(route="carriers/reserve", view=benchmark_test_00377.ReserveCarriers.as_view(), name="carriers-reserve"),
    path("guests/reopen", benchmark_test_00378.reopen_guests),
    path("guests/reopen/draft", benchmark_test_00378.store_reopen_guests),
    path("wishlists/estimate", benchmark_test_00379.estimate_wishlists),
    re_path(r"^milestones/split$", split_milestones),
    re_path(r"^credits/extend$", extend_credits),
    path(route="channels/activate", view=benchmark_test_00384.ActivateChannels.as_view(), name="channels-activate"),
    path(route="shipments/resume", view=benchmark_test_00385.ResumeShipments.as_view(), name="shipments-resume"),
    path("devices/schedule", benchmark_test_00386.schedule_devices),
    re_path(r"^enrollments/publish$", publish_enrollments),
    path("articles/restore", benchmark_test_00390.restore_articles),
    path("articles/restore/draft", benchmark_test_00390.store_restore_articles),
    path("agreements/merge", benchmark_test_00391.merge_agreements),
    path("warranties/", include([path("notify", benchmark_test_00392.notify_warranties)])),
    path(route="refunds/restore", view=benchmark_test_00393.RestoreRefunds.as_view(), name="refunds-restore"),
    re_path(r"^surveys/approve/(?P<path_param>.+)$", approve_surveys),
    path("batches/", include([path("suspend", benchmark_test_00395.suspend_batches)])),
    path("bookings/prioritize", benchmark_test_00396.prioritize_bookings),
    re_path(r"^guests/submit$", submit_guests),
    path(route="bids/track/<path:path_param>", view=benchmark_test_00399.TrackBids.as_view(), name="bids-track"),
    re_path(r"^shifts/reopen$", reopen_shifts),
    path(route="payments/assign", view=benchmark_test_00402.AssignPayments.as_view(), name="payments-assign"),
    path("drivers/publish", benchmark_test_00403.publish_drivers),
    re_path(r"^deposits/close$", close_deposits),
    path(route="itineraries/rank", view=benchmark_test_00405.RankItineraries.as_view(), name="itineraries-rank"),
    path(route="partners/close", view=benchmark_test_00406.ClosePartners.as_view(), name="partners-close"),
    path(route="shipments/activate", view=benchmark_test_00408.ActivateShipments.as_view(), name="shipments-activate"),
    path(route="shipments/confirm", view=benchmark_test_00410.ConfirmShipments.as_view(), name="shipments-confirm"),
    re_path(r"^venues/detail$", detail_venues),
    path("appointments/", include([path("archive", benchmark_test_00412.archive_appointments)])),
    path("promotions/list", benchmark_test_00414.list_promotions),
    path(route="visits/activate", view=benchmark_test_00417.ActivateVisits.as_view(), name="visits-activate"),
    path("units/", include([path("rate", benchmark_test_00418.rate_units)])),
    path("departments/", include([path("summarize", benchmark_test_00419.summarize_departments)])),
    re_path(r"^discounts/close$", close_discounts),
    path("projects/", include([path("archive", benchmark_test_00421.archive_projects)])),
    re_path(r"^bids/pin$", pin_bids),
    path(route="jobs/show", view=benchmark_test_00423.ShowJobs.as_view(), name="jobs-show"),
    path("deliveries/", include([path("assign", benchmark_test_00424.assign_deliveries)])),
    path("deliveries/", include([path("assign/draft", benchmark_test_00424.store_assign_deliveries)])),
    path("trainings/batch", benchmark_test_00425.batch_trainings),
    path("pickups/update", benchmark_test_00426.update_pickups),
    path("deliveries/activate", benchmark_test_00427.activate_deliveries),
    re_path(r"^kits/summarize$", summarize_kits),
    path("ratings/", include([path("detail", benchmark_test_00431.detail_ratings)])),
    path("courses/", include([path("rate", benchmark_test_00433.rate_courses)])),
    path("ratings/", include([path("archive", benchmark_test_00434.archive_ratings)])),
    path("tasks/", include([path("reserve", benchmark_test_00435.reserve_tasks)])),
    path("leads/", include([path("transfer", benchmark_test_00436.transfer_leads)])),
    path(route="promotions/settle", view=benchmark_test_00437.SettlePromotions.as_view(), name="promotions-settle"),
    path("events/reassign", benchmark_test_00438.reassign_events),
    path(route="returns/create", view=benchmark_test_00439.CreateReturns.as_view(), name="returns-create"),
    re_path(r"^memberships/lock$", lock_memberships),
    path("leads/resume", benchmark_test_00441.resume_leads),
    re_path(r"^assets/approve$", approve_assets),
    re_path(r"^registrations/estimate$", estimate_registrations),
    re_path(r"^prescriptions/settle$", settle_prescriptions),
    path("trips/", include([path("split", benchmark_test_00445.split_trips)])),
    path("shipments/", include([path("publish", benchmark_test_00446.publish_shipments)])),
    path("warranties/", include([path("merge", benchmark_test_00447.merge_warranties)])),
    path("warranties/", include([path("merge/draft", benchmark_test_00447.store_merge_warranties)])),
    path(route="parcels/summarize", view=benchmark_test_00448.SummarizeParcels.as_view(), name="parcels-summarize"),
    re_path(r"^jobs/estimate$", estimate_jobs),
    path("visits/", include([path("track", benchmark_test_00450.track_visits)])),
    path("vendors/estimate", benchmark_test_00452.estimate_vendors),
    path(route="listings/list", view=benchmark_test_00454.ListListings.as_view(), name="listings-list"),
    path("pledges/", include([path("publish", benchmark_test_00455.publish_pledges)])),
    path("payments/submit", benchmark_test_00456.submit_payments),
    path("quotes/", include([path("list", benchmark_test_00457.list_quotes)])),
    path(route="seasons/submit", view=benchmark_test_00458.SubmitSeasons.as_view(), name="seasons-submit"),
    re_path(r"^departments/extend$", extend_departments),
    re_path(r"^positions/confirm$", confirm_positions),
    re_path(r"^wishlists/batch$", batch_wishlists),
    path(route="contracts/show", view=benchmark_test_00464.ShowContracts.as_view(), name="contracts-show"),
    path("pledges/", include([path("suspend", benchmark_test_00465.suspend_pledges)])),
    path("pledges/", include([path("suspend/draft", benchmark_test_00465.store_suspend_pledges)])),
    path(route="rentals/show", view=benchmark_test_00467.ShowRentals.as_view(), name="rentals-show"),
    path("teams/", include([path("reschedule", benchmark_test_00468.reschedule_teams)])),
    re_path(r"^pledges/track$", track_pledges),
    path("quotes/", include([path("pin", benchmark_test_00471.pin_quotes)])),
    re_path(r"^periods/reconcile$", reconcile_periods),
    path("returns/assign", benchmark_test_00473.assign_returns),
    path("branches/", include([path("estimate", benchmark_test_00474.estimate_branches)])),
    path(route="pickups/list", view=benchmark_test_00475.ListPickups.as_view(), name="pickups-list"),
    path("tasks/close", benchmark_test_00476.close_tasks),
    path("seasons/", include([path("merge", benchmark_test_00477.merge_seasons)])),
    path("rewards/", include([path("prioritize", benchmark_test_00478.prioritize_rewards)])),
    path(route="jobs/track", view=benchmark_test_00480.TrackJobs.as_view(), name="jobs-track"),
    path("locations/", include([path("create", benchmark_test_00481.create_locations)])),
    path("locations/activate/<path:path_param>", benchmark_test_00482.activate_locations),
    path(route="workorders/cancel", view=benchmark_test_00483.CancelWorkorders.as_view(), name="workorders-cancel"),
    re_path(r"^customers/split$", split_customers),
    re_path(r"^lessons/rank$", rank_lessons),
    path("vendors/", include([path("tally", benchmark_test_00486.tally_vendors)])),
    path("memberships/detail", benchmark_test_00487.detail_memberships),
    path(route="warehouses/restore", view=benchmark_test_00488.RestoreWarehouses.as_view(), name="warehouses-restore"),
    path("shifts/", include([path("plan", benchmark_test_00489.plan_shifts)])),
    path("guests/", include([path("plan", benchmark_test_00491.plan_guests)])),
    path("orders/", include([path("rank", benchmark_test_00492.rank_orders)])),
    path("kits/transfer", benchmark_test_00494.transfer_kits),
    path("collections/", include([path("restore", benchmark_test_00495.restore_collections)])),
    path("rewards/", include([path("settle", benchmark_test_00496.settle_rewards)])),
    path("clinics/", include([path("cancel", benchmark_test_00497.cancel_clinics)])),
    re_path(r"^deliveries/submit$", submit_deliveries),
    re_path(r"^collections/tally/(?P<path_param>.+)$", tally_collections),
    path("teams/show", benchmark_test_00500.show_teams),
    re_path(r"^reservations/transfer$", transfer_reservations),
    path(route="vehicles/resume/<path:path_param>", view=benchmark_test_00502.ResumeVehicles.as_view(), name="vehicles-resume"),
    re_path(r"^promotions/reschedule$", reschedule_promotions),
    path("warranties/resume", benchmark_test_00505.resume_warranties),
    path("stores/plan", benchmark_test_00506.plan_stores),
    path("workorders/", include([path("restore", benchmark_test_00507.restore_workorders)])),
    path(route="fulfillments/resume", view=benchmark_test_00508.ResumeFulfillments.as_view(), name="fulfillments-resume"),
    path("tickets/", include([path("hold", benchmark_test_00509.hold_tickets)])),
    path("stores/rank", benchmark_test_00510.rank_stores),
    path("segments/update", benchmark_test_00511.update_segments),
    path(route="contacts/schedule", view=benchmark_test_00513.ScheduleContacts.as_view(), name="contacts-schedule"),
    re_path(r"^portfolios/track/(?P<path_param>.+)$", track_portfolios),
    path(route="prices/close", view=benchmark_test_00516.ClosePrices.as_view(), name="prices-close"),
    path("tickets/", include([path("pin", benchmark_test_00517.pin_tickets)])),
    path("surveys/submit", benchmark_test_00518.submit_surveys),
    path("terms/approve", benchmark_test_00521.approve_terms),
    path(route="pickups/finalize", view=benchmark_test_00522.FinalizePickups.as_view(), name="pickups-finalize"),
    path("subscriptions/", include([path("batch", benchmark_test_00523.batch_subscriptions)])),
    path(route="fleets/reassign", view=benchmark_test_00524.ReassignFleets.as_view(), name="fleets-reassign"),
    path("stores/", include([path("pause", benchmark_test_00526.pause_stores)])),
    re_path(r"^badges/archive$", archive_badges),
    path("positions/reconcile", benchmark_test_00529.reconcile_positions),
    path("credits/reschedule", benchmark_test_00530.reschedule_credits),
    path("itineraries/", include([path("detail", benchmark_test_00531.detail_itineraries)])),
    path("batches/publish", benchmark_test_00532.publish_batches),
    re_path(r"^facilities/split$", split_facilities),
    path("badges/", include([path("resume", benchmark_test_00534.resume_badges)])),
    re_path(r"^appointments/pause$", pause_appointments),
    re_path(r"^lessons/estimate/(?P<path_param>.+)$", estimate_lessons),
    re_path(r"^balances/suspend$", suspend_balances),
    re_path(r"^workorders/detail$", detail_workorders),
    re_path(r"^periods/batch$", batch_periods),
    path("tasks/", include([path("cancel", benchmark_test_00541.cancel_tasks)])),
    path("inspections/resume", benchmark_test_00542.resume_inspections),
    re_path(r"^events/duplicate$", duplicate_events),
    path(route="badges/extend", view=benchmark_test_00544.ExtendBadges.as_view(), name="badges-extend"),
    re_path(r"^teams/pin$", pin_teams),
    path(route="wishlists/pin/<path:path_param>", view=benchmark_test_00546.PinWishlists.as_view(), name="wishlists-pin"),
    path("projects/", include([path("list", benchmark_test_00548.list_projects)])),
    path("donations/extend", benchmark_test_00549.extend_donations),
    path("listings/cancel", benchmark_test_00550.cancel_listings),
    path("teams/", include([path("batch", benchmark_test_00551.batch_teams)])),
    re_path(r"^estimates/finalize$", finalize_estimates),
    path("promotions/", include([path("rank", benchmark_test_00554.rank_promotions)])),
    re_path(r"^terms/unlock$", unlock_terms),
    path("packages/", include([path("notify", benchmark_test_00556.notify_packages)])),
    path("rosters/tally", benchmark_test_00557.tally_rosters),
    re_path(r"^partners/suspend$", suspend_partners),
    re_path(r"^rosters/settle$", settle_rosters),
    path("transfers/plan", benchmark_test_00561.plan_transfers),
    re_path(r"^categories/transfer$", transfer_categories),
    re_path(r"^bids/notify$", notify_bids),
    path("carriers/reassign", benchmark_test_00567.reassign_carriers),
    path("projects/summarize", benchmark_test_00568.summarize_projects),
    path(route="benefits/plan/<path:path_param>", view=benchmark_test_00570.PlanBenefits.as_view(), name="benefits-plan"),
    path("listings/", include([path("review", benchmark_test_00571.review_listings)])),
    re_path(r"^programs/rank$", rank_programs),
    path("tickets/", include([path("lock", benchmark_test_00573.lock_tickets)])),
    re_path(r"^rewards/confirm$", confirm_rewards),
    path(route="expenses/close", view=benchmark_test_00575.CloseExpenses.as_view(), name="expenses-close"),
    path(route="shifts/schedule", view=benchmark_test_00576.ScheduleShifts.as_view(), name="shifts-schedule"),
    path("", include("testcode.benchmark_test_00001")),
    path("", include("testcode.benchmark_test_00003")),
    path("", include("testcode.benchmark_test_00007")),
    path("", include("testcode.benchmark_test_00008")),
    path("", include("testcode.benchmark_test_00009")),
    path("", include("testcode.benchmark_test_00021")),
    path("", include("testcode.benchmark_test_00025")),
    path("", include("testcode.benchmark_test_00040")),
    path("", include("testcode.benchmark_test_00046")),
    path("", include("testcode.benchmark_test_00048")),
    path("", include("testcode.benchmark_test_00054")),
    path("", include("testcode.benchmark_test_00057")),
    path("", include("testcode.benchmark_test_00067")),
    path("", include("testcode.benchmark_test_00070")),
    path("", include("testcode.benchmark_test_00077")),
    path("", include("testcode.benchmark_test_00085")),
    path("", include("testcode.benchmark_test_00089")),
    path("", include("testcode.benchmark_test_00094")),
    path("", include("testcode.benchmark_test_00114")),
    path("", include("testcode.benchmark_test_00121")),
    path("", include("testcode.benchmark_test_00123")),
    path("", include("testcode.benchmark_test_00127")),
    path("", include("testcode.benchmark_test_00129")),
    path("", include("testcode.benchmark_test_00130")),
    path("", include("testcode.benchmark_test_00132")),
    path("", include("testcode.benchmark_test_00135")),
    path("", include("testcode.benchmark_test_00138")),
    path("", include("testcode.benchmark_test_00148")),
    path("", include("testcode.benchmark_test_00159")),
    path("", include("testcode.benchmark_test_00161")),
    path("", include("testcode.benchmark_test_00168")),
    path("", include("testcode.benchmark_test_00176")),
    path("", include("testcode.benchmark_test_00182")),
    path("", include("testcode.benchmark_test_00184")),
    path("", include("testcode.benchmark_test_00185")),
    path("", include("testcode.benchmark_test_00188")),
    path("", include("testcode.benchmark_test_00190")),
    path("", include("testcode.benchmark_test_00194")),
    path("", include("testcode.benchmark_test_00196")),
    path("", include("testcode.benchmark_test_00211")),
    path("", include("testcode.benchmark_test_00212")),
    path("", include("testcode.benchmark_test_00213")),
    path("", include("testcode.benchmark_test_00220")),
    path("", include("testcode.benchmark_test_00225")),
    path("", include("testcode.benchmark_test_00226")),
    path("", include("testcode.benchmark_test_00229")),
    path("", include("testcode.benchmark_test_00233")),
    path("", include("testcode.benchmark_test_00234")),
    path("", include("testcode.benchmark_test_00236")),
    path("", include("testcode.benchmark_test_00237")),
    path("", include("testcode.benchmark_test_00238")),
    path("", include("testcode.benchmark_test_00239")),
    path("", include("testcode.benchmark_test_00243")),
    path("", include("testcode.benchmark_test_00247")),
    path("", include("testcode.benchmark_test_00251")),
    path("", include("testcode.benchmark_test_00256")),
    path("", include("testcode.benchmark_test_00259")),
    path("", include("testcode.benchmark_test_00260")),
    path("", include("testcode.benchmark_test_00262")),
    path("", include("testcode.benchmark_test_00263")),
    path("", include("testcode.benchmark_test_00280")),
    path("", include("testcode.benchmark_test_00285")),
    path("", include("testcode.benchmark_test_00286")),
    path("", include("testcode.benchmark_test_00288")),
    path("", include("testcode.benchmark_test_00297")),
    path("", include("testcode.benchmark_test_00298")),
    path("", include("testcode.benchmark_test_00301")),
    path("", include("testcode.benchmark_test_00302")),
    path("", include("testcode.benchmark_test_00306")),
    path("", include("testcode.benchmark_test_00310")),
    path("", include("testcode.benchmark_test_00317")),
    path("", include("testcode.benchmark_test_00319")),
    path("", include("testcode.benchmark_test_00324")),
    path("", include("testcode.benchmark_test_00326")),
    path("", include("testcode.benchmark_test_00327")),
    path("", include("testcode.benchmark_test_00329")),
    path("", include("testcode.benchmark_test_00332")),
    path("", include("testcode.benchmark_test_00337")),
    path("", include("testcode.benchmark_test_00338")),
    path("", include("testcode.benchmark_test_00339")),
    path("", include("testcode.benchmark_test_00341")),
    path("", include("testcode.benchmark_test_00349")),
    path("", include("testcode.benchmark_test_00373")),
    path("", include("testcode.benchmark_test_00376")),
    path("", include("testcode.benchmark_test_00381")),
    path("", include("testcode.benchmark_test_00382")),
    path("", include("testcode.benchmark_test_00387")),
    path("", include("testcode.benchmark_test_00388")),
    path("", include("testcode.benchmark_test_00398")),
    path("", include("testcode.benchmark_test_00400")),
    path("", include("testcode.benchmark_test_00407")),
    path("", include("testcode.benchmark_test_00409")),
    path("", include("testcode.benchmark_test_00413")),
    path("", include("testcode.benchmark_test_00415")),
    path("", include("testcode.benchmark_test_00416")),
    path("", include("testcode.benchmark_test_00429")),
    path("", include("testcode.benchmark_test_00430")),
    path("", include("testcode.benchmark_test_00432")),
    path("", include("testcode.benchmark_test_00451")),
    path("", include("testcode.benchmark_test_00453")),
    path("", include("testcode.benchmark_test_00461")),
    path("", include("testcode.benchmark_test_00462")),
    path("", include("testcode.benchmark_test_00466")),
    path("", include("testcode.benchmark_test_00470")),
    path("", include("testcode.benchmark_test_00479")),
    path("", include("testcode.benchmark_test_00490")),
    path("", include("testcode.benchmark_test_00493")),
    path("", include("testcode.benchmark_test_00504")),
    path("", include("testcode.benchmark_test_00512")),
    path("", include("testcode.benchmark_test_00515")),
    path("", include("testcode.benchmark_test_00519")),
    path("", include("testcode.benchmark_test_00520")),
    path("", include("testcode.benchmark_test_00525")),
    path("", include("testcode.benchmark_test_00528")),
    path("", include("testcode.benchmark_test_00540")),
    path("", include("testcode.benchmark_test_00547")),
    path("", include("testcode.benchmark_test_00552")),
    path("", include("testcode.benchmark_test_00560")),
    path("", include("testcode.benchmark_test_00562")),
    path("", include("testcode.benchmark_test_00563")),
    path("", include("testcode.benchmark_test_00564")),
    path("", include("testcode.benchmark_test_00569")),
]
