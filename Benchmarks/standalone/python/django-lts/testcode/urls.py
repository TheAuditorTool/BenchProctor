from django.urls import include, path, re_path

from . import benchmark_test_00002
from . import benchmark_test_00003
from . import benchmark_test_00005
from . import benchmark_test_00006
from . import benchmark_test_00008
from . import benchmark_test_00010
from . import benchmark_test_00014
from . import benchmark_test_00019
from . import benchmark_test_00020
from . import benchmark_test_00023
from . import benchmark_test_00024
from . import benchmark_test_00025
from . import benchmark_test_00028
from . import benchmark_test_00029
from . import benchmark_test_00030
from . import benchmark_test_00032
from . import benchmark_test_00033
from . import benchmark_test_00034
from . import benchmark_test_00037
from . import benchmark_test_00038
from . import benchmark_test_00041
from . import benchmark_test_00042
from . import benchmark_test_00044
from . import benchmark_test_00048
from . import benchmark_test_00049
from . import benchmark_test_00053
from . import benchmark_test_00054
from . import benchmark_test_00056
from . import benchmark_test_00058
from . import benchmark_test_00059
from . import benchmark_test_00060
from . import benchmark_test_00061
from . import benchmark_test_00062
from . import benchmark_test_00063
from . import benchmark_test_00066
from . import benchmark_test_00070
from . import benchmark_test_00072
from . import benchmark_test_00075
from . import benchmark_test_00077
from . import benchmark_test_00078
from . import benchmark_test_00083
from . import benchmark_test_00084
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
from . import benchmark_test_00103
from . import benchmark_test_00104
from . import benchmark_test_00106
from . import benchmark_test_00107
from . import benchmark_test_00108
from . import benchmark_test_00109
from . import benchmark_test_00112
from . import benchmark_test_00115
from . import benchmark_test_00116
from . import benchmark_test_00118
from . import benchmark_test_00119
from . import benchmark_test_00123
from . import benchmark_test_00124
from . import benchmark_test_00126
from . import benchmark_test_00127
from . import benchmark_test_00128
from . import benchmark_test_00129
from . import benchmark_test_00130
from . import benchmark_test_00131
from . import benchmark_test_00132
from . import benchmark_test_00134
from . import benchmark_test_00135
from . import benchmark_test_00136
from . import benchmark_test_00137
from . import benchmark_test_00141
from . import benchmark_test_00142
from . import benchmark_test_00143
from . import benchmark_test_00144
from . import benchmark_test_00146
from . import benchmark_test_00152
from . import benchmark_test_00153
from . import benchmark_test_00155
from . import benchmark_test_00157
from . import benchmark_test_00158
from . import benchmark_test_00159
from . import benchmark_test_00160
from . import benchmark_test_00163
from . import benchmark_test_00164
from . import benchmark_test_00165
from . import benchmark_test_00166
from . import benchmark_test_00168
from . import benchmark_test_00171
from . import benchmark_test_00172
from . import benchmark_test_00173
from . import benchmark_test_00174
from . import benchmark_test_00176
from . import benchmark_test_00177
from . import benchmark_test_00178
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00184
from . import benchmark_test_00185
from . import benchmark_test_00186
from . import benchmark_test_00189
from . import benchmark_test_00191
from . import benchmark_test_00193
from . import benchmark_test_00194
from . import benchmark_test_00196
from . import benchmark_test_00197
from . import benchmark_test_00199
from . import benchmark_test_00200
from . import benchmark_test_00201
from . import benchmark_test_00202
from . import benchmark_test_00205
from . import benchmark_test_00211
from . import benchmark_test_00213
from . import benchmark_test_00214
from . import benchmark_test_00215
from . import benchmark_test_00216
from . import benchmark_test_00217
from . import benchmark_test_00218
from . import benchmark_test_00223
from . import benchmark_test_00224
from . import benchmark_test_00225
from . import benchmark_test_00226
from . import benchmark_test_00228
from . import benchmark_test_00229
from . import benchmark_test_00231
from . import benchmark_test_00232
from . import benchmark_test_00235
from . import benchmark_test_00236
from . import benchmark_test_00237
from . import benchmark_test_00241
from . import benchmark_test_00242
from . import benchmark_test_00243
from . import benchmark_test_00247
from . import benchmark_test_00250
from . import benchmark_test_00251
from . import benchmark_test_00255
from . import benchmark_test_00257
from . import benchmark_test_00259
from . import benchmark_test_00260
from . import benchmark_test_00261
from . import benchmark_test_00262
from . import benchmark_test_00263
from . import benchmark_test_00265
from . import benchmark_test_00266
from . import benchmark_test_00271
from . import benchmark_test_00272
from . import benchmark_test_00277
from . import benchmark_test_00278
from . import benchmark_test_00279
from . import benchmark_test_00280
from . import benchmark_test_00281
from . import benchmark_test_00286
from . import benchmark_test_00288
from . import benchmark_test_00289
from . import benchmark_test_00290
from . import benchmark_test_00293
from . import benchmark_test_00294
from . import benchmark_test_00295
from . import benchmark_test_00298
from . import benchmark_test_00299
from . import benchmark_test_00300
from . import benchmark_test_00301
from . import benchmark_test_00302
from . import benchmark_test_00304
from . import benchmark_test_00313
from . import benchmark_test_00314
from . import benchmark_test_00315
from . import benchmark_test_00317
from . import benchmark_test_00318
from . import benchmark_test_00320
from . import benchmark_test_00321
from . import benchmark_test_00323
from . import benchmark_test_00324
from . import benchmark_test_00325
from . import benchmark_test_00326
from . import benchmark_test_00327
from . import benchmark_test_00328
from . import benchmark_test_00329
from . import benchmark_test_00331
from . import benchmark_test_00332
from . import benchmark_test_00334
from . import benchmark_test_00335
from . import benchmark_test_00336
from . import benchmark_test_00341
from . import benchmark_test_00342
from . import benchmark_test_00343
from . import benchmark_test_00346
from . import benchmark_test_00347
from . import benchmark_test_00351
from . import benchmark_test_00353
from . import benchmark_test_00354
from . import benchmark_test_00355
from . import benchmark_test_00356
from . import benchmark_test_00357
from . import benchmark_test_00358
from . import benchmark_test_00361
from . import benchmark_test_00362
from . import benchmark_test_00363
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00368
from . import benchmark_test_00369
from . import benchmark_test_00370
from . import benchmark_test_00371
from . import benchmark_test_00372
from . import benchmark_test_00373
from . import benchmark_test_00378
from . import benchmark_test_00379
from . import benchmark_test_00380
from . import benchmark_test_00381
from . import benchmark_test_00382
from . import benchmark_test_00383
from . import benchmark_test_00384
from . import benchmark_test_00387
from . import benchmark_test_00388
from . import benchmark_test_00392
from . import benchmark_test_00393
from . import benchmark_test_00394
from . import benchmark_test_00395
from . import benchmark_test_00397
from . import benchmark_test_00398
from . import benchmark_test_00399
from . import benchmark_test_00402
from . import benchmark_test_00403
from . import benchmark_test_00406
from . import benchmark_test_00408
from . import benchmark_test_00409
from . import benchmark_test_00410
from . import benchmark_test_00414
from . import benchmark_test_00415
from . import benchmark_test_00416
from . import benchmark_test_00417
from . import benchmark_test_00418
from . import benchmark_test_00420
from . import benchmark_test_00423
from . import benchmark_test_00425
from . import benchmark_test_00426
from . import benchmark_test_00428
from . import benchmark_test_00429
from . import benchmark_test_00430
from . import benchmark_test_00432
from . import benchmark_test_00434
from . import benchmark_test_00436
from . import benchmark_test_00437
from . import benchmark_test_00440
from . import benchmark_test_00441
from . import benchmark_test_00443
from . import benchmark_test_00445
from . import benchmark_test_00449
from . import benchmark_test_00450
from . import benchmark_test_00451
from . import benchmark_test_00452
from . import benchmark_test_00453
from . import benchmark_test_00454
from . import benchmark_test_00455
from . import benchmark_test_00456
from . import benchmark_test_00457
from . import benchmark_test_00459
from . import benchmark_test_00460
from . import benchmark_test_00461
from . import benchmark_test_00462
from . import benchmark_test_00464
from . import benchmark_test_00467
from . import benchmark_test_00471
from . import benchmark_test_00472
from . import benchmark_test_00475
from . import benchmark_test_00476
from . import benchmark_test_00477
from . import benchmark_test_00478
from . import benchmark_test_00480
from . import benchmark_test_00482
from . import benchmark_test_00483
from . import benchmark_test_00485
from . import benchmark_test_00486
from . import benchmark_test_00490
from . import benchmark_test_00493
from . import benchmark_test_00496
from . import benchmark_test_00498
from . import benchmark_test_00500
from . import benchmark_test_00501
from . import benchmark_test_00502
from . import benchmark_test_00504
from . import benchmark_test_00506
from . import benchmark_test_00508
from . import benchmark_test_00509
from . import benchmark_test_00510
from . import benchmark_test_00511
from . import benchmark_test_00512
from . import benchmark_test_00513
from . import benchmark_test_00515
from . import benchmark_test_00516
from . import benchmark_test_00518
from . import benchmark_test_00520
from . import benchmark_test_00521
from . import benchmark_test_00522
from . import benchmark_test_00523
from . import benchmark_test_00524
from . import benchmark_test_00525
from . import benchmark_test_00526
from . import benchmark_test_00527
from . import benchmark_test_00528
from . import benchmark_test_00531
from . import benchmark_test_00532
from . import benchmark_test_00534
from . import benchmark_test_00535
from . import benchmark_test_00536
from . import benchmark_test_00539
from . import benchmark_test_00542
from . import benchmark_test_00545
from . import benchmark_test_00546
from . import benchmark_test_00547
from . import benchmark_test_00548
from . import benchmark_test_00550
from . import benchmark_test_00551
from . import benchmark_test_00555
from . import benchmark_test_00556
from . import benchmark_test_00558
from . import benchmark_test_00559
from . import benchmark_test_00561
from . import benchmark_test_00564
from . import benchmark_test_00565
from . import benchmark_test_00568
from . import benchmark_test_00569
from . import benchmark_test_00570
from . import benchmark_test_00573
from . import benchmark_test_00574
from . import benchmark_test_00575
from . import benchmark_test_00576
from .benchmark_test_00007 import rate_suppliers
from .benchmark_test_00011 import review_receipts
from .benchmark_test_00013 import batch_plans
from .benchmark_test_00015 import settle_balances
from .benchmark_test_00016 import create_payments
from .benchmark_test_00017 import batch_collections
from .benchmark_test_00021 import detail_leases
from .benchmark_test_00022 import submit_leads
from .benchmark_test_00026 import publish_reviews
from .benchmark_test_00027 import resume_warranties
from .benchmark_test_00035 import split_departments
from .benchmark_test_00040 import reconcile_venues
from .benchmark_test_00045 import close_estimates, store_close_estimates
from .benchmark_test_00046 import duplicate_channels
from .benchmark_test_00057 import update_warranties
from .benchmark_test_00064 import notify_categories
from .benchmark_test_00065 import reserve_rosters
from .benchmark_test_00079 import pin_rentals
from .benchmark_test_00080 import confirm_prescriptions
from .benchmark_test_00086 import confirm_orders
from .benchmark_test_00087 import unlock_plans
from .benchmark_test_00098 import reassign_units
from .benchmark_test_00101 import update_leads
from .benchmark_test_00102 import settle_grants
from .benchmark_test_00105 import schedule_reviews
from .benchmark_test_00114 import activate_leases, store_activate_leases
from .benchmark_test_00120 import unlock_products
from .benchmark_test_00139 import create_stores
from .benchmark_test_00140 import create_forecasts
from .benchmark_test_00145 import lock_tickets
from .benchmark_test_00148 import settle_units
from .benchmark_test_00150 import suspend_kits, store_suspend_kits
from .benchmark_test_00151 import pin_segments
from .benchmark_test_00156 import show_fulfillments
from .benchmark_test_00175 import transfer_bids
from .benchmark_test_00182 import cancel_reviews
from .benchmark_test_00188 import settle_rewards
from .benchmark_test_00190 import rate_reviews
from .benchmark_test_00192 import duplicate_memberships
from .benchmark_test_00198 import approve_payouts
from .benchmark_test_00204 import assign_departments
from .benchmark_test_00209 import transfer_refunds
from .benchmark_test_00210 import merge_badges
from .benchmark_test_00219 import unlock_positions
from .benchmark_test_00220 import show_grants
from .benchmark_test_00221 import reassign_tours
from .benchmark_test_00227 import lock_pickups
from .benchmark_test_00230 import split_tickets
from .benchmark_test_00233 import batch_bookings
from .benchmark_test_00238 import reopen_fleets
from .benchmark_test_00239 import reconcile_donations, store_reconcile_donations
from .benchmark_test_00240 import lock_payments
from .benchmark_test_00244 import restore_channels
from .benchmark_test_00249 import reopen_programs, store_reopen_programs
from .benchmark_test_00252 import approve_estimates
from .benchmark_test_00253 import split_workorders
from .benchmark_test_00258 import create_vehicles
from .benchmark_test_00264 import unlock_kits
from .benchmark_test_00273 import split_milestones
from .benchmark_test_00275 import publish_proposals
from .benchmark_test_00282 import hold_lots
from .benchmark_test_00283 import settle_benefits
from .benchmark_test_00285 import estimate_parcels
from .benchmark_test_00291 import update_loans
from .benchmark_test_00297 import reopen_lessons
from .benchmark_test_00303 import settle_badges
from .benchmark_test_00310 import track_reviews
from .benchmark_test_00316 import cancel_venues
from .benchmark_test_00319 import confirm_tickets
from .benchmark_test_00322 import reserve_orders, store_reserve_orders
from .benchmark_test_00333 import reassign_segments
from .benchmark_test_00337 import hold_transfers
from .benchmark_test_00339 import list_quotes
from .benchmark_test_00340 import update_partners
from .benchmark_test_00344 import track_segments
from .benchmark_test_00352 import tally_prices
from .benchmark_test_00360 import plan_forecasts
from .benchmark_test_00374 import lock_contracts
from .benchmark_test_00377 import hold_loans
from .benchmark_test_00385 import show_installments
from .benchmark_test_00390 import cancel_listings
from .benchmark_test_00391 import tally_deposits
from .benchmark_test_00396 import restore_kits
from .benchmark_test_00400 import show_accounts
from .benchmark_test_00401 import reassign_itineraries
from .benchmark_test_00405 import schedule_packages
from .benchmark_test_00407 import reassign_orders
from .benchmark_test_00411 import update_tickets
from .benchmark_test_00419 import finalize_wishlists
from .benchmark_test_00421 import batch_appointments
from .benchmark_test_00422 import cancel_receipts, store_cancel_receipts
from .benchmark_test_00424 import plan_devices
from .benchmark_test_00427 import reassign_deposits
from .benchmark_test_00431 import reserve_tours
from .benchmark_test_00435 import reopen_claims
from .benchmark_test_00439 import reopen_installments
from .benchmark_test_00442 import batch_credits
from .benchmark_test_00447 import restore_shipments
from .benchmark_test_00448 import transfer_periods
from .benchmark_test_00466 import reconcile_trainings
from .benchmark_test_00469 import resume_expenses
from .benchmark_test_00470 import price_rosters
from .benchmark_test_00473 import list_rentals
from .benchmark_test_00474 import confirm_lessons
from .benchmark_test_00479 import lock_prescriptions
from .benchmark_test_00481 import split_shifts
from .benchmark_test_00484 import list_contracts
from .benchmark_test_00487 import reassign_vouchers
from .benchmark_test_00488 import tally_shipments
from .benchmark_test_00491 import update_dispatches
from .benchmark_test_00492 import resume_programs
from .benchmark_test_00494 import show_leads
from .benchmark_test_00495 import show_claims
from .benchmark_test_00497 import list_timesheets
from .benchmark_test_00507 import suspend_badges
from .benchmark_test_00514 import notify_surveys
from .benchmark_test_00517 import reschedule_drivers
from .benchmark_test_00529 import duplicate_milestones
from .benchmark_test_00533 import pause_vendors
from .benchmark_test_00537 import reassign_coupons
from .benchmark_test_00538 import summarize_receipts
from .benchmark_test_00540 import merge_tasks
from .benchmark_test_00541 import merge_terms
from .benchmark_test_00549 import archive_allocations
from .benchmark_test_00552 import summarize_payments
from .benchmark_test_00554 import archive_products
from .benchmark_test_00560 import track_campaigns
from .benchmark_test_00562 import show_quotes
from .benchmark_test_00563 import restore_allocations
from .benchmark_test_00572 import notify_payouts

