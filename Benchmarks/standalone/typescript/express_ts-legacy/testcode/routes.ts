import { Router } from "express";
import * as tallyLeadsModule from "./benchmark_test_00005";
import listLessons from "./benchmark_test_00006";
import * as closeTenantsModule from "./benchmark_test_00007";
import estimateVendorsRouter from "./benchmark_test_00008";
import finalizeCreditsRouter from "./benchmark_test_00010";
import suspendProjects from "./benchmark_test_00011";
import * as suspendClaimsModule from "./benchmark_test_00013";
import { mergeAccounts } from "./benchmark_test_00014";
import * as resumePackagesModule from "./benchmark_test_00015";
import pinStores from "./benchmark_test_00016";
import reopenMenusRouter from "./benchmark_test_00018";
import confirmDepartmentsRouter from "./benchmark_test_00019";
import * as cancelPeriodsModule from "./benchmark_test_00020";
import * as closeContactsModule from "./benchmark_test_00021";
import createLeadsRouter from "./benchmark_test_00022";
import { archiveTours } from "./benchmark_test_00023";
import notifyCreditsRouter from "./benchmark_test_00024";
import * as pinPledgesModule from "./benchmark_test_00025";
import { estimateReviews } from "./benchmark_test_00026";
import closeRosters from "./benchmark_test_00027";
import * as tallyBalancesModule from "./benchmark_test_00029";
import * as summarizeArticlesModule from "./benchmark_test_00030";
import * as showEstimatesModule from "./benchmark_test_00031";
import * as priceCouponsModule from "./benchmark_test_00032";
import activateBalances from "./benchmark_test_00033";
import * as rateCartsModule from "./benchmark_test_00034";
import { activateCarts } from "./benchmark_test_00036";
import reserveTeams from "./benchmark_test_00037";
import * as batchListingsModule from "./benchmark_test_00038";
import * as duplicatePositionsModule from "./benchmark_test_00039";
import * as batchSubscriptionsModule from "./benchmark_test_00040";
import * as activateBadgesModule from "./benchmark_test_00041";
import prioritizeReservations from "./benchmark_test_00042";
import * as estimateWarehousesModule from "./benchmark_test_00043";
import * as priceDepositsModule from "./benchmark_test_00045";
import planPrograms from "./benchmark_test_00046";
import prioritizeVenuesRouter from "./benchmark_test_00047";
import * as duplicatePrescriptionsModule from "./benchmark_test_00048";
import * as listMilestonesModule from "./benchmark_test_00049";
import reschedulePortfoliosRouter from "./benchmark_test_00050";
import splitListingsRouter from "./benchmark_test_00051";
import * as reopenCartsModule from "./benchmark_test_00052";
import * as submitEstimatesModule from "./benchmark_test_00053";
import { showLessons } from "./benchmark_test_00054";
import listFacilitiesRouter from "./benchmark_test_00055";
import suspendClinicsRouter from "./benchmark_test_00056";
import * as splitAssetsModule from "./benchmark_test_00057";
import * as activateBenefitsModule from "./benchmark_test_00058";
import settleItineraries from "./benchmark_test_00060";
import { estimateLeases } from "./benchmark_test_00062";
import { reconcileLeads } from "./benchmark_test_00063";
import * as restoreTicketsModule from "./benchmark_test_00064";
import * as pauseGrantsModule from "./benchmark_test_00065";
import pricePlans, { storePricePlans } from "./benchmark_test_00067";
import { rescheduleInstallments } from "./benchmark_test_00068";
import { summarizeRosters } from "./benchmark_test_00069";
import { listAppointments } from "./benchmark_test_00070";
import { duplicateWarehouses } from "./benchmark_test_00071";
import finalizeTeams from "./benchmark_test_00072";
import priceMenusRouter from "./benchmark_test_00074";
import { detailGrants } from "./benchmark_test_00075";
import * as extendPromotionsModule from "./benchmark_test_00076";
import transferDeliveries, { storeTransferDeliveries } from "./benchmark_test_00077";
import * as reserveTimesheetsModule from "./benchmark_test_00078";
import publishLessons, { storePublishLessons } from "./benchmark_test_00080";
import * as confirmBadgesModule from "./benchmark_test_00081";
import pinDiscounts from "./benchmark_test_00085";
import * as rankSurveysModule from "./benchmark_test_00086";
import * as prioritizeRewardsModule from "./benchmark_test_00087";
import * as scheduleSuppliersModule from "./benchmark_test_00090";
import { prioritizeProjects } from "./benchmark_test_00091";
import { pricePatients } from "./benchmark_test_00092";
import * as schedulePaymentsModule from "./benchmark_test_00093";
import * as confirmDeliveriesModule from "./benchmark_test_00094";
import * as submitTenantsModule from "./benchmark_test_00095";
import * as holdPackagesModule from "./benchmark_test_00096";
import * as notifyBidsModule from "./benchmark_test_00098";
import estimateBadgesRouter from "./benchmark_test_00099";
import * as publishArticlesModule from "./benchmark_test_00100";
import * as unlockCoursesModule from "./benchmark_test_00102";
import priceLeads from "./benchmark_test_00105";
import * as closePositionsModule from "./benchmark_test_00106";
import * as updateInspectionsModule from "./benchmark_test_00107";
import * as reviewDepartmentsModule from "./benchmark_test_00109";
import * as extendProgramsModule from "./benchmark_test_00111";
import unlockTrainingsRouter from "./benchmark_test_00113";
import * as pinSeasonsModule from "./benchmark_test_00114";
import * as trackWishlistsModule from "./benchmark_test_00115";
import closeClinics from "./benchmark_test_00116";
import suspendDepartments from "./benchmark_test_00117";
import reviewAppointmentsRouter from "./benchmark_test_00119";
import * as splitParcelsModule from "./benchmark_test_00120";
import restoreMenus from "./benchmark_test_00121";
import * as mergeProgramsModule from "./benchmark_test_00122";
import { duplicateExpenses } from "./benchmark_test_00123";
import * as reserveEventsModule from "./benchmark_test_00124";
import * as suspendPatientsModule from "./benchmark_test_00125";
import rankTeams from "./benchmark_test_00126";
import assignReviews from "./benchmark_test_00127";
import activateArticles from "./benchmark_test_00128";
import * as notifyDevicesModule from "./benchmark_test_00130";
import * as duplicateDriversModule from "./benchmark_test_00131";
import * as pinDriversModule from "./benchmark_test_00133";
import { showInstallments } from "./benchmark_test_00134";
import * as publishSuppliersModule from "./benchmark_test_00135";
import { reserveCollections } from "./benchmark_test_00137";
import * as unlockProjectsModule from "./benchmark_test_00138";
import * as pinMilestonesModule from "./benchmark_test_00139";
import listTickets from "./benchmark_test_00140";
import * as trackOrdersModule from "./benchmark_test_00141";
import notifyPickupsRouter from "./benchmark_test_00142";
import transferCategoriesRouter from "./benchmark_test_00144";
import reviewShifts from "./benchmark_test_00145";
import detailSurveysRouter from "./benchmark_test_00147";
import pinCustomersRouter from "./benchmark_test_00149";
import activateRewards from "./benchmark_test_00151";
import * as cancelDevicesModule from "./benchmark_test_00153";
import * as updateEstimatesModule from "./benchmark_test_00154";
import * as estimateTermsModule from "./benchmark_test_00155";
import notifyInstallments from "./benchmark_test_00157";
import showFulfillmentsRouter from "./benchmark_test_00159";
import * as assignSuppliersModule from "./benchmark_test_00160";
import assignVenues from "./benchmark_test_00161";
import rankCoupons from "./benchmark_test_00163";
import * as updateBalancesModule from "./benchmark_test_00164";
import tallyDriversRouter from "./benchmark_test_00165";
import mergeSeasonsRouter from "./benchmark_test_00168";
import reviewLoansRouter from "./benchmark_test_00171";
import * as notifyGuestsModule from "./benchmark_test_00172";
import { trackListings } from "./benchmark_test_00173";
import * as notifyTasksModule from "./benchmark_test_00174";
import finalizeKits from "./benchmark_test_00175";
import summarizeLoans from "./benchmark_test_00176";
import { summarizeAssets } from "./benchmark_test_00177";
import { reconcileVouchers } from "./benchmark_test_00178";
import * as planPackagesModule from "./benchmark_test_00179";
import extendTransfersRouter from "./benchmark_test_00180";
import finalizeInstallmentsRouter from "./benchmark_test_00182";
import * as reconcileBatchesModule from "./benchmark_test_00183";
import * as unlockPurchasesModule from "./benchmark_test_00185";
import planSubscriptions from "./benchmark_test_00186";
import * as publishGrantsModule from "./benchmark_test_00189";
import scheduleReservationsRouter from "./benchmark_test_00190";
import * as approvePromotionsModule from "./benchmark_test_00191";
import * as listToursModule from "./benchmark_test_00192";
import * as resumeLoansModule from "./benchmark_test_00193";
import * as pinClaimsModule from "./benchmark_test_00194";
import * as trackDispatchesModule from "./benchmark_test_00195";
import * as tallyCartsModule from "./benchmark_test_00196";
import rateKitsRouter from "./benchmark_test_00198";
import mergeTasks from "./benchmark_test_00199";
import * as reschedulePrescriptionsModule from "./benchmark_test_00200";
import * as pinRentalsModule from "./benchmark_test_00201";
import * as notifyUnitsModule from "./benchmark_test_00202";
import planCollections from "./benchmark_test_00203";
import { unlockPartners } from "./benchmark_test_00204";
import { trackTours } from "./benchmark_test_00205";
import * as finalizeDepartmentsModule from "./benchmark_test_00206";
import * as publishVouchersModule from "./benchmark_test_00207";
import { reserveReturns } from "./benchmark_test_00209";
import * as settleLocationsModule from "./benchmark_test_00210";
import * as summarizeVendorsModule from "./benchmark_test_00211";
import submitPayoutsRouter from "./benchmark_test_00212";
import { publishCoupons } from "./benchmark_test_00213";
import * as summarizeStoresModule from "./benchmark_test_00214";
import * as reviewEstimatesModule from "./benchmark_test_00215";
import * as unlockAccountsModule from "./benchmark_test_00216";
import * as transferRegistrationsModule from "./benchmark_test_00217";
import * as rescheduleDepositsModule from "./benchmark_test_00218";
import detailDeliveries from "./benchmark_test_00219";
import * as publishCarriersModule from "./benchmark_test_00220";
import listRostersRouter from "./benchmark_test_00221";
import * as ratePickupsModule from "./benchmark_test_00222";
import { showEnrollments } from "./benchmark_test_00223";
import { estimatePrices } from "./benchmark_test_00224";
import finalizeLoansRouter from "./benchmark_test_00225";
import * as scheduleCoursesModule from "./benchmark_test_00226";
import publishOrdersRouter from "./benchmark_test_00228";
import priceProgramsRouter from "./benchmark_test_00229";
import pauseMenusRouter from "./benchmark_test_00230";
import * as prioritizeChannelsModule from "./benchmark_test_00231";
import * as listBudgetsModule from "./benchmark_test_00232";
import * as prioritizeBadgesModule from "./benchmark_test_00234";
import * as restoreWarrantiesModule from "./benchmark_test_00235";
import mergeTimesheetsRouter from "./benchmark_test_00236";
import * as rescheduleEventsModule from "./benchmark_test_00237";
import rateContactsRouter from "./benchmark_test_00238";
import reviewBalances from "./benchmark_test_00239";
import { rankDeliveries } from "./benchmark_test_00241";
import * as detailLessonsModule from "./benchmark_test_00243";
import * as reviewDepositsModule from "./benchmark_test_00245";
import reassignDeliveries from "./benchmark_test_00246";
import * as reserveQuotesModule from "./benchmark_test_00248";
import * as holdOrdersModule from "./benchmark_test_00249";
import * as mergeStoresModule from "./benchmark_test_00250";
import { reopenRefunds } from "./benchmark_test_00252";
import trackDiscountsRouter from "./benchmark_test_00253";
import { lockReturns } from "./benchmark_test_00254";
import * as rateLotsModule from "./benchmark_test_00255";
import splitItineraries from "./benchmark_test_00256";
import * as prioritizeOrdersModule from "./benchmark_test_00257";
import pauseWarrantiesRouter from "./benchmark_test_00258";
import { assignPurchases } from "./benchmark_test_00259";
import closeVehiclesRouter from "./benchmark_test_00260";
import { listCustomers } from "./benchmark_test_00261";
import * as prioritizeSeasonsModule from "./benchmark_test_00262";
import detailInvoices from "./benchmark_test_00263";
import * as confirmDevicesModule from "./benchmark_test_00266";
import reservePrescriptionsRouter from "./benchmark_test_00267";
import * as notifyStoresModule from "./benchmark_test_00270";
import * as confirmShiftsModule from "./benchmark_test_00271";
import * as archiveVouchersModule from "./benchmark_test_00272";
import * as scheduleEventsModule from "./benchmark_test_00273";
import * as detailMenusModule from "./benchmark_test_00274";
import confirmLeasesRouter from "./benchmark_test_00275";
import archiveAssets from "./benchmark_test_00276";
import * as showGrantsModule from "./benchmark_test_00277";
import * as createClinicsModule from "./benchmark_test_00279";
import listEnrollmentsRouter from "./benchmark_test_00281";
import * as pinCoursesModule from "./benchmark_test_00282";
import { closeCollections } from "./benchmark_test_00284";
import * as reserveVenuesModule from "./benchmark_test_00285";
import * as settleSuppliersModule from "./benchmark_test_00286";
import activatePositions from "./benchmark_test_00287";
import * as resumeInspectionsModule from "./benchmark_test_00288";
import * as finalizeInspectionsModule from "./benchmark_test_00289";
import reconcilePatientsRouter from "./benchmark_test_00290";
import * as unlockListingsModule from "./benchmark_test_00291";
import * as priceDeliveriesModule from "./benchmark_test_00292";
import submitTimesheets from "./benchmark_test_00293";
import mergeRentalsRouter from "./benchmark_test_00294";
import * as tallyTasksModule from "./benchmark_test_00298";
import suspendBalances from "./benchmark_test_00299";
import listEstimatesRouter from "./benchmark_test_00301";
import { reviewCarts } from "./benchmark_test_00302";
import * as duplicateAddressesModule from "./benchmark_test_00303";
import batchVouchersRouter from "./benchmark_test_00304";
import restoreBadgesRouter from "./benchmark_test_00305";
import reviewVouchers from "./benchmark_test_00307";
import * as holdPaymentsModule from "./benchmark_test_00308";
import * as estimateReceiptsModule from "./benchmark_test_00309";
import * as trackPricesModule from "./benchmark_test_00311";
import * as prioritizeWarrantiesModule from "./benchmark_test_00312";
import notifyPrescriptionsRouter from "./benchmark_test_00314";
import reconcileVehiclesRouter from "./benchmark_test_00316";
import * as reopenTrainingsModule from "./benchmark_test_00317";
import estimatePatientsRouter from "./benchmark_test_00318";
import * as mergeWarrantiesModule from "./benchmark_test_00320";
import * as rescheduleSubscriptionsModule from "./benchmark_test_00321";
import * as showCategoriesModule from "./benchmark_test_00322";
import duplicateDispatches from "./benchmark_test_00323";
import * as estimateClinicsModule from "./benchmark_test_00324";
import { publishLoans, storePublishLoans } from "./benchmark_test_00325";
import * as rateVehiclesModule from "./benchmark_test_00326";
import notifyFulfillments from "./benchmark_test_00327";
import * as listPickupsModule from "./benchmark_test_00329";
import * as rateWarrantiesModule from "./benchmark_test_00330";
import * as pinAccountsModule from "./benchmark_test_00331";
import { rateExpenses } from "./benchmark_test_00332";
import planEnrollmentsRouter from "./benchmark_test_00333";
import * as pricePartnersModule from "./benchmark_test_00334";
import * as trackDevicesModule from "./benchmark_test_00335";
import closeReturns from "./benchmark_test_00337";
import * as suspendReturnsModule from "./benchmark_test_00338";
import splitTenants from "./benchmark_test_00339";
import { confirmWarranties } from "./benchmark_test_00340";
import * as rateEventsModule from "./benchmark_test_00341";
import * as notifyClinicsModule from "./benchmark_test_00342";
import priceSeasonsRouter from "./benchmark_test_00344";
import approvePledgesRouter from "./benchmark_test_00346";
import prioritizePackages from "./benchmark_test_00347";
import * as closeAgreementsModule from "./benchmark_test_00350";
import * as closeWarehousesModule from "./benchmark_test_00351";
import * as showCoursesModule from "./benchmark_test_00352";
import * as pauseVisitsModule from "./benchmark_test_00353";
import { reassignTeams } from "./benchmark_test_00354";
import splitDeliveriesRouter from "./benchmark_test_00356";
import createEstimates from "./benchmark_test_00357";
import reconcilePricesRouter from "./benchmark_test_00359";
import { planVehicles } from "./benchmark_test_00360";
import archivePortfolios from "./benchmark_test_00362";
import estimateMilestones from "./benchmark_test_00363";
import * as suspendWarrantiesModule from "./benchmark_test_00364";
import * as pinCampaignsModule from "./benchmark_test_00365";
import { showSeasons } from "./benchmark_test_00366";
import rescheduleGuests from "./benchmark_test_00368";
import { reassignClaims } from "./benchmark_test_00369";
import duplicateLessonsRouter from "./benchmark_test_00370";
import * as splitCollectionsModule from "./benchmark_test_00371";
import { duplicateVenues } from "./benchmark_test_00372";
import pinPurchasesRouter from "./benchmark_test_00373";
import confirmReviews from "./benchmark_test_00374";
import * as splitDepartmentsModule from "./benchmark_test_00375";
import trackProjects from "./benchmark_test_00376";
import * as prioritizeAssetsModule from "./benchmark_test_00377";
import { cancelBudgets } from "./benchmark_test_00379";
import * as prioritizeWarehousesModule from "./benchmark_test_00381";
import { reviewBadges, storeReviewBadges } from "./benchmark_test_00382";
import * as planRewardsModule from "./benchmark_test_00383";
import { archiveCampaigns } from "./benchmark_test_00384";
import * as archiveGrantsModule from "./benchmark_test_00386";
import updateSubscriptionsRouter from "./benchmark_test_00389";
import { cancelCourses } from "./benchmark_test_00390";
import { createContacts } from "./benchmark_test_00391";
import * as closeSubscriptionsModule from "./benchmark_test_00394";
import * as duplicateMilestonesModule from "./benchmark_test_00395";
import * as closeFacilitiesModule from "./benchmark_test_00396";
import * as submitMenusModule from "./benchmark_test_00397";
import finalizeCategoriesRouter from "./benchmark_test_00398";
import mergeInstallmentsRouter from "./benchmark_test_00399";
import mergeDriversRouter from "./benchmark_test_00400";
import { batchJobs } from "./benchmark_test_00402";
import { trackSubscriptions } from "./benchmark_test_00404";
import reconcileVendors from "./benchmark_test_00406";
import * as estimateBatchesModule from "./benchmark_test_00407";
import { pinReturns } from "./benchmark_test_00408";
import * as suspendRatingsModule from "./benchmark_test_00409";
import detailPurchasesRouter from "./benchmark_test_00410";
import * as batchLoansModule from "./benchmark_test_00412";
import * as approveVisitsModule from "./benchmark_test_00413";
import * as estimateTasksModule from "./benchmark_test_00415";
import * as prioritizeBudgetsModule from "./benchmark_test_00416";
import * as archiveEventsModule from "./benchmark_test_00417";
import extendGuests from "./benchmark_test_00418";
import cancelToursRouter from "./benchmark_test_00419";
import * as pinLocationsModule from "./benchmark_test_00420";
import * as listPeriodsModule from "./benchmark_test_00421";
import lockDeliveriesRouter from "./benchmark_test_00422";
import * as archiveItinerariesModule from "./benchmark_test_00424";
import activateReviews from "./benchmark_test_00425";
import * as rescheduleCouponsModule from "./benchmark_test_00426";
import * as resumeItinerariesModule from "./benchmark_test_00427";
import * as reconcileParcelsModule from "./benchmark_test_00428";
import lockLeadsRouter from "./benchmark_test_00429";
import * as assignDriversModule from "./benchmark_test_00430";
import * as duplicateAssetsModule from "./benchmark_test_00431";
import * as closeInvoicesModule from "./benchmark_test_00432";
import * as publishInspectionsModule from "./benchmark_test_00433";
import { extendRentals } from "./benchmark_test_00434";
import * as activateTermsModule from "./benchmark_test_00436";
import { unlockLeases } from "./benchmark_test_00437";
import { settlePromotions } from "./benchmark_test_00438";
import * as approveBranchesModule from "./benchmark_test_00439";
import * as detailDiscountsModule from "./benchmark_test_00440";
import * as unlockWorkordersModule from "./benchmark_test_00441";
import { notifyAllocations } from "./benchmark_test_00443";
import { updateLessons } from "./benchmark_test_00444";
import transferVehiclesRouter from "./benchmark_test_00445";
import * as detailCouponsModule from "./benchmark_test_00446";
import * as reconcileCreditsModule from "./benchmark_test_00447";
import * as pauseBadgesModule from "./benchmark_test_00448";
import { showCarts } from "./benchmark_test_00450";
import * as notifyDeliveriesModule from "./benchmark_test_00452";
import { closePledges } from "./benchmark_test_00453";
import assignClinics from "./benchmark_test_00454";
import { extendAllocations } from "./benchmark_test_00455";
import lockPortfoliosRouter from "./benchmark_test_00456";
import * as mergeForecastsModule from "./benchmark_test_00457";
import { planSegments } from "./benchmark_test_00458";
import * as estimateCampaignsModule from "./benchmark_test_00459";
import pausePortfoliosRouter from "./benchmark_test_00460";
import { rateLeads } from "./benchmark_test_00461";
import unlockLessons from "./benchmark_test_00463";
import batchProductsRouter from "./benchmark_test_00464";
import * as publishToursModule from "./benchmark_test_00465";
import closeListingsRouter from "./benchmark_test_00467";
import * as confirmFulfillmentsModule from "./benchmark_test_00469";
import { settleInspections } from "./benchmark_test_00470";
import * as suspendMilestonesModule from "./benchmark_test_00471";
import publishCustomersRouter from "./benchmark_test_00472";
import * as detailCreditsModule from "./benchmark_test_00473";
import batchAssetsRouter from "./benchmark_test_00475";
import restoreBudgetsRouter from "./benchmark_test_00476";
import * as unlockPortfoliosModule from "./benchmark_test_00477";
import * as rateVisitsModule from "./benchmark_test_00479";
import restoreJobs from "./benchmark_test_00480";
import * as listPackagesModule from "./benchmark_test_00482";
import * as pricePrescriptionsModule from "./benchmark_test_00484";
import { assignTeams } from "./benchmark_test_00486";
import pauseTickets from "./benchmark_test_00487";
import * as notifyTenantsModule from "./benchmark_test_00488";
import * as restoreDeliveriesModule from "./benchmark_test_00489";
import reconcileBids from "./benchmark_test_00490";
import * as cancelStoresModule from "./benchmark_test_00492";
import * as pauseRostersModule from "./benchmark_test_00493";
import { reassignForecasts } from "./benchmark_test_00494";
import * as prioritizeDriversModule from "./benchmark_test_00495";
import trackItinerariesRouter from "./benchmark_test_00497";
import estimateCouponsRouter from "./benchmark_test_00498";
import * as activateSuppliersModule from "./benchmark_test_00499";
import * as createCoursesModule from "./benchmark_test_00501";
import publishPickups, { storePublishPickups } from "./benchmark_test_00502";
import * as notifyDepartmentsModule from "./benchmark_test_00503";
import * as createEnrollmentsModule from "./benchmark_test_00504";
import * as trackBalancesModule from "./benchmark_test_00505";
import priceCustomersRouter from "./benchmark_test_00506";
import * as holdBidsModule from "./benchmark_test_00507";
import trackPortfoliosRouter from "./benchmark_test_00508";
import suspendPricesRouter from "./benchmark_test_00510";
import * as pinTimesheetsModule from "./benchmark_test_00511";
import submitSegments from "./benchmark_test_00513";
import * as submitItinerariesModule from "./benchmark_test_00514";
import * as finalizePricesModule from "./benchmark_test_00515";
import { pauseDiscounts } from "./benchmark_test_00516";
import * as extendDriversModule from "./benchmark_test_00517";
import * as holdGrantsModule from "./benchmark_test_00519";
import * as assignCoursesModule from "./benchmark_test_00520";
import * as transferCarriersModule from "./benchmark_test_00521";
import { cancelPackages } from "./benchmark_test_00522";
import settleFulfillments from "./benchmark_test_00523";
import * as transferCollectionsModule from "./benchmark_test_00524";
import showCoupons from "./benchmark_test_00525";
import { createWarranties } from "./benchmark_test_00527";
import { restoreWarehouses } from "./benchmark_test_00528";
import * as createGuestsModule from "./benchmark_test_00529";
import approveLots from "./benchmark_test_00530";
import { duplicateLoans } from "./benchmark_test_00531";
import * as mergeChannelsModule from "./benchmark_test_00532";
import * as summarizeAccountsModule from "./benchmark_test_00534";
import * as rescheduleForecastsModule from "./benchmark_test_00537";
import rankReservationsRouter from "./benchmark_test_00538";
import suspendFulfillments from "./benchmark_test_00539";
import * as assignDeliveriesModule from "./benchmark_test_00540";
import restorePayoutsRouter from "./benchmark_test_00541";
import * as cancelChannelsModule from "./benchmark_test_00542";
import publishVendorsRouter from "./benchmark_test_00543";
import { tallyCredits } from "./benchmark_test_00544";
import archiveDiscountsRouter from "./benchmark_test_00548";
import * as detailPayoutsModule from "./benchmark_test_00549";
import * as holdInvoicesModule from "./benchmark_test_00550";
import * as transferVenuesModule from "./benchmark_test_00551";
import scheduleMenus from "./benchmark_test_00553";
import { reassignGrants } from "./benchmark_test_00555";
import { reserveWarehouses } from "./benchmark_test_00556";
import * as createLeasesModule from "./benchmark_test_00557";
import reconcileCourses from "./benchmark_test_00558";
import * as prioritizePurchasesModule from "./benchmark_test_00560";
import confirmAppointments from "./benchmark_test_00561";
import * as summarizeRewardsModule from "./benchmark_test_00562";
import * as restoreReceiptsModule from "./benchmark_test_00564";
import * as showSuppliersModule from "./benchmark_test_00565";
import createWishlistsRouter from "./benchmark_test_00566";
import * as reserveVehiclesModule from "./benchmark_test_00567";
import ratePatientsRouter from "./benchmark_test_00568";
import tallyCustomers from "./benchmark_test_00569";
import * as mergeCustomersModule from "./benchmark_test_00570";
import * as splitReceiptsModule from "./benchmark_test_00571";
import restoreRegistrationsRouter from "./benchmark_test_00572";
import * as assignTicketsModule from "./benchmark_test_00573";
import { lockVendors } from "./benchmark_test_00574";
import { approveReviews } from "./benchmark_test_00576";
import { restoreTerms } from "./benchmark_test_00577";
import * as holdVouchersModule from "./benchmark_test_00578";
import finalizeTenants from "./benchmark_test_00579";
import resumeDeliveriesRouter from "./benchmark_test_00581";
import { scheduleBookings } from "./benchmark_test_00583";
import * as summarizePortfoliosModule from "./benchmark_test_00584";
import restoreStoresRouter from "./benchmark_test_00585";
import * as batchKitsModule from "./benchmark_test_00586";
import publishRewardsRouter from "./benchmark_test_00587";
import * as notifyTermsModule from "./benchmark_test_00588";
import tallyContactsRouter from "./benchmark_test_00589";
import splitProductsRouter from "./benchmark_test_00590";
import * as holdRegistrationsModule from "./benchmark_test_00592";
import priceUnits from "./benchmark_test_00593";
import * as reopenUnitsModule from "./benchmark_test_00594";
import summarizePromotionsRouter from "./benchmark_test_00595";
import reassignInstallmentsRouter from "./benchmark_test_00596";
import * as detailCartsModule from "./benchmark_test_00597";
import reconcileEstimates from "./benchmark_test_00599";
import publishParcels from "./benchmark_test_00602";
import * as archiveAllocationsModule from "./benchmark_test_00604";
import finalizeOrdersRouter from "./benchmark_test_00605";
import * as notifyMenusModule from "./benchmark_test_00609";
import activateWishlists from "./benchmark_test_00610";
import * as prioritizeVisitsModule from "./benchmark_test_00611";
import * as duplicateGuestsModule from "./benchmark_test_00612";
import unlockRostersRouter from "./benchmark_test_00615";
import approveInstallmentsRouter from "./benchmark_test_00617";
import * as cancelRewardsModule from "./benchmark_test_00618";
import pinEstimatesRouter from "./benchmark_test_00619";
import * as detailDonationsModule from "./benchmark_test_00620";
import { restoreCoupons } from "./benchmark_test_00622";
import * as pauseDevicesModule from "./benchmark_test_00623";
import * as showRefundsModule from "./benchmark_test_00624";
import notifyProjects from "./benchmark_test_00625";
import transferLots from "./benchmark_test_00626";
import * as rateForecastsModule from "./benchmark_test_00628";
import * as rescheduleKitsModule from "./benchmark_test_00629";
import * as publishPortfoliosModule from "./benchmark_test_00630";
import rankDepositsRouter from "./benchmark_test_00632";
import * as confirmJobsModule from "./benchmark_test_00633";
import { finalizePeriods } from "./benchmark_test_00635";
import * as planEstimatesModule from "./benchmark_test_00636";
import reassignPayments from "./benchmark_test_00637";
import { holdLoans, storeHoldLoans } from "./benchmark_test_00638";
import * as reviewVendorsModule from "./benchmark_test_00639";
import * as tallyPrescriptionsModule from "./benchmark_test_00640";
import * as unlockSegmentsModule from "./benchmark_test_00641";
import * as reconcileDispatchesModule from "./benchmark_test_00642";
import * as splitPledgesModule from "./benchmark_test_00643";
import * as splitRentalsModule from "./benchmark_test_00644";
import * as pinCarriersModule from "./benchmark_test_00646";
import pinMemberships from "./benchmark_test_00647";
import settleShifts from "./benchmark_test_00648";
import scheduleEstimatesRouter from "./benchmark_test_00649";
import prioritizeBalancesRouter from "./benchmark_test_00650";
import * as reviewVenuesModule from "./benchmark_test_00652";
import * as archiveReceiptsModule from "./benchmark_test_00654";
import publishDevices from "./benchmark_test_00655";
import * as confirmTimesheetsModule from "./benchmark_test_00656";
import * as updateVisitsModule from "./benchmark_test_00658";
import * as cancelBranchesModule from "./benchmark_test_00659";
import notifyForecasts from "./benchmark_test_00660";
import { confirmCampaigns } from "./benchmark_test_00663";
import reconcileTripsRouter from "./benchmark_test_00664";
import * as trackMembershipsModule from "./benchmark_test_00665";
import batchProposalsRouter from "./benchmark_test_00667";
import * as tallyDiscountsModule from "./benchmark_test_00670";
import * as estimatePackagesModule from "./benchmark_test_00671";
import * as createMilestonesModule from "./benchmark_test_00672";
import * as prioritizePricesModule from "./benchmark_test_00673";
import * as submitContractsModule from "./benchmark_test_00674";
import * as unlockPayoutsModule from "./benchmark_test_00675";
import duplicateSeasons from "./benchmark_test_00676";
import archivePositions from "./benchmark_test_00677";
import * as trackGrantsModule from "./benchmark_test_00678";
import * as suspendTimesheetsModule from "./benchmark_test_00679";
import pauseCarts from "./benchmark_test_00680";
import listForecasts from "./benchmark_test_00681";
import tallyReviewsRouter from "./benchmark_test_00683";
import * as detailSeasonsModule from "./benchmark_test_00684";
import * as finalizeShipmentsModule from "./benchmark_test_00686";
import * as splitAgreementsModule from "./benchmark_test_00687";
import * as rateBalancesModule from "./benchmark_test_00689";
import summarizeCredits from "./benchmark_test_00690";
import rankLeases from "./benchmark_test_00692";
import { activateProposals } from "./benchmark_test_00694";
import archiveVenues from "./benchmark_test_00695";
import * as reopenChannelsModule from "./benchmark_test_00696";
import * as reserveUnitsModule from "./benchmark_test_00697";
import rankPromotions from "./benchmark_test_00699";
import priceBookingsRouter from "./benchmark_test_00700";
import * as priceClaimsModule from "./benchmark_test_00702";
import lockSeasons from "./benchmark_test_00703";
import * as unlockExpensesModule from "./benchmark_test_00704";
import * as updateVouchersModule from "./benchmark_test_00705";
import * as batchPricesModule from "./benchmark_test_00707";
import splitSurveys from "./benchmark_test_00708";
import detailAppointments from "./benchmark_test_00710";
import * as prioritizePeriodsModule from "./benchmark_test_00712";
import * as rescheduleVehiclesModule from "./benchmark_test_00715";
import priceRentalsRouter from "./benchmark_test_00716";
import { reviewContracts } from "./benchmark_test_00717";
import * as suspendListingsModule from "./benchmark_test_00718";
import approveReservationsRouter from "./benchmark_test_00719";
import approveLessonsRouter from "./benchmark_test_00720";
import * as detailMembershipsModule from "./benchmark_test_00721";
import { summarizeQuotes } from "./benchmark_test_00724";
import * as tallyWishlistsModule from "./benchmark_test_00729";
import * as priceShipmentsModule from "./benchmark_test_00731";
import batchDevices from "./benchmark_test_00732";
import * as activateLoansModule from "./benchmark_test_00733";
import * as mergeProposalsModule from "./benchmark_test_00734";
import * as settleDiscountsModule from "./benchmark_test_00735";
import archiveBranchesRouter from "./benchmark_test_00737";
import rankBranchesRouter from "./benchmark_test_00738";
import * as pinJobsModule from "./benchmark_test_00739";
import * as batchPositionsModule from "./benchmark_test_00740";
import tallyForecastsRouter from "./benchmark_test_00741";
import { transferEnrollments } from "./benchmark_test_00742";
import { reopenBenefits } from "./benchmark_test_00743";
import * as assignRentalsModule from "./benchmark_test_00744";
import reviewPrescriptionsRouter from "./benchmark_test_00745";
import { detailPeriods, storeDetailPeriods } from "./benchmark_test_00746";
import closeKits from "./benchmark_test_00747";
import resumeFacilities, { storeResumeFacilities } from "./benchmark_test_00748";
import estimateShiftsRouter from "./benchmark_test_00749";
import * as assignLessonsModule from "./benchmark_test_00750";
import * as closeMilestonesModule from "./benchmark_test_00751";
import * as resumePayoutsModule from "./benchmark_test_00752";
import splitSeasons from "./benchmark_test_00753";
import archiveQuotesRouter from "./benchmark_test_00755";
import { scheduleCredits } from "./benchmark_test_00756";
import rateTrainingsRouter from "./benchmark_test_00757";
import reserveSubscriptionsRouter from "./benchmark_test_00758";
import { cancelLots } from "./benchmark_test_00759";
import { pinTeams } from "./benchmark_test_00760";
import tallyBenefits from "./benchmark_test_00761";
import * as confirmCategoriesModule from "./benchmark_test_00762";
import estimateBranches from "./benchmark_test_00763";
import * as publishDepositsModule from "./benchmark_test_00764";
import * as pauseListingsModule from "./benchmark_test_00765";
import submitRegistrationsRouter from "./benchmark_test_00766";
import * as reassignDepositsModule from "./benchmark_test_00767";
import * as restoreAgreementsModule from "./benchmark_test_00768";
import notifySubscriptionsRouter from "./benchmark_test_00769";
import finalizeAccounts from "./benchmark_test_00770";
import { notifyBookings } from "./benchmark_test_00771";
import * as splitChannelsModule from "./benchmark_test_00772";
import { trackShifts } from "./benchmark_test_00773";
import assignToursRouter from "./benchmark_test_00774";
import * as updateTasksModule from "./benchmark_test_00775";
import detailCampaigns from "./benchmark_test_00776";
import * as planFleetsModule from "./benchmark_test_00778";
import * as duplicateBalancesModule from "./benchmark_test_00779";
import showPackagesRouter from "./benchmark_test_00780";
import * as reviewVisitsModule from "./benchmark_test_00782";
import * as prioritizeToursModule from "./benchmark_test_00785";
import reopenVenuesRouter from "./benchmark_test_00786";
import * as reassignExpensesModule from "./benchmark_test_00787";
import { rescheduleTours } from "./benchmark_test_00789";
import * as approveFacilitiesModule from "./benchmark_test_00790";
import * as notifyProposalsModule from "./benchmark_test_00791";
import * as suspendSeasonsModule from "./benchmark_test_00792";
import { rankProjects } from "./benchmark_test_00793";
import submitTasksRouter from "./benchmark_test_00794";
import * as rateListingsModule from "./benchmark_test_00796";
import splitOrders from "./benchmark_test_00798";
import * as settleBadgesModule from "./benchmark_test_00800";
import { mergeTours } from "./benchmark_test_00801";
import { suspendRewards } from "./benchmark_test_00802";
import summarizeDiscounts from "./benchmark_test_00804";
import * as reopenPartnersModule from "./benchmark_test_00805";
import * as pausePatientsModule from "./benchmark_test_00806";
import * as assignCreditsModule from "./benchmark_test_00807";
import reserveBids from "./benchmark_test_00808";
import suspendEnrollmentsRouter from "./benchmark_test_00809";
import holdPatientsRouter from "./benchmark_test_00811";
import cancelBookingsRouter from "./benchmark_test_00812";
import batchReturnsRouter from "./benchmark_test_00814";
import { summarizeUnits } from "./benchmark_test_00815";
import prioritizeLoansRouter from "./benchmark_test_00817";
import batchAccountsRouter from "./benchmark_test_00818";
import * as priceRostersModule from "./benchmark_test_00819";
import duplicateReviewsRouter from "./benchmark_test_00820";
import * as estimateLoansModule from "./benchmark_test_00821";
import { showReturns } from "./benchmark_test_00822";
import * as rankPricesModule from "./benchmark_test_00823";
import * as updateRegistrationsModule from "./benchmark_test_00824";
import { approvePrograms, storeApprovePrograms } from "./benchmark_test_00825";
import assignPositions from "./benchmark_test_00826";
import * as reserveRewardsModule from "./benchmark_test_00827";
import * as priceContactsModule from "./benchmark_test_00828";
import router_1 from "./router_1";
import router_2 from "./router_2";
import router_3 from "./router_3";
import { NextFunction, Request, Response } from "express";

