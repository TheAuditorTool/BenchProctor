from django.urls import include, path, re_path

from . import benchmark_test_00001
from . import benchmark_test_00002
from . import benchmark_test_00003
from . import benchmark_test_00010
from . import benchmark_test_00011
from . import benchmark_test_00012
from . import benchmark_test_00017
from . import benchmark_test_00018
from . import benchmark_test_00020
from . import benchmark_test_00021
from . import benchmark_test_00022
from . import benchmark_test_00024
from . import benchmark_test_00028
from . import benchmark_test_00031
from . import benchmark_test_00033
from . import benchmark_test_00036
from . import benchmark_test_00038
from . import benchmark_test_00039
from . import benchmark_test_00045
from . import benchmark_test_00048
from . import benchmark_test_00050
from . import benchmark_test_00053
from . import benchmark_test_00054
from . import benchmark_test_00055
from . import benchmark_test_00056
from . import benchmark_test_00058
from . import benchmark_test_00060
from . import benchmark_test_00061
from . import benchmark_test_00062
from . import benchmark_test_00063
from . import benchmark_test_00064
from . import benchmark_test_00067
from . import benchmark_test_00069
from . import benchmark_test_00071
from . import benchmark_test_00072
from . import benchmark_test_00073
from . import benchmark_test_00075
from . import benchmark_test_00077
from . import benchmark_test_00078
from . import benchmark_test_00080
from . import benchmark_test_00081
from . import benchmark_test_00083
from . import benchmark_test_00087
from . import benchmark_test_00088
from . import benchmark_test_00089
from . import benchmark_test_00091
from . import benchmark_test_00092
from . import benchmark_test_00093
from . import benchmark_test_00095
from . import benchmark_test_00096
from . import benchmark_test_00097
from . import benchmark_test_00098
from . import benchmark_test_00099
from . import benchmark_test_00100
from . import benchmark_test_00104
from . import benchmark_test_00107
from . import benchmark_test_00109
from . import benchmark_test_00111
from . import benchmark_test_00114
from . import benchmark_test_00117
from . import benchmark_test_00118
from . import benchmark_test_00122
from . import benchmark_test_00123
from . import benchmark_test_00124
from . import benchmark_test_00127
from . import benchmark_test_00128
from . import benchmark_test_00130
from . import benchmark_test_00132
from . import benchmark_test_00133
from . import benchmark_test_00134
from . import benchmark_test_00135
from . import benchmark_test_00136
from . import benchmark_test_00139
from . import benchmark_test_00140
from . import benchmark_test_00141
from . import benchmark_test_00142
from . import benchmark_test_00143
from . import benchmark_test_00144
from . import benchmark_test_00145
from . import benchmark_test_00147
from . import benchmark_test_00149
from . import benchmark_test_00151
from . import benchmark_test_00152
from . import benchmark_test_00155
from . import benchmark_test_00156
from . import benchmark_test_00157
from . import benchmark_test_00158
from . import benchmark_test_00160
from . import benchmark_test_00163
from . import benchmark_test_00164
from . import benchmark_test_00165
from . import benchmark_test_00167
from . import benchmark_test_00168
from . import benchmark_test_00169
from . import benchmark_test_00170
from . import benchmark_test_00171
from . import benchmark_test_00175
from . import benchmark_test_00179
from . import benchmark_test_00180
from . import benchmark_test_00181
from . import benchmark_test_00186
from . import benchmark_test_00190
from . import benchmark_test_00191
from . import benchmark_test_00193
from . import benchmark_test_00194
from . import benchmark_test_00196
from . import benchmark_test_00199
from . import benchmark_test_00202
from . import benchmark_test_00204
from . import benchmark_test_00205
from . import benchmark_test_00206
from . import benchmark_test_00207
from . import benchmark_test_00211
from . import benchmark_test_00213
from . import benchmark_test_00215
from . import benchmark_test_00218
from . import benchmark_test_00219
from . import benchmark_test_00220
from . import benchmark_test_00221
from . import benchmark_test_00222
from . import benchmark_test_00224
from . import benchmark_test_00225
from . import benchmark_test_00230
from . import benchmark_test_00233
from . import benchmark_test_00237
from . import benchmark_test_00238
from . import benchmark_test_00239
from . import benchmark_test_00242
from . import benchmark_test_00244
from . import benchmark_test_00245
from . import benchmark_test_00246
from . import benchmark_test_00247
from . import benchmark_test_00248
from . import benchmark_test_00249
from . import benchmark_test_00250
from . import benchmark_test_00251
from . import benchmark_test_00253
from . import benchmark_test_00254
from . import benchmark_test_00256
from . import benchmark_test_00257
from . import benchmark_test_00258
from . import benchmark_test_00260
from . import benchmark_test_00262
from . import benchmark_test_00263
from . import benchmark_test_00265
from . import benchmark_test_00267
from . import benchmark_test_00268
from . import benchmark_test_00269
from . import benchmark_test_00270
from . import benchmark_test_00271
from . import benchmark_test_00273
from . import benchmark_test_00274
from . import benchmark_test_00275
from . import benchmark_test_00276
from . import benchmark_test_00278
from . import benchmark_test_00279
from . import benchmark_test_00280
from . import benchmark_test_00282
from . import benchmark_test_00283
from . import benchmark_test_00284
from . import benchmark_test_00286
from . import benchmark_test_00287
from . import benchmark_test_00289
from . import benchmark_test_00290
from . import benchmark_test_00292
from . import benchmark_test_00293
from . import benchmark_test_00294
from . import benchmark_test_00295
from . import benchmark_test_00296
from . import benchmark_test_00299
from . import benchmark_test_00300
from . import benchmark_test_00302
from . import benchmark_test_00303
from . import benchmark_test_00305
from . import benchmark_test_00307
from . import benchmark_test_00313
from . import benchmark_test_00314
from . import benchmark_test_00317
from . import benchmark_test_00318
from . import benchmark_test_00319
from . import benchmark_test_00321
from . import benchmark_test_00322
from . import benchmark_test_00324
from . import benchmark_test_00325
from . import benchmark_test_00327
from . import benchmark_test_00329
from . import benchmark_test_00334
from . import benchmark_test_00337
from . import benchmark_test_00338
from . import benchmark_test_00341
from . import benchmark_test_00343
from . import benchmark_test_00345
from . import benchmark_test_00346
from . import benchmark_test_00348
from . import benchmark_test_00350
from . import benchmark_test_00351
from . import benchmark_test_00353
from . import benchmark_test_00354
from . import benchmark_test_00355
from . import benchmark_test_00357
from . import benchmark_test_00359
from . import benchmark_test_00360
from . import benchmark_test_00362
from . import benchmark_test_00363
from . import benchmark_test_00364
from . import benchmark_test_00365
from . import benchmark_test_00366
from . import benchmark_test_00368
from . import benchmark_test_00369
from . import benchmark_test_00370
from . import benchmark_test_00371
from . import benchmark_test_00375
from . import benchmark_test_00376
from . import benchmark_test_00377
from . import benchmark_test_00378
from . import benchmark_test_00379
from . import benchmark_test_00385
from . import benchmark_test_00387
from . import benchmark_test_00393
from . import benchmark_test_00394
from . import benchmark_test_00395
from . import benchmark_test_00398
from . import benchmark_test_00400
from . import benchmark_test_00401
from . import benchmark_test_00403
from . import benchmark_test_00405
from . import benchmark_test_00407
from . import benchmark_test_00408
from . import benchmark_test_00409
from . import benchmark_test_00411
from . import benchmark_test_00415
from . import benchmark_test_00416
from . import benchmark_test_00419
from . import benchmark_test_00420
from . import benchmark_test_00422
from . import benchmark_test_00423
from . import benchmark_test_00425
from . import benchmark_test_00427
from . import benchmark_test_00428
from . import benchmark_test_00429
from . import benchmark_test_00430
from . import benchmark_test_00435
from . import benchmark_test_00438
from . import benchmark_test_00439
from . import benchmark_test_00440
from . import benchmark_test_00445
from . import benchmark_test_00447
from . import benchmark_test_00448
from . import benchmark_test_00451
from . import benchmark_test_00452
from . import benchmark_test_00453
from . import benchmark_test_00454
from . import benchmark_test_00455
from . import benchmark_test_00457
from . import benchmark_test_00460
from . import benchmark_test_00461
from . import benchmark_test_00462
from . import benchmark_test_00464
from . import benchmark_test_00466
from . import benchmark_test_00468
from . import benchmark_test_00472
from . import benchmark_test_00473
from . import benchmark_test_00474
from . import benchmark_test_00476
from . import benchmark_test_00478
from . import benchmark_test_00479
from . import benchmark_test_00480
from . import benchmark_test_00484
from . import benchmark_test_00486
from . import benchmark_test_00487
from . import benchmark_test_00489
from . import benchmark_test_00490
from . import benchmark_test_00492
from . import benchmark_test_00493
from . import benchmark_test_00494
from . import benchmark_test_00495
from . import benchmark_test_00496
from . import benchmark_test_00497
from . import benchmark_test_00500
from . import benchmark_test_00501
from . import benchmark_test_00502
from . import benchmark_test_00503
from . import benchmark_test_00504
from . import benchmark_test_00505
from . import benchmark_test_00506
from . import benchmark_test_00508
from . import benchmark_test_00513
from . import benchmark_test_00514
from . import benchmark_test_00515
from . import benchmark_test_00517
from . import benchmark_test_00520
from . import benchmark_test_00521
from . import benchmark_test_00522
from . import benchmark_test_00523
from . import benchmark_test_00525
from . import benchmark_test_00527
from . import benchmark_test_00530
from . import benchmark_test_00533
from . import benchmark_test_00538
from . import benchmark_test_00539
from . import benchmark_test_00541
from . import benchmark_test_00543
from . import benchmark_test_00544
from . import benchmark_test_00545
from . import benchmark_test_00546
from . import benchmark_test_00548
from . import benchmark_test_00553
from . import benchmark_test_00555
from . import benchmark_test_00558
from . import benchmark_test_00559
from . import benchmark_test_00562
from . import benchmark_test_00564
from . import benchmark_test_00566
from . import benchmark_test_00567
from . import benchmark_test_00568
from . import benchmark_test_00571
from . import benchmark_test_00573
from . import benchmark_test_00574
from . import benchmark_test_00575
from . import benchmark_test_00576
from .benchmark_test_00005 import rank_estimates
from .benchmark_test_00006 import reopen_plans
from .benchmark_test_00008 import notify_bookings
from .benchmark_test_00009 import update_allocations
from .benchmark_test_00014 import reserve_promotions
from .benchmark_test_00015 import detail_jobs
from .benchmark_test_00019 import create_segments, store_create_segments
from .benchmark_test_00025 import pause_agreements
from .benchmark_test_00026 import approve_grants
from .benchmark_test_00030 import archive_discounts
from .benchmark_test_00040 import pin_agreements
from .benchmark_test_00042 import schedule_accounts
from .benchmark_test_00043 import pin_courses
from .benchmark_test_00044 import assign_coupons
from .benchmark_test_00049 import activate_vehicles
from .benchmark_test_00051 import approve_transfers
from .benchmark_test_00052 import reassign_units
from .benchmark_test_00059 import review_warehouses
from .benchmark_test_00066 import track_bids
from .benchmark_test_00070 import reassign_dispatches
from .benchmark_test_00076 import lock_projects
from .benchmark_test_00079 import pin_loans
from .benchmark_test_00084 import reserve_drivers
from .benchmark_test_00085 import reopen_budgets
from .benchmark_test_00086 import rank_ratings
from .benchmark_test_00102 import archive_contracts
from .benchmark_test_00103 import extend_departments
from .benchmark_test_00106 import tally_clinics
from .benchmark_test_00112 import publish_batches, store_publish_batches
from .benchmark_test_00119 import rate_plans
from .benchmark_test_00120 import notify_tickets
from .benchmark_test_00125 import settle_appointments
from .benchmark_test_00126 import archive_budgets
from .benchmark_test_00172 import lock_reservations
from .benchmark_test_00177 import split_trainings
from .benchmark_test_00182 import reschedule_promotions
from .benchmark_test_00183 import confirm_batches
from .benchmark_test_00188 import rank_coupons
from .benchmark_test_00189 import suspend_forecasts
from .benchmark_test_00195 import duplicate_inspections
from .benchmark_test_00200 import settle_seasons, store_settle_seasons
from .benchmark_test_00201 import archive_agreements, store_archive_agreements
from .benchmark_test_00203 import plan_quotes
from .benchmark_test_00208 import transfer_deliveries
from .benchmark_test_00212 import finalize_kits
from .benchmark_test_00223 import create_devices
from .benchmark_test_00227 import review_patients
from .benchmark_test_00229 import close_balances
from .benchmark_test_00231 import hold_reviews
from .benchmark_test_00232 import extend_menus
from .benchmark_test_00235 import estimate_leads
from .benchmark_test_00236 import reopen_tasks, store_reopen_tasks
from .benchmark_test_00255 import confirm_fleets
from .benchmark_test_00259 import rank_vouchers
from .benchmark_test_00266 import price_contacts
from .benchmark_test_00272 import unlock_timesheets
from .benchmark_test_00281 import rank_allocations
from .benchmark_test_00285 import reopen_claims
from .benchmark_test_00301 import hold_estimates
from .benchmark_test_00311 import duplicate_appointments
from .benchmark_test_00316 import extend_categories
from .benchmark_test_00326 import lock_drivers
from .benchmark_test_00328 import finalize_fleets
from .benchmark_test_00331 import pause_claims
from .benchmark_test_00332 import split_segments
from .benchmark_test_00339 import pin_rosters
from .benchmark_test_00347 import summarize_categories
from .benchmark_test_00352 import reopen_deposits
from .benchmark_test_00356 import settle_warranties
from .benchmark_test_00361 import submit_purchases
from .benchmark_test_00367 import reopen_memberships
from .benchmark_test_00380 import tally_rewards
from .benchmark_test_00386 import tally_milestones
from .benchmark_test_00392 import pin_dispatches
from .benchmark_test_00396 import schedule_periods
from .benchmark_test_00402 import confirm_subscriptions
from .benchmark_test_00406 import resume_deliveries
from .benchmark_test_00412 import approve_carriers
from .benchmark_test_00421 import reopen_agreements
from .benchmark_test_00424 import reconcile_assets
from .benchmark_test_00431 import notify_teams
from .benchmark_test_00432 import price_reviews, store_price_reviews
from .benchmark_test_00433 import confirm_surveys
from .benchmark_test_00444 import update_receipts
from .benchmark_test_00446 import split_projects
from .benchmark_test_00449 import settle_vouchers
from .benchmark_test_00456 import close_memberships
from .benchmark_test_00459 import close_prescriptions
from .benchmark_test_00465 import detail_leases
from .benchmark_test_00467 import duplicate_rewards
from .benchmark_test_00469 import hold_rewards
from .benchmark_test_00470 import archive_positions
from .benchmark_test_00477 import reassign_venues
from .benchmark_test_00481 import prioritize_guests
from .benchmark_test_00482 import settle_installments
from .benchmark_test_00483 import activate_receipts
from .benchmark_test_00488 import resume_grants
from .benchmark_test_00499 import plan_venues
from .benchmark_test_00507 import schedule_courses
from .benchmark_test_00509 import lock_rentals
from .benchmark_test_00510 import plan_allocations
from .benchmark_test_00512 import prioritize_forecasts
from .benchmark_test_00516 import estimate_channels
from .benchmark_test_00518 import detail_budgets
from .benchmark_test_00524 import list_workorders
from .benchmark_test_00526 import review_kits
from .benchmark_test_00529 import merge_vehicles
from .benchmark_test_00531 import lock_deliveries
from .benchmark_test_00532 import track_projects
from .benchmark_test_00536 import reopen_pickups
from .benchmark_test_00551 import summarize_estimates
from .benchmark_test_00554 import publish_agreements
from .benchmark_test_00556 import close_listings
from .benchmark_test_00570 import cancel_vouchers

