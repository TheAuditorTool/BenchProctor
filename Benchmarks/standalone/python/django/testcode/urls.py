from django.urls import include, path, re_path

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
from . import benchmark_test_00016
from . import benchmark_test_00018
from . import benchmark_test_00019
from . import benchmark_test_00020
from . import benchmark_test_00021
from . import benchmark_test_00022
from . import benchmark_test_00023
from . import benchmark_test_00024
from . import benchmark_test_00025
from . import benchmark_test_00026
from . import benchmark_test_00027
from . import benchmark_test_00028
from . import benchmark_test_00029
from . import benchmark_test_00031
from . import benchmark_test_00032
from . import benchmark_test_00034
from . import benchmark_test_00035
from . import benchmark_test_00036
from . import benchmark_test_00037
from . import benchmark_test_00039
from . import benchmark_test_00040
from . import benchmark_test_00041
from . import benchmark_test_00042
from . import benchmark_test_00043
from . import benchmark_test_00045
from . import benchmark_test_00048
from . import benchmark_test_00049
from . import benchmark_test_00050
from . import benchmark_test_00051
from . import benchmark_test_00052
from . import benchmark_test_00054
from . import benchmark_test_00055
from . import benchmark_test_00056
from . import benchmark_test_00057
from . import benchmark_test_00058
from . import benchmark_test_00060
from . import benchmark_test_00063
from . import benchmark_test_00064
from . import benchmark_test_00067
from . import benchmark_test_00068
from . import benchmark_test_00069
from . import benchmark_test_00071
from . import benchmark_test_00072
from . import benchmark_test_00074
from . import benchmark_test_00077
from . import benchmark_test_00079
from . import benchmark_test_00080
from . import benchmark_test_00081
from . import benchmark_test_00082
from . import benchmark_test_00084
from . import benchmark_test_00086
from . import benchmark_test_00087
from . import benchmark_test_00088
from . import benchmark_test_00090
from . import benchmark_test_00091
from . import benchmark_test_00095
from . import benchmark_test_00096
from . import benchmark_test_00097
from . import benchmark_test_00099
from . import benchmark_test_00100
from . import benchmark_test_00101
from . import benchmark_test_00102
from . import benchmark_test_00105
from . import benchmark_test_00106
from . import benchmark_test_00107
from . import benchmark_test_00108
from . import benchmark_test_00109
from . import benchmark_test_00110
from . import benchmark_test_00111
from . import benchmark_test_00112
from . import benchmark_test_00113
from . import benchmark_test_00114
from . import benchmark_test_00115
from . import benchmark_test_00116
from . import benchmark_test_00119
from . import benchmark_test_00121
from . import benchmark_test_00124
from . import benchmark_test_00125
from . import benchmark_test_00126
from . import benchmark_test_00127
from . import benchmark_test_00128
from . import benchmark_test_00129
from . import benchmark_test_00130
from . import benchmark_test_00132
from . import benchmark_test_00133
from . import benchmark_test_00135
from . import benchmark_test_00137
from . import benchmark_test_00138
from . import benchmark_test_00139
from . import benchmark_test_00140
from . import benchmark_test_00142
from . import benchmark_test_00145
from . import benchmark_test_00146
from . import benchmark_test_00147
from . import benchmark_test_00148
from . import benchmark_test_00149
from . import benchmark_test_00150
from . import benchmark_test_00151
from . import benchmark_test_00152
from . import benchmark_test_00153
from . import benchmark_test_00156
from . import benchmark_test_00158
from . import benchmark_test_00162
from . import benchmark_test_00164
from . import benchmark_test_00165
from . import benchmark_test_00167
from . import benchmark_test_00168
from . import benchmark_test_00174
from . import benchmark_test_00175
from . import benchmark_test_00176
from . import benchmark_test_00177
from . import benchmark_test_00178
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00182
from . import benchmark_test_00183
from . import benchmark_test_00184
from . import benchmark_test_00185
from . import benchmark_test_00186
from . import benchmark_test_00187
from . import benchmark_test_00190
from . import benchmark_test_00192
from . import benchmark_test_00193
from . import benchmark_test_00195
from . import benchmark_test_00196
from . import benchmark_test_00197
from . import benchmark_test_00198
from . import benchmark_test_00200
from . import benchmark_test_00203
from . import benchmark_test_00204
from . import benchmark_test_00205
from . import benchmark_test_00209
from . import benchmark_test_00210
from . import benchmark_test_00211
from . import benchmark_test_00213
from . import benchmark_test_00214
from . import benchmark_test_00216
from . import benchmark_test_00222
from . import benchmark_test_00223
from . import benchmark_test_00224
from . import benchmark_test_00227
from . import benchmark_test_00228
from . import benchmark_test_00229
from . import benchmark_test_00230
from . import benchmark_test_00232
from . import benchmark_test_00234
from . import benchmark_test_00235
from . import benchmark_test_00237
from . import benchmark_test_00238
from . import benchmark_test_00239
from . import benchmark_test_00240
from . import benchmark_test_00242
from . import benchmark_test_00247
from . import benchmark_test_00248
from . import benchmark_test_00249
from . import benchmark_test_00250
from . import benchmark_test_00251
from . import benchmark_test_00254
from . import benchmark_test_00255
from . import benchmark_test_00257
from . import benchmark_test_00258
from . import benchmark_test_00259
from . import benchmark_test_00260
from . import benchmark_test_00261
from . import benchmark_test_00263
from . import benchmark_test_00264
from . import benchmark_test_00265
from . import benchmark_test_00266
from . import benchmark_test_00267
from . import benchmark_test_00268
from . import benchmark_test_00271
from . import benchmark_test_00272
from . import benchmark_test_00274
from . import benchmark_test_00275
from . import benchmark_test_00279
from . import benchmark_test_00281
from . import benchmark_test_00282
from . import benchmark_test_00283
from . import benchmark_test_00285
from . import benchmark_test_00286
from . import benchmark_test_00287
from . import benchmark_test_00289
from . import benchmark_test_00290
from . import benchmark_test_00292
from . import benchmark_test_00293
from . import benchmark_test_00295
from . import benchmark_test_00296
from . import benchmark_test_00297
from . import benchmark_test_00300
from . import benchmark_test_00302
from . import benchmark_test_00306
from . import benchmark_test_00307
from . import benchmark_test_00308
from . import benchmark_test_00311
from . import benchmark_test_00312
from . import benchmark_test_00313
from . import benchmark_test_00315
from . import benchmark_test_00316
from . import benchmark_test_00317
from . import benchmark_test_00318
from . import benchmark_test_00320
from . import benchmark_test_00321
from . import benchmark_test_00322
from . import benchmark_test_00323
from . import benchmark_test_00325
from . import benchmark_test_00326
from . import benchmark_test_00327
from . import benchmark_test_00328
from . import benchmark_test_00329
from . import benchmark_test_00330
from . import benchmark_test_00331
from . import benchmark_test_00332
from . import benchmark_test_00333
from . import benchmark_test_00335
from . import benchmark_test_00337
from . import benchmark_test_00338
from . import benchmark_test_00339
from . import benchmark_test_00341
from . import benchmark_test_00342
from . import benchmark_test_00343
from . import benchmark_test_00345
from . import benchmark_test_00346
from . import benchmark_test_00347
from . import benchmark_test_00348
from . import benchmark_test_00349
from . import benchmark_test_00350
from . import benchmark_test_00352
from . import benchmark_test_00353
from . import benchmark_test_00354
from . import benchmark_test_00355
from . import benchmark_test_00357
from . import benchmark_test_00358
from . import benchmark_test_00359
from . import benchmark_test_00361
from . import benchmark_test_00363
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00371
from . import benchmark_test_00372
from . import benchmark_test_00373
from . import benchmark_test_00375
from . import benchmark_test_00376
from . import benchmark_test_00378
from . import benchmark_test_00379
from . import benchmark_test_00380
from . import benchmark_test_00381
from . import benchmark_test_00382
from . import benchmark_test_00383
from . import benchmark_test_00385
from . import benchmark_test_00386
from . import benchmark_test_00387
from . import benchmark_test_00388
from . import benchmark_test_00389
from . import benchmark_test_00390
from . import benchmark_test_00391
from . import benchmark_test_00392
from . import benchmark_test_00394
from . import benchmark_test_00397
from . import benchmark_test_00398
from . import benchmark_test_00401
from . import benchmark_test_00403
from . import benchmark_test_00404
from . import benchmark_test_00405
from . import benchmark_test_00407
from . import benchmark_test_00408
from . import benchmark_test_00410
from . import benchmark_test_00411
from . import benchmark_test_00412
from . import benchmark_test_00418
from . import benchmark_test_00419
from . import benchmark_test_00420
from . import benchmark_test_00421
from . import benchmark_test_00423
from . import benchmark_test_00424
from . import benchmark_test_00425
from . import benchmark_test_00426
from . import benchmark_test_00427
from . import benchmark_test_00428
from . import benchmark_test_00431
from . import benchmark_test_00434
from . import benchmark_test_00435
from . import benchmark_test_00438
from . import benchmark_test_00439
from . import benchmark_test_00440
from . import benchmark_test_00441
from . import benchmark_test_00442
from . import benchmark_test_00443
from . import benchmark_test_00444
from . import benchmark_test_00447
from . import benchmark_test_00448
from . import benchmark_test_00449
from . import benchmark_test_00451
from . import benchmark_test_00453
from . import benchmark_test_00454
from . import benchmark_test_00455
from . import benchmark_test_00457
from . import benchmark_test_00458
from . import benchmark_test_00459
from . import benchmark_test_00460
from . import benchmark_test_00461
from . import benchmark_test_00462
from . import benchmark_test_00463
from . import benchmark_test_00464
from . import benchmark_test_00465
from . import benchmark_test_00466
from . import benchmark_test_00467
from . import benchmark_test_00468
from . import benchmark_test_00470
from . import benchmark_test_00471
from . import benchmark_test_00472
from . import benchmark_test_00473
from . import benchmark_test_00474
from . import benchmark_test_00475
from . import benchmark_test_00476
from . import benchmark_test_00478
from . import benchmark_test_00479
from . import benchmark_test_00480
from . import benchmark_test_00484
from . import benchmark_test_00486
from . import benchmark_test_00487
from . import benchmark_test_00489
from . import benchmark_test_00490
from . import benchmark_test_00491
from . import benchmark_test_00492
from . import benchmark_test_00493
from . import benchmark_test_00494
from . import benchmark_test_00495
from . import benchmark_test_00497
from . import benchmark_test_00498
from . import benchmark_test_00499
from . import benchmark_test_00501
from . import benchmark_test_00502
from . import benchmark_test_00504
from . import benchmark_test_00505
from . import benchmark_test_00507
from . import benchmark_test_00508
from . import benchmark_test_00510
from . import benchmark_test_00511
from . import benchmark_test_00512
from . import benchmark_test_00513
from . import benchmark_test_00514
from . import benchmark_test_00517
from . import benchmark_test_00518
from . import benchmark_test_00519
from . import benchmark_test_00520
from . import benchmark_test_00521
from . import benchmark_test_00525
from . import benchmark_test_00527
from .benchmark_test_00001 import reserve_rentals
from .benchmark_test_00002 import archive_periods
from .benchmark_test_00017 import assign_tasks
from .benchmark_test_00030 import activate_warehouses
from .benchmark_test_00038 import activate_subscriptions, store_activate_subscriptions
from .benchmark_test_00047 import archive_products
from .benchmark_test_00053 import confirm_deposits
from .benchmark_test_00059 import unlock_registrations
from .benchmark_test_00061 import create_itineraries
from .benchmark_test_00062 import duplicate_bookings
from .benchmark_test_00066 import update_forecasts
from .benchmark_test_00070 import submit_prescriptions
from .benchmark_test_00075 import batch_portfolios
from .benchmark_test_00078 import pin_drivers
from .benchmark_test_00085 import pause_loans
from .benchmark_test_00093 import pause_rosters
from .benchmark_test_00094 import confirm_rentals
from .benchmark_test_00104 import publish_dispatches
from .benchmark_test_00120 import close_leases
from .benchmark_test_00123 import create_stores
from .benchmark_test_00136 import reassign_vehicles
from .benchmark_test_00143 import submit_donations
from .benchmark_test_00144 import reconcile_dispatches
from .benchmark_test_00159 import activate_plans
from .benchmark_test_00170 import show_payouts
from .benchmark_test_00172 import restore_coupons
from .benchmark_test_00191 import rank_tasks
from .benchmark_test_00194 import summarize_itineraries
from .benchmark_test_00199 import resume_locations
from .benchmark_test_00201 import plan_itineraries
from .benchmark_test_00202 import update_drivers
from .benchmark_test_00206 import assign_categories
from .benchmark_test_00207 import schedule_warranties
from .benchmark_test_00208 import finalize_carriers
from .benchmark_test_00212 import reconcile_warehouses
from .benchmark_test_00217 import notify_tenants
from .benchmark_test_00219 import prioritize_prescriptions
from .benchmark_test_00220 import rank_campaigns
from .benchmark_test_00236 import estimate_suppliers
from .benchmark_test_00245 import prioritize_installments
from .benchmark_test_00246 import finalize_clinics
from .benchmark_test_00253 import restore_pickups
from .benchmark_test_00256 import duplicate_discounts
from .benchmark_test_00269 import prioritize_warranties
from .benchmark_test_00270 import assign_channels
from .benchmark_test_00277 import approve_benefits
from .benchmark_test_00284 import activate_facilities, store_activate_facilities
from .benchmark_test_00294 import cancel_ratings
from .benchmark_test_00298 import hold_jobs
from .benchmark_test_00299 import schedule_categories
from .benchmark_test_00305 import lock_refunds
from .benchmark_test_00319 import batch_badges
from .benchmark_test_00324 import duplicate_rentals
from .benchmark_test_00344 import resume_guests
from .benchmark_test_00362 import batch_patients
from .benchmark_test_00367 import approve_devices
from .benchmark_test_00369 import reassign_reservations
from .benchmark_test_00370 import unlock_bids
from .benchmark_test_00374 import detail_departments
from .benchmark_test_00377 import activate_stores
from .benchmark_test_00384 import suspend_workorders
from .benchmark_test_00393 import assign_workorders
from .benchmark_test_00395 import extend_products
from .benchmark_test_00396 import extend_workorders
from .benchmark_test_00399 import duplicate_receipts
from .benchmark_test_00402 import approve_forecasts
from .benchmark_test_00406 import estimate_segments
from .benchmark_test_00415 import rank_leases
from .benchmark_test_00416 import extend_teams
from .benchmark_test_00417 import merge_locations
from .benchmark_test_00422 import activate_locations
from .benchmark_test_00429 import tally_periods
from .benchmark_test_00430 import notify_venues
from .benchmark_test_00432 import archive_teams
from .benchmark_test_00433 import transfer_rewards
from .benchmark_test_00445 import review_terms
from .benchmark_test_00450 import activate_payments
from .benchmark_test_00456 import reopen_benefits
from .benchmark_test_00469 import list_portfolios
from .benchmark_test_00477 import summarize_surveys
from .benchmark_test_00482 import rate_enrollments
from .benchmark_test_00485 import reserve_bids
from .benchmark_test_00496 import transfer_dispatches
from .benchmark_test_00500 import tally_menus
from .benchmark_test_00503 import assign_visits
from .benchmark_test_00516 import schedule_registrations
from .benchmark_test_00522 import split_pledges
from .benchmark_test_00524 import reconcile_menus

