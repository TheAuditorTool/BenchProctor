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
import benchmark_test_00817
import benchmark_test_00818
import benchmark_test_00819
import benchmark_test_00820
import benchmark_test_00821
import benchmark_test_00822
import benchmark_test_00823
import benchmark_test_00824
import benchmark_test_00825
import benchmark_test_00826
import benchmark_test_00827
import benchmark_test_00828
import benchmark_test_00829
import benchmark_test_00830
import benchmark_test_00831
import benchmark_test_00832
import benchmark_test_00833
import benchmark_test_00834
import benchmark_test_00835
import benchmark_test_00836
import benchmark_test_00837
import benchmark_test_00838
import benchmark_test_00839
import benchmark_test_00840
import benchmark_test_00841
import benchmark_test_00842
import benchmark_test_00843
import benchmark_test_00844
import benchmark_test_00845
import benchmark_test_00846
import benchmark_test_00847
import benchmark_test_00848
import benchmark_test_00849
import benchmark_test_00850
import benchmark_test_00851
import benchmark_test_00852
import benchmark_test_00853
import benchmark_test_00854
import benchmark_test_00855
import benchmark_test_00856
import benchmark_test_00857
import benchmark_test_00858
import benchmark_test_00859
import benchmark_test_00860
import benchmark_test_00861
import benchmark_test_00862
import benchmark_test_00863
import benchmark_test_00864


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