urlpatterns = [
    path("customers/transfer", benchmark_test_00002.transfer_customers),
    path("menus/", include([path("rank", benchmark_test_00003.rank_menus)])),
    path(route="trainings/update", view=benchmark_test_00005.UpdateTrainings.as_view(), name="trainings-update"),
    path("claims/assign", benchmark_test_00006.assign_claims),
    re_path(r"^suppliers/rate$", rate_suppliers),
    path("carts/publish", benchmark_test_00008.publish_carts),
    path("patients/pin", benchmark_test_00010.pin_patients),
    re_path(r"^receipts/review$", review_receipts),
    re_path(r"^plans/batch$", batch_plans),
    path("devices/", include([path("create/<path:path_param>", benchmark_test_00014.create_devices)])),
    re_path(r"^balances/settle$", settle_balances),
    re_path(r"^payments/create$", create_payments),
    re_path(r"^collections/batch$", batch_collections),
    path("suppliers/", include([path("track", benchmark_test_00019.track_suppliers)])),
    path("receipts/pause", benchmark_test_00020.pause_receipts),
    re_path(r"^leases/detail$", detail_leases),
    re_path(r"^leads/submit$", submit_leads),
    path("discounts/", include([path("batch", benchmark_test_00023.batch_discounts)])),
    path("workorders/update", benchmark_test_00024.update_workorders),
    path(route="locations/price", view=benchmark_test_00025.PriceLocations.as_view(), name="locations-price"),
    re_path(r"^reviews/publish$", publish_reviews),
    re_path(r"^warranties/resume$", resume_warranties),
    path("credits/reassign", benchmark_test_00028.reassign_credits),
    path("leads/confirm", benchmark_test_00029.confirm_leads),
    path(route="payouts/activate", view=benchmark_test_00030.ActivatePayouts.as_view(), name="payouts-activate"),
    path(route="dispatches/reserve", view=benchmark_test_00032.ReserveDispatches.as_view(), name="dispatches-reserve"),
    path(route="campaigns/update", view=benchmark_test_00033.UpdateCampaigns.as_view(), name="campaigns-update"),
    path("products/settle", benchmark_test_00034.settle_products),
    re_path(r"^departments/split$", split_departments),
    path(route="campaigns/tally/<path:path_param>", view=benchmark_test_00037.TallyCampaigns.as_view(), name="campaigns-tally"),
    path(route="badges/unlock", view=benchmark_test_00038.UnlockBadges.as_view(), name="badges-unlock"),
    re_path(r"^venues/reconcile$", reconcile_venues),
    path("courses/", include([path("publish", benchmark_test_00041.publish_courses)])),
    path("tickets/", include([path("resume", benchmark_test_00042.resume_tickets)])),
    path(route="ratings/restore", view=benchmark_test_00044.RestoreRatings.as_view(), name="ratings-restore"),
    re_path(r"^estimates/close$", close_estimates),
    re_path(r"^estimates/close/draft$", store_close_estimates),
    re_path(r"^channels/duplicate$", duplicate_channels),
    path(route="registrations/finalize", view=benchmark_test_00048.FinalizeRegistrations.as_view(), name="registrations-finalize"),
    path("dispatches/", include([path("settle", benchmark_test_00049.settle_dispatches)])),
    path("teams/", include([path("pin", benchmark_test_00053.pin_teams)])),
    path(route="devices/prioritize", view=benchmark_test_00054.PrioritizeDevices.as_view(), name="devices-prioritize"),
    path("positions/notify", benchmark_test_00056.notify_positions),
    re_path(r"^warranties/update$", update_warranties),
    path(route="warranties/reassign", view=benchmark_test_00058.ReassignWarranties.as_view(), name="warranties-reassign"),
    path("subscriptions/show", benchmark_test_00059.show_subscriptions),
    path("contracts/", include([path("review", benchmark_test_00060.review_contracts)])),
    path("courses/", include([path("reassign", benchmark_test_00061.reassign_courses)])),
    path("allocations/", include([path("schedule", benchmark_test_00062.schedule_allocations)])),
    path(route="trainings/cancel", view=benchmark_test_00063.CancelTrainings.as_view(), name="trainings-cancel"),
    re_path(r"^categories/notify$", notify_categories),
    re_path(r"^rosters/reserve$", reserve_rosters),
    path("vehicles/", include([path("cancel", benchmark_test_00066.cancel_vehicles)])),
    path("loans/", include([path("activate", benchmark_test_00070.activate_loans)])),
    path("surveys/", include([path("activate", benchmark_test_00072.activate_surveys)])),
    path(route="pickups/split", view=benchmark_test_00075.SplitPickups.as_view(), name="pickups-split"),
    path("devices/transfer", benchmark_test_00077.transfer_devices),
    path(route="milestones/submit", view=benchmark_test_00078.SubmitMilestones.as_view(), name="milestones-submit"),
    re_path(r"^rentals/pin$", pin_rentals),
    re_path(r"^prescriptions/confirm$", confirm_prescriptions),
    path("surveys/", include([path("reconcile", benchmark_test_00083.reconcile_surveys)])),
    path("inspections/", include([path("pin", benchmark_test_00084.pin_inspections)])),
    re_path(r"^orders/confirm$", confirm_orders),
    re_path(r"^plans/unlock$", unlock_plans),
    path(route="plans/suspend", view=benchmark_test_00088.SuspendPlans.as_view(), name="plans-suspend"),
    path(route="plans/suspend/draft", view=benchmark_test_00088.StoreSuspendPlans.as_view(), name="plans-suspend-draft"),
    path(route="vouchers/price", view=benchmark_test_00089.PriceVouchers.as_view(), name="vouchers-price"),
    path(route="claims/resume", view=benchmark_test_00090.ResumeClaims.as_view(), name="claims-resume"),
    path(route="registrations/publish", view=benchmark_test_00091.PublishRegistrations.as_view(), name="registrations-publish"),
    path("claims/", include([path("finalize", benchmark_test_00092.finalize_claims)])),
    path("itineraries/resume", benchmark_test_00093.resume_itineraries),
    path("reservations/finalize", benchmark_test_00094.finalize_reservations),
    path("claims/tally", benchmark_test_00095.tally_claims),
    path(route="subscriptions/archive", view=benchmark_test_00096.ArchiveSubscriptions.as_view(), name="subscriptions-archive"),
    path("contacts/notify", benchmark_test_00097.notify_contacts),
    re_path(r"^units/reassign/(?P<path_param>.+)$", reassign_units),
    path("assets/update", benchmark_test_00099.update_assets),
    path("ratings/reopen", benchmark_test_00100.reopen_ratings),
    re_path(r"^leads/update$", update_leads),
    re_path(r"^grants/settle$", settle_grants),
    path("programs/estimate", benchmark_test_00103.estimate_programs),
    path("seasons/", include([path("submit", benchmark_test_00104.submit_seasons)])),
    re_path(r"^reviews/schedule$", schedule_reviews),
    path("lots/", include([path("prioritize", benchmark_test_00106.prioritize_lots)])),
    path("promotions/tally", benchmark_test_00107.tally_promotions),
    path("teams/approve", benchmark_test_00108.approve_teams),
    path("installments/", include([path("activate/<path:path_param>", benchmark_test_00109.activate_installments)])),
    path("facilities/", include([path("plan", benchmark_test_00112.plan_facilities)])),
    re_path(r"^leases/activate$", activate_leases),
    re_path(r"^leases/activate/draft$", store_activate_leases),
    path("balances/activate", benchmark_test_00115.activate_balances),
    path("articles/prioritize", benchmark_test_00116.prioritize_articles),
    path(route="terms/close", view=benchmark_test_00118.CloseTerms.as_view(), name="terms-close"),
    path(route="fulfillments/split", view=benchmark_test_00119.SplitFulfillments.as_view(), name="fulfillments-split"),
    re_path(r"^products/unlock$", unlock_products),
    path("suppliers/list", benchmark_test_00123.list_suppliers),
    path("collections/reconcile", benchmark_test_00124.reconcile_collections),
    path("refunds/summarize", benchmark_test_00126.summarize_refunds),
    path("timesheets/", include([path("create", benchmark_test_00127.create_timesheets)])),
    path("reservations/", include([path("duplicate", benchmark_test_00128.duplicate_reservations)])),
    path("portfolios/", include([path("unlock", benchmark_test_00129.unlock_portfolios)])),
    path("portfolios/summarize", benchmark_test_00130.summarize_portfolios),
    path("agreements/", include([path("review", benchmark_test_00131.review_agreements)])),
    path("rentals/", include([path("create", benchmark_test_00132.create_rentals)])),
    path("venues/", include([path("reopen", benchmark_test_00134.reopen_venues)])),
    path("invoices/", include([path("unlock", benchmark_test_00135.unlock_invoices)])),
    path("transfers/rate", benchmark_test_00136.rate_transfers),
    path(route="refunds/reopen", view=benchmark_test_00137.ReopenRefunds.as_view(), name="refunds-reopen"),
    re_path(r"^stores/create$", create_stores),
    re_path(r"^forecasts/create$", create_forecasts),
    path(route="clinics/price", view=benchmark_test_00141.PriceClinics.as_view(), name="clinics-price"),
    path("terms/schedule", benchmark_test_00142.schedule_terms),
    path("terms/schedule/draft", benchmark_test_00142.store_schedule_terms),
    path("warehouses/lock", benchmark_test_00143.lock_warehouses),
    path(route="addresses/review", view=benchmark_test_00144.ReviewAddresses.as_view(), name="addresses-review"),
    re_path(r"^tickets/lock$", lock_tickets),
    path("invoices/", include([path("price", benchmark_test_00146.price_invoices)])),
    re_path(r"^units/settle$", settle_units),
    re_path(r"^kits/suspend$", suspend_kits),
    re_path(r"^kits/suspend/draft$", store_suspend_kits),
    re_path(r"^segments/pin$", pin_segments),
    path(route="contacts/reassign", view=benchmark_test_00152.ReassignContacts.as_view(), name="contacts-reassign"),
    path(route="categories/settle", view=benchmark_test_00153.SettleCategories.as_view(), name="categories-settle"),
    path("suppliers/", include([path("transfer", benchmark_test_00155.transfer_suppliers)])),
    re_path(r"^fulfillments/show$", show_fulfillments),
    path("seasons/reconcile", benchmark_test_00157.reconcile_seasons),
    path("drivers/", include([path("track", benchmark_test_00158.track_drivers)])),
    path("registrations/", include([path("archive", benchmark_test_00159.archive_registrations)])),
    path("assets/", include([path("create", benchmark_test_00160.create_assets)])),
    path("prices/", include([path("price", benchmark_test_00163.price_prices)])),
    path("credits/", include([path("confirm", benchmark_test_00164.confirm_credits)])),
    path("registrations/price", benchmark_test_00165.price_registrations),
    path("grants/rank", benchmark_test_00166.rank_grants),
    path(route="invoices/pin", view=benchmark_test_00168.PinInvoices.as_view(), name="invoices-pin"),
    path("rentals/pause", benchmark_test_00171.pause_rentals),
    path("donations/pause", benchmark_test_00172.pause_donations),
    path("warranties/", include([path("tally", benchmark_test_00173.tally_warranties)])),
    path(route="itineraries/reopen", view=benchmark_test_00174.ReopenItineraries.as_view(), name="itineraries-reopen"),
    re_path(r"^bids/transfer$", transfer_bids),
    path("drivers/", include([path("transfer", benchmark_test_00176.transfer_drivers)])),
    path("drivers/", include([path("transfer/draft", benchmark_test_00176.store_transfer_drivers)])),
    path(route="milestones/archive", view=benchmark_test_00177.ArchiveMilestones.as_view(), name="milestones-archive"),
    path("carriers/reopen", benchmark_test_00178.reopen_carriers),
    path("prescriptions/", include([path("finalize", benchmark_test_00179.finalize_prescriptions)])),
    path(route="deposits/create", view=benchmark_test_00180.CreateDeposits.as_view(), name="deposits-create"),
    re_path(r"^reviews/cancel$", cancel_reviews),
    path(route="lots/suspend", view=benchmark_test_00184.SuspendLots.as_view(), name="lots-suspend"),
    path("assets/hold", benchmark_test_00185.hold_assets),
    path(route="projects/unlock", view=benchmark_test_00186.UnlockProjects.as_view(), name="projects-unlock"),
    re_path(r"^rewards/settle$", settle_rewards),
    path(route="vouchers/resume", view=benchmark_test_00189.ResumeVouchers.as_view(), name="vouchers-resume"),
    re_path(r"^reviews/rate$", rate_reviews),
    path(route="trainings/merge/<path:path_param>", view=benchmark_test_00191.MergeTrainings.as_view(), name="trainings-merge"),
    re_path(r"^memberships/duplicate$", duplicate_memberships),
    path("allocations/cancel", benchmark_test_00193.cancel_allocations),
    path("allocations/cancel/draft", benchmark_test_00193.store_cancel_allocations),
    path(route="transfers/pause", view=benchmark_test_00194.PauseTransfers.as_view(), name="transfers-pause"),
    path("enrollments/", include([path("confirm", benchmark_test_00196.confirm_enrollments)])),
    path("positions/reconcile", benchmark_test_00197.reconcile_positions),
    re_path(r"^payouts/approve$", approve_payouts),
    path("vendors/hold", benchmark_test_00199.hold_vendors),
    path("guests/", include([path("suspend", benchmark_test_00200.suspend_guests)])),
    path("channels/", include([path("reopen", benchmark_test_00201.reopen_channels)])),
    path(route="milestones/merge", view=benchmark_test_00202.MergeMilestones.as_view(), name="milestones-merge"),
    re_path(r"^departments/assign$", assign_departments),
    path("contacts/create", benchmark_test_00205.create_contacts),
    re_path(r"^refunds/transfer$", transfer_refunds),
    re_path(r"^badges/merge$", merge_badges),
    path("addresses/list", benchmark_test_00211.list_addresses),
    path("articles/", include([path("reassign", benchmark_test_00213.reassign_articles)])),
    path("milestones/", include([path("rank", benchmark_test_00214.rank_milestones)])),
    path(route="agreements/close", view=benchmark_test_00215.CloseAgreements.as_view(), name="agreements-close"),
    path("tasks/reconcile/<path:path_param>", benchmark_test_00216.reconcile_tasks),
    path(route="estimates/summarize", view=benchmark_test_00217.SummarizeEstimates.as_view(), name="estimates-summarize"),
    path("products/reopen", benchmark_test_00218.reopen_products),
    re_path(r"^positions/unlock$", unlock_positions),
    re_path(r"^grants/show$", show_grants),
    re_path(r"^tours/reassign$", reassign_tours),
    path(route="locations/approve", view=benchmark_test_00223.ApproveLocations.as_view(), name="locations-approve"),
    path(route="locations/approve/draft", view=benchmark_test_00223.StoreApproveLocations.as_view(), name="locations-approve-draft"),
    path(route="patients/schedule", view=benchmark_test_00224.SchedulePatients.as_view(), name="patients-schedule"),
    path("budgets/extend", benchmark_test_00225.extend_budgets),
    path("shipments/", include([path("cancel", benchmark_test_00226.cancel_shipments)])),
    re_path(r"^pickups/lock$", lock_pickups),
    path("agreements/merge", benchmark_test_00228.merge_agreements),
    path(route="parcels/prioritize", view=benchmark_test_00229.PrioritizeParcels.as_view(), name="parcels-prioritize"),
    re_path(r"^tickets/split$", split_tickets),
    path("coupons/tally", benchmark_test_00231.tally_coupons),
    path("prescriptions/reassign", benchmark_test_00232.reassign_prescriptions),
    re_path(r"^bookings/batch$", batch_bookings),
    path(route="vehicles/detail", view=benchmark_test_00235.DetailVehicles.as_view(), name="vehicles-detail"),
    path(route="vehicles/detail/draft", view=benchmark_test_00235.StoreDetailVehicles.as_view(), name="vehicles-detail-draft"),
    path(route="payouts/suspend", view=benchmark_test_00236.SuspendPayouts.as_view(), name="payouts-suspend"),
    path("jobs/", include([path("restore", benchmark_test_00237.restore_jobs)])),
    re_path(r"^fleets/reopen$", reopen_fleets),
    re_path(r"^donations/reconcile$", reconcile_donations),
    re_path(r"^donations/reconcile/draft$", store_reconcile_donations),
    re_path(r"^payments/lock$", lock_payments),
    path("itineraries/merge", benchmark_test_00241.merge_itineraries),
    path("deposits/rank", benchmark_test_00242.rank_deposits),
    path("projects/schedule", benchmark_test_00243.schedule_projects),
    re_path(r"^channels/restore$", restore_channels),
    path("promotions/", include([path("track", benchmark_test_00247.track_promotions)])),
    re_path(r"^programs/reopen$", reopen_programs),
    re_path(r"^programs/reopen/draft$", store_reopen_programs),
    path("rewards/tally", benchmark_test_00250.tally_rewards),
    path("patients/", include([path("settle", benchmark_test_00251.settle_patients)])),
    re_path(r"^estimates/approve$", approve_estimates),
    re_path(r"^workorders/split$", split_workorders),
    path("allocations/resume", benchmark_test_00255.resume_allocations),
    path("payouts/", include([path("prioritize", benchmark_test_00257.prioritize_payouts)])),
    re_path(r"^vehicles/create$", create_vehicles),
    path(route="ratings/track", view=benchmark_test_00259.TrackRatings.as_view(), name="ratings-track"),
    path("lessons/close", benchmark_test_00260.close_lessons),
    path("courses/estimate", benchmark_test_00261.estimate_courses),
    path(route="tours/detail", view=benchmark_test_00262.DetailTours.as_view(), name="tours-detail"),
    path(route="fleets/pin", view=benchmark_test_00263.PinFleets.as_view(), name="fleets-pin"),
    re_path(r"^kits/unlock$", unlock_kits),
    path(route="stores/reserve", view=benchmark_test_00265.ReserveStores.as_view(), name="stores-reserve"),
    path(route="timesheets/split", view=benchmark_test_00266.SplitTimesheets.as_view(), name="timesheets-split"),
    path("locations/duplicate", benchmark_test_00271.duplicate_locations),
    path(route="credits/extend", view=benchmark_test_00272.ExtendCredits.as_view(), name="credits-extend"),
    re_path(r"^milestones/split$", split_milestones),
    re_path(r"^proposals/publish$", publish_proposals),
    path("forecasts/", include([path("reconcile", benchmark_test_00277.reconcile_forecasts)])),
    path("lots/unlock", benchmark_test_00278.unlock_lots),
    path("pledges/track", benchmark_test_00279.track_pledges),
    path("jobs/reserve", benchmark_test_00280.reserve_jobs),
    path(route="parcels/merge", view=benchmark_test_00281.MergeParcels.as_view(), name="parcels-merge"),
    re_path(r"^lots/hold$", hold_lots),
    re_path(r"^benefits/settle$", settle_benefits),
    re_path(r"^parcels/estimate$", estimate_parcels),
    path("wishlists/", include([path("prioritize", benchmark_test_00286.prioritize_wishlists)])),
    path(route="facilities/suspend", view=benchmark_test_00288.SuspendFacilities.as_view(), name="facilities-suspend"),
    path("donations/suspend", benchmark_test_00289.suspend_donations),
    path(route="batches/track", view=benchmark_test_00290.TrackBatches.as_view(), name="batches-track"),
    re_path(r"^loans/update$", update_loans),
    path("categories/reconcile", benchmark_test_00293.reconcile_categories),
    path(route="partners/rate", view=benchmark_test_00294.RatePartners.as_view(), name="partners-rate"),
    path(route="ratings/approve", view=benchmark_test_00295.ApproveRatings.as_view(), name="ratings-approve"),
    re_path(r"^lessons/reopen$", reopen_lessons),
    path("partners/settle", benchmark_test_00298.settle_partners),
    path(route="stores/reconcile", view=benchmark_test_00299.ReconcileStores.as_view(), name="stores-reconcile"),
    path("ratings/", include([path("rank", benchmark_test_00300.rank_ratings)])),
    path("drivers/detail", benchmark_test_00301.detail_drivers),
    path(route="inspections/confirm", view=benchmark_test_00302.ConfirmInspections.as_view(), name="inspections-confirm"),
    re_path(r"^badges/settle$", settle_badges),
    path("allocations/estimate/<path:path_param>", benchmark_test_00304.estimate_allocations),
    re_path(r"^reviews/track/(?P<path_param>.+)$", track_reviews),
    path("credits/restore", benchmark_test_00313.restore_credits),
    path("purchases/close", benchmark_test_00314.close_purchases),
    path(route="promotions/prioritize", view=benchmark_test_00315.PrioritizePromotions.as_view(), name="promotions-prioritize"),
    re_path(r"^venues/cancel/(?P<path_param>.+)$", cancel_venues),
    path("units/detail", benchmark_test_00317.detail_units),
    path(route="agreements/split", view=benchmark_test_00318.SplitAgreements.as_view(), name="agreements-split"),
    re_path(r"^tickets/confirm$", confirm_tickets),
    path(route="installments/publish", view=benchmark_test_00320.PublishInstallments.as_view(), name="installments-publish"),
    path("shifts/transfer", benchmark_test_00321.transfer_shifts),
    re_path(r"^orders/reserve$", reserve_orders),
    re_path(r"^orders/reserve/draft$", store_reserve_orders),
    path("periods/assign", benchmark_test_00323.assign_periods),
    path(route="invoices/resume", view=benchmark_test_00324.ResumeInvoices.as_view(), name="invoices-resume"),
    path("accounts/", include([path("reserve", benchmark_test_00325.reserve_accounts)])),
    path("tenants/", include([path("create", benchmark_test_00326.create_tenants)])),
    path("grants/close", benchmark_test_00327.close_grants),
    path(route="shifts/extend", view=benchmark_test_00328.ExtendShifts.as_view(), name="shifts-extend"),
    path(route="packages/assign", view=benchmark_test_00329.AssignPackages.as_view(), name="packages-assign"),
    path("memberships/", include([path("suspend", benchmark_test_00331.suspend_memberships)])),
    path(route="channels/transfer", view=benchmark_test_00332.TransferChannels.as_view(), name="channels-transfer"),
    re_path(r"^segments/reassign$", reassign_segments),
    path("returns/", include([path("split", benchmark_test_00334.split_returns)])),
    path("facilities/merge", benchmark_test_00335.merge_facilities),
    path(route="orders/reopen", view=benchmark_test_00336.ReopenOrders.as_view(), name="orders-reopen"),
    re_path(r"^transfers/hold$", hold_transfers),
    re_path(r"^quotes/list$", list_quotes),
    re_path(r"^partners/update/(?P<path_param>.+)$", update_partners),
    path("tickets/", include([path("prioritize", benchmark_test_00341.prioritize_tickets)])),
    path(route="memberships/restore", view=benchmark_test_00342.RestoreMemberships.as_view(), name="memberships-restore"),
    path(route="facilities/finalize", view=benchmark_test_00343.FinalizeFacilities.as_view(), name="facilities-finalize"),
    re_path(r"^segments/track$", track_segments),
    path("programs/", include([path("rank", benchmark_test_00346.rank_programs)])),
    path("clinics/", include([path("restore/<path:path_param>", benchmark_test_00347.restore_clinics)])),
    path(route="wishlists/reconcile", view=benchmark_test_00351.ReconcileWishlists.as_view(), name="wishlists-reconcile"),
    re_path(r"^prices/tally$", tally_prices),
    path("listings/", include([path("confirm", benchmark_test_00353.confirm_listings)])),
    path("devices/", include([path("track", benchmark_test_00354.track_devices)])),
    path("returns/settle", benchmark_test_00355.settle_returns),
    path("units/", include([path("unlock", benchmark_test_00356.unlock_units)])),
    path("categories/", include([path("hold", benchmark_test_00357.hold_categories)])),
    path("terms/", include([path("batch", benchmark_test_00358.batch_terms)])),
    re_path(r"^forecasts/plan$", plan_forecasts),
    path("seasons/show", benchmark_test_00361.show_seasons),
    path("wishlists/update", benchmark_test_00362.update_wishlists),
    path(route="events/schedule", view=benchmark_test_00363.ScheduleEvents.as_view(), name="events-schedule"),
    path("fleets/", include([path("plan", benchmark_test_00364.plan_fleets)])),
    path("deposits/", include([path("transfer/<path:path_param>", benchmark_test_00365.transfer_deposits)])),
    path(route="benefits/close", view=benchmark_test_00366.CloseBenefits.as_view(), name="benefits-close"),
    path(route="itineraries/suspend", view=benchmark_test_00368.SuspendItineraries.as_view(), name="itineraries-suspend"),
    path("tickets/create", benchmark_test_00369.create_tickets),
    path(route="lots/confirm", view=benchmark_test_00370.ConfirmLots.as_view(), name="lots-confirm"),
    path("ratings/rate", benchmark_test_00371.rate_ratings),
    path("ratings/rate/draft", benchmark_test_00371.store_rate_ratings),
    path(route="vendors/reserve", view=benchmark_test_00372.ReserveVendors.as_view(), name="vendors-reserve"),
    path("rewards/duplicate", benchmark_test_00373.duplicate_rewards),
    re_path(r"^contracts/lock$", lock_contracts),
    re_path(r"^loans/hold$", hold_loans),
    path("tasks/settle", benchmark_test_00378.settle_tasks),
    path(route="shifts/restore", view=benchmark_test_00379.RestoreShifts.as_view(), name="shifts-restore"),
    path("purchases/summarize", benchmark_test_00380.summarize_purchases),
    path(route="payouts/pin", view=benchmark_test_00381.PinPayouts.as_view(), name="payouts-pin"),
    path(route="devices/notify", view=benchmark_test_00382.NotifyDevices.as_view(), name="devices-notify"),
    path("venues/", include([path("extend", benchmark_test_00383.extend_venues)])),
    path("addresses/", include([path("restore", benchmark_test_00384.restore_addresses)])),
    re_path(r"^installments/show$", show_installments),
    path("pledges/extend", benchmark_test_00387.extend_pledges),
    path("donations/", include([path("extend", benchmark_test_00388.extend_donations)])),
    path("donations/", include([path("extend/draft", benchmark_test_00388.store_extend_donations)])),
    re_path(r"^listings/cancel$", cancel_listings),
    re_path(r"^deposits/tally$", tally_deposits),
    path("jobs/", include([path("cancel", benchmark_test_00392.cancel_jobs)])),
    path("collections/", include([path("review/<path:path_param>", benchmark_test_00393.review_collections)])),
    path("orders/", include([path("hold", benchmark_test_00394.hold_orders)])),
    path(route="warranties/list", view=benchmark_test_00395.ListWarranties.as_view(), name="warranties-list"),
    re_path(r"^kits/restore$", restore_kits),
    path(route="credits/detail", view=benchmark_test_00397.DetailCredits.as_view(), name="credits-detail"),
    path(route="batches/pin", view=benchmark_test_00398.PinBatches.as_view(), name="batches-pin"),
    path("memberships/publish", benchmark_test_00399.publish_memberships),
    re_path(r"^accounts/show$", show_accounts),
    re_path(r"^itineraries/reassign$", reassign_itineraries),
    path(route="assets/finalize", view=benchmark_test_00402.FinalizeAssets.as_view(), name="assets-finalize"),
    path(route="vendors/approve", view=benchmark_test_00403.ApproveVendors.as_view(), name="vendors-approve"),
    re_path(r"^packages/schedule$", schedule_packages),
    path("devices/update", benchmark_test_00406.update_devices),
    re_path(r"^orders/reassign$", reassign_orders),
    path("prices/close", benchmark_test_00408.close_prices),
    path("projects/finalize", benchmark_test_00409.finalize_projects),
    path("projects/finalize/draft", benchmark_test_00409.store_finalize_projects),
    path("pledges/", include([path("reconcile", benchmark_test_00410.reconcile_pledges)])),
    re_path(r"^tickets/update$", update_tickets),
    path(route="tours/extend", view=benchmark_test_00414.ExtendTours.as_view(), name="tours-extend"),
    path("parcels/settle", benchmark_test_00415.settle_parcels),
    path("enrollments/", include([path("lock", benchmark_test_00416.lock_enrollments)])),
    path(route="deliveries/activate", view=benchmark_test_00417.ActivateDeliveries.as_view(), name="deliveries-activate"),
    path("categories/lock/<path:path_param>", benchmark_test_00418.lock_categories),
    re_path(r"^wishlists/finalize$", finalize_wishlists),
    path("branches/extend", benchmark_test_00420.extend_branches),
    re_path(r"^appointments/batch$", batch_appointments),
    re_path(r"^receipts/cancel$", cancel_receipts),
    re_path(r"^receipts/cancel/draft$", store_cancel_receipts),
    path(route="jobs/confirm", view=benchmark_test_00423.ConfirmJobs.as_view(), name="jobs-confirm"),
    re_path(r"^devices/plan$", plan_devices),
    path(route="bids/reschedule", view=benchmark_test_00425.RescheduleBids.as_view(), name="bids-reschedule"),
    path("plans/", include([path("tally", benchmark_test_00426.tally_plans)])),
    re_path(r"^deposits/reassign$", reassign_deposits),
    path("plans/assign", benchmark_test_00428.assign_plans),
    path("grants/", include([path("cancel", benchmark_test_00429.cancel_grants)])),
    path("contacts/unlock", benchmark_test_00430.unlock_contacts),
    re_path(r"^tours/reserve$", reserve_tours),
    path("vendors/publish", benchmark_test_00432.publish_vendors),
    path("discounts/review", benchmark_test_00434.review_discounts),
    re_path(r"^claims/reopen$", reopen_claims),
    path("benefits/", include([path("reopen", benchmark_test_00436.reopen_benefits)])),
    path("vehicles/", include([path("close", benchmark_test_00437.close_vehicles)])),
    re_path(r"^installments/reopen$", reopen_installments),
    path("milestones/create", benchmark_test_00440.create_milestones),
    path("programs/", include([path("create", benchmark_test_00441.create_programs)])),
    re_path(r"^credits/batch$", batch_credits),
    path(route="rentals/merge", view=benchmark_test_00443.MergeRentals.as_view(), name="rentals-merge"),
    path(route="seasons/pause", view=benchmark_test_00445.PauseSeasons.as_view(), name="seasons-pause"),
    re_path(r"^shipments/restore$", restore_shipments),
    re_path(r"^periods/transfer$", transfer_periods),
    path("trainings/schedule", benchmark_test_00449.schedule_trainings),
    path(route="allocations/prioritize", view=benchmark_test_00450.PrioritizeAllocations.as_view(), name="allocations-prioritize"),
    path(route="loans/close", view=benchmark_test_00451.CloseLoans.as_view(), name="loans-close"),
    path(route="agreements/lock", view=benchmark_test_00452.LockAgreements.as_view(), name="agreements-lock"),
    path(route="suppliers/hold", view=benchmark_test_00453.HoldSuppliers.as_view(), name="suppliers-hold"),
    path("loans/", include([path("plan", benchmark_test_00454.plan_loans)])),
    path(route="allocations/merge", view=benchmark_test_00455.MergeAllocations.as_view(), name="allocations-merge"),
    path(route="drivers/lock", view=benchmark_test_00456.LockDrivers.as_view(), name="drivers-lock"),
    path(route="visits/reopen", view=benchmark_test_00457.ReopenVisits.as_view(), name="visits-reopen"),
    path("campaigns/", include([path("prioritize", benchmark_test_00459.prioritize_campaigns)])),
    path(route="categories/price", view=benchmark_test_00460.PriceCategories.as_view(), name="categories-price"),
    path("carts/tally", benchmark_test_00461.tally_carts),
    path("partners/", include([path("reassign", benchmark_test_00462.reassign_partners)])),
    path("warehouses/extend", benchmark_test_00464.extend_warehouses),
    re_path(r"^trainings/reconcile$", reconcile_trainings),
    path("reviews/", include([path("summarize", benchmark_test_00467.summarize_reviews)])),
    re_path(r"^expenses/resume$", resume_expenses),
    re_path(r"^rosters/price$", price_rosters),
    path(route="venues/reassign", view=benchmark_test_00471.ReassignVenues.as_view(), name="venues-reassign"),
    path("badges/", include([path("rank", benchmark_test_00472.rank_badges)])),
    re_path(r"^rentals/list$", list_rentals),
    re_path(r"^lessons/confirm$", confirm_lessons),
    path(route="units/batch", view=benchmark_test_00475.BatchUnits.as_view(), name="units-batch"),
    path(route="invoices/summarize", view=benchmark_test_00476.SummarizeInvoices.as_view(), name="invoices-summarize"),
    path("accounts/approve", benchmark_test_00477.approve_accounts),
    path(route="branches/show", view=benchmark_test_00478.ShowBranches.as_view(), name="branches-show"),
    re_path(r"^prescriptions/lock$", lock_prescriptions),
    path(route="badges/tally", view=benchmark_test_00480.TallyBadges.as_view(), name="badges-tally"),
    re_path(r"^shifts/split$", split_shifts),
    path("positions/extend", benchmark_test_00482.extend_positions),
    path("tours/resume", benchmark_test_00483.resume_tours),
    re_path(r"^contracts/list/(?P<path_param>.+)$", list_contracts),
    path("invoices/reschedule", benchmark_test_00485.reschedule_invoices),
    path(route="positions/resume", view=benchmark_test_00486.ResumePositions.as_view(), name="positions-resume"),
    re_path(r"^vouchers/reassign$", reassign_vouchers),
    re_path(r"^shipments/tally$", tally_shipments),
    path("patients/", include([path("assign", benchmark_test_00490.assign_patients)])),
    re_path(r"^dispatches/update$", update_dispatches),
    re_path(r"^programs/resume$", resume_programs),
    path("shifts/schedule", benchmark_test_00493.schedule_shifts),
    re_path(r"^leads/show$", show_leads),
    re_path(r"^claims/show$", show_claims),
    path("inspections/", include([path("price", benchmark_test_00496.price_inspections)])),
    re_path(r"^timesheets/list$", list_timesheets),
    path(route="products/reserve", view=benchmark_test_00498.ReserveProducts.as_view(), name="products-reserve"),
    path("prices/", include([path("extend", benchmark_test_00500.extend_prices)])),
    path(route="articles/tally", view=benchmark_test_00501.TallyArticles.as_view(), name="articles-tally"),
    path("quotes/", include([path("schedule", benchmark_test_00502.schedule_quotes)])),
    path("itineraries/", include([path("publish", benchmark_test_00504.publish_itineraries)])),
    path("registrations/", include([path("summarize", benchmark_test_00506.summarize_registrations)])),
    re_path(r"^badges/suspend$", suspend_badges),
    path("reviews/extend", benchmark_test_00508.extend_reviews),
    path("channels/split", benchmark_test_00509.split_channels),
    path(route="partners/show", view=benchmark_test_00510.ShowPartners.as_view(), name="partners-show"),
    path("warranties/", include([path("unlock", benchmark_test_00511.unlock_warranties)])),
    path(route="batches/activate", view=benchmark_test_00512.ActivateBatches.as_view(), name="batches-activate"),
    path(route="rosters/duplicate", view=benchmark_test_00513.DuplicateRosters.as_view(), name="rosters-duplicate"),
    re_path(r"^surveys/notify$", notify_surveys),
    path("leads/", include([path("review", benchmark_test_00515.review_leads)])),
    path(route="forecasts/tally", view=benchmark_test_00516.TallyForecasts.as_view(), name="forecasts-tally"),
    re_path(r"^drivers/reschedule$", reschedule_drivers),
    path("portfolios/", include([path("pin", benchmark_test_00518.pin_portfolios)])),
    path("subscriptions/", include([path("list", benchmark_test_00520.list_subscriptions)])),
    path("plans/review", benchmark_test_00521.review_plans),
    path(route="memberships/cancel", view=benchmark_test_00522.CancelMemberships.as_view(), name="memberships-cancel"),
    path("packages/price", benchmark_test_00523.price_packages),
    path("shipments/review", benchmark_test_00524.review_shipments),
    path(route="estimates/split", view=benchmark_test_00525.SplitEstimates.as_view(), name="estimates-split"),
    path(route="carriers/create/<path:path_param>", view=benchmark_test_00526.CreateCarriers.as_view(), name="carriers-create"),
    path(route="locations/publish", view=benchmark_test_00527.PublishLocations.as_view(), name="locations-publish"),
    path(route="projects/reschedule", view=benchmark_test_00528.RescheduleProjects.as_view(), name="projects-reschedule"),
    re_path(r"^milestones/duplicate$", duplicate_milestones),
    path("purchases/review", benchmark_test_00531.review_purchases),
    path("milestones/hold", benchmark_test_00532.hold_milestones),
    re_path(r"^vendors/pause$", pause_vendors),
    path("reservations/reserve", benchmark_test_00534.reserve_reservations),
    path("menus/", include([path("price", benchmark_test_00535.price_menus)])),
    path("articles/", include([path("show", benchmark_test_00536.show_articles)])),
    path("articles/", include([path("show/draft", benchmark_test_00536.store_show_articles)])),
    re_path(r"^coupons/reassign$", reassign_coupons),
    re_path(r"^receipts/summarize$", summarize_receipts),
    path("teams/assign", benchmark_test_00539.assign_teams),
    re_path(r"^tasks/merge$", merge_tasks),
    re_path(r"^terms/merge$", merge_terms),
    path("balances/submit", benchmark_test_00542.submit_balances),
    path(route="memberships/schedule", view=benchmark_test_00545.ScheduleMemberships.as_view(), name="memberships-schedule"),
    path("timesheets/unlock", benchmark_test_00546.unlock_timesheets),
    path("departments/reassign", benchmark_test_00547.reassign_departments),
    path("benefits/", include([path("confirm", benchmark_test_00548.confirm_benefits)])),
    re_path(r"^allocations/archive$", archive_allocations),
    path("pledges/suspend", benchmark_test_00550.suspend_pledges),
    path("units/", include([path("review", benchmark_test_00551.review_units)])),
    re_path(r"^payments/summarize$", summarize_payments),
    re_path(r"^products/archive$", archive_products),
    path("reservations/track", benchmark_test_00555.track_reservations),
    path("trips/submit", benchmark_test_00556.submit_trips),
    path(route="credits/activate", view=benchmark_test_00558.ActivateCredits.as_view(), name="credits-activate"),
    path("purchases/reassign", benchmark_test_00559.reassign_purchases),
    re_path(r"^campaigns/track$", track_campaigns),
    path("dispatches/", include([path("duplicate", benchmark_test_00561.duplicate_dispatches)])),
    re_path(r"^quotes/show$", show_quotes),
    re_path(r"^allocations/restore$", restore_allocations),
    path("deposits/", include([path("show", benchmark_test_00564.show_deposits)])),
    path("deposits/", include([path("show/draft", benchmark_test_00564.store_show_deposits)])),
    path(route="dispatches/detail", view=benchmark_test_00565.DetailDispatches.as_view(), name="dispatches-detail"),
    path("carriers/", include([path("restore", benchmark_test_00568.restore_carriers)])),
    path("shifts/", include([path("reconcile", benchmark_test_00569.reconcile_shifts)])),
    path(route="shifts/archive", view=benchmark_test_00570.ArchiveShifts.as_view(), name="shifts-archive"),
    re_path(r"^payouts/notify$", notify_payouts),
    path(route="teams/estimate", view=benchmark_test_00573.EstimateTeams.as_view(), name="teams-estimate"),
    path("orders/", include([path("prioritize", benchmark_test_00574.prioritize_orders)])),
    path(route="payments/reassign", view=benchmark_test_00575.ReassignPayments.as_view(), name="payments-reassign"),
    path(route="departments/merge", view=benchmark_test_00576.MergeDepartments.as_view(), name="departments-merge"),
    path("", include("testcode.benchmark_test_00001")),
    path("", include("testcode.benchmark_test_00004")),
    path("", include("testcode.benchmark_test_00009")),
    path("", include("testcode.benchmark_test_00012")),
    path("", include("testcode.benchmark_test_00018")),
    path("", include("testcode.benchmark_test_00031")),
    path("", include("testcode.benchmark_test_00036")),
    path("", include("testcode.benchmark_test_00039")),
    path("", include("testcode.benchmark_test_00043")),
    path("", include("testcode.benchmark_test_00047")),
    path("", include("testcode.benchmark_test_00050")),
    path("", include("testcode.benchmark_test_00051")),
    path("", include("testcode.benchmark_test_00052")),
    path("", include("testcode.benchmark_test_00055")),
    path("", include("testcode.benchmark_test_00067")),
    path("", include("testcode.benchmark_test_00068")),
    path("", include("testcode.benchmark_test_00069")),
    path("", include("testcode.benchmark_test_00071")),
    path("", include("testcode.benchmark_test_00073")),
    path("", include("testcode.benchmark_test_00074")),
    path("", include("testcode.benchmark_test_00076")),
    path("", include("testcode.benchmark_test_00081")),
    path("", include("testcode.benchmark_test_00082")),
    path("", include("testcode.benchmark_test_00085")),
    path("", include("testcode.benchmark_test_00110")),
    path("", include("testcode.benchmark_test_00111")),
    path("", include("testcode.benchmark_test_00113")),
    path("", include("testcode.benchmark_test_00117")),
    path("", include("testcode.benchmark_test_00121")),
    path("", include("testcode.benchmark_test_00122")),
    path("", include("testcode.benchmark_test_00125")),
    path("", include("testcode.benchmark_test_00133")),
    path("", include("testcode.benchmark_test_00138")),
    path("", include("testcode.benchmark_test_00147")),
    path("", include("testcode.benchmark_test_00149")),
    path("", include("testcode.benchmark_test_00154")),
    path("", include("testcode.benchmark_test_00161")),
    path("", include("testcode.benchmark_test_00162")),
    path("", include("testcode.benchmark_test_00167")),
    path("", include("testcode.benchmark_test_00169")),
    path("", include("testcode.benchmark_test_00170")),
    path("", include("testcode.benchmark_test_00181")),
    path("", include("testcode.benchmark_test_00183")),
    path("", include("testcode.benchmark_test_00187")),
    path("", include("testcode.benchmark_test_00195")),
    path("", include("testcode.benchmark_test_00203")),
    path("", include("testcode.benchmark_test_00206")),
    path("", include("testcode.benchmark_test_00207")),
    path("", include("testcode.benchmark_test_00208")),
    path("", include("testcode.benchmark_test_00212")),
    path("", include("testcode.benchmark_test_00222")),
    path("", include("testcode.benchmark_test_00234")),
    path("", include("testcode.benchmark_test_00245")),
    path("", include("testcode.benchmark_test_00246")),
    path("", include("testcode.benchmark_test_00248")),
    path("", include("testcode.benchmark_test_00254")),
    path("", include("testcode.benchmark_test_00256")),
    path("", include("testcode.benchmark_test_00267")),
    path("", include("testcode.benchmark_test_00268")),
    path("", include("testcode.benchmark_test_00269")),
    path("", include("testcode.benchmark_test_00270")),
    path("", include("testcode.benchmark_test_00274")),
    path("", include("testcode.benchmark_test_00276")),
    path("", include("testcode.benchmark_test_00284")),
    path("", include("testcode.benchmark_test_00287")),
    path("", include("testcode.benchmark_test_00292")),
    path("", include("testcode.benchmark_test_00296")),
    path("", include("testcode.benchmark_test_00305")),
    path("", include("testcode.benchmark_test_00306")),
    path("", include("testcode.benchmark_test_00307")),
    path("", include("testcode.benchmark_test_00308")),
    path("", include("testcode.benchmark_test_00309")),
    path("", include("testcode.benchmark_test_00311")),
    path("", include("testcode.benchmark_test_00312")),
    path("", include("testcode.benchmark_test_00330")),
    path("", include("testcode.benchmark_test_00338")),
    path("", include("testcode.benchmark_test_00345")),
    path("", include("testcode.benchmark_test_00348")),
    path("", include("testcode.benchmark_test_00349")),
    path("", include("testcode.benchmark_test_00350")),
    path("", include("testcode.benchmark_test_00359")),
    path("", include("testcode.benchmark_test_00367")),
    path("", include("testcode.benchmark_test_00375")),
    path("", include("testcode.benchmark_test_00376")),
    path("", include("testcode.benchmark_test_00386")),
    path("", include("testcode.benchmark_test_00389")),
    path("", include("testcode.benchmark_test_00404")),
    path("", include("testcode.benchmark_test_00412")),
    path("", include("testcode.benchmark_test_00413")),
    path("", include("testcode.benchmark_test_00433")),
    path("", include("testcode.benchmark_test_00438")),
    path("", include("testcode.benchmark_test_00444")),
    path("", include("testcode.benchmark_test_00446")),
    path("", include("testcode.benchmark_test_00458")),
    path("", include("testcode.benchmark_test_00463")),
    path("", include("testcode.benchmark_test_00465")),
    path("", include("testcode.benchmark_test_00468")),
    path("", include("testcode.benchmark_test_00489")),
    path("", include("testcode.benchmark_test_00499")),
    path("", include("testcode.benchmark_test_00503")),
    path("", include("testcode.benchmark_test_00505")),
    path("", include("testcode.benchmark_test_00519")),
    path("", include("testcode.benchmark_test_00530")),
    path("", include("testcode.benchmark_test_00543")),
    path("", include("testcode.benchmark_test_00544")),
    path("", include("testcode.benchmark_test_00553")),
    path("", include("testcode.benchmark_test_00557")),
    path("", include("testcode.benchmark_test_00566")),
    path("", include("testcode.benchmark_test_00567")),
    path("", include("testcode.benchmark_test_00571")),
]
