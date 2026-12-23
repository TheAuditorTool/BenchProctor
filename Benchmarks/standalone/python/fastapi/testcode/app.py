import os

from fastapi import APIRouter, FastAPI
from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.sessions import SessionMiddleware

import benchmark_test_00001
import benchmark_test_00002
import benchmark_test_00003
import benchmark_test_00004
import benchmark_test_00005
import benchmark_test_00006
import benchmark_test_00007
import benchmark_test_00008
import benchmark_test_00009
import benchmark_test_00010
import benchmark_test_00011
import benchmark_test_00012
import benchmark_test_00013
import benchmark_test_00014
import benchmark_test_00015
import benchmark_test_00016
import benchmark_test_00017
import benchmark_test_00018
import benchmark_test_00019
import benchmark_test_00020
import benchmark_test_00021
import benchmark_test_00022
import benchmark_test_00023
import benchmark_test_00024
import benchmark_test_00025
import benchmark_test_00026
import benchmark_test_00027
import benchmark_test_00028
import benchmark_test_00029
import benchmark_test_00030
import benchmark_test_00031
import benchmark_test_00032
import benchmark_test_00033
import benchmark_test_00034
import benchmark_test_00035
import benchmark_test_00036
import benchmark_test_00037
import benchmark_test_00038
import benchmark_test_00039
import benchmark_test_00040
import benchmark_test_00041
import benchmark_test_00042
import benchmark_test_00043
import benchmark_test_00044
import benchmark_test_00045
import benchmark_test_00046
import benchmark_test_00047
import benchmark_test_00048
import benchmark_test_00049
import benchmark_test_00050
import benchmark_test_00051
import benchmark_test_00052
import benchmark_test_00053
import benchmark_test_00054
import benchmark_test_00055
import benchmark_test_00056
import benchmark_test_00057
import benchmark_test_00058
import benchmark_test_00059
import benchmark_test_00060
import benchmark_test_00061
import benchmark_test_00062
import benchmark_test_00063
import benchmark_test_00064
import benchmark_test_00065
import benchmark_test_00066
import benchmark_test_00067
import benchmark_test_00068
import benchmark_test_00069
import benchmark_test_00070
import benchmark_test_00071
import benchmark_test_00072
import benchmark_test_00073
import benchmark_test_00074
import benchmark_test_00075
import benchmark_test_00076
import benchmark_test_00077
import benchmark_test_00078
import benchmark_test_00079
import benchmark_test_00080
import benchmark_test_00081
import benchmark_test_00082
import benchmark_test_00083
import benchmark_test_00084
import benchmark_test_00085
import benchmark_test_00086
import benchmark_test_00087
import benchmark_test_00088
import benchmark_test_00089
import benchmark_test_00090
import benchmark_test_00091
import benchmark_test_00092
import benchmark_test_00093
import benchmark_test_00094
import benchmark_test_00095
import benchmark_test_00096
import benchmark_test_00097
import benchmark_test_00098
import benchmark_test_00099
import benchmark_test_00100
import benchmark_test_00101
import benchmark_test_00102
import benchmark_test_00103
import benchmark_test_00104
import benchmark_test_00105
import benchmark_test_00106
import benchmark_test_00107
import benchmark_test_00108
import benchmark_test_00109
import benchmark_test_00110
import benchmark_test_00111
import benchmark_test_00112
import benchmark_test_00113
import benchmark_test_00114
import benchmark_test_00115
import benchmark_test_00116
import benchmark_test_00117
import benchmark_test_00118
import benchmark_test_00119
import benchmark_test_00120
import benchmark_test_00121
import benchmark_test_00122
import benchmark_test_00123
import benchmark_test_00124
import benchmark_test_00125
import benchmark_test_00126
import benchmark_test_00127
import benchmark_test_00128
import benchmark_test_00129
import benchmark_test_00130
import benchmark_test_00131
import benchmark_test_00132
import benchmark_test_00133
import benchmark_test_00134
import benchmark_test_00135
import benchmark_test_00136
import benchmark_test_00137
import benchmark_test_00138
import benchmark_test_00139
import benchmark_test_00140
import benchmark_test_00141
import benchmark_test_00142
import benchmark_test_00143
import benchmark_test_00144
import benchmark_test_00145
import benchmark_test_00146
import benchmark_test_00147
import benchmark_test_00148
import benchmark_test_00149
import benchmark_test_00150
import benchmark_test_00151
import benchmark_test_00152
import benchmark_test_00153
import benchmark_test_00154
import benchmark_test_00155
import benchmark_test_00156
import benchmark_test_00157
import benchmark_test_00158
import benchmark_test_00159
import benchmark_test_00160
import benchmark_test_00161
import benchmark_test_00162
import benchmark_test_00163
import benchmark_test_00164
import benchmark_test_00165
import benchmark_test_00166
import benchmark_test_00167
import benchmark_test_00168
import benchmark_test_00169
import benchmark_test_00170
import benchmark_test_00171
import benchmark_test_00172
import benchmark_test_00173
import benchmark_test_00174
import benchmark_test_00175
import benchmark_test_00176
import benchmark_test_00177
import benchmark_test_00178
import benchmark_test_00179
import benchmark_test_00180
import benchmark_test_00181
import benchmark_test_00182
import benchmark_test_00183
import benchmark_test_00184
import benchmark_test_00185
import benchmark_test_00186
import benchmark_test_00187
import benchmark_test_00188
import benchmark_test_00189
import benchmark_test_00190
import benchmark_test_00191
import benchmark_test_00192
import benchmark_test_00193
import benchmark_test_00194
import benchmark_test_00195
import benchmark_test_00196
import benchmark_test_00197
import benchmark_test_00198
import benchmark_test_00199
import benchmark_test_00200
import benchmark_test_00201
import benchmark_test_00202
import benchmark_test_00203
import benchmark_test_00204
import benchmark_test_00205
import benchmark_test_00206
import benchmark_test_00207
import benchmark_test_00208
import benchmark_test_00209
import benchmark_test_00210
import benchmark_test_00211
import benchmark_test_00212
import benchmark_test_00213
import benchmark_test_00214
import benchmark_test_00215
import benchmark_test_00216
import benchmark_test_00217
import benchmark_test_00218
import benchmark_test_00219
import benchmark_test_00220
import benchmark_test_00221
import benchmark_test_00222
import benchmark_test_00223
import benchmark_test_00224
import benchmark_test_00225
import benchmark_test_00226
import benchmark_test_00227
import benchmark_test_00228
import benchmark_test_00229
import benchmark_test_00230
import benchmark_test_00231
import benchmark_test_00232
import benchmark_test_00233
import benchmark_test_00234
import benchmark_test_00235
import benchmark_test_00236
import benchmark_test_00237
import benchmark_test_00238
import benchmark_test_00239
import benchmark_test_00240
import benchmark_test_00241
import benchmark_test_00242
import benchmark_test_00243
import benchmark_test_00244
import benchmark_test_00245
import benchmark_test_00246
import benchmark_test_00247
import benchmark_test_00248
import benchmark_test_00249
import benchmark_test_00250
import benchmark_test_00251
import benchmark_test_00252
import benchmark_test_00253
import benchmark_test_00254
import benchmark_test_00255
import benchmark_test_00256
import benchmark_test_00257
import benchmark_test_00258
import benchmark_test_00259
import benchmark_test_00260
import benchmark_test_00261
import benchmark_test_00262
import benchmark_test_00263
import benchmark_test_00264
import benchmark_test_00265
import benchmark_test_00266
import benchmark_test_00267
import benchmark_test_00268
import benchmark_test_00269
import benchmark_test_00270
import benchmark_test_00271
import benchmark_test_00272
import benchmark_test_00273
import benchmark_test_00274
import benchmark_test_00275
import benchmark_test_00276
import benchmark_test_00277
import benchmark_test_00278
import benchmark_test_00279
import benchmark_test_00280
import benchmark_test_00281
import benchmark_test_00282
import benchmark_test_00283
import benchmark_test_00284
import benchmark_test_00285
import benchmark_test_00286
import benchmark_test_00287
import benchmark_test_00288
import benchmark_test_00289
import benchmark_test_00290
import benchmark_test_00291
import benchmark_test_00292
import benchmark_test_00293
import benchmark_test_00294
import benchmark_test_00295
import benchmark_test_00296
import benchmark_test_00297
import benchmark_test_00298
import benchmark_test_00299
import benchmark_test_00300
import benchmark_test_00301
import benchmark_test_00302
import benchmark_test_00303
import benchmark_test_00304
import benchmark_test_00305
import benchmark_test_00306
import benchmark_test_00307
import benchmark_test_00308
import benchmark_test_00309
import benchmark_test_00310
import benchmark_test_00311
import benchmark_test_00312
import benchmark_test_00313
import benchmark_test_00314
import benchmark_test_00315
import benchmark_test_00316
import benchmark_test_00317
import benchmark_test_00318
import benchmark_test_00319
import benchmark_test_00320
import benchmark_test_00321
import benchmark_test_00322
import benchmark_test_00323
import benchmark_test_00324
import benchmark_test_00325
import benchmark_test_00326
import benchmark_test_00327
import benchmark_test_00328
import benchmark_test_00329
import benchmark_test_00330
import benchmark_test_00331
import benchmark_test_00332
import benchmark_test_00333
import benchmark_test_00334
import benchmark_test_00335
import benchmark_test_00336
import benchmark_test_00337
import benchmark_test_00338
import benchmark_test_00339
import benchmark_test_00340
import benchmark_test_00341
import benchmark_test_00342
import benchmark_test_00343
import benchmark_test_00344
import benchmark_test_00345
import benchmark_test_00346
import benchmark_test_00347
import benchmark_test_00348
import benchmark_test_00349
import benchmark_test_00350
import benchmark_test_00351
import benchmark_test_00352
import benchmark_test_00353
import benchmark_test_00354
import benchmark_test_00355
import benchmark_test_00356
import benchmark_test_00357
import benchmark_test_00358
import benchmark_test_00359
import benchmark_test_00360
import benchmark_test_00361
import benchmark_test_00362
import benchmark_test_00363
import benchmark_test_00364
import benchmark_test_00365
import benchmark_test_00366
import benchmark_test_00367
import benchmark_test_00368
import benchmark_test_00369
import benchmark_test_00370
import benchmark_test_00371
import benchmark_test_00372
import benchmark_test_00373
import benchmark_test_00374
import benchmark_test_00375
import benchmark_test_00376
import benchmark_test_00377
import benchmark_test_00378
import benchmark_test_00379
import benchmark_test_00380
import benchmark_test_00381
import benchmark_test_00382
import benchmark_test_00383
import benchmark_test_00384
import benchmark_test_00385
import benchmark_test_00386
import benchmark_test_00387
import benchmark_test_00388
import benchmark_test_00389
import benchmark_test_00390
import benchmark_test_00391
import benchmark_test_00392
import benchmark_test_00393
import benchmark_test_00394
import benchmark_test_00395
import benchmark_test_00396
import benchmark_test_00397
import benchmark_test_00398
import benchmark_test_00399
import benchmark_test_00400
import benchmark_test_00401
import benchmark_test_00402
import benchmark_test_00403
import benchmark_test_00404
import benchmark_test_00405
import benchmark_test_00406
import benchmark_test_00407
import benchmark_test_00408
import benchmark_test_00409
import benchmark_test_00410
import benchmark_test_00411
import benchmark_test_00412
import benchmark_test_00413
import benchmark_test_00414
import benchmark_test_00415
import benchmark_test_00416
import benchmark_test_00417
import benchmark_test_00418
import benchmark_test_00419
import benchmark_test_00420
import benchmark_test_00421
import benchmark_test_00422
import benchmark_test_00423
import benchmark_test_00424
import benchmark_test_00425
import benchmark_test_00426
import benchmark_test_00427
import benchmark_test_00428
import benchmark_test_00429
import benchmark_test_00430
import benchmark_test_00431
import benchmark_test_00432
import benchmark_test_00433
import benchmark_test_00434
import benchmark_test_00435
import benchmark_test_00436
import benchmark_test_00437
import benchmark_test_00438
import benchmark_test_00439
import benchmark_test_00440
import benchmark_test_00441
import benchmark_test_00442
import benchmark_test_00443
import benchmark_test_00444
import benchmark_test_00445
import benchmark_test_00446
import benchmark_test_00447
import benchmark_test_00448
import benchmark_test_00449
import benchmark_test_00450
import benchmark_test_00451
import benchmark_test_00452
import benchmark_test_00453
import benchmark_test_00454
import benchmark_test_00455
import benchmark_test_00456
import benchmark_test_00457
import benchmark_test_00458
import benchmark_test_00459
import benchmark_test_00460
import benchmark_test_00461
import benchmark_test_00462
import benchmark_test_00463
import benchmark_test_00464
import benchmark_test_00465
import benchmark_test_00466
import benchmark_test_00467
import benchmark_test_00468
import benchmark_test_00469
import benchmark_test_00470
import benchmark_test_00471
import benchmark_test_00472
import benchmark_test_00473
import benchmark_test_00474
import benchmark_test_00475
import benchmark_test_00476
import benchmark_test_00477
import benchmark_test_00478
import benchmark_test_00479
import benchmark_test_00480
import benchmark_test_00481
import benchmark_test_00482
import benchmark_test_00483
import benchmark_test_00484
import benchmark_test_00485
import benchmark_test_00486
import benchmark_test_00487
import benchmark_test_00488
import benchmark_test_00489
import benchmark_test_00490
import benchmark_test_00491
import benchmark_test_00492
import benchmark_test_00493
import benchmark_test_00494
import benchmark_test_00495
import benchmark_test_00496
import benchmark_test_00497
import benchmark_test_00498
import benchmark_test_00499
import benchmark_test_00500
import benchmark_test_00501
import benchmark_test_00502
import benchmark_test_00503
import benchmark_test_00504
import benchmark_test_00505
import benchmark_test_00506
import benchmark_test_00507
import benchmark_test_00508
import benchmark_test_00509
import benchmark_test_00510
import benchmark_test_00511
import benchmark_test_00512
import benchmark_test_00513
import benchmark_test_00514
import benchmark_test_00515
import benchmark_test_00516
import benchmark_test_00517
import benchmark_test_00518
import benchmark_test_00519
import benchmark_test_00520
import benchmark_test_00521
import benchmark_test_00522
import benchmark_test_00523
import benchmark_test_00524
import benchmark_test_00525
import benchmark_test_00526
import benchmark_test_00527
import benchmark_test_00528
import benchmark_test_00529
import benchmark_test_00530
import benchmark_test_00531
import benchmark_test_00532
import benchmark_test_00533
import benchmark_test_00534
import benchmark_test_00535
import benchmark_test_00536
import benchmark_test_00537
import benchmark_test_00538
import benchmark_test_00539
import benchmark_test_00540
import benchmark_test_00541
import benchmark_test_00542
import benchmark_test_00543
import benchmark_test_00544
import benchmark_test_00545
import benchmark_test_00546
import benchmark_test_00547
import benchmark_test_00548
import benchmark_test_00549
import benchmark_test_00550
import benchmark_test_00551
import benchmark_test_00552
import benchmark_test_00553
import benchmark_test_00554
import benchmark_test_00555
import benchmark_test_00556
import benchmark_test_00557
import benchmark_test_00558
import benchmark_test_00559
import benchmark_test_00560
import benchmark_test_00561
import benchmark_test_00562
import benchmark_test_00563
import benchmark_test_00564
import benchmark_test_00565
import benchmark_test_00566
import benchmark_test_00567
import benchmark_test_00568
import benchmark_test_00569
import benchmark_test_00570
import benchmark_test_00571
import benchmark_test_00572
import benchmark_test_00573
import benchmark_test_00574
import benchmark_test_00575
import benchmark_test_00576
import benchmark_test_00577
import benchmark_test_00578
import benchmark_test_00579
import benchmark_test_00580
import benchmark_test_00581
import benchmark_test_00582
import benchmark_test_00583
import benchmark_test_00584
import benchmark_test_00585
import benchmark_test_00586
import benchmark_test_00587
import benchmark_test_00588
import benchmark_test_00589
import benchmark_test_00590
import benchmark_test_00591
import benchmark_test_00592
import benchmark_test_00593
import benchmark_test_00594
import benchmark_test_00595
import benchmark_test_00596
import benchmark_test_00597
import benchmark_test_00598
import benchmark_test_00599
import benchmark_test_00600
import benchmark_test_00601
import benchmark_test_00602
import benchmark_test_00603
import benchmark_test_00604
import benchmark_test_00605
import benchmark_test_00606
import benchmark_test_00607
import benchmark_test_00608
import benchmark_test_00609
import benchmark_test_00610
import benchmark_test_00611
import benchmark_test_00612
import benchmark_test_00613
import benchmark_test_00614
import benchmark_test_00615
import benchmark_test_00616
import benchmark_test_00617
import benchmark_test_00618
import benchmark_test_00619
import benchmark_test_00620
import benchmark_test_00621
import benchmark_test_00622
import benchmark_test_00623
import benchmark_test_00624
import benchmark_test_00625
import benchmark_test_00626
import benchmark_test_00627
import benchmark_test_00628
import benchmark_test_00629
import benchmark_test_00630
import benchmark_test_00631
import benchmark_test_00632
import benchmark_test_00633
import benchmark_test_00634
import benchmark_test_00635
import benchmark_test_00636
import benchmark_test_00637
import benchmark_test_00638
import benchmark_test_00639
import benchmark_test_00640
import benchmark_test_00641
import benchmark_test_00642
import benchmark_test_00643
import benchmark_test_00644
import benchmark_test_00645
import benchmark_test_00646
import benchmark_test_00647
import benchmark_test_00648
import benchmark_test_00649
import benchmark_test_00650
import benchmark_test_00651
import benchmark_test_00652
import benchmark_test_00653
import benchmark_test_00654
import benchmark_test_00655
import benchmark_test_00656
import benchmark_test_00657
import benchmark_test_00658
import benchmark_test_00659
import benchmark_test_00660
import benchmark_test_00661
import benchmark_test_00662
import benchmark_test_00663
import benchmark_test_00664
import benchmark_test_00665
import benchmark_test_00666
import benchmark_test_00667
import benchmark_test_00668
import benchmark_test_00669
import benchmark_test_00670
import benchmark_test_00671
import benchmark_test_00672
import benchmark_test_00673
import benchmark_test_00674
import benchmark_test_00675
import benchmark_test_00676
import benchmark_test_00677
import benchmark_test_00678
import benchmark_test_00679
import benchmark_test_00680
import benchmark_test_00681
import benchmark_test_00682
import benchmark_test_00683
import benchmark_test_00684
import benchmark_test_00685
import benchmark_test_00686
import benchmark_test_00687
import benchmark_test_00688
import benchmark_test_00689
import benchmark_test_00690
import benchmark_test_00691
import benchmark_test_00692
import benchmark_test_00693
import benchmark_test_00694
import benchmark_test_00695
import benchmark_test_00696
import benchmark_test_00697
import benchmark_test_00698
import benchmark_test_00699
import benchmark_test_00700
import benchmark_test_00701
import benchmark_test_00702
import benchmark_test_00703
import benchmark_test_00704
import benchmark_test_00705
import benchmark_test_00706
import benchmark_test_00707
import benchmark_test_00708
import benchmark_test_00709
import benchmark_test_00710
import benchmark_test_00711
import benchmark_test_00712
import benchmark_test_00713
import benchmark_test_00714
import benchmark_test_00715
import benchmark_test_00716
import benchmark_test_00717
import benchmark_test_00718
import benchmark_test_00719
import benchmark_test_00720
import benchmark_test_00721
import benchmark_test_00722
import benchmark_test_00723
import benchmark_test_00724
import benchmark_test_00725
import benchmark_test_00726
import benchmark_test_00727
import benchmark_test_00728
import benchmark_test_00729
import benchmark_test_00730
import benchmark_test_00731
import benchmark_test_00732
import benchmark_test_00733
import benchmark_test_00734
import benchmark_test_00735
import benchmark_test_00736
import benchmark_test_00737
import benchmark_test_00738
import benchmark_test_00739
import benchmark_test_00740
import benchmark_test_00741
import benchmark_test_00742
import benchmark_test_00743
import benchmark_test_00744
import benchmark_test_00745
import benchmark_test_00746
import benchmark_test_00747
import benchmark_test_00748
import benchmark_test_00749
import benchmark_test_00750
import benchmark_test_00751
import benchmark_test_00752
import benchmark_test_00753
import benchmark_test_00754
import benchmark_test_00755
import benchmark_test_00756
import benchmark_test_00757
import benchmark_test_00758
import benchmark_test_00759
import benchmark_test_00760
import benchmark_test_00761
import benchmark_test_00762
import benchmark_test_00763
import benchmark_test_00764
import benchmark_test_00765
import benchmark_test_00766
import benchmark_test_00767
import benchmark_test_00768
import benchmark_test_00769
import benchmark_test_00770
import benchmark_test_00771
import benchmark_test_00772
import benchmark_test_00773
import benchmark_test_00774
import benchmark_test_00775
import benchmark_test_00776
import benchmark_test_00777
import benchmark_test_00778
import benchmark_test_00779
import benchmark_test_00780
import benchmark_test_00781
import benchmark_test_00782
import benchmark_test_00783
import benchmark_test_00784
import benchmark_test_00785
import benchmark_test_00786
import benchmark_test_00787
import benchmark_test_00788
import benchmark_test_00789
import benchmark_test_00790
import benchmark_test_00791
import benchmark_test_00792
import benchmark_test_00793
import benchmark_test_00794
import benchmark_test_00795
import benchmark_test_00796
import benchmark_test_00797
import benchmark_test_00798
import benchmark_test_00799
import benchmark_test_00800
import benchmark_test_00801
import benchmark_test_00802
import benchmark_test_00803
import benchmark_test_00804
import benchmark_test_00805
import benchmark_test_00806
import benchmark_test_00807
import benchmark_test_00808
import benchmark_test_00809
import benchmark_test_00810
import benchmark_test_00811
import benchmark_test_00812
import benchmark_test_00813
import benchmark_test_00814
import benchmark_test_00815
import benchmark_test_00816