app.include_router(benchmark_test_00001.router, prefix="/bids", tags=["bids"])
app.include_router(benchmark_test_00002.router, prefix="/trainings", tags=["trainings"])
app.include_router(benchmark_test_00004.router, prefix="/reservations", tags=["reservations"])
app.include_router(benchmark_test_00005.router, prefix="/installments", tags=["installments"])
app.include_router(benchmark_test_00006.router, prefix="/benefits", tags=["benefits"])
app.include_router(benchmark_test_00011.router, prefix="/events", tags=["events"])
app.include_router(benchmark_test_00013.router, prefix="/venues", tags=["venues"])
app.include_router(benchmark_test_00014.router, prefix="/timesheets", tags=["timesheets"])
app.include_router(benchmark_test_00015.router, prefix="/balances", tags=["balances"])
app.include_router(benchmark_test_00016.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00018.router, prefix="/tickets", tags=["tickets"])
app.include_router(benchmark_test_00019.router, prefix="/quotes", tags=["quotes"])
app.include_router(benchmark_test_00020.router, prefix="/guests", tags=["guests"])
app.include_router(benchmark_test_00021.router, prefix="/parcels", tags=["parcels"])
app.include_router(benchmark_test_00022.router, prefix="/kits", tags=["kits"])
app.include_router(benchmark_test_00024.router, prefix="/payouts", tags=["payouts"])
app.add_api_route("/periods/cancel", benchmark_test_00027.cancel_periods, methods=["POST"])
app.include_router(benchmark_test_00030.router, prefix="/allocations", tags=["allocations"])
app.include_router(benchmark_test_00033.router, prefix="/pledges", tags=["pledges"])
app.include_router(benchmark_test_00036.router, prefix="/estimates", tags=["estimates"])
app.add_api_route("/trainings/finalize", benchmark_test_00038.finalize_trainings, methods=["POST"])
app.include_router(benchmark_test_00040.router, prefix="/milestones", tags=["milestones"])
app.include_router(benchmark_test_00041.router, prefix="/clinics", tags=["clinics"])
app.include_router(benchmark_test_00042.router, prefix="/menus", tags=["menus"])
app.include_router(benchmark_test_00043.router)
app.add_api_route("/addresses/update", benchmark_test_00045.update_addresses, methods=["POST"])
app.include_router(benchmark_test_00047.router)
app.include_router(benchmark_test_00048.router, prefix="/devices", tags=["devices"])
app.include_router(benchmark_test_00049.router, prefix="/channels", tags=["channels"])
app.include_router(benchmark_test_00050.router, prefix="/periods", tags=["periods"])
app.add_api_route("/programs/rank", benchmark_test_00052.rank_programs, methods=["POST"])
app.include_router(benchmark_test_00057.router, prefix="/workorders", tags=["workorders"])
app.include_router(benchmark_test_00060.router, prefix="/donations", tags=["donations"])
app.include_router(benchmark_test_00061.router, prefix="/proposals", tags=["proposals"])
app.add_api_route("/vehicles/unlock", benchmark_test_00062.unlock_vehicles, methods=["POST"])
app.include_router(benchmark_test_00064.router)
app.include_router(benchmark_test_00065.router, prefix="/carts", tags=["carts"])
app.include_router(benchmark_test_00066.router)
app.add_api_route("/surveys/pin", benchmark_test_00067.pin_surveys, methods=["POST"])
app.add_api_route("/fulfillments/activate", benchmark_test_00068.activate_fulfillments, methods=["POST"])
app.include_router(benchmark_test_00071.router, prefix="/promotions", tags=["promotions"])
app.include_router(benchmark_test_00072.router, prefix="/bookings", tags=["bookings"])
app.include_router(benchmark_test_00073.router)
app.include_router(benchmark_test_00074.router, prefix="/guests", tags=["guests"])
app.include_router(benchmark_test_00075.router, prefix="/leads", tags=["leads"])
app.include_router(benchmark_test_00076.router)
app.add_api_route("/prices/show", benchmark_test_00077.show_prices, methods=["POST"])
app.include_router(benchmark_test_00078.router)
app.add_api_route("/rosters/split", benchmark_test_00079.split_rosters, methods=["POST"])
app.include_router(benchmark_test_00084.router)
app.include_router(benchmark_test_00085.router)
app.include_router(benchmark_test_00086.router, prefix="/balances", tags=["balances"])
app.include_router(benchmark_test_00087.router, prefix="/terms", tags=["terms"])
app.add_api_route("/timesheets/detail", benchmark_test_00088.detail_timesheets, methods=["POST"])
app.include_router(benchmark_test_00089.router, prefix="/patients", tags=["patients"])
app.add_api_route("/receipts/rank", benchmark_test_00090.rank_receipts, methods=["POST"])
app.include_router(benchmark_test_00091.router)
app.include_router(benchmark_test_00092.router)
app.add_api_route("/vehicles/duplicate", benchmark_test_00093.duplicate_vehicles, methods=["POST"])
app.add_api_route("/leads/submit", benchmark_test_00095.submit_leads, methods=["POST"])
app.add_api_route("/leads/submit/draft", benchmark_test_00095.store_submit_leads, methods=["POST"])
app.include_router(benchmark_test_00097.router, prefix="/tickets", tags=["tickets"])
app.add_api_route("/positions/unlock", benchmark_test_00098.unlock_positions, methods=["POST"])
app.add_api_route("/pickups/unlock", benchmark_test_00099.unlock_pickups, methods=["POST"])
app.add_api_route("/drivers/restore", benchmark_test_00100.restore_drivers, methods=["POST"])
app.add_api_route("/kits/rate", benchmark_test_00101.rate_kits, methods=["POST"])
app.add_api_route("/packages/submit", benchmark_test_00102.submit_packages, methods=["POST"])
app.include_router(benchmark_test_00103.router)
app.include_router(benchmark_test_00104.router)
app.add_api_route("/assets/assign", benchmark_test_00106.assign_assets, methods=["POST"])
app.add_api_route("/facilities/archive", benchmark_test_00107.archive_facilities, methods=["POST"])
app.include_router(benchmark_test_00108.router)
app.add_api_route("/agreements/list", benchmark_test_00109.list_agreements, methods=["POST"])
app.include_router(benchmark_test_00110.router, prefix="/warehouses", tags=["warehouses"])
app.include_router(benchmark_test_00111.router)
app.add_api_route("/credits/tally/{id:path}", benchmark_test_00112.tally_credits, methods=["POST"])
app.include_router(benchmark_test_00113.router)
app.include_router(benchmark_test_00114.router)
app.add_api_route("/ratings/detail", benchmark_test_00115.detail_ratings, methods=["POST"])
app.add_api_route("/carts/estimate/{id:path}", benchmark_test_00116.estimate_carts, methods=["POST"])
app.include_router(benchmark_test_00117.router, prefix="/departments", tags=["departments"])
app.add_api_route("/articles/show", benchmark_test_00118.show_articles, methods=["POST"])
app.include_router(benchmark_test_00119.router, prefix="/tickets", tags=["tickets"])
app.include_router(benchmark_test_00120.router)
app.include_router(benchmark_test_00121.router)
app.include_router(benchmark_test_00122.router)
app.add_api_route("/tasks/restore", benchmark_test_00124.restore_tasks, methods=["POST"])
app.add_api_route("/inspections/plan", benchmark_test_00126.plan_inspections, methods=["POST"])
app.add_api_route("/inspections/plan/draft", benchmark_test_00126.store_plan_inspections, methods=["POST"])
app.include_router(benchmark_test_00128.router, prefix="/proposals", tags=["proposals"])
app.include_router(benchmark_test_00130.router)
app.include_router(benchmark_test_00131.router)
app.add_api_route("/reviews/suspend", benchmark_test_00132.suspend_reviews, methods=["POST"])
app.add_api_route("/returns/schedule", benchmark_test_00133.schedule_returns, methods=["POST"])
app.add_api_route("/carts/tally", benchmark_test_00134.tally_carts, methods=["POST"])
app.include_router(benchmark_test_00135.router)
app.include_router(benchmark_test_00136.router)
app.include_router(benchmark_test_00137.router, prefix="/donations", tags=["donations"])
app.include_router(benchmark_test_00138.router, prefix="/seasons", tags=["seasons"])
app.add_api_route("/bids/archive", benchmark_test_00139.archive_bids, methods=["POST"])
app.add_api_route("/warehouses/confirm", benchmark_test_00140.confirm_warehouses, methods=["POST"])
app.include_router(benchmark_test_00141.router)
app.add_api_route("/rentals/archive", benchmark_test_00142.archive_rentals, methods=["POST"])
app.include_router(benchmark_test_00143.router)
app.include_router(benchmark_test_00145.router)
app.include_router(benchmark_test_00146.router)
app.add_api_route("/receipts/detail", benchmark_test_00147.detail_receipts, methods=["POST"])
app.include_router(benchmark_test_00148.router)
app.add_api_route("/tenants/resume", benchmark_test_00149.resume_tenants, methods=["POST"])
app.include_router(benchmark_test_00150.router, prefix="/workorders", tags=["workorders"])
app.include_router(benchmark_test_00152.router)
app.include_router(benchmark_test_00153.router)
app.include_router(benchmark_test_00154.router)
app.add_api_route("/products/update", benchmark_test_00155.update_products, methods=["POST"])
app.include_router(benchmark_test_00156.router)
app.include_router(benchmark_test_00157.router, prefix="/lessons", tags=["lessons"])
app.include_router(benchmark_test_00159.router)
app.include_router(benchmark_test_00160.router)
app.include_router(benchmark_test_00161.router, prefix="/proposals", tags=["proposals"])
app.include_router(benchmark_test_00162.router)
app.include_router(benchmark_test_00163.router)
app.add_api_route("/batches/hold", benchmark_test_00164.hold_batches, methods=["POST"])
app.include_router(benchmark_test_00165.router)
app.include_router(benchmark_test_00166.router)
app.include_router(benchmark_test_00167.router, prefix="/menus", tags=["menus"])
app.include_router(benchmark_test_00168.router)
app.include_router(benchmark_test_00169.router)
app.include_router(benchmark_test_00170.router)
app.include_router(benchmark_test_00171.router)
app.add_api_route("/claims/schedule", benchmark_test_00172.schedule_claims, methods=["POST"])
app.include_router(benchmark_test_00173.router)
app.include_router(benchmark_test_00174.router)
app.include_router(benchmark_test_00175.router, prefix="/quotes", tags=["quotes"])
app.add_api_route("/orders/track", benchmark_test_00176.track_orders, methods=["POST"])
app.include_router(benchmark_test_00177.router)
app.include_router(benchmark_test_00178.router)
app.include_router(benchmark_test_00179.router)
app.include_router(benchmark_test_00180.router)
app.include_router(benchmark_test_00181.router)
app.include_router(benchmark_test_00182.router)
app.add_api_route("/patients/create", benchmark_test_00183.create_patients, methods=["POST"])
app.include_router(benchmark_test_00185.router)
app.include_router(benchmark_test_00186.router)
app.add_api_route("/menus/plan", benchmark_test_00187.plan_menus, methods=["POST"])
app.include_router(benchmark_test_00188.router)
app.include_router(benchmark_test_00189.router)
app.add_api_route("/vendors/finalize", benchmark_test_00190.finalize_vendors, methods=["POST"])
app.include_router(benchmark_test_00191.router)
app.add_api_route("/reviews/archive", benchmark_test_00192.archive_reviews, methods=["POST"])
app.include_router(benchmark_test_00193.router)
app.include_router(benchmark_test_00194.router)
app.include_router(benchmark_test_00195.router)
app.include_router(benchmark_test_00196.router)
app.include_router(benchmark_test_00197.router)
app.include_router(benchmark_test_00198.router)
app.include_router(benchmark_test_00199.router, prefix="/departments", tags=["departments"])
app.include_router(benchmark_test_00200.router)
app.include_router(benchmark_test_00201.router)
app.include_router(benchmark_test_00202.router)
app.include_router(benchmark_test_00203.router, prefix="/positions", tags=["positions"])
app.include_router(benchmark_test_00205.router)
app.add_api_route("/donations/prioritize", benchmark_test_00207.prioritize_donations, methods=["POST"])
app.include_router(benchmark_test_00209.router, prefix="/payouts", tags=["payouts"])
app.include_router(benchmark_test_00210.router)
app.include_router(benchmark_test_00211.router)
app.include_router(benchmark_test_00212.router)
app.include_router(benchmark_test_00213.router)
app.add_api_route("/proposals/finalize", benchmark_test_00214.finalize_proposals, methods=["POST"])
app.include_router(benchmark_test_00215.router)
app.include_router(benchmark_test_00216.router, prefix="/ratings", tags=["ratings"])
app.include_router(benchmark_test_00217.router)
app.include_router(benchmark_test_00218.router)
app.include_router(benchmark_test_00219.router)
app.add_api_route("/expenses/tally", benchmark_test_00220.tally_expenses, methods=["POST"])
app.include_router(benchmark_test_00221.router)
app.add_api_route("/deposits/suspend", benchmark_test_00222.suspend_deposits, methods=["POST"])
app.include_router(benchmark_test_00223.router)
app.include_router(benchmark_test_00224.router)
app.add_api_route("/prescriptions/notify/{id:path}", benchmark_test_00225.notify_prescriptions, methods=["POST"])
app.include_router(benchmark_test_00226.router)
app.include_router(benchmark_test_00227.router)
app.add_api_route("/departments/detail", benchmark_test_00228.detail_departments, methods=["POST"])
app.include_router(benchmark_test_00229.router)
app.include_router(benchmark_test_00231.router)
app.include_router(benchmark_test_00232.router, prefix="/contacts", tags=["contacts"])
app.add_api_route("/patients/estimate", benchmark_test_00233.estimate_patients, methods=["POST"])
app.add_api_route("/leases/summarize", benchmark_test_00234.summarize_leases, methods=["POST"])
app.include_router(benchmark_test_00235.router)
app.include_router(benchmark_test_00236.router, prefix="/budgets", tags=["budgets"])
app.include_router(benchmark_test_00237.router)
app.include_router(benchmark_test_00238.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00239.router, prefix="/collections", tags=["collections"])
app.include_router(benchmark_test_00240.router)
app.include_router(benchmark_test_00241.router)
app.include_router(benchmark_test_00242.router)
app.include_router(benchmark_test_00243.router)
app.include_router(benchmark_test_00244.router)
app.include_router(benchmark_test_00245.router)
app.include_router(benchmark_test_00246.router, prefix="/subscriptions", tags=["subscriptions"])
app.include_router(benchmark_test_00247.router)
app.include_router(benchmark_test_00248.router, prefix="/loans", tags=["loans"])
app.include_router(benchmark_test_00249.router)
app.include_router(benchmark_test_00250.router)
app.include_router(benchmark_test_00251.router)
app.include_router(benchmark_test_00252.router)
app.include_router(benchmark_test_00253.router, prefix="/warranties", tags=["warranties"])
app.include_router(benchmark_test_00254.router)
app.include_router(benchmark_test_00255.router)
app.include_router(benchmark_test_00256.router)
app.include_router(benchmark_test_00258.router)
app.include_router(benchmark_test_00259.router)
app.include_router(benchmark_test_00260.router)
app.include_router(benchmark_test_00262.router)
app.include_router(benchmark_test_00263.router)
app.include_router(benchmark_test_00264.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00265.router)
app.add_api_route("/budgets/reassign/{id:path}", benchmark_test_00266.reassign_budgets, methods=["POST"])
app.add_api_route("/visits/estimate", benchmark_test_00267.estimate_visits, methods=["POST"])
app.include_router(benchmark_test_00268.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00269.router)
app.include_router(benchmark_test_00270.router)
app.add_api_route("/appointments/price", benchmark_test_00273.price_appointments, methods=["POST"])
app.add_api_route("/courses/finalize", benchmark_test_00274.finalize_courses, methods=["POST"])
app.include_router(benchmark_test_00275.router)
app.include_router(benchmark_test_00276.router)
app.add_api_route("/categories/settle", benchmark_test_00277.settle_categories, methods=["POST"])
app.add_api_route("/categories/plan", benchmark_test_00278.plan_categories, methods=["POST"])
app.include_router(benchmark_test_00279.router, prefix="/leads", tags=["leads"])
app.add_api_route("/receipts/activate", benchmark_test_00280.activate_receipts, methods=["POST"])
app.include_router(benchmark_test_00281.router)
app.include_router(benchmark_test_00282.router, prefix="/branches", tags=["branches"])
app.add_api_route("/transfers/rank", benchmark_test_00285.rank_transfers, methods=["POST"])
app.include_router(benchmark_test_00286.router)
app.include_router(benchmark_test_00288.router, prefix="/devices", tags=["devices"])
app.add_api_route("/orders/list", benchmark_test_00290.list_orders, methods=["POST"])
app.include_router(benchmark_test_00291.router)
app.include_router(benchmark_test_00292.router)
app.include_router(benchmark_test_00293.router)
app.add_api_route("/rewards/show", benchmark_test_00294.show_rewards, methods=["POST"])
app.include_router(benchmark_test_00295.router, prefix="/clinics", tags=["clinics"])
app.include_router(benchmark_test_00296.router)
app.add_api_route("/inspections/extend", benchmark_test_00297.extend_inspections, methods=["POST"])
app.include_router(benchmark_test_00298.router, prefix="/receipts", tags=["receipts"])
app.include_router(benchmark_test_00299.router, prefix="/devices", tags=["devices"])
app.include_router(benchmark_test_00300.router, prefix="/positions", tags=["positions"])
app.include_router(benchmark_test_00301.router, prefix="/menus", tags=["menus"])
app.include_router(benchmark_test_00302.router, prefix="/shifts", tags=["shifts"])
app.include_router(benchmark_test_00303.router)
app.include_router(benchmark_test_00304.router)
app.include_router(benchmark_test_00305.router, prefix="/discounts", tags=["discounts"])
app.include_router(benchmark_test_00307.router)
app.include_router(benchmark_test_00308.router)
app.include_router(benchmark_test_00311.router)
app.include_router(benchmark_test_00312.router)
app.include_router(benchmark_test_00313.router)
app.include_router(benchmark_test_00314.router, prefix="/purchases", tags=["purchases"])
app.include_router(benchmark_test_00315.router)
app.add_api_route("/plans/detail", benchmark_test_00316.detail_plans, methods=["POST"])
app.include_router(benchmark_test_00317.router, prefix="/budgets", tags=["budgets"])
app.include_router(benchmark_test_00318.router)
app.add_api_route("/shipments/finalize", benchmark_test_00320.finalize_shipments, methods=["POST"])
app.include_router(benchmark_test_00321.router, prefix="/channels", tags=["channels"])
app.include_router(benchmark_test_00322.router)
app.include_router(benchmark_test_00324.router)
app.include_router(benchmark_test_00326.router)
app.add_api_route("/batches/duplicate", benchmark_test_00327.duplicate_batches, methods=["POST"])
app.include_router(benchmark_test_00328.router)
app.include_router(benchmark_test_00329.router, prefix="/fulfillments", tags=["fulfillments"])
app.include_router(benchmark_test_00330.router)
app.add_api_route("/reviews/submit", benchmark_test_00331.submit_reviews, methods=["POST"])
app.include_router(benchmark_test_00332.router, prefix="/loans", tags=["loans"])
app.include_router(benchmark_test_00333.router)
app.include_router(benchmark_test_00334.router)
app.include_router(benchmark_test_00335.router)
app.include_router(benchmark_test_00336.router, prefix="/assets", tags=["assets"])
app.add_api_route("/tasks/batch", benchmark_test_00338.batch_tasks, methods=["POST"])
app.include_router(benchmark_test_00339.router)
app.include_router(benchmark_test_00340.router)
app.include_router(benchmark_test_00341.router, prefix="/payouts", tags=["payouts"])
app.include_router(benchmark_test_00342.router)
app.include_router(benchmark_test_00345.router)
app.add_api_route("/packages/merge/{id:path}", benchmark_test_00346.merge_packages, methods=["POST"])
app.include_router(benchmark_test_00347.router)
app.include_router(benchmark_test_00348.router)
app.include_router(benchmark_test_00349.router, prefix="/campaigns", tags=["campaigns"])
app.include_router(benchmark_test_00352.router)
app.include_router(benchmark_test_00355.router, prefix="/tenants", tags=["tenants"])
app.include_router(benchmark_test_00356.router, prefix="/parcels", tags=["parcels"])
app.include_router(benchmark_test_00357.router)
app.include_router(benchmark_test_00358.router)
app.include_router(benchmark_test_00359.router)
app.add_api_route("/agreements/reschedule", benchmark_test_00360.reschedule_agreements, methods=["POST"])
app.include_router(benchmark_test_00361.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00362.router, prefix="/kits", tags=["kits"])
app.include_router(benchmark_test_00363.router, prefix="/dispatches", tags=["dispatches"])
app.include_router(benchmark_test_00364.router)
app.include_router(benchmark_test_00365.router, prefix="/fleets", tags=["fleets"])
app.include_router(benchmark_test_00367.router)
app.include_router(benchmark_test_00368.router)
app.include_router(benchmark_test_00369.router)
app.include_router(benchmark_test_00370.router, prefix="/clinics", tags=["clinics"])
app.include_router(benchmark_test_00372.router)
app.add_api_route("/proposals/approve", benchmark_test_00373.approve_proposals, methods=["POST"])
app.include_router(benchmark_test_00374.router, prefix="/warehouses", tags=["warehouses"])
app.include_router(benchmark_test_00375.router, prefix="/orders", tags=["orders"])
app.include_router(benchmark_test_00376.router)
app.add_api_route("/bids/submit", benchmark_test_00377.submit_bids, methods=["POST"])
app.include_router(benchmark_test_00378.router, prefix="/payments", tags=["payments"])
app.include_router(benchmark_test_00379.router)
app.include_router(benchmark_test_00380.router)
app.include_router(benchmark_test_00381.router)
app.include_router(benchmark_test_00383.router, prefix="/contacts", tags=["contacts"])
app.include_router(benchmark_test_00384.router)
app.add_api_route("/benefits/summarize", benchmark_test_00385.summarize_benefits, methods=["POST"])
app.add_api_route("/dispatches/split", benchmark_test_00386.split_dispatches, methods=["POST"])
app.add_api_route("/bids/cancel", benchmark_test_00389.cancel_bids, methods=["POST"])
app.include_router(benchmark_test_00390.router)
app.include_router(benchmark_test_00391.router)
app.include_router(benchmark_test_00392.router, prefix="/coupons", tags=["coupons"])
app.include_router(benchmark_test_00393.router, prefix="/programs", tags=["programs"])
app.add_api_route("/shipments/approve", benchmark_test_00395.approve_shipments, methods=["POST"])
app.include_router(benchmark_test_00396.router)
app.add_api_route("/budgets/batch", benchmark_test_00397.batch_budgets, methods=["POST"])
app.include_router(benchmark_test_00398.router)
app.include_router(benchmark_test_00399.router)
app.include_router(benchmark_test_00400.router, prefix="/parcels", tags=["parcels"])
app.include_router(benchmark_test_00401.router, prefix="/deposits", tags=["deposits"])
app.include_router(benchmark_test_00402.router)
app.include_router(benchmark_test_00403.router)
app.include_router(benchmark_test_00404.router)
app.include_router(benchmark_test_00406.router)
app.include_router(benchmark_test_00407.router)
app.include_router(benchmark_test_00408.router)
app.include_router(benchmark_test_00409.router)
app.add_api_route("/deliveries/tally", benchmark_test_00410.tally_deliveries, methods=["POST"])
app.add_api_route("/milestones/schedule", benchmark_test_00411.schedule_milestones, methods=["POST"])
app.include_router(benchmark_test_00412.router)
app.include_router(benchmark_test_00414.router, prefix="/jobs", tags=["jobs"])
app.add_api_route("/leads/batch", benchmark_test_00415.batch_leads, methods=["POST"])
app.include_router(benchmark_test_00416.router, prefix="/teams", tags=["teams"])
app.include_router(benchmark_test_00418.router)
app.include_router(benchmark_test_00419.router, prefix="/prices", tags=["prices"])
app.include_router(benchmark_test_00421.router, prefix="/vouchers", tags=["vouchers"])
app.include_router(benchmark_test_00423.router, prefix="/segments", tags=["segments"])
app.include_router(benchmark_test_00424.router)
app.include_router(benchmark_test_00425.router)
app.add_api_route("/itineraries/tally", benchmark_test_00428.tally_itineraries, methods=["POST"])
app.include_router(benchmark_test_00429.router, prefix="/promotions", tags=["promotions"])
app.include_router(benchmark_test_00430.router, prefix="/menus", tags=["menus"])
app.add_api_route("/carriers/reopen/{id:path}", benchmark_test_00431.reopen_carriers, methods=["POST"])
app.add_api_route("/positions/transfer", benchmark_test_00432.transfer_positions, methods=["POST"])
app.include_router(benchmark_test_00433.router)
app.include_router(benchmark_test_00435.router)
app.include_router(benchmark_test_00436.router)
app.include_router(benchmark_test_00437.router, prefix="/orders", tags=["orders"])
app.add_api_route("/dispatches/hold", benchmark_test_00438.hold_dispatches, methods=["POST"])
app.include_router(benchmark_test_00439.router)
app.include_router(benchmark_test_00441.router)
app.add_api_route("/warranties/rate", benchmark_test_00444.rate_warranties, methods=["POST"])
app.include_router(benchmark_test_00445.router)
app.include_router(benchmark_test_00446.router)
app.include_router(benchmark_test_00447.router)
app.include_router(benchmark_test_00448.router)
app.include_router(benchmark_test_00449.router, prefix="/segments", tags=["segments"])
app.add_api_route("/departments/archive", benchmark_test_00452.archive_departments, methods=["POST"])
app.include_router(benchmark_test_00453.router)
app.include_router(benchmark_test_00454.router)
app.add_api_route("/prices/assign", benchmark_test_00455.assign_prices, methods=["POST"])
app.include_router(benchmark_test_00456.router)
app.add_api_route("/reservations/approve", benchmark_test_00457.approve_reservations, methods=["POST"])
app.include_router(benchmark_test_00458.router)
app.include_router(benchmark_test_00459.router, prefix="/coupons", tags=["coupons"])
app.add_api_route("/rewards/reassign", benchmark_test_00460.reassign_rewards, methods=["POST"])
app.include_router(benchmark_test_00461.router, prefix="/quotes", tags=["quotes"])
app.include_router(benchmark_test_00462.router, prefix="/badges", tags=["badges"])
app.include_router(benchmark_test_00463.router, prefix="/vouchers", tags=["vouchers"])
app.include_router(benchmark_test_00464.router)
app.include_router(benchmark_test_00466.router)
app.include_router(benchmark_test_00468.router, prefix="/surveys", tags=["surveys"])
app.include_router(benchmark_test_00469.router, prefix="/shipments", tags=["shipments"])
app.include_router(benchmark_test_00472.router, prefix="/agreements", tags=["agreements"])
app.include_router(benchmark_test_00473.router, prefix="/positions", tags=["positions"])
app.include_router(benchmark_test_00474.router)
app.add_api_route("/departments/batch", benchmark_test_00475.batch_departments, methods=["POST"])
app.include_router(benchmark_test_00476.router, prefix="/promotions", tags=["promotions"])
app.include_router(benchmark_test_00477.router)
app.include_router(benchmark_test_00479.router, prefix="/customers", tags=["customers"])
app.include_router(benchmark_test_00480.router)
app.include_router(benchmark_test_00483.router)
app.include_router(benchmark_test_00484.router, prefix="/returns", tags=["returns"])
app.include_router(benchmark_test_00485.router, prefix="/clinics", tags=["clinics"])
app.add_api_route("/registrations/split", benchmark_test_00486.split_registrations, methods=["POST"])
app.include_router(benchmark_test_00487.router)
app.include_router(benchmark_test_00488.router)
app.add_api_route("/balances/lock", benchmark_test_00489.lock_balances, methods=["POST"])
app.include_router(benchmark_test_00490.router)
app.include_router(benchmark_test_00491.router)
app.include_router(benchmark_test_00492.router, prefix="/benefits", tags=["benefits"])
app.include_router(benchmark_test_00493.router, prefix="/forecasts", tags=["forecasts"])
app.include_router(benchmark_test_00496.router)
app.add_api_route("/customers/merge", benchmark_test_00497.merge_customers, methods=["POST"])
app.include_router(benchmark_test_00500.router, prefix="/leases", tags=["leases"])
app.include_router(benchmark_test_00503.router, prefix="/addresses", tags=["addresses"])
app.include_router(benchmark_test_00504.router, prefix="/channels", tags=["channels"])
app.include_router(benchmark_test_00505.router)
app.include_router(benchmark_test_00506.router, prefix="/quotes", tags=["quotes"])
app.add_api_route("/itineraries/batch", benchmark_test_00507.batch_itineraries, methods=["POST"])
app.include_router(benchmark_test_00509.router)
app.include_router(benchmark_test_00510.router)
app.include_router(benchmark_test_00511.router)
app.include_router(benchmark_test_00512.router, prefix="/fleets", tags=["fleets"])
app.include_router(benchmark_test_00513.router)
app.include_router(benchmark_test_00514.router)
app.include_router(benchmark_test_00515.router, prefix="/batches", tags=["batches"])
app.include_router(benchmark_test_00516.router, prefix="/contacts", tags=["contacts"])
app.include_router(benchmark_test_00517.router, prefix="/drivers", tags=["drivers"])
app.include_router(benchmark_test_00518.router, prefix="/timesheets", tags=["timesheets"])
app.include_router(benchmark_test_00519.router)
app.include_router(benchmark_test_00520.router)
app.include_router(benchmark_test_00521.router)
app.add_api_route("/shipments/show", benchmark_test_00522.show_shipments, methods=["POST"])
app.include_router(benchmark_test_00523.router)
app.include_router(benchmark_test_00524.router)
app.include_router(benchmark_test_00525.router)
app.include_router(benchmark_test_00526.router)
app.include_router(benchmark_test_00527.router)
app.include_router(benchmark_test_00528.router)
app.add_api_route("/itineraries/finalize", benchmark_test_00529.finalize_itineraries, methods=["POST"])
app.add_api_route("/partners/reconcile", benchmark_test_00532.reconcile_partners, methods=["POST"])
app.include_router(benchmark_test_00533.router)
app.include_router(benchmark_test_00534.router, prefix="/assets", tags=["assets"])
app.include_router(benchmark_test_00536.router)
app.include_router(benchmark_test_00537.router)
app.include_router(benchmark_test_00538.router)
app.include_router(benchmark_test_00539.router)
app.include_router(benchmark_test_00540.router)
app.include_router(benchmark_test_00541.router)
app.include_router(benchmark_test_00542.router, prefix="/grants", tags=["grants"])
app.include_router(benchmark_test_00544.router, prefix="/departments", tags=["departments"])
app.include_router(benchmark_test_00545.router)
app.include_router(benchmark_test_00547.router)
app.include_router(benchmark_test_00548.router)
app.include_router(benchmark_test_00549.router, prefix="/prescriptions", tags=["prescriptions"])
app.add_api_route("/portfolios/pin", benchmark_test_00550.pin_portfolios, methods=["POST"])
app.include_router(benchmark_test_00551.router)
app.include_router(benchmark_test_00552.router)
app.include_router(benchmark_test_00553.router, prefix="/refunds", tags=["refunds"])
app.include_router(benchmark_test_00554.router, prefix="/teams", tags=["teams"])
app.add_api_route("/donations/schedule", benchmark_test_00555.schedule_donations, methods=["POST"])
app.include_router(benchmark_test_00556.router, prefix="/units", tags=["units"])
app.include_router(benchmark_test_00558.router, prefix="/segments", tags=["segments"])
app.add_api_route("/reservations/unlock", benchmark_test_00559.unlock_reservations, methods=["POST"])
app.add_api_route("/purchases/track", benchmark_test_00560.track_purchases, methods=["POST"])
app.include_router(benchmark_test_00561.router)
app.add_api_route("/rewards/restore", benchmark_test_00562.restore_rewards, methods=["POST"])
app.include_router(benchmark_test_00563.router, prefix="/reservations", tags=["reservations"])
app.add_api_route("/terms/tally", benchmark_test_00564.tally_terms, methods=["POST"])
app.include_router(benchmark_test_00566.router)
app.add_api_route("/payments/schedule", benchmark_test_00567.schedule_payments, methods=["POST"])
app.add_api_route("/tours/tally", benchmark_test_00568.tally_tours, methods=["POST"])
app.include_router(benchmark_test_00569.router)
app.include_router(benchmark_test_00570.router, prefix="/prices", tags=["prices"])
app.include_router(benchmark_test_00571.router)
app.include_router(benchmark_test_00572.router)
app.include_router(benchmark_test_00573.router)
app.include_router(benchmark_test_00574.router)
app.include_router(benchmark_test_00576.router)
app.include_router(benchmark_test_00577.router)
app.include_router(benchmark_test_00579.router)
app.include_router(benchmark_test_00580.router)
app.include_router(benchmark_test_00581.router)
app.add_api_route("/customers/reassign", benchmark_test_00582.reassign_customers, methods=["POST"])
app.include_router(benchmark_test_00583.router)
app.include_router(benchmark_test_00584.router, prefix="/wishlists", tags=["wishlists"])
app.include_router(benchmark_test_00585.router, prefix="/deliveries", tags=["deliveries"])
app.add_api_route("/refunds/reassign", benchmark_test_00586.reassign_refunds, methods=["POST"])
app.include_router(benchmark_test_00587.router)
app.include_router(benchmark_test_00588.router)
app.include_router(benchmark_test_00589.router)
app.include_router(benchmark_test_00590.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00591.router, prefix="/accounts", tags=["accounts"])
app.include_router(benchmark_test_00592.router)
app.include_router(benchmark_test_00593.router)
app.include_router(benchmark_test_00594.router)
app.include_router(benchmark_test_00595.router)
app.include_router(benchmark_test_00596.router, prefix="/registrations", tags=["registrations"])
app.include_router(benchmark_test_00597.router)
app.include_router(benchmark_test_00598.router, prefix="/promotions", tags=["promotions"])
app.include_router(benchmark_test_00599.router)
app.include_router(benchmark_test_00600.router)
app.include_router(benchmark_test_00601.router, prefix="/proposals", tags=["proposals"])
app.include_router(benchmark_test_00602.router, prefix="/refunds", tags=["refunds"])
app.include_router(benchmark_test_00605.router)
app.include_router(benchmark_test_00606.router)
app.include_router(benchmark_test_00607.router)
app.include_router(benchmark_test_00608.router, prefix="/visits", tags=["visits"])
app.include_router(benchmark_test_00609.router)
app.include_router(benchmark_test_00610.router)
app.include_router(benchmark_test_00611.router, prefix="/channels", tags=["channels"])
app.include_router(benchmark_test_00612.router)
app.include_router(benchmark_test_00614.router)
app.include_router(benchmark_test_00615.router, prefix="/carriers", tags=["carriers"])
app.include_router(benchmark_test_00617.router)
app.include_router(benchmark_test_00618.router, prefix="/tours", tags=["tours"])
app.include_router(benchmark_test_00619.router)
app.include_router(benchmark_test_00620.router)
app.include_router(benchmark_test_00621.router)
app.include_router(benchmark_test_00622.router, prefix="/inspections", tags=["inspections"])
app.include_router(benchmark_test_00623.router, prefix="/locations", tags=["locations"])
app.include_router(benchmark_test_00624.router, prefix="/segments", tags=["segments"])
app.include_router(benchmark_test_00625.router, prefix="/locations", tags=["locations"])
app.include_router(benchmark_test_00626.router)
app.include_router(benchmark_test_00629.router)
app.include_router(benchmark_test_00630.router)
app.include_router(benchmark_test_00631.router)
app.include_router(benchmark_test_00632.router)
app.include_router(benchmark_test_00633.router)
app.include_router(benchmark_test_00635.router)
app.include_router(benchmark_test_00637.router)
app.include_router(benchmark_test_00638.router)
app.include_router(benchmark_test_00642.router)
app.include_router(benchmark_test_00643.router)
app.include_router(benchmark_test_00644.router, prefix="/orders", tags=["orders"])
app.include_router(benchmark_test_00645.router, prefix="/portfolios", tags=["portfolios"])
app.include_router(benchmark_test_00646.router, prefix="/rewards", tags=["rewards"])
app.include_router(benchmark_test_00647.router)
app.include_router(benchmark_test_00649.router)
app.include_router(benchmark_test_00651.router)
app.include_router(benchmark_test_00652.router, prefix="/tasks", tags=["tasks"])
app.include_router(benchmark_test_00653.router)
app.include_router(benchmark_test_00655.router, prefix="/programs", tags=["programs"])
app.include_router(benchmark_test_00656.router)
app.include_router(benchmark_test_00658.router)
app.include_router(benchmark_test_00659.router, prefix="/transfers", tags=["transfers"])
app.add_api_route("/lessons/lock/{id:path}", benchmark_test_00661.lock_lessons, methods=["POST"])
app.include_router(benchmark_test_00662.router)
app.add_api_route("/projects/approve", benchmark_test_00663.approve_projects, methods=["POST"])
app.add_api_route("/memberships/settle", benchmark_test_00664.settle_memberships, methods=["POST"])
app.add_api_route("/memberships/settle/draft", benchmark_test_00664.store_settle_memberships, methods=["POST"])
app.include_router(benchmark_test_00665.router)
app.include_router(benchmark_test_00666.router)
app.include_router(benchmark_test_00668.router)
app.include_router(benchmark_test_00669.router)
app.include_router(benchmark_test_00670.router)
app.include_router(benchmark_test_00672.router)
app.include_router(benchmark_test_00673.router)
app.include_router(benchmark_test_00675.router)
app.include_router(benchmark_test_00676.router)
app.include_router(benchmark_test_00677.router, prefix="/drivers", tags=["drivers"])
app.include_router(benchmark_test_00680.router, prefix="/quotes", tags=["quotes"])
app.include_router(benchmark_test_00681.router)
app.include_router(benchmark_test_00682.router, prefix="/dispatches", tags=["dispatches"])
app.add_api_route("/jobs/finalize", benchmark_test_00683.finalize_jobs, methods=["POST"])
app.include_router(benchmark_test_00685.router)
app.include_router(benchmark_test_00686.router)
app.include_router(benchmark_test_00687.router, prefix="/enrollments", tags=["enrollments"])
app.include_router(benchmark_test_00688.router)
app.include_router(benchmark_test_00689.router)
app.include_router(benchmark_test_00691.router)
app.add_api_route("/fleets/cancel", benchmark_test_00692.cancel_fleets, methods=["POST"])
app.include_router(benchmark_test_00693.router)
app.include_router(benchmark_test_00694.router)
app.include_router(benchmark_test_00695.router, prefix="/prescriptions", tags=["prescriptions"])
app.add_api_route("/agreements/duplicate", benchmark_test_00696.duplicate_agreements, methods=["POST"])
app.include_router(benchmark_test_00698.router, prefix="/teams", tags=["teams"])
app.include_router(benchmark_test_00699.router)
app.include_router(benchmark_test_00700.router)
app.add_api_route("/loans/close", benchmark_test_00701.close_loans, methods=["POST"])
app.include_router(benchmark_test_00702.router)
app.include_router(benchmark_test_00704.router, prefix="/stores", tags=["stores"])
app.include_router(benchmark_test_00705.router)
app.include_router(benchmark_test_00707.router, prefix="/appointments", tags=["appointments"])
app.add_api_route("/returns/merge", benchmark_test_00709.merge_returns, methods=["POST"])
app.include_router(benchmark_test_00710.router)
app.include_router(benchmark_test_00711.router)
app.include_router(benchmark_test_00712.router)
app.include_router(benchmark_test_00713.router, prefix="/rewards", tags=["rewards"])
app.add_api_route("/leads/update", benchmark_test_00714.update_leads, methods=["POST"])
app.include_router(benchmark_test_00715.router)
app.add_api_route("/kits/publish", benchmark_test_00716.publish_kits, methods=["POST"])
app.include_router(benchmark_test_00717.router)
app.include_router(benchmark_test_00719.router, prefix="/jobs", tags=["jobs"])
app.include_router(benchmark_test_00720.router)
app.include_router(benchmark_test_00722.router)
app.include_router(benchmark_test_00723.router, prefix="/periods", tags=["periods"])
app.include_router(benchmark_test_00724.router, prefix="/payments", tags=["payments"])
app.include_router(benchmark_test_00725.router)
app.include_router(benchmark_test_00726.router)
app.include_router(benchmark_test_00727.router)
app.include_router(benchmark_test_00728.router, prefix="/payments", tags=["payments"])
app.add_api_route("/locations/reassign", benchmark_test_00729.reassign_locations, methods=["POST"])
app.include_router(benchmark_test_00730.router)
app.include_router(benchmark_test_00731.router)
app.include_router(benchmark_test_00732.router)
app.include_router(benchmark_test_00733.router)
app.add_api_route("/guests/rank", benchmark_test_00734.rank_guests, methods=["POST"])
app.include_router(benchmark_test_00735.router)
app.include_router(benchmark_test_00736.router, prefix="/terms", tags=["terms"])
app.include_router(benchmark_test_00737.router)
app.include_router(benchmark_test_00738.router)
app.include_router(benchmark_test_00739.router)
app.include_router(benchmark_test_00742.router)
app.include_router(benchmark_test_00743.router, prefix="/registrations", tags=["registrations"])
app.include_router(benchmark_test_00744.router)
app.include_router(benchmark_test_00745.router)
app.include_router(benchmark_test_00746.router)
app.add_api_route("/grants/reconcile", benchmark_test_00747.reconcile_grants, methods=["POST"])
app.add_api_route("/grants/reconcile/draft", benchmark_test_00747.store_reconcile_grants, methods=["POST"])
app.include_router(benchmark_test_00748.router)
app.include_router(benchmark_test_00750.router)
app.include_router(benchmark_test_00751.router)
app.include_router(benchmark_test_00752.router, prefix="/trainings", tags=["trainings"])
app.include_router(benchmark_test_00753.router)
app.include_router(benchmark_test_00754.router, prefix="/carts", tags=["carts"])
app.add_api_route("/terms/finalize", benchmark_test_00755.finalize_terms, methods=["POST"])
app.include_router(benchmark_test_00756.router)
app.include_router(benchmark_test_00757.router)
app.add_api_route("/leads/finalize", benchmark_test_00758.finalize_leads, methods=["POST"])
app.include_router(benchmark_test_00759.router, prefix="/tenants", tags=["tenants"])
app.include_router(benchmark_test_00761.router)
app.include_router(benchmark_test_00762.router)
app.include_router(benchmark_test_00763.router, prefix="/accounts", tags=["accounts"])
app.add_api_route("/packages/rank", benchmark_test_00764.rank_packages, methods=["POST"])
app.include_router(benchmark_test_00765.router)
app.include_router(benchmark_test_00767.router)
app.include_router(benchmark_test_00768.router, prefix="/patients", tags=["patients"])
app.include_router(benchmark_test_00769.router)
app.include_router(benchmark_test_00770.router)
app.add_api_route("/courses/publish", benchmark_test_00771.publish_courses, methods=["POST"])
app.add_api_route("/payments/cancel", benchmark_test_00772.cancel_payments, methods=["POST"])
app.include_router(benchmark_test_00773.router)
app.include_router(benchmark_test_00774.router, prefix="/claims", tags=["claims"])
app.include_router(benchmark_test_00775.router)
app.include_router(benchmark_test_00776.router)
app.add_api_route("/purchases/estimate", benchmark_test_00777.estimate_purchases, methods=["POST"])
app.include_router(benchmark_test_00778.router)
app.include_router(benchmark_test_00779.router)
app.include_router(benchmark_test_00780.router)
app.include_router(benchmark_test_00781.router, prefix="/shifts", tags=["shifts"])
app.include_router(benchmark_test_00784.router)
app.include_router(benchmark_test_00786.router, prefix="/rosters", tags=["rosters"])
app.include_router(benchmark_test_00787.router)
app.include_router(benchmark_test_00788.router, prefix="/transfers", tags=["transfers"])
app.include_router(benchmark_test_00789.router)
app.include_router(benchmark_test_00790.router)
app.include_router(benchmark_test_00791.router)
app.include_router(benchmark_test_00792.router)
app.include_router(benchmark_test_00793.router)
app.include_router(benchmark_test_00794.router)
app.include_router(benchmark_test_00795.router)
app.include_router(benchmark_test_00796.router)
app.include_router(benchmark_test_00797.router)
app.add_api_route("/coupons/confirm", benchmark_test_00798.confirm_coupons, methods=["POST"])
app.include_router(benchmark_test_00799.router, prefix="/collections", tags=["collections"])
app.include_router(benchmark_test_00800.router, prefix="/carts", tags=["carts"])
app.include_router(benchmark_test_00801.router)
app.add_api_route("/prescriptions/estimate", benchmark_test_00802.estimate_prescriptions, methods=["POST"])
app.include_router(benchmark_test_00803.router)
app.include_router(benchmark_test_00804.router)
app.include_router(benchmark_test_00805.router)
app.include_router(benchmark_test_00806.router)
app.include_router(benchmark_test_00807.router)
app.add_api_route("/deposits/close", benchmark_test_00808.close_deposits, methods=["POST"])
app.include_router(benchmark_test_00809.router, prefix="/customers", tags=["customers"])
app.include_router(benchmark_test_00810.router, prefix="/refunds", tags=["refunds"])
app.add_api_route("/tenants/estimate", benchmark_test_00811.estimate_tenants, methods=["POST"])
app.include_router(benchmark_test_00812.router, prefix="/contracts", tags=["contracts"])
app.add_api_route("/articles/settle", benchmark_test_00813.settle_articles, methods=["POST"])
app.include_router(benchmark_test_00814.router)
app.include_router(benchmark_test_00816.router)
app.include_router(benchmark_test_00818.router, prefix="/appointments", tags=["appointments"])
app.include_router(benchmark_test_00819.router)
app.add_api_route("/ratings/batch", benchmark_test_00820.batch_ratings, methods=["POST"])
app.include_router(benchmark_test_00821.router)
app.include_router(benchmark_test_00822.router)
app.include_router(benchmark_test_00823.router)
app.include_router(benchmark_test_00824.router, prefix="/addresses", tags=["addresses"])
app.add_api_route("/allocations/update", benchmark_test_00825.update_allocations, methods=["POST"])
app.include_router(benchmark_test_00826.router)
app.include_router(benchmark_test_00827.router)
app.include_router(benchmark_test_00828.router, prefix="/collections", tags=["collections"])
app.include_router(benchmark_test_00829.router)
app.add_api_route("/carts/extend", benchmark_test_00831.extend_carts, methods=["POST"])
app.include_router(benchmark_test_00833.router, prefix="/contacts", tags=["contacts"])
app.include_router(benchmark_test_00834.router)
app.include_router(benchmark_test_00835.router)
app.include_router(benchmark_test_00836.router)
app.include_router(benchmark_test_00837.router)
app.include_router(benchmark_test_00838.router, prefix="/agreements", tags=["agreements"])
app.include_router(benchmark_test_00840.router)
app.include_router(benchmark_test_00841.router)
app.include_router(benchmark_test_00842.router, prefix="/categories", tags=["categories"])
app.include_router(benchmark_test_00843.router)
app.include_router(benchmark_test_00845.router)
app.include_router(benchmark_test_00846.router)
app.include_router(benchmark_test_00847.router)
app.include_router(benchmark_test_00848.router)
app.include_router(benchmark_test_00849.router, prefix="/contracts", tags=["contracts"])
app.include_router(benchmark_test_00850.router)
app.include_router(benchmark_test_00851.router, prefix="/rentals", tags=["rentals"])
app.include_router(benchmark_test_00852.router)
app.include_router(benchmark_test_00853.router)
app.include_router(benchmark_test_00854.router, prefix="/milestones", tags=["milestones"])
app.include_router(benchmark_test_00855.router)
app.include_router(benchmark_test_00856.router)
app.add_api_route("/facilities/submit", benchmark_test_00857.submit_facilities, methods=["POST"])
app.include_router(benchmark_test_00858.router)
app.include_router(benchmark_test_00859.router)
app.include_router(benchmark_test_00861.router)
app.include_router(benchmark_test_00862.router, prefix="/loans", tags=["loans"])
app.include_router(benchmark_test_00863.router, prefix="/discounts", tags=["discounts"])
app.include_router(benchmark_test_00864.router)

