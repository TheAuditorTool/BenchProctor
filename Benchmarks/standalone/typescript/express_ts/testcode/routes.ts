import { Router } from "express";
import * as detailInspectionsModule from "./benchmark_test_00001";
import trackChannelsRouter from "./benchmark_test_00002";
import pauseCollections from "./benchmark_test_00003";
import * as summarizePeriodsModule from "./benchmark_test_00004";
import * as closeInstallmentsModule from "./benchmark_test_00005";
import tallyContracts from "./benchmark_test_00006";
import duplicateClinics from "./benchmark_test_00007";
import cancelLots from "./benchmark_test_00008";
import * as duplicateVisitsModule from "./benchmark_test_00010";
import * as mergeInvoicesModule from "./benchmark_test_00011";
import { suspendItineraries } from "./benchmark_test_00012";
import { createDeposits } from "./benchmark_test_00014";
import * as ratePickupsModule from "./benchmark_test_00016";
import * as reserveFleetsModule from "./benchmark_test_00017";
import * as closeAssetsModule from "./benchmark_test_00018";
import approvePromotions from "./benchmark_test_00020";
import listBalancesRouter from "./benchmark_test_00021";
import * as detailMembershipsModule from "./benchmark_test_00023";
import closePatientsRouter from "./benchmark_test_00025";
import rateCategories from "./benchmark_test_00026";
import scheduleVenues from "./benchmark_test_00027";
import reviewRewards from "./benchmark_test_00030";
import extendShifts from "./benchmark_test_00031";
import holdTransfers from "./benchmark_test_00032";
import { holdPromotions } from "./benchmark_test_00033";
import { pauseFacilities } from "./benchmark_test_00034";
import * as lockJobsModule from "./benchmark_test_00035";
import * as pinTransfersModule from "./benchmark_test_00036";
import { finalizeDiscounts } from "./benchmark_test_00038";
import { splitRosters } from "./benchmark_test_00039";
import priceDepartments from "./benchmark_test_00040";
import * as closeBranchesModule from "./benchmark_test_00041";
import * as suspendParcelsModule from "./benchmark_test_00042";
import { reassignAllocations } from "./benchmark_test_00043";
import finalizeReceiptsRouter from "./benchmark_test_00044";
import * as reserveInspectionsModule from "./benchmark_test_00046";
import * as trackDispatchesModule from "./benchmark_test_00047";
import * as lockAllocationsModule from "./benchmark_test_00048";
import lockPrescriptions from "./benchmark_test_00050";
import * as transferWarehousesModule from "./benchmark_test_00051";
import reschedulePayoutsRouter from "./benchmark_test_00054";
import * as settleTicketsModule from "./benchmark_test_00055";
import * as schedulePortfoliosModule from "./benchmark_test_00056";
import * as splitStoresModule from "./benchmark_test_00057";
import rescheduleTerms from "./benchmark_test_00058";
import trackBenefitsRouter from "./benchmark_test_00059";
import cancelLessonsRouter from "./benchmark_test_00060";
import notifyPurchases from "./benchmark_test_00061";
import reviewBatches from "./benchmark_test_00062";
import * as notifyPromotionsModule from "./benchmark_test_00063";
import cancelPromotions from "./benchmark_test_00064";
import splitFulfillmentsRouter from "./benchmark_test_00066";
import settleEstimates from "./benchmark_test_00067";
import settleTeams from "./benchmark_test_00068";
import resumeDiscountsRouter from "./benchmark_test_00069";
import * as restoreExpensesModule from "./benchmark_test_00070";
import { duplicateEstimates } from "./benchmark_test_00071";
import publishTasksRouter from "./benchmark_test_00072";
import restoreArticles from "./benchmark_test_00073";
import reschedulePayments from "./benchmark_test_00075";
import unlockVenuesRouter from "./benchmark_test_00076";
import showBadges, { storeShowBadges } from "./benchmark_test_00078";
import * as prioritizeDispatchesModule from "./benchmark_test_00079";
import { rescheduleJobs, storeRescheduleJobs } from "./benchmark_test_00080";
import * as pauseToursModule from "./benchmark_test_00081";
import * as archivePartnersModule from "./benchmark_test_00082";
import * as extendBenefitsModule from "./benchmark_test_00083";
import * as restoreReservationsModule from "./benchmark_test_00084";
import * as reviewProjectsModule from "./benchmark_test_00085";
import * as archivePromotionsModule from "./benchmark_test_00086";
import createQuotesRouter from "./benchmark_test_00087";
import rankDiscountsRouter from "./benchmark_test_00088";
import * as tallyInvoicesModule from "./benchmark_test_00089";
import * as mergeReviewsModule from "./benchmark_test_00090";
import { detailPickups } from "./benchmark_test_00091";
import cancelTransfersRouter from "./benchmark_test_00092";
import { reconcileTickets } from "./benchmark_test_00093";
import * as pinAgreementsModule from "./benchmark_test_00095";
import * as priceTeamsModule from "./benchmark_test_00096";
import reservePositions from "./benchmark_test_00097";
import cancelMembershipsRouter from "./benchmark_test_00098";
import duplicateItinerariesRouter from "./benchmark_test_00099";
import activateDispatchesRouter from "./benchmark_test_00100";
import * as reserveLessonsModule from "./benchmark_test_00101";
import * as tallyDonationsModule from "./benchmark_test_00102";
import estimateArticles, { storeEstimateArticles } from "./benchmark_test_00103";
import { resumeVehicles } from "./benchmark_test_00104";
import activatePaymentsRouter from "./benchmark_test_00106";
import confirmCartsRouter from "./benchmark_test_00107";
import { prioritizeRegistrations } from "./benchmark_test_00108";
import * as extendFulfillmentsModule from "./benchmark_test_00109";
import { rankPurchases } from "./benchmark_test_00110";
import * as reassignMenusModule from "./benchmark_test_00111";
import * as settleEnrollmentsModule from "./benchmark_test_00112";
import confirmRostersRouter from "./benchmark_test_00113";
import pinPrices from "./benchmark_test_00114";
import activateContracts from "./benchmark_test_00116";
import * as unlockCreditsModule from "./benchmark_test_00117";
import reassignBatches from "./benchmark_test_00118";
import summarizeVehicles from "./benchmark_test_00119";
import { lockAgreements } from "./benchmark_test_00120";
import { reassignRegistrations } from "./benchmark_test_00121";
import * as assignRatingsModule from "./benchmark_test_00122";
import * as restorePricesModule from "./benchmark_test_00123";
import { summarizePromotions } from "./benchmark_test_00124";
import * as transferSuppliersModule from "./benchmark_test_00125";
import listCoursesRouter from "./benchmark_test_00126";
import * as planItinerariesModule from "./benchmark_test_00127";
import restorePrescriptionsRouter from "./benchmark_test_00128";
import * as pinCampaignsModule from "./benchmark_test_00129";
import notifyForecastsRouter from "./benchmark_test_00130";
import pausePeriods from "./benchmark_test_00132";
import * as updateDiscountsModule from "./benchmark_test_00133";
import { approveCarriers } from "./benchmark_test_00135";
import assignPayoutsRouter from "./benchmark_test_00137";
import * as rankTeamsModule from "./benchmark_test_00138";
import * as extendItinerariesModule from "./benchmark_test_00139";
import * as transferVenuesModule from "./benchmark_test_00140";
import { tallyGuests } from "./benchmark_test_00141";
import planLessonsRouter from "./benchmark_test_00142";
import * as pinVouchersModule from "./benchmark_test_00143";
import * as suspendDepartmentsModule from "./benchmark_test_00145";
import * as submitListingsModule from "./benchmark_test_00146";
import * as reviewVendorsModule from "./benchmark_test_00148";
import { detailRatings } from "./benchmark_test_00149";
import rescheduleForecasts from "./benchmark_test_00150";
import { pausePackages } from "./benchmark_test_00151";
import * as rateDispatchesModule from "./benchmark_test_00153";
import * as splitRatingsModule from "./benchmark_test_00154";
import * as detailCouponsModule from "./benchmark_test_00156";
import detailJobs from "./benchmark_test_00157";
import reassignCustomers from "./benchmark_test_00158";
import { reviewDepartments } from "./benchmark_test_00159";
import reconcileRosters from "./benchmark_test_00160";
import resumeSeasons, { storeResumeSeasons } from "./benchmark_test_00161";
import mergeShiftsRouter from "./benchmark_test_00162";
import { reviewDiscounts } from "./benchmark_test_00163";
import * as submitKitsModule from "./benchmark_test_00164";
import restorePurchases from "./benchmark_test_00165";
import { submitPayments } from "./benchmark_test_00166";
import { detailPrograms } from "./benchmark_test_00167";
import scheduleExpenses from "./benchmark_test_00168";
import pausePortfolios from "./benchmark_test_00171";
import { extendAppointments } from "./benchmark_test_00172";
import holdCredits from "./benchmark_test_00173";
import estimatePatientsRouter from "./benchmark_test_00174";
import * as planDepositsModule from "./benchmark_test_00175";
import activateWishlists from "./benchmark_test_00176";
import * as resumeForecastsModule from "./benchmark_test_00177";
import * as reviewFleetsModule from "./benchmark_test_00178";
import * as rescheduleOrdersModule from "./benchmark_test_00179";
import { finalizeGuests } from "./benchmark_test_00180";
import publishInvoices from "./benchmark_test_00181";
import submitContacts from "./benchmark_test_00182";
import * as reserveLotsModule from "./benchmark_test_00183";
import listCarriers from "./benchmark_test_00185";
import * as publishPaymentsModule from "./benchmark_test_00186";
import batchDiscountsRouter from "./benchmark_test_00187";
import * as rescheduleContractsModule from "./benchmark_test_00188";
import finalizeAllocationsRouter from "./benchmark_test_00189";
import { priceSubscriptions } from "./benchmark_test_00190";
import archiveVendorsRouter from "./benchmark_test_00191";
import * as submitWishlistsModule from "./benchmark_test_00192";
import { rescheduleBatches } from "./benchmark_test_00193";
import reserveDeliveries from "./benchmark_test_00195";
import holdCustomers from "./benchmark_test_00196";
import activateTrips from "./benchmark_test_00197";
import * as pauseReservationsModule from "./benchmark_test_00198";
import finalizeLeadsRouter from "./benchmark_test_00199";
import archiveTeams, { storeArchiveTeams } from "./benchmark_test_00200";
import unlockSuppliers from "./benchmark_test_00201";
import * as holdAddressesModule from "./benchmark_test_00202";
import estimateFacilities from "./benchmark_test_00203";
import * as rescheduleQuotesModule from "./benchmark_test_00204";
import * as pauseCategoriesModule from "./benchmark_test_00205";
import * as submitEventsModule from "./benchmark_test_00206";
import * as reopenOrdersModule from "./benchmark_test_00207";
import * as suspendReviewsModule from "./benchmark_test_00208";
import { finalizeMemberships } from "./benchmark_test_00210";
import reconcileFacilities from "./benchmark_test_00211";
import { settlePromotions } from "./benchmark_test_00213";
import prioritizeJobs from "./benchmark_test_00215";
import notifyAgreements from "./benchmark_test_00216";
import * as suspendSeasonsModule from "./benchmark_test_00217";
import * as createForecastsModule from "./benchmark_test_00218";
import { confirmGrants } from "./benchmark_test_00219";
import scheduleBatches from "./benchmark_test_00220";
import * as resumePickupsModule from "./benchmark_test_00221";
import suspendTrips from "./benchmark_test_00222";
import * as planCampaignsModule from "./benchmark_test_00223";
import { restoreCarts } from "./benchmark_test_00224";
import rateAgreementsRouter from "./benchmark_test_00225";
import * as updatePricesModule from "./benchmark_test_00226";
import pinProposalsRouter from "./benchmark_test_00228";
import { lockProjects } from "./benchmark_test_00229";
import duplicateCollections from "./benchmark_test_00230";
import { holdReviews } from "./benchmark_test_00231";
import reopenDevices from "./benchmark_test_00232";
import resumeDepartments from "./benchmark_test_00233";
import closeProductsRouter from "./benchmark_test_00234";
import * as finalizeMilestonesModule from "./benchmark_test_00235";
import { scheduleSurveys } from "./benchmark_test_00239";
import * as prioritizeBookingsModule from "./benchmark_test_00240";
import * as rescheduleBadgesModule from "./benchmark_test_00242";
import { pinTenants } from "./benchmark_test_00243";
import trackProjectsRouter from "./benchmark_test_00244";
import * as restoreBudgetsModule from "./benchmark_test_00246";
import resumeProductsRouter from "./benchmark_test_00247";
import { settleVenues } from "./benchmark_test_00250";
import * as reserveBalancesModule from "./benchmark_test_00252";
import { rescheduleFulfillments } from "./benchmark_test_00253";
import detailSubscriptions from "./benchmark_test_00254";
import restoreCollections from "./benchmark_test_00255";
import tallyBids from "./benchmark_test_00257";
import * as finalizeRewardsModule from "./benchmark_test_00258";
import createCustomersRouter from "./benchmark_test_00259";
import batchDonations from "./benchmark_test_00260";
import submitMenus from "./benchmark_test_00261";
import * as detailVouchersModule from "./benchmark_test_00262";
import * as duplicatePledgesModule from "./benchmark_test_00263";
import * as pauseSurveysModule from "./benchmark_test_00264";
import * as reviewBalancesModule from "./benchmark_test_00265";
import * as resumeParcelsModule from "./benchmark_test_00266";
import rankForecastsRouter from "./benchmark_test_00268";
import batchContracts from "./benchmark_test_00269";
import reserveDriversRouter from "./benchmark_test_00270";
import * as estimateTransfersModule from "./benchmark_test_00271";
import summarizeReviews from "./benchmark_test_00272";
import * as reopenDepositsModule from "./benchmark_test_00273";
import * as rateAddressesModule from "./benchmark_test_00274";
import * as confirmEstimatesModule from "./benchmark_test_00275";
import confirmDeposits from "./benchmark_test_00276";
import * as tallyFacilitiesModule from "./benchmark_test_00277";
import * as submitPackagesModule from "./benchmark_test_00278";
import approveEventsRouter from "./benchmark_test_00279";
import { mergePrograms } from "./benchmark_test_00282";
import suspendTicketsRouter from "./benchmark_test_00283";
import reserveTicketsRouter from "./benchmark_test_00284";
import reconcileParcelsRouter from "./benchmark_test_00285";
import createBadges from "./benchmark_test_00286";
import * as unlockPeriodsModule from "./benchmark_test_00287";
import reserveBudgets from "./benchmark_test_00288";
import submitWarehousesRouter from "./benchmark_test_00289";
import * as restoreFleetsModule from "./benchmark_test_00290";
import scheduleDonations from "./benchmark_test_00293";
import reconcileTimesheets from "./benchmark_test_00294";
import unlockDeliveriesRouter from "./benchmark_test_00295";
import * as rateShipmentsModule from "./benchmark_test_00296";
import splitCoupons from "./benchmark_test_00297";
import * as reopenCollectionsModule from "./benchmark_test_00298";
import * as pinToursModule from "./benchmark_test_00299";
import { reopenEvents } from "./benchmark_test_00300";
import createMemberships from "./benchmark_test_00301";
import reopenBidsRouter from "./benchmark_test_00302";
import trackProducts from "./benchmark_test_00304";
import updateSegmentsRouter from "./benchmark_test_00305";
import * as confirmArticlesModule from "./benchmark_test_00306";
import * as unlockReviewsModule from "./benchmark_test_00307";
import rescheduleReviews from "./benchmark_test_00308";
import * as rateContractsModule from "./benchmark_test_00309";
import { reviewPrices } from "./benchmark_test_00310";
import splitProducts from "./benchmark_test_00312";
import createSegments from "./benchmark_test_00313";
import { trackBatches } from "./benchmark_test_00314";
import * as mergeItinerariesModule from "./benchmark_test_00315";
import settleBookings, { storeSettleBookings } from "./benchmark_test_00316";
import reviewVehicles from "./benchmark_test_00317";
import reconcileEvents from "./benchmark_test_00318";
import * as batchFulfillmentsModule from "./benchmark_test_00319";
import * as prioritizePortfoliosModule from "./benchmark_test_00320";
import duplicateRosters from "./benchmark_test_00321";
import transferAgreements, { storeTransferAgreements } from "./benchmark_test_00322";
import summarizeVouchersRouter from "./benchmark_test_00323";
import transferGuests from "./benchmark_test_00325";
import { notifyShifts } from "./benchmark_test_00327";
import detailWarehousesRouter from "./benchmark_test_00329";
import * as resumeGrantsModule from "./benchmark_test_00330";
import * as restoreRefundsModule from "./benchmark_test_00331";
import reopenLoansRouter from "./benchmark_test_00332";
import prioritizeEstimates from "./benchmark_test_00333";
import * as mergePaymentsModule from "./benchmark_test_00334";
import lockBudgetsRouter from "./benchmark_test_00335";
import * as tallyLessonsModule from "./benchmark_test_00336";
import reopenPurchases from "./benchmark_test_00337";
import closeTasksRouter from "./benchmark_test_00338";
import lockInspectionsRouter from "./benchmark_test_00339";
import * as archiveShiftsModule from "./benchmark_test_00340";
import { publishCarriers } from "./benchmark_test_00341";
import estimateCategories from "./benchmark_test_00342";
import * as suspendCreditsModule from "./benchmark_test_00344";
import assignPledges from "./benchmark_test_00345";
import activateRatings from "./benchmark_test_00346";
import confirmVenuesRouter from "./benchmark_test_00347";
import closeWorkordersRouter from "./benchmark_test_00351";
import restoreJobs from "./benchmark_test_00353";
import trackBidsRouter from "./benchmark_test_00354";
import * as assignItinerariesModule from "./benchmark_test_00355";
import extendEventsRouter from "./benchmark_test_00356";
import { publishCustomers } from "./benchmark_test_00357";
import holdTours from "./benchmark_test_00358";
import * as approveRegistrationsModule from "./benchmark_test_00359";
import * as publishGrantsModule from "./benchmark_test_00360";
import tallyStoresRouter from "./benchmark_test_00361";
import * as closeBadgesModule from "./benchmark_test_00362";
import restoreVenues from "./benchmark_test_00363";
import { closeArticles } from "./benchmark_test_00364";
import * as splitInvoicesModule from "./benchmark_test_00365";
import transferLocations from "./benchmark_test_00366";
import reopenJobsRouter from "./benchmark_test_00367";
import * as estimatePartnersModule from "./benchmark_test_00368";
import rescheduleEvents from "./benchmark_test_00370";
import { closeRegistrations, storeCloseRegistrations } from "./benchmark_test_00371";
import * as publishCampaignsModule from "./benchmark_test_00372";
import transferAccountsRouter from "./benchmark_test_00373";
import mergeArticlesRouter from "./benchmark_test_00374";
import { rateWorkorders } from "./benchmark_test_00375";
import reserveRefundsRouter from "./benchmark_test_00376";
import * as pinRegistrationsModule from "./benchmark_test_00377";
import splitPeriods from "./benchmark_test_00379";
import { reserveListings } from "./benchmark_test_00380";
import { reconcileCollections } from "./benchmark_test_00381";
import reschedulePrescriptions from "./benchmark_test_00382";
import * as reviewPackagesModule from "./benchmark_test_00385";
import * as priceSurveysModule from "./benchmark_test_00392";
import approveMenus from "./benchmark_test_00393";
import * as approveLoansModule from "./benchmark_test_00394";
import * as mergeProductsModule from "./benchmark_test_00395";
import reserveDispatches from "./benchmark_test_00396";
import transferBidsRouter from "./benchmark_test_00397";
import pausePatientsRouter from "./benchmark_test_00399";
import { pauseStores } from "./benchmark_test_00400";
import * as lockCollectionsModule from "./benchmark_test_00402";
import * as planOrdersModule from "./benchmark_test_00403";
import submitRostersRouter from "./benchmark_test_00404";
import notifyRentalsRouter from "./benchmark_test_00405";
import * as reviewTermsModule from "./benchmark_test_00407";
import * as prioritizeGuestsModule from "./benchmark_test_00408";
import transferQuotesRouter from "./benchmark_test_00410";
import * as reserveForecastsModule from "./benchmark_test_00411";
import { rankSurveys } from "./benchmark_test_00412";
import archiveTasks from "./benchmark_test_00413";
import * as trackClinicsModule from "./benchmark_test_00414";
import * as rankAppointmentsModule from "./benchmark_test_00415";
import lockSegmentsRouter from "./benchmark_test_00416";
import settleAllocations from "./benchmark_test_00417";
import trackInspectionsRouter from "./benchmark_test_00419";
import activateBenefits from "./benchmark_test_00420";
import * as activatePatientsModule from "./benchmark_test_00421";
import { activatePledges } from "./benchmark_test_00423";
import * as mergeWarehousesModule from "./benchmark_test_00424";
import reviewMilestones from "./benchmark_test_00425";
import detailLots from "./benchmark_test_00426";
import { summarizeKits } from "./benchmark_test_00427";
import archiveWorkorders from "./benchmark_test_00428";
import { transferVendors } from "./benchmark_test_00434";
import * as holdTasksModule from "./benchmark_test_00435";
import * as suspendInstallmentsModule from "./benchmark_test_00438";
import approveCategories from "./benchmark_test_00441";
import * as lockPledgesModule from "./benchmark_test_00443";
import { reviewVisits } from "./benchmark_test_00444";
import confirmTransfers from "./benchmark_test_00447";
import * as cancelTasksModule from "./benchmark_test_00448";
import * as reassignKitsModule from "./benchmark_test_00449";
import resumeInspectionsRouter from "./benchmark_test_00450";
import finalizeArticles from "./benchmark_test_00451";
import * as splitFacilitiesModule from "./benchmark_test_00452";
import lockLessonsRouter from "./benchmark_test_00453";
import * as summarizePayoutsModule from "./benchmark_test_00454";
import cancelBatches from "./benchmark_test_00456";
import { approveTransfers } from "./benchmark_test_00457";
import { showInspections } from "./benchmark_test_00458";
import * as trackStoresModule from "./benchmark_test_00459";
import * as listLeasesModule from "./benchmark_test_00460";
import scheduleLocationsRouter from "./benchmark_test_00461";
import * as pinLoansModule from "./benchmark_test_00463";
import { ratePlans, storeRatePlans } from "./benchmark_test_00464";
import { notifyEnrollments } from "./benchmark_test_00465";
import closeOrders from "./benchmark_test_00467";
import holdReturnsRouter from "./benchmark_test_00469";
import { submitRegistrations } from "./benchmark_test_00470";
import { pinBids } from "./benchmark_test_00471";
import scheduleProducts from "./benchmark_test_00472";
import * as pauseProgramsModule from "./benchmark_test_00473";
import { holdClaims, storeHoldClaims } from "./benchmark_test_00476";
import lockShipmentsRouter from "./benchmark_test_00477";
import confirmPricesRouter from "./benchmark_test_00478";
import reviewRatings from "./benchmark_test_00480";
import { finalizeDevices } from "./benchmark_test_00481";
import * as transferRefundsModule from "./benchmark_test_00482";
import { restorePlans } from "./benchmark_test_00483";
import * as reviewPromotionsModule from "./benchmark_test_00485";
import * as rescheduleWorkordersModule from "./benchmark_test_00486";
import * as settleMilestonesModule from "./benchmark_test_00487";
import batchBudgets from "./benchmark_test_00488";
import estimateChannels from "./benchmark_test_00489";
import * as extendGrantsModule from "./benchmark_test_00490";
import * as pinMilestonesModule from "./benchmark_test_00492";
import detailSurveys from "./benchmark_test_00493";
import restoreWishlists from "./benchmark_test_00494";
import confirmSeasonsRouter from "./benchmark_test_00496";
import { notifyTerms } from "./benchmark_test_00498";
import * as reconcileSegmentsModule from "./benchmark_test_00501";
import * as batchMembershipsModule from "./benchmark_test_00502";
import cancelCourses from "./benchmark_test_00503";
import * as approveAccountsModule from "./benchmark_test_00504";
import { rateCollections } from "./benchmark_test_00505";
import cancelBadgesRouter from "./benchmark_test_00506";
import reopenTasksRouter from "./benchmark_test_00507";
import * as mergeOrdersModule from "./benchmark_test_00508";
import summarizeReturns from "./benchmark_test_00509";
import * as updatePeriodsModule from "./benchmark_test_00510";
import { reviewDevices } from "./benchmark_test_00511";
import reopenWishlistsRouter from "./benchmark_test_00512";
import trackVenues from "./benchmark_test_00513";
import submitAppointmentsRouter from "./benchmark_test_00514";
import trackLoansRouter from "./benchmark_test_00515";
import { schedulePartners } from "./benchmark_test_00517";
import duplicateForecasts from "./benchmark_test_00521";
import reassignWorkordersRouter from "./benchmark_test_00522";
import * as splitTeamsModule from "./benchmark_test_00524";
import detailChannels from "./benchmark_test_00525";
import * as listReceiptsModule from "./benchmark_test_00526";
import * as restoreCategoriesModule from "./benchmark_test_00528";
import * as estimatePeriodsModule from "./benchmark_test_00529";
import * as assignWorkordersModule from "./benchmark_test_00530";
import * as notifyProgramsModule from "./benchmark_test_00531";
import rescheduleCampaignsRouter from "./benchmark_test_00532";
import estimateAccounts from "./benchmark_test_00533";
import reassignTimesheetsRouter from "./benchmark_test_00534";
import * as settleInstallmentsModule from "./benchmark_test_00535";
import * as mergeKitsModule from "./benchmark_test_00536";
import unlockAssetsRouter from "./benchmark_test_00537";
import schedulePrograms from "./benchmark_test_00538";
import pauseRatingsRouter from "./benchmark_test_00541";
import { resumeTerms, storeResumeTerms } from "./benchmark_test_00542";
import { extendPickups } from "./benchmark_test_00543";
import cancelRefundsRouter from "./benchmark_test_00544";
import * as reopenListingsModule from "./benchmark_test_00545";
import reopenPartners from "./benchmark_test_00547";
import * as pauseSegmentsModule from "./benchmark_test_00548";
import finalizeLots from "./benchmark_test_00549";
import planUnits from "./benchmark_test_00550";
import * as reopenToursModule from "./benchmark_test_00551";
import { tallyBalances } from "./benchmark_test_00552";
import { cancelBookings } from "./benchmark_test_00553";
import notifyGrantsRouter from "./benchmark_test_00555";
import detailReturnsRouter from "./benchmark_test_00556";
import * as reconcileSeasonsModule from "./benchmark_test_00557";
import * as finalizePayoutsModule from "./benchmark_test_00558";
import batchPackagesRouter from "./benchmark_test_00561";
import * as prioritizeDiscountsModule from "./benchmark_test_00562";
import settleShiftsRouter from "./benchmark_test_00563";
import confirmPackages from "./benchmark_test_00564";
import { summarizeUnits } from "./benchmark_test_00566";
import planClaims from "./benchmark_test_00567";
import extendSeasons from "./benchmark_test_00568";
import mergeMenusRouter from "./benchmark_test_00569";
import * as activateMenusModule from "./benchmark_test_00571";
import * as showVouchersModule from "./benchmark_test_00573";
import * as activatePlansModule from "./benchmark_test_00574";
import rescheduleInspections from "./benchmark_test_00575";
import * as summarizePartnersModule from "./benchmark_test_00576";
import resumeLessonsRouter from "./benchmark_test_00577";
import { extendMilestones } from "./benchmark_test_00578";
import * as activateCategoriesModule from "./benchmark_test_00579";
import transferSegmentsRouter from "./benchmark_test_00581";
import * as createDonationsModule from "./benchmark_test_00582";
import * as updatePackagesModule from "./benchmark_test_00583";
import submitTeamsRouter from "./benchmark_test_00584";
import detailLeadsRouter from "./benchmark_test_00585";
import * as mergeTripsModule from "./benchmark_test_00586";
import listPackagesRouter from "./benchmark_test_00589";
import updatePromotions from "./benchmark_test_00590";
import * as batchLotsModule from "./benchmark_test_00593";
import * as lockWishlistsModule from "./benchmark_test_00595";
import * as mergePledgesModule from "./benchmark_test_00596";
import * as reopenDonationsModule from "./benchmark_test_00597";
import restoreDeposits from "./benchmark_test_00599";
import estimateReturns, { storeEstimateReturns } from "./benchmark_test_00600";
import { unlockFleets } from "./benchmark_test_00601";
import * as reviewToursModule from "./benchmark_test_00602";
import * as activateWarrantiesModule from "./benchmark_test_00604";
import * as batchSegmentsModule from "./benchmark_test_00605";
import * as tallyQuotesModule from "./benchmark_test_00606";
import * as finalizeShipmentsModule from "./benchmark_test_00607";
import * as rateSeasonsModule from "./benchmark_test_00608";
import * as showLessonsModule from "./benchmark_test_00609";
import * as settlePeriodsModule from "./benchmark_test_00610";
import { batchWishlists } from "./benchmark_test_00611";
import { priceProposals } from "./benchmark_test_00612";
import assignLessons from "./benchmark_test_00614";
import * as resumeCreditsModule from "./benchmark_test_00615";
import { rateDrivers } from "./benchmark_test_00616";
import settleReturns from "./benchmark_test_00617";
import * as suspendOrdersModule from "./benchmark_test_00618";
import * as cancelTimesheetsModule from "./benchmark_test_00619";
import * as closeDepartmentsModule from "./benchmark_test_00620";
import * as listBatchesModule from "./benchmark_test_00622";
import * as assignBalancesModule from "./benchmark_test_00623";
import * as reserveJobsModule from "./benchmark_test_00624";
import * as batchChannelsModule from "./benchmark_test_00625";
import extendReservations from "./benchmark_test_00626";
import * as submitItinerariesModule from "./benchmark_test_00627";
import reserveAddressesRouter from "./benchmark_test_00628";
import { createDrivers } from "./benchmark_test_00630";
import publishBranches from "./benchmark_test_00631";
import showSubscriptions from "./benchmark_test_00632";
import prioritizeAllocations from "./benchmark_test_00633";
import reviewJobsRouter from "./benchmark_test_00634";
import { tallyGrants } from "./benchmark_test_00635";
import reconcileSuppliers from "./benchmark_test_00636";
import * as showCollectionsModule from "./benchmark_test_00637";
import * as reopenPaymentsModule from "./benchmark_test_00638";
import { estimatePortfolios } from "./benchmark_test_00639";
import cancelListings from "./benchmark_test_00640";
import * as suspendArticlesModule from "./benchmark_test_00641";
import cancelVisits from "./benchmark_test_00642";
import createTasks from "./benchmark_test_00643";
import * as settleInspectionsModule from "./benchmark_test_00644";
import reserveCarts from "./benchmark_test_00645";
import * as finalizeSeasonsModule from "./benchmark_test_00646";
import * as transferPeriodsModule from "./benchmark_test_00647";
import { rescheduleArticles } from "./benchmark_test_00648";
import * as planWarrantiesModule from "./benchmark_test_00649";
import holdForecastsRouter from "./benchmark_test_00651";
import scheduleAssetsRouter from "./benchmark_test_00652";
import settleRefundsRouter from "./benchmark_test_00655";
import reserveInstallmentsRouter from "./benchmark_test_00656";
import extendReceipts from "./benchmark_test_00657";
import closeReservationsRouter from "./benchmark_test_00658";
import batchAccountsRouter from "./benchmark_test_00659";
import prioritizeDepartments from "./benchmark_test_00660";
import pauseDevicesRouter from "./benchmark_test_00661";
import prioritizeReviewsRouter from "./benchmark_test_00662";
import mergeRostersRouter from "./benchmark_test_00663";
import * as transferCampaignsModule from "./benchmark_test_00664";
import * as resumeMenusModule from "./benchmark_test_00665";
import scheduleCarriersRouter from "./benchmark_test_00666";
import archiveParcelsRouter from "./benchmark_test_00667";
import unlockExpensesRouter from "./benchmark_test_00668";
import publishJobs from "./benchmark_test_00669";
import * as resumeUnitsModule from "./benchmark_test_00670";
import { pricePatients } from "./benchmark_test_00671";
import priceReturns from "./benchmark_test_00672";
import * as extendAgreementsModule from "./benchmark_test_00673";
import { extendCourses } from "./benchmark_test_00677";
import duplicateVouchers from "./benchmark_test_00678";
import { archivePayouts } from "./benchmark_test_00682";
import * as submitAssetsModule from "./benchmark_test_00683";
import pauseDiscounts from "./benchmark_test_00684";
import * as listForecastsModule from "./benchmark_test_00685";
import lockPurchasesRouter from "./benchmark_test_00686";
import updateJobs from "./benchmark_test_00687";
import confirmContacts from "./benchmark_test_00689";
import restoreDepartments from "./benchmark_test_00691";
import { splitAddresses } from "./benchmark_test_00692";
import { unlockCampaigns } from "./benchmark_test_00693";
import * as suspendBadgesModule from "./benchmark_test_00694";
import * as submitProposalsModule from "./benchmark_test_00695";
import * as transferOrdersModule from "./benchmark_test_00696";
import unlockVisitsRouter from "./benchmark_test_00697";
import * as prioritizeProposalsModule from "./benchmark_test_00698";
import archiveArticlesRouter from "./benchmark_test_00699";
import * as suspendSegmentsModule from "./benchmark_test_00700";
import trackWarranties from "./benchmark_test_00701";
import { tallyRegistrations } from "./benchmark_test_00703";
import summarizeProgramsRouter from "./benchmark_test_00704";
import * as rescheduleCouponsModule from "./benchmark_test_00705";
import scheduleTimesheets from "./benchmark_test_00706";
import { reconcileForecasts } from "./benchmark_test_00707";
import planBenefits from "./benchmark_test_00708";
import * as restoreProjectsModule from "./benchmark_test_00709";
import * as priceLeadsModule from "./benchmark_test_00710";
import * as finalizeRegistrationsModule from "./benchmark_test_00711";
import prioritizeSuppliersRouter from "./benchmark_test_00712";
import * as duplicateTeamsModule from "./benchmark_test_00714";
import reopenPromotions from "./benchmark_test_00717";
import reserveSegments from "./benchmark_test_00718";
import settleSubscriptions from "./benchmark_test_00719";
import reserveTransfersRouter from "./benchmark_test_00721";
import pauseItineraries from "./benchmark_test_00722";
import mergeContracts from "./benchmark_test_00723";
import * as planPortfoliosModule from "./benchmark_test_00724";
import * as restoreBranchesModule from "./benchmark_test_00725";
import summarizeDiscountsRouter from "./benchmark_test_00726";
import { priceCampaigns, storePriceCampaigns } from "./benchmark_test_00727";
import suspendPatients from "./benchmark_test_00728";
import confirmDonationsRouter from "./benchmark_test_00729";
import { reserveAssets } from "./benchmark_test_00731";
import * as extendBranchesModule from "./benchmark_test_00732";
import * as cancelTeamsModule from "./benchmark_test_00734";
import * as reassignParcelsModule from "./benchmark_test_00735";
import { restoreVendors } from "./benchmark_test_00737";
import * as closeLoansModule from "./benchmark_test_00738";
import * as submitPatientsModule from "./benchmark_test_00739";
import * as splitLessonsModule from "./benchmark_test_00740";
import * as restoreBookingsModule from "./benchmark_test_00741";
import approveTimesheets from "./benchmark_test_00742";
import * as priceToursModule from "./benchmark_test_00743";
import { extendTrainings } from "./benchmark_test_00745";
import suspendTermsRouter from "./benchmark_test_00746";
import tallyContacts from "./benchmark_test_00747";
import rateItineraries from "./benchmark_test_00748";
import * as resumeCouponsModule from "./benchmark_test_00749";
import * as reassignPeriodsModule from "./benchmark_test_00750";
import * as estimateLessonsModule from "./benchmark_test_00751";
import * as showReviewsModule from "./benchmark_test_00753";
import listRewards from "./benchmark_test_00754";
import { rateReservations } from "./benchmark_test_00755";
import rateMenusRouter from "./benchmark_test_00756";
import * as submitOrdersModule from "./benchmark_test_00757";
import * as showFulfillmentsModule from "./benchmark_test_00758";
import * as prioritizeToursModule from "./benchmark_test_00759";
import * as lockProductsModule from "./benchmark_test_00760";
import * as notifyPricesModule from "./benchmark_test_00761";
import * as reserveChannelsModule from "./benchmark_test_00763";
import publishFacilities from "./benchmark_test_00764";
import { pausePrescriptions } from "./benchmark_test_00766";
import * as suspendBatchesModule from "./benchmark_test_00767";
import * as confirmDeliveriesModule from "./benchmark_test_00768";
import { transferParcels } from "./benchmark_test_00769";
import { rankLeases } from "./benchmark_test_00770";
import trackSegments from "./benchmark_test_00772";
import * as confirmPositionsModule from "./benchmark_test_00773";
import suspendLocations from "./benchmark_test_00774";
import * as pauseVenuesModule from "./benchmark_test_00776";
import batchGuests, { storeBatchGuests } from "./benchmark_test_00777";
import showWishlistsRouter from "./benchmark_test_00778";
import { splitJobs } from "./benchmark_test_00779";
import rateAppointments from "./benchmark_test_00780";
import tallyProjects from "./benchmark_test_00781";
import * as settleCartsModule from "./benchmark_test_00782";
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
router.post("/inspections/detail", detailInspectionsModule.detailInspections);
router.use("/channels", trackChannelsRouter);
router.route("/collections/pause").post(pauseCollections);
router.route("/contracts/tally").post(tallyContracts);
router.route("/clinics/duplicate").post(duplicateClinics);
router.route("/lots/cancel").post(cancelLots);
router.post("/visits/duplicate", duplicateVisitsModule.duplicateVisits);
router.post("/invoices/merge", mergeInvoicesModule.mergeInvoices);
router.post("/itineraries/suspend", suspendItineraries);
router.post("/deposits/create", createDeposits);
router.post("/pickups/rate", ratePickupsModule.ratePickups);
router.post("/fleets/reserve", reserveFleetsModule.reserveFleets);
router.route("/promotions/approve").post(approvePromotions);
router.use("/balances", listBalancesRouter);
router.use("/patients", closePatientsRouter);
router.route("/categories/rate").post(rateCategories);
router.route("/venues/schedule").post(scheduleVenues);
router.route("/rewards/review").post(reviewRewards);
router.route("/shifts/extend").post(extendShifts);
router.route("/transfers/hold/:id").post(holdTransfers);
router.post("/promotions/hold", holdPromotions);
router.post("/facilities/pause", pauseFacilities);
router.post("/transfers/pin", pinTransfersModule.pinTransfers);
router.post("/discounts/finalize", finalizeDiscounts);
router.post("/rosters/split", splitRosters);
router.route("/departments/price").post(priceDepartments);
router.post("/parcels/suspend", suspendParcelsModule.suspendParcels);
router.post("/allocations/reassign", reassignAllocations);
router.use("/receipts", finalizeReceiptsRouter);
router.post("/allocations/lock", lockAllocationsModule.lockAllocations);
router.route("/prescriptions/lock").post(lockPrescriptions);
router.use("/payouts", reschedulePayoutsRouter);
router.post("/tickets/settle", settleTicketsModule.settleTickets);
router.post("/portfolios/schedule/:id", schedulePortfoliosModule.schedulePortfolios);
router.post("/stores/split", splitStoresModule.splitStores);
router.route("/terms/reschedule").post(rescheduleTerms);
router.use("/benefits", trackBenefitsRouter);
router.use("/lessons", cancelLessonsRouter);
router.route("/purchases/notify").post(notifyPurchases);
router.route("/batches/review").post(reviewBatches);
router.route("/promotions/cancel").post(cancelPromotions);
router.use("/fulfillments", splitFulfillmentsRouter);
router.route("/estimates/settle").post(settleEstimates);
router.route("/teams/settle").post(settleTeams);
router.use("/discounts", resumeDiscountsRouter);
router.post("/expenses/restore", restoreExpensesModule.restoreExpenses);
router.post("/estimates/duplicate", duplicateEstimates);
router.use("/tasks", publishTasksRouter);
router.route("/articles/restore").post(restoreArticles);
router.route("/payments/reschedule").post(reschedulePayments);
router.use("/venues", unlockVenuesRouter);
router.route("/badges/show").post(showBadges);
router.route("/badges/show/draft").post(storeShowBadges);
router.post("/jobs/reschedule", rescheduleJobs);
router.post("/jobs/reschedule/draft", storeRescheduleJobs);
router.post("/tours/pause", pauseToursModule.pauseTours);
router.post("/partners/archive", archivePartnersModule.archivePartners);
router.post("/reservations/restore", restoreReservationsModule.restoreReservations);
router.post("/projects/review", reviewProjectsModule.reviewProjects);
router.post("/projects/review/draft", reviewProjectsModule.storeReviewProjects);
router.use("/quotes", createQuotesRouter);
router.use("/discounts", rankDiscountsRouter);
router.post("/invoices/tally", tallyInvoicesModule.tallyInvoices);
router.post("/reviews/merge", mergeReviewsModule.mergeReviews);
router.post("/pickups/detail", detailPickups);
router.use("/transfers", cancelTransfersRouter);
router.post("/tickets/reconcile", reconcileTickets);
router.route("/positions/reserve").post(reservePositions);
router.use("/memberships", cancelMembershipsRouter);
router.use("/itineraries", duplicateItinerariesRouter);
router.use("/dispatches", activateDispatchesRouter);
router.route("/articles/estimate").post(estimateArticles);
router.route("/articles/estimate/draft").post(storeEstimateArticles);
router.post("/vehicles/resume", resumeVehicles);
router.use("/payments", activatePaymentsRouter);
router.use("/carts", confirmCartsRouter);
router.post("/registrations/prioritize", prioritizeRegistrations);
router.post("/fulfillments/extend", extendFulfillmentsModule.extendFulfillments);
router.post("/purchases/rank", rankPurchases);
router.post("/enrollments/settle", settleEnrollmentsModule.settleEnrollments);
router.use("/rosters", confirmRostersRouter);
router.route("/prices/pin").post(pinPrices);
router.route("/contracts/activate").post(activateContracts);
router.post("/credits/unlock/:id", unlockCreditsModule.unlockCredits);
router.route("/batches/reassign").post(reassignBatches);
router.route("/vehicles/summarize").post(summarizeVehicles);
router.post("/agreements/lock", lockAgreements);
router.post("/registrations/reassign", reassignRegistrations);
router.post("/promotions/summarize", summarizePromotions);
router.use("/courses", listCoursesRouter);
router.use("/prescriptions", restorePrescriptionsRouter);
router.post("/campaigns/pin", pinCampaignsModule.pinCampaigns);
router.use("/forecasts", notifyForecastsRouter);
router.route("/periods/pause").post(pausePeriods);
router.post("/carriers/approve", approveCarriers);
router.use("/payouts", assignPayoutsRouter);
router.post("/itineraries/extend", extendItinerariesModule.extendItineraries);
router.post("/venues/transfer", transferVenuesModule.transferVenues);
router.post("/venues/transfer/draft", transferVenuesModule.storeTransferVenues);
router.post("/guests/tally", tallyGuests);
router.use("/lessons", planLessonsRouter);
router.post("/vouchers/pin", pinVouchersModule.pinVouchers);
router.post("/departments/suspend", suspendDepartmentsModule.suspendDepartments);
router.post("/vendors/review", reviewVendorsModule.reviewVendors);
router.post("/ratings/detail", detailRatings);
router.route("/forecasts/reschedule").post(rescheduleForecasts);
router.post("/packages/pause", pausePackages);
router.post("/ratings/split", splitRatingsModule.splitRatings);
router.post("/coupons/detail", detailCouponsModule.detailCoupons);
router.route("/jobs/detail").post(detailJobs);
router.route("/customers/reassign").post(reassignCustomers);
router.post("/departments/review", reviewDepartments);
router.route("/rosters/reconcile/:id").post(reconcileRosters);
router.route("/seasons/resume").post(resumeSeasons);
router.route("/seasons/resume/draft").post(storeResumeSeasons);
router.use("/shifts", mergeShiftsRouter);
router.post("/discounts/review", reviewDiscounts);
router.route("/purchases/restore").post(restorePurchases);
router.post("/payments/submit", submitPayments);
router.post("/programs/detail", detailPrograms);
router.route("/expenses/schedule").post(scheduleExpenses);
router.route("/portfolios/pause").post(pausePortfolios);
router.post("/appointments/extend", extendAppointments);
router.route("/credits/hold").post(holdCredits);
router.use("/patients", estimatePatientsRouter);
router.route("/wishlists/activate").post(activateWishlists);
router.post("/forecasts/resume", resumeForecastsModule.resumeForecasts);
router.post("/orders/reschedule", rescheduleOrdersModule.rescheduleOrders);
router.post("/guests/finalize/:id", finalizeGuests);
router.route("/invoices/publish").post(publishInvoices);
router.route("/contacts/submit").post(submitContacts);
router.route("/carriers/list").post(listCarriers);
router.use("/discounts", batchDiscountsRouter);
router.post("/contracts/reschedule", rescheduleContractsModule.rescheduleContracts);
router.use("/allocations", finalizeAllocationsRouter);
router.post("/subscriptions/price", priceSubscriptions);
router.use("/vendors", archiveVendorsRouter);
router.post("/batches/reschedule", rescheduleBatches);
router.route("/deliveries/reserve").post(reserveDeliveries);
router.route("/customers/hold").post(holdCustomers);
router.route("/trips/activate").post(activateTrips);
router.post("/reservations/pause", pauseReservationsModule.pauseReservations);
router.post("/reservations/pause/draft", pauseReservationsModule.storePauseReservations);
router.use("/leads", finalizeLeadsRouter);
router.route("/teams/archive").post(archiveTeams);
router.route("/teams/archive/draft").post(storeArchiveTeams);
router.route("/suppliers/unlock").post(unlockSuppliers);
router.post("/addresses/hold", holdAddressesModule.holdAddresses);
router.route("/facilities/estimate").post(estimateFacilities);
router.post("/memberships/finalize", finalizeMemberships);
router.route("/facilities/reconcile").post(reconcileFacilities);
router.post("/promotions/settle", settlePromotions);
router.route("/jobs/prioritize").post(prioritizeJobs);
router.route("/agreements/notify").post(notifyAgreements);
router.post("/seasons/suspend/:id", suspendSeasonsModule.suspendSeasons);
router.post("/forecasts/create", createForecastsModule.createForecasts);
router.post("/grants/confirm", confirmGrants);
router.route("/batches/schedule").post(scheduleBatches);
router.route("/trips/suspend").post(suspendTrips);
router.post("/carts/restore", restoreCarts);
router.use("/agreements", rateAgreementsRouter);
router.post("/prices/update", updatePricesModule.updatePrices);
router.use("/proposals", pinProposalsRouter);
router.post("/projects/lock/:id", lockProjects);
router.route("/collections/duplicate").post(duplicateCollections);
router.post("/reviews/hold", holdReviews);
router.route("/devices/reopen").post(reopenDevices);
router.route("/departments/resume").post(resumeDepartments);
router.use("/products", closeProductsRouter);
router.post("/surveys/schedule", scheduleSurveys);
router.post("/tenants/pin", pinTenants);
router.use("/projects", trackProjectsRouter);
router.post("/budgets/restore", restoreBudgetsModule.restoreBudgets);
router.use("/products", resumeProductsRouter);
router.post("/venues/settle", settleVenues);
router.post("/balances/reserve", reserveBalancesModule.reserveBalances);
router.post("/fulfillments/reschedule", rescheduleFulfillments);
router.route("/subscriptions/detail").post(detailSubscriptions);
router.route("/collections/restore").post(restoreCollections);
router.route("/bids/tally").post(tallyBids);
router.use("/customers", createCustomersRouter);
router.route("/donations/batch").post(batchDonations);
router.route("/menus/submit").post(submitMenus);
router.post("/pledges/duplicate", duplicatePledgesModule.duplicatePledges);
router.post("/surveys/pause", pauseSurveysModule.pauseSurveys);
router.post("/parcels/resume/:id", resumeParcelsModule.resumeParcels);
router.use("/forecasts", rankForecastsRouter);
router.route("/contracts/batch").post(batchContracts);
router.use("/drivers", reserveDriversRouter);
router.route("/reviews/summarize").post(summarizeReviews);
router.post("/deposits/reopen", reopenDepositsModule.reopenDeposits);
router.post("/estimates/confirm", confirmEstimatesModule.confirmEstimates);
router.route("/deposits/confirm").post(confirmDeposits);
router.post("/facilities/tally", tallyFacilitiesModule.tallyFacilities);
router.use("/events", approveEventsRouter);
router.post("/programs/merge", mergePrograms);
router.use("/tickets", suspendTicketsRouter);
router.use("/tickets", reserveTicketsRouter);
router.use("/parcels", reconcileParcelsRouter);
router.route("/badges/create").post(createBadges);
router.route("/budgets/reserve").post(reserveBudgets);
router.use("/warehouses", submitWarehousesRouter);
router.route("/donations/schedule").post(scheduleDonations);
router.route("/timesheets/reconcile/:id").post(reconcileTimesheets);
router.use("/deliveries", unlockDeliveriesRouter);
router.route("/coupons/split").post(splitCoupons);
router.post("/tours/pin", pinToursModule.pinTours);
router.post("/tours/pin/draft", pinToursModule.storePinTours);
router.post("/events/reopen", reopenEvents);
router.route("/memberships/create").post(createMemberships);
router.use("/bids", reopenBidsRouter);
router.route("/products/track/:id").post(trackProducts);
router.use("/segments", updateSegmentsRouter);
router.route("/reviews/reschedule").post(rescheduleReviews);
router.post("/prices/review", reviewPrices);
router.route("/products/split").post(splitProducts);
router.route("/segments/create").post(createSegments);
router.post("/batches/track", trackBatches);
router.route("/bookings/settle").post(settleBookings);
router.route("/bookings/settle/draft").post(storeSettleBookings);
router.route("/vehicles/review").post(reviewVehicles);
router.route("/events/reconcile").post(reconcileEvents);
router.route("/rosters/duplicate").post(duplicateRosters);
router.route("/agreements/transfer").post(transferAgreements);
router.route("/agreements/transfer/draft").post(storeTransferAgreements);
router.use("/vouchers", summarizeVouchersRouter);
router.route("/guests/transfer").post(transferGuests);
router.post("/shifts/notify", notifyShifts);
router.use("/warehouses", detailWarehousesRouter);
router.post("/grants/resume", resumeGrantsModule.resumeGrants);
router.post("/refunds/restore", restoreRefundsModule.restoreRefunds);
router.post("/refunds/restore/draft", restoreRefundsModule.storeRestoreRefunds);
router.use("/loans", reopenLoansRouter);
router.route("/estimates/prioritize").post(prioritizeEstimates);
router.use("/budgets", lockBudgetsRouter);
router.route("/purchases/reopen").post(reopenPurchases);
router.use("/tasks", closeTasksRouter);
router.use("/inspections", lockInspectionsRouter);
router.post("/shifts/archive", archiveShiftsModule.archiveShifts);
router.post("/carriers/publish", publishCarriers);
router.route("/categories/estimate").post(estimateCategories);
router.post("/credits/suspend", suspendCreditsModule.suspendCredits);
router.route("/pledges/assign").post(assignPledges);
router.route("/ratings/activate").post(activateRatings);
router.use("/venues", confirmVenuesRouter);
router.use("/workorders", closeWorkordersRouter);
router.route("/jobs/restore").post(restoreJobs);
router.use("/bids", trackBidsRouter);
router.use("/events", extendEventsRouter);
router.post("/customers/publish", publishCustomers);
router.route("/tours/hold").post(holdTours);
router.post("/grants/publish", publishGrantsModule.publishGrants);
router.use("/stores", tallyStoresRouter);
router.post("/badges/close", closeBadgesModule.closeBadges);
router.route("/venues/restore/:id").post(restoreVenues);
router.post("/articles/close", closeArticles);
router.post("/invoices/split", splitInvoicesModule.splitInvoices);
router.route("/locations/transfer").post(transferLocations);
router.use("/jobs", reopenJobsRouter);
router.route("/events/reschedule").post(rescheduleEvents);
router.post("/registrations/close", closeRegistrations);
router.post("/registrations/close/draft", storeCloseRegistrations);
router.use("/accounts", transferAccountsRouter);
router.use("/articles", mergeArticlesRouter);
router.post("/workorders/rate/:id", rateWorkorders);
router.use("/refunds", reserveRefundsRouter);
router.route("/periods/split").post(splitPeriods);
router.post("/listings/reserve", reserveListings);
router.post("/collections/reconcile", reconcileCollections);
router.route("/prescriptions/reschedule").post(reschedulePrescriptions);
router.post("/surveys/price", priceSurveysModule.priceSurveys);
router.route("/menus/approve").post(approveMenus);
router.post("/loans/approve", approveLoansModule.approveLoans);
router.post("/products/merge", mergeProductsModule.mergeProducts);
router.route("/dispatches/reserve").post(reserveDispatches);
router.use("/bids", transferBidsRouter);
router.use("/patients", pausePatientsRouter);
router.post("/stores/pause", pauseStores);
router.use("/rosters", submitRostersRouter);
router.use("/rentals", notifyRentalsRouter);
router.post("/terms/review/:id", reviewTermsModule.reviewTerms);
router.use("/quotes", transferQuotesRouter);
router.post("/forecasts/reserve", reserveForecastsModule.reserveForecasts);
router.post("/surveys/rank", rankSurveys);
router.route("/tasks/archive").post(archiveTasks);
router.post("/clinics/track", trackClinicsModule.trackClinics);
router.use("/segments", lockSegmentsRouter);
router.route("/allocations/settle").post(settleAllocations);
router.use("/inspections", trackInspectionsRouter);
router.route("/benefits/activate").post(activateBenefits);
router.post("/patients/activate", activatePatientsModule.activatePatients);
router.post("/pledges/activate", activatePledges);
router.post("/warehouses/merge", mergeWarehousesModule.mergeWarehouses);
router.route("/milestones/review").post(reviewMilestones);
router.route("/lots/detail").post(detailLots);
router.post("/kits/summarize", summarizeKits);
router.route("/workorders/archive").post(archiveWorkorders);
router.post("/vendors/transfer", transferVendors);
router.post("/tasks/hold", holdTasksModule.holdTasks);
router.post("/installments/suspend", suspendInstallmentsModule.suspendInstallments);
router.route("/categories/approve").post(approveCategories);
router.post("/visits/review", reviewVisits);
router.route("/transfers/confirm").post(confirmTransfers);
router.post("/kits/reassign", reassignKitsModule.reassignKits);
router.use("/inspections", resumeInspectionsRouter);
router.route("/articles/finalize").post(finalizeArticles);
router.use("/lessons", lockLessonsRouter);
router.route("/batches/cancel").post(cancelBatches);
router.post("/transfers/approve", approveTransfers);
router.post("/inspections/show", showInspections);
router.post("/stores/track", trackStoresModule.trackStores);
router.post("/leases/list", listLeasesModule.listLeases);
router.use("/locations", scheduleLocationsRouter);
router.post("/plans/rate", ratePlans);
router.post("/plans/rate/draft", storeRatePlans);
router.post("/enrollments/notify", notifyEnrollments);
router.route("/orders/close").post(closeOrders);
router.use("/returns", holdReturnsRouter);
router.post("/registrations/submit", submitRegistrations);
router.post("/bids/pin", pinBids);
router.route("/products/schedule/:id").post(scheduleProducts);
router.post("/claims/hold", holdClaims);
router.post("/claims/hold/draft", storeHoldClaims);
router.use("/shipments", lockShipmentsRouter);
router.use("/prices", confirmPricesRouter);
router.route("/ratings/review").post(reviewRatings);
router.post("/devices/finalize", finalizeDevices);
router.post("/plans/restore", restorePlans);
router.post("/workorders/reschedule", rescheduleWorkordersModule.rescheduleWorkorders);
router.route("/budgets/batch/:id").post(batchBudgets);
router.route("/channels/estimate").post(estimateChannels);
router.post("/milestones/pin/:id", pinMilestonesModule.pinMilestones);
router.route("/surveys/detail").post(detailSurveys);
router.route("/wishlists/restore").post(restoreWishlists);
router.use("/seasons", confirmSeasonsRouter);
router.post("/terms/notify", notifyTerms);
router.post("/memberships/batch", batchMembershipsModule.batchMemberships);
router.route("/courses/cancel").post(cancelCourses);
router.post("/accounts/approve/:id", approveAccountsModule.approveAccounts);
router.post("/collections/rate", rateCollections);
router.use("/badges", cancelBadgesRouter);
router.use("/tasks", reopenTasksRouter);
router.route("/returns/summarize").post(summarizeReturns);
router.post("/periods/update", updatePeriodsModule.updatePeriods);
router.post("/devices/review", reviewDevices);
router.use("/wishlists", reopenWishlistsRouter);
router.route("/venues/track").post(trackVenues);
router.use("/appointments", submitAppointmentsRouter);
router.use("/loans", trackLoansRouter);
router.post("/partners/schedule", schedulePartners);
router.route("/forecasts/duplicate").post(duplicateForecasts);
router.use("/workorders", reassignWorkordersRouter);
router.post("/teams/split", splitTeamsModule.splitTeams);
router.route("/channels/detail").post(detailChannels);
router.post("/categories/restore", restoreCategoriesModule.restoreCategories);
router.post("/workorders/assign", assignWorkordersModule.assignWorkorders);
router.post("/programs/notify/:id", notifyProgramsModule.notifyPrograms);
router.use("/campaigns", rescheduleCampaignsRouter);
router.route("/accounts/estimate").post(estimateAccounts);
router.use("/timesheets", reassignTimesheetsRouter);
router.post("/installments/settle", settleInstallmentsModule.settleInstallments);
router.post("/kits/merge", mergeKitsModule.mergeKits);
router.use("/assets", unlockAssetsRouter);
router.route("/programs/schedule").post(schedulePrograms);
router.use("/ratings", pauseRatingsRouter);
router.post("/terms/resume", resumeTerms);
router.post("/terms/resume/draft", storeResumeTerms);
router.post("/pickups/extend/:id", extendPickups);
router.use("/refunds", cancelRefundsRouter);
router.route("/partners/reopen").post(reopenPartners);
router.route("/lots/finalize").post(finalizeLots);
router.route("/units/plan").post(planUnits);
router.post("/tours/reopen", reopenToursModule.reopenTours);
router.post("/balances/tally", tallyBalances);
router.post("/bookings/cancel", cancelBookings);
router.use("/grants", notifyGrantsRouter);
router.use("/returns", detailReturnsRouter);
router.post("/seasons/reconcile", reconcileSeasonsModule.reconcileSeasons);
router.post("/payouts/finalize", finalizePayoutsModule.finalizePayouts);
router.use("/packages", batchPackagesRouter);
router.post("/discounts/prioritize", prioritizeDiscountsModule.prioritizeDiscounts);
router.use("/shifts", settleShiftsRouter);
router.route("/packages/confirm").post(confirmPackages);
router.post("/units/summarize", summarizeUnits);
router.route("/claims/plan").post(planClaims);
router.route("/seasons/extend").post(extendSeasons);
router.use("/menus", mergeMenusRouter);
router.post("/vouchers/show", showVouchersModule.showVouchers);
router.route("/inspections/reschedule").post(rescheduleInspections);
router.post("/partners/summarize", summarizePartnersModule.summarizePartners);
router.use("/lessons", resumeLessonsRouter);
router.post("/milestones/extend", extendMilestones);
router.use("/segments", transferSegmentsRouter);
router.post("/donations/create", createDonationsModule.createDonations);
router.use("/teams", submitTeamsRouter);
router.use("/leads", detailLeadsRouter);
router.post("/trips/merge", mergeTripsModule.mergeTrips);
router.use("/packages", listPackagesRouter);
router.route("/promotions/update").post(updatePromotions);
router.post("/wishlists/lock", lockWishlistsModule.lockWishlists);
router.post("/donations/reopen", reopenDonationsModule.reopenDonations);
router.route("/deposits/restore").post(restoreDeposits);
router.route("/returns/estimate").post(estimateReturns);
router.route("/returns/estimate/draft").post(storeEstimateReturns);
router.post("/fleets/unlock", unlockFleets);
router.post("/segments/batch", batchSegmentsModule.batchSegments);
router.post("/seasons/rate", rateSeasonsModule.rateSeasons);
router.post("/periods/settle", settlePeriodsModule.settlePeriods);
router.post("/wishlists/batch", batchWishlists);
router.post("/proposals/price", priceProposals);
router.route("/lessons/assign").post(assignLessons);
router.post("/credits/resume", resumeCreditsModule.resumeCredits);
router.post("/drivers/rate", rateDrivers);
router.route("/returns/settle").post(settleReturns);
router.post("/orders/suspend", suspendOrdersModule.suspendOrders);
router.post("/timesheets/cancel", cancelTimesheetsModule.cancelTimesheets);
router.post("/departments/close", closeDepartmentsModule.closeDepartments);
router.post("/balances/assign", assignBalancesModule.assignBalances);
router.route("/reservations/extend").post(extendReservations);
router.post("/itineraries/submit", submitItinerariesModule.submitItineraries);
router.use("/addresses", reserveAddressesRouter);
router.post("/drivers/create", createDrivers);
router.route("/branches/publish").post(publishBranches);
router.route("/subscriptions/show").post(showSubscriptions);
router.route("/allocations/prioritize").post(prioritizeAllocations);
router.use("/jobs", reviewJobsRouter);
router.post("/grants/tally", tallyGrants);
router.route("/suppliers/reconcile/:id").post(reconcileSuppliers);
router.post("/payments/reopen", reopenPaymentsModule.reopenPayments);
router.post("/payments/reopen/draft", reopenPaymentsModule.storeReopenPayments);
router.post("/portfolios/estimate", estimatePortfolios);
router.route("/listings/cancel").post(cancelListings);
router.route("/visits/cancel").post(cancelVisits);
router.route("/tasks/create").post(createTasks);
router.route("/carts/reserve").post(reserveCarts);
router.post("/articles/reschedule", rescheduleArticles);
router.post("/warranties/plan", planWarrantiesModule.planWarranties);
router.use("/forecasts", holdForecastsRouter);
router.use("/assets", scheduleAssetsRouter);
router.use("/refunds", settleRefundsRouter);
router.use("/installments", reserveInstallmentsRouter);
router.route("/receipts/extend").post(extendReceipts);
router.use("/reservations", closeReservationsRouter);
router.use("/accounts", batchAccountsRouter);
router.route("/departments/prioritize").post(prioritizeDepartments);
router.use("/devices", pauseDevicesRouter);
router.use("/reviews", prioritizeReviewsRouter);
router.use("/rosters", mergeRostersRouter);
router.post("/menus/resume", resumeMenusModule.resumeMenus);
router.use("/carriers", scheduleCarriersRouter);
router.use("/parcels", archiveParcelsRouter);
router.use("/expenses", unlockExpensesRouter);
router.route("/jobs/publish").post(publishJobs);
router.post("/patients/price", pricePatients);
router.route("/returns/price").post(priceReturns);
router.post("/courses/extend", extendCourses);
router.route("/vouchers/duplicate").post(duplicateVouchers);
router.post("/payouts/archive", archivePayouts);
router.route("/discounts/pause").post(pauseDiscounts);
router.post("/forecasts/list", listForecastsModule.listForecasts);
router.use("/purchases", lockPurchasesRouter);
router.route("/jobs/update").post(updateJobs);
router.route("/contacts/confirm").post(confirmContacts);
router.route("/departments/restore").post(restoreDepartments);
router.post("/addresses/split", splitAddresses);
router.post("/campaigns/unlock/:id", unlockCampaigns);
router.post("/orders/transfer", transferOrdersModule.transferOrders);
router.use("/visits", unlockVisitsRouter);
router.post("/proposals/prioritize", prioritizeProposalsModule.prioritizeProposals);
router.use("/articles", archiveArticlesRouter);
router.post("/segments/suspend", suspendSegmentsModule.suspendSegments);
router.route("/warranties/track").post(trackWarranties);
router.post("/registrations/tally", tallyRegistrations);
router.use("/programs", summarizeProgramsRouter);
router.route("/timesheets/schedule").post(scheduleTimesheets);
router.post("/forecasts/reconcile", reconcileForecasts);
router.route("/benefits/plan").post(planBenefits);
router.post("/leads/price/:id", priceLeadsModule.priceLeads);
router.post("/registrations/finalize", finalizeRegistrationsModule.finalizeRegistrations);
router.use("/suppliers", prioritizeSuppliersRouter);
router.route("/promotions/reopen").post(reopenPromotions);
router.route("/segments/reserve").post(reserveSegments);
router.route("/subscriptions/settle").post(settleSubscriptions);
router.use("/transfers", reserveTransfersRouter);
router.route("/itineraries/pause").post(pauseItineraries);
router.route("/contracts/merge").post(mergeContracts);
router.post("/branches/restore", restoreBranchesModule.restoreBranches);
router.use("/discounts", summarizeDiscountsRouter);
router.post("/campaigns/price", priceCampaigns);
router.post("/campaigns/price/draft", storePriceCampaigns);
router.route("/patients/suspend").post(suspendPatients);
router.use("/donations", confirmDonationsRouter);
router.post("/assets/reserve", reserveAssets);
router.post("/branches/extend", extendBranchesModule.extendBranches);
router.post("/teams/cancel", cancelTeamsModule.cancelTeams);
router.post("/parcels/reassign", reassignParcelsModule.reassignParcels);
router.post("/vendors/restore", restoreVendors);
router.post("/lessons/split", splitLessonsModule.splitLessons);
router.post("/bookings/restore", restoreBookingsModule.restoreBookings);
router.route("/timesheets/approve").post(approveTimesheets);
router.post("/tours/price", priceToursModule.priceTours);
router.post("/trainings/extend", extendTrainings);
router.use("/terms", suspendTermsRouter);
router.route("/contacts/tally").post(tallyContacts);
router.route("/itineraries/rate").post(rateItineraries);
router.post("/periods/reassign", reassignPeriodsModule.reassignPeriods);
router.post("/lessons/estimate", estimateLessonsModule.estimateLessons);
router.post("/reviews/show", showReviewsModule.showReviews);
router.route("/rewards/list").post(listRewards);
router.post("/reservations/rate", rateReservations);
router.use("/menus", rateMenusRouter);
router.post("/orders/submit", submitOrdersModule.submitOrders);
router.post("/fulfillments/show", showFulfillmentsModule.showFulfillments);
router.post("/tours/prioritize", prioritizeToursModule.prioritizeTours);
router.route("/facilities/publish").post(publishFacilities);
router.post("/prescriptions/pause", pausePrescriptions);
router.post("/batches/suspend", suspendBatchesModule.suspendBatches);
router.post("/parcels/transfer", transferParcels);
router.post("/leases/rank", rankLeases);
router.route("/segments/track").post(trackSegments);
router.post("/positions/confirm", confirmPositionsModule.confirmPositions);
router.route("/locations/suspend").post(suspendLocations);
router.post("/venues/pause", pauseVenuesModule.pauseVenues);
router.post("/venues/pause/draft", pauseVenuesModule.storePauseVenues);
router.route("/guests/batch").post(batchGuests);
router.route("/guests/batch/draft").post(storeBatchGuests);
router.use("/wishlists", showWishlistsRouter);
router.post("/jobs/split", splitJobs);
router.route("/appointments/rate").post(rateAppointments);
router.route("/projects/tally").post(tallyProjects);
router.post("/carts/settle", settleCartsModule.settleCarts);
const routeTable = [
  { path: "/periods/summarize", handler: summarizePeriodsModule.summarizePeriods },
  { path: "/installments/close", handler: closeInstallmentsModule.closeInstallments },
  { path: "/assets/close", handler: closeAssetsModule.closeAssets },
  { path: "/memberships/detail", handler: detailMembershipsModule.detailMemberships },
  { path: "/jobs/lock", handler: lockJobsModule.lockJobs },
  { path: "/branches/close", handler: closeBranchesModule.closeBranches },
  { path: "/inspections/reserve", handler: reserveInspectionsModule.reserveInspections },
  { path: "/dispatches/track", handler: trackDispatchesModule.trackDispatches },
  { path: "/warehouses/transfer/:id", handler: transferWarehousesModule.transferWarehouses },
  { path: "/promotions/notify", handler: notifyPromotionsModule.notifyPromotions },
  { path: "/dispatches/prioritize", handler: prioritizeDispatchesModule.prioritizeDispatches },
  { path: "/benefits/extend", handler: extendBenefitsModule.extendBenefits },
  { path: "/promotions/archive", handler: archivePromotionsModule.archivePromotions },
  { path: "/agreements/pin/:id", handler: pinAgreementsModule.pinAgreements },
  { path: "/teams/price", handler: priceTeamsModule.priceTeams },
  { path: "/lessons/reserve", handler: reserveLessonsModule.reserveLessons },
  { path: "/donations/tally", handler: tallyDonationsModule.tallyDonations },
  { path: "/menus/reassign", handler: reassignMenusModule.reassignMenus },
  { path: "/ratings/assign", handler: assignRatingsModule.assignRatings },
  { path: "/prices/restore", handler: restorePricesModule.restorePrices },
  { path: "/suppliers/transfer", handler: transferSuppliersModule.transferSuppliers },
  { path: "/itineraries/plan", handler: planItinerariesModule.planItineraries },
  { path: "/itineraries/plan/draft", handler: planItinerariesModule.storePlanItineraries },
  { path: "/discounts/update", handler: updateDiscountsModule.updateDiscounts },
  { path: "/teams/rank", handler: rankTeamsModule.rankTeams },
  { path: "/listings/submit", handler: submitListingsModule.submitListings },
  { path: "/dispatches/rate", handler: rateDispatchesModule.rateDispatches },
  { path: "/kits/submit", handler: submitKitsModule.submitKits },
  { path: "/deposits/plan", handler: planDepositsModule.planDeposits },
  { path: "/fleets/review", handler: reviewFleetsModule.reviewFleets },
  { path: "/lots/reserve", handler: reserveLotsModule.reserveLots },
  { path: "/payments/publish", handler: publishPaymentsModule.publishPayments },
  { path: "/wishlists/submit", handler: submitWishlistsModule.submitWishlists },
  { path: "/quotes/reschedule", handler: rescheduleQuotesModule.rescheduleQuotes },
  { path: "/categories/pause", handler: pauseCategoriesModule.pauseCategories },
  { path: "/events/submit", handler: submitEventsModule.submitEvents },
  { path: "/orders/reopen", handler: reopenOrdersModule.reopenOrders },
  { path: "/reviews/suspend", handler: suspendReviewsModule.suspendReviews },
  { path: "/pickups/resume", handler: resumePickupsModule.resumePickups },
  { path: "/campaigns/plan", handler: planCampaignsModule.planCampaigns },
  { path: "/campaigns/plan/draft", handler: planCampaignsModule.storePlanCampaigns },
  { path: "/milestones/finalize", handler: finalizeMilestonesModule.finalizeMilestones },
  { path: "/bookings/prioritize", handler: prioritizeBookingsModule.prioritizeBookings },
  { path: "/badges/reschedule", handler: rescheduleBadgesModule.rescheduleBadges },
  { path: "/rewards/finalize", handler: finalizeRewardsModule.finalizeRewards },
  { path: "/vouchers/detail", handler: detailVouchersModule.detailVouchers },
  { path: "/balances/review", handler: reviewBalancesModule.reviewBalances },
  { path: "/transfers/estimate", handler: estimateTransfersModule.estimateTransfers },
  { path: "/addresses/rate", handler: rateAddressesModule.rateAddresses },
  { path: "/packages/submit", handler: submitPackagesModule.submitPackages },
  { path: "/periods/unlock", handler: unlockPeriodsModule.unlockPeriods },
  { path: "/fleets/restore", handler: restoreFleetsModule.restoreFleets },
  { path: "/shipments/rate", handler: rateShipmentsModule.rateShipments },
  { path: "/collections/reopen", handler: reopenCollectionsModule.reopenCollections },
  { path: "/articles/confirm/:id", handler: confirmArticlesModule.confirmArticles },
  { path: "/reviews/unlock", handler: unlockReviewsModule.unlockReviews },
  { path: "/reviews/unlock/draft", handler: unlockReviewsModule.storeUnlockReviews },
  { path: "/contracts/rate", handler: rateContractsModule.rateContracts },
  { path: "/itineraries/merge", handler: mergeItinerariesModule.mergeItineraries },
  { path: "/fulfillments/batch", handler: batchFulfillmentsModule.batchFulfillments },
  { path: "/portfolios/prioritize", handler: prioritizePortfoliosModule.prioritizePortfolios },
  { path: "/payments/merge", handler: mergePaymentsModule.mergePayments },
  { path: "/lessons/tally", handler: tallyLessonsModule.tallyLessons },
  { path: "/itineraries/assign", handler: assignItinerariesModule.assignItineraries },
  { path: "/registrations/approve", handler: approveRegistrationsModule.approveRegistrations },
  { path: "/partners/estimate", handler: estimatePartnersModule.estimatePartners },
  { path: "/campaigns/publish", handler: publishCampaignsModule.publishCampaigns },
  { path: "/registrations/pin", handler: pinRegistrationsModule.pinRegistrations },
  { path: "/packages/review", handler: reviewPackagesModule.reviewPackages },
  { path: "/collections/lock", handler: lockCollectionsModule.lockCollections },
  { path: "/orders/plan", handler: planOrdersModule.planOrders },
  { path: "/guests/prioritize", handler: prioritizeGuestsModule.prioritizeGuests },
  { path: "/appointments/rank", handler: rankAppointmentsModule.rankAppointments },
  { path: "/pledges/lock", handler: lockPledgesModule.lockPledges },
  { path: "/tasks/cancel", handler: cancelTasksModule.cancelTasks },
  { path: "/facilities/split", handler: splitFacilitiesModule.splitFacilities },
  { path: "/payouts/summarize", handler: summarizePayoutsModule.summarizePayouts },
  { path: "/loans/pin", handler: pinLoansModule.pinLoans },
  { path: "/programs/pause", handler: pauseProgramsModule.pausePrograms },
  { path: "/refunds/transfer", handler: transferRefundsModule.transferRefunds },
  { path: "/promotions/review", handler: reviewPromotionsModule.reviewPromotions },
  { path: "/milestones/settle", handler: settleMilestonesModule.settleMilestones },
  { path: "/grants/extend", handler: extendGrantsModule.extendGrants },
  { path: "/segments/reconcile", handler: reconcileSegmentsModule.reconcileSegments },
  { path: "/orders/merge", handler: mergeOrdersModule.mergeOrders },
  { path: "/receipts/list", handler: listReceiptsModule.listReceipts },
  { path: "/periods/estimate", handler: estimatePeriodsModule.estimatePeriods },
  { path: "/listings/reopen", handler: reopenListingsModule.reopenListings },
  { path: "/segments/pause", handler: pauseSegmentsModule.pauseSegments },
  { path: "/menus/activate", handler: activateMenusModule.activateMenus },
  { path: "/plans/activate", handler: activatePlansModule.activatePlans },
  { path: "/categories/activate", handler: activateCategoriesModule.activateCategories },
  { path: "/packages/update", handler: updatePackagesModule.updatePackages },
  { path: "/lots/batch", handler: batchLotsModule.batchLots },
  { path: "/pledges/merge", handler: mergePledgesModule.mergePledges },
  { path: "/tours/review", handler: reviewToursModule.reviewTours },
  { path: "/warranties/activate", handler: activateWarrantiesModule.activateWarranties },
  { path: "/quotes/tally", handler: tallyQuotesModule.tallyQuotes },
  { path: "/shipments/finalize", handler: finalizeShipmentsModule.finalizeShipments },
  { path: "/lessons/show", handler: showLessonsModule.showLessons },
  { path: "/batches/list", handler: listBatchesModule.listBatches },
  { path: "/jobs/reserve", handler: reserveJobsModule.reserveJobs },
  { path: "/channels/batch", handler: batchChannelsModule.batchChannels },
  { path: "/collections/show", handler: showCollectionsModule.showCollections },
  { path: "/articles/suspend", handler: suspendArticlesModule.suspendArticles },
  { path: "/inspections/settle", handler: settleInspectionsModule.settleInspections },
  { path: "/seasons/finalize", handler: finalizeSeasonsModule.finalizeSeasons },
  { path: "/periods/transfer", handler: transferPeriodsModule.transferPeriods },
  { path: "/campaigns/transfer", handler: transferCampaignsModule.transferCampaigns },
  { path: "/units/resume", handler: resumeUnitsModule.resumeUnits },
  { path: "/agreements/extend/:id", handler: extendAgreementsModule.extendAgreements },
  { path: "/assets/submit", handler: submitAssetsModule.submitAssets },
  { path: "/badges/suspend", handler: suspendBadgesModule.suspendBadges },
  { path: "/proposals/submit", handler: submitProposalsModule.submitProposals },
  { path: "/coupons/reschedule", handler: rescheduleCouponsModule.rescheduleCoupons },
  { path: "/projects/restore", handler: restoreProjectsModule.restoreProjects },
  { path: "/teams/duplicate", handler: duplicateTeamsModule.duplicateTeams },
  { path: "/portfolios/plan", handler: planPortfoliosModule.planPortfolios },
  { path: "/loans/close", handler: closeLoansModule.closeLoans },
  { path: "/patients/submit", handler: submitPatientsModule.submitPatients },
  { path: "/coupons/resume", handler: resumeCouponsModule.resumeCoupons },
  { path: "/products/lock", handler: lockProductsModule.lockProducts },
  { path: "/prices/notify", handler: notifyPricesModule.notifyPrices },
  { path: "/channels/reserve", handler: reserveChannelsModule.reserveChannels },
  { path: "/deliveries/confirm", handler: confirmDeliveriesModule.confirmDeliveries },
];
for (const route of routeTable) {
  router.post(route.path, route.handler);
}
router.use(router_1);
router.use(router_2);
router.use(router_3);
router.use((err: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction): void => {
  const status = err.status !== undefined && err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({ error: status < 500 ? "invalid request" : "internal" });
});

export default router;