app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


app.include_router(benchmark_test_00001.router, prefix="/balances", tags=["balances"])
app.include_router(benchmark_test_00002.router)
app.add_api_route("/portfolios/pause", benchmark_test_00004.pause_portfolios, methods=["POST"])
app.include_router(benchmark_test_00005.router)
app.include_router(benchmark_test_00008.router, prefix="/collections", tags=["collections"])
app.include_router(benchmark_test_00010.router, prefix="/patients", tags=["patients"])
app.include_router(benchmark_test_00011.router, prefix="/payouts", tags=["payouts"])
app.include_router(benchmark_test_00012.router)
app.include_router(benchmark_test_00013.router)
app.include_router(benchmark_test_00014.router, prefix="/pickups", tags=["pickups"])
app.add_api_route("/parcels/prioritize", benchmark_test_00015.prioritize_parcels, methods=["POST"])
app.include_router(benchmark_test_00018.router, prefix="/courses", tags=["courses"])
app.include_router(benchmark_test_00019.router)
app.include_router(benchmark_test_00020.router)
app.include_router(benchmark_test_00021.router)
app.include_router(benchmark_test_00022.router, prefix="/carriers", tags=["carriers"])
app.include_router(benchmark_test_00023.router)
app.include_router(benchmark_test_00025.router)
app.include_router(benchmark_test_00026.router)
app.include_router(benchmark_test_00027.router)
app.include_router(benchmark_test_00029.router, prefix="/rewards", tags=["rewards"])
app.include_router(benchmark_test_00031.router)
app.add_api_route("/packages/summarize", benchmark_test_00033.summarize_packages, methods=["POST"])
app.include_router(benchmark_test_00034.router, prefix="/venues", tags=["venues"])
app.include_router(benchmark_test_00035.router)
app.include_router(benchmark_test_00039.router)
app.include_router(benchmark_test_00040.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00041.router, prefix="/patients", tags=["patients"])
app.include_router(benchmark_test_00042.router)
app.include_router(benchmark_test_00043.router, prefix="/payments", tags=["payments"])
app.include_router(benchmark_test_00044.router)
app.include_router(benchmark_test_00045.router)
app.add_api_route("/teams/duplicate/{id:path}", benchmark_test_00046.duplicate_teams, methods=["POST"])
app.include_router(benchmark_test_00048.router)
app.include_router(benchmark_test_00049.router)
app.include_router(benchmark_test_00050.router, prefix="/carriers", tags=["carriers"])
app.include_router(benchmark_test_00052.router)
app.include_router(benchmark_test_00053.router, prefix="/returns", tags=["returns"])
app.include_router(benchmark_test_00054.router)
app.include_router(benchmark_test_00055.router, prefix="/registrations", tags=["registrations"])
app.add_api_route("/appointments/reserve", benchmark_test_00056.reserve_appointments, methods=["POST"])
app.add_api_route("/vouchers/unlock", benchmark_test_00057.unlock_vouchers, methods=["POST"])
app.add_api_route("/credits/list", benchmark_test_00058.list_credits, methods=["POST"])
app.add_api_route("/teams/finalize", benchmark_test_00061.finalize_teams, methods=["POST"])
app.include_router(benchmark_test_00062.router)
app.include_router(benchmark_test_00063.router)
app.include_router(benchmark_test_00065.router)
app.include_router(benchmark_test_00066.router, prefix="/trainings", tags=["trainings"])
app.add_api_route("/subscriptions/close", benchmark_test_00067.close_subscriptions, methods=["POST"])
app.add_api_route("/addresses/transfer", benchmark_test_00068.transfer_addresses, methods=["POST"])
app.include_router(benchmark_test_00069.router)
app.include_router(benchmark_test_00071.router)
app.include_router(benchmark_test_00072.router)
app.include_router(benchmark_test_00074.router, prefix="/shipments", tags=["shipments"])
app.include_router(benchmark_test_00075.router)
app.include_router(benchmark_test_00076.router)
app.include_router(benchmark_test_00077.router)
app.include_router(benchmark_test_00078.router, prefix="/warehouses", tags=["warehouses"])
app.include_router(benchmark_test_00079.router)
app.include_router(benchmark_test_00080.router)
app.add_api_route("/discounts/reopen", benchmark_test_00081.reopen_discounts, methods=["POST"])
app.include_router(benchmark_test_00083.router)
app.include_router(benchmark_test_00084.router, prefix="/kits", tags=["kits"])
app.include_router(benchmark_test_00085.router)
app.include_router(benchmark_test_00086.router, prefix="/installments", tags=["installments"])
app.add_api_route("/vendors/cancel", benchmark_test_00087.cancel_vendors, methods=["POST"])
app.include_router(benchmark_test_00088.router, prefix="/branches", tags=["branches"])
app.include_router(benchmark_test_00089.router, prefix="/contracts", tags=["contracts"])
app.include_router(benchmark_test_00090.router)
app.include_router(benchmark_test_00091.router)
app.add_api_route("/reviews/reassign", benchmark_test_00092.reassign_reviews, methods=["POST"])
app.add_api_route("/timesheets/lock", benchmark_test_00093.lock_timesheets, methods=["POST"])
app.include_router(benchmark_test_00095.router)
app.include_router(benchmark_test_00096.router)
app.include_router(benchmark_test_00097.router, prefix="/payouts", tags=["payouts"])
app.include_router(benchmark_test_00098.router)
app.include_router(benchmark_test_00099.router)
app.include_router(benchmark_test_00100.router)
app.add_api_route("/tenants/activate", benchmark_test_00101.activate_tenants, methods=["POST"])
app.include_router(benchmark_test_00102.router)
app.include_router(benchmark_test_00103.router, prefix="/tickets", tags=["tickets"])
app.include_router(benchmark_test_00104.router)
app.include_router(benchmark_test_00105.router)
app.include_router(benchmark_test_00106.router)
app.include_router(benchmark_test_00107.router)
app.include_router(benchmark_test_00108.router)
app.add_api_route("/pickups/transfer", benchmark_test_00110.transfer_pickups, methods=["POST"])
app.include_router(benchmark_test_00111.router)
app.include_router(benchmark_test_00112.router)
app.include_router(benchmark_test_00113.router, prefix="/accounts", tags=["accounts"])
app.include_router(benchmark_test_00114.router)
app.include_router(benchmark_test_00115.router)
app.include_router(benchmark_test_00116.router)
app.include_router(benchmark_test_00117.router)
app.include_router(benchmark_test_00118.router)
app.include_router(benchmark_test_00120.router, prefix="/units", tags=["units"])
app.include_router(benchmark_test_00121.router)
app.include_router(benchmark_test_00122.router)
app.add_api_route("/addresses/lock", benchmark_test_00123.lock_addresses, methods=["POST"])
app.include_router(benchmark_test_00124.router)
app.include_router(benchmark_test_00126.router)
app.include_router(benchmark_test_00127.router, prefix="/clinics", tags=["clinics"])
app.add_api_route("/courses/assign", benchmark_test_00128.assign_courses, methods=["POST"])
app.add_api_route("/tours/schedule", benchmark_test_00129.schedule_tours, methods=["POST"])
app.include_router(benchmark_test_00130.router)
app.include_router(benchmark_test_00131.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00132.router)
app.add_api_route("/deliveries/reconcile", benchmark_test_00134.reconcile_deliveries, methods=["POST"])
app.add_api_route("/agreements/duplicate", benchmark_test_00135.duplicate_agreements, methods=["POST"])
app.include_router(benchmark_test_00136.router)
app.add_api_route("/budgets/archive", benchmark_test_00137.archive_budgets, methods=["POST"])
app.include_router(benchmark_test_00138.router)
app.add_api_route("/campaigns/transfer", benchmark_test_00139.transfer_campaigns, methods=["POST"])
app.add_api_route("/payouts/publish", benchmark_test_00141.publish_payouts, methods=["POST"])
app.include_router(benchmark_test_00142.router)
app.include_router(benchmark_test_00144.router)
app.add_api_route("/reservations/split", benchmark_test_00145.split_reservations, methods=["POST"])
app.include_router(benchmark_test_00146.router)
app.add_api_route("/products/transfer", benchmark_test_00148.transfer_products, methods=["POST"])
app.include_router(benchmark_test_00150.router, prefix="/projects", tags=["projects"])
app.include_router(benchmark_test_00151.router)
app.include_router(benchmark_test_00152.router)
app.add_api_route("/lessons/price", benchmark_test_00153.price_lessons, methods=["POST"])
app.add_api_route("/guests/cancel/{id:path}", benchmark_test_00155.cancel_guests, methods=["POST"])
app.include_router(benchmark_test_00156.router)
app.include_router(benchmark_test_00157.router)
app.add_api_route("/fulfillments/duplicate", benchmark_test_00158.duplicate_fulfillments, methods=["POST"])
app.include_router(benchmark_test_00159.router)
app.include_router(benchmark_test_00160.router)
app.include_router(benchmark_test_00161.router)
app.include_router(benchmark_test_00162.router, prefix="/periods", tags=["periods"])
app.include_router(benchmark_test_00165.router)
app.include_router(benchmark_test_00167.router)
app.add_api_route("/payments/archive", benchmark_test_00168.archive_payments, methods=["POST"])
app.include_router(benchmark_test_00171.router)
app.include_router(benchmark_test_00173.router)
app.include_router(benchmark_test_00174.router)
app.include_router(benchmark_test_00175.router)
app.include_router(benchmark_test_00176.router)
app.include_router(benchmark_test_00178.router)
app.include_router(benchmark_test_00179.router)
app.add_api_route("/terms/reserve", benchmark_test_00181.reserve_terms, methods=["POST"])
app.include_router(benchmark_test_00182.router)
app.include_router(benchmark_test_00183.router)
app.include_router(benchmark_test_00185.router)
app.include_router(benchmark_test_00187.router)
app.include_router(benchmark_test_00188.router, prefix="/claims", tags=["claims"])
app.include_router(benchmark_test_00189.router)
app.include_router(benchmark_test_00190.router)
app.include_router(benchmark_test_00191.router)
app.include_router(benchmark_test_00192.router)
app.add_api_route("/purchases/confirm", benchmark_test_00193.confirm_purchases, methods=["POST"])
app.include_router(benchmark_test_00195.router)
app.include_router(benchmark_test_00196.router, prefix="/rewards", tags=["rewards"])
app.add_api_route("/surveys/submit", benchmark_test_00197.submit_surveys, methods=["POST"])
app.include_router(benchmark_test_00198.router, prefix="/discounts", tags=["discounts"])
app.include_router(benchmark_test_00199.router, prefix="/rentals", tags=["rentals"])
app.include_router(benchmark_test_00200.router)
app.include_router(benchmark_test_00201.router, prefix="/surveys", tags=["surveys"])
app.add_api_route("/vehicles/publish", benchmark_test_00202.publish_vehicles, methods=["POST"])
app.add_api_route("/vehicles/publish/draft", benchmark_test_00202.store_publish_vehicles, methods=["POST"])
app.include_router(benchmark_test_00204.router, prefix="/transfers", tags=["transfers"])
app.include_router(benchmark_test_00205.router, prefix="/terms", tags=["terms"])
app.add_api_route("/jobs/close", benchmark_test_00207.close_jobs, methods=["POST"])
app.include_router(benchmark_test_00208.router)
app.include_router(benchmark_test_00209.router, prefix="/badges", tags=["badges"])
app.include_router(benchmark_test_00210.router)
app.include_router(benchmark_test_00211.router)
app.include_router(benchmark_test_00212.router)
app.include_router(benchmark_test_00213.router)
app.include_router(benchmark_test_00214.router)
app.include_router(benchmark_test_00215.router)
app.add_api_route("/prescriptions/confirm", benchmark_test_00216.confirm_prescriptions, methods=["POST"])
app.include_router(benchmark_test_00217.router)
app.include_router(benchmark_test_00218.router)
app.include_router(benchmark_test_00219.router)
app.include_router(benchmark_test_00220.router)
app.include_router(benchmark_test_00221.router)
app.include_router(benchmark_test_00222.router)
app.add_api_route("/devices/cancel", benchmark_test_00223.cancel_devices, methods=["POST"])
app.include_router(benchmark_test_00224.router)
app.add_api_route("/categories/unlock", benchmark_test_00225.unlock_categories, methods=["POST"])
app.include_router(benchmark_test_00226.router)
app.include_router(benchmark_test_00227.router, prefix="/pickups", tags=["pickups"])
app.include_router(benchmark_test_00228.router)
app.include_router(benchmark_test_00229.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00231.router)
app.add_api_route("/listings/rank", benchmark_test_00233.rank_listings, methods=["POST"])
app.add_api_route("/accounts/assign", benchmark_test_00234.assign_accounts, methods=["POST"])
app.add_api_route("/suppliers/reconcile/{id:path}", benchmark_test_00235.reconcile_suppliers, methods=["POST"])
app.include_router(benchmark_test_00237.router)
app.include_router(benchmark_test_00238.router, prefix="/surveys", tags=["surveys"])
app.include_router(benchmark_test_00239.router)
app.include_router(benchmark_test_00241.router, prefix="/tours", tags=["tours"])
app.include_router(benchmark_test_00244.router)
app.include_router(benchmark_test_00246.router)
app.add_api_route("/menus/approve", benchmark_test_00247.approve_menus, methods=["POST"])
app.add_api_route("/returns/unlock", benchmark_test_00248.unlock_returns, methods=["POST"])
app.include_router(benchmark_test_00249.router)
app.add_api_route("/prices/split", benchmark_test_00251.split_prices, methods=["POST"])
app.include_router(benchmark_test_00252.router)
app.add_api_route("/itineraries/schedule", benchmark_test_00253.schedule_itineraries, methods=["POST"])
app.add_api_route("/projects/schedule", benchmark_test_00255.schedule_projects, methods=["POST"])
app.include_router(benchmark_test_00256.router)
app.add_api_route("/partners/schedule", benchmark_test_00257.schedule_partners, methods=["POST"])
app.include_router(benchmark_test_00258.router)
app.include_router(benchmark_test_00259.router)
app.include_router(benchmark_test_00260.router, prefix="/events", tags=["events"])
app.include_router(benchmark_test_00261.router, prefix="/credits", tags=["credits"])
app.include_router(benchmark_test_00262.router)
app.include_router(benchmark_test_00263.router)
app.include_router(benchmark_test_00264.router)
app.include_router(benchmark_test_00265.router)
app.include_router(benchmark_test_00266.router, prefix="/installments", tags=["installments"])
app.include_router(benchmark_test_00267.router)
app.include_router(benchmark_test_00268.router)
app.add_api_route("/registrations/pause", benchmark_test_00270.pause_registrations, methods=["POST"])
app.add_api_route("/branches/hold", benchmark_test_00272.hold_branches, methods=["POST"])
app.include_router(benchmark_test_00274.router)
app.include_router(benchmark_test_00275.router)
app.include_router(benchmark_test_00276.router)
app.add_api_route("/articles/reopen", benchmark_test_00278.reopen_articles, methods=["POST"])
app.include_router(benchmark_test_00280.router)
app.include_router(benchmark_test_00281.router, prefix="/budgets", tags=["budgets"])
app.include_router(benchmark_test_00282.router)
app.include_router(benchmark_test_00283.router)
app.include_router(benchmark_test_00284.router, prefix="/agreements", tags=["agreements"])
app.include_router(benchmark_test_00285.router, prefix="/packages", tags=["packages"])
app.include_router(benchmark_test_00287.router)
app.include_router(benchmark_test_00288.router, prefix="/appointments", tags=["appointments"])
app.include_router(benchmark_test_00289.router, prefix="/departments", tags=["departments"])
app.add_api_route("/patients/rank", benchmark_test_00290.rank_patients, methods=["POST"])
app.add_api_route("/refunds/close", benchmark_test_00291.close_refunds, methods=["POST"])
app.add_api_route("/rewards/rate", benchmark_test_00292.rate_rewards, methods=["POST"])
app.include_router(benchmark_test_00293.router)
app.include_router(benchmark_test_00294.router)
app.include_router(benchmark_test_00296.router, prefix="/timesheets", tags=["timesheets"])
app.include_router(benchmark_test_00297.router)
app.include_router(benchmark_test_00298.router)
app.include_router(benchmark_test_00299.router, prefix="/trainings", tags=["trainings"])
app.include_router(benchmark_test_00301.router)
app.include_router(benchmark_test_00302.router)
app.include_router(benchmark_test_00304.router, prefix="/clinics", tags=["clinics"])
app.include_router(benchmark_test_00307.router)
app.add_api_route("/customers/close", benchmark_test_00308.close_customers, methods=["POST"])
app.include_router(benchmark_test_00309.router)
app.add_api_route("/lots/publish", benchmark_test_00310.publish_lots, methods=["POST"])
app.add_api_route("/badges/reassign", benchmark_test_00311.reassign_badges, methods=["POST"])
app.include_router(benchmark_test_00312.router)
app.add_api_route("/tenants/cancel", benchmark_test_00313.cancel_tenants, methods=["POST"])
app.include_router(benchmark_test_00316.router)
app.include_router(benchmark_test_00318.router, prefix="/addresses", tags=["addresses"])
app.include_router(benchmark_test_00319.router)
app.include_router(benchmark_test_00320.router, prefix="/coupons", tags=["coupons"])
app.include_router(benchmark_test_00321.router)
app.include_router(benchmark_test_00322.router, prefix="/inspections", tags=["inspections"])
app.include_router(benchmark_test_00323.router)
app.include_router(benchmark_test_00324.router, prefix="/agreements", tags=["agreements"])
app.include_router(benchmark_test_00325.router)
app.add_api_route("/discounts/reassign", benchmark_test_00326.reassign_discounts, methods=["POST"])
app.include_router(benchmark_test_00327.router)
app.add_api_route("/orders/suspend", benchmark_test_00328.suspend_orders, methods=["POST"])
app.add_api_route("/wishlists/restore", benchmark_test_00329.restore_wishlists, methods=["POST"])
app.add_api_route("/teams/summarize", benchmark_test_00331.summarize_teams, methods=["POST"])
app.add_api_route("/expenses/price", benchmark_test_00332.price_expenses, methods=["POST"])
app.include_router(benchmark_test_00333.router, prefix="/seasons", tags=["seasons"])
app.include_router(benchmark_test_00335.router)
app.include_router(benchmark_test_00336.router)
app.add_api_route("/donations/batch", benchmark_test_00337.batch_donations, methods=["POST"])
app.include_router(benchmark_test_00338.router)
app.include_router(benchmark_test_00341.router)
app.include_router(benchmark_test_00342.router)
app.include_router(benchmark_test_00343.router)
app.include_router(benchmark_test_00344.router)
app.include_router(benchmark_test_00345.router)
app.include_router(benchmark_test_00346.router, prefix="/parcels", tags=["parcels"])
app.include_router(benchmark_test_00347.router)
app.include_router(benchmark_test_00348.router)
app.include_router(benchmark_test_00349.router, prefix="/payments", tags=["payments"])
app.include_router(benchmark_test_00350.router, prefix="/estimates", tags=["estimates"])
app.include_router(benchmark_test_00351.router)
app.include_router(benchmark_test_00354.router, prefix="/plans", tags=["plans"])
app.add_api_route("/registrations/resume", benchmark_test_00355.resume_registrations, methods=["POST"])
app.include_router(benchmark_test_00357.router)
app.add_api_route("/purchases/restore", benchmark_test_00358.restore_purchases, methods=["POST"])
app.include_router(benchmark_test_00359.router, prefix="/positions", tags=["positions"])
app.include_router(benchmark_test_00361.router)
app.add_api_route("/shifts/reassign", benchmark_test_00362.reassign_shifts, methods=["POST"])
app.include_router(benchmark_test_00363.router, prefix="/benefits", tags=["benefits"])
app.add_api_route("/shipments/tally", benchmark_test_00365.tally_shipments, methods=["POST"])
app.add_api_route("/patients/tally", benchmark_test_00366.tally_patients, methods=["POST"])
app.include_router(benchmark_test_00367.router)
app.include_router(benchmark_test_00371.router)
app.include_router(benchmark_test_00372.router)
app.include_router(benchmark_test_00373.router)
app.include_router(benchmark_test_00374.router)
app.include_router(benchmark_test_00375.router)
app.include_router(benchmark_test_00377.router)
app.add_api_route("/plans/merge", benchmark_test_00378.merge_plans, methods=["POST"])
app.add_api_route("/contracts/approve", benchmark_test_00379.approve_contracts, methods=["POST"])
app.include_router(benchmark_test_00380.router, prefix="/purchases", tags=["purchases"])
app.include_router(benchmark_test_00381.router, prefix="/wishlists", tags=["wishlists"])
app.include_router(benchmark_test_00382.router)
app.add_api_route("/bids/duplicate", benchmark_test_00383.duplicate_bids, methods=["POST"])
app.include_router(benchmark_test_00384.router)
app.include_router(benchmark_test_00385.router)
app.include_router(benchmark_test_00387.router, prefix="/reviews", tags=["reviews"])
app.include_router(benchmark_test_00388.router, prefix="/lessons", tags=["lessons"])
app.include_router(benchmark_test_00389.router)
app.include_router(benchmark_test_00390.router)
app.add_api_route("/wishlists/track", benchmark_test_00391.track_wishlists, methods=["POST"])
app.include_router(benchmark_test_00392.router, prefix="/categories", tags=["categories"])
app.include_router(benchmark_test_00393.router, prefix="/claims", tags=["claims"])
app.add_api_route("/transfers/reschedule", benchmark_test_00394.reschedule_transfers, methods=["POST"])
app.add_api_route("/facilities/assign", benchmark_test_00395.assign_facilities, methods=["POST"])
app.add_api_route("/assets/estimate/{id:path}", benchmark_test_00396.estimate_assets, methods=["POST"])
app.include_router(benchmark_test_00397.router, prefix="/receipts", tags=["receipts"])
app.include_router(benchmark_test_00398.router)
app.include_router(benchmark_test_00399.router)
app.include_router(benchmark_test_00400.router)
app.include_router(benchmark_test_00401.router)
app.include_router(benchmark_test_00403.router, prefix="/articles", tags=["articles"])
app.include_router(benchmark_test_00404.router, prefix="/leads", tags=["leads"])
app.add_api_route("/menus/submit", benchmark_test_00405.submit_menus, methods=["POST"])
app.include_router(benchmark_test_00406.router)
app.include_router(benchmark_test_00407.router, prefix="/segments", tags=["segments"])
app.add_api_route("/carriers/create", benchmark_test_00408.create_carriers, methods=["POST"])
app.add_api_route("/donations/activate", benchmark_test_00409.activate_donations, methods=["POST"])
app.include_router(benchmark_test_00410.router)
app.include_router(benchmark_test_00411.router)
app.include_router(benchmark_test_00412.router)
app.add_api_route("/deliveries/merge", benchmark_test_00414.merge_deliveries, methods=["POST"])
app.include_router(benchmark_test_00416.router)
app.include_router(benchmark_test_00418.router)
app.include_router(benchmark_test_00419.router)
app.include_router(benchmark_test_00420.router)
app.include_router(benchmark_test_00421.router)
app.include_router(benchmark_test_00422.router)
app.include_router(benchmark_test_00424.router, prefix="/departments", tags=["departments"])
app.include_router(benchmark_test_00426.router, prefix="/tours", tags=["tours"])
app.add_api_route("/stores/archive", benchmark_test_00427.archive_stores, methods=["POST"])
app.include_router(benchmark_test_00428.router)
app.include_router(benchmark_test_00429.router)
app.include_router(benchmark_test_00431.router)
app.include_router(benchmark_test_00435.router)
app.include_router(benchmark_test_00436.router)
app.include_router(benchmark_test_00437.router, prefix="/vehicles", tags=["vehicles"])
app.include_router(benchmark_test_00438.router, prefix="/warranties", tags=["warranties"])
app.include_router(benchmark_test_00439.router)
app.include_router(benchmark_test_00440.router)
app.include_router(benchmark_test_00442.router)
app.add_api_route("/departments/duplicate", benchmark_test_00443.duplicate_departments, methods=["POST"])
app.include_router(benchmark_test_00444.router)
app.include_router(benchmark_test_00445.router)
app.add_api_route("/deliveries/review", benchmark_test_00446.review_deliveries, methods=["POST"])
app.include_router(benchmark_test_00447.router, prefix="/subscriptions", tags=["subscriptions"])
app.include_router(benchmark_test_00449.router)
app.include_router(benchmark_test_00451.router)
app.add_api_route("/contracts/create", benchmark_test_00453.create_contracts, methods=["POST"])
app.include_router(benchmark_test_00455.router, prefix="/jobs", tags=["jobs"])
app.add_api_route("/grants/suspend", benchmark_test_00456.suspend_grants, methods=["POST"])
app.include_router(benchmark_test_00457.router)
app.include_router(benchmark_test_00458.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00459.router)
app.include_router(benchmark_test_00460.router, prefix="/claims", tags=["claims"])
app.include_router(benchmark_test_00462.router)
app.add_api_route("/leases/suspend", benchmark_test_00463.suspend_leases, methods=["POST"])
app.include_router(benchmark_test_00464.router)
app.add_api_route("/menus/plan", benchmark_test_00465.plan_menus, methods=["POST"])
app.include_router(benchmark_test_00466.router)
app.add_api_route("/returns/plan", benchmark_test_00467.plan_returns, methods=["POST"])
app.include_router(benchmark_test_00468.router, prefix="/facilities", tags=["facilities"])
app.include_router(benchmark_test_00469.router)
app.include_router(benchmark_test_00470.router)
app.include_router(benchmark_test_00471.router)
app.include_router(benchmark_test_00473.router)
app.include_router(benchmark_test_00474.router)
app.include_router(benchmark_test_00475.router, prefix="/agreements", tags=["agreements"])
app.include_router(benchmark_test_00476.router, prefix="/credits", tags=["credits"])
app.include_router(benchmark_test_00477.router)
app.include_router(benchmark_test_00478.router, prefix="/leases", tags=["leases"])
app.include_router(benchmark_test_00479.router, prefix="/lessons", tags=["lessons"])
app.include_router(benchmark_test_00480.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00481.router)
app.include_router(benchmark_test_00482.router, prefix="/listings", tags=["listings"])
app.include_router(benchmark_test_00484.router)
app.include_router(benchmark_test_00485.router, prefix="/menus", tags=["menus"])
app.include_router(benchmark_test_00487.router)
app.include_router(benchmark_test_00488.router, prefix="/itineraries", tags=["itineraries"])
app.add_api_route("/estimates/review", benchmark_test_00489.review_estimates, methods=["POST"])
app.include_router(benchmark_test_00490.router)
app.include_router(benchmark_test_00491.router)
app.include_router(benchmark_test_00492.router, prefix="/milestones", tags=["milestones"])
app.include_router(benchmark_test_00493.router, prefix="/enrollments", tags=["enrollments"])
app.include_router(benchmark_test_00494.router)
app.add_api_route("/bookings/rate", benchmark_test_00495.rate_bookings, methods=["POST"])
app.include_router(benchmark_test_00496.router)
app.add_api_route("/itineraries/list", benchmark_test_00497.list_itineraries, methods=["POST"])
app.include_router(benchmark_test_00498.router, prefix="/departments", tags=["departments"])
app.include_router(benchmark_test_00499.router, prefix="/lessons", tags=["lessons"])
app.include_router(benchmark_test_00500.router)
app.include_router(benchmark_test_00501.router)
app.include_router(benchmark_test_00502.router)
app.include_router(benchmark_test_00503.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00504.router)
app.add_api_route("/departments/reopen", benchmark_test_00505.reopen_departments, methods=["POST"])
app.include_router(benchmark_test_00506.router)
app.add_api_route("/grants/plan", benchmark_test_00508.plan_grants, methods=["POST"])
app.include_router(benchmark_test_00509.router)
app.include_router(benchmark_test_00510.router, prefix="/tenants", tags=["tenants"])
app.include_router(benchmark_test_00511.router)
app.include_router(benchmark_test_00512.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00513.router)
app.include_router(benchmark_test_00514.router)
app.include_router(benchmark_test_00516.router, prefix="/bookings", tags=["bookings"])
app.add_api_route("/surveys/pause", benchmark_test_00517.pause_surveys, methods=["POST"])
app.include_router(benchmark_test_00518.router)
app.include_router(benchmark_test_00519.router)
app.include_router(benchmark_test_00520.router)
app.include_router(benchmark_test_00521.router)
app.include_router(benchmark_test_00522.router, prefix="/branches", tags=["branches"])
app.include_router(benchmark_test_00523.router, prefix="/warranties", tags=["warranties"])
app.include_router(benchmark_test_00524.router)
app.add_api_route("/facilities/reconcile", benchmark_test_00525.reconcile_facilities, methods=["POST"])
app.include_router(benchmark_test_00526.router, prefix="/pickups", tags=["pickups"])
app.add_api_route("/addresses/schedule", benchmark_test_00527.schedule_addresses, methods=["POST"])
app.include_router(benchmark_test_00528.router)
app.include_router(benchmark_test_00529.router)
app.include_router(benchmark_test_00530.router)
app.add_api_route("/customers/merge", benchmark_test_00531.merge_customers, methods=["POST"])
app.include_router(benchmark_test_00532.router)
app.add_api_route("/reviews/rank", benchmark_test_00533.rank_reviews, methods=["POST"])
app.include_router(benchmark_test_00534.router)
app.include_router(benchmark_test_00535.router)
app.include_router(benchmark_test_00536.router)
app.add_api_route("/donations/close", benchmark_test_00538.close_donations, methods=["POST"])
app.add_api_route("/donations/close/draft", benchmark_test_00538.store_close_donations, methods=["POST"])
app.add_api_route("/benefits/lock", benchmark_test_00539.lock_benefits, methods=["POST"])
app.add_api_route("/benefits/lock/draft", benchmark_test_00539.store_lock_benefits, methods=["POST"])
app.include_router(benchmark_test_00541.router)
app.include_router(benchmark_test_00543.router)
app.include_router(benchmark_test_00544.router)
app.add_api_route("/clinics/reconcile", benchmark_test_00545.reconcile_clinics, methods=["POST"])
app.include_router(benchmark_test_00546.router)
app.include_router(benchmark_test_00547.router, prefix="/prices", tags=["prices"])
app.include_router(benchmark_test_00548.router)
app.add_api_route("/itineraries/reserve", benchmark_test_00549.reserve_itineraries, methods=["POST"])
app.add_api_route("/bookings/rank", benchmark_test_00551.rank_bookings, methods=["POST"])
app.add_api_route("/bookings/rank/draft", benchmark_test_00551.store_rank_bookings, methods=["POST"])
app.include_router(benchmark_test_00553.router, prefix="/deposits", tags=["deposits"])
app.include_router(benchmark_test_00554.router, prefix="/seasons", tags=["seasons"])
app.include_router(benchmark_test_00555.router)
app.include_router(benchmark_test_00556.router)
app.include_router(benchmark_test_00557.router)
app.include_router(benchmark_test_00559.router)
app.include_router(benchmark_test_00560.router, prefix="/prices", tags=["prices"])
app.include_router(benchmark_test_00561.router, prefix="/portfolios", tags=["portfolios"])
app.include_router(benchmark_test_00562.router)
app.include_router(benchmark_test_00563.router, prefix="/deposits", tags=["deposits"])
app.include_router(benchmark_test_00564.router, prefix="/badges", tags=["badges"])
app.include_router(benchmark_test_00565.router, prefix="/installments", tags=["installments"])
app.include_router(benchmark_test_00566.router)
app.include_router(benchmark_test_00568.router)
app.include_router(benchmark_test_00570.router)
app.include_router(benchmark_test_00571.router)
app.include_router(benchmark_test_00572.router)
app.include_router(benchmark_test_00573.router)
app.include_router(benchmark_test_00574.router)
app.include_router(benchmark_test_00576.router)
app.include_router(benchmark_test_00577.router, prefix="/packages", tags=["packages"])
app.include_router(benchmark_test_00578.router, prefix="/venues", tags=["venues"])
app.include_router(benchmark_test_00579.router)
app.include_router(benchmark_test_00580.router, prefix="/appointments", tags=["appointments"])
app.include_router(benchmark_test_00581.router)
app.include_router(benchmark_test_00583.router)
app.include_router(benchmark_test_00585.router)
app.include_router(benchmark_test_00586.router, prefix="/packages", tags=["packages"])
app.include_router(benchmark_test_00587.router, prefix="/tours", tags=["tours"])
app.include_router(benchmark_test_00588.router)
app.add_api_route("/expenses/show", benchmark_test_00589.show_expenses, methods=["POST"])
app.include_router(benchmark_test_00592.router, prefix="/periods", tags=["periods"])
app.include_router(benchmark_test_00593.router)
app.include_router(benchmark_test_00594.router, prefix="/vendors", tags=["vendors"])
app.add_api_route("/warranties/price", benchmark_test_00595.price_warranties, methods=["POST"])
app.include_router(benchmark_test_00597.router)
app.add_api_route("/branches/reserve", benchmark_test_00598.reserve_branches, methods=["POST"])
app.include_router(benchmark_test_00599.router, prefix="/visits", tags=["visits"])
app.add_api_route("/positions/cancel", benchmark_test_00600.cancel_positions, methods=["POST"])
app.add_api_route("/timesheets/close", benchmark_test_00601.close_timesheets, methods=["POST"])
app.include_router(benchmark_test_00603.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00604.router)
app.include_router(benchmark_test_00605.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00608.router, prefix="/tasks", tags=["tasks"])
app.add_api_route("/products/submit", benchmark_test_00612.submit_products, methods=["POST"])
app.include_router(benchmark_test_00613.router)
app.add_api_route("/pickups/create", benchmark_test_00614.create_pickups, methods=["POST"])
app.add_api_route("/wishlists/reconcile", benchmark_test_00615.reconcile_wishlists, methods=["POST"])
app.include_router(benchmark_test_00616.router, prefix="/shipments", tags=["shipments"])
app.add_api_route("/coupons/estimate", benchmark_test_00617.estimate_coupons, methods=["POST"])
app.include_router(benchmark_test_00621.router)
app.include_router(benchmark_test_00622.router, prefix="/tenants", tags=["tenants"])
app.include_router(benchmark_test_00624.router)
app.include_router(benchmark_test_00625.router, prefix="/lots", tags=["lots"])
app.add_api_route("/forecasts/unlock", benchmark_test_00627.unlock_forecasts, methods=["POST"])
app.include_router(benchmark_test_00628.router, prefix="/expenses", tags=["expenses"])
app.add_api_route("/partners/update", benchmark_test_00629.update_partners, methods=["POST"])
app.include_router(benchmark_test_00633.router, prefix="/benefits", tags=["benefits"])
app.include_router(benchmark_test_00634.router)
app.include_router(benchmark_test_00635.router)
app.include_router(benchmark_test_00636.router)
app.add_api_route("/tenants/unlock", benchmark_test_00637.unlock_tenants, methods=["POST"])
app.include_router(benchmark_test_00638.router, prefix="/expenses", tags=["expenses"])
app.include_router(benchmark_test_00639.router)
app.include_router(benchmark_test_00640.router)
app.add_api_route("/loans/tally", benchmark_test_00641.tally_loans, methods=["POST"])
app.add_api_route("/estimates/price", benchmark_test_00642.price_estimates, methods=["POST"])
app.add_api_route("/estimates/price/draft", benchmark_test_00642.store_price_estimates, methods=["POST"])
app.include_router(benchmark_test_00643.router)
app.include_router(benchmark_test_00644.router)
app.add_api_route("/dispatches/detail", benchmark_test_00645.detail_dispatches, methods=["POST"])
app.include_router(benchmark_test_00646.router)
app.include_router(benchmark_test_00647.router, prefix="/accounts", tags=["accounts"])
app.include_router(benchmark_test_00648.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00649.router, prefix="/leads", tags=["leads"])
app.include_router(benchmark_test_00650.router, prefix="/milestones", tags=["milestones"])
app.add_api_route("/expenses/pause", benchmark_test_00651.pause_expenses, methods=["POST"])
app.include_router(benchmark_test_00653.router)
app.add_api_route("/batches/schedule", benchmark_test_00655.schedule_batches, methods=["POST"])
app.add_api_route("/products/batch/{id:path}", benchmark_test_00656.batch_products, methods=["POST"])
app.include_router(benchmark_test_00657.router)
app.include_router(benchmark_test_00658.router, prefix="/customers", tags=["customers"])
app.include_router(benchmark_test_00660.router)
app.include_router(benchmark_test_00661.router)
app.include_router(benchmark_test_00662.router)
app.include_router(benchmark_test_00663.router, prefix="/units", tags=["units"])
app.add_api_route("/refunds/list", benchmark_test_00664.list_refunds, methods=["POST"])
app.include_router(benchmark_test_00665.router)
app.include_router(benchmark_test_00667.router, prefix="/units", tags=["units"])
app.include_router(benchmark_test_00668.router)
app.include_router(benchmark_test_00669.router)
app.include_router(benchmark_test_00670.router, prefix="/partners", tags=["partners"])
app.include_router(benchmark_test_00671.router, prefix="/clinics", tags=["clinics"])
app.include_router(benchmark_test_00672.router)
app.include_router(benchmark_test_00674.router)
app.include_router(benchmark_test_00675.router)
app.add_api_route("/fleets/detail", benchmark_test_00676.detail_fleets, methods=["POST"])
app.include_router(benchmark_test_00677.router)
app.include_router(benchmark_test_00678.router, prefix="/units", tags=["units"])
app.include_router(benchmark_test_00679.router, prefix="/workorders", tags=["workorders"])
app.include_router(benchmark_test_00680.router, prefix="/shipments", tags=["shipments"])
app.add_api_route("/seasons/batch", benchmark_test_00681.batch_seasons, methods=["POST"])
app.include_router(benchmark_test_00682.router)
app.include_router(benchmark_test_00683.router)
app.include_router(benchmark_test_00684.router, prefix="/quotes", tags=["quotes"])
app.include_router(benchmark_test_00685.router)
app.include_router(benchmark_test_00687.router)
app.include_router(benchmark_test_00688.router, prefix="/leads", tags=["leads"])
app.include_router(benchmark_test_00689.router, prefix="/units", tags=["units"])
app.add_api_route("/memberships/update", benchmark_test_00690.update_memberships, methods=["POST"])
app.include_router(benchmark_test_00691.router, prefix="/programs", tags=["programs"])
app.add_api_route("/positions/confirm", benchmark_test_00692.confirm_positions, methods=["POST"])
app.add_api_route("/venues/list", benchmark_test_00695.list_venues, methods=["POST"])
app.include_router(benchmark_test_00697.router)
app.include_router(benchmark_test_00699.router)
app.add_api_route("/vehicles/schedule", benchmark_test_00701.schedule_vehicles, methods=["POST"])
app.include_router(benchmark_test_00705.router)
app.add_api_route("/appointments/tally", benchmark_test_00706.tally_appointments, methods=["POST"])
app.include_router(benchmark_test_00707.router, prefix="/bids", tags=["bids"])
app.include_router(benchmark_test_00709.router)
app.include_router(benchmark_test_00710.router, prefix="/pledges", tags=["pledges"])
app.include_router(benchmark_test_00711.router)
app.include_router(benchmark_test_00712.router, prefix="/packages", tags=["packages"])
app.include_router(benchmark_test_00713.router)
app.include_router(benchmark_test_00714.router)
app.add_api_route("/donations/reschedule", benchmark_test_00715.reschedule_donations, methods=["POST"])
app.add_api_route("/donations/reschedule/draft", benchmark_test_00715.store_reschedule_donations, methods=["POST"])
app.include_router(benchmark_test_00716.router)
app.add_api_route("/articles/schedule", benchmark_test_00717.schedule_articles, methods=["POST"])
app.include_router(benchmark_test_00718.router, prefix="/tickets", tags=["tickets"])
app.include_router(benchmark_test_00720.router)
app.include_router(benchmark_test_00722.router, prefix="/clinics", tags=["clinics"])
app.add_api_route("/contacts/reopen", benchmark_test_00723.reopen_contacts, methods=["POST"])
app.include_router(benchmark_test_00724.router)
app.include_router(benchmark_test_00725.router, prefix="/venues", tags=["venues"])
app.include_router(benchmark_test_00727.router, prefix="/courses", tags=["courses"])
app.include_router(benchmark_test_00728.router)
app.include_router(benchmark_test_00729.router)
app.add_api_route("/pickups/hold", benchmark_test_00730.hold_pickups, methods=["POST"])
app.include_router(benchmark_test_00731.router)
app.include_router(benchmark_test_00732.router)
app.include_router(benchmark_test_00734.router)
app.include_router(benchmark_test_00735.router)
app.include_router(benchmark_test_00736.router)
app.include_router(benchmark_test_00737.router)
app.include_router(benchmark_test_00739.router, prefix="/facilities", tags=["facilities"])
app.add_api_route("/kits/split", benchmark_test_00740.split_kits, methods=["POST"])
app.include_router(benchmark_test_00741.router)
app.include_router(benchmark_test_00742.router, prefix="/locations", tags=["locations"])
app.include_router(benchmark_test_00743.router)
app.include_router(benchmark_test_00744.router)
app.include_router(benchmark_test_00745.router)
app.include_router(benchmark_test_00746.router, prefix="/rentals", tags=["rentals"])
app.include_router(benchmark_test_00747.router)
app.include_router(benchmark_test_00749.router)
app.include_router(benchmark_test_00751.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00753.router)
app.include_router(benchmark_test_00754.router)
app.include_router(benchmark_test_00755.router, prefix="/patients", tags=["patients"])
app.include_router(benchmark_test_00756.router, prefix="/listings", tags=["listings"])
app.add_api_route("/assets/transfer", benchmark_test_00757.transfer_assets, methods=["POST"])
app.include_router(benchmark_test_00759.router, prefix="/pledges", tags=["pledges"])
app.include_router(benchmark_test_00760.router)
app.include_router(benchmark_test_00761.router)
app.include_router(benchmark_test_00762.router)
app.add_api_route("/jobs/assign", benchmark_test_00763.assign_jobs, methods=["POST"])
app.add_api_route("/stores/batch", benchmark_test_00764.batch_stores, methods=["POST"])
app.add_api_route("/lessons/cancel", benchmark_test_00765.cancel_lessons, methods=["POST"])
app.include_router(benchmark_test_00766.router)
app.add_api_route("/donations/confirm", benchmark_test_00767.confirm_donations, methods=["POST"])
app.include_router(benchmark_test_00768.router, prefix="/balances", tags=["balances"])
app.include_router(benchmark_test_00770.router, prefix="/fleets", tags=["fleets"])
app.include_router(benchmark_test_00771.router, prefix="/rewards", tags=["rewards"])
app.add_api_route("/ratings/plan", benchmark_test_00772.plan_ratings, methods=["POST"])
app.include_router(benchmark_test_00774.router, prefix="/milestones", tags=["milestones"])
app.include_router(benchmark_test_00775.router, prefix="/warranties", tags=["warranties"])
app.include_router(benchmark_test_00776.router)
app.include_router(benchmark_test_00777.router)
app.include_router(benchmark_test_00778.router)
app.include_router(benchmark_test_00779.router)
app.include_router(benchmark_test_00780.router, prefix="/proposals", tags=["proposals"])
app.include_router(benchmark_test_00781.router, prefix="/expenses", tags=["expenses"])
app.include_router(benchmark_test_00782.router)
app.include_router(benchmark_test_00783.router, prefix="/purchases", tags=["purchases"])
app.include_router(benchmark_test_00784.router)
app.include_router(benchmark_test_00786.router)
app.add_api_route("/visits/archive", benchmark_test_00787.archive_visits, methods=["POST"])
app.include_router(benchmark_test_00788.router)
app.include_router(benchmark_test_00789.router)
app.include_router(benchmark_test_00790.router, prefix="/loans", tags=["loans"])
app.add_api_route("/milestones/estimate", benchmark_test_00791.estimate_milestones, methods=["POST"])
app.add_api_route("/reviews/rate", benchmark_test_00793.rate_reviews, methods=["POST"])
app.include_router(benchmark_test_00794.router)
app.include_router(benchmark_test_00795.router)
app.add_api_route("/wishlists/review", benchmark_test_00796.review_wishlists, methods=["POST"])
app.add_api_route("/shifts/merge", benchmark_test_00797.merge_shifts, methods=["POST"])
app.include_router(benchmark_test_00798.router)
app.include_router(benchmark_test_00799.router)
app.add_api_route("/trainings/resume", benchmark_test_00800.resume_trainings, methods=["POST"])
app.include_router(benchmark_test_00801.router, prefix="/rewards", tags=["rewards"])
app.add_api_route("/accounts/reopen", benchmark_test_00802.reopen_accounts, methods=["POST"])
app.include_router(benchmark_test_00804.router)
app.include_router(benchmark_test_00805.router, prefix="/tickets", tags=["tickets"])
app.include_router(benchmark_test_00806.router, prefix="/campaigns", tags=["campaigns"])
app.include_router(benchmark_test_00807.router)
app.include_router(benchmark_test_00808.router)
app.add_api_route("/branches/reassign", benchmark_test_00809.reassign_branches, methods=["POST"])
app.include_router(benchmark_test_00810.router)
app.include_router(benchmark_test_00811.router, prefix="/warehouses", tags=["warehouses"])
app.include_router(benchmark_test_00812.router, prefix="/tickets", tags=["tickets"])
app.add_api_route("/accounts/settle/{id:path}", benchmark_test_00813.settle_accounts, methods=["POST"])
app.include_router(benchmark_test_00814.router)
app.include_router(benchmark_test_00815.router, prefix="/teams", tags=["teams"])

