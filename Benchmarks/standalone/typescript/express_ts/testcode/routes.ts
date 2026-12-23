import { Router } from "express";
import confirmDispatchesRouter from "./benchmark_test_00002";
import activateLocationsRouter from "./benchmark_test_00003";
import reopenExpenses from "./benchmark_test_00007";
import suspendPortfoliosRouter from "./benchmark_test_00008";
import restoreAssets from "./benchmark_test_00009";
import * as unlockTasksModule from "./benchmark_test_00011";
import * as reopenProductsModule from "./benchmark_test_00013";
import closePositionsRouter from "./benchmark_test_00015";
import { updateAllocations } from "./benchmark_test_00016";
import * as finalizeLeasesModule from "./benchmark_test_00018";
import reschedulePatientsRouter from "./benchmark_test_00020";
import duplicateProposalsRouter from "./benchmark_test_00021";
import splitClinics from "./benchmark_test_00022";
import { extendDiscounts } from "./benchmark_test_00024";
import reconcileBenefitsRouter from "./benchmark_test_00025";
import transferStores from "./benchmark_test_00026";
import suspendWarehouses from "./benchmark_test_00028";
import * as publishClinicsModule from "./benchmark_test_00029";
import resumeReviews, { storeResumeReviews } from "./benchmark_test_00030";
import restoreEventsRouter from "./benchmark_test_00032";
import * as summarizeOrdersModule from "./benchmark_test_00033";
import { pinInvoices } from "./benchmark_test_00034";
import * as prioritizePurchasesModule from "./benchmark_test_00035";
import activateBalances from "./benchmark_test_00036";
import closeDevicesRouter from "./benchmark_test_00038";
import unlockPlans from "./benchmark_test_00039";
import { detailDeposits } from "./benchmark_test_00040";
import * as priceTrainingsModule from "./benchmark_test_00041";
import * as restoreTeamsModule from "./benchmark_test_00042";
import planStores from "./benchmark_test_00044";
import holdPeriods from "./benchmark_test_00046";
import { planKits } from "./benchmark_test_00047";
import * as prioritizePartnersModule from "./benchmark_test_00048";
import { createClinics } from "./benchmark_test_00049";
import * as notifyPledgesModule from "./benchmark_test_00050";
import { restoreBalances } from "./benchmark_test_00051";
import * as updatePaymentsModule from "./benchmark_test_00052";
import * as tallyVehiclesModule from "./benchmark_test_00054";
import * as activatePackagesModule from "./benchmark_test_00055";
import holdBatchesRouter from "./benchmark_test_00056";
import estimatePatients from "./benchmark_test_00058";
import { showSurveys } from "./benchmark_test_00059";
import * as detailGuestsModule from "./benchmark_test_00060";
import { archiveParcels } from "./benchmark_test_00063";
import * as rankBadgesModule from "./benchmark_test_00066";
import * as priceAccountsModule from "./benchmark_test_00067";
import { finalizeBadges } from "./benchmark_test_00068";
import * as rescheduleDepartmentsModule from "./benchmark_test_00069";
import { unlockTrainings } from "./benchmark_test_00070";
import holdClaims from "./benchmark_test_00071";
import reopenPickups from "./benchmark_test_00072";
import pinLeads from "./benchmark_test_00073";
import settleMemberships from "./benchmark_test_00074";
import * as assignDriversModule from "./benchmark_test_00075";
import lockMemberships from "./benchmark_test_00076";
import rescheduleAllocationsRouter from "./benchmark_test_00077";
import summarizeProductsRouter from "./benchmark_test_00078";
import * as rankRatingsModule from "./benchmark_test_00079";
import * as pauseDepartmentsModule from "./benchmark_test_00080";
import reopenListingsRouter from "./benchmark_test_00081";
import * as confirmPrescriptionsModule from "./benchmark_test_00082";
import * as priceGuestsModule from "./benchmark_test_00083";
import * as mergeProposalsModule from "./benchmark_test_00085";
import { showProducts } from "./benchmark_test_00087";
import * as prioritizeRefundsModule from "./benchmark_test_00088";
import rankSeasonsRouter from "./benchmark_test_00090";
import * as duplicateLotsModule from "./benchmark_test_00091";
import * as cancelAddressesModule from "./benchmark_test_00092";
import * as holdChannelsModule from "./benchmark_test_00093";
import { rateShipments } from "./benchmark_test_00094";
import * as rankPositionsModule from "./benchmark_test_00095";
import * as duplicateAgreementsModule from "./benchmark_test_00096";
import { priceCredits } from "./benchmark_test_00097";
import assignParcels from "./benchmark_test_00098";
import * as confirmDevicesModule from "./benchmark_test_00099";
import approveBadges from "./benchmark_test_00100";
import reassignToursRouter from "./benchmark_test_00101";
import * as updateContactsModule from "./benchmark_test_00104";
import resumeLoans from "./benchmark_test_00106";
import { extendSeasons } from "./benchmark_test_00108";
import * as cancelBranchesModule from "./benchmark_test_00111";
import { unlockRegistrations, storeUnlockRegistrations } from "./benchmark_test_00112";
import { reserveTeams } from "./benchmark_test_00113";
import summarizeQuotes from "./benchmark_test_00114";
import archiveExpensesRouter from "./benchmark_test_00115";
import * as listDepositsModule from "./benchmark_test_00117";
import { summarizeReturns } from "./benchmark_test_00118";
import * as splitCustomersModule from "./benchmark_test_00119";
import * as reviewAddressesModule from "./benchmark_test_00120";
import listExpenses from "./benchmark_test_00121";
import duplicateSuppliersRouter from "./benchmark_test_00122";
import * as updateExpensesModule from "./benchmark_test_00123";
import { confirmLots } from "./benchmark_test_00124";
import prioritizeTasks from "./benchmark_test_00125";
import prioritizeDonationsRouter from "./benchmark_test_00126";
import reconcileBranchesRouter from "./benchmark_test_00128";
import * as settlePurchasesModule from "./benchmark_test_00131";
import * as estimateMilestonesModule from "./benchmark_test_00132";
import archiveAccountsRouter from "./benchmark_test_00133";
import lockBookingsRouter from "./benchmark_test_00135";
import { trackTrainings } from "./benchmark_test_00136";
import listPlansRouter from "./benchmark_test_00137";
import * as planBookingsModule from "./benchmark_test_00138";
import listAddresses from "./benchmark_test_00139";
import scheduleCategories from "./benchmark_test_00141";
import * as reconcileAddressesModule from "./benchmark_test_00142";
import { restoreTrips } from "./benchmark_test_00143";
import { reassignBookings } from "./benchmark_test_00144";
import * as detailContractsModule from "./benchmark_test_00149";
import approveDiscountsRouter from "./benchmark_test_00150";
import * as batchVehiclesModule from "./benchmark_test_00151";
import * as pauseAppointmentsModule from "./benchmark_test_00152";
import * as submitExpensesModule from "./benchmark_test_00154";
import prioritizeDispatchesRouter from "./benchmark_test_00155";
import * as unlockCartsModule from "./benchmark_test_00156";
import archiveBadges from "./benchmark_test_00157";
import confirmListings from "./benchmark_test_00158";
import activateVehiclesRouter from "./benchmark_test_00159";
import resumeBudgets from "./benchmark_test_00160";
import reviewProposals from "./benchmark_test_00161";
import * as reconcilePurchasesModule from "./benchmark_test_00162";
import transferBatches from "./benchmark_test_00163";
import unlockProposalsRouter from "./benchmark_test_00164";
import * as suspendAgreementsModule from "./benchmark_test_00165";
import transferShipmentsRouter from "./benchmark_test_00166";
import { ratePrescriptions } from "./benchmark_test_00167";
import * as scheduleProductsModule from "./benchmark_test_00168";
import updatePrices from "./benchmark_test_00171";
import * as rescheduleCampaignsModule from "./benchmark_test_00173";
import { rescheduleDispatches } from "./benchmark_test_00174";
import * as holdPartnersModule from "./benchmark_test_00176";
import * as extendWarrantiesModule from "./benchmark_test_00177";
import * as approveCampaignsModule from "./benchmark_test_00178";
import submitOrdersRouter from "./benchmark_test_00179";
import * as listPrescriptionsModule from "./benchmark_test_00180";
import * as tallyCartsModule from "./benchmark_test_00181";
import reopenEvents from "./benchmark_test_00182";
import createInstallments from "./benchmark_test_00183";
import resumeDiscountsRouter from "./benchmark_test_00185";
import * as prioritizeVenuesModule from "./benchmark_test_00186";
import { lockLessons } from "./benchmark_test_00187";
import * as rankTransfersModule from "./benchmark_test_00188";
import prioritizeProducts from "./benchmark_test_00190";
import * as batchBadgesModule from "./benchmark_test_00191";
import * as rankCustomersModule from "./benchmark_test_00192";
import * as schedulePurchasesModule from "./benchmark_test_00193";
import * as duplicateReceiptsModule from "./benchmark_test_00194";
import publishPackagesRouter from "./benchmark_test_00197";
import * as reopenPurchasesModule from "./benchmark_test_00198";
import createClaims from "./benchmark_test_00199";
import * as closeVendorsModule from "./benchmark_test_00200";
import * as createPortfoliosModule from "./benchmark_test_00202";
import * as reassignCustomersModule from "./benchmark_test_00203";
import notifyMemberships from "./benchmark_test_00204";
import { assignCarriers } from "./benchmark_test_00205";
import scheduleRegistrations from "./benchmark_test_00206";
import confirmAllocations from "./benchmark_test_00208";
import reviewRatings from "./benchmark_test_00209";
import { settleProjects } from "./benchmark_test_00210";
import * as estimateBenefitsModule from "./benchmark_test_00211";
import * as closeClinicsModule from "./benchmark_test_00212";
import * as estimateContractsModule from "./benchmark_test_00213";
import * as prioritizeFleetsModule from "./benchmark_test_00214";
import settleTripsRouter from "./benchmark_test_00215";
import * as resumeRefundsModule from "./benchmark_test_00217";
import * as updateBadgesModule from "./benchmark_test_00218";
import * as restoreMilestonesModule from "./benchmark_test_00220";
import closeInvoicesRouter from "./benchmark_test_00223";
import * as prioritizeTripsModule from "./benchmark_test_00224";
import * as transferRostersModule from "./benchmark_test_00226";
import ratePurchases from "./benchmark_test_00227";
import * as archiveAppointmentsModule from "./benchmark_test_00229";
import rateMenus from "./benchmark_test_00231";
import finalizeCredits from "./benchmark_test_00233";
import * as detailSeasonsModule from "./benchmark_test_00234";
import { estimateTickets } from "./benchmark_test_00236";
import { extendReviews } from "./benchmark_test_00237";
import * as notifyPayoutsModule from "./benchmark_test_00238";
import tallyTasks from "./benchmark_test_00239";
import * as summarizeEnrollmentsModule from "./benchmark_test_00240";
import { summarizeAddresses } from "./benchmark_test_00242";
import rankUnitsRouter from "./benchmark_test_00243";
import { reserveProjects } from "./benchmark_test_00245";
import * as listTripsModule from "./benchmark_test_00246";
import { estimateDonations } from "./benchmark_test_00247";
import * as restoreProjectsModule from "./benchmark_test_00248";
import tallyPartners from "./benchmark_test_00249";
import mergeVenuesRouter from "./benchmark_test_00250";
import { mergeBalances } from "./benchmark_test_00251";
import resumeGrants from "./benchmark_test_00255";
import assignChannels from "./benchmark_test_00256";
import * as prioritizeMenusModule from "./benchmark_test_00257";
import splitCollections from "./benchmark_test_00264";
import { confirmProjects } from "./benchmark_test_00265";
import { settleJobs } from "./benchmark_test_00267";
import reconcileCategories from "./benchmark_test_00268";
import updateBalancesRouter from "./benchmark_test_00269";
import batchSubscriptions from "./benchmark_test_00270";
import * as approveSegmentsModule from "./benchmark_test_00271";
import estimateStores from "./benchmark_test_00273";
import submitCarts from "./benchmark_test_00274";
import resumeProposalsRouter from "./benchmark_test_00276";
import updatePrescriptions from "./benchmark_test_00277";
import * as lockEventsModule from "./benchmark_test_00278";
import detailShifts from "./benchmark_test_00279";
import { reassignBids } from "./benchmark_test_00280";
import planTermsRouter from "./benchmark_test_00282";
import pauseLotsRouter from "./benchmark_test_00284";
import * as assignRefundsModule from "./benchmark_test_00286";
import * as trackDriversModule from "./benchmark_test_00289";
import * as ratePlansModule from "./benchmark_test_00290";
import tallyWishlistsRouter from "./benchmark_test_00291";
import trackMenusRouter from "./benchmark_test_00292";
import * as duplicatePaymentsModule from "./benchmark_test_00295";
import pauseSeasonsRouter from "./benchmark_test_00297";
import * as splitPaymentsModule from "./benchmark_test_00298";
import { rescheduleCourses } from "./benchmark_test_00299";
import * as reviewEventsModule from "./benchmark_test_00302";
import * as reviewTimesheetsModule from "./benchmark_test_00303";
import prioritizeBookings from "./benchmark_test_00304";
import { trackBookings } from "./benchmark_test_00307";
import { extendPayouts } from "./benchmark_test_00309";
import * as submitSeasonsModule from "./benchmark_test_00310";
import reopenLoans from "./benchmark_test_00311";
import * as trackPackagesModule from "./benchmark_test_00312";
import extendSurveysRouter from "./benchmark_test_00313";
import * as estimateCollectionsModule from "./benchmark_test_00314";
import * as rankAccountsModule from "./benchmark_test_00315";
import * as detailCarriersModule from "./benchmark_test_00316";
import resumeForecastsRouter from "./benchmark_test_00318";
import pauseMenus from "./benchmark_test_00321";
import * as closeAgreementsModule from "./benchmark_test_00323";
import { reconcilePartners } from "./benchmark_test_00324";
import * as reserveDeliveriesModule from "./benchmark_test_00325";
import reserveDiscounts from "./benchmark_test_00326";
import * as resumeLocationsModule from "./benchmark_test_00327";
import updateRentalsRouter from "./benchmark_test_00328";
import closeEnrollments from "./benchmark_test_00329";
import * as reconcileWarrantiesModule from "./benchmark_test_00330";
import cancelVehiclesRouter from "./benchmark_test_00332";
import * as batchBenefitsModule from "./benchmark_test_00333";
import * as batchTeamsModule from "./benchmark_test_00334";
import * as showOrdersModule from "./benchmark_test_00335";
import * as pinCartsModule from "./benchmark_test_00338";
import restoreCarriersRouter from "./benchmark_test_00341";
import { duplicateStores } from "./benchmark_test_00342";
import mergeBenefits from "./benchmark_test_00343";
import publishSeasons from "./benchmark_test_00347";
import * as mergeBatchesModule from "./benchmark_test_00350";
import finalizeFulfillmentsRouter from "./benchmark_test_00356";
import { pinRosters } from "./benchmark_test_00358";
import splitCarriers from "./benchmark_test_00359";
import * as holdBalancesModule from "./benchmark_test_00360";
import * as activateRegistrationsModule from "./benchmark_test_00361";
import tallyOrdersRouter from "./benchmark_test_00364";
import showReturns from "./benchmark_test_00365";
import * as reopenLeasesModule from "./benchmark_test_00366";
import lockAddresses from "./benchmark_test_00367";
import { assignJobs } from "./benchmark_test_00368";
import rescheduleInvoicesRouter from "./benchmark_test_00369";
import { reconcileCarts } from "./benchmark_test_00370";
import * as reviewBookingsModule from "./benchmark_test_00371";
import { summarizeCustomers } from "./benchmark_test_00372";
import * as confirmDriversModule from "./benchmark_test_00373";
import * as rateRewardsModule from "./benchmark_test_00374";
import * as updateRefundsModule from "./benchmark_test_00375";
import estimateVisits from "./benchmark_test_00377";
import { pinDeposits } from "./benchmark_test_00378";
import * as rankSurveysModule from "./benchmark_test_00380";
import extendDeposits from "./benchmark_test_00381";
import * as createLotsModule from "./benchmark_test_00383";
import notifyDiscountsRouter from "./benchmark_test_00384";
import { batchInstallments } from "./benchmark_test_00385";
import unlockDonationsRouter from "./benchmark_test_00386";
import * as scheduleInvoicesModule from "./benchmark_test_00387";
import { listRatings, storeListRatings } from "./benchmark_test_00390";
import { trackProducts } from "./benchmark_test_00391";
import holdPackages from "./benchmark_test_00393";
import rateLeads from "./benchmark_test_00394";
import * as unlockDevicesModule from "./benchmark_test_00398";
import activateDepositsRouter from "./benchmark_test_00399";
import { archivePrices } from "./benchmark_test_00400";
import * as pinBidsModule from "./benchmark_test_00401";
import { showShipments, storeShowShipments } from "./benchmark_test_00402";
import * as reserveCouponsModule from "./benchmark_test_00403";
import { listGrants } from "./benchmark_test_00404";
import * as tallyPaymentsModule from "./benchmark_test_00406";
import * as extendSuppliersModule from "./benchmark_test_00407";
import * as listGuestsModule from "./benchmark_test_00408";
import * as prioritizePeriodsModule from "./benchmark_test_00412";
import * as summarizeWorkordersModule from "./benchmark_test_00413";
import * as closeTrainingsModule from "./benchmark_test_00417";
import * as reconcileArticlesModule from "./benchmark_test_00419";
import * as duplicateSubscriptionsModule from "./benchmark_test_00420";
import * as updateProjectsModule from "./benchmark_test_00422";
import batchGrants from "./benchmark_test_00424";
import * as reviewCarriersModule from "./benchmark_test_00425";
import archivePatientsRouter from "./benchmark_test_00426";
import * as submitPrescriptionsModule from "./benchmark_test_00428";
import { pauseAgreements } from "./benchmark_test_00429";
import * as confirmGuestsModule from "./benchmark_test_00430";
import * as suspendCollectionsModule from "./benchmark_test_00431";
import * as mergeDonationsModule from "./benchmark_test_00432";
import * as archiveRatingsModule from "./benchmark_test_00433";
import pauseAddresses from "./benchmark_test_00434";
import { holdCampaigns } from "./benchmark_test_00435";
import { scheduleBalances } from "./benchmark_test_00436";
import { batchVisits } from "./benchmark_test_00437";
import reconcileGrants from "./benchmark_test_00439";
import * as activateCategoriesModule from "./benchmark_test_00440";
import pricePartners from "./benchmark_test_00442";
import { priceInstallments } from "./benchmark_test_00443";
import { transferTasks } from "./benchmark_test_00444";
import { mergeInstallments } from "./benchmark_test_00445";
import { pinPurchases, storePinPurchases } from "./benchmark_test_00447";
import * as lockListingsModule from "./benchmark_test_00448";
import { archiveBenefits } from "./benchmark_test_00453";
import { settlePledges } from "./benchmark_test_00455";
import activateCarriersRouter from "./benchmark_test_00456";
import assignItinerariesRouter from "./benchmark_test_00457";
import { createAgreements } from "./benchmark_test_00459";
import unlockUnits from "./benchmark_test_00460";
import notifyCouponsRouter from "./benchmark_test_00461";
import approveCreditsRouter from "./benchmark_test_00462";
import { rankJobs } from "./benchmark_test_00463";
import * as updateRegistrationsModule from "./benchmark_test_00464";
import * as estimateCustomersModule from "./benchmark_test_00465";
import * as holdRegistrationsModule from "./benchmark_test_00466";
import * as cancelCollectionsModule from "./benchmark_test_00467";
import duplicateRegistrations from "./benchmark_test_00468";
import { pausePledges } from "./benchmark_test_00469";
import estimateCarts from "./benchmark_test_00470";
import * as listEstimatesModule from "./benchmark_test_00471";
import * as rescheduleCartsModule from "./benchmark_test_00473";
import * as tallyStoresModule from "./benchmark_test_00474";
import * as listJobsModule from "./benchmark_test_00475";
import * as confirmRegistrationsModule from "./benchmark_test_00476";
import showBenefitsRouter from "./benchmark_test_00477";
import publishArticles from "./benchmark_test_00478";
import archiveAgreementsRouter from "./benchmark_test_00479";
import * as reassignDispatchesModule from "./benchmark_test_00480";
import * as publishDonationsModule from "./benchmark_test_00481";
import * as approveProposalsModule from "./benchmark_test_00482";
import * as rateBatchesModule from "./benchmark_test_00483";
import { restoreTransfers } from "./benchmark_test_00484";
import pauseDispatches from "./benchmark_test_00485";
import * as trackPurchasesModule from "./benchmark_test_00487";
import { assignAssets } from "./benchmark_test_00488";
import assignBenefits from "./benchmark_test_00490";
import pauseTimesheetsRouter from "./benchmark_test_00491";
import * as closeInstallmentsModule from "./benchmark_test_00492";
import suspendExpenses from "./benchmark_test_00493";
import finalizeBalancesRouter from "./benchmark_test_00495";
import rateVisits from "./benchmark_test_00496";
import * as holdSubscriptionsModule from "./benchmark_test_00497";
import * as transferPurchasesModule from "./benchmark_test_00499";
import * as closeTermsModule from "./benchmark_test_00503";
import * as scheduleContactsModule from "./benchmark_test_00504";
import { splitRatings } from "./benchmark_test_00505";
import summarizeAllocations from "./benchmark_test_00506";
import * as reserveBidsModule from "./benchmark_test_00507";
import * as finalizeInvoicesModule from "./benchmark_test_00508";
import submitProposalsRouter from "./benchmark_test_00509";
import * as transferVendorsModule from "./benchmark_test_00510";
import * as reassignMilestonesModule from "./benchmark_test_00511";
import { confirmTrips } from "./benchmark_test_00513";
import prioritizeLots from "./benchmark_test_00514";
import rateSurveysRouter from "./benchmark_test_00515";
import * as restorePeriodsModule from "./benchmark_test_00516";
import * as createEnrollmentsModule from "./benchmark_test_00519";
import * as trackAssetsModule from "./benchmark_test_00521";
import * as resumeRentalsModule from "./benchmark_test_00522";
import { planVouchers } from "./benchmark_test_00523";
import * as publishWarrantiesModule from "./benchmark_test_00526";
import { trackInstallments } from "./benchmark_test_00527";
import lockPayments from "./benchmark_test_00528";
import rescheduleOrders from "./benchmark_test_00529";
import summarizeLoans from "./benchmark_test_00531";
import notifyEvents from "./benchmark_test_00532";
import * as holdVenuesModule from "./benchmark_test_00533";
import * as rankPledgesModule from "./benchmark_test_00534";
import { summarizeFleets } from "./benchmark_test_00535";
import publishLocations from "./benchmark_test_00536";
import * as assignMembershipsModule from "./benchmark_test_00538";
import * as duplicateBidsModule from "./benchmark_test_00539";
import finalizeClaims from "./benchmark_test_00541";
import { reassignItineraries } from "./benchmark_test_00542";
import * as mergeTeamsModule from "./benchmark_test_00543";
import * as pauseKitsModule from "./benchmark_test_00544";
import estimateTenants from "./benchmark_test_00545";
import planAssetsRouter from "./benchmark_test_00546";
import duplicateMembershipsRouter from "./benchmark_test_00548";
import rescheduleTrainings from "./benchmark_test_00550";
import * as splitDepositsModule from "./benchmark_test_00551";
import restoreRefundsRouter from "./benchmark_test_00552";
import duplicateWorkordersRouter from "./benchmark_test_00553";
import * as prioritizePayoutsModule from "./benchmark_test_00554";
import scheduleMemberships from "./benchmark_test_00555";
import * as trackWarehousesModule from "./benchmark_test_00556";
import { closeRentals } from "./benchmark_test_00557";
import cancelCategoriesRouter from "./benchmark_test_00558";
import * as finalizeReturnsModule from "./benchmark_test_00560";
import estimateAccounts from "./benchmark_test_00563";
import { updateLoans } from "./benchmark_test_00564";
import * as summarizeJobsModule from "./benchmark_test_00566";
import { resumePartners } from "./benchmark_test_00567";
import transferPrescriptions from "./benchmark_test_00569";
import scheduleRostersRouter from "./benchmark_test_00571";
import * as scheduleShiftsModule from "./benchmark_test_00572";
import { reserveLoans } from "./benchmark_test_00573";
import rankTenants, { storeRankTenants } from "./benchmark_test_00574";
import updateAccounts from "./benchmark_test_00575";
import * as mergeChannelsModule from "./benchmark_test_00576";
import * as reschedulePurchasesModule from "./benchmark_test_00577";
import { batchRegistrations } from "./benchmark_test_00579";
import submitTerms from "./benchmark_test_00581";
import planPaymentsRouter from "./benchmark_test_00582";
import { updateCarriers } from "./benchmark_test_00583";
import confirmRefundsRouter from "./benchmark_test_00584";
import splitClaimsRouter from "./benchmark_test_00585";
import reopenSubscriptions from "./benchmark_test_00586";
import resumeParcels from "./benchmark_test_00587";
import { batchWishlists } from "./benchmark_test_00588";
import * as extendMilestonesModule from "./benchmark_test_00589";
import * as cancelWorkordersModule from "./benchmark_test_00590";
import lockSubscriptionsRouter from "./benchmark_test_00591";
import { cancelDeliveries } from "./benchmark_test_00592";
import reschedulePackagesRouter from "./benchmark_test_00593";
import tallyInvoicesRouter from "./benchmark_test_00594";
import { holdAssets } from "./benchmark_test_00595";
import { finalizeDeposits } from "./benchmark_test_00596";
import scheduleCustomers from "./benchmark_test_00597";
import { cancelAppointments } from "./benchmark_test_00598";
import * as unlockPartnersModule from "./benchmark_test_00599";
import { pinGuests } from "./benchmark_test_00600";
import * as duplicateCoursesModule from "./benchmark_test_00602";
import assignTrips, { storeAssignTrips } from "./benchmark_test_00603";
import * as restoreInvoicesModule from "./benchmark_test_00604";
import * as closeKitsModule from "./benchmark_test_00605";
import detailContacts from "./benchmark_test_00606";
import * as extendFulfillmentsModule from "./benchmark_test_00608";
import { lockCoupons } from "./benchmark_test_00609";
import finalizeSubscriptions from "./benchmark_test_00611";
import * as transferSegmentsModule from "./benchmark_test_00612";
import closeProductsRouter from "./benchmark_test_00613";
import * as reviewDepartmentsModule from "./benchmark_test_00615";
import * as activateTenantsModule from "./benchmark_test_00616";
import restoreWarranties from "./benchmark_test_00617";
import { rateBadges } from "./benchmark_test_00618";
import summarizeDrivers from "./benchmark_test_00619";
import * as lockEstimatesModule from "./benchmark_test_00621";
import unlockSuppliers from "./benchmark_test_00622";
import suspendFacilitiesRouter from "./benchmark_test_00623";
import * as pauseTransfersModule from "./benchmark_test_00625";
import * as createRefundsModule from "./benchmark_test_00626";
import createPricesRouter from "./benchmark_test_00627";
import * as pinEnrollmentsModule from "./benchmark_test_00628";
import { cancelContacts } from "./benchmark_test_00629";
import * as rankBidsModule from "./benchmark_test_00630";
import * as suspendKitsModule from "./benchmark_test_00631";
import * as transferWishlistsModule from "./benchmark_test_00634";
import suspendEnrollmentsRouter from "./benchmark_test_00637";
import cancelDriversRouter from "./benchmark_test_00640";
import * as estimateSuppliersModule from "./benchmark_test_00641";
import { reviewBenefits } from "./benchmark_test_00642";
import * as reserveStoresModule from "./benchmark_test_00643";
import * as reopenCouponsModule from "./benchmark_test_00644";
import pinWarranties from "./benchmark_test_00645";
import { submitVehicles } from "./benchmark_test_00649";
import prioritizeRewardsRouter from "./benchmark_test_00650";
import * as suspendCoursesModule from "./benchmark_test_00651";
import * as restoreItinerariesModule from "./benchmark_test_00653";
import cancelProposalsRouter from "./benchmark_test_00654";
import resumeFleetsRouter from "./benchmark_test_00656";
import submitAccounts from "./benchmark_test_00657";
import * as notifyRatingsModule from "./benchmark_test_00658";
import * as reserveUnitsModule from "./benchmark_test_00659";
import tallyBookings from "./benchmark_test_00660";
import assignClaims from "./benchmark_test_00661";
import submitSegments from "./benchmark_test_00662";
import * as reopenLotsModule from "./benchmark_test_00665";
import * as tallyTenantsModule from "./benchmark_test_00666";
import notifyAssets from "./benchmark_test_00667";
import { scheduleChannels } from "./benchmark_test_00668";
import mergeInspectionsRouter from "./benchmark_test_00669";
import cancelReservations from "./benchmark_test_00670";
import archiveBatches from "./benchmark_test_00672";
import settleTicketsRouter from "./benchmark_test_00673";
import { reconcileBudgets } from "./benchmark_test_00674";
import assignRostersRouter from "./benchmark_test_00675";
import extendPaymentsRouter from "./benchmark_test_00676";
import * as unlockTimesheetsModule from "./benchmark_test_00678";
import * as createTrainingsModule from "./benchmark_test_00679";
import * as scheduleAccountsModule from "./benchmark_test_00682";
import approvePatientsRouter from "./benchmark_test_00683";
import * as closeSurveysModule from "./benchmark_test_00684";
import * as reassignVendorsModule from "./benchmark_test_00685";
import * as assignAgreementsModule from "./benchmark_test_00687";
import * as summarizePortfoliosModule from "./benchmark_test_00688";
import approveTeams from "./benchmark_test_00689";
import * as resumePayoutsModule from "./benchmark_test_00690";
import resumeVenuesRouter from "./benchmark_test_00692";
import updateArticlesRouter from "./benchmark_test_00693";
import reconcileUnitsRouter from "./benchmark_test_00694";
import planContracts from "./benchmark_test_00696";
import * as batchCoursesModule from "./benchmark_test_00697";
import * as splitAddressesModule from "./benchmark_test_00698";
import cancelQuotes from "./benchmark_test_00699";
import * as summarizeDepartmentsModule from "./benchmark_test_00700";
import * as createPrescriptionsModule from "./benchmark_test_00701";
import resumeBidsRouter from "./benchmark_test_00702";
import createVendorsRouter from "./benchmark_test_00703";
import * as mergePortfoliosModule from "./benchmark_test_00704";
import showDevicesRouter from "./benchmark_test_00707";
import createShiftsRouter from "./benchmark_test_00708";
import * as resumeDriversModule from "./benchmark_test_00709";
import splitLessons from "./benchmark_test_00710";
import { suspendCarriers } from "./benchmark_test_00712";
import * as reconcilePlansModule from "./benchmark_test_00713";
import transferParcels from "./benchmark_test_00714";
import archiveShipments from "./benchmark_test_00715";
import * as createLeadsModule from "./benchmark_test_00716";
import * as estimatePositionsModule from "./benchmark_test_00718";
import * as tallyTripsModule from "./benchmark_test_00719";
import lockLeadsRouter from "./benchmark_test_00720";
import * as lockPledgesModule from "./benchmark_test_00721";
import confirmLeadsRouter from "./benchmark_test_00722";
import createMilestones from "./benchmark_test_00724";
import { reassignReceipts } from "./benchmark_test_00725";
import confirmPartners from "./benchmark_test_00726";
import approvePlans from "./benchmark_test_00727";
import prioritizeCredits, { storePrioritizeCredits } from "./benchmark_test_00728";
import publishCartsRouter from "./benchmark_test_00730";
import priceDeposits from "./benchmark_test_00731";
import * as approvePickupsModule from "./benchmark_test_00733";
import archivePrescriptionsRouter from "./benchmark_test_00734";
import listPayoutsRouter from "./benchmark_test_00735";
import { reserveShipments } from "./benchmark_test_00736";
import * as detailCouponsModule from "./benchmark_test_00737";
import archiveFacilities from "./benchmark_test_00738";
import cancelSuppliers from "./benchmark_test_00739";
import { prioritizeDiscounts } from "./benchmark_test_00741";
import * as lockJobsModule from "./benchmark_test_00743";
import * as summarizeAssetsModule from "./benchmark_test_00744";
import { publishParcels } from "./benchmark_test_00745";
import * as resumeEventsModule from "./benchmark_test_00746";
import * as trackCategoriesModule from "./benchmark_test_00748";
import confirmDonations from "./benchmark_test_00749";
import approveProjects from "./benchmark_test_00750";
import trackListings, { storeTrackListings } from "./benchmark_test_00752";
import * as publishPortfoliosModule from "./benchmark_test_00753";
import * as priceItinerariesModule from "./benchmark_test_00755";
import { estimateBadges } from "./benchmark_test_00757";
import reassignLocationsRouter from "./benchmark_test_00758";
import * as closeWarehousesModule from "./benchmark_test_00759";
import { showDrivers } from "./benchmark_test_00760";
import * as detailLoansModule from "./benchmark_test_00762";
import * as pinReceiptsModule from "./benchmark_test_00764";
import * as activateProposalsModule from "./benchmark_test_00766";
import * as listWarehousesModule from "./benchmark_test_00767";
import * as trackRegistrationsModule from "./benchmark_test_00768";
import * as rankPeriodsModule from "./benchmark_test_00769";
import { holdWorkorders } from "./benchmark_test_00770";
import summarizeListings from "./benchmark_test_00771";
import { suspendReturns } from "./benchmark_test_00774";
import * as holdTermsModule from "./benchmark_test_00775";
import resumeEnrollments from "./benchmark_test_00776";
import { closeAppointments } from "./benchmark_test_00777";
import reconcilePeriods, { storeReconcilePeriods } from "./benchmark_test_00778";
import transferBidsRouter from "./benchmark_test_00779";
import * as unlockProductsModule from "./benchmark_test_00781";
import * as listAgreementsModule from "./benchmark_test_00782";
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
router.use("/dispatches", confirmDispatchesRouter);
router.use("/locations", activateLocationsRouter);
router.route("/expenses/reopen/:id").post(reopenExpenses);
router.use("/portfolios", suspendPortfoliosRouter);
router.route("/assets/restore").post(restoreAssets);
router.post("/products/reopen", reopenProductsModule.reopenProducts);
router.use("/positions", closePositionsRouter);
router.post("/allocations/update", updateAllocations);
router.use("/patients", reschedulePatientsRouter);
router.use("/proposals", duplicateProposalsRouter);
router.route("/clinics/split/:id").post(splitClinics);
router.post("/discounts/extend", extendDiscounts);
router.use("/benefits", reconcileBenefitsRouter);
router.route("/stores/transfer").post(transferStores);
router.route("/warehouses/suspend").post(suspendWarehouses);
router.route("/reviews/resume").post(resumeReviews);
router.route("/reviews/resume/draft").post(storeResumeReviews);
router.use("/events", restoreEventsRouter);
router.post("/orders/summarize", summarizeOrdersModule.summarizeOrders);
router.post("/invoices/pin", pinInvoices);
router.route("/balances/activate").post(activateBalances);
router.use("/devices", closeDevicesRouter);
router.route("/plans/unlock").post(unlockPlans);
router.post("/deposits/detail", detailDeposits);
router.post("/trainings/price", priceTrainingsModule.priceTrainings);
router.post("/teams/restore", restoreTeamsModule.restoreTeams);
router.route("/stores/plan").post(planStores);
router.route("/periods/hold").post(holdPeriods);
router.post("/kits/plan", planKits);
router.post("/partners/prioritize", prioritizePartnersModule.prioritizePartners);
router.post("/clinics/create", createClinics);
router.post("/balances/restore", restoreBalances);
router.post("/vehicles/tally", tallyVehiclesModule.tallyVehicles);
router.post("/packages/activate", activatePackagesModule.activatePackages);
router.use("/batches", holdBatchesRouter);
router.route("/patients/estimate").post(estimatePatients);
router.post("/surveys/show", showSurveys);
router.post("/guests/detail", detailGuestsModule.detailGuests);
router.post("/parcels/archive", archiveParcels);
router.post("/badges/rank", rankBadgesModule.rankBadges);
router.post("/badges/finalize", finalizeBadges);
router.post("/trainings/unlock", unlockTrainings);
router.route("/claims/hold").post(holdClaims);
router.route("/pickups/reopen").post(reopenPickups);
router.route("/leads/pin").post(pinLeads);
router.route("/memberships/settle").post(settleMemberships);
router.post("/drivers/assign", assignDriversModule.assignDrivers);
router.route("/memberships/lock").post(lockMemberships);
router.use("/allocations", rescheduleAllocationsRouter);
router.use("/products", summarizeProductsRouter);
router.post("/ratings/rank", rankRatingsModule.rankRatings);
router.use("/listings", reopenListingsRouter);
router.post("/guests/price/:id", priceGuestsModule.priceGuests);
router.post("/proposals/merge", mergeProposalsModule.mergeProposals);
router.post("/products/show", showProducts);
router.use("/seasons", rankSeasonsRouter);
router.post("/addresses/cancel", cancelAddressesModule.cancelAddresses);
router.post("/channels/hold", holdChannelsModule.holdChannels);
router.post("/shipments/rate", rateShipments);
router.post("/agreements/duplicate", duplicateAgreementsModule.duplicateAgreements);
router.post("/credits/price", priceCredits);
router.route("/parcels/assign").post(assignParcels);
router.route("/badges/approve").post(approveBadges);
router.use("/tours", reassignToursRouter);
router.route("/loans/resume").post(resumeLoans);
router.post("/seasons/extend", extendSeasons);
router.post("/registrations/unlock", unlockRegistrations);
router.post("/registrations/unlock/draft", storeUnlockRegistrations);
router.post("/teams/reserve", reserveTeams);
router.route("/quotes/summarize").post(summarizeQuotes);
router.use("/expenses", archiveExpensesRouter);
router.post("/deposits/list", listDepositsModule.listDeposits);
router.post("/returns/summarize", summarizeReturns);
router.route("/expenses/list").post(listExpenses);
router.use("/suppliers", duplicateSuppliersRouter);
router.post("/expenses/update", updateExpensesModule.updateExpenses);
router.post("/lots/confirm", confirmLots);
router.route("/tasks/prioritize").post(prioritizeTasks);
router.use("/donations", prioritizeDonationsRouter);
router.use("/branches", reconcileBranchesRouter);
router.use("/accounts", archiveAccountsRouter);
router.use("/bookings", lockBookingsRouter);
router.post("/trainings/track", trackTrainings);
router.use("/plans", listPlansRouter);
router.post("/bookings/plan", planBookingsModule.planBookings);
router.route("/addresses/list").post(listAddresses);
router.route("/categories/schedule").post(scheduleCategories);
router.post("/trips/restore", restoreTrips);
router.post("/bookings/reassign", reassignBookings);
router.use("/discounts", approveDiscountsRouter);
router.post("/vehicles/batch", batchVehiclesModule.batchVehicles);
router.post("/vehicles/batch/draft", batchVehiclesModule.storeBatchVehicles);
router.post("/expenses/submit", submitExpensesModule.submitExpenses);
router.use("/dispatches", prioritizeDispatchesRouter);
router.post("/carts/unlock", unlockCartsModule.unlockCarts);
router.route("/badges/archive").post(archiveBadges);
router.route("/listings/confirm").post(confirmListings);
router.use("/vehicles", activateVehiclesRouter);
router.route("/budgets/resume").post(resumeBudgets);
router.route("/proposals/review").post(reviewProposals);
router.post("/purchases/reconcile", reconcilePurchasesModule.reconcilePurchases);
router.route("/batches/transfer").post(transferBatches);
router.use("/proposals", unlockProposalsRouter);
router.post("/agreements/suspend", suspendAgreementsModule.suspendAgreements);
router.use("/shipments", transferShipmentsRouter);
router.post("/prescriptions/rate", ratePrescriptions);
router.post("/products/schedule", scheduleProductsModule.scheduleProducts);
router.post("/products/schedule/draft", scheduleProductsModule.storeScheduleProducts);
router.route("/prices/update").post(updatePrices);
router.post("/campaigns/reschedule", rescheduleCampaignsModule.rescheduleCampaigns);
router.post("/dispatches/reschedule", rescheduleDispatches);
router.post("/partners/hold", holdPartnersModule.holdPartners);
router.post("/warranties/extend", extendWarrantiesModule.extendWarranties);
router.use("/orders", submitOrdersRouter);
router.post("/carts/tally", tallyCartsModule.tallyCarts);
router.post("/carts/tally/draft", tallyCartsModule.storeTallyCarts);
router.route("/events/reopen").post(reopenEvents);
router.route("/installments/create").post(createInstallments);
router.use("/discounts", resumeDiscountsRouter);
router.post("/venues/prioritize", prioritizeVenuesModule.prioritizeVenues);
router.post("/lessons/lock", lockLessons);
router.post("/transfers/rank", rankTransfersModule.rankTransfers);
router.route("/products/prioritize").post(prioritizeProducts);
router.post("/badges/batch", batchBadgesModule.batchBadges);
router.post("/customers/rank", rankCustomersModule.rankCustomers);
router.post("/purchases/schedule", schedulePurchasesModule.schedulePurchases);
router.use("/packages", publishPackagesRouter);
router.route("/claims/create").post(createClaims);
router.post("/vendors/close", closeVendorsModule.closeVendors);
router.post("/customers/reassign", reassignCustomersModule.reassignCustomers);
router.route("/memberships/notify").post(notifyMemberships);
router.post("/carriers/assign", assignCarriers);
router.route("/registrations/schedule").post(scheduleRegistrations);
router.route("/allocations/confirm").post(confirmAllocations);
router.route("/ratings/review").post(reviewRatings);
router.post("/projects/settle", settleProjects);
router.post("/benefits/estimate", estimateBenefitsModule.estimateBenefits);
router.use("/trips", settleTripsRouter);
router.post("/refunds/resume", resumeRefundsModule.resumeRefunds);
router.post("/badges/update", updateBadgesModule.updateBadges);
router.use("/invoices", closeInvoicesRouter);
router.route("/purchases/rate").post(ratePurchases);
router.route("/menus/rate").post(rateMenus);
router.route("/credits/finalize").post(finalizeCredits);
router.post("/tickets/estimate", estimateTickets);
router.post("/reviews/extend", extendReviews);
router.post("/payouts/notify", notifyPayoutsModule.notifyPayouts);
router.route("/tasks/tally").post(tallyTasks);
router.post("/addresses/summarize", summarizeAddresses);
router.use("/units", rankUnitsRouter);
router.post("/projects/reserve", reserveProjects);
router.post("/trips/list", listTripsModule.listTrips);
router.post("/donations/estimate", estimateDonations);
router.post("/projects/restore", restoreProjectsModule.restoreProjects);
router.route("/partners/tally").post(tallyPartners);
router.use("/venues", mergeVenuesRouter);
router.post("/balances/merge", mergeBalances);
router.route("/grants/resume").post(resumeGrants);
router.route("/channels/assign").post(assignChannels);
router.route("/collections/split").post(splitCollections);
router.post("/projects/confirm", confirmProjects);
router.post("/jobs/settle/:id", settleJobs);
router.route("/categories/reconcile").post(reconcileCategories);
router.use("/balances", updateBalancesRouter);
router.route("/subscriptions/batch").post(batchSubscriptions);
router.route("/stores/estimate").post(estimateStores);
router.route("/carts/submit").post(submitCarts);
router.use("/proposals", resumeProposalsRouter);
router.route("/prescriptions/update").post(updatePrescriptions);
router.route("/shifts/detail").post(detailShifts);
router.post("/bids/reassign", reassignBids);
router.use("/terms", planTermsRouter);
router.use("/lots", pauseLotsRouter);
router.post("/refunds/assign", assignRefundsModule.assignRefunds);
router.post("/plans/rate", ratePlansModule.ratePlans);
router.use("/wishlists", tallyWishlistsRouter);
router.use("/menus", trackMenusRouter);
router.post("/payments/duplicate", duplicatePaymentsModule.duplicatePayments);
router.use("/seasons", pauseSeasonsRouter);
router.post("/payments/split", splitPaymentsModule.splitPayments);
router.post("/courses/reschedule", rescheduleCourses);
router.route("/bookings/prioritize").post(prioritizeBookings);
router.post("/bookings/track", trackBookings);
router.post("/payouts/extend", extendPayouts);
router.post("/seasons/submit", submitSeasonsModule.submitSeasons);
router.post("/seasons/submit/draft", submitSeasonsModule.storeSubmitSeasons);
router.route("/loans/reopen").post(reopenLoans);
router.use("/surveys", extendSurveysRouter);
router.post("/collections/estimate", estimateCollectionsModule.estimateCollections);
router.post("/accounts/rank", rankAccountsModule.rankAccounts);
router.post("/carriers/detail", detailCarriersModule.detailCarriers);
router.use("/forecasts", resumeForecastsRouter);
router.route("/menus/pause").post(pauseMenus);
router.post("/agreements/close", closeAgreementsModule.closeAgreements);
router.post("/partners/reconcile", reconcilePartners);
router.post("/deliveries/reserve", reserveDeliveriesModule.reserveDeliveries);
router.route("/discounts/reserve").post(reserveDiscounts);
router.use("/rentals", updateRentalsRouter);
router.route("/enrollments/close").post(closeEnrollments);
router.post("/warranties/reconcile", reconcileWarrantiesModule.reconcileWarranties);
router.post("/warranties/reconcile/draft", reconcileWarrantiesModule.storeReconcileWarranties);
router.use("/vehicles", cancelVehiclesRouter);
router.use("/carriers", restoreCarriersRouter);
router.post("/stores/duplicate", duplicateStores);
router.route("/benefits/merge").post(mergeBenefits);
router.route("/seasons/publish").post(publishSeasons);
router.use("/fulfillments", finalizeFulfillmentsRouter);
router.post("/rosters/pin", pinRosters);
router.route("/carriers/split").post(splitCarriers);
router.use("/orders", tallyOrdersRouter);
router.route("/returns/show").post(showReturns);
router.post("/leases/reopen", reopenLeasesModule.reopenLeases);
router.route("/addresses/lock").post(lockAddresses);
router.post("/jobs/assign", assignJobs);
router.use("/invoices", rescheduleInvoicesRouter);
router.post("/carts/reconcile", reconcileCarts);
router.post("/bookings/review", reviewBookingsModule.reviewBookings);
router.post("/customers/summarize", summarizeCustomers);
router.post("/rewards/rate", rateRewardsModule.rateRewards);
router.route("/visits/estimate").post(estimateVisits);
router.post("/deposits/pin", pinDeposits);
router.route("/deposits/extend").post(extendDeposits);
router.post("/lots/create", createLotsModule.createLots);
router.use("/discounts", notifyDiscountsRouter);
router.post("/installments/batch", batchInstallments);
router.use("/donations", unlockDonationsRouter);
router.post("/invoices/schedule/:id", scheduleInvoicesModule.scheduleInvoices);
router.post("/ratings/list", listRatings);
router.post("/ratings/list/draft", storeListRatings);
router.post("/products/track", trackProducts);
router.route("/packages/hold").post(holdPackages);
router.route("/leads/rate").post(rateLeads);
router.use("/deposits", activateDepositsRouter);
router.post("/prices/archive", archivePrices);
router.post("/shipments/show", showShipments);
router.post("/shipments/show/draft", storeShowShipments);
router.post("/grants/list", listGrants);
router.post("/payments/tally/:id", tallyPaymentsModule.tallyPayments);
router.post("/guests/list", listGuestsModule.listGuests);
router.post("/workorders/summarize", summarizeWorkordersModule.summarizeWorkorders);
router.post("/trainings/close", closeTrainingsModule.closeTrainings);
router.post("/projects/update", updateProjectsModule.updateProjects);
router.route("/grants/batch").post(batchGrants);
router.post("/carriers/review", reviewCarriersModule.reviewCarriers);
router.use("/patients", archivePatientsRouter);
router.post("/prescriptions/submit", submitPrescriptionsModule.submitPrescriptions);
router.post("/agreements/pause", pauseAgreements);
router.post("/collections/suspend", suspendCollectionsModule.suspendCollections);
router.route("/addresses/pause").post(pauseAddresses);
router.post("/campaigns/hold", holdCampaigns);
router.post("/balances/schedule", scheduleBalances);
router.post("/visits/batch", batchVisits);
router.route("/grants/reconcile").post(reconcileGrants);
router.route("/partners/price").post(pricePartners);
router.post("/installments/price", priceInstallments);
router.post("/tasks/transfer", transferTasks);
router.post("/installments/merge", mergeInstallments);
router.post("/purchases/pin", pinPurchases);
router.post("/purchases/pin/draft", storePinPurchases);
router.post("/listings/lock", lockListingsModule.lockListings);
router.post("/benefits/archive", archiveBenefits);
router.post("/pledges/settle", settlePledges);
router.use("/carriers", activateCarriersRouter);
router.use("/itineraries", assignItinerariesRouter);
router.post("/agreements/create", createAgreements);
router.route("/units/unlock").post(unlockUnits);
router.use("/coupons", notifyCouponsRouter);
router.use("/credits", approveCreditsRouter);
router.post("/jobs/rank", rankJobs);
router.post("/customers/estimate/:id", estimateCustomersModule.estimateCustomers);
router.route("/registrations/duplicate/:id").post(duplicateRegistrations);
router.post("/pledges/pause", pausePledges);
router.route("/carts/estimate").post(estimateCarts);
router.post("/estimates/list", listEstimatesModule.listEstimates);
router.post("/carts/reschedule", rescheduleCartsModule.rescheduleCarts);
router.post("/stores/tally", tallyStoresModule.tallyStores);
router.use("/benefits", showBenefitsRouter);
router.route("/articles/publish").post(publishArticles);
router.use("/agreements", archiveAgreementsRouter);
router.post("/dispatches/reassign", reassignDispatchesModule.reassignDispatches);
router.post("/donations/publish", publishDonationsModule.publishDonations);
router.post("/proposals/approve", approveProposalsModule.approveProposals);
router.post("/batches/rate", rateBatchesModule.rateBatches);
router.post("/transfers/restore", restoreTransfers);
router.route("/dispatches/pause").post(pauseDispatches);
router.post("/purchases/track", trackPurchasesModule.trackPurchases);
router.post("/assets/assign", assignAssets);
router.route("/benefits/assign/:id").post(assignBenefits);
router.use("/timesheets", pauseTimesheetsRouter);
router.route("/expenses/suspend").post(suspendExpenses);
router.use("/balances", finalizeBalancesRouter);
router.route("/visits/rate/:id").post(rateVisits);
router.post("/subscriptions/hold", holdSubscriptionsModule.holdSubscriptions);
router.post("/ratings/split", splitRatings);
router.route("/allocations/summarize").post(summarizeAllocations);
router.post("/invoices/finalize", finalizeInvoicesModule.finalizeInvoices);
router.use("/proposals", submitProposalsRouter);
router.post("/vendors/transfer", transferVendorsModule.transferVendors);
router.post("/milestones/reassign", reassignMilestonesModule.reassignMilestones);
router.post("/trips/confirm", confirmTrips);
router.route("/lots/prioritize").post(prioritizeLots);
router.use("/surveys", rateSurveysRouter);
router.post("/periods/restore", restorePeriodsModule.restorePeriods);
router.post("/enrollments/create", createEnrollmentsModule.createEnrollments);
router.post("/rentals/resume", resumeRentalsModule.resumeRentals);
router.post("/vouchers/plan", planVouchers);
router.post("/installments/track", trackInstallments);
router.route("/payments/lock").post(lockPayments);
router.route("/orders/reschedule").post(rescheduleOrders);
router.route("/loans/summarize").post(summarizeLoans);
router.route("/events/notify").post(notifyEvents);
router.post("/pledges/rank", rankPledgesModule.rankPledges);
router.post("/fleets/summarize", summarizeFleets);
router.route("/locations/publish").post(publishLocations);
router.post("/bids/duplicate", duplicateBidsModule.duplicateBids);
router.route("/claims/finalize").post(finalizeClaims);
router.post("/itineraries/reassign", reassignItineraries);
router.post("/kits/pause", pauseKitsModule.pauseKits);
router.route("/tenants/estimate").post(estimateTenants);
router.use("/assets", planAssetsRouter);
router.use("/memberships", duplicateMembershipsRouter);
router.route("/trainings/reschedule").post(rescheduleTrainings);
router.use("/refunds", restoreRefundsRouter);
router.use("/workorders", duplicateWorkordersRouter);
router.route("/memberships/schedule").post(scheduleMemberships);
router.post("/rentals/close", closeRentals);
router.use("/categories", cancelCategoriesRouter);
router.route("/accounts/estimate").post(estimateAccounts);
router.post("/loans/update", updateLoans);
router.post("/jobs/summarize", summarizeJobsModule.summarizeJobs);
router.post("/partners/resume", resumePartners);
router.route("/prescriptions/transfer").post(transferPrescriptions);
router.use("/rosters", scheduleRostersRouter);
router.post("/loans/reserve", reserveLoans);
router.route("/tenants/rank").post(rankTenants);
router.route("/tenants/rank/draft").post(storeRankTenants);
router.route("/accounts/update").post(updateAccounts);
router.post("/registrations/batch/:id", batchRegistrations);
router.route("/terms/submit").post(submitTerms);
router.use("/payments", planPaymentsRouter);
router.post("/carriers/update", updateCarriers);
router.use("/refunds", confirmRefundsRouter);
router.use("/claims", splitClaimsRouter);
router.route("/subscriptions/reopen").post(reopenSubscriptions);
router.route("/parcels/resume").post(resumeParcels);
router.post("/wishlists/batch", batchWishlists);
router.post("/milestones/extend", extendMilestonesModule.extendMilestones);
router.use("/subscriptions", lockSubscriptionsRouter);
router.post("/deliveries/cancel", cancelDeliveries);
router.use("/packages", reschedulePackagesRouter);
router.use("/invoices", tallyInvoicesRouter);
router.post("/assets/hold", holdAssets);
router.post("/deposits/finalize", finalizeDeposits);
router.route("/customers/schedule").post(scheduleCustomers);
router.post("/appointments/cancel", cancelAppointments);
router.post("/partners/unlock", unlockPartnersModule.unlockPartners);
router.post("/guests/pin/:id", pinGuests);
router.route("/trips/assign").post(assignTrips);
router.route("/trips/assign/draft").post(storeAssignTrips);
router.post("/invoices/restore", restoreInvoicesModule.restoreInvoices);
router.post("/kits/close", closeKitsModule.closeKits);
router.route("/contacts/detail").post(detailContacts);
router.post("/coupons/lock", lockCoupons);
router.route("/subscriptions/finalize").post(finalizeSubscriptions);
router.use("/products", closeProductsRouter);
router.post("/tenants/activate", activateTenantsModule.activateTenants);
router.route("/warranties/restore").post(restoreWarranties);
router.post("/badges/rate/:id", rateBadges);
router.route("/drivers/summarize").post(summarizeDrivers);
router.route("/suppliers/unlock").post(unlockSuppliers);
router.use("/facilities", suspendFacilitiesRouter);
router.post("/transfers/pause", pauseTransfersModule.pauseTransfers);
router.post("/refunds/create", createRefundsModule.createRefunds);
router.use("/prices", createPricesRouter);
router.post("/enrollments/pin", pinEnrollmentsModule.pinEnrollments);
router.post("/contacts/cancel", cancelContacts);
router.post("/kits/suspend", suspendKitsModule.suspendKits);
router.post("/wishlists/transfer", transferWishlistsModule.transferWishlists);
router.use("/enrollments", suspendEnrollmentsRouter);
router.use("/drivers", cancelDriversRouter);
router.post("/suppliers/estimate", estimateSuppliersModule.estimateSuppliers);
router.post("/benefits/review", reviewBenefits);
router.post("/stores/reserve", reserveStoresModule.reserveStores);
router.post("/coupons/reopen", reopenCouponsModule.reopenCoupons);
router.route("/warranties/pin").post(pinWarranties);
router.post("/vehicles/submit", submitVehicles);
router.use("/rewards", prioritizeRewardsRouter);
router.post("/courses/suspend", suspendCoursesModule.suspendCourses);
router.use("/proposals", cancelProposalsRouter);
router.use("/fleets", resumeFleetsRouter);
router.route("/accounts/submit").post(submitAccounts);
router.post("/units/reserve", reserveUnitsModule.reserveUnits);
router.post("/units/reserve/draft", reserveUnitsModule.storeReserveUnits);
router.route("/bookings/tally").post(tallyBookings);
router.route("/claims/assign").post(assignClaims);
router.route("/segments/submit").post(submitSegments);
router.post("/lots/reopen", reopenLotsModule.reopenLots);
router.route("/assets/notify").post(notifyAssets);
router.post("/channels/schedule", scheduleChannels);
router.use("/inspections", mergeInspectionsRouter);
router.route("/reservations/cancel/:id").post(cancelReservations);
router.route("/batches/archive").post(archiveBatches);
router.use("/tickets", settleTicketsRouter);
router.post("/budgets/reconcile", reconcileBudgets);
router.use("/rosters", assignRostersRouter);
router.use("/payments", extendPaymentsRouter);
router.use("/patients", approvePatientsRouter);
router.post("/surveys/close", closeSurveysModule.closeSurveys);
router.post("/vendors/reassign", reassignVendorsModule.reassignVendors);
router.post("/portfolios/summarize", summarizePortfoliosModule.summarizePortfolios);
router.route("/teams/approve").post(approveTeams);
router.use("/venues", resumeVenuesRouter);
router.use("/articles", updateArticlesRouter);
router.use("/units", reconcileUnitsRouter);
router.route("/contracts/plan").post(planContracts);
router.route("/quotes/cancel").post(cancelQuotes);
router.post("/prescriptions/create", createPrescriptionsModule.createPrescriptions);
router.use("/bids", resumeBidsRouter);
router.use("/vendors", createVendorsRouter);
router.use("/devices", showDevicesRouter);
router.use("/shifts", createShiftsRouter);
router.post("/drivers/resume", resumeDriversModule.resumeDrivers);
router.route("/lessons/split").post(splitLessons);
router.post("/carriers/suspend", suspendCarriers);
router.post("/plans/reconcile", reconcilePlansModule.reconcilePlans);
router.route("/parcels/transfer").post(transferParcels);
router.route("/shipments/archive").post(archiveShipments);
router.post("/leads/create", createLeadsModule.createLeads);
router.post("/trips/tally", tallyTripsModule.tallyTrips);
router.post("/trips/tally/draft", tallyTripsModule.storeTallyTrips);
router.use("/leads", lockLeadsRouter);
router.post("/pledges/lock", lockPledgesModule.lockPledges);
router.use("/leads", confirmLeadsRouter);
router.route("/milestones/create").post(createMilestones);
router.post("/receipts/reassign", reassignReceipts);
router.route("/partners/confirm").post(confirmPartners);
router.route("/plans/approve").post(approvePlans);
router.route("/credits/prioritize").post(prioritizeCredits);
router.route("/credits/prioritize/draft").post(storePrioritizeCredits);
router.use("/carts", publishCartsRouter);
router.route("/deposits/price").post(priceDeposits);
router.use("/prescriptions", archivePrescriptionsRouter);
router.use("/payouts", listPayoutsRouter);
router.post("/shipments/reserve", reserveShipments);
router.post("/coupons/detail", detailCouponsModule.detailCoupons);
router.route("/facilities/archive").post(archiveFacilities);
router.route("/suppliers/cancel").post(cancelSuppliers);
router.post("/discounts/prioritize", prioritizeDiscounts);
router.post("/parcels/publish", publishParcels);
router.post("/events/resume", resumeEventsModule.resumeEvents);
router.route("/donations/confirm").post(confirmDonations);
router.route("/projects/approve").post(approveProjects);
router.route("/listings/track").post(trackListings);
router.route("/listings/track/draft").post(storeTrackListings);
router.post("/itineraries/price", priceItinerariesModule.priceItineraries);
router.post("/badges/estimate", estimateBadges);
router.use("/locations", reassignLocationsRouter);
router.post("/drivers/show", showDrivers);
router.post("/loans/detail", detailLoansModule.detailLoans);
router.post("/receipts/pin", pinReceiptsModule.pinReceipts);
router.post("/proposals/activate", activateProposalsModule.activateProposals);
router.post("/warehouses/list", listWarehousesModule.listWarehouses);
router.post("/registrations/track", trackRegistrationsModule.trackRegistrations);
router.post("/workorders/hold", holdWorkorders);
router.route("/listings/summarize/:id").post(summarizeListings);
router.post("/returns/suspend", suspendReturns);
router.route("/enrollments/resume").post(resumeEnrollments);
router.post("/appointments/close", closeAppointments);
router.route("/periods/reconcile").post(reconcilePeriods);
router.route("/periods/reconcile/draft").post(storeReconcilePeriods);
router.use("/bids", transferBidsRouter);
const routeTable = [
  { path: "/tasks/unlock", handler: unlockTasksModule.unlockTasks },
  { path: "/leases/finalize", handler: finalizeLeasesModule.finalizeLeases },
  { path: "/clinics/publish", handler: publishClinicsModule.publishClinics },
  { path: "/purchases/prioritize", handler: prioritizePurchasesModule.prioritizePurchases },
  { path: "/pledges/notify", handler: notifyPledgesModule.notifyPledges },
  { path: "/payments/update", handler: updatePaymentsModule.updatePayments },
  { path: "/accounts/price", handler: priceAccountsModule.priceAccounts },
  { path: "/departments/reschedule", handler: rescheduleDepartmentsModule.rescheduleDepartments },
  { path: "/departments/pause", handler: pauseDepartmentsModule.pauseDepartments },
  { path: "/prescriptions/confirm", handler: confirmPrescriptionsModule.confirmPrescriptions },
  { path: "/refunds/prioritize", handler: prioritizeRefundsModule.prioritizeRefunds },
  { path: "/lots/duplicate", handler: duplicateLotsModule.duplicateLots },
  { path: "/positions/rank", handler: rankPositionsModule.rankPositions },
  { path: "/devices/confirm", handler: confirmDevicesModule.confirmDevices },
  { path: "/contacts/update", handler: updateContactsModule.updateContacts },
  { path: "/branches/cancel", handler: cancelBranchesModule.cancelBranches },
  { path: "/customers/split", handler: splitCustomersModule.splitCustomers },
  { path: "/addresses/review", handler: reviewAddressesModule.reviewAddresses },
  { path: "/purchases/settle", handler: settlePurchasesModule.settlePurchases },
  { path: "/milestones/estimate", handler: estimateMilestonesModule.estimateMilestones },
  { path: "/addresses/reconcile", handler: reconcileAddressesModule.reconcileAddresses },
  { path: "/contracts/detail", handler: detailContractsModule.detailContracts },
  { path: "/appointments/pause", handler: pauseAppointmentsModule.pauseAppointments },
  { path: "/campaigns/approve", handler: approveCampaignsModule.approveCampaigns },
  { path: "/prescriptions/list", handler: listPrescriptionsModule.listPrescriptions },
  { path: "/receipts/duplicate", handler: duplicateReceiptsModule.duplicateReceipts },
  { path: "/purchases/reopen", handler: reopenPurchasesModule.reopenPurchases },
  { path: "/portfolios/create/:id", handler: createPortfoliosModule.createPortfolios },
  { path: "/clinics/close", handler: closeClinicsModule.closeClinics },
  { path: "/clinics/close/draft", handler: closeClinicsModule.storeCloseClinics },
  { path: "/contracts/estimate/:id", handler: estimateContractsModule.estimateContracts },
  { path: "/fleets/prioritize", handler: prioritizeFleetsModule.prioritizeFleets },
  { path: "/milestones/restore", handler: restoreMilestonesModule.restoreMilestones },
  { path: "/trips/prioritize", handler: prioritizeTripsModule.prioritizeTrips },
  { path: "/rosters/transfer", handler: transferRostersModule.transferRosters },
  { path: "/appointments/archive", handler: archiveAppointmentsModule.archiveAppointments },
  { path: "/seasons/detail", handler: detailSeasonsModule.detailSeasons },
  { path: "/enrollments/summarize", handler: summarizeEnrollmentsModule.summarizeEnrollments },
  { path: "/menus/prioritize", handler: prioritizeMenusModule.prioritizeMenus },
  { path: "/segments/approve", handler: approveSegmentsModule.approveSegments },
  { path: "/events/lock", handler: lockEventsModule.lockEvents },
  { path: "/drivers/track", handler: trackDriversModule.trackDrivers },
  { path: "/events/review", handler: reviewEventsModule.reviewEvents },
  { path: "/timesheets/review", handler: reviewTimesheetsModule.reviewTimesheets },
  { path: "/packages/track/:id", handler: trackPackagesModule.trackPackages },
  { path: "/locations/resume", handler: resumeLocationsModule.resumeLocations },
  { path: "/benefits/batch", handler: batchBenefitsModule.batchBenefits },
  { path: "/teams/batch", handler: batchTeamsModule.batchTeams },
  { path: "/orders/show", handler: showOrdersModule.showOrders },
  { path: "/carts/pin", handler: pinCartsModule.pinCarts },
  { path: "/batches/merge", handler: mergeBatchesModule.mergeBatches },
  { path: "/balances/hold", handler: holdBalancesModule.holdBalances },
  { path: "/registrations/activate", handler: activateRegistrationsModule.activateRegistrations },
  { path: "/drivers/confirm/:id", handler: confirmDriversModule.confirmDrivers },
  { path: "/refunds/update", handler: updateRefundsModule.updateRefunds },
  { path: "/surveys/rank", handler: rankSurveysModule.rankSurveys },
  { path: "/devices/unlock/:id", handler: unlockDevicesModule.unlockDevices },
  { path: "/bids/pin", handler: pinBidsModule.pinBids },
  { path: "/coupons/reserve", handler: reserveCouponsModule.reserveCoupons },
  { path: "/suppliers/extend", handler: extendSuppliersModule.extendSuppliers },
  { path: "/periods/prioritize", handler: prioritizePeriodsModule.prioritizePeriods },
  { path: "/articles/reconcile", handler: reconcileArticlesModule.reconcileArticles },
  { path: "/subscriptions/duplicate", handler: duplicateSubscriptionsModule.duplicateSubscriptions },
  { path: "/guests/confirm", handler: confirmGuestsModule.confirmGuests },
  { path: "/donations/merge", handler: mergeDonationsModule.mergeDonations },
  { path: "/ratings/archive", handler: archiveRatingsModule.archiveRatings },
  { path: "/categories/activate", handler: activateCategoriesModule.activateCategories },
  { path: "/registrations/update", handler: updateRegistrationsModule.updateRegistrations },
  { path: "/registrations/hold", handler: holdRegistrationsModule.holdRegistrations },
  { path: "/collections/cancel", handler: cancelCollectionsModule.cancelCollections },
  { path: "/jobs/list", handler: listJobsModule.listJobs },
  { path: "/registrations/confirm", handler: confirmRegistrationsModule.confirmRegistrations },
  { path: "/installments/close/:id", handler: closeInstallmentsModule.closeInstallments },
  { path: "/purchases/transfer", handler: transferPurchasesModule.transferPurchases },
  { path: "/terms/close", handler: closeTermsModule.closeTerms },
  { path: "/contacts/schedule", handler: scheduleContactsModule.scheduleContacts },
  { path: "/bids/reserve", handler: reserveBidsModule.reserveBids },
  { path: "/assets/track", handler: trackAssetsModule.trackAssets },
  { path: "/warranties/publish", handler: publishWarrantiesModule.publishWarranties },
  { path: "/venues/hold", handler: holdVenuesModule.holdVenues },
  { path: "/memberships/assign", handler: assignMembershipsModule.assignMemberships },
  { path: "/teams/merge", handler: mergeTeamsModule.mergeTeams },
  { path: "/deposits/split", handler: splitDepositsModule.splitDeposits },
  { path: "/payouts/prioritize", handler: prioritizePayoutsModule.prioritizePayouts },
  { path: "/warehouses/track", handler: trackWarehousesModule.trackWarehouses },
  { path: "/returns/finalize", handler: finalizeReturnsModule.finalizeReturns },
  { path: "/shifts/schedule", handler: scheduleShiftsModule.scheduleShifts },
  { path: "/channels/merge", handler: mergeChannelsModule.mergeChannels },
  { path: "/purchases/reschedule", handler: reschedulePurchasesModule.reschedulePurchases },
  { path: "/workorders/cancel", handler: cancelWorkordersModule.cancelWorkorders },
  { path: "/courses/duplicate", handler: duplicateCoursesModule.duplicateCourses },
  { path: "/fulfillments/extend", handler: extendFulfillmentsModule.extendFulfillments },
  { path: "/segments/transfer", handler: transferSegmentsModule.transferSegments },
  { path: "/departments/review", handler: reviewDepartmentsModule.reviewDepartments },
  { path: "/estimates/lock", handler: lockEstimatesModule.lockEstimates },
  { path: "/bids/rank", handler: rankBidsModule.rankBids },
  { path: "/itineraries/restore", handler: restoreItinerariesModule.restoreItineraries },
  { path: "/ratings/notify", handler: notifyRatingsModule.notifyRatings },
  { path: "/tenants/tally", handler: tallyTenantsModule.tallyTenants },
  { path: "/timesheets/unlock", handler: unlockTimesheetsModule.unlockTimesheets },
  { path: "/trainings/create", handler: createTrainingsModule.createTrainings },
  { path: "/accounts/schedule", handler: scheduleAccountsModule.scheduleAccounts },
  { path: "/agreements/assign", handler: assignAgreementsModule.assignAgreements },
  { path: "/payouts/resume", handler: resumePayoutsModule.resumePayouts },
  { path: "/courses/batch", handler: batchCoursesModule.batchCourses },
  { path: "/addresses/split", handler: splitAddressesModule.splitAddresses },
  { path: "/departments/summarize", handler: summarizeDepartmentsModule.summarizeDepartments },
  { path: "/portfolios/merge", handler: mergePortfoliosModule.mergePortfolios },
  { path: "/positions/estimate", handler: estimatePositionsModule.estimatePositions },
  { path: "/pickups/approve", handler: approvePickupsModule.approvePickups },
  { path: "/jobs/lock", handler: lockJobsModule.lockJobs },
  { path: "/assets/summarize/:id", handler: summarizeAssetsModule.summarizeAssets },
  { path: "/categories/track", handler: trackCategoriesModule.trackCategories },
  { path: "/portfolios/publish", handler: publishPortfoliosModule.publishPortfolios },
  { path: "/warehouses/close", handler: closeWarehousesModule.closeWarehouses },
  { path: "/periods/rank", handler: rankPeriodsModule.rankPeriods },
  { path: "/terms/hold", handler: holdTermsModule.holdTerms },
  { path: "/products/unlock", handler: unlockProductsModule.unlockProducts },
  { path: "/agreements/list", handler: listAgreementsModule.listAgreements },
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
