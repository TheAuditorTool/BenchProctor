import { Router } from "express";
import assignLoansRouter from "./benchmark_test_00001";
import { transferPeriods } from "./benchmark_test_00002";
import assignDevicesRouter from "./benchmark_test_00003";
import { reserveWorkorders } from "./benchmark_test_00009";
import * as assignPrescriptionsModule from "./benchmark_test_00013";
import resumePromotionsRouter from "./benchmark_test_00014";
import suspendPatientsRouter from "./benchmark_test_00015";
import assignBatchesRouter from "./benchmark_test_00016";
import lockPortfoliosRouter from "./benchmark_test_00017";
import { mergeUnits } from "./benchmark_test_00018";
import updateRatingsRouter from "./benchmark_test_00019";
import { duplicateProducts, storeDuplicateProducts } from "./benchmark_test_00020";
import extendCoursesRouter from "./benchmark_test_00022";
import reopenRegistrationsRouter from "./benchmark_test_00026";
import reconcileAccountsRouter from "./benchmark_test_00027";
import lockSuppliersRouter from "./benchmark_test_00030";
import * as lockRewardsModule from "./benchmark_test_00032";
import * as showForecastsModule from "./benchmark_test_00033";
import * as updateReturnsModule from "./benchmark_test_00035";
import * as createBranchesModule from "./benchmark_test_00036";
import * as activateLoansModule from "./benchmark_test_00037";
import * as estimateRostersModule from "./benchmark_test_00039";
import batchForecastsRouter from "./benchmark_test_00043";
import { pinForecasts } from "./benchmark_test_00044";
import * as tallyTasksModule from "./benchmark_test_00046";
import settleCreditsRouter from "./benchmark_test_00048";
import pauseEventsRouter from "./benchmark_test_00049";
import publishTransfersRouter from "./benchmark_test_00050";
import detailWarehousesRouter from "./benchmark_test_00051";
import * as scheduleContractsModule from "./benchmark_test_00056";
import activateDepositsRouter from "./benchmark_test_00057";
import * as planParcelsModule from "./benchmark_test_00058";
import priceShiftsRouter from "./benchmark_test_00059";
import updatePositionsRouter from "./benchmark_test_00060";
import * as lockFulfillmentsModule from "./benchmark_test_00063";
import transferPatients, { storeTransferPatients } from "./benchmark_test_00064";
import * as approveSegmentsModule from "./benchmark_test_00065";
import planTripsRouter from "./benchmark_test_00066";
import estimateShipments from "./benchmark_test_00067";
import showBenefitsRouter from "./benchmark_test_00068";
import * as duplicateLotsModule from "./benchmark_test_00070";
import reserveJobs from "./benchmark_test_00071";
import * as planClaimsModule from "./benchmark_test_00073";
import confirmTicketsRouter from "./benchmark_test_00075";
import archiveEventsRouter from "./benchmark_test_00076";
import * as settleTimesheetsModule from "./benchmark_test_00077";
import * as rankCoursesModule from "./benchmark_test_00078";
import notifyBadges from "./benchmark_test_00080";
import * as cancelRentalsModule from "./benchmark_test_00081";
import batchLeasesRouter from "./benchmark_test_00082";
import extendPatients from "./benchmark_test_00083";
import * as restoreProposalsModule from "./benchmark_test_00084";
import * as priceProjectsModule from "./benchmark_test_00085";
import * as mergeArticlesModule from "./benchmark_test_00086";
import * as reschedulePledgesModule from "./benchmark_test_00087";
import * as holdRewardsModule from "./benchmark_test_00088";
import { lockParcels } from "./benchmark_test_00089";
import * as rescheduleFacilitiesModule from "./benchmark_test_00090";
import * as estimateRegistrationsModule from "./benchmark_test_00094";
import * as suspendEventsModule from "./benchmark_test_00096";
import reassignClinicsRouter from "./benchmark_test_00097";
import * as rateSubscriptionsModule from "./benchmark_test_00098";
import rateRostersRouter from "./benchmark_test_00099";
import rankBenefitsRouter from "./benchmark_test_00101";
import * as updateInspectionsModule from "./benchmark_test_00102";
import * as pinAddressesModule from "./benchmark_test_00103";
import * as confirmCustomersModule from "./benchmark_test_00104";
import * as finalizePortfoliosModule from "./benchmark_test_00105";
import * as suspendQuotesModule from "./benchmark_test_00106";
import * as splitBranchesModule from "./benchmark_test_00107";
import * as estimatePayoutsModule from "./benchmark_test_00108";
import createLeadsRouter from "./benchmark_test_00109";
import planPortfolios from "./benchmark_test_00110";
import * as finalizeTicketsModule from "./benchmark_test_00111";
import * as submitReviewsModule from "./benchmark_test_00112";
import closeBatches from "./benchmark_test_00113";
import prioritizePortfoliosRouter from "./benchmark_test_00114";
import { rateBatches } from "./benchmark_test_00115";
import * as extendTimesheetsModule from "./benchmark_test_00116";
import { suspendPledges } from "./benchmark_test_00117";
import updateGrants, { storeUpdateGrants } from "./benchmark_test_00119";
import { unlockTenants } from "./benchmark_test_00120";
import reschedulePackagesRouter from "./benchmark_test_00121";
import * as duplicatePortfoliosModule from "./benchmark_test_00122";
import priceVisitsRouter from "./benchmark_test_00123";
import * as reopenOrdersModule from "./benchmark_test_00125";
import settleTicketsRouter from "./benchmark_test_00126";
import suspendWishlists from "./benchmark_test_00127";
import * as submitLocationsModule from "./benchmark_test_00128";
import archiveTimesheets from "./benchmark_test_00129";
import * as createCollectionsModule from "./benchmark_test_00130";
import * as suspendContractsModule from "./benchmark_test_00131";
import { mergeMilestones } from "./benchmark_test_00132";
import unlockSuppliersRouter from "./benchmark_test_00134";
import assignBids from "./benchmark_test_00135";
import reassignQuotesRouter from "./benchmark_test_00136";
import * as planDepartmentsModule from "./benchmark_test_00137";
import { reviewReceipts } from "./benchmark_test_00138";
import finalizeRostersRouter from "./benchmark_test_00139";
import reschedulePositions from "./benchmark_test_00140";
import * as estimateDonationsModule from "./benchmark_test_00142";
import * as updateCampaignsModule from "./benchmark_test_00143";
import * as assignDiscountsModule from "./benchmark_test_00144";
import { reassignMemberships, storeReassignMemberships } from "./benchmark_test_00145";
import listSeasonsRouter from "./benchmark_test_00146";
import tallyWarrantiesRouter from "./benchmark_test_00147";
import * as activateSuppliersModule from "./benchmark_test_00148";
import * as showLocationsModule from "./benchmark_test_00149";
import restoreDiscounts from "./benchmark_test_00152";
import submitShipmentsRouter from "./benchmark_test_00153";
import { reviewFulfillments } from "./benchmark_test_00154";
import * as suspendFacilitiesModule from "./benchmark_test_00155";
import * as prioritizeAddressesModule from "./benchmark_test_00157";
import * as extendAllocationsModule from "./benchmark_test_00158";
import * as rescheduleContractsModule from "./benchmark_test_00159";
import pinCartsRouter from "./benchmark_test_00160";
import * as rateDispatchesModule from "./benchmark_test_00161";
import * as estimateVouchersModule from "./benchmark_test_00162";
import * as reschedulePayoutsModule from "./benchmark_test_00163";
import prioritizeSegments from "./benchmark_test_00164";
import assignReviewsRouter from "./benchmark_test_00165";
import notifyPayments from "./benchmark_test_00166";
import * as prioritizeVehiclesModule from "./benchmark_test_00167";
import * as submitClinicsModule from "./benchmark_test_00168";
import cancelSegments from "./benchmark_test_00169";
import * as unlockCarriersModule from "./benchmark_test_00170";
import * as archiveRewardsModule from "./benchmark_test_00171";
import { reviewDeliveries } from "./benchmark_test_00172";
import * as reserveReceiptsModule from "./benchmark_test_00173";
import priceInvoicesRouter from "./benchmark_test_00175";
import batchExpensesRouter from "./benchmark_test_00176";
import * as batchParcelsModule from "./benchmark_test_00177";
import * as lockOrdersModule from "./benchmark_test_00178";
import submitToursRouter from "./benchmark_test_00179";
import cancelInstallments from "./benchmark_test_00180";
import * as prioritizeAgreementsModule from "./benchmark_test_00181";
import * as estimateAppointmentsModule from "./benchmark_test_00182";
import * as scheduleCollectionsModule from "./benchmark_test_00183";
import updateCollections from "./benchmark_test_00184";
import * as rateDiscountsModule from "./benchmark_test_00185";
import * as mergeSeasonsModule from "./benchmark_test_00186";
import scheduleClaims from "./benchmark_test_00187";
import { pinRefunds } from "./benchmark_test_00188";
import * as approveClinicsModule from "./benchmark_test_00189";
import publishTimesheets from "./benchmark_test_00190";
import resumeBookings from "./benchmark_test_00191";
import * as resumeLessonsModule from "./benchmark_test_00192";
import rescheduleAppointments from "./benchmark_test_00193";
import detailPromotionsRouter from "./benchmark_test_00195";
import * as priceClaimsModule from "./benchmark_test_00196";
import * as planFleetsModule from "./benchmark_test_00197";
import submitCartsRouter from "./benchmark_test_00198";
import { reviewDispatches } from "./benchmark_test_00200";
import * as mergeVehiclesModule from "./benchmark_test_00201";
import * as detailWorkordersModule from "./benchmark_test_00202";
import * as suspendTasksModule from "./benchmark_test_00203";
import lockBookings from "./benchmark_test_00204";
import * as transferBidsModule from "./benchmark_test_00205";
import * as reopenMilestonesModule from "./benchmark_test_00206";
import * as settleLotsModule from "./benchmark_test_00207";
import * as listVouchersModule from "./benchmark_test_00208";
import { archiveFleets } from "./benchmark_test_00209";
import tallyJobs from "./benchmark_test_00210";
import prioritizePatients from "./benchmark_test_00211";
import * as scheduleDispatchesModule from "./benchmark_test_00212";
import { notifyProjects } from "./benchmark_test_00213";
import reserveInspectionsRouter from "./benchmark_test_00214";
import * as approveContactsModule from "./benchmark_test_00215";
import unlockProducts, { storeUnlockProducts } from "./benchmark_test_00216";
import * as reschedulePurchasesModule from "./benchmark_test_00217";
import scheduleDeposits from "./benchmark_test_00218";
import * as suspendCarriersModule from "./benchmark_test_00219";
import * as archiveRatingsModule from "./benchmark_test_00220";
import archiveBenefits from "./benchmark_test_00221";
import { estimateLeads, storeEstimateLeads } from "./benchmark_test_00222";
import mergePlans from "./benchmark_test_00223";
import * as transferPickupsModule from "./benchmark_test_00224";
import * as duplicatePrescriptionsModule from "./benchmark_test_00225";
import * as cancelUnitsModule from "./benchmark_test_00226";
import detailUnits from "./benchmark_test_00227";
import * as extendLeadsModule from "./benchmark_test_00228";
import * as settleTrainingsModule from "./benchmark_test_00229";
import updateInvoices from "./benchmark_test_00230";
import cancelProductsRouter from "./benchmark_test_00231";
import reassignEnrollments from "./benchmark_test_00232";
import * as duplicateVenuesModule from "./benchmark_test_00233";
import scheduleBids from "./benchmark_test_00234";
import { planMilestones } from "./benchmark_test_00235";
import summarizeKits from "./benchmark_test_00236";
import { reserveCollections } from "./benchmark_test_00237";
import * as transferFacilitiesModule from "./benchmark_test_00238";
import summarizeVouchers from "./benchmark_test_00239";
import * as submitContactsModule from "./benchmark_test_00240";
import * as holdDiscountsModule from "./benchmark_test_00241";
import * as finalizeQuotesModule from "./benchmark_test_00242";
import { mergeQuotes } from "./benchmark_test_00243";
import * as submitQuotesModule from "./benchmark_test_00244";
import batchTours from "./benchmark_test_00245";
import publishPatients from "./benchmark_test_00246";
import { resumeBenefits } from "./benchmark_test_00247";
import archiveContracts from "./benchmark_test_00248";
import { batchMilestones, storeBatchMilestones } from "./benchmark_test_00249";
import * as reconcileVehiclesModule from "./benchmark_test_00250";
import { reservePrices } from "./benchmark_test_00251";
import * as rescheduleWorkordersModule from "./benchmark_test_00252";
import * as confirmShipmentsModule from "./benchmark_test_00254";
import * as detailParcelsModule from "./benchmark_test_00255";
import summarizeChannels from "./benchmark_test_00256";
import extendSuppliers from "./benchmark_test_00257";
import holdForecastsRouter from "./benchmark_test_00258";
import { pausePatients } from "./benchmark_test_00259";
import { summarizeVenues } from "./benchmark_test_00260";
import * as reconcileReceiptsModule from "./benchmark_test_00261";
import { prioritizeBranches } from "./benchmark_test_00262";
import * as rescheduleTasksModule from "./benchmark_test_00263";
import { unlockCarts } from "./benchmark_test_00264";
import { summarizeSegments } from "./benchmark_test_00265";
import suspendTerms from "./benchmark_test_00266";
import * as showAddressesModule from "./benchmark_test_00267";
import * as reconcileCustomersModule from "./benchmark_test_00268";
import * as createVenuesModule from "./benchmark_test_00269";
import * as priceCampaignsModule from "./benchmark_test_00270";
import * as confirmShiftsModule from "./benchmark_test_00272";
import createInstallmentsRouter from "./benchmark_test_00273";
import rateAllocations from "./benchmark_test_00275";
import transferBatches from "./benchmark_test_00276";
import trackCustomersRouter from "./benchmark_test_00277";
import { cancelKits } from "./benchmark_test_00279";
import * as rankCustomersModule from "./benchmark_test_00280";
import { createTenants } from "./benchmark_test_00284";
import * as splitRostersModule from "./benchmark_test_00285";
import * as summarizeLoansModule from "./benchmark_test_00286";
import { mergeAllocations } from "./benchmark_test_00287";
import * as reopenTrainingsModule from "./benchmark_test_00288";
import * as listTripsModule from "./benchmark_test_00290";
import { holdPlans } from "./benchmark_test_00291";
import cancelPurchases from "./benchmark_test_00292";
import { reopenBenefits, storeReopenBenefits } from "./benchmark_test_00293";
import * as updateEnrollmentsModule from "./benchmark_test_00294";
import closeReceipts from "./benchmark_test_00295";
import notifyJobsRouter from "./benchmark_test_00296";
import { assignExpenses, storeAssignExpenses } from "./benchmark_test_00297";
import { showPromotions } from "./benchmark_test_00298";
import suspendPayments from "./benchmark_test_00299";
import updateKits from "./benchmark_test_00300";
import { reopenDiscounts } from "./benchmark_test_00301";
import extendReceiptsRouter from "./benchmark_test_00302";
import submitDiscountsRouter from "./benchmark_test_00303";
import trackSuppliers from "./benchmark_test_00304";
import { scheduleAppointments } from "./benchmark_test_00305";
import * as updateAllocationsModule from "./benchmark_test_00308";
import { trackSurveys } from "./benchmark_test_00309";
import * as activateBadgesModule from "./benchmark_test_00310";
import { suspendLocations } from "./benchmark_test_00311";
import * as detailGrantsModule from "./benchmark_test_00312";
import * as rateClinicsModule from "./benchmark_test_00313";
import priceTrainings, { storePriceTrainings } from "./benchmark_test_00314";
import { showLeases } from "./benchmark_test_00315";
import * as resumeBidsModule from "./benchmark_test_00316";
import * as tallyPackagesModule from "./benchmark_test_00317";
import unlockMilestones from "./benchmark_test_00318";
import detailProductsRouter from "./benchmark_test_00320";
import submitSurveys from "./benchmark_test_00321";
import * as holdPatientsModule from "./benchmark_test_00322";
import { listCoupons } from "./benchmark_test_00323";
import * as splitLoansModule from "./benchmark_test_00324";
import showUnitsRouter from "./benchmark_test_00325";
import { splitFleets } from "./benchmark_test_00326";
import { suspendShifts } from "./benchmark_test_00327";
import closeBids from "./benchmark_test_00328";
import * as confirmFacilitiesModule from "./benchmark_test_00329";
import * as reconcileShipmentsModule from "./benchmark_test_00330";
import finalizeBatchesRouter from "./benchmark_test_00331";
import * as suspendBranchesModule from "./benchmark_test_00332";
import { pauseRegistrations } from "./benchmark_test_00333";
import reassignCartsRouter from "./benchmark_test_00334";
import * as publishPledgesModule from "./benchmark_test_00336";
import { planGrants } from "./benchmark_test_00337";
import * as mergeShipmentsModule from "./benchmark_test_00338";
import unlockBalancesRouter from "./benchmark_test_00339";
import detailAssetsRouter from "./benchmark_test_00340";
import * as holdProjectsModule from "./benchmark_test_00341";
import duplicateMemberships from "./benchmark_test_00342";
import * as submitTermsModule from "./benchmark_test_00344";
import listRegistrations from "./benchmark_test_00347";
import * as assignContractsModule from "./benchmark_test_00348";
import * as publishOrdersModule from "./benchmark_test_00349";
import lockPickupsRouter from "./benchmark_test_00350";
import * as transferReturnsModule from "./benchmark_test_00351";
import * as settleBenefitsModule from "./benchmark_test_00352";
import listVenues from "./benchmark_test_00353";
import * as assignTicketsModule from "./benchmark_test_00354";
import notifyPromotionsRouter from "./benchmark_test_00355";
import { approveEnrollments } from "./benchmark_test_00356";
import { rankUnits, storeRankUnits } from "./benchmark_test_00358";
import * as resumePaymentsModule from "./benchmark_test_00360";
import { pauseTours } from "./benchmark_test_00361";
import pinDrivers from "./benchmark_test_00362";
import { duplicatePrices } from "./benchmark_test_00363";
import reviewOrders from "./benchmark_test_00364";
import { assignVouchers } from "./benchmark_test_00367";
import rateInspectionsRouter from "./benchmark_test_00368";
import * as archiveVouchersModule from "./benchmark_test_00370";
import listPlans from "./benchmark_test_00371";
import * as holdKitsModule from "./benchmark_test_00372";
import * as batchReceiptsModule from "./benchmark_test_00375";
import * as restoreCategoriesModule from "./benchmark_test_00376";
import { rateDeposits } from "./benchmark_test_00377";
import * as rateProposalsModule from "./benchmark_test_00379";
import * as splitAddressesModule from "./benchmark_test_00380";
import showQuotesRouter from "./benchmark_test_00381";
import * as batchCategoriesModule from "./benchmark_test_00382";
import pauseLocations from "./benchmark_test_00383";
import batchFleetsRouter from "./benchmark_test_00384";
import { unlockCourses } from "./benchmark_test_00386";
import { priceSeasons } from "./benchmark_test_00387";
import * as finalizeCustomersModule from "./benchmark_test_00388";
import { resumeEvents } from "./benchmark_test_00389";
import prioritizePromotionsRouter from "./benchmark_test_00390";
import approveShifts from "./benchmark_test_00391";
import * as finalizePlansModule from "./benchmark_test_00392";
import * as scheduleSubscriptionsModule from "./benchmark_test_00393";
import priceLessons from "./benchmark_test_00395";
import * as suspendUnitsModule from "./benchmark_test_00396";
import { scheduleForecasts } from "./benchmark_test_00397";
import showDeliveries from "./benchmark_test_00398";
import { notifyGrants } from "./benchmark_test_00399";
import * as splitFacilitiesModule from "./benchmark_test_00400";
import { closeTrainings } from "./benchmark_test_00401";
import cancelItinerariesRouter from "./benchmark_test_00403";
import reopenRentalsRouter from "./benchmark_test_00404";
import * as closeReservationsModule from "./benchmark_test_00405";
import * as prioritizeLessonsModule from "./benchmark_test_00406";
import { summarizeProjects } from "./benchmark_test_00408";
import { pinAgreements } from "./benchmark_test_00409";
import cancelAppointmentsRouter from "./benchmark_test_00410";
import { pauseVisits } from "./benchmark_test_00411";
import { finalizeMenus } from "./benchmark_test_00412";
import * as listPortfoliosModule from "./benchmark_test_00414";
import reassignKits from "./benchmark_test_00415";
import * as cancelAssetsModule from "./benchmark_test_00416";
import { ratePrescriptions } from "./benchmark_test_00417";
import splitWarranties from "./benchmark_test_00418";
import * as splitReturnsModule from "./benchmark_test_00419";
import reserveTicketsRouter from "./benchmark_test_00420";
import trackTrips from "./benchmark_test_00421";
import * as extendPledgesModule from "./benchmark_test_00422";
import updateSubscriptionsRouter from "./benchmark_test_00424";
import archiveFacilitiesRouter from "./benchmark_test_00425";
import tallyCampaignsRouter from "./benchmark_test_00426";
import * as planRegistrationsModule from "./benchmark_test_00427";
import reviewClaims from "./benchmark_test_00429";
import { confirmContracts } from "./benchmark_test_00431";
import mergeDepartmentsRouter from "./benchmark_test_00432";
import reassignArticlesRouter from "./benchmark_test_00433";
import * as scheduleSuppliersModule from "./benchmark_test_00434";
import summarizeRatingsRouter from "./benchmark_test_00435";
import { notifyRegistrations } from "./benchmark_test_00436";
import { showBalances } from "./benchmark_test_00440";
import publishInstallmentsRouter from "./benchmark_test_00442";
import reopenReturns from "./benchmark_test_00445";
import * as estimateKitsModule from "./benchmark_test_00446";
import * as reviewProjectsModule from "./benchmark_test_00448";
import { pinPayments } from "./benchmark_test_00450";
import * as detailTrainingsModule from "./benchmark_test_00451";
import priceDriversRouter from "./benchmark_test_00452";
import reviewPickups from "./benchmark_test_00454";
import pauseLeadsRouter from "./benchmark_test_00456";
import transferTicketsRouter from "./benchmark_test_00458";
import * as reassignItinerariesModule from "./benchmark_test_00459";
import * as batchVisitsModule from "./benchmark_test_00460";
import reconcileBenefits from "./benchmark_test_00461";
import * as tallyPledgesModule from "./benchmark_test_00463";
import { rankContracts } from "./benchmark_test_00465";
import * as updatePlansModule from "./benchmark_test_00467";
import * as suspendKitsModule from "./benchmark_test_00468";
import * as reconcileInvoicesModule from "./benchmark_test_00469";
import { trackBatches } from "./benchmark_test_00471";
import reviewSubscriptionsRouter from "./benchmark_test_00472";
import { holdGuests } from "./benchmark_test_00474";
import lockAddresses from "./benchmark_test_00475";
import createPortfolios from "./benchmark_test_00476";
import { cancelGuests, storeCancelGuests } from "./benchmark_test_00478";
import updateVendors from "./benchmark_test_00481";
import { prioritizeWorkorders } from "./benchmark_test_00482";
import holdGrants from "./benchmark_test_00484";
import * as activateRatingsModule from "./benchmark_test_00485";
import suspendTransfers from "./benchmark_test_00486";
import * as splitBidsModule from "./benchmark_test_00487";
import * as resumeDevicesModule from "./benchmark_test_00489";
import * as settleRatingsModule from "./benchmark_test_00490";
import holdBids from "./benchmark_test_00491";
import * as pinRostersModule from "./benchmark_test_00492";
import * as lockProgramsModule from "./benchmark_test_00493";
import duplicateTerms from "./benchmark_test_00494";
import * as notifySuppliersModule from "./benchmark_test_00495";
import summarizeTrainingsRouter from "./benchmark_test_00496";
import * as planLocationsModule from "./benchmark_test_00497";
import * as suspendDonationsModule from "./benchmark_test_00498";
import suspendReturns from "./benchmark_test_00499";
import summarizeSubscriptionsRouter from "./benchmark_test_00500";
import * as resumeAccountsModule from "./benchmark_test_00501";
import pricePackagesRouter from "./benchmark_test_00502";
import * as createDevicesModule from "./benchmark_test_00504";
import { reopenPromotions } from "./benchmark_test_00505";
import * as activateReturnsModule from "./benchmark_test_00506";
import * as trackPromotionsModule from "./benchmark_test_00507";
import { pricePayouts } from "./benchmark_test_00508";
import holdVehicles from "./benchmark_test_00511";
import * as unlockOrdersModule from "./benchmark_test_00512";
import pauseWarehousesRouter from "./benchmark_test_00513";
import * as scheduleCouponsModule from "./benchmark_test_00514";
import * as showRegistrationsModule from "./benchmark_test_00515";
import rescheduleCarriersRouter from "./benchmark_test_00519";
import submitReservations from "./benchmark_test_00521";
import * as confirmPromotionsModule from "./benchmark_test_00522";
import * as assignSubscriptionsModule from "./benchmark_test_00523";
import notifyCarts from "./benchmark_test_00524";
import * as splitExpensesModule from "./benchmark_test_00525";
import notifyTenants, { storeNotifyTenants } from "./benchmark_test_00526";
import unlockRatingsRouter from "./benchmark_test_00527";
import rescheduleLeadsRouter from "./benchmark_test_00529";
import duplicateAssetsRouter from "./benchmark_test_00530";
import * as reopenPricesModule from "./benchmark_test_00531";
import { unlockBenefits } from "./benchmark_test_00532";
import { tallyCarriers } from "./benchmark_test_00533";
import * as pauseCarriersModule from "./benchmark_test_00535";
import * as pinDeliveriesModule from "./benchmark_test_00537";
import * as listParcelsModule from "./benchmark_test_00538";
import { rescheduleDispatches } from "./benchmark_test_00539";
import { reconcileDiscounts } from "./benchmark_test_00540";
import * as closeLotsModule from "./benchmark_test_00542";
import suspendEstimates from "./benchmark_test_00543";
import settlePeriods, { storeSettlePeriods } from "./benchmark_test_00544";
import { reschedulePickups } from "./benchmark_test_00545";
import * as planTermsModule from "./benchmark_test_00546";
import cancelParcels from "./benchmark_test_00547";
import * as priceChannelsModule from "./benchmark_test_00548";
import summarizeForecastsRouter from "./benchmark_test_00549";
import splitVisitsRouter from "./benchmark_test_00550";
import estimateMilestones from "./benchmark_test_00551";
import listShipments from "./benchmark_test_00553";
import * as reconcileProgramsModule from "./benchmark_test_00554";
import unlockTeamsRouter from "./benchmark_test_00555";
import * as finalizeReservationsModule from "./benchmark_test_00556";
import { createDonations } from "./benchmark_test_00557";
import pauseWishlistsRouter from "./benchmark_test_00558";
import * as detailDevicesModule from "./benchmark_test_00560";
import { closeVendors } from "./benchmark_test_00561";
import * as extendPackagesModule from "./benchmark_test_00562";
import mergePackagesRouter from "./benchmark_test_00563";
import * as closeVehiclesModule from "./benchmark_test_00564";
import * as closeShiftsModule from "./benchmark_test_00565";
import notifyCustomersRouter from "./benchmark_test_00566";
import * as reviewTeamsModule from "./benchmark_test_00567";
import closeKits from "./benchmark_test_00568";
import * as publishPackagesModule from "./benchmark_test_00569";
import cancelCategoriesRouter from "./benchmark_test_00570";
import showSubscriptions from "./benchmark_test_00571";
import planDispatchesRouter from "./benchmark_test_00572";
import submitLeasesRouter from "./benchmark_test_00574";
import { reservePurchases } from "./benchmark_test_00576";
import rateInvoicesRouter from "./benchmark_test_00577";
import { submitRewards } from "./benchmark_test_00579";
import detailCredits from "./benchmark_test_00580";
import * as activateProgramsModule from "./benchmark_test_00582";
import settleReceiptsRouter from "./benchmark_test_00583";
import * as confirmGrantsModule from "./benchmark_test_00584";
import reconcileParcelsRouter from "./benchmark_test_00585";
import confirmUnits from "./benchmark_test_00586";
import resumePositionsRouter from "./benchmark_test_00587";
import * as showDevicesModule from "./benchmark_test_00588";
import summarizePortfolios, { storeSummarizePortfolios } from "./benchmark_test_00590";
import reassignMenusRouter from "./benchmark_test_00592";
import duplicatePartnersRouter from "./benchmark_test_00593";
import * as priceAllocationsModule from "./benchmark_test_00594";
import submitClaims from "./benchmark_test_00595";
import * as finalizeSuppliersModule from "./benchmark_test_00598";
import * as reserveAllocationsModule from "./benchmark_test_00599";
import rescheduleDriversRouter from "./benchmark_test_00601";
import * as activateTripsModule from "./benchmark_test_00602";
import * as planKitsModule from "./benchmark_test_00603";
import activateBranchesRouter from "./benchmark_test_00605";
import transferCampaignsRouter from "./benchmark_test_00608";
import * as detailItinerariesModule from "./benchmark_test_00609";
import { tallyAccounts } from "./benchmark_test_00612";
import { reopenVouchers } from "./benchmark_test_00614";
import * as showBadgesModule from "./benchmark_test_00615";
import * as resumePeriodsModule from "./benchmark_test_00617";
import resumeFulfillmentsRouter from "./benchmark_test_00618";
import transferLessons, { storeTransferLessons } from "./benchmark_test_00619";
import { listCollections } from "./benchmark_test_00620";
import activatePlansRouter from "./benchmark_test_00622";
import holdDepartmentsRouter from "./benchmark_test_00623";
import * as rateDepartmentsModule from "./benchmark_test_00625";
import * as createPositionsModule from "./benchmark_test_00628";
import * as tallyUnitsModule from "./benchmark_test_00629";
import trackPrescriptions from "./benchmark_test_00630";
import * as rankCategoriesModule from "./benchmark_test_00631";
import { pinGrants } from "./benchmark_test_00632";
import holdContactsRouter from "./benchmark_test_00633";
import submitKitsRouter from "./benchmark_test_00639";
import showCarriersRouter from "./benchmark_test_00640";
import archiveShiftsRouter from "./benchmark_test_00642";
import * as archiveDeliveriesModule from "./benchmark_test_00644";
import reopenPackagesRouter from "./benchmark_test_00645";
import listCartsRouter from "./benchmark_test_00646";
import scheduleEnrollmentsRouter from "./benchmark_test_00647";
import { holdExpenses } from "./benchmark_test_00648";
import * as extendWorkordersModule from "./benchmark_test_00649";
import * as lockVouchersModule from "./benchmark_test_00650";
import { trackBids } from "./benchmark_test_00651";
import restoreTenantsRouter from "./benchmark_test_00652";
import updatePortfoliosRouter from "./benchmark_test_00654";
import * as cancelPlansModule from "./benchmark_test_00656";
import { restoreForecasts } from "./benchmark_test_00657";
import extendRefundsRouter from "./benchmark_test_00658";
import resumeOrdersRouter from "./benchmark_test_00659";
import * as duplicateFulfillmentsModule from "./benchmark_test_00660";
import * as rankAppointmentsModule from "./benchmark_test_00661";
import { splitDeposits } from "./benchmark_test_00662";
import * as estimateDeliveriesModule from "./benchmark_test_00666";
import * as prioritizeFleetsModule from "./benchmark_test_00667";
import activateUnitsRouter from "./benchmark_test_00672";
import * as submitBookingsModule from "./benchmark_test_00673";
import { createReservations } from "./benchmark_test_00675";
import reconcileSuppliersRouter from "./benchmark_test_00676";
import resumeMembershipsRouter from "./benchmark_test_00678";
import rateEstimatesRouter from "./benchmark_test_00680";
import * as createGuestsModule from "./benchmark_test_00681";
import settleGrantsRouter from "./benchmark_test_00683";
import suspendRewards from "./benchmark_test_00686";
import rankReviewsRouter from "./benchmark_test_00688";
import createLoans from "./benchmark_test_00689";
import * as updateVouchersModule from "./benchmark_test_00690";
import * as rateSeasonsModule from "./benchmark_test_00691";
import * as showTicketsModule from "./benchmark_test_00692";
import createContacts from "./benchmark_test_00693";
import * as rateQuotesModule from "./benchmark_test_00694";
import restoreStores, { storeRestoreStores } from "./benchmark_test_00695";
import summarizeReturnsRouter from "./benchmark_test_00696";
import reopenPositionsRouter from "./benchmark_test_00697";
import reserveListingsRouter from "./benchmark_test_00698";
import * as scheduleListingsModule from "./benchmark_test_00699";
import createBidsRouter from "./benchmark_test_00700";
import * as reconcileTripsModule from "./benchmark_test_00701";
import resumeBalances from "./benchmark_test_00702";
import unlockPayoutsRouter from "./benchmark_test_00706";
import rescheduleOrdersRouter from "./benchmark_test_00710";
import pinListingsRouter from "./benchmark_test_00711";
import pinDiscountsRouter from "./benchmark_test_00713";
import { updateWarehouses } from "./benchmark_test_00714";
import notifyPartnersRouter from "./benchmark_test_00715";
import * as createPayoutsModule from "./benchmark_test_00716";
import rateInstallmentsRouter from "./benchmark_test_00717";
import submitTransfersRouter from "./benchmark_test_00718";
import * as assignShipmentsModule from "./benchmark_test_00719";
import planAllocationsRouter from "./benchmark_test_00720";
import * as publishTenantsModule from "./benchmark_test_00722";
import * as summarizeVehiclesModule from "./benchmark_test_00723";
import lockRefundsRouter from "./benchmark_test_00724";
import { assignFacilities } from "./benchmark_test_00725";
import mergeLeadsRouter from "./benchmark_test_00726";
import { mergeSubscriptions } from "./benchmark_test_00727";
import * as holdMenusModule from "./benchmark_test_00728";
import * as reviewKitsModule from "./benchmark_test_00729";
import rateTeams from "./benchmark_test_00730";
import { detailBenefits } from "./benchmark_test_00733";
import notifyParcelsRouter from "./benchmark_test_00734";
import listClinics from "./benchmark_test_00736";
import * as pauseFacilitiesModule from "./benchmark_test_00737";
import pinSubscriptionsRouter from "./benchmark_test_00738";
import reservePartnersRouter from "./benchmark_test_00740";
import pauseGuests from "./benchmark_test_00741";
import * as approveToursModule from "./benchmark_test_00742";
import notifyVouchersRouter from "./benchmark_test_00743";
import reconcileOrdersRouter from "./benchmark_test_00744";
import { holdCredits } from "./benchmark_test_00745";
import * as reviewCreditsModule from "./benchmark_test_00746";
import reserveVisitsRouter from "./benchmark_test_00748";
import * as activateTeamsModule from "./benchmark_test_00749";
import lockReviews from "./benchmark_test_00750";
import batchTenantsRouter from "./benchmark_test_00751";
import lockGrants, { storeLockGrants } from "./benchmark_test_00752";
import rankDispatchesRouter from "./benchmark_test_00754";
import * as extendMilestonesModule from "./benchmark_test_00756";
import tallyRatingsRouter from "./benchmark_test_00758";
import { planCustomers } from "./benchmark_test_00759";
import activateCollectionsRouter from "./benchmark_test_00761";
import * as listDriversModule from "./benchmark_test_00762";
import * as approvePaymentsModule from "./benchmark_test_00765";
import reserveReviewsRouter from "./benchmark_test_00766";
import summarizeClaims from "./benchmark_test_00767";
import * as mergeFulfillmentsModule from "./benchmark_test_00768";
import pauseDiscountsRouter from "./benchmark_test_00769";
import reviewVisitsRouter from "./benchmark_test_00770";
import reopenEstimatesRouter from "./benchmark_test_00771";
import reassignPartnersRouter from "./benchmark_test_00772";
import { publishCollections } from "./benchmark_test_00773";
import * as reconcileBatchesModule from "./benchmark_test_00774";
import approveMenus from "./benchmark_test_00775";
import unlockSubscriptionsRouter from "./benchmark_test_00777";
import createInspectionsRouter from "./benchmark_test_00779";
import notifyAccountsRouter from "./benchmark_test_00781";
import archiveBookingsRouter from "./benchmark_test_00783";
import estimateMenusRouter from "./benchmark_test_00784";
import * as batchCampaignsModule from "./benchmark_test_00785";
import planMenusRouter from "./benchmark_test_00786";
import splitSegmentsRouter from "./benchmark_test_00787";
import reserveMenusRouter from "./benchmark_test_00789";
import * as cancelTenantsModule from "./benchmark_test_00790";
import { trackDiscounts } from "./benchmark_test_00791";
import * as reserveParcelsModule from "./benchmark_test_00796";
import pauseCourses from "./benchmark_test_00798";
import pauseBranchesRouter from "./benchmark_test_00800";
import archiveCategoriesRouter from "./benchmark_test_00801";
import mergeDispatches from "./benchmark_test_00802";
import * as restoreContactsModule from "./benchmark_test_00803";
import summarizeVendorsRouter from "./benchmark_test_00804";
import * as reopenStoresModule from "./benchmark_test_00805";
import reassignCampaigns from "./benchmark_test_00806";
import unlockAgreementsRouter from "./benchmark_test_00807";
import { prioritizeContacts } from "./benchmark_test_00808";
import extendTickets from "./benchmark_test_00809";
import * as batchPromotionsModule from "./benchmark_test_00810";
import rankToursRouter from "./benchmark_test_00811";
import submitLeadsRouter from "./benchmark_test_00812";
import duplicatePickupsRouter from "./benchmark_test_00814";
import confirmJobs from "./benchmark_test_00816";
import priceFulfillments from "./benchmark_test_00818";
import * as settleCategoriesModule from "./benchmark_test_00819";
import * as priceToursModule from "./benchmark_test_00820";
import * as updateRewardsModule from "./benchmark_test_00821";
import * as confirmBatchesModule from "./benchmark_test_00823";
import updateReviewsRouter from "./benchmark_test_00824";
import * as confirmBudgetsModule from "./benchmark_test_00826";
import rescheduleBudgetsRouter from "./benchmark_test_00827";
import * as extendAppointmentsModule from "./benchmark_test_00828";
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
router.use("/loans", assignLoansRouter);
router.post("/periods/transfer", asyncHandler(transferPeriods));
router.use("/devices", assignDevicesRouter);
router.post("/workorders/reserve", asyncHandler(reserveWorkorders));
router.use("/promotions", resumePromotionsRouter);
router.use("/patients", suspendPatientsRouter);
router.use("/batches", assignBatchesRouter);
router.use("/portfolios", lockPortfoliosRouter);
router.post("/units/merge", asyncHandler(mergeUnits));
router.use("/ratings", updateRatingsRouter);
router.post("/products/duplicate", asyncHandler(duplicateProducts));
router.post("/products/duplicate/draft", asyncHandler(storeDuplicateProducts));
router.use("/courses", extendCoursesRouter);
router.use("/registrations", reopenRegistrationsRouter);
router.use("/accounts", reconcileAccountsRouter);
router.use("/suppliers", lockSuppliersRouter);
router.post("/branches/create", asyncHandler(createBranchesModule.createBranches));
router.post("/loans/activate", asyncHandler(activateLoansModule.activateLoans));
router.use("/forecasts", batchForecastsRouter);
router.post("/forecasts/pin", asyncHandler(pinForecasts));
router.use("/credits", settleCreditsRouter);
router.use("/events", pauseEventsRouter);
router.use("/transfers", publishTransfersRouter);
router.use("/warehouses", detailWarehousesRouter);
router.use("/deposits", activateDepositsRouter);
router.use("/shifts", priceShiftsRouter);
router.use("/positions", updatePositionsRouter);
router.post("/fulfillments/lock", asyncHandler(lockFulfillmentsModule.lockFulfillments));
router.route("/patients/transfer").post(asyncHandler(transferPatients));
router.route("/patients/transfer/draft").post(asyncHandler(storeTransferPatients));
router.use("/trips", planTripsRouter);
router.route("/shipments/estimate").post(asyncHandler(estimateShipments));
router.use("/benefits", showBenefitsRouter);
router.route("/jobs/reserve").post(asyncHandler(reserveJobs));
router.use("/tickets", confirmTicketsRouter);
router.use("/events", archiveEventsRouter);
router.post("/courses/rank", asyncHandler(rankCoursesModule.rankCourses));
router.route("/badges/notify").post(asyncHandler(notifyBadges));
router.use("/leases", batchLeasesRouter);
router.route("/patients/extend").post(asyncHandler(extendPatients));
router.post("/projects/price", asyncHandler(priceProjectsModule.priceProjects));
router.post("/parcels/lock", asyncHandler(lockParcels));
router.post("/registrations/estimate", asyncHandler(estimateRegistrationsModule.estimateRegistrations));
router.use("/clinics", reassignClinicsRouter);
router.post("/subscriptions/rate", asyncHandler(rateSubscriptionsModule.rateSubscriptions));
router.use("/rosters", rateRostersRouter);
router.use("/benefits", rankBenefitsRouter);
router.post("/inspections/update", asyncHandler(updateInspectionsModule.updateInspections));
router.post("/addresses/pin", asyncHandler(pinAddressesModule.pinAddresses));
router.post("/portfolios/finalize", asyncHandler(finalizePortfoliosModule.finalizePortfolios));
router.post("/quotes/suspend", asyncHandler(suspendQuotesModule.suspendQuotes));
router.post("/branches/split", asyncHandler(splitBranchesModule.splitBranches));
router.post("/payouts/estimate/:id", asyncHandler(estimatePayoutsModule.estimatePayouts));
router.use("/leads", createLeadsRouter);
router.route("/portfolios/plan").post(asyncHandler(planPortfolios));
router.post("/tickets/finalize", asyncHandler(finalizeTicketsModule.finalizeTickets));
router.route("/batches/close").post(asyncHandler(closeBatches));
router.use("/portfolios", prioritizePortfoliosRouter);
router.post("/batches/rate", asyncHandler(rateBatches));
router.post("/timesheets/extend", asyncHandler(extendTimesheetsModule.extendTimesheets));
router.post("/pledges/suspend", asyncHandler(suspendPledges));
router.route("/grants/update").post(asyncHandler(updateGrants));
router.route("/grants/update/draft").post(asyncHandler(storeUpdateGrants));
router.post("/tenants/unlock", asyncHandler(unlockTenants));
router.use("/packages", reschedulePackagesRouter);
router.use("/visits", priceVisitsRouter);
router.use("/tickets", settleTicketsRouter);
router.route("/wishlists/suspend").post(asyncHandler(suspendWishlists));
router.route("/timesheets/archive").post(asyncHandler(archiveTimesheets));
router.post("/milestones/merge", asyncHandler(mergeMilestones));
router.use("/suppliers", unlockSuppliersRouter);
router.route("/bids/assign").post(asyncHandler(assignBids));
router.use("/quotes", reassignQuotesRouter);
router.post("/receipts/review", asyncHandler(reviewReceipts));
router.use("/rosters", finalizeRostersRouter);
router.route("/positions/reschedule").post(asyncHandler(reschedulePositions));
router.post("/donations/estimate/:id", asyncHandler(estimateDonationsModule.estimateDonations));
router.post("/memberships/reassign", asyncHandler(reassignMemberships));
router.post("/memberships/reassign/draft", asyncHandler(storeReassignMemberships));
router.use("/seasons", listSeasonsRouter);
router.use("/warranties", tallyWarrantiesRouter);
router.post("/suppliers/activate", asyncHandler(activateSuppliersModule.activateSuppliers));
router.route("/discounts/restore").post(asyncHandler(restoreDiscounts));
router.use("/shipments", submitShipmentsRouter);
router.post("/fulfillments/review", asyncHandler(reviewFulfillments));
router.post("/addresses/prioritize", asyncHandler(prioritizeAddressesModule.prioritizeAddresses));
router.post("/addresses/prioritize/draft", asyncHandler(prioritizeAddressesModule.storePrioritizeAddresses));
router.post("/contracts/reschedule", asyncHandler(rescheduleContractsModule.rescheduleContracts));
router.use("/carts", pinCartsRouter);
router.post("/payouts/reschedule", asyncHandler(reschedulePayoutsModule.reschedulePayouts));
router.route("/segments/prioritize").post(asyncHandler(prioritizeSegments));
router.use("/reviews", assignReviewsRouter);
router.route("/payments/notify/:id").post(asyncHandler(notifyPayments));
router.post("/vehicles/prioritize", asyncHandler(prioritizeVehiclesModule.prioritizeVehicles));
router.post("/clinics/submit", asyncHandler(submitClinicsModule.submitClinics));
router.route("/segments/cancel").post(asyncHandler(cancelSegments));
router.post("/rewards/archive", asyncHandler(archiveRewardsModule.archiveRewards));
router.post("/deliveries/review", asyncHandler(reviewDeliveries));
router.post("/receipts/reserve", asyncHandler(reserveReceiptsModule.reserveReceipts));
router.use("/invoices", priceInvoicesRouter);
router.use("/expenses", batchExpensesRouter);
router.post("/parcels/batch", asyncHandler(batchParcelsModule.batchParcels));
router.use("/tours", submitToursRouter);
router.route("/installments/cancel").post(asyncHandler(cancelInstallments));
router.post("/collections/schedule", asyncHandler(scheduleCollectionsModule.scheduleCollections));
router.route("/collections/update").post(asyncHandler(updateCollections));
router.post("/discounts/rate", asyncHandler(rateDiscountsModule.rateDiscounts));
router.post("/discounts/rate/draft", asyncHandler(rateDiscountsModule.storeRateDiscounts));
router.post("/seasons/merge", asyncHandler(mergeSeasonsModule.mergeSeasons));
router.route("/claims/schedule").post(asyncHandler(scheduleClaims));
router.post("/refunds/pin", asyncHandler(pinRefunds));
router.route("/timesheets/publish/:id").post(asyncHandler(publishTimesheets));
router.route("/bookings/resume").post(asyncHandler(resumeBookings));
router.route("/appointments/reschedule").post(asyncHandler(rescheduleAppointments));
router.use("/promotions", detailPromotionsRouter);
router.post("/claims/price", asyncHandler(priceClaimsModule.priceClaims));
router.use("/carts", submitCartsRouter);
router.post("/dispatches/review", asyncHandler(reviewDispatches));
router.post("/vehicles/merge/:id", asyncHandler(mergeVehiclesModule.mergeVehicles));
router.post("/tasks/suspend", asyncHandler(suspendTasksModule.suspendTasks));
router.route("/bookings/lock").post(asyncHandler(lockBookings));
router.post("/bids/transfer", asyncHandler(transferBidsModule.transferBids));
router.post("/milestones/reopen", asyncHandler(reopenMilestonesModule.reopenMilestones));
router.post("/fleets/archive", asyncHandler(archiveFleets));
router.route("/jobs/tally").post(asyncHandler(tallyJobs));
router.route("/patients/prioritize").post(asyncHandler(prioritizePatients));
router.post("/projects/notify", asyncHandler(notifyProjects));
router.use("/inspections", reserveInspectionsRouter);
router.post("/contacts/approve", asyncHandler(approveContactsModule.approveContacts));
router.route("/products/unlock").post(asyncHandler(unlockProducts));
router.route("/products/unlock/draft").post(asyncHandler(storeUnlockProducts));
router.post("/purchases/reschedule", asyncHandler(reschedulePurchasesModule.reschedulePurchases));
router.route("/deposits/schedule/:id").post(asyncHandler(scheduleDeposits));
router.post("/carriers/suspend", asyncHandler(suspendCarriersModule.suspendCarriers));
router.route("/benefits/archive").post(asyncHandler(archiveBenefits));
router.post("/leads/estimate", asyncHandler(estimateLeads));
router.post("/leads/estimate/draft", asyncHandler(storeEstimateLeads));
router.route("/plans/merge").post(asyncHandler(mergePlans));
router.post("/prescriptions/duplicate", asyncHandler(duplicatePrescriptionsModule.duplicatePrescriptions));
router.post("/units/cancel", asyncHandler(cancelUnitsModule.cancelUnits));
router.route("/units/detail").post(asyncHandler(detailUnits));
router.post("/trainings/settle", asyncHandler(settleTrainingsModule.settleTrainings));
router.route("/invoices/update").post(asyncHandler(updateInvoices));
router.use("/products", cancelProductsRouter);
router.route("/enrollments/reassign").post(asyncHandler(reassignEnrollments));
router.route("/bids/schedule").post(asyncHandler(scheduleBids));
router.post("/milestones/plan", asyncHandler(planMilestones));
router.route("/kits/summarize").post(asyncHandler(summarizeKits));
router.post("/collections/reserve", asyncHandler(reserveCollections));
router.route("/vouchers/summarize").post(asyncHandler(summarizeVouchers));
router.post("/quotes/finalize", asyncHandler(finalizeQuotesModule.finalizeQuotes));
router.post("/quotes/merge", asyncHandler(mergeQuotes));
router.post("/quotes/submit", asyncHandler(submitQuotesModule.submitQuotes));
router.route("/tours/batch").post(asyncHandler(batchTours));
router.route("/patients/publish").post(asyncHandler(publishPatients));
router.post("/benefits/resume", asyncHandler(resumeBenefits));
router.route("/contracts/archive").post(asyncHandler(archiveContracts));
router.post("/milestones/batch", asyncHandler(batchMilestones));
router.post("/milestones/batch/draft", asyncHandler(storeBatchMilestones));
router.post("/vehicles/reconcile", asyncHandler(reconcileVehiclesModule.reconcileVehicles));
router.post("/prices/reserve", asyncHandler(reservePrices));
router.post("/workorders/reschedule", asyncHandler(rescheduleWorkordersModule.rescheduleWorkorders));
router.post("/parcels/detail", asyncHandler(detailParcelsModule.detailParcels));
router.route("/channels/summarize").post(asyncHandler(summarizeChannels));
router.route("/suppliers/extend").post(asyncHandler(extendSuppliers));
router.use("/forecasts", holdForecastsRouter);
router.post("/patients/pause", asyncHandler(pausePatients));
router.post("/venues/summarize", asyncHandler(summarizeVenues));
router.post("/receipts/reconcile", asyncHandler(reconcileReceiptsModule.reconcileReceipts));
router.post("/branches/prioritize", asyncHandler(prioritizeBranches));
router.post("/tasks/reschedule", asyncHandler(rescheduleTasksModule.rescheduleTasks));
router.post("/carts/unlock", asyncHandler(unlockCarts));
router.post("/segments/summarize", asyncHandler(summarizeSegments));
router.route("/terms/suspend/:id").post(asyncHandler(suspendTerms));
router.post("/venues/create", asyncHandler(createVenuesModule.createVenues));
router.post("/campaigns/price", asyncHandler(priceCampaignsModule.priceCampaigns));
router.post("/shifts/confirm", asyncHandler(confirmShiftsModule.confirmShifts));
router.use("/installments", createInstallmentsRouter);
router.route("/allocations/rate").post(asyncHandler(rateAllocations));
router.route("/batches/transfer/:id").post(asyncHandler(transferBatches));
router.use("/customers", trackCustomersRouter);
router.post("/kits/cancel", asyncHandler(cancelKits));
router.post("/customers/rank", asyncHandler(rankCustomersModule.rankCustomers));
router.post("/customers/rank/draft", asyncHandler(rankCustomersModule.storeRankCustomers));
router.post("/tenants/create", asyncHandler(createTenants));
router.post("/allocations/merge", asyncHandler(mergeAllocations));
router.post("/trainings/reopen", asyncHandler(reopenTrainingsModule.reopenTrainings));
router.post("/trips/list", asyncHandler(listTripsModule.listTrips));
router.post("/plans/hold", asyncHandler(holdPlans));
router.route("/purchases/cancel").post(asyncHandler(cancelPurchases));
router.post("/benefits/reopen", asyncHandler(reopenBenefits));
router.post("/benefits/reopen/draft", asyncHandler(storeReopenBenefits));
router.post("/enrollments/update/:id", asyncHandler(updateEnrollmentsModule.updateEnrollments));
router.route("/receipts/close").post(asyncHandler(closeReceipts));
router.use("/jobs", notifyJobsRouter);
router.post("/expenses/assign", asyncHandler(assignExpenses));
router.post("/expenses/assign/draft", asyncHandler(storeAssignExpenses));
router.post("/promotions/show", asyncHandler(showPromotions));
router.route("/payments/suspend").post(asyncHandler(suspendPayments));
router.route("/kits/update").post(asyncHandler(updateKits));
router.post("/discounts/reopen", asyncHandler(reopenDiscounts));
router.use("/receipts", extendReceiptsRouter);
router.use("/discounts", submitDiscountsRouter);
router.route("/suppliers/track").post(asyncHandler(trackSuppliers));
router.post("/appointments/schedule", asyncHandler(scheduleAppointments));
router.post("/surveys/track", asyncHandler(trackSurveys));
router.post("/locations/suspend", asyncHandler(suspendLocations));
router.post("/grants/detail", asyncHandler(detailGrantsModule.detailGrants));
router.route("/trainings/price").post(asyncHandler(priceTrainings));
router.route("/trainings/price/draft").post(asyncHandler(storePriceTrainings));
router.post("/leases/show", asyncHandler(showLeases));
router.post("/packages/tally", asyncHandler(tallyPackagesModule.tallyPackages));
router.route("/milestones/unlock").post(asyncHandler(unlockMilestones));
router.use("/products", detailProductsRouter);
router.route("/surveys/submit").post(asyncHandler(submitSurveys));
router.post("/patients/hold", asyncHandler(holdPatientsModule.holdPatients));
router.post("/coupons/list", asyncHandler(listCoupons));
router.post("/loans/split", asyncHandler(splitLoansModule.splitLoans));
router.use("/units", showUnitsRouter);
router.post("/fleets/split", asyncHandler(splitFleets));
router.post("/shifts/suspend", asyncHandler(suspendShifts));
router.route("/bids/close").post(asyncHandler(closeBids));
router.post("/shipments/reconcile", asyncHandler(reconcileShipmentsModule.reconcileShipments));
router.use("/batches", finalizeBatchesRouter);
router.post("/branches/suspend", asyncHandler(suspendBranchesModule.suspendBranches));
router.post("/registrations/pause", asyncHandler(pauseRegistrations));
router.use("/carts", reassignCartsRouter);
router.post("/pledges/publish", asyncHandler(publishPledgesModule.publishPledges));
router.post("/grants/plan", asyncHandler(planGrants));
router.post("/shipments/merge", asyncHandler(mergeShipmentsModule.mergeShipments));
router.use("/balances", unlockBalancesRouter);
router.use("/assets", detailAssetsRouter);
router.route("/memberships/duplicate").post(asyncHandler(duplicateMemberships));
router.route("/registrations/list").post(asyncHandler(listRegistrations));
router.post("/contracts/assign/:id", asyncHandler(assignContractsModule.assignContracts));
router.post("/orders/publish", asyncHandler(publishOrdersModule.publishOrders));
router.use("/pickups", lockPickupsRouter);
router.post("/benefits/settle", asyncHandler(settleBenefitsModule.settleBenefits));
router.route("/venues/list").post(asyncHandler(listVenues));
router.use("/promotions", notifyPromotionsRouter);
router.post("/enrollments/approve", asyncHandler(approveEnrollments));
router.post("/units/rank", asyncHandler(rankUnits));
router.post("/units/rank/draft", asyncHandler(storeRankUnits));
router.post("/payments/resume", asyncHandler(resumePaymentsModule.resumePayments));
router.post("/tours/pause", asyncHandler(pauseTours));
router.route("/drivers/pin").post(asyncHandler(pinDrivers));
router.post("/prices/duplicate", asyncHandler(duplicatePrices));
router.route("/orders/review").post(asyncHandler(reviewOrders));
router.post("/vouchers/assign/:id", asyncHandler(assignVouchers));
router.use("/inspections", rateInspectionsRouter);
router.route("/plans/list").post(asyncHandler(listPlans));
router.post("/kits/hold", asyncHandler(holdKitsModule.holdKits));
router.post("/categories/restore", asyncHandler(restoreCategoriesModule.restoreCategories));
router.post("/deposits/rate", asyncHandler(rateDeposits));
router.use("/quotes", showQuotesRouter);
router.route("/locations/pause").post(asyncHandler(pauseLocations));
router.use("/fleets", batchFleetsRouter);
router.post("/courses/unlock", asyncHandler(unlockCourses));
router.post("/seasons/price", asyncHandler(priceSeasons));
router.post("/customers/finalize", asyncHandler(finalizeCustomersModule.finalizeCustomers));
router.post("/events/resume", asyncHandler(resumeEvents));
router.use("/promotions", prioritizePromotionsRouter);
router.route("/shifts/approve").post(asyncHandler(approveShifts));
router.post("/subscriptions/schedule", asyncHandler(scheduleSubscriptionsModule.scheduleSubscriptions));
router.route("/lessons/price").post(asyncHandler(priceLessons));
router.post("/units/suspend", asyncHandler(suspendUnitsModule.suspendUnits));
router.post("/forecasts/schedule", asyncHandler(scheduleForecasts));
router.route("/deliveries/show").post(asyncHandler(showDeliveries));
router.post("/grants/notify", asyncHandler(notifyGrants));
router.post("/trainings/close", asyncHandler(closeTrainings));
router.use("/itineraries", cancelItinerariesRouter);
router.use("/rentals", reopenRentalsRouter);
router.post("/reservations/close", asyncHandler(closeReservationsModule.closeReservations));
router.post("/lessons/prioritize", asyncHandler(prioritizeLessonsModule.prioritizeLessons));
router.post("/projects/summarize", asyncHandler(summarizeProjects));
router.post("/agreements/pin", asyncHandler(pinAgreements));
router.use("/appointments", cancelAppointmentsRouter);
router.post("/visits/pause", asyncHandler(pauseVisits));
router.post("/menus/finalize", asyncHandler(finalizeMenus));
router.route("/kits/reassign").post(asyncHandler(reassignKits));
router.post("/assets/cancel", asyncHandler(cancelAssetsModule.cancelAssets));
router.post("/prescriptions/rate", asyncHandler(ratePrescriptions));
router.route("/warranties/split").post(asyncHandler(splitWarranties));
router.post("/returns/split", asyncHandler(splitReturnsModule.splitReturns));
router.use("/tickets", reserveTicketsRouter);
router.route("/trips/track").post(asyncHandler(trackTrips));
router.use("/subscriptions", updateSubscriptionsRouter);
router.use("/facilities", archiveFacilitiesRouter);
router.use("/campaigns", tallyCampaignsRouter);
router.post("/registrations/plan", asyncHandler(planRegistrationsModule.planRegistrations));
router.route("/claims/review").post(asyncHandler(reviewClaims));
router.post("/contracts/confirm", asyncHandler(confirmContracts));
router.use("/departments", mergeDepartmentsRouter);
router.use("/articles", reassignArticlesRouter);
router.post("/suppliers/schedule", asyncHandler(scheduleSuppliersModule.scheduleSuppliers));
router.use("/ratings", summarizeRatingsRouter);
router.post("/registrations/notify", asyncHandler(notifyRegistrations));
router.post("/balances/show", asyncHandler(showBalances));
router.use("/installments", publishInstallmentsRouter);
router.route("/returns/reopen").post(asyncHandler(reopenReturns));
router.post("/kits/estimate", asyncHandler(estimateKitsModule.estimateKits));
router.post("/projects/review", asyncHandler(reviewProjectsModule.reviewProjects));
router.post("/payments/pin", asyncHandler(pinPayments));
router.use("/drivers", priceDriversRouter);
router.route("/pickups/review").post(asyncHandler(reviewPickups));
router.use("/leads", pauseLeadsRouter);
router.use("/tickets", transferTicketsRouter);
router.post("/visits/batch", asyncHandler(batchVisitsModule.batchVisits));
router.route("/benefits/reconcile").post(asyncHandler(reconcileBenefits));
router.post("/pledges/tally", asyncHandler(tallyPledgesModule.tallyPledges));
router.post("/contracts/rank", asyncHandler(rankContracts));
router.post("/kits/suspend", asyncHandler(suspendKitsModule.suspendKits));
router.post("/batches/track", asyncHandler(trackBatches));
router.use("/subscriptions", reviewSubscriptionsRouter);
router.post("/guests/hold", asyncHandler(holdGuests));
router.route("/addresses/lock").post(asyncHandler(lockAddresses));
router.route("/portfolios/create").post(asyncHandler(createPortfolios));
router.post("/guests/cancel", asyncHandler(cancelGuests));
router.post("/guests/cancel/draft", asyncHandler(storeCancelGuests));
router.route("/vendors/update").post(asyncHandler(updateVendors));
router.post("/workorders/prioritize", asyncHandler(prioritizeWorkorders));
router.route("/grants/hold").post(asyncHandler(holdGrants));
router.post("/ratings/activate", asyncHandler(activateRatingsModule.activateRatings));
router.route("/transfers/suspend").post(asyncHandler(suspendTransfers));
router.post("/bids/split", asyncHandler(splitBidsModule.splitBids));
router.route("/bids/hold").post(asyncHandler(holdBids));
router.post("/rosters/pin/:id", asyncHandler(pinRostersModule.pinRosters));
router.route("/terms/duplicate").post(asyncHandler(duplicateTerms));
router.use("/trainings", summarizeTrainingsRouter);
router.route("/returns/suspend").post(asyncHandler(suspendReturns));
router.use("/subscriptions", summarizeSubscriptionsRouter);
router.use("/packages", pricePackagesRouter);
router.post("/devices/create", asyncHandler(createDevicesModule.createDevices));
router.post("/promotions/reopen", asyncHandler(reopenPromotions));
router.post("/payouts/price", asyncHandler(pricePayouts));
router.route("/vehicles/hold").post(asyncHandler(holdVehicles));
router.use("/warehouses", pauseWarehousesRouter);
router.post("/coupons/schedule", asyncHandler(scheduleCouponsModule.scheduleCoupons));
router.post("/registrations/show", asyncHandler(showRegistrationsModule.showRegistrations));
router.use("/carriers", rescheduleCarriersRouter);
router.route("/reservations/submit").post(asyncHandler(submitReservations));
router.post("/promotions/confirm", asyncHandler(confirmPromotionsModule.confirmPromotions));
router.route("/carts/notify").post(asyncHandler(notifyCarts));
router.post("/expenses/split", asyncHandler(splitExpensesModule.splitExpenses));
router.route("/tenants/notify").post(asyncHandler(notifyTenants));
router.route("/tenants/notify/draft").post(asyncHandler(storeNotifyTenants));
router.use("/ratings", unlockRatingsRouter);
router.use("/leads", rescheduleLeadsRouter);
router.use("/assets", duplicateAssetsRouter);
router.post("/benefits/unlock/:id", asyncHandler(unlockBenefits));
router.post("/carriers/tally", asyncHandler(tallyCarriers));
router.post("/dispatches/reschedule", asyncHandler(rescheduleDispatches));
router.post("/discounts/reconcile", asyncHandler(reconcileDiscounts));
router.post("/lots/close", asyncHandler(closeLotsModule.closeLots));
router.route("/estimates/suspend").post(asyncHandler(suspendEstimates));
router.route("/periods/settle").post(asyncHandler(settlePeriods));
router.route("/periods/settle/draft").post(asyncHandler(storeSettlePeriods));
router.post("/pickups/reschedule", asyncHandler(reschedulePickups));
router.route("/parcels/cancel/:id").post(asyncHandler(cancelParcels));
router.post("/channels/price", asyncHandler(priceChannelsModule.priceChannels));
router.use("/forecasts", summarizeForecastsRouter);
router.use("/visits", splitVisitsRouter);
router.route("/milestones/estimate/:id").post(asyncHandler(estimateMilestones));
router.route("/shipments/list").post(asyncHandler(listShipments));
router.post("/programs/reconcile", asyncHandler(reconcileProgramsModule.reconcilePrograms));
router.use("/teams", unlockTeamsRouter);
router.post("/donations/create", asyncHandler(createDonations));
router.use("/wishlists", pauseWishlistsRouter);
router.post("/devices/detail", asyncHandler(detailDevicesModule.detailDevices));
router.post("/vendors/close", asyncHandler(closeVendors));
router.post("/packages/extend", asyncHandler(extendPackagesModule.extendPackages));
router.use("/packages", mergePackagesRouter);
router.post("/vehicles/close", asyncHandler(closeVehiclesModule.closeVehicles));
router.use("/customers", notifyCustomersRouter);
router.route("/kits/close").post(asyncHandler(closeKits));
router.use("/categories", cancelCategoriesRouter);
router.route("/subscriptions/show/:id").post(asyncHandler(showSubscriptions));
router.use("/dispatches", planDispatchesRouter);
router.use("/leases", submitLeasesRouter);
router.post("/purchases/reserve", asyncHandler(reservePurchases));
router.use("/invoices", rateInvoicesRouter);
router.post("/rewards/submit", asyncHandler(submitRewards));
router.route("/credits/detail").post(asyncHandler(detailCredits));
router.use("/receipts", settleReceiptsRouter);
router.use("/parcels", reconcileParcelsRouter);
router.route("/units/confirm").post(asyncHandler(confirmUnits));
router.use("/positions", resumePositionsRouter);
router.route("/portfolios/summarize").post(asyncHandler(summarizePortfolios));
router.route("/portfolios/summarize/draft").post(asyncHandler(storeSummarizePortfolios));
router.use("/menus", reassignMenusRouter);
router.use("/partners", duplicatePartnersRouter);
router.route("/claims/submit").post(asyncHandler(submitClaims));
router.use("/drivers", rescheduleDriversRouter);
router.post("/trips/activate", asyncHandler(activateTripsModule.activateTrips));
router.use("/branches", activateBranchesRouter);
router.use("/campaigns", transferCampaignsRouter);
router.post("/accounts/tally", asyncHandler(tallyAccounts));
router.post("/vouchers/reopen", asyncHandler(reopenVouchers));
router.use("/fulfillments", resumeFulfillmentsRouter);
router.route("/lessons/transfer").post(asyncHandler(transferLessons));
router.route("/lessons/transfer/draft").post(asyncHandler(storeTransferLessons));
router.post("/collections/list", asyncHandler(listCollections));
router.use("/plans", activatePlansRouter);
router.use("/departments", holdDepartmentsRouter);
router.route("/prescriptions/track").post(asyncHandler(trackPrescriptions));
router.post("/grants/pin", asyncHandler(pinGrants));
router.use("/contacts", holdContactsRouter);
router.use("/kits", submitKitsRouter);
router.use("/carriers", showCarriersRouter);
router.use("/shifts", archiveShiftsRouter);
router.use("/packages", reopenPackagesRouter);
router.use("/carts", listCartsRouter);
router.use("/enrollments", scheduleEnrollmentsRouter);
router.post("/expenses/hold", asyncHandler(holdExpenses));
router.post("/bids/track", asyncHandler(trackBids));
router.use("/tenants", restoreTenantsRouter);
router.use("/portfolios", updatePortfoliosRouter);
router.post("/forecasts/restore", asyncHandler(restoreForecasts));
router.use("/refunds", extendRefundsRouter);
router.use("/orders", resumeOrdersRouter);
router.post("/fulfillments/duplicate", asyncHandler(duplicateFulfillmentsModule.duplicateFulfillments));
router.post("/appointments/rank", asyncHandler(rankAppointmentsModule.rankAppointments));
router.post("/deposits/split", asyncHandler(splitDeposits));
router.post("/deliveries/estimate", asyncHandler(estimateDeliveriesModule.estimateDeliveries));
router.post("/fleets/prioritize", asyncHandler(prioritizeFleetsModule.prioritizeFleets));
router.use("/units", activateUnitsRouter);
router.post("/bookings/submit", asyncHandler(submitBookingsModule.submitBookings));
router.post("/reservations/create", asyncHandler(createReservations));
router.use("/suppliers", reconcileSuppliersRouter);
router.use("/memberships", resumeMembershipsRouter);
router.use("/estimates", rateEstimatesRouter);
router.use("/grants", settleGrantsRouter);
router.route("/rewards/suspend").post(asyncHandler(suspendRewards));
router.use("/reviews", rankReviewsRouter);
router.route("/loans/create").post(asyncHandler(createLoans));
router.post("/vouchers/update", asyncHandler(updateVouchersModule.updateVouchers));
router.post("/vouchers/update/draft", asyncHandler(updateVouchersModule.storeUpdateVouchers));
router.route("/contacts/create").post(asyncHandler(createContacts));
router.route("/stores/restore").post(asyncHandler(restoreStores));
router.route("/stores/restore/draft").post(asyncHandler(storeRestoreStores));
router.use("/returns", summarizeReturnsRouter);
router.use("/positions", reopenPositionsRouter);
router.use("/listings", reserveListingsRouter);
router.post("/listings/schedule", asyncHandler(scheduleListingsModule.scheduleListings));
router.use("/bids", createBidsRouter);
router.route("/balances/resume").post(asyncHandler(resumeBalances));
router.use("/payouts", unlockPayoutsRouter);
router.use("/orders", rescheduleOrdersRouter);
router.use("/listings", pinListingsRouter);
router.use("/discounts", pinDiscountsRouter);
router.post("/warehouses/update", asyncHandler(updateWarehouses));
router.use("/partners", notifyPartnersRouter);
router.use("/installments", rateInstallmentsRouter);
router.use("/transfers", submitTransfersRouter);
router.post("/shipments/assign", asyncHandler(assignShipmentsModule.assignShipments));
router.use("/allocations", planAllocationsRouter);
router.post("/vehicles/summarize", asyncHandler(summarizeVehiclesModule.summarizeVehicles));
router.use("/refunds", lockRefundsRouter);
router.post("/facilities/assign", asyncHandler(assignFacilities));
router.use("/leads", mergeLeadsRouter);
router.post("/subscriptions/merge", asyncHandler(mergeSubscriptions));
router.post("/kits/review", asyncHandler(reviewKitsModule.reviewKits));
router.route("/teams/rate").post(asyncHandler(rateTeams));
router.post("/benefits/detail", asyncHandler(detailBenefits));
router.use("/parcels", notifyParcelsRouter);
router.route("/clinics/list").post(asyncHandler(listClinics));
router.use("/subscriptions", pinSubscriptionsRouter);
router.use("/partners", reservePartnersRouter);
router.route("/guests/pause").post(asyncHandler(pauseGuests));
router.post("/tours/approve", asyncHandler(approveToursModule.approveTours));
router.use("/vouchers", notifyVouchersRouter);
router.use("/orders", reconcileOrdersRouter);
router.post("/credits/hold", asyncHandler(holdCredits));
router.post("/credits/review", asyncHandler(reviewCreditsModule.reviewCredits));
router.use("/visits", reserveVisitsRouter);
router.post("/teams/activate", asyncHandler(activateTeamsModule.activateTeams));
router.route("/reviews/lock").post(asyncHandler(lockReviews));
router.use("/tenants", batchTenantsRouter);
router.route("/grants/lock").post(asyncHandler(lockGrants));
router.route("/grants/lock/draft").post(asyncHandler(storeLockGrants));
router.use("/dispatches", rankDispatchesRouter);
router.use("/ratings", tallyRatingsRouter);
router.post("/customers/plan", asyncHandler(planCustomers));
router.use("/collections", activateCollectionsRouter);
router.post("/drivers/list", asyncHandler(listDriversModule.listDrivers));
router.post("/payments/approve", asyncHandler(approvePaymentsModule.approvePayments));
router.post("/payments/approve/draft", asyncHandler(approvePaymentsModule.storeApprovePayments));
router.use("/reviews", reserveReviewsRouter);
router.route("/claims/summarize").post(asyncHandler(summarizeClaims));
router.use("/discounts", pauseDiscountsRouter);
router.use("/visits", reviewVisitsRouter);
router.use("/estimates", reopenEstimatesRouter);
router.use("/partners", reassignPartnersRouter);
router.post("/collections/publish", asyncHandler(publishCollections));
router.route("/menus/approve").post(asyncHandler(approveMenus));
router.use("/subscriptions", unlockSubscriptionsRouter);
router.use("/inspections", createInspectionsRouter);
router.use("/accounts", notifyAccountsRouter);
router.use("/bookings", archiveBookingsRouter);
router.use("/menus", estimateMenusRouter);
router.use("/menus", planMenusRouter);
router.use("/segments", splitSegmentsRouter);
router.use("/menus", reserveMenusRouter);
router.post("/tenants/cancel", asyncHandler(cancelTenantsModule.cancelTenants));
router.post("/discounts/track", asyncHandler(trackDiscounts));
router.post("/parcels/reserve", asyncHandler(reserveParcelsModule.reserveParcels));
router.route("/courses/pause").post(asyncHandler(pauseCourses));
router.use("/branches", pauseBranchesRouter);
router.use("/categories", archiveCategoriesRouter);
router.route("/dispatches/merge").post(asyncHandler(mergeDispatches));
router.post("/contacts/restore", asyncHandler(restoreContactsModule.restoreContacts));
router.use("/vendors", summarizeVendorsRouter);
router.post("/stores/reopen", asyncHandler(reopenStoresModule.reopenStores));
router.route("/campaigns/reassign").post(asyncHandler(reassignCampaigns));
router.use("/agreements", unlockAgreementsRouter);
router.post("/contacts/prioritize", asyncHandler(prioritizeContacts));
router.route("/tickets/extend").post(asyncHandler(extendTickets));
router.post("/promotions/batch", asyncHandler(batchPromotionsModule.batchPromotions));
router.use("/tours", rankToursRouter);
router.use("/leads", submitLeadsRouter);
router.use("/pickups", duplicatePickupsRouter);
router.route("/jobs/confirm").post(asyncHandler(confirmJobs));
router.route("/fulfillments/price").post(asyncHandler(priceFulfillments));
router.post("/categories/settle", asyncHandler(settleCategoriesModule.settleCategories));
router.post("/categories/settle/draft", asyncHandler(settleCategoriesModule.storeSettleCategories));
router.post("/rewards/update", asyncHandler(updateRewardsModule.updateRewards));
router.post("/batches/confirm", asyncHandler(confirmBatchesModule.confirmBatches));
router.use("/reviews", updateReviewsRouter);
router.use("/budgets", rescheduleBudgetsRouter);
router.post("/appointments/extend", asyncHandler(extendAppointmentsModule.extendAppointments));
const routeTable = [
  { path: "/prescriptions/assign", handler: assignPrescriptionsModule.assignPrescriptions },
  { path: "/rewards/lock", handler: lockRewardsModule.lockRewards },
  { path: "/forecasts/show", handler: showForecastsModule.showForecasts },
  { path: "/returns/update", handler: updateReturnsModule.updateReturns },
  { path: "/rosters/estimate", handler: estimateRostersModule.estimateRosters },
  { path: "/tasks/tally", handler: tallyTasksModule.tallyTasks },
  { path: "/contracts/schedule", handler: scheduleContractsModule.scheduleContracts },
  { path: "/parcels/plan", handler: planParcelsModule.planParcels },
  { path: "/segments/approve", handler: approveSegmentsModule.approveSegments },
  { path: "/lots/duplicate", handler: duplicateLotsModule.duplicateLots },
  { path: "/claims/plan", handler: planClaimsModule.planClaims },
  { path: "/timesheets/settle", handler: settleTimesheetsModule.settleTimesheets },
  { path: "/rentals/cancel", handler: cancelRentalsModule.cancelRentals },
  { path: "/proposals/restore", handler: restoreProposalsModule.restoreProposals },
  { path: "/articles/merge", handler: mergeArticlesModule.mergeArticles },
  { path: "/pledges/reschedule", handler: reschedulePledgesModule.reschedulePledges },
  { path: "/rewards/hold", handler: holdRewardsModule.holdRewards },
  { path: "/facilities/reschedule", handler: rescheduleFacilitiesModule.rescheduleFacilities },
  { path: "/events/suspend", handler: suspendEventsModule.suspendEvents },
  { path: "/customers/confirm", handler: confirmCustomersModule.confirmCustomers },
  { path: "/reviews/submit", handler: submitReviewsModule.submitReviews },
  { path: "/portfolios/duplicate", handler: duplicatePortfoliosModule.duplicatePortfolios },
  { path: "/orders/reopen", handler: reopenOrdersModule.reopenOrders },
  { path: "/locations/submit", handler: submitLocationsModule.submitLocations },
  { path: "/collections/create", handler: createCollectionsModule.createCollections },
  { path: "/contracts/suspend", handler: suspendContractsModule.suspendContracts },
  { path: "/departments/plan", handler: planDepartmentsModule.planDepartments },
  { path: "/campaigns/update", handler: updateCampaignsModule.updateCampaigns },
  { path: "/campaigns/update/draft", handler: updateCampaignsModule.storeUpdateCampaigns },
  { path: "/discounts/assign", handler: assignDiscountsModule.assignDiscounts },
  { path: "/locations/show", handler: showLocationsModule.showLocations },
  { path: "/facilities/suspend", handler: suspendFacilitiesModule.suspendFacilities },
  { path: "/allocations/extend", handler: extendAllocationsModule.extendAllocations },
  { path: "/dispatches/rate", handler: rateDispatchesModule.rateDispatches },
  { path: "/vouchers/estimate", handler: estimateVouchersModule.estimateVouchers },
  { path: "/carriers/unlock", handler: unlockCarriersModule.unlockCarriers },
  { path: "/orders/lock", handler: lockOrdersModule.lockOrders },
  { path: "/agreements/prioritize", handler: prioritizeAgreementsModule.prioritizeAgreements },
  { path: "/appointments/estimate", handler: estimateAppointmentsModule.estimateAppointments },
  { path: "/clinics/approve", handler: approveClinicsModule.approveClinics },
  { path: "/lessons/resume", handler: resumeLessonsModule.resumeLessons },
  { path: "/fleets/plan", handler: planFleetsModule.planFleets },
  { path: "/workorders/detail", handler: detailWorkordersModule.detailWorkorders },
  { path: "/lots/settle/:id", handler: settleLotsModule.settleLots },
  { path: "/vouchers/list", handler: listVouchersModule.listVouchers },
  { path: "/dispatches/schedule", handler: scheduleDispatchesModule.scheduleDispatches },
  { path: "/ratings/archive", handler: archiveRatingsModule.archiveRatings },
  { path: "/pickups/transfer", handler: transferPickupsModule.transferPickups },
  { path: "/leads/extend", handler: extendLeadsModule.extendLeads },
  { path: "/venues/duplicate", handler: duplicateVenuesModule.duplicateVenues },
  { path: "/facilities/transfer", handler: transferFacilitiesModule.transferFacilities },
  { path: "/contacts/submit", handler: submitContactsModule.submitContacts },
  { path: "/discounts/hold", handler: holdDiscountsModule.holdDiscounts },
  { path: "/shipments/confirm", handler: confirmShipmentsModule.confirmShipments },
  { path: "/addresses/show", handler: showAddressesModule.showAddresses },
  { path: "/customers/reconcile", handler: reconcileCustomersModule.reconcileCustomers },
  { path: "/rosters/split", handler: splitRostersModule.splitRosters },
  { path: "/loans/summarize", handler: summarizeLoansModule.summarizeLoans },
  { path: "/allocations/update", handler: updateAllocationsModule.updateAllocations },
  { path: "/badges/activate", handler: activateBadgesModule.activateBadges },
  { path: "/clinics/rate", handler: rateClinicsModule.rateClinics },
  { path: "/bids/resume", handler: resumeBidsModule.resumeBids },
  { path: "/facilities/confirm", handler: confirmFacilitiesModule.confirmFacilities },
  { path: "/projects/hold", handler: holdProjectsModule.holdProjects },
  { path: "/terms/submit", handler: submitTermsModule.submitTerms },
  { path: "/returns/transfer", handler: transferReturnsModule.transferReturns },
  { path: "/tickets/assign/:id", handler: assignTicketsModule.assignTickets },
  { path: "/vouchers/archive", handler: archiveVouchersModule.archiveVouchers },
  { path: "/receipts/batch/:id", handler: batchReceiptsModule.batchReceipts },
  { path: "/proposals/rate", handler: rateProposalsModule.rateProposals },
  { path: "/addresses/split", handler: splitAddressesModule.splitAddresses },
  { path: "/categories/batch", handler: batchCategoriesModule.batchCategories },
  { path: "/plans/finalize", handler: finalizePlansModule.finalizePlans },
  { path: "/facilities/split", handler: splitFacilitiesModule.splitFacilities },
  { path: "/portfolios/list", handler: listPortfoliosModule.listPortfolios },
  { path: "/pledges/extend", handler: extendPledgesModule.extendPledges },
  { path: "/trainings/detail", handler: detailTrainingsModule.detailTrainings },
  { path: "/itineraries/reassign", handler: reassignItinerariesModule.reassignItineraries },
  { path: "/plans/update", handler: updatePlansModule.updatePlans },
  { path: "/invoices/reconcile", handler: reconcileInvoicesModule.reconcileInvoices },
  { path: "/devices/resume", handler: resumeDevicesModule.resumeDevices },
  { path: "/ratings/settle", handler: settleRatingsModule.settleRatings },
  { path: "/programs/lock", handler: lockProgramsModule.lockPrograms },
  { path: "/suppliers/notify", handler: notifySuppliersModule.notifySuppliers },
  { path: "/locations/plan", handler: planLocationsModule.planLocations },
  { path: "/donations/suspend", handler: suspendDonationsModule.suspendDonations },
  { path: "/accounts/resume", handler: resumeAccountsModule.resumeAccounts },
  { path: "/returns/activate", handler: activateReturnsModule.activateReturns },
  { path: "/promotions/track", handler: trackPromotionsModule.trackPromotions },
  { path: "/orders/unlock", handler: unlockOrdersModule.unlockOrders },
  { path: "/subscriptions/assign", handler: assignSubscriptionsModule.assignSubscriptions },
  { path: "/prices/reopen", handler: reopenPricesModule.reopenPrices },
  { path: "/carriers/pause", handler: pauseCarriersModule.pauseCarriers },
  { path: "/deliveries/pin", handler: pinDeliveriesModule.pinDeliveries },
  { path: "/parcels/list", handler: listParcelsModule.listParcels },
  { path: "/terms/plan", handler: planTermsModule.planTerms },
  { path: "/reservations/finalize", handler: finalizeReservationsModule.finalizeReservations },
  { path: "/shifts/close", handler: closeShiftsModule.closeShifts },
  { path: "/shifts/close/draft", handler: closeShiftsModule.storeCloseShifts },
  { path: "/teams/review", handler: reviewTeamsModule.reviewTeams },
  { path: "/packages/publish", handler: publishPackagesModule.publishPackages },
  { path: "/programs/activate", handler: activateProgramsModule.activatePrograms },
  { path: "/grants/confirm", handler: confirmGrantsModule.confirmGrants },
  { path: "/devices/show", handler: showDevicesModule.showDevices },
  { path: "/allocations/price", handler: priceAllocationsModule.priceAllocations },
  { path: "/suppliers/finalize", handler: finalizeSuppliersModule.finalizeSuppliers },
  { path: "/suppliers/finalize/draft", handler: finalizeSuppliersModule.storeFinalizeSuppliers },
  { path: "/allocations/reserve", handler: reserveAllocationsModule.reserveAllocations },
  { path: "/kits/plan", handler: planKitsModule.planKits },
  { path: "/itineraries/detail", handler: detailItinerariesModule.detailItineraries },
  { path: "/badges/show", handler: showBadgesModule.showBadges },
  { path: "/periods/resume", handler: resumePeriodsModule.resumePeriods },
  { path: "/departments/rate", handler: rateDepartmentsModule.rateDepartments },
  { path: "/positions/create", handler: createPositionsModule.createPositions },
  { path: "/units/tally", handler: tallyUnitsModule.tallyUnits },
  { path: "/categories/rank", handler: rankCategoriesModule.rankCategories },
  { path: "/deliveries/archive", handler: archiveDeliveriesModule.archiveDeliveries },
  { path: "/workorders/extend", handler: extendWorkordersModule.extendWorkorders },
  { path: "/vouchers/lock", handler: lockVouchersModule.lockVouchers },
  { path: "/plans/cancel", handler: cancelPlansModule.cancelPlans },
  { path: "/guests/create", handler: createGuestsModule.createGuests },
  { path: "/seasons/rate", handler: rateSeasonsModule.rateSeasons },
  { path: "/tickets/show", handler: showTicketsModule.showTickets },
  { path: "/quotes/rate", handler: rateQuotesModule.rateQuotes },
  { path: "/trips/reconcile", handler: reconcileTripsModule.reconcileTrips },
  { path: "/payouts/create", handler: createPayoutsModule.createPayouts },
  { path: "/tenants/publish", handler: publishTenantsModule.publishTenants },
  { path: "/menus/hold/:id", handler: holdMenusModule.holdMenus },
  { path: "/facilities/pause", handler: pauseFacilitiesModule.pauseFacilities },
  { path: "/facilities/pause/draft", handler: pauseFacilitiesModule.storePauseFacilities },
  { path: "/milestones/extend", handler: extendMilestonesModule.extendMilestones },
  { path: "/fulfillments/merge", handler: mergeFulfillmentsModule.mergeFulfillments },
  { path: "/batches/reconcile/:id", handler: reconcileBatchesModule.reconcileBatches },
  { path: "/campaigns/batch", handler: batchCampaignsModule.batchCampaigns },
  { path: "/tours/price", handler: priceToursModule.priceTours },
  { path: "/budgets/confirm", handler: confirmBudgetsModule.confirmBudgets },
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