api = APIRouter()
api.include_router(benchmark_test_00003.router)
api.include_router(benchmark_test_00007.router)
api.include_router(benchmark_test_00008.router)
api.include_router(benchmark_test_00009.router)
api.include_router(benchmark_test_00010.router)
api.include_router(benchmark_test_00012.router)
api.include_router(benchmark_test_00017.router)
api.include_router(benchmark_test_00023.router)
api.include_router(benchmark_test_00025.router)
api.include_router(benchmark_test_00026.router)
api.include_router(benchmark_test_00028.router)
api.include_router(benchmark_test_00029.router)
api.include_router(benchmark_test_00031.router)
api.include_router(benchmark_test_00032.router)
api.include_router(benchmark_test_00034.router)
api.include_router(benchmark_test_00035.router)
api.include_router(benchmark_test_00037.router)
api.include_router(benchmark_test_00039.router)
api.include_router(benchmark_test_00044.router)
api.include_router(benchmark_test_00046.router)
api.include_router(benchmark_test_00051.router)
api.include_router(benchmark_test_00053.router)
api.include_router(benchmark_test_00054.router)
api.include_router(benchmark_test_00055.router)
api.include_router(benchmark_test_00056.router)
api.include_router(benchmark_test_00058.router)
api.include_router(benchmark_test_00059.router)
api.include_router(benchmark_test_00063.router)
api.include_router(benchmark_test_00069.router)
api.include_router(benchmark_test_00070.router)
api.include_router(benchmark_test_00080.router)
api.include_router(benchmark_test_00081.router)
api.include_router(benchmark_test_00082.router)
api.include_router(benchmark_test_00083.router)
api.include_router(benchmark_test_00094.router)
api.include_router(benchmark_test_00096.router)
api.include_router(benchmark_test_00105.router)
api.include_router(benchmark_test_00123.router)
api.include_router(benchmark_test_00125.router)
api.include_router(benchmark_test_00127.router)
api.include_router(benchmark_test_00129.router)
api.include_router(benchmark_test_00144.router)
api.include_router(benchmark_test_00151.router)
api.include_router(benchmark_test_00158.router)
api.include_router(benchmark_test_00184.router)
api.include_router(benchmark_test_00204.router)
api.include_router(benchmark_test_00206.router)
api.include_router(benchmark_test_00208.router)
api.include_router(benchmark_test_00230.router)
api.include_router(benchmark_test_00257.router)
api.include_router(benchmark_test_00261.router)
api.include_router(benchmark_test_00271.router)
api.include_router(benchmark_test_00272.router)
api.include_router(benchmark_test_00283.router)
api.include_router(benchmark_test_00284.router)
api.include_router(benchmark_test_00287.router)
api.include_router(benchmark_test_00289.router)
api.include_router(benchmark_test_00306.router)
api.include_router(benchmark_test_00309.router)
api.include_router(benchmark_test_00310.router)
api.include_router(benchmark_test_00319.router)
api.include_router(benchmark_test_00323.router)
api.include_router(benchmark_test_00325.router)
api.include_router(benchmark_test_00337.router)
api.include_router(benchmark_test_00343.router)
api.include_router(benchmark_test_00344.router)
api.include_router(benchmark_test_00350.router)
api.include_router(benchmark_test_00351.router)
api.include_router(benchmark_test_00353.router)
api.include_router(benchmark_test_00354.router)
api.include_router(benchmark_test_00366.router)
api.include_router(benchmark_test_00371.router)
api.include_router(benchmark_test_00382.router)
api.include_router(benchmark_test_00387.router)
api.include_router(benchmark_test_00388.router)
api.include_router(benchmark_test_00394.router)
api.include_router(benchmark_test_00405.router)
api.include_router(benchmark_test_00413.router)
api.include_router(benchmark_test_00417.router)
api.include_router(benchmark_test_00420.router)
api.include_router(benchmark_test_00422.router)
api.include_router(benchmark_test_00426.router)
api.include_router(benchmark_test_00427.router)
api.include_router(benchmark_test_00434.router)
api.include_router(benchmark_test_00440.router)
api.include_router(benchmark_test_00442.router)
api.include_router(benchmark_test_00443.router)
api.include_router(benchmark_test_00450.router)
api.include_router(benchmark_test_00451.router)
api.include_router(benchmark_test_00465.router)
api.include_router(benchmark_test_00467.router)
api.include_router(benchmark_test_00470.router)
api.include_router(benchmark_test_00471.router)
api.include_router(benchmark_test_00478.router)
api.include_router(benchmark_test_00481.router)
api.include_router(benchmark_test_00482.router)
api.include_router(benchmark_test_00494.router)
api.include_router(benchmark_test_00495.router)
api.include_router(benchmark_test_00498.router)
api.include_router(benchmark_test_00499.router)
api.include_router(benchmark_test_00501.router)
api.include_router(benchmark_test_00502.router)
api.include_router(benchmark_test_00508.router)
api.include_router(benchmark_test_00530.router)
api.include_router(benchmark_test_00531.router)
api.include_router(benchmark_test_00535.router)
api.include_router(benchmark_test_00543.router)
api.include_router(benchmark_test_00546.router)
api.include_router(benchmark_test_00557.router)
api.include_router(benchmark_test_00565.router)
api.include_router(benchmark_test_00575.router)
api.include_router(benchmark_test_00578.router)
api.include_router(benchmark_test_00603.router)
api.include_router(benchmark_test_00604.router)
api.include_router(benchmark_test_00613.router)
api.include_router(benchmark_test_00616.router)
api.include_router(benchmark_test_00627.router)
api.include_router(benchmark_test_00628.router)
api.include_router(benchmark_test_00634.router)
api.include_router(benchmark_test_00636.router)
api.include_router(benchmark_test_00639.router)
api.include_router(benchmark_test_00640.router)
api.include_router(benchmark_test_00641.router)
api.include_router(benchmark_test_00648.router)
api.include_router(benchmark_test_00650.router)
api.include_router(benchmark_test_00654.router)
api.include_router(benchmark_test_00657.router)
api.include_router(benchmark_test_00660.router)
api.include_router(benchmark_test_00667.router)
api.include_router(benchmark_test_00671.router)
api.include_router(benchmark_test_00674.router)
api.include_router(benchmark_test_00678.router)
api.include_router(benchmark_test_00679.router)
api.include_router(benchmark_test_00684.router)
api.include_router(benchmark_test_00690.router)
api.include_router(benchmark_test_00697.router)
api.include_router(benchmark_test_00703.router)
api.include_router(benchmark_test_00706.router)
api.include_router(benchmark_test_00708.router)
api.include_router(benchmark_test_00718.router)
api.include_router(benchmark_test_00721.router)
api.include_router(benchmark_test_00740.router)
api.include_router(benchmark_test_00741.router)
api.include_router(benchmark_test_00749.router)
api.include_router(benchmark_test_00760.router)
api.include_router(benchmark_test_00766.router)
api.include_router(benchmark_test_00782.router)
api.include_router(benchmark_test_00783.router)
api.include_router(benchmark_test_00785.router)
api.include_router(benchmark_test_00815.router)
api.include_router(benchmark_test_00817.router)
api.include_router(benchmark_test_00830.router)
api.include_router(benchmark_test_00832.router)
api.include_router(benchmark_test_00839.router)
api.include_router(benchmark_test_00844.router)
api.include_router(benchmark_test_00860.router)
app.include_router(api)