urlpatterns = [
    re_path(r"^rentals/reserve$", reserve_rentals),
    re_path(r"^periods/archive$", archive_periods),
    path("vouchers/reconcile", benchmark_test_00003.reconcile_vouchers),
    path("agreements/", include([path("close", benchmark_test_00004.close_agreements)])),
    path("listings/", include([path("finalize", benchmark_test_00005.finalize_listings)])),
    path("memberships/", include([path("reserve", benchmark_test_00008.reserve_memberships)])),
    path("contacts/duplicate", benchmark_test_00009.duplicate_contacts),
    path("pickups/pin", benchmark_test_00010.pin_pickups),
    path("payouts/archive", benchmark_test_00011.archive_payouts),
    path(route="warranties/close", view=benchmark_test_00012.CloseWarranties.as_view(), name="warranties-close"),
    path(route="products/estimate/<path:path_param>", view=benchmark_test_00013.EstimateProducts.as_view(), name="products-estimate"),
    path(route="prices/cancel", view=benchmark_test_00014.CancelPrices.as_view(), name="prices-cancel"),
    path(route="deposits/update", view=benchmark_test_00015.UpdateDeposits.as_view(), name="deposits-update"),
    path("programs/lock", benchmark_test_00016.lock_programs),
    re_path(r"^tasks/assign$", assign_tasks),
    path("loans/", include([path("duplicate", benchmark_test_00018.duplicate_loans)])),
    path("shifts/", include([path("activate", benchmark_test_00019.activate_shifts)])),
    path("balances/", include([path("plan/<path:path_param>", benchmark_test_00020.plan_balances)])),
    path(route="campaigns/transfer", view=benchmark_test_00021.TransferCampaigns.as_view(), name="campaigns-transfer"),
    path("reviews/", include([path("duplicate", benchmark_test_00022.duplicate_reviews)])),
    path("balances/", include([path("approve", benchmark_test_00023.approve_balances)])),
    path(route="warranties/resume", view=benchmark_test_00024.ResumeWarranties.as_view(), name="warranties-resume"),
    path("teams/", include([path("tally", benchmark_test_00025.tally_teams)])),
    path("vehicles/update", benchmark_test_00026.update_vehicles),
    path("reviews/close", benchmark_test_00027.close_reviews),
    path("pickups/rate", benchmark_test_00028.rate_pickups),
    path("devices/transfer", benchmark_test_00029.transfer_devices),
    re_path(r"^warehouses/activate$", activate_warehouses),
    path(route="reviews/plan", view=benchmark_test_00031.PlanReviews.as_view(), name="reviews-plan"),
    path("refunds/show", benchmark_test_00032.show_refunds),
    path(route="visits/merge/<path:path_param>", view=benchmark_test_00034.MergeVisits.as_view(), name="visits-merge"),
    path("carriers/reconcile", benchmark_test_00035.reconcile_carriers),
    path("wishlists/plan", benchmark_test_00036.plan_wishlists),
    path("surveys/hold", benchmark_test_00037.hold_surveys),
    re_path(r"^subscriptions/activate$", activate_subscriptions),
    re_path(r"^subscriptions/activate/draft$", store_activate_subscriptions),
    path("payouts/finalize", benchmark_test_00039.finalize_payouts),
    path(route="venues/reopen", view=benchmark_test_00040.ReopenVenues.as_view(), name="venues-reopen"),
    path(route="agreements/merge", view=benchmark_test_00041.MergeAgreements.as_view(), name="agreements-merge"),
    path(route="agreements/merge/draft", view=benchmark_test_00041.StoreMergeAgreements.as_view(), name="agreements-merge-draft"),
    path("itineraries/", include([path("rank", benchmark_test_00042.rank_itineraries)])),
    path("transfers/duplicate", benchmark_test_00043.duplicate_transfers),
    path(route="tours/estimate", view=benchmark_test_00045.EstimateTours.as_view(), name="tours-estimate"),
    re_path(r"^products/archive$", archive_products),
    path(route="positions/show", view=benchmark_test_00048.ShowPositions.as_view(), name="positions-show"),
    path(route="loans/hold", view=benchmark_test_00049.HoldLoans.as_view(), name="loans-hold"),
    path("leads/", include([path("unlock", benchmark_test_00050.unlock_leads)])),
    path(route="enrollments/review", view=benchmark_test_00051.ReviewEnrollments.as_view(), name="enrollments-review"),
    path("pledges/list", benchmark_test_00052.list_pledges),
    re_path(r"^deposits/confirm$", confirm_deposits),
    path(route="suppliers/tally", view=benchmark_test_00054.TallySuppliers.as_view(), name="suppliers-tally"),
    path(route="suppliers/tally/draft", view=benchmark_test_00054.StoreTallySuppliers.as_view(), name="suppliers-tally-draft"),
    path("guests/", include([path("reserve", benchmark_test_00055.reserve_guests)])),
    path("donations/reserve", benchmark_test_00056.reserve_donations),
    path("receipts/batch", benchmark_test_00057.batch_receipts),
    path("clinics/", include([path("transfer", benchmark_test_00058.transfer_clinics)])),
    path("clinics/", include([path("transfer/draft", benchmark_test_00058.store_transfer_clinics)])),
    re_path(r"^registrations/unlock$", unlock_registrations),
    path("branches/", include([path("schedule", benchmark_test_00060.schedule_branches)])),
    re_path(r"^itineraries/create$", create_itineraries),
    re_path(r"^bookings/duplicate$", duplicate_bookings),
    path("customers/confirm", benchmark_test_00063.confirm_customers),
    path("transfers/", include([path("review/<path:path_param>", benchmark_test_00064.review_transfers)])),
    re_path(r"^forecasts/update$", update_forecasts),
    path("collections/", include([path("pin", benchmark_test_00067.pin_collections)])),
    path("prices/finalize", benchmark_test_00068.finalize_prices),
    path(route="visits/submit/<path:path_param>", view=benchmark_test_00069.SubmitVisits.as_view(), name="visits-submit"),
    re_path(r"^prescriptions/submit$", submit_prescriptions),
    path("installments/", include([path("pause", benchmark_test_00071.pause_installments)])),
    path("parcels/update", benchmark_test_00072.update_parcels),
    path(route="enrollments/price", view=benchmark_test_00074.PriceEnrollments.as_view(), name="enrollments-price"),
    re_path(r"^portfolios/batch$", batch_portfolios),
    path("trainings/lock", benchmark_test_00077.lock_trainings),
    re_path(r"^drivers/pin$", pin_drivers),
    path("facilities/cancel", benchmark_test_00079.cancel_facilities),
    path("ratings/activate", benchmark_test_00080.activate_ratings),
    path(route="expenses/rank", view=benchmark_test_00081.RankExpenses.as_view(), name="expenses-rank"),
    path("coupons/activate", benchmark_test_00082.activate_coupons),
    path("vehicles/", include([path("cancel", benchmark_test_00084.cancel_vehicles)])),
    re_path(r"^loans/pause$", pause_loans),
    path(route="tickets/publish", view=benchmark_test_00086.PublishTickets.as_view(), name="tickets-publish"),
    path("orders/activate", benchmark_test_00087.activate_orders),
    path("appointments/", include([path("duplicate", benchmark_test_00088.duplicate_appointments)])),
    path("jobs/review", benchmark_test_00090.review_jobs),
    path(route="assets/lock", view=benchmark_test_00091.LockAssets.as_view(), name="assets-lock"),
    re_path(r"^rosters/pause$", pause_rosters),
    re_path(r"^rentals/confirm$", confirm_rentals),
    path(route="trips/extend", view=benchmark_test_00095.ExtendTrips.as_view(), name="trips-extend"),
    path(route="registrations/create", view=benchmark_test_00096.CreateRegistrations.as_view(), name="registrations-create"),
    path("addresses/assign", benchmark_test_00097.assign_addresses),
    path("refunds/", include([path("list", benchmark_test_00099.list_refunds)])),
    path("positions/", include([path("archive", benchmark_test_00100.archive_positions)])),
    path("suppliers/close", benchmark_test_00101.close_suppliers),
    path(route="drivers/track", view=benchmark_test_00102.TrackDrivers.as_view(), name="drivers-track"),
    re_path(r"^dispatches/publish$", publish_dispatches),
    path("milestones/rank", benchmark_test_00105.rank_milestones),
    path("warranties/notify", benchmark_test_00106.notify_warranties),
    path("leases/archive", benchmark_test_00107.archive_leases),
    path(route="pledges/pause", view=benchmark_test_00108.PausePledges.as_view(), name="pledges-pause"),
    path("visits/pause", benchmark_test_00109.pause_visits),
    path("rosters/close", benchmark_test_00110.close_rosters),
    path(route="contacts/reopen", view=benchmark_test_00111.ReopenContacts.as_view(), name="contacts-reopen"),
    path("balances/archive", benchmark_test_00112.archive_balances),
    path(route="refunds/split", view=benchmark_test_00113.SplitRefunds.as_view(), name="refunds-split"),
    path("tickets/archive", benchmark_test_00114.archive_tickets),
    path("payouts/", include([path("estimate", benchmark_test_00115.estimate_payouts)])),
    path("departments/approve", benchmark_test_00116.approve_departments),
    path(route="forecasts/split", view=benchmark_test_00119.SplitForecasts.as_view(), name="forecasts-split"),
    re_path(r"^leases/close$", close_leases),
    path("courses/reopen", benchmark_test_00121.reopen_courses),
    re_path(r"^stores/create$", create_stores),
    path("memberships/assign", benchmark_test_00124.assign_memberships),
    path("ratings/", include([path("estimate", benchmark_test_00125.estimate_ratings)])),
    path("batches/estimate", benchmark_test_00126.estimate_batches),
    path("balances/", include([path("review", benchmark_test_00127.review_balances)])),
    path("channels/", include([path("approve", benchmark_test_00128.approve_channels)])),
    path("carriers/suspend", benchmark_test_00129.suspend_carriers),
    path("warranties/", include([path("price", benchmark_test_00130.price_warranties)])),
    path(route="packages/review", view=benchmark_test_00132.ReviewPackages.as_view(), name="packages-review"),
    path(route="workorders/detail", view=benchmark_test_00133.DetailWorkorders.as_view(), name="workorders-detail"),
    path("menus/confirm", benchmark_test_00135.confirm_menus),
    re_path(r"^vehicles/reassign$", reassign_vehicles),
    path("courses/", include([path("activate", benchmark_test_00137.activate_courses)])),
    path(route="courses/notify", view=benchmark_test_00138.NotifyCourses.as_view(), name="courses-notify"),
    path("shifts/", include([path("prioritize", benchmark_test_00139.prioritize_shifts)])),
    path("collections/confirm", benchmark_test_00140.confirm_collections),
    path("pledges/", include([path("batch", benchmark_test_00142.batch_pledges)])),
    re_path(r"^donations/submit$", submit_donations),
    re_path(r"^dispatches/reconcile$", reconcile_dispatches),
    path(route="products/rank", view=benchmark_test_00145.RankProducts.as_view(), name="products-rank"),
    path("addresses/", include([path("reconcile", benchmark_test_00146.reconcile_addresses)])),
    path("parcels/", include([path("unlock", benchmark_test_00147.unlock_parcels)])),
    path("trainings/review", benchmark_test_00148.review_trainings),
    path("inspections/", include([path("settle", benchmark_test_00149.settle_inspections)])),
    path("accounts/unlock", benchmark_test_00150.unlock_accounts),
    path("warranties/confirm", benchmark_test_00151.confirm_warranties),
    path(route="tasks/archive", view=benchmark_test_00152.ArchiveTasks.as_view(), name="tasks-archive"),
    path("units/", include([path("resume", benchmark_test_00153.resume_units)])),
    path("units/", include([path("resume/draft", benchmark_test_00153.store_resume_units)])),
    path(route="shipments/lock", view=benchmark_test_00156.LockShipments.as_view(), name="shipments-lock"),
    path("carriers/", include([path("price", benchmark_test_00158.price_carriers)])),
    re_path(r"^plans/activate$", activate_plans),
    path("vendors/tally", benchmark_test_00162.tally_vendors),
    path("guests/", include([path("create", benchmark_test_00164.create_guests)])),
    path("guests/", include([path("create/draft", benchmark_test_00164.store_create_guests)])),
    path("listings/", include([path("confirm", benchmark_test_00165.confirm_listings)])),
    path(route="vehicles/resume", view=benchmark_test_00167.ResumeVehicles.as_view(), name="vehicles-resume"),
    path("drivers/reopen", benchmark_test_00168.reopen_drivers),
    re_path(r"^payouts/show$", show_payouts),
    re_path(r"^coupons/restore$", restore_coupons),
    path(route="projects/publish", view=benchmark_test_00174.PublishProjects.as_view(), name="projects-publish"),
    path("channels/track", benchmark_test_00175.track_channels),
    path("departments/plan", benchmark_test_00176.plan_departments),
    path("courses/submit/<path:path_param>", benchmark_test_00177.submit_courses),
    path("ratings/reassign", benchmark_test_00178.reassign_ratings),
    path("budgets/", include([path("close", benchmark_test_00179.close_budgets)])),
    path("patients/", include([path("summarize", benchmark_test_00180.summarize_patients)])),
    path("kits/assign", benchmark_test_00182.assign_kits),
    path("contacts/", include([path("pin", benchmark_test_00183.pin_contacts)])),
    path("batches/", include([path("finalize", benchmark_test_00184.finalize_batches)])),
    path("assets/publish", benchmark_test_00185.publish_assets),
    path("portfolios/", include([path("finalize", benchmark_test_00186.finalize_portfolios)])),
    path("portfolios/", include([path("finalize/draft", benchmark_test_00186.store_finalize_portfolios)])),
    path(route="units/pause", view=benchmark_test_00187.PauseUnits.as_view(), name="units-pause"),
    path("allocations/reschedule", benchmark_test_00190.reschedule_allocations),
    re_path(r"^tasks/rank$", rank_tasks),
    path("patients/", include([path("restore", benchmark_test_00192.restore_patients)])),
    path("reservations/tally", benchmark_test_00193.tally_reservations),
    re_path(r"^itineraries/summarize$", summarize_itineraries),
    path("milestones/pause", benchmark_test_00195.pause_milestones),
    path(route="channels/resume", view=benchmark_test_00196.ResumeChannels.as_view(), name="channels-resume"),
    path("articles/plan", benchmark_test_00197.plan_articles),
    path(route="forecasts/batch", view=benchmark_test_00198.BatchForecasts.as_view(), name="forecasts-batch"),
    re_path(r"^locations/resume$", resume_locations),
    path("balances/", include([path("confirm", benchmark_test_00200.confirm_balances)])),
    re_path(r"^itineraries/plan$", plan_itineraries),
    re_path(r"^drivers/update$", update_drivers),
    path("patients/", include([path("archive", benchmark_test_00203.archive_patients)])),
    path(route="claims/track/<path:path_param>", view=benchmark_test_00204.TrackClaims.as_view(), name="claims-track"),
    path("donations/", include([path("create", benchmark_test_00205.create_donations)])),
    re_path(r"^categories/assign$", assign_categories),
    re_path(r"^warranties/schedule$", schedule_warranties),
    re_path(r"^carriers/finalize$", finalize_carriers),
    path(route="packages/detail", view=benchmark_test_00209.DetailPackages.as_view(), name="packages-detail"),
    path("subscriptions/", include([path("restore", benchmark_test_00210.restore_subscriptions)])),
    path("subscriptions/", include([path("restore/draft", benchmark_test_00210.store_restore_subscriptions)])),
    path(route="returns/restore", view=benchmark_test_00211.RestoreReturns.as_view(), name="returns-restore"),
    re_path(r"^warehouses/reconcile$", reconcile_warehouses),
    path("invoices/", include([path("prioritize", benchmark_test_00213.prioritize_invoices)])),
    path("categories/", include([path("restore", benchmark_test_00214.restore_categories)])),
    path("contacts/update", benchmark_test_00216.update_contacts),
    re_path(r"^tenants/notify$", notify_tenants),
    re_path(r"^prescriptions/prioritize$", prioritize_prescriptions),
    re_path(r"^campaigns/rank$", rank_campaigns),
    path(route="warranties/restore", view=benchmark_test_00222.RestoreWarranties.as_view(), name="warranties-restore"),
    path("stores/", include([path("suspend", benchmark_test_00223.suspend_stores)])),
    path("rosters/assign", benchmark_test_00224.assign_rosters),
    path("addresses/", include([path("split", benchmark_test_00227.split_addresses)])),
    path(route="fleets/suspend", view=benchmark_test_00228.SuspendFleets.as_view(), name="fleets-suspend"),
    path("rosters/unlock", benchmark_test_00229.unlock_rosters),
    path(route="inspections/restore", view=benchmark_test_00230.RestoreInspections.as_view(), name="inspections-restore"),
    path("budgets/", include([path("pin", benchmark_test_00232.pin_budgets)])),
    path("listings/", include([path("reassign", benchmark_test_00234.reassign_listings)])),
    path(route="vouchers/review", view=benchmark_test_00235.ReviewVouchers.as_view(), name="vouchers-review"),
    re_path(r"^suppliers/estimate$", estimate_suppliers),
    path("batches/track", benchmark_test_00237.track_batches),
    path("courses/assign", benchmark_test_00238.assign_courses),
    path("courses/assign/draft", benchmark_test_00238.store_assign_courses),
    path(route="locations/submit", view=benchmark_test_00239.SubmitLocations.as_view(), name="locations-submit"),
    path(route="prescriptions/track", view=benchmark_test_00240.TrackPrescriptions.as_view(), name="prescriptions-track"),
    path("vendors/", include([path("detail", benchmark_test_00242.detail_vendors)])),
    re_path(r"^installments/prioritize$", prioritize_installments),
    re_path(r"^clinics/finalize$", finalize_clinics),
    path("grants/", include([path("close", benchmark_test_00247.close_grants)])),
    path(route="stores/confirm", view=benchmark_test_00248.ConfirmStores.as_view(), name="stores-confirm"),
    path(route="clinics/extend", view=benchmark_test_00249.ExtendClinics.as_view(), name="clinics-extend"),
    path("packages/", include([path("confirm", benchmark_test_00250.confirm_packages)])),
    path(route="parcels/confirm", view=benchmark_test_00251.ConfirmParcels.as_view(), name="parcels-confirm"),
    re_path(r"^pickups/restore$", restore_pickups),
    path("packages/duplicate", benchmark_test_00254.duplicate_packages),
    path(route="estimates/reschedule", view=benchmark_test_00255.RescheduleEstimates.as_view(), name="estimates-reschedule"),
    re_path(r"^discounts/duplicate/(?P<path_param>.+)$", duplicate_discounts),
    path("dispatches/batch", benchmark_test_00257.batch_dispatches),
    path("patients/price", benchmark_test_00258.price_patients),
    path(route="accounts/archive", view=benchmark_test_00259.ArchiveAccounts.as_view(), name="accounts-archive"),
    path(route="accounts/archive/draft", view=benchmark_test_00259.StoreArchiveAccounts.as_view(), name="accounts-archive-draft"),
    path(route="leads/archive", view=benchmark_test_00260.ArchiveLeads.as_view(), name="leads-archive"),
    path("surveys/extend", benchmark_test_00261.extend_surveys),
    path("tasks/duplicate", benchmark_test_00263.duplicate_tasks),
    path("forecasts/", include([path("archive", benchmark_test_00264.archive_forecasts)])),
    path("rewards/", include([path("extend", benchmark_test_00265.extend_rewards)])),
    path("drivers/", include([path("price", benchmark_test_00266.price_drivers)])),
    path("periods/", include([path("pin", benchmark_test_00267.pin_periods)])),
    path(route="departments/hold", view=benchmark_test_00268.HoldDepartments.as_view(), name="departments-hold"),
    re_path(r"^warranties/prioritize$", prioritize_warranties),
    re_path(r"^channels/assign$", assign_channels),
    path("surveys/confirm", benchmark_test_00271.confirm_surveys),
    path("installments/publish", benchmark_test_00272.publish_installments),
    path("prescriptions/rate", benchmark_test_00274.rate_prescriptions),
    path(route="vouchers/detail", view=benchmark_test_00275.DetailVouchers.as_view(), name="vouchers-detail"),
    re_path(r"^benefits/approve$", approve_benefits),
    path("benefits/", include([path("duplicate", benchmark_test_00279.duplicate_benefits)])),
    path(route="drivers/batch", view=benchmark_test_00281.BatchDrivers.as_view(), name="drivers-batch"),
    path(route="batches/approve", view=benchmark_test_00282.ApproveBatches.as_view(), name="batches-approve"),
    path("programs/show", benchmark_test_00283.show_programs),
    re_path(r"^facilities/activate$", activate_facilities),
    re_path(r"^facilities/activate/draft$", store_activate_facilities),
    path("carts/", include([path("archive", benchmark_test_00285.archive_carts)])),
    path("quotes/transfer", benchmark_test_00286.transfer_quotes),
    path(route="donations/reconcile", view=benchmark_test_00287.ReconcileDonations.as_view(), name="donations-reconcile"),
    path("appointments/", include([path("update", benchmark_test_00289.update_appointments)])),
    path("appointments/", include([path("update/draft", benchmark_test_00289.store_update_appointments)])),
    path("packages/reopen", benchmark_test_00290.reopen_packages),
    path("terms/", include([path("hold", benchmark_test_00292.hold_terms)])),
    path("shipments/unlock", benchmark_test_00293.unlock_shipments),
    re_path(r"^ratings/cancel$", cancel_ratings),
    path(route="milestones/duplicate", view=benchmark_test_00295.DuplicateMilestones.as_view(), name="milestones-duplicate"),
    path("addresses/", include([path("pause", benchmark_test_00296.pause_addresses)])),
    path("vendors/finalize", benchmark_test_00297.finalize_vendors),
    re_path(r"^jobs/hold$", hold_jobs),
    re_path(r"^categories/schedule$", schedule_categories),
    path("vouchers/suspend", benchmark_test_00300.suspend_vouchers),
    path(route="bookings/reopen/<path:path_param>", view=benchmark_test_00302.ReopenBookings.as_view(), name="bookings-reopen"),
    re_path(r"^refunds/lock$", lock_refunds),
    path("shipments/reschedule", benchmark_test_00306.reschedule_shipments),
    path(route="periods/reopen", view=benchmark_test_00307.ReopenPeriods.as_view(), name="periods-reopen"),
    path("devices/", include([path("summarize", benchmark_test_00308.summarize_devices)])),
    path(route="parcels/suspend", view=benchmark_test_00311.SuspendParcels.as_view(), name="parcels-suspend"),
    path(route="partners/create", view=benchmark_test_00312.CreatePartners.as_view(), name="partners-create"),
    path("orders/reopen", benchmark_test_00313.reopen_orders),
    path("badges/", include([path("review", benchmark_test_00315.review_badges)])),
    path("suppliers/publish", benchmark_test_00316.publish_suppliers),
    path(route="pledges/reopen", view=benchmark_test_00317.ReopenPledges.as_view(), name="pledges-reopen"),
    path("stores/", include([path("reconcile", benchmark_test_00318.reconcile_stores)])),
    re_path(r"^badges/batch$", batch_badges),
    path(route="venues/duplicate", view=benchmark_test_00320.DuplicateVenues.as_view(), name="venues-duplicate"),
    path(route="packages/batch", view=benchmark_test_00321.BatchPackages.as_view(), name="packages-batch"),
    path("carts/detail", benchmark_test_00322.detail_carts),
    path("programs/price", benchmark_test_00323.price_programs),
    re_path(r"^rentals/duplicate$", duplicate_rentals),
    path("fulfillments/cancel", benchmark_test_00325.cancel_fulfillments),
    path("allocations/create", benchmark_test_00326.create_allocations),
    path(route="articles/lock", view=benchmark_test_00327.LockArticles.as_view(), name="articles-lock"),
    path("events/confirm", benchmark_test_00328.confirm_events),
    path("coupons/detail", benchmark_test_00329.detail_coupons),
    path("agreements/", include([path("estimate", benchmark_test_00330.estimate_agreements)])),
    path("agreements/", include([path("estimate/draft", benchmark_test_00330.store_estimate_agreements)])),
    path("guests/notify", benchmark_test_00331.notify_guests),
    path(route="wishlists/list", view=benchmark_test_00332.ListWishlists.as_view(), name="wishlists-list"),
    path(route="products/approve", view=benchmark_test_00333.ApproveProducts.as_view(), name="products-approve"),
    path(route="plans/prioritize", view=benchmark_test_00335.PrioritizePlans.as_view(), name="plans-prioritize"),
    path("clinics/activate", benchmark_test_00337.activate_clinics),
    path("customers/", include([path("publish", benchmark_test_00338.publish_customers)])),
    path("jobs/", include([path("restore", benchmark_test_00339.restore_jobs)])),
    path("agreements/pin", benchmark_test_00341.pin_agreements),
    path("parcels/reopen", benchmark_test_00342.reopen_parcels),
    path("rosters/finalize", benchmark_test_00343.finalize_rosters),
    re_path(r"^guests/resume$", resume_guests),
    path(route="leases/duplicate", view=benchmark_test_00345.DuplicateLeases.as_view(), name="leases-duplicate"),
    path(route="leases/duplicate/draft", view=benchmark_test_00345.StoreDuplicateLeases.as_view(), name="leases-duplicate-draft"),
    path(route="workorders/split", view=benchmark_test_00346.SplitWorkorders.as_view(), name="workorders-split"),
    path("suppliers/track", benchmark_test_00347.track_suppliers),
    path("collections/", include([path("reopen", benchmark_test_00348.reopen_collections)])),
    path("branches/", include([path("reconcile", benchmark_test_00349.reconcile_branches)])),
    path("leases/schedule", benchmark_test_00350.schedule_leases),
    path("carriers/pause", benchmark_test_00352.pause_carriers),
    path("receipts/", include([path("reopen", benchmark_test_00353.reopen_receipts)])),
    path("fulfillments/", include([path("pause", benchmark_test_00354.pause_fulfillments)])),
    path(route="vendors/pause", view=benchmark_test_00355.PauseVendors.as_view(), name="vendors-pause"),
    path("portfolios/archive", benchmark_test_00357.archive_portfolios),
    path("lessons/", include([path("reassign", benchmark_test_00358.reassign_lessons)])),
    path("payouts/close", benchmark_test_00359.close_payouts),
    path("purchases/suspend", benchmark_test_00361.suspend_purchases),
    re_path(r"^patients/batch$", batch_patients),
    path("categories/price", benchmark_test_00363.price_categories),
    path("payouts/", include([path("settle", benchmark_test_00364.settle_payouts)])),
    path(route="addresses/transfer", view=benchmark_test_00365.TransferAddresses.as_view(), name="addresses-transfer"),
    path("portfolios/detail", benchmark_test_00366.detail_portfolios),
    re_path(r"^devices/approve$", approve_devices),
    re_path(r"^reservations/reassign$", reassign_reservations),
    re_path(r"^bids/unlock$", unlock_bids),
    path(route="reviews/confirm", view=benchmark_test_00371.ConfirmReviews.as_view(), name="reviews-confirm"),
    path("proposals/settle", benchmark_test_00372.settle_proposals),
    path(route="tasks/tally", view=benchmark_test_00373.TallyTasks.as_view(), name="tasks-tally"),
    re_path(r"^departments/detail$", detail_departments),
    path("portfolios/", include([path("split", benchmark_test_00375.split_portfolios)])),
    path("bookings/", include([path("reconcile", benchmark_test_00376.reconcile_bookings)])),
    path("bookings/", include([path("reconcile/draft", benchmark_test_00376.store_reconcile_bookings)])),
    re_path(r"^stores/activate$", activate_stores),
    path("accounts/", include([path("resume", benchmark_test_00378.resume_accounts)])),
    path("customers/suspend", benchmark_test_00379.suspend_customers),
    path(route="promotions/reserve", view=benchmark_test_00380.ReservePromotions.as_view(), name="promotions-reserve"),
    path("articles/", include([path("archive", benchmark_test_00381.archive_articles)])),
    path("ratings/rank", benchmark_test_00382.rank_ratings),
    path("fulfillments/", include([path("archive", benchmark_test_00383.archive_fulfillments)])),
    re_path(r"^workorders/suspend$", suspend_workorders),
    path("trips/close", benchmark_test_00385.close_trips),
    path("fleets/price", benchmark_test_00386.price_fleets),
    path("categories/close", benchmark_test_00387.close_categories),
    path(route="grants/prioritize", view=benchmark_test_00388.PrioritizeGrants.as_view(), name="grants-prioritize"),
    path("credits/submit", benchmark_test_00389.submit_credits),
    path("contracts/", include([path("lock", benchmark_test_00390.lock_contracts)])),
    path("subscriptions/hold", benchmark_test_00391.hold_subscriptions),
    path(route="teams/activate", view=benchmark_test_00392.ActivateTeams.as_view(), name="teams-activate"),
    re_path(r"^workorders/assign$", assign_workorders),
    path(route="periods/list", view=benchmark_test_00394.ListPeriods.as_view(), name="periods-list"),
    re_path(r"^products/extend$", extend_products),
    re_path(r"^workorders/extend$", extend_workorders),
    path("units/confirm", benchmark_test_00397.confirm_units),
    path("jobs/close", benchmark_test_00398.close_jobs),
    re_path(r"^receipts/duplicate$", duplicate_receipts),
    path("positions/", include([path("duplicate", benchmark_test_00401.duplicate_positions)])),
    re_path(r"^forecasts/approve$", approve_forecasts),
    path(route="vehicles/unlock", view=benchmark_test_00403.UnlockVehicles.as_view(), name="vehicles-unlock"),
    path("registrations/", include([path("archive", benchmark_test_00404.archive_registrations)])),
    path("milestones/close", benchmark_test_00405.close_milestones),
    path("milestones/close/draft", benchmark_test_00405.store_close_milestones),
    re_path(r"^segments/estimate$", estimate_segments),
    path("kits/unlock", benchmark_test_00407.unlock_kits),
    path("warranties/", include([path("extend", benchmark_test_00408.extend_warranties)])),
    path("purchases/reopen", benchmark_test_00410.reopen_purchases),
    path("events/submit", benchmark_test_00411.submit_events),
    path("milestones/batch", benchmark_test_00412.batch_milestones),
    re_path(r"^leases/rank$", rank_leases),
    re_path(r"^teams/extend$", extend_teams),
    re_path(r"^locations/merge$", merge_locations),
    path(route="terms/update", view=benchmark_test_00418.UpdateTerms.as_view(), name="terms-update"),
    path("portfolios/reserve", benchmark_test_00419.reserve_portfolios),
    path("portfolios/reserve/draft", benchmark_test_00419.store_reserve_portfolios),
    path(route="kits/extend", view=benchmark_test_00420.ExtendKits.as_view(), name="kits-extend"),
    path(route="kits/extend/draft", view=benchmark_test_00420.StoreExtendKits.as_view(), name="kits-extend-draft"),
    path(route="contracts/summarize", view=benchmark_test_00421.SummarizeContracts.as_view(), name="contracts-summarize"),
    re_path(r"^locations/activate$", activate_locations),
    path("bids/reassign", benchmark_test_00423.reassign_bids),
    path("fulfillments/", include([path("review/<path:path_param>", benchmark_test_00424.review_fulfillments)])),
    path("claims/pause", benchmark_test_00425.pause_claims),
    path(route="quotes/detail", view=benchmark_test_00426.DetailQuotes.as_view(), name="quotes-detail"),
    path(route="lessons/finalize/<path:path_param>", view=benchmark_test_00427.FinalizeLessons.as_view(), name="lessons-finalize"),
    path("channels/", include([path("duplicate", benchmark_test_00428.duplicate_channels)])),
    re_path(r"^periods/tally$", tally_periods),
    re_path(r"^venues/notify$", notify_venues),
    path("memberships/", include([path("show", benchmark_test_00431.show_memberships)])),
    re_path(r"^teams/archive$", archive_teams),
    re_path(r"^rewards/transfer$", transfer_rewards),
    path("tickets/hold", benchmark_test_00434.hold_tickets),
    path("channels/", include([path("archive", benchmark_test_00435.archive_channels)])),
    path("payments/restore", benchmark_test_00438.restore_payments),
    path(route="venues/pause", view=benchmark_test_00439.PauseVenues.as_view(), name="venues-pause"),
    path("terms/rank", benchmark_test_00440.rank_terms),
    path("contacts/", include([path("merge", benchmark_test_00441.merge_contacts)])),
    path(route="products/pause", view=benchmark_test_00442.PauseProducts.as_view(), name="products-pause"),
    path("carts/plan", benchmark_test_00443.plan_carts),
    path("receipts/", include([path("approve", benchmark_test_00444.approve_receipts)])),
    path("receipts/", include([path("approve/draft", benchmark_test_00444.store_approve_receipts)])),
    re_path(r"^terms/review$", review_terms),
    path("portfolios/show", benchmark_test_00447.show_portfolios),
    path("assets/", include([path("reserve", benchmark_test_00448.reserve_assets)])),
    path("suppliers/confirm", benchmark_test_00449.confirm_suppliers),
    re_path(r"^payments/activate$", activate_payments),
    path("promotions/", include([path("finalize", benchmark_test_00451.finalize_promotions)])),
    path("stores/resume", benchmark_test_00453.resume_stores),
    path("shifts/", include([path("list", benchmark_test_00454.list_shifts)])),
    path("carts/settle", benchmark_test_00455.settle_carts),
    re_path(r"^benefits/reopen$", reopen_benefits),
    path("deliveries/", include([path("merge", benchmark_test_00457.merge_deliveries)])),
    path("assets/", include([path("close", benchmark_test_00458.close_assets)])),
    path("accounts/suspend", benchmark_test_00459.suspend_accounts),
    path("batches/close", benchmark_test_00460.close_batches),
    path("carriers/activate", benchmark_test_00461.activate_carriers),
    path("bookings/prioritize", benchmark_test_00462.prioritize_bookings),
    path(route="segments/update", view=benchmark_test_00463.UpdateSegments.as_view(), name="segments-update"),
    path("budgets/", include([path("rate", benchmark_test_00464.rate_budgets)])),
    path("donations/", include([path("summarize", benchmark_test_00465.summarize_donations)])),
    path("lessons/", include([path("extend", benchmark_test_00466.extend_lessons)])),
    path("tasks/", include([path("review", benchmark_test_00467.review_tasks)])),
    path(route="products/settle", view=benchmark_test_00468.SettleProducts.as_view(), name="products-settle"),
    path(route="products/settle/draft", view=benchmark_test_00468.StoreSettleProducts.as_view(), name="products-settle-draft"),
    re_path(r"^portfolios/list$", list_portfolios),
    path("visits/", include([path("resume", benchmark_test_00470.resume_visits)])),
    path("terms/", include([path("close", benchmark_test_00471.close_terms)])),
    path("courses/pin", benchmark_test_00472.pin_courses),
    path("rentals/", include([path("detail", benchmark_test_00473.detail_rentals)])),
    path("promotions/publish", benchmark_test_00474.publish_promotions),
    path(route="departments/track", view=benchmark_test_00475.TrackDepartments.as_view(), name="departments-track"),
    path("rentals/", include([path("prioritize", benchmark_test_00476.prioritize_rentals)])),
    re_path(r"^surveys/summarize$", summarize_surveys),
    path("estimates/", include([path("restore", benchmark_test_00478.restore_estimates)])),
    path("customers/batch", benchmark_test_00479.batch_customers),
    path("coupons/approve", benchmark_test_00480.approve_coupons),
    re_path(r"^enrollments/rate$", rate_enrollments),
    path(route="suppliers/lock", view=benchmark_test_00484.LockSuppliers.as_view(), name="suppliers-lock"),
    re_path(r"^bids/reserve$", reserve_bids),
    path("donations/approve", benchmark_test_00486.approve_donations),
    path("stores/cancel", benchmark_test_00487.cancel_stores),
    path("programs/", include([path("tally", benchmark_test_00489.tally_programs)])),
    path("bookings/", include([path("hold", benchmark_test_00490.hold_bookings)])),
    path("tours/", include([path("update", benchmark_test_00491.update_tours)])),
    path("suppliers/reconcile", benchmark_test_00492.reconcile_suppliers),
    path(route="agreements/prioritize", view=benchmark_test_00493.PrioritizeAgreements.as_view(), name="agreements-prioritize"),
    path("reservations/create", benchmark_test_00494.create_reservations),
    path(route="lots/tally", view=benchmark_test_00495.TallyLots.as_view(), name="lots-tally"),
    re_path(r"^dispatches/transfer$", transfer_dispatches),
    path("customers/", include([path("list", benchmark_test_00497.list_customers)])),
    path("vehicles/confirm", benchmark_test_00498.confirm_vehicles),
    path("tours/", include([path("split", benchmark_test_00499.split_tours)])),
    re_path(r"^menus/tally$", tally_menus),
    path(route="carriers/plan", view=benchmark_test_00501.PlanCarriers.as_view(), name="carriers-plan"),
    path(route="workorders/plan", view=benchmark_test_00502.PlanWorkorders.as_view(), name="workorders-plan"),
    re_path(r"^visits/assign$", assign_visits),
    path("purchases/", include([path("archive", benchmark_test_00504.archive_purchases)])),
    path("purchases/", include([path("price", benchmark_test_00505.price_purchases)])),
    path("suppliers/batch", benchmark_test_00507.batch_suppliers),
    path("suppliers/batch/draft", benchmark_test_00507.store_batch_suppliers),
    path(route="rentals/reopen", view=benchmark_test_00508.ReopenRentals.as_view(), name="rentals-reopen"),
    path(route="guests/prioritize", view=benchmark_test_00510.PrioritizeGuests.as_view(), name="guests-prioritize"),
    path("vouchers/", include([path("activate", benchmark_test_00511.activate_vouchers)])),
    path("pledges/unlock", benchmark_test_00512.unlock_pledges),
    path("forecasts/", include([path("lock", benchmark_test_00513.lock_forecasts)])),
    path("carriers/restore", benchmark_test_00514.restore_carriers),
    path("carriers/restore/draft", benchmark_test_00514.store_restore_carriers),
    re_path(r"^registrations/schedule$", schedule_registrations),
    path("donations/activate", benchmark_test_00517.activate_donations),
    path(route="rentals/reschedule", view=benchmark_test_00518.RescheduleRentals.as_view(), name="rentals-reschedule"),
    path("trainings/pin", benchmark_test_00519.pin_trainings),
    path("budgets/estimate", benchmark_test_00520.estimate_budgets),
    path(route="accounts/update", view=benchmark_test_00521.UpdateAccounts.as_view(), name="accounts-update"),
    re_path(r"^pledges/split$", split_pledges),
    re_path(r"^menus/reconcile$", reconcile_menus),
    path("clinics/", include([path("estimate", benchmark_test_00525.estimate_clinics)])),
    path("claims/", include([path("tally", benchmark_test_00527.tally_claims)])),
    path("", include("testcode.benchmark_test_00006")),
    path("", include("testcode.benchmark_test_00007")),
    path("", include("testcode.benchmark_test_00033")),
    path("", include("testcode.benchmark_test_00044")),
    path("", include("testcode.benchmark_test_00046")),
    path("", include("testcode.benchmark_test_00065")),
    path("", include("testcode.benchmark_test_00073")),
    path("", include("testcode.benchmark_test_00076")),
    path("", include("testcode.benchmark_test_00083")),
    path("", include("testcode.benchmark_test_00089")),
    path("", include("testcode.benchmark_test_00092")),
    path("", include("testcode.benchmark_test_00098")),
    path("", include("testcode.benchmark_test_00103")),
    path("", include("testcode.benchmark_test_00117")),
    path("", include("testcode.benchmark_test_00118")),
    path("", include("testcode.benchmark_test_00122")),
    path("", include("testcode.benchmark_test_00131")),
    path("", include("testcode.benchmark_test_00134")),
    path("", include("testcode.benchmark_test_00141")),
    path("", include("testcode.benchmark_test_00154")),
    path("", include("testcode.benchmark_test_00155")),
    path("", include("testcode.benchmark_test_00157")),
    path("", include("testcode.benchmark_test_00160")),
    path("", include("testcode.benchmark_test_00161")),
    path("", include("testcode.benchmark_test_00163")),
    path("", include("testcode.benchmark_test_00166")),
    path("", include("testcode.benchmark_test_00169")),
    path("", include("testcode.benchmark_test_00171")),
    path("", include("testcode.benchmark_test_00173")),
    path("", include("testcode.benchmark_test_00181")),
    path("", include("testcode.benchmark_test_00188")),
    path("", include("testcode.benchmark_test_00189")),
    path("", include("testcode.benchmark_test_00215")),
    path("", include("testcode.benchmark_test_00218")),
    path("", include("testcode.benchmark_test_00221")),
    path("", include("testcode.benchmark_test_00225")),
    path("", include("testcode.benchmark_test_00226")),
    path("", include("testcode.benchmark_test_00231")),
    path("", include("testcode.benchmark_test_00233")),
    path("", include("testcode.benchmark_test_00241")),
    path("", include("testcode.benchmark_test_00243")),
    path("", include("testcode.benchmark_test_00244")),
    path("", include("testcode.benchmark_test_00252")),
    path("", include("testcode.benchmark_test_00262")),
    path("", include("testcode.benchmark_test_00273")),
    path("", include("testcode.benchmark_test_00276")),
    path("", include("testcode.benchmark_test_00278")),
    path("", include("testcode.benchmark_test_00280")),
    path("", include("testcode.benchmark_test_00288")),
    path("", include("testcode.benchmark_test_00291")),
    path("", include("testcode.benchmark_test_00301")),
    path("", include("testcode.benchmark_test_00303")),
    path("", include("testcode.benchmark_test_00304")),
    path("", include("testcode.benchmark_test_00309")),
    path("", include("testcode.benchmark_test_00310")),
    path("", include("testcode.benchmark_test_00314")),
    path("", include("testcode.benchmark_test_00334")),
    path("", include("testcode.benchmark_test_00336")),
    path("", include("testcode.benchmark_test_00340")),
    path("", include("testcode.benchmark_test_00351")),
    path("", include("testcode.benchmark_test_00356")),
    path("", include("testcode.benchmark_test_00360")),
    path("", include("testcode.benchmark_test_00368")),
    path("", include("testcode.benchmark_test_00400")),
    path("", include("testcode.benchmark_test_00409")),
    path("", include("testcode.benchmark_test_00413")),
    path("", include("testcode.benchmark_test_00414")),
    path("", include("testcode.benchmark_test_00436")),
    path("", include("testcode.benchmark_test_00437")),
    path("", include("testcode.benchmark_test_00446")),
    path("", include("testcode.benchmark_test_00452")),
    path("", include("testcode.benchmark_test_00481")),
    path("", include("testcode.benchmark_test_00483")),
    path("", include("testcode.benchmark_test_00488")),
    path("", include("testcode.benchmark_test_00506")),
    path("", include("testcode.benchmark_test_00509")),
    path("", include("testcode.benchmark_test_00515")),
    path("", include("testcode.benchmark_test_00523")),
    path("", include("testcode.benchmark_test_00526")),
    path("", include("testcode.benchmark_test_00528")),
]