urlpatterns = [
    path("units/unlock", benchmark_test_00001.unlock_units),
    path("suppliers/reassign", benchmark_test_00002.reassign_suppliers),
    path("drivers/", include([path("confirm", benchmark_test_00003.confirm_drivers)])),
    re_path(r"^estimates/rank$", rank_estimates),
    re_path(r"^plans/reopen$", reopen_plans),
    re_path(r"^bookings/notify$", notify_bookings),
    re_path(r"^allocations/update$", update_allocations),
    path(route="contracts/plan", view=benchmark_test_00010.PlanContracts.as_view(), name="contracts-plan"),
    path("tickets/merge", benchmark_test_00011.merge_tickets),
    path(route="projects/pin", view=benchmark_test_00012.PinProjects.as_view(), name="projects-pin"),
    re_path(r"^promotions/reserve$", reserve_promotions),
    re_path(r"^jobs/detail$", detail_jobs),
    path("trainings/", include([path("reopen", benchmark_test_00017.reopen_trainings)])),
    path(route="jobs/schedule/<path:path_param>", view=benchmark_test_00018.ScheduleJobs.as_view(), name="jobs-schedule"),
    re_path(r"^segments/create$", create_segments),
    re_path(r"^segments/create/draft$", store_create_segments),
    path(route="credits/pause", view=benchmark_test_00020.PauseCredits.as_view(), name="credits-pause"),
    path("appointments/", include([path("show", benchmark_test_00021.show_appointments)])),
    path("collections/", include([path("reschedule", benchmark_test_00022.reschedule_collections)])),
    path("vendors/", include([path("split", benchmark_test_00024.split_vendors)])),
    re_path(r"^agreements/pause$", pause_agreements),
    re_path(r"^grants/approve$", approve_grants),
    path("badges/", include([path("price", benchmark_test_00028.price_badges)])),
    re_path(r"^discounts/archive/(?P<path_param>.+)$", archive_discounts),
    path(route="rewards/rate", view=benchmark_test_00031.RateRewards.as_view(), name="rewards-rate"),
    path("payments/", include([path("tally", benchmark_test_00033.tally_payments)])),
    path("campaigns/", include([path("rank", benchmark_test_00036.rank_campaigns)])),
    path(route="balances/split", view=benchmark_test_00038.SplitBalances.as_view(), name="balances-split"),
    path(route="coupons/review", view=benchmark_test_00039.ReviewCoupons.as_view(), name="coupons-review"),
    re_path(r"^agreements/pin$", pin_agreements),
    re_path(r"^accounts/schedule$", schedule_accounts),
    re_path(r"^courses/pin$", pin_courses),
    re_path(r"^coupons/assign$", assign_coupons),
    path("lots/price", benchmark_test_00045.price_lots),
    path(route="transfers/settle", view=benchmark_test_00048.SettleTransfers.as_view(), name="transfers-settle"),
    re_path(r"^vehicles/activate$", activate_vehicles),
    path("discounts/", include([path("extend", benchmark_test_00050.extend_discounts)])),
    re_path(r"^transfers/approve$", approve_transfers),
    re_path(r"^units/reassign$", reassign_units),
    path("surveys/review", benchmark_test_00053.review_surveys),
    path("expenses/", include([path("finalize", benchmark_test_00054.finalize_expenses)])),
    path("grants/suspend", benchmark_test_00055.suspend_grants),
    path("loans/", include([path("pause", benchmark_test_00056.pause_loans)])),
    path(route="batches/submit", view=benchmark_test_00058.SubmitBatches.as_view(), name="batches-submit"),
    re_path(r"^warehouses/review$", review_warehouses),
    path(route="portfolios/notify", view=benchmark_test_00060.NotifyPortfolios.as_view(), name="portfolios-notify"),
    path("rentals/", include([path("extend", benchmark_test_00061.extend_rentals)])),
    path("bookings/submit", benchmark_test_00062.submit_bookings),
    path("partners/", include([path("pin", benchmark_test_00063.pin_partners)])),
    path("venues/list", benchmark_test_00064.list_venues),
    re_path(r"^bids/track$", track_bids),
    path(route="customers/archive", view=benchmark_test_00067.ArchiveCustomers.as_view(), name="customers-archive"),
    path(route="categories/review", view=benchmark_test_00069.ReviewCategories.as_view(), name="categories-review"),
    re_path(r"^dispatches/reassign$", reassign_dispatches),
    path("orders/", include([path("reassign", benchmark_test_00071.reassign_orders)])),
    path(route="pledges/rank", view=benchmark_test_00072.RankPledges.as_view(), name="pledges-rank"),
    path("rentals/activate", benchmark_test_00073.activate_rentals),
    path(route="teams/prioritize", view=benchmark_test_00075.PrioritizeTeams.as_view(), name="teams-prioritize"),
    re_path(r"^projects/lock$", lock_projects),
    path("rosters/", include([path("estimate", benchmark_test_00077.estimate_rosters)])),
    path("listings/summarize", benchmark_test_00078.summarize_listings),
    re_path(r"^loans/pin/(?P<path_param>.+)$", pin_loans),
    path(route="rewards/notify/<path:path_param>", view=benchmark_test_00080.NotifyRewards.as_view(), name="rewards-notify"),
    path("segments/", include([path("assign", benchmark_test_00081.assign_segments)])),
    path("courses/plan", benchmark_test_00083.plan_courses),
    re_path(r"^drivers/reserve$", reserve_drivers),
    re_path(r"^budgets/reopen$", reopen_budgets),
    re_path(r"^ratings/rank$", rank_ratings),
    path(route="itineraries/reopen", view=benchmark_test_00087.ReopenItineraries.as_view(), name="itineraries-reopen"),
    path(route="rosters/create", view=benchmark_test_00088.CreateRosters.as_view(), name="rosters-create"),
    path("shipments/", include([path("duplicate", benchmark_test_00089.duplicate_shipments)])),
    path("credits/restore", benchmark_test_00091.restore_credits),
    path("suppliers/", include([path("estimate", benchmark_test_00092.estimate_suppliers)])),
    path(route="menus/track", view=benchmark_test_00093.TrackMenus.as_view(), name="menus-track"),
    path("vendors/", include([path("pause", benchmark_test_00095.pause_vendors)])),
    path(route="tenants/resume", view=benchmark_test_00096.ResumeTenants.as_view(), name="tenants-resume"),
    path("channels/detail", benchmark_test_00097.detail_channels),
    path("periods/", include([path("extend", benchmark_test_00098.extend_periods)])),
    path("suppliers/", include([path("notify", benchmark_test_00099.notify_suppliers)])),
    path("suppliers/", include([path("notify/draft", benchmark_test_00099.store_notify_suppliers)])),
    path(route="facilities/reassign", view=benchmark_test_00100.ReassignFacilities.as_view(), name="facilities-reassign"),
    re_path(r"^contracts/archive/(?P<path_param>.+)$", archive_contracts),
    re_path(r"^departments/extend$", extend_departments),
    path("lessons/", include([path("pin", benchmark_test_00104.pin_lessons)])),
    re_path(r"^clinics/tally$", tally_clinics),
    path("tenants/restore", benchmark_test_00107.restore_tenants),
    path(route="orders/pin", view=benchmark_test_00109.PinOrders.as_view(), name="orders-pin"),
    path("packages/update", benchmark_test_00111.update_packages),
    re_path(r"^batches/publish$", publish_batches),
    re_path(r"^batches/publish/draft$", store_publish_batches),
    path("units/", include([path("transfer", benchmark_test_00114.transfer_units)])),
    path("refunds/", include([path("pin", benchmark_test_00117.pin_refunds)])),
    path("timesheets/", include([path("cancel", benchmark_test_00118.cancel_timesheets)])),
    re_path(r"^plans/rate$", rate_plans),
    re_path(r"^tickets/notify$", notify_tickets),
    path("bookings/", include([path("track", benchmark_test_00122.track_bookings)])),
    path(route="fleets/plan", view=benchmark_test_00123.PlanFleets.as_view(), name="fleets-plan"),
    path("claims/", include([path("publish", benchmark_test_00124.publish_claims)])),
    re_path(r"^appointments/settle$", settle_appointments),
    re_path(r"^budgets/archive/(?P<path_param>.+)$", archive_budgets),
    path(route="fulfillments/confirm", view=benchmark_test_00127.ConfirmFulfillments.as_view(), name="fulfillments-confirm"),
    path("installments/", include([path("reassign", benchmark_test_00128.reassign_installments)])),
    path("packages/", include([path("estimate", benchmark_test_00130.estimate_packages)])),
    path(route="branches/reopen", view=benchmark_test_00132.ReopenBranches.as_view(), name="branches-reopen"),
    path("badges/", include([path("detail", benchmark_test_00133.detail_badges)])),
    path("devices/", include([path("reconcile", benchmark_test_00134.reconcile_devices)])),
    path("patients/", include([path("show", benchmark_test_00135.show_patients)])),
    path("expenses/", include([path("archive", benchmark_test_00136.archive_expenses)])),
    path("lessons/", include([path("extend", benchmark_test_00139.extend_lessons)])),
    path("accounts/submit", benchmark_test_00140.submit_accounts),
    path(route="parcels/reserve", view=benchmark_test_00141.ReserveParcels.as_view(), name="parcels-reserve"),
    path("branches/", include([path("tally", benchmark_test_00142.tally_branches)])),
    path(route="menus/approve", view=benchmark_test_00143.ApproveMenus.as_view(), name="menus-approve"),
    path("memberships/approve", benchmark_test_00144.approve_memberships),
    path(route="drivers/price/<path:path_param>", view=benchmark_test_00145.PriceDrivers.as_view(), name="drivers-price"),
    path("orders/", include([path("create", benchmark_test_00147.create_orders)])),
    path(route="subscriptions/close", view=benchmark_test_00149.CloseSubscriptions.as_view(), name="subscriptions-close"),
    path(route="subscriptions/close/draft", view=benchmark_test_00149.StoreCloseSubscriptions.as_view(), name="subscriptions-close-draft"),
    path(route="surveys/pin", view=benchmark_test_00151.PinSurveys.as_view(), name="surveys-pin"),
    path(route="contracts/create", view=benchmark_test_00152.CreateContracts.as_view(), name="contracts-create"),
    path("facilities/", include([path("schedule", benchmark_test_00155.schedule_facilities)])),
    path("rentals/", include([path("restore", benchmark_test_00156.restore_rentals)])),
    path(route="reviews/duplicate", view=benchmark_test_00157.DuplicateReviews.as_view(), name="reviews-duplicate"),
    path("subscriptions/publish", benchmark_test_00158.publish_subscriptions),
    path("articles/list", benchmark_test_00160.list_articles),
    path("claims/restore", benchmark_test_00163.restore_claims),
    path("portfolios/", include([path("rate", benchmark_test_00164.rate_portfolios)])),
    path("rewards/", include([path("lock", benchmark_test_00165.lock_rewards)])),
    path(route="products/finalize", view=benchmark_test_00167.FinalizeProducts.as_view(), name="products-finalize"),
    path(route="proposals/reassign", view=benchmark_test_00168.ReassignProposals.as_view(), name="proposals-reassign"),
    path("timesheets/suspend", benchmark_test_00169.suspend_timesheets),
    path("memberships/list", benchmark_test_00170.list_memberships),
    path("terms/extend", benchmark_test_00171.extend_terms),
    re_path(r"^reservations/lock$", lock_reservations),
    path("quotes/review", benchmark_test_00175.review_quotes),
    re_path(r"^trainings/split$", split_trainings),
    path(route="segments/duplicate", view=benchmark_test_00179.DuplicateSegments.as_view(), name="segments-duplicate"),
    path("locations/", include([path("list/<path:path_param>", benchmark_test_00180.list_locations)])),
    path("tours/", include([path("reschedule", benchmark_test_00181.reschedule_tours)])),
    re_path(r"^promotions/reschedule$", reschedule_promotions),
    re_path(r"^batches/confirm$", confirm_batches),
    path(route="menus/notify", view=benchmark_test_00186.NotifyMenus.as_view(), name="menus-notify"),
    path(route="menus/notify/draft", view=benchmark_test_00186.StoreNotifyMenus.as_view(), name="menus-notify-draft"),
    re_path(r"^coupons/rank$", rank_coupons),
    re_path(r"^forecasts/suspend$", suspend_forecasts),
    path("events/activate", benchmark_test_00190.activate_events),
    path("units/", include([path("restore", benchmark_test_00191.restore_units)])),
    path("units/", include([path("restore/draft", benchmark_test_00191.store_restore_units)])),
    path(route="teams/suspend", view=benchmark_test_00193.SuspendTeams.as_view(), name="teams-suspend"),
    path("proposals/publish", benchmark_test_00194.publish_proposals),
    path("proposals/publish/draft", benchmark_test_00194.store_publish_proposals),
    re_path(r"^inspections/duplicate$", duplicate_inspections),
    path("contracts/", include([path("activate", benchmark_test_00196.activate_contracts)])),
    path("enrollments/", include([path("reserve", benchmark_test_00199.reserve_enrollments)])),
    re_path(r"^seasons/settle$", settle_seasons),
    re_path(r"^seasons/settle/draft$", store_settle_seasons),
    re_path(r"^agreements/archive$", archive_agreements),
    re_path(r"^agreements/archive/draft$", store_archive_agreements),
    path("channels/", include([path("settle", benchmark_test_00202.settle_channels)])),
    re_path(r"^quotes/plan$", plan_quotes),
    path("refunds/", include([path("hold", benchmark_test_00204.hold_refunds)])),
    path("rentals/", include([path("schedule", benchmark_test_00205.schedule_rentals)])),
    path("trips/", include([path("track", benchmark_test_00206.track_trips)])),
    path("subscriptions/extend", benchmark_test_00207.extend_subscriptions),
    re_path(r"^deliveries/transfer$", transfer_deliveries),
    path("returns/resume", benchmark_test_00211.resume_returns),
    re_path(r"^kits/finalize$", finalize_kits),
    path("refunds/", include([path("approve", benchmark_test_00213.approve_refunds)])),
    path("donations/", include([path("show", benchmark_test_00215.show_donations)])),
    path("devices/", include([path("transfer", benchmark_test_00218.transfer_devices)])),
    path(route="positions/confirm/<path:path_param>", view=benchmark_test_00219.ConfirmPositions.as_view(), name="positions-confirm"),
    path(route="proposals/update", view=benchmark_test_00220.UpdateProposals.as_view(), name="proposals-update"),
    path(route="tenants/reassign", view=benchmark_test_00221.ReassignTenants.as_view(), name="tenants-reassign"),
    path(route="suppliers/hold", view=benchmark_test_00222.HoldSuppliers.as_view(), name="suppliers-hold"),
    re_path(r"^devices/create$", create_devices),
    path("plans/lock", benchmark_test_00224.lock_plans),
    path("visits/transfer", benchmark_test_00225.transfer_visits),
    re_path(r"^patients/review$", review_patients),
    re_path(r"^balances/close$", close_balances),
    path(route="parcels/rank", view=benchmark_test_00230.RankParcels.as_view(), name="parcels-rank"),
    re_path(r"^reviews/hold$", hold_reviews),
    re_path(r"^menus/extend$", extend_menus),
    path(route="fulfillments/update", view=benchmark_test_00233.UpdateFulfillments.as_view(), name="fulfillments-update"),
    re_path(r"^leads/estimate$", estimate_leads),
    re_path(r"^tasks/reopen$", reopen_tasks),
    re_path(r"^tasks/reopen/draft$", store_reopen_tasks),
    path("ratings/", include([path("list", benchmark_test_00237.list_ratings)])),
    path("devices/", include([path("confirm", benchmark_test_00238.confirm_devices)])),
    path(route="drivers/assign", view=benchmark_test_00239.AssignDrivers.as_view(), name="drivers-assign"),
    path("drivers/settle", benchmark_test_00242.settle_drivers),
    path("prices/", include([path("rate", benchmark_test_00244.rate_prices)])),
    path(route="donations/rate", view=benchmark_test_00245.RateDonations.as_view(), name="donations-rate"),
    path("shipments/", include([path("show", benchmark_test_00246.show_shipments)])),
    path("lessons/", include([path("create", benchmark_test_00247.create_lessons)])),
    path("channels/", include([path("suspend", benchmark_test_00248.suspend_channels)])),
    path("departments/rate", benchmark_test_00249.rate_departments),
    path(route="campaigns/notify", view=benchmark_test_00250.NotifyCampaigns.as_view(), name="campaigns-notify"),
    path(route="trainings/estimate", view=benchmark_test_00251.EstimateTrainings.as_view(), name="trainings-estimate"),
    path("orders/", include([path("notify", benchmark_test_00253.notify_orders)])),
    path("portfolios/schedule", benchmark_test_00254.schedule_portfolios),
    re_path(r"^fleets/confirm$", confirm_fleets),
    path(route="collections/track", view=benchmark_test_00256.TrackCollections.as_view(), name="collections-track"),
    path(route="visits/restore", view=benchmark_test_00257.RestoreVisits.as_view(), name="visits-restore"),
    path("payouts/", include([path("finalize", benchmark_test_00258.finalize_payouts)])),
    re_path(r"^vouchers/rank$", rank_vouchers),
    path("bids/", include([path("batch", benchmark_test_00260.batch_bids)])),
    path("prices/", include([path("restore", benchmark_test_00262.restore_prices)])),
    path("fleets/", include([path("lock", benchmark_test_00263.lock_fleets)])),
    path("lots/", include([path("prioritize", benchmark_test_00265.prioritize_lots)])),
    re_path(r"^contacts/price$", price_contacts),
    path(route="allocations/batch", view=benchmark_test_00267.BatchAllocations.as_view(), name="allocations-batch"),
    path(route="clinics/rank", view=benchmark_test_00268.RankClinics.as_view(), name="clinics-rank"),
    path(route="addresses/unlock", view=benchmark_test_00269.UnlockAddresses.as_view(), name="addresses-unlock"),
    path("enrollments/", include([path("notify", benchmark_test_00270.notify_enrollments)])),
    path(route="positions/notify", view=benchmark_test_00271.NotifyPositions.as_view(), name="positions-notify"),
    re_path(r"^timesheets/unlock$", unlock_timesheets),
    path(route="reservations/tally", view=benchmark_test_00273.TallyReservations.as_view(), name="reservations-tally"),
    path(route="reservations/tally/draft", view=benchmark_test_00273.StoreTallyReservations.as_view(), name="reservations-tally-draft"),
    path("subscriptions/reconcile", benchmark_test_00274.reconcile_subscriptions),
    path("carriers/", include([path("estimate", benchmark_test_00275.estimate_carriers)])),
    path(route="lessons/rate", view=benchmark_test_00276.RateLessons.as_view(), name="lessons-rate"),
    path(route="badges/archive", view=benchmark_test_00278.ArchiveBadges.as_view(), name="badges-archive"),
    path(route="payouts/split", view=benchmark_test_00279.SplitPayouts.as_view(), name="payouts-split"),
    path("units/", include([path("estimate", benchmark_test_00280.estimate_units)])),
    re_path(r"^allocations/rank$", rank_allocations),
    path("receipts/rank", benchmark_test_00282.rank_receipts),
    path(route="payouts/archive", view=benchmark_test_00283.ArchivePayouts.as_view(), name="payouts-archive"),
    path("credits/estimate", benchmark_test_00284.estimate_credits),
    re_path(r"^claims/reopen/(?P<path_param>.+)$", reopen_claims),
    path("teams/", include([path("review", benchmark_test_00286.review_teams)])),
    path("pickups/", include([path("submit", benchmark_test_00287.submit_pickups)])),
    path(route="segments/show", view=benchmark_test_00289.ShowSegments.as_view(), name="segments-show"),
    path(route="segments/show/draft", view=benchmark_test_00289.StoreShowSegments.as_view(), name="segments-show-draft"),
    path(route="itineraries/lock", view=benchmark_test_00290.LockItineraries.as_view(), name="itineraries-lock"),
    path("terms/", include([path("reassign", benchmark_test_00292.reassign_terms)])),
    path(route="donations/reconcile", view=benchmark_test_00293.ReconcileDonations.as_view(), name="donations-reconcile"),
    path("expenses/settle", benchmark_test_00294.settle_expenses),
    path("expenses/settle/draft", benchmark_test_00294.store_settle_expenses),
    path(route="vehicles/transfer", view=benchmark_test_00295.TransferVehicles.as_view(), name="vehicles-transfer"),
    path("proposals/", include([path("suspend", benchmark_test_00296.suspend_proposals)])),
    path("proposals/", include([path("suspend/draft", benchmark_test_00296.store_suspend_proposals)])),
    path(route="products/schedule", view=benchmark_test_00299.ScheduleProducts.as_view(), name="products-schedule"),
    path("addresses/", include([path("merge", benchmark_test_00300.merge_addresses)])),
    re_path(r"^estimates/hold$", hold_estimates),
    path("appointments/", include([path("reschedule", benchmark_test_00302.reschedule_appointments)])),
    path("donations/price", benchmark_test_00303.price_donations),
    path("addresses/", include([path("cancel", benchmark_test_00305.cancel_addresses)])),
    path(route="refunds/suspend", view=benchmark_test_00307.SuspendRefunds.as_view(), name="refunds-suspend"),
    path(route="refunds/suspend/draft", view=benchmark_test_00307.StoreSuspendRefunds.as_view(), name="refunds-suspend-draft"),
    re_path(r"^appointments/duplicate$", duplicate_appointments),
    path("plans/reschedule", benchmark_test_00313.reschedule_plans),
    path("segments/", include([path("rate", benchmark_test_00314.rate_segments)])),
    re_path(r"^categories/extend$", extend_categories),
    path(route="products/tally", view=benchmark_test_00317.TallyProducts.as_view(), name="products-tally"),
    path(route="assets/update", view=benchmark_test_00318.UpdateAssets.as_view(), name="assets-update"),
    path("pickups/", include([path("notify", benchmark_test_00319.notify_pickups)])),
    path(route="expenses/cancel", view=benchmark_test_00321.CancelExpenses.as_view(), name="expenses-cancel"),
    path("leads/submit", benchmark_test_00322.submit_leads),
    path(route="courses/close", view=benchmark_test_00324.CloseCourses.as_view(), name="courses-close"),
    path("shipments/", include([path("suspend/<path:path_param>", benchmark_test_00325.suspend_shipments)])),
    re_path(r"^drivers/lock$", lock_drivers),
    path(route="vouchers/prioritize", view=benchmark_test_00327.PrioritizeVouchers.as_view(), name="vouchers-prioritize"),
    re_path(r"^fleets/finalize$", finalize_fleets),
    path("timesheets/", include([path("merge/<path:path_param>", benchmark_test_00329.merge_timesheets)])),
    re_path(r"^claims/pause$", pause_claims),
    re_path(r"^segments/split$", split_segments),
    path("batches/", include([path("list", benchmark_test_00334.list_batches)])),
    path(route="campaigns/batch", view=benchmark_test_00337.BatchCampaigns.as_view(), name="campaigns-batch"),
    path("payments/", include([path("archive", benchmark_test_00338.archive_payments)])),
    re_path(r"^rosters/pin$", pin_rosters),
    path("warranties/hold", benchmark_test_00341.hold_warranties),
    path(route="campaigns/publish", view=benchmark_test_00343.PublishCampaigns.as_view(), name="campaigns-publish"),
    path("customers/", include([path("publish", benchmark_test_00345.publish_customers)])),
    path("prices/", include([path("prioritize/<path:path_param>", benchmark_test_00346.prioritize_prices)])),
    re_path(r"^categories/summarize$", summarize_categories),
    path(route="orders/schedule/<path:path_param>", view=benchmark_test_00348.ScheduleOrders.as_view(), name="orders-schedule"),
    path(route="rentals/estimate", view=benchmark_test_00350.EstimateRentals.as_view(), name="rentals-estimate"),
    path("vehicles/batch", benchmark_test_00351.batch_vehicles),
    re_path(r"^deposits/reopen$", reopen_deposits),
    path("memberships/track", benchmark_test_00353.track_memberships),
    path("coupons/archive", benchmark_test_00354.archive_coupons),
    path("tenants/", include([path("finalize", benchmark_test_00355.finalize_tenants)])),
    re_path(r"^warranties/settle$", settle_warranties),
    path(route="listings/settle", view=benchmark_test_00357.SettleListings.as_view(), name="listings-settle"),
    path("rentals/show", benchmark_test_00359.show_rentals),
    path(route="teams/pin", view=benchmark_test_00360.PinTeams.as_view(), name="teams-pin"),
    re_path(r"^purchases/submit$", submit_purchases),
    path("invoices/", include([path("confirm/<path:path_param>", benchmark_test_00362.confirm_invoices)])),
    path("donations/tally", benchmark_test_00363.tally_donations),
    path("transfers/", include([path("price", benchmark_test_00364.price_transfers)])),
    path("reservations/", include([path("approve", benchmark_test_00365.approve_reservations)])),
    path(route="units/split/<path:path_param>", view=benchmark_test_00366.SplitUnits.as_view(), name="units-split"),
    re_path(r"^memberships/reopen$", reopen_memberships),
    path("registrations/", include([path("rate", benchmark_test_00368.rate_registrations)])),
    path(route="batches/duplicate", view=benchmark_test_00369.DuplicateBatches.as_view(), name="batches-duplicate"),
    path("parcels/summarize", benchmark_test_00370.summarize_parcels),
    path("teams/", include([path("schedule", benchmark_test_00371.schedule_teams)])),
    path(route="inspections/publish", view=benchmark_test_00375.PublishInspections.as_view(), name="inspections-publish"),
    path("contacts/", include([path("plan", benchmark_test_00376.plan_contacts)])),
    path(route="payments/pin", view=benchmark_test_00377.PinPayments.as_view(), name="payments-pin"),
    path("menus/", include([path("transfer/<path:path_param>", benchmark_test_00378.transfer_menus)])),
    path("venues/", include([path("restore", benchmark_test_00379.restore_venues)])),
    re_path(r"^rewards/tally$", tally_rewards),
    path("timesheets/reschedule", benchmark_test_00385.reschedule_timesheets),
    re_path(r"^milestones/tally/(?P<path_param>.+)$", tally_milestones),
    path(route="fulfillments/tally", view=benchmark_test_00387.TallyFulfillments.as_view(), name="fulfillments-tally"),
    re_path(r"^dispatches/pin$", pin_dispatches),
    path("wishlists/archive", benchmark_test_00393.archive_wishlists),
    path("warehouses/", include([path("hold", benchmark_test_00394.hold_warehouses)])),
    path("menus/", include([path("show", benchmark_test_00395.show_menus)])),
    re_path(r"^periods/schedule$", schedule_periods),
    path("packages/", include([path("hold", benchmark_test_00398.hold_packages)])),
    path("vouchers/", include([path("price", benchmark_test_00400.price_vouchers)])),
    path(route="discounts/tally", view=benchmark_test_00401.TallyDiscounts.as_view(), name="discounts-tally"),
    re_path(r"^subscriptions/confirm$", confirm_subscriptions),
    path("workorders/restore", benchmark_test_00403.restore_workorders),
    path("coupons/", include([path("submit", benchmark_test_00405.submit_coupons)])),
    re_path(r"^deliveries/resume$", resume_deliveries),
    path("promotions/", include([path("finalize", benchmark_test_00407.finalize_promotions)])),
    path("terms/prioritize", benchmark_test_00408.prioritize_terms),
    path("forecasts/confirm", benchmark_test_00409.confirm_forecasts),
    path("lessons/", include([path("reopen", benchmark_test_00411.reopen_lessons)])),
    re_path(r"^carriers/approve$", approve_carriers),
    path("stores/track", benchmark_test_00415.track_stores),
    path("seasons/restore", benchmark_test_00416.restore_seasons),
    path(route="shipments/batch", view=benchmark_test_00419.BatchShipments.as_view(), name="shipments-batch"),
    path("tenants/summarize", benchmark_test_00420.summarize_tenants),
    re_path(r"^agreements/reopen$", reopen_agreements),
    path(route="proposals/hold", view=benchmark_test_00422.HoldProposals.as_view(), name="proposals-hold"),
    path(route="bookings/pin", view=benchmark_test_00423.PinBookings.as_view(), name="bookings-pin"),
    re_path(r"^assets/reconcile$", reconcile_assets),
    path("payments/", include([path("rank", benchmark_test_00425.rank_payments)])),
    path("reviews/merge", benchmark_test_00427.merge_reviews),
    path(route="accounts/notify", view=benchmark_test_00428.NotifyAccounts.as_view(), name="accounts-notify"),
    path("appointments/cancel", benchmark_test_00429.cancel_appointments),
    path("visits/", include([path("settle", benchmark_test_00430.settle_visits)])),
    re_path(r"^teams/notify$", notify_teams),
    re_path(r"^reviews/price$", price_reviews),
    re_path(r"^reviews/price/draft$", store_price_reviews),
    re_path(r"^surveys/confirm$", confirm_surveys),
    path(route="surveys/reschedule", view=benchmark_test_00435.RescheduleSurveys.as_view(), name="surveys-reschedule"),
    path("orders/archive", benchmark_test_00438.archive_orders),
    path("parcels/unlock", benchmark_test_00439.unlock_parcels),
    path(route="menus/batch", view=benchmark_test_00440.BatchMenus.as_view(), name="menus-batch"),
    re_path(r"^receipts/update$", update_receipts),
    path("transfers/rank", benchmark_test_00445.rank_transfers),
    re_path(r"^projects/split$", split_projects),
    path("tickets/summarize", benchmark_test_00447.summarize_tickets),
    path("channels/", include([path("create", benchmark_test_00448.create_channels)])),
    re_path(r"^vouchers/settle$", settle_vouchers),
    path("itineraries/", include([path("tally", benchmark_test_00451.tally_itineraries)])),
    path("stores/archive", benchmark_test_00452.archive_stores),
    path("budgets/reserve", benchmark_test_00453.reserve_budgets),
    path("expenses/", include([path("assign", benchmark_test_00454.assign_expenses)])),
    path("tenants/activate", benchmark_test_00455.activate_tenants),
    re_path(r"^memberships/close$", close_memberships),
    path("rentals/prioritize", benchmark_test_00457.prioritize_rentals),
    re_path(r"^prescriptions/close$", close_prescriptions),
    path("rewards/approve", benchmark_test_00460.approve_rewards),
    path("patients/detail", benchmark_test_00461.detail_patients),
    path("tours/", include([path("restore", benchmark_test_00462.restore_tours)])),
    path("patients/", include([path("create", benchmark_test_00464.create_patients)])),
    re_path(r"^leases/detail$", detail_leases),
    path("proposals/", include([path("reserve", benchmark_test_00466.reserve_proposals)])),
    re_path(r"^rewards/duplicate$", duplicate_rewards),
    path("balances/", include([path("reserve", benchmark_test_00468.reserve_balances)])),
    re_path(r"^rewards/hold$", hold_rewards),
    re_path(r"^positions/archive$", archive_positions),
    path(route="projects/rank", view=benchmark_test_00472.RankProjects.as_view(), name="projects-rank"),
    path(route="estimates/confirm", view=benchmark_test_00473.ConfirmEstimates.as_view(), name="estimates-confirm"),
    path("locations/", include([path("reconcile", benchmark_test_00474.reconcile_locations)])),
    path("proposals/", include([path("archive", benchmark_test_00476.archive_proposals)])),
    re_path(r"^venues/reassign$", reassign_venues),
    path("vehicles/hold", benchmark_test_00478.hold_vehicles),
    path("vehicles/hold/draft", benchmark_test_00478.store_hold_vehicles),
    path("facilities/pause", benchmark_test_00479.pause_facilities),
    path(route="fleets/assign", view=benchmark_test_00480.AssignFleets.as_view(), name="fleets-assign"),
    re_path(r"^guests/prioritize$", prioritize_guests),
    re_path(r"^installments/settle$", settle_installments),
    re_path(r"^receipts/activate$", activate_receipts),
    path("prescriptions/list", benchmark_test_00484.list_prescriptions),
    path("kits/", include([path("restore", benchmark_test_00486.restore_kits)])),
    path(route="rewards/submit", view=benchmark_test_00487.SubmitRewards.as_view(), name="rewards-submit"),
    re_path(r"^grants/resume$", resume_grants),
    path("timesheets/restore", benchmark_test_00489.restore_timesheets),
    path("categories/cancel", benchmark_test_00490.cancel_categories),
    path("articles/restore", benchmark_test_00492.restore_articles),
    path("balances/", include([path("hold", benchmark_test_00493.hold_balances)])),
    path("projects/", include([path("transfer", benchmark_test_00494.transfer_projects)])),
    path(route="payments/reconcile", view=benchmark_test_00495.ReconcilePayments.as_view(), name="payments-reconcile"),
    path("periods/duplicate", benchmark_test_00496.duplicate_periods),
    path("shipments/transfer", benchmark_test_00497.transfer_shipments),
    re_path(r"^venues/plan$", plan_venues),
    path("quotes/rank", benchmark_test_00500.rank_quotes),
    path("customers/", include([path("plan", benchmark_test_00501.plan_customers)])),
    path("bids/review", benchmark_test_00502.review_bids),
    path("articles/price", benchmark_test_00503.price_articles),
    path("pledges/", include([path("settle", benchmark_test_00504.settle_pledges)])),
    path("allocations/review", benchmark_test_00505.review_allocations),
    path(route="fulfillments/approve", view=benchmark_test_00506.ApproveFulfillments.as_view(), name="fulfillments-approve"),
    re_path(r"^courses/schedule$", schedule_courses),
    path("itineraries/detail/<path:path_param>", benchmark_test_00508.detail_itineraries),
    re_path(r"^rentals/lock$", lock_rentals),
    re_path(r"^allocations/plan$", plan_allocations),
    re_path(r"^forecasts/prioritize$", prioritize_forecasts),
    path("workorders/", include([path("confirm", benchmark_test_00513.confirm_workorders)])),
    path("contracts/tally", benchmark_test_00514.tally_contracts),
    path("estimates/", include([path("reserve", benchmark_test_00515.reserve_estimates)])),
    re_path(r"^channels/estimate$", estimate_channels),
    path("segments/", include([path("update", benchmark_test_00517.update_segments)])),
    re_path(r"^budgets/detail$", detail_budgets),
    path("menus/", include([path("reserve", benchmark_test_00520.reserve_menus)])),
    path("trips/reschedule/<path:path_param>", benchmark_test_00521.reschedule_trips),
    path(route="stores/merge", view=benchmark_test_00522.MergeStores.as_view(), name="stores-merge"),
    path("itineraries/", include([path("summarize", benchmark_test_00523.summarize_itineraries)])),
    re_path(r"^workorders/list$", list_workorders),
    path("discounts/restore", benchmark_test_00525.restore_discounts),
    re_path(r"^kits/review$", review_kits),
    path("claims/", include([path("plan", benchmark_test_00527.plan_claims)])),
    re_path(r"^vehicles/merge$", merge_vehicles),
    path(route="balances/cancel", view=benchmark_test_00530.CancelBalances.as_view(), name="balances-cancel"),
    re_path(r"^deliveries/lock$", lock_deliveries),
    re_path(r"^projects/track$", track_projects),
    path("plans/tally", benchmark_test_00533.tally_plans),
    re_path(r"^pickups/reopen$", reopen_pickups),
    path("tours/", include([path("resume", benchmark_test_00538.resume_tours)])),
    path(route="lessons/hold", view=benchmark_test_00539.HoldLessons.as_view(), name="lessons-hold"),
    path("campaigns/hold", benchmark_test_00541.hold_campaigns),
    path(route="drivers/batch", view=benchmark_test_00543.BatchDrivers.as_view(), name="drivers-batch"),
    path("grants/split", benchmark_test_00544.split_grants),
    path("estimates/create", benchmark_test_00545.create_estimates),
    path("inspections/", include([path("approve", benchmark_test_00546.approve_inspections)])),
    path("prescriptions/tally", benchmark_test_00548.tally_prescriptions),
    re_path(r"^estimates/summarize$", summarize_estimates),
    path(route="clinics/prioritize", view=benchmark_test_00553.PrioritizeClinics.as_view(), name="clinics-prioritize"),
    re_path(r"^agreements/publish$", publish_agreements),
    path(route="kits/assign", view=benchmark_test_00555.AssignKits.as_view(), name="kits-assign"),
    re_path(r"^listings/close/(?P<path_param>.+)$", close_listings),
    path("parcels/pause", benchmark_test_00558.pause_parcels),
    path("donations/lock", benchmark_test_00559.lock_donations),
    path(route="promotions/review", view=benchmark_test_00562.ReviewPromotions.as_view(), name="promotions-review"),
    path(route="prescriptions/extend", view=benchmark_test_00564.ExtendPrescriptions.as_view(), name="prescriptions-extend"),
    path("rentals/settle", benchmark_test_00566.settle_rentals),
    path(route="deposits/unlock", view=benchmark_test_00567.UnlockDeposits.as_view(), name="deposits-unlock"),
    path("departments/hold", benchmark_test_00568.hold_departments),
    re_path(r"^vouchers/cancel$", cancel_vouchers),
    path("orders/", include([path("batch", benchmark_test_00571.batch_orders)])),
    path(route="pledges/extend", view=benchmark_test_00573.ExtendPledges.as_view(), name="pledges-extend"),
    path("kits/", include([path("pin", benchmark_test_00574.pin_kits)])),
    path("locations/transfer", benchmark_test_00575.transfer_locations),
    path("stores/rank", benchmark_test_00576.rank_stores),
    path("", include("testcode.benchmark_test_00004")),
    path("", include("testcode.benchmark_test_00007")),
    path("", include("testcode.benchmark_test_00013")),
    path("", include("testcode.benchmark_test_00016")),
    path("", include("testcode.benchmark_test_00023")),
    path("", include("testcode.benchmark_test_00027")),
    path("", include("testcode.benchmark_test_00029")),
    path("", include("testcode.benchmark_test_00032")),
    path("", include("testcode.benchmark_test_00034")),
    path("", include("testcode.benchmark_test_00035")),
    path("", include("testcode.benchmark_test_00037")),
    path("", include("testcode.benchmark_test_00041")),
    path("", include("testcode.benchmark_test_00046")),
    path("", include("testcode.benchmark_test_00047")),
    path("", include("testcode.benchmark_test_00057")),
    path("", include("testcode.benchmark_test_00065")),
    path("", include("testcode.benchmark_test_00068")),
    path("", include("testcode.benchmark_test_00074")),
    path("", include("testcode.benchmark_test_00082")),
    path("", include("testcode.benchmark_test_00090")),
    path("", include("testcode.benchmark_test_00094")),
    path("", include("testcode.benchmark_test_00101")),
    path("", include("testcode.benchmark_test_00105")),
    path("", include("testcode.benchmark_test_00108")),
    path("", include("testcode.benchmark_test_00110")),
    path("", include("testcode.benchmark_test_00113")),
    path("", include("testcode.benchmark_test_00115")),
    path("", include("testcode.benchmark_test_00116")),
    path("", include("testcode.benchmark_test_00121")),
    path("", include("testcode.benchmark_test_00129")),
    path("", include("testcode.benchmark_test_00131")),
    path("", include("testcode.benchmark_test_00137")),
    path("", include("testcode.benchmark_test_00138")),
    path("", include("testcode.benchmark_test_00146")),
    path("", include("testcode.benchmark_test_00148")),
    path("", include("testcode.benchmark_test_00150")),
    path("", include("testcode.benchmark_test_00153")),
    path("", include("testcode.benchmark_test_00154")),
    path("", include("testcode.benchmark_test_00159")),
    path("", include("testcode.benchmark_test_00161")),
    path("", include("testcode.benchmark_test_00162")),
    path("", include("testcode.benchmark_test_00166")),
    path("", include("testcode.benchmark_test_00173")),
    path("", include("testcode.benchmark_test_00174")),
    path("", include("testcode.benchmark_test_00176")),
    path("", include("testcode.benchmark_test_00178")),
    path("", include("testcode.benchmark_test_00184")),
    path("", include("testcode.benchmark_test_00185")),
    path("", include("testcode.benchmark_test_00187")),
    path("", include("testcode.benchmark_test_00192")),
    path("", include("testcode.benchmark_test_00197")),
    path("", include("testcode.benchmark_test_00198")),
    path("", include("testcode.benchmark_test_00209")),
    path("", include("testcode.benchmark_test_00210")),
    path("", include("testcode.benchmark_test_00214")),
    path("", include("testcode.benchmark_test_00216")),
    path("", include("testcode.benchmark_test_00217")),
    path("", include("testcode.benchmark_test_00226")),
    path("", include("testcode.benchmark_test_00228")),
    path("", include("testcode.benchmark_test_00234")),
    path("", include("testcode.benchmark_test_00240")),
    path("", include("testcode.benchmark_test_00241")),
    path("", include("testcode.benchmark_test_00243")),
    path("", include("testcode.benchmark_test_00252")),
    path("", include("testcode.benchmark_test_00261")),
    path("", include("testcode.benchmark_test_00264")),
    path("", include("testcode.benchmark_test_00277")),
    path("", include("testcode.benchmark_test_00288")),
    path("", include("testcode.benchmark_test_00291")),
    path("", include("testcode.benchmark_test_00297")),
    path("", include("testcode.benchmark_test_00298")),
    path("", include("testcode.benchmark_test_00304")),
    path("", include("testcode.benchmark_test_00306")),
    path("", include("testcode.benchmark_test_00308")),
    path("", include("testcode.benchmark_test_00309")),
    path("", include("testcode.benchmark_test_00310")),
    path("", include("testcode.benchmark_test_00312")),
    path("", include("testcode.benchmark_test_00315")),
    path("", include("testcode.benchmark_test_00320")),
    path("", include("testcode.benchmark_test_00323")),
    path("", include("testcode.benchmark_test_00330")),
    path("", include("testcode.benchmark_test_00333")),
    path("", include("testcode.benchmark_test_00335")),
    path("", include("testcode.benchmark_test_00336")),
    path("", include("testcode.benchmark_test_00340")),
    path("", include("testcode.benchmark_test_00342")),
    path("", include("testcode.benchmark_test_00344")),
    path("", include("testcode.benchmark_test_00349")),
    path("", include("testcode.benchmark_test_00358")),
    path("", include("testcode.benchmark_test_00372")),
    path("", include("testcode.benchmark_test_00373")),
    path("", include("testcode.benchmark_test_00374")),
    path("", include("testcode.benchmark_test_00381")),
    path("", include("testcode.benchmark_test_00382")),
    path("", include("testcode.benchmark_test_00383")),
    path("", include("testcode.benchmark_test_00384")),
    path("", include("testcode.benchmark_test_00388")),
    path("", include("testcode.benchmark_test_00389")),
    path("", include("testcode.benchmark_test_00390")),
    path("", include("testcode.benchmark_test_00391")),
    path("", include("testcode.benchmark_test_00397")),
    path("", include("testcode.benchmark_test_00399")),
    path("", include("testcode.benchmark_test_00404")),
    path("", include("testcode.benchmark_test_00410")),
    path("", include("testcode.benchmark_test_00413")),
    path("", include("testcode.benchmark_test_00414")),
    path("", include("testcode.benchmark_test_00417")),
    path("", include("testcode.benchmark_test_00418")),
    path("", include("testcode.benchmark_test_00426")),
    path("", include("testcode.benchmark_test_00434")),
    path("", include("testcode.benchmark_test_00436")),
    path("", include("testcode.benchmark_test_00437")),
    path("", include("testcode.benchmark_test_00441")),
    path("", include("testcode.benchmark_test_00442")),
    path("", include("testcode.benchmark_test_00443")),
    path("", include("testcode.benchmark_test_00450")),
    path("", include("testcode.benchmark_test_00458")),
    path("", include("testcode.benchmark_test_00463")),
    path("", include("testcode.benchmark_test_00471")),
    path("", include("testcode.benchmark_test_00475")),
    path("", include("testcode.benchmark_test_00485")),
    path("", include("testcode.benchmark_test_00491")),
    path("", include("testcode.benchmark_test_00498")),
    path("", include("testcode.benchmark_test_00511")),
    path("", include("testcode.benchmark_test_00519")),
    path("", include("testcode.benchmark_test_00528")),
    path("", include("testcode.benchmark_test_00534")),
    path("", include("testcode.benchmark_test_00535")),
    path("", include("testcode.benchmark_test_00537")),
    path("", include("testcode.benchmark_test_00540")),
    path("", include("testcode.benchmark_test_00542")),
    path("", include("testcode.benchmark_test_00547")),
    path("", include("testcode.benchmark_test_00549")),
    path("", include("testcode.benchmark_test_00550")),
    path("", include("testcode.benchmark_test_00552")),
    path("", include("testcode.benchmark_test_00557")),
    path("", include("testcode.benchmark_test_00560")),
    path("", include("testcode.benchmark_test_00561")),
    path("", include("testcode.benchmark_test_00563")),
    path("", include("testcode.benchmark_test_00565")),
    path("", include("testcode.benchmark_test_00569")),
    path("", include("testcode.benchmark_test_00572")),
]