api = APIRouter()
api.include_router(benchmark_test_00003.router)
api.include_router(benchmark_test_00006.router)
api.include_router(benchmark_test_00007.router)
api.include_router(benchmark_test_00009.router)
api.include_router(benchmark_test_00016.router)
api.include_router(benchmark_test_00017.router)
api.include_router(benchmark_test_00024.router)
api.include_router(benchmark_test_00028.router)
api.include_router(benchmark_test_00030.router)
api.include_router(benchmark_test_00032.router)
api.include_router(benchmark_test_00036.router)
api.include_router(benchmark_test_00037.router)
api.include_router(benchmark_test_00038.router)
api.include_router(benchmark_test_00047.router)
api.include_router(benchmark_test_00051.router)
api.include_router(benchmark_test_00059.router)
api.include_router(benchmark_test_00060.router)
api.include_router(benchmark_test_00064.router)
api.include_router(benchmark_test_00070.router)
api.include_router(benchmark_test_00073.router)
api.include_router(benchmark_test_00082.router)
api.include_router(benchmark_test_00094.router)
api.include_router(benchmark_test_00109.router)
api.include_router(benchmark_test_00119.router)
api.include_router(benchmark_test_00125.router)
api.include_router(benchmark_test_00133.router)
api.include_router(benchmark_test_00140.router)
api.include_router(benchmark_test_00143.router)
api.include_router(benchmark_test_00147.router)
api.include_router(benchmark_test_00149.router)
api.include_router(benchmark_test_00154.router)
api.include_router(benchmark_test_00163.router)
api.include_router(benchmark_test_00164.router)
api.include_router(benchmark_test_00166.router)
api.include_router(benchmark_test_00169.router)
api.include_router(benchmark_test_00170.router)
api.include_router(benchmark_test_00172.router)
api.include_router(benchmark_test_00177.router)
api.include_router(benchmark_test_00180.router)
api.include_router(benchmark_test_00184.router)
api.include_router(benchmark_test_00186.router)
api.include_router(benchmark_test_00194.router)
api.include_router(benchmark_test_00203.router)
api.include_router(benchmark_test_00206.router)
api.include_router(benchmark_test_00230.router)
api.include_router(benchmark_test_00232.router)
api.include_router(benchmark_test_00236.router)
api.include_router(benchmark_test_00240.router)
api.include_router(benchmark_test_00242.router)
api.include_router(benchmark_test_00243.router)
api.include_router(benchmark_test_00245.router)
api.include_router(benchmark_test_00250.router)
api.include_router(benchmark_test_00254.router)
api.include_router(benchmark_test_00269.router)
api.include_router(benchmark_test_00271.router)
api.include_router(benchmark_test_00273.router)
api.include_router(benchmark_test_00277.router)
api.include_router(benchmark_test_00279.router)
api.include_router(benchmark_test_00286.router)
api.include_router(benchmark_test_00295.router)
api.include_router(benchmark_test_00300.router)
api.include_router(benchmark_test_00303.router)
api.include_router(benchmark_test_00305.router)
api.include_router(benchmark_test_00306.router)
api.include_router(benchmark_test_00314.router)
api.include_router(benchmark_test_00315.router)
api.include_router(benchmark_test_00317.router)
api.include_router(benchmark_test_00330.router)
api.include_router(benchmark_test_00334.router)
api.include_router(benchmark_test_00339.router)
api.include_router(benchmark_test_00340.router)
api.include_router(benchmark_test_00352.router)
api.include_router(benchmark_test_00353.router)
api.include_router(benchmark_test_00356.router)
api.include_router(benchmark_test_00360.router)
api.include_router(benchmark_test_00364.router)
api.include_router(benchmark_test_00368.router)
api.include_router(benchmark_test_00369.router)
api.include_router(benchmark_test_00370.router)
api.include_router(benchmark_test_00376.router)
api.include_router(benchmark_test_00386.router)
api.include_router(benchmark_test_00402.router)
api.include_router(benchmark_test_00413.router)
api.include_router(benchmark_test_00415.router)
api.include_router(benchmark_test_00417.router)
api.include_router(benchmark_test_00423.router)
api.include_router(benchmark_test_00425.router)
api.include_router(benchmark_test_00430.router)
api.include_router(benchmark_test_00432.router)
api.include_router(benchmark_test_00433.router)
api.include_router(benchmark_test_00434.router)
api.include_router(benchmark_test_00441.router)
api.include_router(benchmark_test_00448.router)
api.include_router(benchmark_test_00450.router)
api.include_router(benchmark_test_00452.router)
api.include_router(benchmark_test_00454.router)
api.include_router(benchmark_test_00461.router)
api.include_router(benchmark_test_00472.router)
api.include_router(benchmark_test_00483.router)
api.include_router(benchmark_test_00486.router)
api.include_router(benchmark_test_00507.router)
api.include_router(benchmark_test_00515.router)
api.include_router(benchmark_test_00537.router)
api.include_router(benchmark_test_00540.router)
api.include_router(benchmark_test_00542.router)
api.include_router(benchmark_test_00550.router)
api.include_router(benchmark_test_00552.router)
api.include_router(benchmark_test_00558.router)
api.include_router(benchmark_test_00567.router)
api.include_router(benchmark_test_00569.router)
api.include_router(benchmark_test_00575.router)
api.include_router(benchmark_test_00582.router)
api.include_router(benchmark_test_00584.router)
api.include_router(benchmark_test_00590.router)
api.include_router(benchmark_test_00591.router)
api.include_router(benchmark_test_00596.router)
api.include_router(benchmark_test_00602.router)
api.include_router(benchmark_test_00606.router)
api.include_router(benchmark_test_00607.router)
api.include_router(benchmark_test_00609.router)
api.include_router(benchmark_test_00610.router)
api.include_router(benchmark_test_00611.router)
api.include_router(benchmark_test_00618.router)
api.include_router(benchmark_test_00619.router)
api.include_router(benchmark_test_00620.router)
api.include_router(benchmark_test_00623.router)
api.include_router(benchmark_test_00626.router)
api.include_router(benchmark_test_00630.router)
api.include_router(benchmark_test_00631.router)
api.include_router(benchmark_test_00632.router)
api.include_router(benchmark_test_00652.router)
api.include_router(benchmark_test_00654.router)
api.include_router(benchmark_test_00659.router)
api.include_router(benchmark_test_00666.router)
api.include_router(benchmark_test_00673.router)
api.include_router(benchmark_test_00686.router)
api.include_router(benchmark_test_00693.router)
api.include_router(benchmark_test_00694.router)
api.include_router(benchmark_test_00696.router)
api.include_router(benchmark_test_00698.router)
api.include_router(benchmark_test_00700.router)
api.include_router(benchmark_test_00702.router)
api.include_router(benchmark_test_00703.router)
api.include_router(benchmark_test_00704.router)
api.include_router(benchmark_test_00708.router)
api.include_router(benchmark_test_00719.router)
api.include_router(benchmark_test_00721.router)
api.include_router(benchmark_test_00726.router)
api.include_router(benchmark_test_00733.router)
api.include_router(benchmark_test_00738.router)
api.include_router(benchmark_test_00748.router)
api.include_router(benchmark_test_00750.router)
api.include_router(benchmark_test_00752.router)
api.include_router(benchmark_test_00758.router)
api.include_router(benchmark_test_00769.router)
api.include_router(benchmark_test_00773.router)
api.include_router(benchmark_test_00785.router)
api.include_router(benchmark_test_00792.router)
api.include_router(benchmark_test_00803.router)
api.include_router(benchmark_test_00816.router)
app.include_router(api)