const router = Router();
const securityHeaders = (req: Request, res: Response, next: NextFunction): void => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
};
router.use(securityHeaders);
const asyncHandler = (handler: (req: Request, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};
router.route("/lessons/list").post(asyncHandler(listLessons));
router.use("/vendors", estimateVendorsRouter);
router.use("/credits", finalizeCreditsRouter);
router.route("/projects/suspend").post(asyncHandler(suspendProjects));
router.post("/claims/suspend", asyncHandler(suspendClaimsModule.suspendClaims));
router.post("/accounts/merge", asyncHandler(mergeAccounts));
router.post("/packages/resume", asyncHandler(resumePackagesModule.resumePackages));
router.route("/stores/pin").post(asyncHandler(pinStores));
router.use("/menus", reopenMenusRouter);
router.use("/departments", confirmDepartmentsRouter);
router.post("/periods/cancel", asyncHandler(cancelPeriodsModule.cancelPeriods));
router.post("/contacts/close/:id", asyncHandler(closeContactsModule.closeContacts));
router.use("/leads", createLeadsRouter);
router.post("/tours/archive", asyncHandler(archiveTours));
router.use("/credits", notifyCreditsRouter);
router.post("/pledges/pin", asyncHandler(pinPledgesModule.pinPledges));
router.post("/reviews/estimate", asyncHandler(estimateReviews));
router.route("/rosters/close").post(asyncHandler(closeRosters));
router.post("/articles/summarize", asyncHandler(summarizeArticlesModule.summarizeArticles));
router.post("/estimates/show/:id", asyncHandler(showEstimatesModule.showEstimates));
router.post("/coupons/price", asyncHandler(priceCouponsModule.priceCoupons));
router.route("/balances/activate").post(asyncHandler(activateBalances));
router.post("/carts/activate", asyncHandler(activateCarts));
router.route("/teams/reserve").post(asyncHandler(reserveTeams));
router.post("/positions/duplicate", asyncHandler(duplicatePositionsModule.duplicatePositions));
router.post("/positions/duplicate/draft", asyncHandler(duplicatePositionsModule.storeDuplicatePositions));
router.post("/subscriptions/batch", asyncHandler(batchSubscriptionsModule.batchSubscriptions));
router.route("/reservations/prioritize").post(asyncHandler(prioritizeReservations));
router.route("/programs/plan").post(asyncHandler(planPrograms));
router.use("/venues", prioritizeVenuesRouter);
router.use("/portfolios", reschedulePortfoliosRouter);
router.use("/listings", splitListingsRouter);
router.post("/estimates/submit/:id", asyncHandler(submitEstimatesModule.submitEstimates));
router.post("/lessons/show", asyncHandler(showLessons));
router.use("/facilities", listFacilitiesRouter);
router.use("/clinics", suspendClinicsRouter);
router.post("/benefits/activate", asyncHandler(activateBenefitsModule.activateBenefits));
router.route("/itineraries/settle").post(asyncHandler(settleItineraries));
router.post("/leases/estimate", asyncHandler(estimateLeases));
router.post("/leads/reconcile", asyncHandler(reconcileLeads));
router.post("/tickets/restore", asyncHandler(restoreTicketsModule.restoreTickets));
router.route("/plans/price").post(asyncHandler(pricePlans));
router.route("/plans/price/draft").post(asyncHandler(storePricePlans));
router.post("/installments/reschedule", asyncHandler(rescheduleInstallments));
router.post("/rosters/summarize", asyncHandler(summarizeRosters));
router.post("/appointments/list", asyncHandler(listAppointments));
router.post("/warehouses/duplicate", asyncHandler(duplicateWarehouses));
router.route("/teams/finalize").post(asyncHandler(finalizeTeams));
router.use("/menus", priceMenusRouter);
router.post("/grants/detail", asyncHandler(detailGrants));
router.post("/promotions/extend", asyncHandler(extendPromotionsModule.extendPromotions));
router.post("/promotions/extend/draft", asyncHandler(extendPromotionsModule.storeExtendPromotions));
router.route("/deliveries/transfer").post(asyncHandler(transferDeliveries));
router.route("/deliveries/transfer/draft").post(asyncHandler(storeTransferDeliveries));
router.route("/lessons/publish").post(asyncHandler(publishLessons));
router.route("/lessons/publish/draft").post(asyncHandler(storePublishLessons));
router.route("/discounts/pin").post(asyncHandler(pinDiscounts));
router.post("/projects/prioritize", asyncHandler(prioritizeProjects));
router.post("/patients/price", asyncHandler(pricePatients));
router.post("/tenants/submit", asyncHandler(submitTenantsModule.submitTenants));
router.use("/badges", estimateBadgesRouter);
router.post("/articles/publish", asyncHandler(publishArticlesModule.publishArticles));
router.route("/leads/price").post(asyncHandler(priceLeads));
router.post("/inspections/update", asyncHandler(updateInspectionsModule.updateInspections));
router.post("/departments/review", asyncHandler(reviewDepartmentsModule.reviewDepartments));
router.post("/programs/extend", asyncHandler(extendProgramsModule.extendPrograms));
router.use("/trainings", unlockTrainingsRouter);
router.post("/seasons/pin", asyncHandler(pinSeasonsModule.pinSeasons));
router.post("/wishlists/track", asyncHandler(trackWishlistsModule.trackWishlists));
router.route("/clinics/close").post(asyncHandler(closeClinics));
router.route("/departments/suspend").post(asyncHandler(suspendDepartments));
router.use("/appointments", reviewAppointmentsRouter);
router.route("/menus/restore").post(asyncHandler(restoreMenus));
router.post("/expenses/duplicate", asyncHandler(duplicateExpenses));
router.post("/events/reserve", asyncHandler(reserveEventsModule.reserveEvents));
router.route("/teams/rank").post(asyncHandler(rankTeams));
router.route("/reviews/assign").post(asyncHandler(assignReviews));
router.route("/articles/activate").post(asyncHandler(activateArticles));
router.post("/devices/notify", asyncHandler(notifyDevicesModule.notifyDevices));
router.post("/installments/show", asyncHandler(showInstallments));
router.post("/collections/reserve", asyncHandler(reserveCollections));
router.post("/milestones/pin", asyncHandler(pinMilestonesModule.pinMilestones));
router.route("/tickets/list").post(asyncHandler(listTickets));
router.use("/pickups", notifyPickupsRouter);
router.use("/categories", transferCategoriesRouter);
router.route("/shifts/review").post(asyncHandler(reviewShifts));
router.use("/surveys", detailSurveysRouter);
router.use("/customers", pinCustomersRouter);
router.route("/rewards/activate").post(asyncHandler(activateRewards));
router.post("/devices/cancel", asyncHandler(cancelDevicesModule.cancelDevices));
router.route("/installments/notify").post(asyncHandler(notifyInstallments));
router.use("/fulfillments", showFulfillmentsRouter);
router.post("/suppliers/assign", asyncHandler(assignSuppliersModule.assignSuppliers));
router.route("/venues/assign").post(asyncHandler(assignVenues));
router.route("/coupons/rank").post(asyncHandler(rankCoupons));
router.post("/balances/update", asyncHandler(updateBalancesModule.updateBalances));
router.use("/drivers", tallyDriversRouter);
router.use("/seasons", mergeSeasonsRouter);
router.use("/loans", reviewLoansRouter);
router.post("/listings/track", asyncHandler(trackListings));
router.route("/kits/finalize").post(asyncHandler(finalizeKits));
router.route("/loans/summarize").post(asyncHandler(summarizeLoans));
router.post("/assets/summarize", asyncHandler(summarizeAssets));
router.post("/vouchers/reconcile", asyncHandler(reconcileVouchers));
router.use("/transfers", extendTransfersRouter);
router.use("/installments", finalizeInstallmentsRouter);
router.post("/purchases/unlock", asyncHandler(unlockPurchasesModule.unlockPurchases));
router.route("/subscriptions/plan").post(asyncHandler(planSubscriptions));
router.use("/reservations", scheduleReservationsRouter);
router.post("/loans/resume", asyncHandler(resumeLoansModule.resumeLoans));
router.post("/carts/tally/:id", asyncHandler(tallyCartsModule.tallyCarts));
router.use("/kits", rateKitsRouter);
router.route("/tasks/merge").post(asyncHandler(mergeTasks));
router.post("/rentals/pin", asyncHandler(pinRentalsModule.pinRentals));
router.post("/units/notify", asyncHandler(notifyUnitsModule.notifyUnits));
router.route("/collections/plan").post(asyncHandler(planCollections));
router.post("/partners/unlock", asyncHandler(unlockPartners));
router.post("/tours/track", asyncHandler(trackTours));
router.post("/departments/finalize", asyncHandler(finalizeDepartmentsModule.finalizeDepartments));
router.post("/returns/reserve", asyncHandler(reserveReturns));
router.post("/vendors/summarize", asyncHandler(summarizeVendorsModule.summarizeVendors));
router.use("/payouts", submitPayoutsRouter);
router.post("/coupons/publish", asyncHandler(publishCoupons));
router.route("/deliveries/detail").post(asyncHandler(detailDeliveries));
router.use("/rosters", listRostersRouter);
router.post("/enrollments/show/:id", asyncHandler(showEnrollments));
router.post("/prices/estimate", asyncHandler(estimatePrices));
router.use("/loans", finalizeLoansRouter);
router.use("/orders", publishOrdersRouter);
router.use("/programs", priceProgramsRouter);
router.use("/menus", pauseMenusRouter);
router.post("/budgets/list", asyncHandler(listBudgetsModule.listBudgets));
router.post("/badges/prioritize", asyncHandler(prioritizeBadgesModule.prioritizeBadges));
router.use("/timesheets", mergeTimesheetsRouter);
router.use("/contacts", rateContactsRouter);
router.route("/balances/review").post(asyncHandler(reviewBalances));
router.post("/deliveries/rank", asyncHandler(rankDeliveries));
router.route("/deliveries/reassign").post(asyncHandler(reassignDeliveries));
router.post("/refunds/reopen", asyncHandler(reopenRefunds));
router.use("/discounts", trackDiscountsRouter);
router.post("/returns/lock", asyncHandler(lockReturns));
router.route("/itineraries/split").post(asyncHandler(splitItineraries));
router.use("/warranties", pauseWarrantiesRouter);
router.post("/purchases/assign", asyncHandler(assignPurchases));
router.use("/vehicles", closeVehiclesRouter);
router.post("/customers/list", asyncHandler(listCustomers));
router.post("/seasons/prioritize", asyncHandler(prioritizeSeasonsModule.prioritizeSeasons));
router.route("/invoices/detail").post(asyncHandler(detailInvoices));
router.post("/devices/confirm", asyncHandler(confirmDevicesModule.confirmDevices));
router.use("/prescriptions", reservePrescriptionsRouter);
router.post("/shifts/confirm", asyncHandler(confirmShiftsModule.confirmShifts));
router.post("/events/schedule", asyncHandler(scheduleEventsModule.scheduleEvents));
router.post("/menus/detail", asyncHandler(detailMenusModule.detailMenus));
router.use("/leases", confirmLeasesRouter);
router.route("/assets/archive").post(asyncHandler(archiveAssets));
router.post("/grants/show", asyncHandler(showGrantsModule.showGrants));
router.use("/enrollments", listEnrollmentsRouter);
router.post("/collections/close", asyncHandler(closeCollections));
router.post("/venues/reserve", asyncHandler(reserveVenuesModule.reserveVenues));
router.post("/suppliers/settle", asyncHandler(settleSuppliersModule.settleSuppliers));
router.route("/positions/activate").post(asyncHandler(activatePositions));
router.post("/inspections/finalize", asyncHandler(finalizeInspectionsModule.finalizeInspections));
router.use("/patients", reconcilePatientsRouter);
router.post("/deliveries/price", asyncHandler(priceDeliveriesModule.priceDeliveries));
router.route("/timesheets/submit").post(asyncHandler(submitTimesheets));
router.use("/rentals", mergeRentalsRouter);
router.post("/tasks/tally", asyncHandler(tallyTasksModule.tallyTasks));
router.route("/balances/suspend").post(asyncHandler(suspendBalances));
router.use("/estimates", listEstimatesRouter);
router.post("/carts/review", asyncHandler(reviewCarts));
router.post("/addresses/duplicate", asyncHandler(duplicateAddressesModule.duplicateAddresses));
router.use("/vouchers", batchVouchersRouter);
router.use("/badges", restoreBadgesRouter);
router.route("/vouchers/review").post(asyncHandler(reviewVouchers));
router.post("/payments/hold", asyncHandler(holdPaymentsModule.holdPayments));
router.use("/prescriptions", notifyPrescriptionsRouter);
router.use("/vehicles", reconcileVehiclesRouter);
router.use("/patients", estimatePatientsRouter);
router.route("/dispatches/duplicate").post(asyncHandler(duplicateDispatches));
router.post("/loans/publish", asyncHandler(publishLoans));
router.post("/loans/publish/draft", asyncHandler(storePublishLoans));
router.route("/fulfillments/notify").post(asyncHandler(notifyFulfillments));
router.post("/pickups/list", asyncHandler(listPickupsModule.listPickups));
router.post("/pickups/list/draft", asyncHandler(listPickupsModule.storeListPickups));
router.post("/warranties/rate", asyncHandler(rateWarrantiesModule.rateWarranties));
router.post("/expenses/rate/:id", asyncHandler(rateExpenses));
router.use("/enrollments", planEnrollmentsRouter);
router.post("/partners/price", asyncHandler(pricePartnersModule.pricePartners));
router.route("/returns/close").post(asyncHandler(closeReturns));
router.route("/tenants/split").post(asyncHandler(splitTenants));
router.post("/warranties/confirm", asyncHandler(confirmWarranties));
router.use("/seasons", priceSeasonsRouter);
router.use("/pledges", approvePledgesRouter);
router.route("/packages/prioritize").post(asyncHandler(prioritizePackages));
router.post("/teams/reassign", asyncHandler(reassignTeams));
router.use("/deliveries", splitDeliveriesRouter);
router.route("/estimates/create").post(asyncHandler(createEstimates));
router.use("/prices", reconcilePricesRouter);
router.post("/vehicles/plan", asyncHandler(planVehicles));
router.route("/portfolios/archive").post(asyncHandler(archivePortfolios));
router.route("/milestones/estimate").post(asyncHandler(estimateMilestones));
router.post("/seasons/show", asyncHandler(showSeasons));
router.route("/guests/reschedule").post(asyncHandler(rescheduleGuests));
router.post("/claims/reassign", asyncHandler(reassignClaims));
router.use("/lessons", duplicateLessonsRouter);
router.post("/venues/duplicate", asyncHandler(duplicateVenues));
router.use("/purchases", pinPurchasesRouter);
router.route("/reviews/confirm").post(asyncHandler(confirmReviews));
router.post("/departments/split", asyncHandler(splitDepartmentsModule.splitDepartments));
router.route("/projects/track").post(asyncHandler(trackProjects));
router.post("/budgets/cancel", asyncHandler(cancelBudgets));
router.post("/badges/review", asyncHandler(reviewBadges));
router.post("/badges/review/draft", asyncHandler(storeReviewBadges));
router.post("/campaigns/archive", asyncHandler(archiveCampaigns));
router.use("/subscriptions", updateSubscriptionsRouter);
router.post("/courses/cancel", asyncHandler(cancelCourses));
router.post("/contacts/create", asyncHandler(createContacts));
router.use("/categories", finalizeCategoriesRouter);
router.use("/installments", mergeInstallmentsRouter);
router.use("/drivers", mergeDriversRouter);
router.post("/jobs/batch", asyncHandler(batchJobs));
router.post("/subscriptions/track", asyncHandler(trackSubscriptions));
router.route("/vendors/reconcile").post(asyncHandler(reconcileVendors));
router.post("/returns/pin", asyncHandler(pinReturns));
router.post("/ratings/suspend", asyncHandler(suspendRatingsModule.suspendRatings));
router.use("/purchases", detailPurchasesRouter);
router.post("/loans/batch", asyncHandler(batchLoansModule.batchLoans));
router.post("/budgets/prioritize", asyncHandler(prioritizeBudgetsModule.prioritizeBudgets));
router.route("/guests/extend").post(asyncHandler(extendGuests));
router.use("/tours", cancelToursRouter);
router.use("/deliveries", lockDeliveriesRouter);
router.route("/reviews/activate").post(asyncHandler(activateReviews));
router.post("/itineraries/resume", asyncHandler(resumeItinerariesModule.resumeItineraries));
router.post("/parcels/reconcile", asyncHandler(reconcileParcelsModule.reconcileParcels));
router.use("/leads", lockLeadsRouter);
router.post("/drivers/assign", asyncHandler(assignDriversModule.assignDrivers));
router.post("/invoices/close", asyncHandler(closeInvoicesModule.closeInvoices));
router.post("/rentals/extend", asyncHandler(extendRentals));
router.post("/leases/unlock", asyncHandler(unlockLeases));
router.post("/promotions/settle/:id", asyncHandler(settlePromotions));
router.post("/branches/approve", asyncHandler(approveBranchesModule.approveBranches));
router.post("/allocations/notify", asyncHandler(notifyAllocations));
router.post("/lessons/update", asyncHandler(updateLessons));
router.use("/vehicles", transferVehiclesRouter);
router.post("/credits/reconcile", asyncHandler(reconcileCreditsModule.reconcileCredits));
router.post("/badges/pause", asyncHandler(pauseBadgesModule.pauseBadges));
router.post("/carts/show", asyncHandler(showCarts));
router.post("/pledges/close", asyncHandler(closePledges));
router.route("/clinics/assign").post(asyncHandler(assignClinics));
router.post("/allocations/extend", asyncHandler(extendAllocations));
router.use("/portfolios", lockPortfoliosRouter);
router.post("/segments/plan", asyncHandler(planSegments));
router.use("/portfolios", pausePortfoliosRouter);
router.post("/leads/rate", asyncHandler(rateLeads));
router.route("/lessons/unlock").post(asyncHandler(unlockLessons));
router.use("/products", batchProductsRouter);
router.use("/listings", closeListingsRouter);
router.post("/inspections/settle", asyncHandler(settleInspections));
router.post("/milestones/suspend", asyncHandler(suspendMilestonesModule.suspendMilestones));
router.use("/customers", publishCustomersRouter);
router.use("/assets", batchAssetsRouter);
router.use("/budgets", restoreBudgetsRouter);
router.post("/visits/rate", asyncHandler(rateVisitsModule.rateVisits));
router.route("/jobs/restore").post(asyncHandler(restoreJobs));
router.post("/packages/list", asyncHandler(listPackagesModule.listPackages));
router.post("/teams/assign", asyncHandler(assignTeams));
router.route("/tickets/pause").post(asyncHandler(pauseTickets));
router.post("/deliveries/restore", asyncHandler(restoreDeliveriesModule.restoreDeliveries));
router.route("/bids/reconcile").post(asyncHandler(reconcileBids));
router.post("/stores/cancel", asyncHandler(cancelStoresModule.cancelStores));
router.post("/forecasts/reassign", asyncHandler(reassignForecasts));
router.use("/itineraries", trackItinerariesRouter);
router.use("/coupons", estimateCouponsRouter);
router.post("/suppliers/activate/:id", asyncHandler(activateSuppliersModule.activateSuppliers));
router.post("/courses/create", asyncHandler(createCoursesModule.createCourses));
router.route("/pickups/publish").post(asyncHandler(publishPickups));
router.route("/pickups/publish/draft").post(asyncHandler(storePublishPickups));
router.use("/customers", priceCustomersRouter);
router.post("/bids/hold", asyncHandler(holdBidsModule.holdBids));
router.use("/portfolios", trackPortfoliosRouter);
router.use("/prices", suspendPricesRouter);
router.route("/segments/submit").post(asyncHandler(submitSegments));
router.post("/discounts/pause", asyncHandler(pauseDiscounts));
router.post("/drivers/extend", asyncHandler(extendDriversModule.extendDrivers));
router.post("/drivers/extend/draft", asyncHandler(extendDriversModule.storeExtendDrivers));
router.post("/packages/cancel", asyncHandler(cancelPackages));
router.route("/fulfillments/settle").post(asyncHandler(settleFulfillments));
router.route("/coupons/show").post(asyncHandler(showCoupons));
router.post("/warranties/create", asyncHandler(createWarranties));
router.post("/warehouses/restore", asyncHandler(restoreWarehouses));
router.route("/lots/approve").post(asyncHandler(approveLots));
router.post("/loans/duplicate", asyncHandler(duplicateLoans));
router.post("/channels/merge", asyncHandler(mergeChannelsModule.mergeChannels));
router.post("/forecasts/reschedule", asyncHandler(rescheduleForecastsModule.rescheduleForecasts));
router.use("/reservations", rankReservationsRouter);
router.route("/fulfillments/suspend").post(asyncHandler(suspendFulfillments));
router.post("/deliveries/assign", asyncHandler(assignDeliveriesModule.assignDeliveries));
router.use("/payouts", restorePayoutsRouter);
router.post("/channels/cancel", asyncHandler(cancelChannelsModule.cancelChannels));
router.use("/vendors", publishVendorsRouter);
router.post("/credits/tally", asyncHandler(tallyCredits));
router.use("/discounts", archiveDiscountsRouter);
router.route("/menus/schedule").post(asyncHandler(scheduleMenus));
router.post("/grants/reassign", asyncHandler(reassignGrants));
router.post("/warehouses/reserve", asyncHandler(reserveWarehouses));
router.route("/courses/reconcile").post(asyncHandler(reconcileCourses));
router.route("/appointments/confirm").post(asyncHandler(confirmAppointments));
router.post("/rewards/summarize", asyncHandler(summarizeRewardsModule.summarizeRewards));
router.use("/wishlists", createWishlistsRouter);
router.use("/patients", ratePatientsRouter);
router.route("/customers/tally").post(asyncHandler(tallyCustomers));
router.post("/customers/merge", asyncHandler(mergeCustomersModule.mergeCustomers));
router.post("/receipts/split", asyncHandler(splitReceiptsModule.splitReceipts));
router.use("/registrations", restoreRegistrationsRouter);
router.post("/vendors/lock", asyncHandler(lockVendors));
router.post("/reviews/approve", asyncHandler(approveReviews));
router.post("/terms/restore", asyncHandler(restoreTerms));
router.post("/vouchers/hold", asyncHandler(holdVouchersModule.holdVouchers));
router.route("/tenants/finalize").post(asyncHandler(finalizeTenants));
router.use("/deliveries", resumeDeliveriesRouter);
router.post("/bookings/schedule", asyncHandler(scheduleBookings));
router.use("/stores", restoreStoresRouter);
router.use("/rewards", publishRewardsRouter);
router.post("/terms/notify", asyncHandler(notifyTermsModule.notifyTerms));
router.use("/contacts", tallyContactsRouter);
router.use("/products", splitProductsRouter);
router.route("/units/price").post(asyncHandler(priceUnits));
router.use("/promotions", summarizePromotionsRouter);
router.use("/installments", reassignInstallmentsRouter);
router.route("/estimates/reconcile").post(asyncHandler(reconcileEstimates));
router.route("/parcels/publish").post(asyncHandler(publishParcels));
router.use("/orders", finalizeOrdersRouter);
router.route("/wishlists/activate").post(asyncHandler(activateWishlists));
router.use("/rosters", unlockRostersRouter);
router.use("/installments", approveInstallmentsRouter);
router.use("/estimates", pinEstimatesRouter);
router.post("/coupons/restore", asyncHandler(restoreCoupons));
router.post("/refunds/show", asyncHandler(showRefundsModule.showRefunds));
router.route("/projects/notify").post(asyncHandler(notifyProjects));
router.route("/lots/transfer").post(asyncHandler(transferLots));
router.post("/forecasts/rate", asyncHandler(rateForecastsModule.rateForecasts));
router.post("/kits/reschedule", asyncHandler(rescheduleKitsModule.rescheduleKits));
router.use("/deposits", rankDepositsRouter);
router.post("/jobs/confirm", asyncHandler(confirmJobsModule.confirmJobs));
router.post("/jobs/confirm/draft", asyncHandler(confirmJobsModule.storeConfirmJobs));
router.post("/periods/finalize", asyncHandler(finalizePeriods));
router.route("/payments/reassign").post(asyncHandler(reassignPayments));
router.post("/loans/hold", asyncHandler(holdLoans));
router.post("/loans/hold/draft", asyncHandler(storeHoldLoans));
router.route("/memberships/pin").post(asyncHandler(pinMemberships));
router.route("/shifts/settle").post(asyncHandler(settleShifts));
router.use("/estimates", scheduleEstimatesRouter);
router.use("/balances", prioritizeBalancesRouter);
router.route("/devices/publish").post(asyncHandler(publishDevices));
router.post("/timesheets/confirm", asyncHandler(confirmTimesheetsModule.confirmTimesheets));
router.route("/forecasts/notify").post(asyncHandler(notifyForecasts));
router.post("/campaigns/confirm", asyncHandler(confirmCampaigns));
router.use("/trips", reconcileTripsRouter);
router.post("/memberships/track", asyncHandler(trackMembershipsModule.trackMemberships));
router.use("/proposals", batchProposalsRouter);
router.post("/discounts/tally", asyncHandler(tallyDiscountsModule.tallyDiscounts));
router.route("/seasons/duplicate").post(asyncHandler(duplicateSeasons));
router.route("/positions/archive").post(asyncHandler(archivePositions));
router.route("/carts/pause").post(asyncHandler(pauseCarts));
router.route("/forecasts/list").post(asyncHandler(listForecasts));
router.use("/reviews", tallyReviewsRouter);
router.post("/seasons/detail", asyncHandler(detailSeasonsModule.detailSeasons));
router.route("/credits/summarize").post(asyncHandler(summarizeCredits));
router.route("/leases/rank").post(asyncHandler(rankLeases));
router.post("/proposals/activate", asyncHandler(activateProposals));
router.route("/venues/archive").post(asyncHandler(archiveVenues));
router.post("/units/reserve", asyncHandler(reserveUnitsModule.reserveUnits));
router.route("/promotions/rank").post(asyncHandler(rankPromotions));
router.use("/bookings", priceBookingsRouter);
router.route("/seasons/lock").post(asyncHandler(lockSeasons));
router.route("/surveys/split").post(asyncHandler(splitSurveys));
router.route("/appointments/detail").post(asyncHandler(detailAppointments));
router.use("/rentals", priceRentalsRouter);
router.post("/contracts/review", asyncHandler(reviewContracts));
router.use("/reservations", approveReservationsRouter);
router.use("/lessons", approveLessonsRouter);
router.post("/memberships/detail", asyncHandler(detailMembershipsModule.detailMemberships));
router.post("/quotes/summarize", asyncHandler(summarizeQuotes));
router.route("/devices/batch").post(asyncHandler(batchDevices));
router.use("/branches", archiveBranchesRouter);
router.use("/branches", rankBranchesRouter);
router.use("/forecasts", tallyForecastsRouter);
router.post("/enrollments/transfer", asyncHandler(transferEnrollments));
router.post("/benefits/reopen", asyncHandler(reopenBenefits));
router.post("/rentals/assign", asyncHandler(assignRentalsModule.assignRentals));
router.use("/prescriptions", reviewPrescriptionsRouter);
router.post("/periods/detail", asyncHandler(detailPeriods));
router.post("/periods/detail/draft", asyncHandler(storeDetailPeriods));
router.route("/kits/close").post(asyncHandler(closeKits));
router.route("/facilities/resume").post(asyncHandler(resumeFacilities));
router.route("/facilities/resume/draft").post(asyncHandler(storeResumeFacilities));
router.use("/shifts", estimateShiftsRouter);
router.route("/seasons/split").post(asyncHandler(splitSeasons));
router.use("/quotes", archiveQuotesRouter);
router.post("/credits/schedule", asyncHandler(scheduleCredits));
router.use("/trainings", rateTrainingsRouter);
router.use("/subscriptions", reserveSubscriptionsRouter);
router.post("/lots/cancel", asyncHandler(cancelLots));
router.post("/teams/pin", asyncHandler(pinTeams));
router.route("/benefits/tally").post(asyncHandler(tallyBenefits));
router.route("/branches/estimate").post(asyncHandler(estimateBranches));
router.post("/deposits/publish", asyncHandler(publishDepositsModule.publishDeposits));
router.post("/listings/pause", asyncHandler(pauseListingsModule.pauseListings));
router.use("/registrations", submitRegistrationsRouter);
router.use("/subscriptions", notifySubscriptionsRouter);
router.route("/accounts/finalize").post(asyncHandler(finalizeAccounts));
router.post("/bookings/notify", asyncHandler(notifyBookings));
router.post("/shifts/track", asyncHandler(trackShifts));
router.use("/tours", assignToursRouter);
router.route("/campaigns/detail").post(asyncHandler(detailCampaigns));
router.use("/packages", showPackagesRouter);
router.post("/visits/review", asyncHandler(reviewVisitsModule.reviewVisits));
router.use("/venues", reopenVenuesRouter);
router.post("/tours/reschedule/:id", asyncHandler(rescheduleTours));
router.post("/projects/rank", asyncHandler(rankProjects));
router.use("/tasks", submitTasksRouter);
router.route("/orders/split").post(asyncHandler(splitOrders));
router.post("/badges/settle", asyncHandler(settleBadgesModule.settleBadges));
router.post("/tours/merge", asyncHandler(mergeTours));
router.post("/rewards/suspend", asyncHandler(suspendRewards));
router.route("/discounts/summarize").post(asyncHandler(summarizeDiscounts));
router.post("/partners/reopen", asyncHandler(reopenPartnersModule.reopenPartners));
router.post("/patients/pause", asyncHandler(pausePatientsModule.pausePatients));
router.post("/credits/assign", asyncHandler(assignCreditsModule.assignCredits));
router.route("/bids/reserve").post(asyncHandler(reserveBids));
router.use("/enrollments", suspendEnrollmentsRouter);
router.use("/patients", holdPatientsRouter);
router.use("/bookings", cancelBookingsRouter);
router.use("/returns", batchReturnsRouter);
router.post("/units/summarize", asyncHandler(summarizeUnits));
router.use("/loans", prioritizeLoansRouter);
router.use("/accounts", batchAccountsRouter);
router.post("/rosters/price", asyncHandler(priceRostersModule.priceRosters));
router.use("/reviews", duplicateReviewsRouter);
router.post("/returns/show", asyncHandler(showReturns));
router.post("/prices/rank", asyncHandler(rankPricesModule.rankPrices));
router.post("/programs/approve", asyncHandler(approvePrograms));
router.post("/programs/approve/draft", asyncHandler(storeApprovePrograms));
router.route("/positions/assign").post(asyncHandler(assignPositions));
router.post("/contacts/price", asyncHandler(priceContactsModule.priceContacts));
const routeTable = [
  { path: "/leads/tally", handler: tallyLeadsModule.tallyLeads },
  { path: "/tenants/close", handler: closeTenantsModule.closeTenants },
  { path: "/balances/tally", handler: tallyBalancesModule.tallyBalances },
  { path: "/carts/rate", handler: rateCartsModule.rateCarts },
  { path: "/listings/batch", handler: batchListingsModule.batchListings },
  { path: "/badges/activate", handler: activateBadgesModule.activateBadges },
  { path: "/warehouses/estimate", handler: estimateWarehousesModule.estimateWarehouses },
  { path: "/deposits/price", handler: priceDepositsModule.priceDeposits },
  { path: "/prescriptions/duplicate", handler: duplicatePrescriptionsModule.duplicatePrescriptions },
  { path: "/prescriptions/duplicate/draft", handler: duplicatePrescriptionsModule.storeDuplicatePrescriptions },
  { path: "/milestones/list", handler: listMilestonesModule.listMilestones },
  { path: "/carts/reopen", handler: reopenCartsModule.reopenCarts },
  { path: "/assets/split", handler: splitAssetsModule.splitAssets },
  { path: "/grants/pause", handler: pauseGrantsModule.pauseGrants },
  { path: "/timesheets/reserve", handler: reserveTimesheetsModule.reserveTimesheets },
  { path: "/badges/confirm", handler: confirmBadgesModule.confirmBadges },
  { path: "/surveys/rank", handler: rankSurveysModule.rankSurveys },
  { path: "/rewards/prioritize/:id", handler: prioritizeRewardsModule.prioritizeRewards },
  { path: "/suppliers/schedule", handler: scheduleSuppliersModule.scheduleSuppliers },
  { path: "/payments/schedule", handler: schedulePaymentsModule.schedulePayments },
  { path: "/deliveries/confirm", handler: confirmDeliveriesModule.confirmDeliveries },
  { path: "/packages/hold", handler: holdPackagesModule.holdPackages },
  { path: "/bids/notify", handler: notifyBidsModule.notifyBids },
  { path: "/courses/unlock", handler: unlockCoursesModule.unlockCourses },
  { path: "/positions/close", handler: closePositionsModule.closePositions },
  { path: "/parcels/split", handler: splitParcelsModule.splitParcels },
  { path: "/programs/merge", handler: mergeProgramsModule.mergePrograms },
  { path: "/patients/suspend", handler: suspendPatientsModule.suspendPatients },
  { path: "/drivers/duplicate", handler: duplicateDriversModule.duplicateDrivers },
  { path: "/drivers/pin", handler: pinDriversModule.pinDrivers },
  { path: "/suppliers/publish", handler: publishSuppliersModule.publishSuppliers },
  { path: "/projects/unlock", handler: unlockProjectsModule.unlockProjects },
  { path: "/orders/track", handler: trackOrdersModule.trackOrders },
  { path: "/estimates/update", handler: updateEstimatesModule.updateEstimates },
  { path: "/terms/estimate", handler: estimateTermsModule.estimateTerms },
  { path: "/guests/notify", handler: notifyGuestsModule.notifyGuests },
  { path: "/tasks/notify", handler: notifyTasksModule.notifyTasks },
  { path: "/packages/plan", handler: planPackagesModule.planPackages },
  { path: "/batches/reconcile", handler: reconcileBatchesModule.reconcileBatches },
  { path: "/grants/publish", handler: publishGrantsModule.publishGrants },
  { path: "/promotions/approve", handler: approvePromotionsModule.approvePromotions },
  { path: "/tours/list", handler: listToursModule.listTours },
  { path: "/claims/pin", handler: pinClaimsModule.pinClaims },
  { path: "/dispatches/track/:id", handler: trackDispatchesModule.trackDispatches },
  { path: "/prescriptions/reschedule", handler: reschedulePrescriptionsModule.reschedulePrescriptions },
  { path: "/vouchers/publish", handler: publishVouchersModule.publishVouchers },
  { path: "/locations/settle", handler: settleLocationsModule.settleLocations },
  { path: "/stores/summarize", handler: summarizeStoresModule.summarizeStores },
  { path: "/estimates/review", handler: reviewEstimatesModule.reviewEstimates },
  { path: "/accounts/unlock", handler: unlockAccountsModule.unlockAccounts },
  { path: "/registrations/transfer", handler: transferRegistrationsModule.transferRegistrations },
  { path: "/deposits/reschedule/:id", handler: rescheduleDepositsModule.rescheduleDeposits },
  { path: "/carriers/publish", handler: publishCarriersModule.publishCarriers },
  { path: "/pickups/rate", handler: ratePickupsModule.ratePickups },
  { path: "/courses/schedule", handler: scheduleCoursesModule.scheduleCourses },
  { path: "/channels/prioritize", handler: prioritizeChannelsModule.prioritizeChannels },
  { path: "/warranties/restore", handler: restoreWarrantiesModule.restoreWarranties },
  { path: "/events/reschedule", handler: rescheduleEventsModule.rescheduleEvents },
  { path: "/lessons/detail", handler: detailLessonsModule.detailLessons },
  { path: "/deposits/review", handler: reviewDepositsModule.reviewDeposits },
  { path: "/quotes/reserve", handler: reserveQuotesModule.reserveQuotes },
  { path: "/orders/hold", handler: holdOrdersModule.holdOrders },
  { path: "/stores/merge", handler: mergeStoresModule.mergeStores },
  { path: "/lots/rate", handler: rateLotsModule.rateLots },
  { path: "/orders/prioritize", handler: prioritizeOrdersModule.prioritizeOrders },
  { path: "/stores/notify", handler: notifyStoresModule.notifyStores },
  { path: "/vouchers/archive", handler: archiveVouchersModule.archiveVouchers },
  { path: "/clinics/create", handler: createClinicsModule.createClinics },
  { path: "/courses/pin", handler: pinCoursesModule.pinCourses },
  { path: "/inspections/resume", handler: resumeInspectionsModule.resumeInspections },
  { path: "/listings/unlock", handler: unlockListingsModule.unlockListings },
  { path: "/receipts/estimate", handler: estimateReceiptsModule.estimateReceipts },
  { path: "/prices/track", handler: trackPricesModule.trackPrices },
  { path: "/warranties/prioritize", handler: prioritizeWarrantiesModule.prioritizeWarranties },
  { path: "/trainings/reopen", handler: reopenTrainingsModule.reopenTrainings },
  { path: "/warranties/merge", handler: mergeWarrantiesModule.mergeWarranties },
  { path: "/subscriptions/reschedule", handler: rescheduleSubscriptionsModule.rescheduleSubscriptions },
  { path: "/categories/show", handler: showCategoriesModule.showCategories },
  { path: "/categories/show/draft", handler: showCategoriesModule.storeShowCategories },
  { path: "/clinics/estimate", handler: estimateClinicsModule.estimateClinics },
  { path: "/vehicles/rate", handler: rateVehiclesModule.rateVehicles },
  { path: "/accounts/pin", handler: pinAccountsModule.pinAccounts },
  { path: "/devices/track", handler: trackDevicesModule.trackDevices },
  { path: "/returns/suspend", handler: suspendReturnsModule.suspendReturns },
  { path: "/events/rate", handler: rateEventsModule.rateEvents },
  { path: "/clinics/notify", handler: notifyClinicsModule.notifyClinics },
  { path: "/agreements/close", handler: closeAgreementsModule.closeAgreements },
  { path: "/warehouses/close", handler: closeWarehousesModule.closeWarehouses },
  { path: "/courses/show", handler: showCoursesModule.showCourses },
  { path: "/visits/pause", handler: pauseVisitsModule.pauseVisits },
  { path: "/warranties/suspend", handler: suspendWarrantiesModule.suspendWarranties },
  { path: "/campaigns/pin", handler: pinCampaignsModule.pinCampaigns },
  { path: "/collections/split", handler: splitCollectionsModule.splitCollections },
  { path: "/assets/prioritize", handler: prioritizeAssetsModule.prioritizeAssets },
  { path: "/warehouses/prioritize", handler: prioritizeWarehousesModule.prioritizeWarehouses },
  { path: "/rewards/plan/:id", handler: planRewardsModule.planRewards },
  { path: "/grants/archive", handler: archiveGrantsModule.archiveGrants },
  { path: "/subscriptions/close", handler: closeSubscriptionsModule.closeSubscriptions },
  { path: "/milestones/duplicate", handler: duplicateMilestonesModule.duplicateMilestones },
  { path: "/facilities/close", handler: closeFacilitiesModule.closeFacilities },
  { path: "/menus/submit", handler: submitMenusModule.submitMenus },
  { path: "/batches/estimate", handler: estimateBatchesModule.estimateBatches },
  { path: "/visits/approve", handler: approveVisitsModule.approveVisits },
  { path: "/tasks/estimate", handler: estimateTasksModule.estimateTasks },
  { path: "/events/archive", handler: archiveEventsModule.archiveEvents },
  { path: "/locations/pin", handler: pinLocationsModule.pinLocations },
  { path: "/periods/list", handler: listPeriodsModule.listPeriods },
  { path: "/itineraries/archive", handler: archiveItinerariesModule.archiveItineraries },
  { path: "/coupons/reschedule", handler: rescheduleCouponsModule.rescheduleCoupons },
  { path: "/assets/duplicate", handler: duplicateAssetsModule.duplicateAssets },
  { path: "/inspections/publish", handler: publishInspectionsModule.publishInspections },
  { path: "/terms/activate", handler: activateTermsModule.activateTerms },
  { path: "/discounts/detail", handler: detailDiscountsModule.detailDiscounts },
  { path: "/workorders/unlock", handler: unlockWorkordersModule.unlockWorkorders },
  { path: "/coupons/detail", handler: detailCouponsModule.detailCoupons },
  { path: "/deliveries/notify", handler: notifyDeliveriesModule.notifyDeliveries },
  { path: "/forecasts/merge", handler: mergeForecastsModule.mergeForecasts },
  { path: "/campaigns/estimate", handler: estimateCampaignsModule.estimateCampaigns },
  { path: "/tours/publish", handler: publishToursModule.publishTours },
  { path: "/fulfillments/confirm", handler: confirmFulfillmentsModule.confirmFulfillments },
  { path: "/credits/detail", handler: detailCreditsModule.detailCredits },
  { path: "/portfolios/unlock", handler: unlockPortfoliosModule.unlockPortfolios },
  { path: "/prescriptions/price", handler: pricePrescriptionsModule.pricePrescriptions },
  { path: "/tenants/notify", handler: notifyTenantsModule.notifyTenants },
  { path: "/rosters/pause", handler: pauseRostersModule.pauseRosters },
  { path: "/drivers/prioritize/:id", handler: prioritizeDriversModule.prioritizeDrivers },
  { path: "/departments/notify/:id", handler: notifyDepartmentsModule.notifyDepartments },
  { path: "/enrollments/create", handler: createEnrollmentsModule.createEnrollments },
  { path: "/balances/track", handler: trackBalancesModule.trackBalances },
  { path: "/timesheets/pin", handler: pinTimesheetsModule.pinTimesheets },
  { path: "/itineraries/submit", handler: submitItinerariesModule.submitItineraries },
  { path: "/prices/finalize", handler: finalizePricesModule.finalizePrices },
  { path: "/grants/hold", handler: holdGrantsModule.holdGrants },
  { path: "/courses/assign", handler: assignCoursesModule.assignCourses },
  { path: "/carriers/transfer/:id", handler: transferCarriersModule.transferCarriers },
  { path: "/collections/transfer", handler: transferCollectionsModule.transferCollections },
  { path: "/guests/create", handler: createGuestsModule.createGuests },
  { path: "/accounts/summarize", handler: summarizeAccountsModule.summarizeAccounts },
  { path: "/payouts/detail", handler: detailPayoutsModule.detailPayouts },
  { path: "/invoices/hold", handler: holdInvoicesModule.holdInvoices },
  { path: "/venues/transfer", handler: transferVenuesModule.transferVenues },
  { path: "/leases/create", handler: createLeasesModule.createLeases },
  { path: "/purchases/prioritize", handler: prioritizePurchasesModule.prioritizePurchases },
  { path: "/receipts/restore", handler: restoreReceiptsModule.restoreReceipts },
  { path: "/suppliers/show", handler: showSuppliersModule.showSuppliers },
  { path: "/suppliers/show/draft", handler: showSuppliersModule.storeShowSuppliers },
  { path: "/vehicles/reserve/:id", handler: reserveVehiclesModule.reserveVehicles },
  { path: "/tickets/assign", handler: assignTicketsModule.assignTickets },
  { path: "/portfolios/summarize", handler: summarizePortfoliosModule.summarizePortfolios },
  { path: "/kits/batch", handler: batchKitsModule.batchKits },
  { path: "/registrations/hold", handler: holdRegistrationsModule.holdRegistrations },
  { path: "/units/reopen", handler: reopenUnitsModule.reopenUnits },
  { path: "/units/reopen/draft", handler: reopenUnitsModule.storeReopenUnits },
  { path: "/carts/detail", handler: detailCartsModule.detailCarts },
  { path: "/allocations/archive", handler: archiveAllocationsModule.archiveAllocations },
  { path: "/menus/notify", handler: notifyMenusModule.notifyMenus },
  { path: "/visits/prioritize", handler: prioritizeVisitsModule.prioritizeVisits },
  { path: "/guests/duplicate", handler: duplicateGuestsModule.duplicateGuests },
  { path: "/rewards/cancel", handler: cancelRewardsModule.cancelRewards },
  { path: "/donations/detail/:id", handler: detailDonationsModule.detailDonations },
  { path: "/devices/pause", handler: pauseDevicesModule.pauseDevices },
  { path: "/portfolios/publish", handler: publishPortfoliosModule.publishPortfolios },
  { path: "/estimates/plan", handler: planEstimatesModule.planEstimates },
  { path: "/vendors/review", handler: reviewVendorsModule.reviewVendors },
  { path: "/prescriptions/tally", handler: tallyPrescriptionsModule.tallyPrescriptions },
  { path: "/segments/unlock", handler: unlockSegmentsModule.unlockSegments },
  { path: "/dispatches/reconcile", handler: reconcileDispatchesModule.reconcileDispatches },
  { path: "/pledges/split", handler: splitPledgesModule.splitPledges },
  { path: "/rentals/split", handler: splitRentalsModule.splitRentals },
  { path: "/carriers/pin", handler: pinCarriersModule.pinCarriers },
  { path: "/venues/review", handler: reviewVenuesModule.reviewVenues },
  { path: "/receipts/archive", handler: archiveReceiptsModule.archiveReceipts },
  { path: "/visits/update", handler: updateVisitsModule.updateVisits },
  { path: "/branches/cancel", handler: cancelBranchesModule.cancelBranches },
  { path: "/packages/estimate", handler: estimatePackagesModule.estimatePackages },
  { path: "/milestones/create", handler: createMilestonesModule.createMilestones },
  { path: "/prices/prioritize", handler: prioritizePricesModule.prioritizePrices },
  { path: "/contracts/submit", handler: submitContractsModule.submitContracts },
  { path: "/payouts/unlock", handler: unlockPayoutsModule.unlockPayouts },
  { path: "/grants/track", handler: trackGrantsModule.trackGrants },
  { path: "/timesheets/suspend", handler: suspendTimesheetsModule.suspendTimesheets },
  { path: "/shipments/finalize", handler: finalizeShipmentsModule.finalizeShipments },
  { path: "/agreements/split", handler: splitAgreementsModule.splitAgreements },
  { path: "/balances/rate", handler: rateBalancesModule.rateBalances },
  { path: "/channels/reopen", handler: reopenChannelsModule.reopenChannels },
  { path: "/claims/price", handler: priceClaimsModule.priceClaims },
  { path: "/expenses/unlock", handler: unlockExpensesModule.unlockExpenses },
  { path: "/vouchers/update", handler: updateVouchersModule.updateVouchers },
  { path: "/prices/batch", handler: batchPricesModule.batchPrices },
  { path: "/periods/prioritize", handler: prioritizePeriodsModule.prioritizePeriods },
  { path: "/vehicles/reschedule", handler: rescheduleVehiclesModule.rescheduleVehicles },
  { path: "/listings/suspend", handler: suspendListingsModule.suspendListings },
  { path: "/wishlists/tally", handler: tallyWishlistsModule.tallyWishlists },
  { path: "/shipments/price/:id", handler: priceShipmentsModule.priceShipments },
  { path: "/loans/activate", handler: activateLoansModule.activateLoans },
  { path: "/proposals/merge", handler: mergeProposalsModule.mergeProposals },
  { path: "/discounts/settle", handler: settleDiscountsModule.settleDiscounts },
  { path: "/jobs/pin", handler: pinJobsModule.pinJobs },
  { path: "/positions/batch", handler: batchPositionsModule.batchPositions },
  { path: "/lessons/assign", handler: assignLessonsModule.assignLessons },
  { path: "/milestones/close", handler: closeMilestonesModule.closeMilestones },
  { path: "/payouts/resume", handler: resumePayoutsModule.resumePayouts },
  { path: "/categories/confirm", handler: confirmCategoriesModule.confirmCategories },
  { path: "/deposits/reassign", handler: reassignDepositsModule.reassignDeposits },
  { path: "/deposits/reassign/draft", handler: reassignDepositsModule.storeReassignDeposits },
  { path: "/agreements/restore", handler: restoreAgreementsModule.restoreAgreements },
  { path: "/channels/split", handler: splitChannelsModule.splitChannels },
  { path: "/tasks/update", handler: updateTasksModule.updateTasks },
  { path: "/fleets/plan", handler: planFleetsModule.planFleets },
  { path: "/balances/duplicate", handler: duplicateBalancesModule.duplicateBalances },
  { path: "/tours/prioritize/:id", handler: prioritizeToursModule.prioritizeTours },
  { path: "/expenses/reassign", handler: reassignExpensesModule.reassignExpenses },
  { path: "/expenses/reassign/draft", handler: reassignExpensesModule.storeReassignExpenses },
  { path: "/facilities/approve", handler: approveFacilitiesModule.approveFacilities },
  { path: "/proposals/notify", handler: notifyProposalsModule.notifyProposals },
  { path: "/seasons/suspend", handler: suspendSeasonsModule.suspendSeasons },
  { path: "/seasons/suspend/draft", handler: suspendSeasonsModule.storeSuspendSeasons },
  { path: "/listings/rate", handler: rateListingsModule.rateListings },
  { path: "/loans/estimate", handler: estimateLoansModule.estimateLoans },
  { path: "/registrations/update", handler: updateRegistrationsModule.updateRegistrations },
  { path: "/rewards/reserve", handler: reserveRewardsModule.reserveRewards },
];
for (const route of routeTable) {
  router.post(route.path, asyncHandler(route.handler));
}
router.use(router_1);
router.use(router_2);
router.use(router_3);
router.use((err: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction): void => {
  const status = err.status !== undefined && err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({ error: status < 500 ? "invalid request" : "internal" });
});

export default router;
