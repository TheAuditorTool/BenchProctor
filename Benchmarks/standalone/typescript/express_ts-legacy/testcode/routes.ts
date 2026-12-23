import { Router } from "express";
import * as finalizeDonationsModule from "./benchmark_test_00001";
import resumeStores from "./benchmark_test_00002";
import * as closeUnitsModule from "./benchmark_test_00003";
import rateMembershipsRouter from "./benchmark_test_00004";
import approvePositionsRouter from "./benchmark_test_00005";
import * as activateBenefitsModule from "./benchmark_test_00006";
import * as rescheduleTeamsModule from "./benchmark_test_00007";
import splitRefunds from "./benchmark_test_00008";
import * as approveExpensesModule from "./benchmark_test_00009";
import { batchTasks } from "./benchmark_test_00010";
import lockDeliveries from "./benchmark_test_00011";
import * as archiveFleetsModule from "./benchmark_test_00012";
import batchArticlesRouter from "./benchmark_test_00013";
import * as reserveDevicesModule from "./benchmark_test_00015";
import duplicateGuests from "./benchmark_test_00016";
import { reviewUnits } from "./benchmark_test_00017";
import assignTrainingsRouter from "./benchmark_test_00018";
import * as prioritizeEventsModule from "./benchmark_test_00019";
import { splitTenants } from "./benchmark_test_00020";
import planExpensesRouter from "./benchmark_test_00021";
import * as rescheduleOrdersModule from "./benchmark_test_00022";
import mergeVehiclesRouter from "./benchmark_test_00023";
import { summarizeDonations } from "./benchmark_test_00024";
import duplicateTripsRouter from "./benchmark_test_00026";
import * as restoreWishlistsModule from "./benchmark_test_00027";
import reassignCollectionsRouter from "./benchmark_test_00028";
import notifyExpensesRouter from "./benchmark_test_00029";
import * as rankTransfersModule from "./benchmark_test_00030";
import estimateBenefits from "./benchmark_test_00031";
import updateMilestones from "./benchmark_test_00032";
import * as rescheduleSuppliersModule from "./benchmark_test_00033";
import * as detailFulfillmentsModule from "./benchmark_test_00035";
import * as submitDriversModule from "./benchmark_test_00036";
import * as listTripsModule from "./benchmark_test_00037";
import resumePatients from "./benchmark_test_00038";
import reconcileSegmentsRouter from "./benchmark_test_00039";
import notifyDispatchesRouter from "./benchmark_test_00040";
import rateAppointments from "./benchmark_test_00041";
import duplicateEnrollmentsRouter from "./benchmark_test_00042";
import trackPositionsRouter from "./benchmark_test_00044";
import notifyPrices from "./benchmark_test_00046";
import { reviewTasks } from "./benchmark_test_00047";
import listVehiclesRouter from "./benchmark_test_00049";
import reservePayments from "./benchmark_test_00050";
import unlockReceiptsRouter from "./benchmark_test_00051";
import pinPortfolios from "./benchmark_test_00052";
import approveStores from "./benchmark_test_00053";
import reassignArticlesRouter from "./benchmark_test_00054";
import listCategories from "./benchmark_test_00055";
import planPaymentsRouter from "./benchmark_test_00056";
import reassignClinics from "./benchmark_test_00058";
import * as reassignTimesheetsModule from "./benchmark_test_00059";
import { reviewFulfillments } from "./benchmark_test_00060";
import listLeasesRouter from "./benchmark_test_00061";
import * as settleTicketsModule from "./benchmark_test_00062";
import * as transferLeadsModule from "./benchmark_test_00064";
import cancelPledgesRouter from "./benchmark_test_00065";
import * as closeTripsModule from "./benchmark_test_00066";
import listSeasons from "./benchmark_test_00067";
import confirmWishlists from "./benchmark_test_00068";
import * as mergeLeasesModule from "./benchmark_test_00070";
import * as reconcileAssetsModule from "./benchmark_test_00071";
import { batchTickets } from "./benchmark_test_00073";
import * as cancelKitsModule from "./benchmark_test_00074";
import * as trackVisitsModule from "./benchmark_test_00075";
import * as reconcileMilestonesModule from "./benchmark_test_00076";
import * as settleLocationsModule from "./benchmark_test_00077";
import { mergeDonations } from "./benchmark_test_00078";
import { assignLeads } from "./benchmark_test_00080";
import transferPurchases from "./benchmark_test_00081";
import * as trackCollectionsModule from "./benchmark_test_00082";
import * as rescheduleAddressesModule from "./benchmark_test_00083";
import holdShipmentsRouter from "./benchmark_test_00085";
import cancelPrescriptions from "./benchmark_test_00086";
import * as unlockLessonsModule from "./benchmark_test_00087";
import { lockBenefits } from "./benchmark_test_00089";
import priceLots from "./benchmark_test_00090";
import * as activateCoursesModule from "./benchmark_test_00091";
import * as mergeProductsModule from "./benchmark_test_00093";
import * as submitRefundsModule from "./benchmark_test_00094";
import estimateShifts from "./benchmark_test_00095";
import * as notifyFleetsModule from "./benchmark_test_00096";
import extendPeriods from "./benchmark_test_00097";
import reassignReservations from "./benchmark_test_00098";
import * as pauseFulfillmentsModule from "./benchmark_test_00099";
import { duplicateProjects } from "./benchmark_test_00100";
import * as pauseDispatchesModule from "./benchmark_test_00101";
import pauseDonationsRouter from "./benchmark_test_00102";
import { restoreJobs } from "./benchmark_test_00103";
import updateAllocations from "./benchmark_test_00104";
import * as mergeCategoriesModule from "./benchmark_test_00105";
import showDiscountsRouter from "./benchmark_test_00107";
import * as tallyUnitsModule from "./benchmark_test_00108";
import * as updateProgramsModule from "./benchmark_test_00109";
import * as confirmWorkordersModule from "./benchmark_test_00110";
import archiveInvoices from "./benchmark_test_00111";
import resumeOrdersRouter from "./benchmark_test_00112";
import estimateLocationsRouter from "./benchmark_test_00113";
import * as assignPickupsModule from "./benchmark_test_00114";
import batchInstallmentsRouter from "./benchmark_test_00115";
import reconcileDriversRouter from "./benchmark_test_00116";
import ratePickupsRouter from "./benchmark_test_00117";
import splitDonationsRouter from "./benchmark_test_00118";
import * as tallyPackagesModule from "./benchmark_test_00119";
import * as holdParcelsModule from "./benchmark_test_00120";
import * as pauseInstallmentsModule from "./benchmark_test_00121";
import * as trackLocationsModule from "./benchmark_test_00122";
import holdRosters from "./benchmark_test_00123";
import resumeJobs from "./benchmark_test_00124";
import * as scheduleProgramsModule from "./benchmark_test_00125";
import { notifyRegistrations } from "./benchmark_test_00126";
import splitArticles from "./benchmark_test_00127";
import updateSurveysRouter from "./benchmark_test_00128";
import * as updateParcelsModule from "./benchmark_test_00129";
import * as prioritizeTenantsModule from "./benchmark_test_00131";
import closeDevices from "./benchmark_test_00133";
import trackCourses from "./benchmark_test_00134";
import * as scheduleFulfillmentsModule from "./benchmark_test_00135";
import * as settlePackagesModule from "./benchmark_test_00136";
import mergeTransfers from "./benchmark_test_00137";
import pinQuotesRouter from "./benchmark_test_00138";
import holdCampaignsRouter from "./benchmark_test_00139";
import priceCredits from "./benchmark_test_00140";
import cancelRewardsRouter from "./benchmark_test_00141";
import confirmProductsRouter from "./benchmark_test_00142";
import * as unlockTrainingsModule from "./benchmark_test_00143";
import * as prioritizeAddressesModule from "./benchmark_test_00145";
import * as pauseAssetsModule from "./benchmark_test_00146";
import planFleets from "./benchmark_test_00149";
import * as pinCustomersModule from "./benchmark_test_00150";
import planMenus from "./benchmark_test_00152";
import { duplicateDonations } from "./benchmark_test_00153";
import * as duplicatePlansModule from "./benchmark_test_00155";
import { rateSurveys } from "./benchmark_test_00156";
import reassignReviewsRouter from "./benchmark_test_00157";
import prioritizeSuppliersRouter from "./benchmark_test_00158";
import showBenefits from "./benchmark_test_00160";
import pausePrescriptionsRouter from "./benchmark_test_00161";
import * as assignFleetsModule from "./benchmark_test_00162";
import duplicateDeliveriesRouter from "./benchmark_test_00163";
import { archiveAccounts } from "./benchmark_test_00165";
import * as archiveVenuesModule from "./benchmark_test_00166";
import rankTickets from "./benchmark_test_00167";
import tallyBudgets from "./benchmark_test_00168";
import * as listParcelsModule from "./benchmark_test_00169";
import * as reopenRefundsModule from "./benchmark_test_00170";
import { archiveBalances } from "./benchmark_test_00171";
import notifyPortfoliosRouter from "./benchmark_test_00172";
import finalizeBalancesRouter from "./benchmark_test_00173";
import * as estimateBadgesModule from "./benchmark_test_00174";
import { priceForecasts } from "./benchmark_test_00175";
import * as reopenStoresModule from "./benchmark_test_00176";
import pinPledges from "./benchmark_test_00177";
import { detailWishlists } from "./benchmark_test_00178";
import finalizeWishlists from "./benchmark_test_00179";
import * as finalizeEnrollmentsModule from "./benchmark_test_00180";
import * as settleRatingsModule from "./benchmark_test_00184";
import * as estimateProgramsModule from "./benchmark_test_00185";
import { archiveAllocations } from "./benchmark_test_00186";
import activatePrograms from "./benchmark_test_00188";
import planLessonsRouter from "./benchmark_test_00190";
import * as archiveGuestsModule from "./benchmark_test_00192";
import prioritizeTransfersRouter from "./benchmark_test_00193";
import reconcileContactsRouter from "./benchmark_test_00194";
import * as submitLessonsModule from "./benchmark_test_00195";
import { closeGuests } from "./benchmark_test_00196";
import { publishMilestones } from "./benchmark_test_00198";
import showTasksRouter from "./benchmark_test_00200";
import * as pinParcelsModule from "./benchmark_test_00201";
import * as reassignShiftsModule from "./benchmark_test_00203";
import { reserveVendors } from "./benchmark_test_00204";
import showClaims from "./benchmark_test_00205";
import * as publishTicketsModule from "./benchmark_test_00206";
import * as rateChannelsModule from "./benchmark_test_00208";
import { finalizeAppointments } from "./benchmark_test_00210";
import publishAddresses from "./benchmark_test_00211";
import { reassignSurveys } from "./benchmark_test_00212";
import * as rescheduleProductsModule from "./benchmark_test_00214";
import * as holdTicketsModule from "./benchmark_test_00215";
import suspendCarriers from "./benchmark_test_00216";
import * as archiveReviewsModule from "./benchmark_test_00217";
import resumeEvents from "./benchmark_test_00218";
import summarizePeriodsRouter from "./benchmark_test_00219";
import showCourses from "./benchmark_test_00221";
import * as assignCartsModule from "./benchmark_test_00222";
import * as extendPricesModule from "./benchmark_test_00223";
import * as submitMembershipsModule from "./benchmark_test_00224";
import * as showCampaignsModule from "./benchmark_test_00225";
import * as publishShiftsModule from "./benchmark_test_00227";
import * as reserveRentalsModule from "./benchmark_test_00228";
import * as confirmDonationsModule from "./benchmark_test_00229";
import * as listPortfoliosModule from "./benchmark_test_00230";
import * as reserveRefundsModule from "./benchmark_test_00231";
import reassignListingsRouter from "./benchmark_test_00232";
import { estimateMemberships } from "./benchmark_test_00236";
import * as summarizeReservationsModule from "./benchmark_test_00237";
import * as rescheduleReviewsModule from "./benchmark_test_00238";
import * as createCartsModule from "./benchmark_test_00240";
import * as createRatingsModule from "./benchmark_test_00241";
import * as publishEnrollmentsModule from "./benchmark_test_00242";
import * as tallyPromotionsModule from "./benchmark_test_00245";
import finalizeCustomersRouter from "./benchmark_test_00248";
import extendWishlistsRouter from "./benchmark_test_00249";
import * as submitVehiclesModule from "./benchmark_test_00250";
import * as transferSubscriptionsModule from "./benchmark_test_00251";
import * as trackDiscountsModule from "./benchmark_test_00253";
import approveCoupons from "./benchmark_test_00255";
import duplicateContactsRouter from "./benchmark_test_00256";
import tallyAssets from "./benchmark_test_00258";
import restoreStoresRouter from "./benchmark_test_00259";
import assignPatientsRouter from "./benchmark_test_00260";
import { reopenSubscriptions } from "./benchmark_test_00261";
import rescheduleWorkordersRouter from "./benchmark_test_00262";
import settleDrivers from "./benchmark_test_00264";
import { planChannels } from "./benchmark_test_00265";
import estimateTasks from "./benchmark_test_00266";
import rankDeposits from "./benchmark_test_00267";
import listTeams from "./benchmark_test_00268";
import publishDrivers, { storePublishDrivers } from "./benchmark_test_00269";
import suspendLotsRouter from "./benchmark_test_00271";
import closeGrantsRouter from "./benchmark_test_00274";
import cancelPaymentsRouter from "./benchmark_test_00275";
import planLots from "./benchmark_test_00277";
import summarizePickupsRouter from "./benchmark_test_00278";
import scheduleRentals from "./benchmark_test_00279";
import { summarizePrograms } from "./benchmark_test_00280";
import * as detailShipmentsModule from "./benchmark_test_00281";
import listRentalsRouter from "./benchmark_test_00282";
import * as cancelPickupsModule from "./benchmark_test_00283";
import * as closePricesModule from "./benchmark_test_00284";
import * as finalizeCreditsModule from "./benchmark_test_00285";
import * as reviewVendorsModule from "./benchmark_test_00286";
import * as scheduleVisitsModule from "./benchmark_test_00287";
import * as transferCategoriesModule from "./benchmark_test_00288";
import * as assignClaimsModule from "./benchmark_test_00291";
import { unlockLots } from "./benchmark_test_00292";
import * as splitMenusModule from "./benchmark_test_00293";
import * as detailShiftsModule from "./benchmark_test_00294";
import { createFacilities } from "./benchmark_test_00295";
import { createMenus } from "./benchmark_test_00296";
import prioritizeRegistrations from "./benchmark_test_00297";
import unlockFulfillmentsRouter from "./benchmark_test_00299";
import rateProgramsRouter from "./benchmark_test_00302";
import { trackPrices } from "./benchmark_test_00303";
import planStoresRouter from "./benchmark_test_00304";
import activateTermsRouter from "./benchmark_test_00306";
import suspendRewardsRouter from "./benchmark_test_00307";
import * as detailReceiptsModule from "./benchmark_test_00308";
import notifyShipmentsRouter from "./benchmark_test_00310";
import { extendProjects } from "./benchmark_test_00312";
import notifyVendors from "./benchmark_test_00313";
import detailListingsRouter from "./benchmark_test_00314";
import { tallyListings } from "./benchmark_test_00315";
import holdFacilities from "./benchmark_test_00316";
import planDiscountsRouter from "./benchmark_test_00317";
import activatePlansRouter from "./benchmark_test_00318";
import * as summarizePaymentsModule from "./benchmark_test_00319";
import * as reconcileTicketsModule from "./benchmark_test_00320";
import * as settleParcelsModule from "./benchmark_test_00322";
import * as reopenPositionsModule from "./benchmark_test_00323";
import archiveReceiptsRouter from "./benchmark_test_00324";
import showWarranties from "./benchmark_test_00325";
import * as tallyClinicsModule from "./benchmark_test_00326";
import { cancelProposals } from "./benchmark_test_00327";
import tallyShiftsRouter from "./benchmark_test_00328";
import * as createEventsModule from "./benchmark_test_00330";
import holdLocationsRouter from "./benchmark_test_00331";
import approveMenusRouter from "./benchmark_test_00334";
import reviewPortfolios from "./benchmark_test_00335";
import publishStoresRouter from "./benchmark_test_00336";
import activateJobsRouter from "./benchmark_test_00338";
import createRegistrationsRouter from "./benchmark_test_00340";
import splitVisits from "./benchmark_test_00341";
import * as estimateExpensesModule from "./benchmark_test_00343";
import * as activateMenusModule from "./benchmark_test_00344";
import planLeasesRouter from "./benchmark_test_00345";
import prioritizePackagesRouter from "./benchmark_test_00346";
import * as rankCollectionsModule from "./benchmark_test_00347";
import * as updateDonationsModule from "./benchmark_test_00348";
import { extendDepartments } from "./benchmark_test_00349";
import * as publishArticlesModule from "./benchmark_test_00350";
import * as summarizeRatingsModule from "./benchmark_test_00352";
import { settleProposals } from "./benchmark_test_00354";
import batchAgreements from "./benchmark_test_00355";
import * as resumeMembershipsModule from "./benchmark_test_00356";
import tallyGrants from "./benchmark_test_00357";
import suspendPledges from "./benchmark_test_00359";
import planBadges from "./benchmark_test_00360";
import * as reassignProposalsModule from "./benchmark_test_00362";
import { settlePayments } from "./benchmark_test_00363";
import * as scheduleAccountsModule from "./benchmark_test_00364";
import activateInspectionsRouter from "./benchmark_test_00365";
import archiveSeasonsRouter from "./benchmark_test_00366";
import restoreProjectsRouter from "./benchmark_test_00367";
import reviewCustomers from "./benchmark_test_00369";
import * as restorePositionsModule from "./benchmark_test_00370";
import { reassignWishlists } from "./benchmark_test_00372";
import priceLoans, { storePriceLoans } from "./benchmark_test_00373";
import tallyMenus from "./benchmark_test_00374";
import * as unlockCoursesModule from "./benchmark_test_00375";
import * as submitOrdersModule from "./benchmark_test_00376";
import rankToursRouter from "./benchmark_test_00377";
import rateRostersRouter from "./benchmark_test_00378";
import settleFacilities from "./benchmark_test_00379";
import * as notifyLessonsModule from "./benchmark_test_00380";
import confirmPackages from "./benchmark_test_00382";
import * as createTeamsModule from "./benchmark_test_00383";
import reviewVenues from "./benchmark_test_00384";
import * as closeReviewsModule from "./benchmark_test_00385";
import priceDeliveries from "./benchmark_test_00386";
import * as priceLocationsModule from "./benchmark_test_00388";
import transferKits from "./benchmark_test_00389";
import * as reviewPricesModule from "./benchmark_test_00390";
import * as submitRostersModule from "./benchmark_test_00391";
import * as scheduleTransfersModule from "./benchmark_test_00392";
import { unlockCarriers } from "./benchmark_test_00393";
import * as rescheduleDevicesModule from "./benchmark_test_00394";
import * as activateGuestsModule from "./benchmark_test_00395";
import * as transferPartnersModule from "./benchmark_test_00397";
import * as splitLocationsModule from "./benchmark_test_00400";
import * as notifyJobsModule from "./benchmark_test_00401";
import pausePartners from "./benchmark_test_00402";
import activateRatings from "./benchmark_test_00405";
import notifyLocationsRouter from "./benchmark_test_00406";
import listLocations from "./benchmark_test_00407";
import * as estimatePrescriptionsModule from "./benchmark_test_00408";
import pinDeliveries from "./benchmark_test_00410";
import * as extendClaimsModule from "./benchmark_test_00411";
import * as lockContractsModule from "./benchmark_test_00412";
import trackSurveysRouter from "./benchmark_test_00413";
import publishPickupsRouter from "./benchmark_test_00414";
import * as assignEnrollmentsModule from "./benchmark_test_00415";
import suspendReservations from "./benchmark_test_00416";
import pinRatingsRouter from "./benchmark_test_00417";
import mergeRentals from "./benchmark_test_00418";
import * as finalizeVisitsModule from "./benchmark_test_00419";
import notifyParcels from "./benchmark_test_00421";
import { splitProducts } from "./benchmark_test_00422";
import assignRegistrationsRouter from "./benchmark_test_00423";
import updateWarrantiesRouter from "./benchmark_test_00427";
import * as reopenAddressesModule from "./benchmark_test_00428";
import confirmCustomers from "./benchmark_test_00429";
import extendDeliveries from "./benchmark_test_00430";
import * as batchSegmentsModule from "./benchmark_test_00431";
import closeDonationsRouter from "./benchmark_test_00432";
import { priceDrivers } from "./benchmark_test_00433";
import notifyDeposits from "./benchmark_test_00434";
import suspendBenefits from "./benchmark_test_00435";
import * as scheduleReceiptsModule from "./benchmark_test_00436";
import closeContractsRouter from "./benchmark_test_00437";
import * as reconcilePrescriptionsModule from "./benchmark_test_00438";
import * as prioritizeLeasesModule from "./benchmark_test_00440";
import estimateOrdersRouter from "./benchmark_test_00441";
import listCoupons from "./benchmark_test_00442";
import summarizeMembershipsRouter from "./benchmark_test_00443";
import * as mergeItinerariesModule from "./benchmark_test_00444";
import reviewPurchases from "./benchmark_test_00445";
import { rescheduleBenefits } from "./benchmark_test_00446";
import restoreRegistrationsRouter from "./benchmark_test_00447";
import { estimateSubscriptions } from "./benchmark_test_00448";
import reopenLessonsRouter from "./benchmark_test_00452";
import { assignWarehouses } from "./benchmark_test_00453";
import * as extendForecastsModule from "./benchmark_test_00454";
import summarizeReturns from "./benchmark_test_00455";
import * as transferEventsModule from "./benchmark_test_00456";
import * as extendRefundsModule from "./benchmark_test_00457";
import * as archiveEnrollmentsModule from "./benchmark_test_00458";
import * as listProgramsModule from "./benchmark_test_00459";
import * as duplicateCartsModule from "./benchmark_test_00460";
import splitCreditsRouter from "./benchmark_test_00462";
import * as batchBatchesModule from "./benchmark_test_00463";
import rankGuests from "./benchmark_test_00464";
import settleTerms from "./benchmark_test_00465";
import * as summarizeLeasesModule from "./benchmark_test_00466";
import reserveDrivers from "./benchmark_test_00468";
import notifyBidsRouter from "./benchmark_test_00469";
import reserveWarrantiesRouter from "./benchmark_test_00470";
import createDeliveriesRouter from "./benchmark_test_00471";
import duplicateProducts from "./benchmark_test_00472";
import * as assignProjectsModule from "./benchmark_test_00473";
import * as pinPositionsModule from "./benchmark_test_00474";
import * as pauseCoursesModule from "./benchmark_test_00475";
import detailTasks from "./benchmark_test_00476";
import showVenues from "./benchmark_test_00477";
import * as pinProjectsModule from "./benchmark_test_00478";
import reserveToursRouter from "./benchmark_test_00479";
import * as submitTrainingsModule from "./benchmark_test_00480";
import * as settlePledgesModule from "./benchmark_test_00481";
import rateProposalsRouter from "./benchmark_test_00482";
import * as splitGrantsModule from "./benchmark_test_00484";
import confirmEstimatesRouter from "./benchmark_test_00486";
import lockRegistrations from "./benchmark_test_00487";
import * as trackProposalsModule from "./benchmark_test_00488";
import * as createPaymentsModule from "./benchmark_test_00489";
import approveDiscounts from "./benchmark_test_00490";
import duplicatePartners from "./benchmark_test_00491";
import pinOrders from "./benchmark_test_00492";
import * as extendBookingsModule from "./benchmark_test_00493";
import transferUnitsRouter from "./benchmark_test_00495";
import mergeBatchesRouter from "./benchmark_test_00496";
import { publishPrograms } from "./benchmark_test_00497";
import * as transferStoresModule from "./benchmark_test_00498";
import activateLeadsRouter from "./benchmark_test_00499";
import * as mergeContactsModule from "./benchmark_test_00500";
import * as reopenAllocationsModule from "./benchmark_test_00502";
import duplicateReviewsRouter from "./benchmark_test_00503";
import * as planShiftsModule from "./benchmark_test_00505";
import cancelWorkorders from "./benchmark_test_00506";
import duplicateArticles from "./benchmark_test_00507";
import * as trackVendorsModule from "./benchmark_test_00508";
import * as closeExpensesModule from "./benchmark_test_00509";
import batchMenusRouter from "./benchmark_test_00510";
import * as reserveCartsModule from "./benchmark_test_00511";
import cancelTeamsRouter from "./benchmark_test_00512";
import * as restoreMembershipsModule from "./benchmark_test_00513";
import finalizeVouchersRouter from "./benchmark_test_00515";
import * as activateVisitsModule from "./benchmark_test_00516";
import approveMemberships from "./benchmark_test_00517";
import * as assignCouponsModule from "./benchmark_test_00518";
import suspendWarehousesRouter from "./benchmark_test_00519";
import estimateMenusRouter from "./benchmark_test_00520";
import * as pinArticlesModule from "./benchmark_test_00521";
import reassignPayoutsRouter from "./benchmark_test_00522";
import { assignSuppliers } from "./benchmark_test_00523";
import * as listInspectionsModule from "./benchmark_test_00524";
import trackLeasesRouter from "./benchmark_test_00525";
import { resumeQuotes } from "./benchmark_test_00527";
import pinListingsRouter from "./benchmark_test_00528";
import rescheduleAccounts from "./benchmark_test_00529";
import * as transferDriversModule from "./benchmark_test_00531";
import { detailJobs } from "./benchmark_test_00532";
import * as approveMilestonesModule from "./benchmark_test_00533";
import * as splitProgramsModule from "./benchmark_test_00534";
import * as closeProductsModule from "./benchmark_test_00535";
import { reviewDeposits } from "./benchmark_test_00536";
import * as prioritizeProjectsModule from "./benchmark_test_00537";
import activatePortfolios from "./benchmark_test_00538";
import * as settleContractsModule from "./benchmark_test_00540";
import { scheduleContracts } from "./benchmark_test_00541";
import suspendContracts from "./benchmark_test_00542";
import * as rateLotsModule from "./benchmark_test_00543";
import priceDiscounts from "./benchmark_test_00544";
import approveWorkorders from "./benchmark_test_00545";
import duplicateCarriers from "./benchmark_test_00546";
import * as transferPortfoliosModule from "./benchmark_test_00547";
import { notifyAppointments } from "./benchmark_test_00548";
import resumeSuppliers from "./benchmark_test_00549";
import * as createBidsModule from "./benchmark_test_00550";
import pauseItineraries from "./benchmark_test_00551";
import confirmPickupsRouter from "./benchmark_test_00552";
import createLeases from "./benchmark_test_00553";
import * as rankPeriodsModule from "./benchmark_test_00554";
import * as finalizeEventsModule from "./benchmark_test_00556";
import * as reassignInspectionsModule from "./benchmark_test_00557";
import { reconcileBadges } from "./benchmark_test_00558";
import * as extendProductsModule from "./benchmark_test_00559";
import { confirmDevices } from "./benchmark_test_00560";
import * as reassignPackagesModule from "./benchmark_test_00561";
import * as suspendExpensesModule from "./benchmark_test_00562";
import approveJobs from "./benchmark_test_00563";
import { pauseShipments } from "./benchmark_test_00564";
import tallyWarehousesRouter from "./benchmark_test_00565";
import * as lockTrainingsModule from "./benchmark_test_00566";
import rateTours from "./benchmark_test_00568";
import archiveDonations from "./benchmark_test_00570";
import showRosters from "./benchmark_test_00571";
import scheduleProductsRouter from "./benchmark_test_00572";
import archiveTeams from "./benchmark_test_00573";
import updateClinics from "./benchmark_test_00574";
import * as pausePlansModule from "./benchmark_test_00577";
import * as holdReviewsModule from "./benchmark_test_00578";
import settleInspections from "./benchmark_test_00579";
import updateRatingsRouter from "./benchmark_test_00580";
import * as duplicateItinerariesModule from "./benchmark_test_00581";
import * as estimateVisitsModule from "./benchmark_test_00582";
import summarizeDepartments from "./benchmark_test_00584";
import listDeliveriesRouter from "./benchmark_test_00585";
import * as closePositionsModule from "./benchmark_test_00586";
import scheduleInvoicesRouter from "./benchmark_test_00587";
import { planTenants } from "./benchmark_test_00589";
import * as approveDepartmentsModule from "./benchmark_test_00590";
import * as suspendContactsModule from "./benchmark_test_00591";
import scheduleTrainings from "./benchmark_test_00592";
import { finalizeEstimates } from "./benchmark_test_00594";
import trackBatches from "./benchmark_test_00595";
import duplicateParcels from "./benchmark_test_00597";
import * as batchTenantsModule from "./benchmark_test_00598";
import * as finalizeWarrantiesModule from "./benchmark_test_00599";
import reviewBenefitsRouter from "./benchmark_test_00600";
import priceKits from "./benchmark_test_00602";
import * as reserveRatingsModule from "./benchmark_test_00603";
import activateReturns from "./benchmark_test_00604";
import updateUnits from "./benchmark_test_00605";
import { finalizeSeasons } from "./benchmark_test_00606";
import * as listArticlesModule from "./benchmark_test_00607";
import * as reopenListingsModule from "./benchmark_test_00608";
import { assignLessons } from "./benchmark_test_00609";
import restoreCollectionsRouter from "./benchmark_test_00610";
import publishBadgesRouter from "./benchmark_test_00611";
import lockVouchers from "./benchmark_test_00612";
import holdArticles, { storeHoldArticles } from "./benchmark_test_00613";
import rateLeadsRouter from "./benchmark_test_00614";
import priceWorkordersRouter from "./benchmark_test_00615";
import * as reassignPickupsModule from "./benchmark_test_00616";
import * as settleEventsModule from "./benchmark_test_00617";
import * as settleTasksModule from "./benchmark_test_00618";
import * as activateVendorsModule from "./benchmark_test_00619";
import { approvePartners } from "./benchmark_test_00620";
import pauseDeliveries from "./benchmark_test_00621";
import * as updateProposalsModule from "./benchmark_test_00622";
import tallyInstallments from "./benchmark_test_00624";
import * as restoreShipmentsModule from "./benchmark_test_00625";
import * as reservePackagesModule from "./benchmark_test_00626";
import * as activateOrdersModule from "./benchmark_test_00627";
import * as batchCampaignsModule from "./benchmark_test_00628";
import archiveRegistrationsRouter from "./benchmark_test_00629";
import * as prioritizePatientsModule from "./benchmark_test_00630";
import * as tallyEventsModule from "./benchmark_test_00631";
import * as tallyPickupsModule from "./benchmark_test_00632";
import * as planDonationsModule from "./benchmark_test_00634";
import * as transferLessonsModule from "./benchmark_test_00635";
import publishDonations from "./benchmark_test_00636";
import * as finalizeBatchesModule from "./benchmark_test_00638";
import trackRostersRouter from "./benchmark_test_00640";
import publishBenefits from "./benchmark_test_00641";
import transferVouchersRouter from "./benchmark_test_00642";
import createRosters from "./benchmark_test_00643";
import notifyPurchasesRouter from "./benchmark_test_00644";
import * as submitLeasesModule from "./benchmark_test_00645";
import mergeInspections from "./benchmark_test_00646";
import * as closeAddressesModule from "./benchmark_test_00647";
import transferChannelsRouter from "./benchmark_test_00648";
import * as pauseSuppliersModule from "./benchmark_test_00649";
import * as lockPromotionsModule from "./benchmark_test_00650";
import { submitAppointments } from "./benchmark_test_00652";
import detailTrips from "./benchmark_test_00653";
import * as detailPackagesModule from "./benchmark_test_00654";
import assignKits from "./benchmark_test_00655";
import * as unlockGrantsModule from "./benchmark_test_00656";
import reserveTeams from "./benchmark_test_00658";
import * as restoreTransfersModule from "./benchmark_test_00659";
import * as prioritizeVehiclesModule from "./benchmark_test_00661";
import { createDispatches } from "./benchmark_test_00662";
import * as submitArticlesModule from "./benchmark_test_00663";
import mergeLeadsRouter from "./benchmark_test_00664";
import settlePricesRouter from "./benchmark_test_00665";
import { duplicateShifts } from "./benchmark_test_00667";
import * as reserveProductsModule from "./benchmark_test_00668";
import * as holdVendorsModule from "./benchmark_test_00671";
import * as pauseCollectionsModule from "./benchmark_test_00672";
import planArticlesRouter from "./benchmark_test_00673";
import lockFleetsRouter from "./benchmark_test_00674";
import confirmTeams from "./benchmark_test_00675";
import batchRatings from "./benchmark_test_00676";
import rankBranches from "./benchmark_test_00678";
import splitVehiclesRouter from "./benchmark_test_00679";
import * as extendCoursesModule from "./benchmark_test_00680";
import * as rateItinerariesModule from "./benchmark_test_00682";
import * as submitInspectionsModule from "./benchmark_test_00683";
import mergeTrainings from "./benchmark_test_00684";
import lockUnitsRouter from "./benchmark_test_00685";
import rankCampaigns from "./benchmark_test_00686";
import * as archiveReturnsModule from "./benchmark_test_00687";
import * as splitShipmentsModule from "./benchmark_test_00689";
import reopenBatchesRouter from "./benchmark_test_00690";
import { suspendCategories } from "./benchmark_test_00691";
import extendBudgetsRouter from "./benchmark_test_00692";
import createMemberships from "./benchmark_test_00693";
import detailContactsRouter from "./benchmark_test_00694";
import estimateCarriersRouter from "./benchmark_test_00697";
import unlockTerms from "./benchmark_test_00698";
import lockTeamsRouter from "./benchmark_test_00699";
import * as showBadgesModule from "./benchmark_test_00700";
import * as submitPickupsModule from "./benchmark_test_00701";
import tallyToursRouter from "./benchmark_test_00702";
import * as detailEventsModule from "./benchmark_test_00703";
import * as detailPaymentsModule from "./benchmark_test_00704";
import reconcileKitsRouter from "./benchmark_test_00705";
import { listReviews } from "./benchmark_test_00707";
import priceTerms from "./benchmark_test_00708";
import mergeAddresses from "./benchmark_test_00709";
import * as prioritizeCarriersModule from "./benchmark_test_00711";
import publishDepositsRouter from "./benchmark_test_00712";
import * as reopenInvoicesModule from "./benchmark_test_00713";
import duplicateLotsRouter from "./benchmark_test_00714";
import reserveEstimatesRouter from "./benchmark_test_00717";
import * as reassignFleetsModule from "./benchmark_test_00718";
import approveFacilitiesRouter from "./benchmark_test_00719";
import confirmVendorsRouter from "./benchmark_test_00720";
import { finalizeMilestones } from "./benchmark_test_00721";
import * as closeEnrollmentsModule from "./benchmark_test_00722";
import * as reviewClinicsModule from "./benchmark_test_00723";
import * as mergeLoansModule from "./benchmark_test_00724";
import * as reopenPlansModule from "./benchmark_test_00725";
import updateTripsRouter from "./benchmark_test_00726";
import rankLotsRouter from "./benchmark_test_00727";
import * as updateToursModule from "./benchmark_test_00729";
import tallyPositionsRouter from "./benchmark_test_00730";
import * as notifyBenefitsModule from "./benchmark_test_00731";
import * as suspendTeamsModule from "./benchmark_test_00732";
import * as scheduleVenuesModule from "./benchmark_test_00733";
import * as planInvoicesModule from "./benchmark_test_00734";
import publishLoansRouter from "./benchmark_test_00736";
import lockJobsRouter from "./benchmark_test_00737";
import * as assignTenantsModule from "./benchmark_test_00739";
import reopenMenus from "./benchmark_test_00740";
import { activatePrices } from "./benchmark_test_00741";
import rescheduleCartsRouter from "./benchmark_test_00742";
import { trackInvoices, storeTrackInvoices } from "./benchmark_test_00743";
import reconcilePartnersRouter from "./benchmark_test_00744";
import closeBranches from "./benchmark_test_00745";
import pauseVendorsRouter from "./benchmark_test_00746";
import { estimateLoans } from "./benchmark_test_00747";
import reserveVouchersRouter from "./benchmark_test_00748";
import summarizeTimesheetsRouter from "./benchmark_test_00749";
import settleUnits from "./benchmark_test_00750";
import suspendWorkorders from "./benchmark_test_00752";
import * as restoreDepositsModule from "./benchmark_test_00753";
import * as notifyInvoicesModule from "./benchmark_test_00755";
import * as updateCustomersModule from "./benchmark_test_00756";
import resumeGuests from "./benchmark_test_00757";
import rankDeliveries from "./benchmark_test_00758";
import * as finalizeCarriersModule from "./benchmark_test_00759";
import { prioritizeDepartments } from "./benchmark_test_00760";
import * as restoreMenusModule from "./benchmark_test_00761";
import * as archiveContactsModule from "./benchmark_test_00762";
import * as activateBalancesModule from "./benchmark_test_00763";
import * as submitReservationsModule from "./benchmark_test_00764";
import submitTermsRouter from "./benchmark_test_00765";
import * as mergeGrantsModule from "./benchmark_test_00766";
import { batchLeads } from "./benchmark_test_00770";
import { holdExpenses } from "./benchmark_test_00771";
import summarizeProjects from "./benchmark_test_00772";
import batchWarrantiesRouter from "./benchmark_test_00773";
import { planFacilities } from "./benchmark_test_00774";
import trackFulfillmentsRouter from "./benchmark_test_00775";
import { estimateDispatches, storeEstimateDispatches } from "./benchmark_test_00776";
import * as listCustomersModule from "./benchmark_test_00777";
import * as estimateTenantsModule from "./benchmark_test_00778";
import * as reopenCampaignsModule from "./benchmark_test_00779";
import summarizeBenefitsRouter from "./benchmark_test_00780";
import * as reserveSurveysModule from "./benchmark_test_00782";
import holdQuotes from "./benchmark_test_00784";
import restoreListingsRouter from "./benchmark_test_00785";
import lockFacilitiesRouter from "./benchmark_test_00786";
import restorePrescriptionsRouter from "./benchmark_test_00787";
import tallyPurchasesRouter from "./benchmark_test_00788";
import * as approveCoursesModule from "./benchmark_test_00791";
import unlockAgreements from "./benchmark_test_00792";
import pauseAllocationsRouter from "./benchmark_test_00793";
import batchVenuesRouter from "./benchmark_test_00794";
import * as rateProductsModule from "./benchmark_test_00795";
import mergeVisitsRouter from "./benchmark_test_00796";
import settleEstimatesRouter from "./benchmark_test_00797";
import rescheduleCategoriesRouter from "./benchmark_test_00800";
import * as suspendPricesModule from "./benchmark_test_00801";
import trackBalances from "./benchmark_test_00802";
import * as splitKitsModule from "./benchmark_test_00803";
import listDeposits from "./benchmark_test_00804";
import * as settleVendorsModule from "./benchmark_test_00805";
import trackAccountsRouter from "./benchmark_test_00806";
import { planClinics } from "./benchmark_test_00807";
import duplicateCustomersRouter from "./benchmark_test_00808";
import suspendKits from "./benchmark_test_00810";
import publishWarehouses from "./benchmark_test_00812";
import * as reviewTeamsModule from "./benchmark_test_00813";
import rateTicketsRouter from "./benchmark_test_00814";
import * as summarizeDevicesModule from "./benchmark_test_00815";
import { notifyReviews } from "./benchmark_test_00817";
import { suspendPackages } from "./benchmark_test_00818";
import reassignAssetsRouter from "./benchmark_test_00819";
import * as pauseBenefitsModule from "./benchmark_test_00820";
import * as reconcileLoansModule from "./benchmark_test_00821";
import rankEventsRouter from "./benchmark_test_00822";
import splitPartners from "./benchmark_test_00824";
import unlockSubscriptions from "./benchmark_test_00826";
import * as planEnrollmentsModule from "./benchmark_test_00827";
import * as splitProposalsModule from "./benchmark_test_00828";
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
router.route("/stores/resume").post(asyncHandler(resumeStores));
router.post("/units/close", asyncHandler(closeUnitsModule.closeUnits));
router.use("/memberships", rateMembershipsRouter);
router.use("/positions", approvePositionsRouter);
router.post("/benefits/activate", asyncHandler(activateBenefitsModule.activateBenefits));
router.post("/teams/reschedule", asyncHandler(rescheduleTeamsModule.rescheduleTeams));
router.route("/refunds/split").post(asyncHandler(splitRefunds));
router.post("/tasks/batch", asyncHandler(batchTasks));
router.route("/deliveries/lock").post(asyncHandler(lockDeliveries));
router.post("/fleets/archive", asyncHandler(archiveFleetsModule.archiveFleets));
router.use("/articles", batchArticlesRouter);
router.route("/guests/duplicate").post(asyncHandler(duplicateGuests));
router.post("/units/review", asyncHandler(reviewUnits));
router.use("/trainings", assignTrainingsRouter);
router.post("/events/prioritize", asyncHandler(prioritizeEventsModule.prioritizeEvents));
router.post("/tenants/split", asyncHandler(splitTenants));
router.use("/expenses", planExpensesRouter);
router.use("/vehicles", mergeVehiclesRouter);
router.post("/donations/summarize/:id", asyncHandler(summarizeDonations));
router.use("/trips", duplicateTripsRouter);
router.post("/wishlists/restore", asyncHandler(restoreWishlistsModule.restoreWishlists));
router.use("/collections", reassignCollectionsRouter);
router.use("/expenses", notifyExpensesRouter);
router.post("/transfers/rank", asyncHandler(rankTransfersModule.rankTransfers));
router.route("/benefits/estimate").post(asyncHandler(estimateBenefits));
router.route("/milestones/update").post(asyncHandler(updateMilestones));
router.post("/drivers/submit", asyncHandler(submitDriversModule.submitDrivers));
router.route("/patients/resume").post(asyncHandler(resumePatients));
router.use("/segments", reconcileSegmentsRouter);
router.use("/dispatches", notifyDispatchesRouter);
router.route("/appointments/rate").post(asyncHandler(rateAppointments));
router.use("/enrollments", duplicateEnrollmentsRouter);
router.use("/positions", trackPositionsRouter);
router.route("/prices/notify").post(asyncHandler(notifyPrices));
router.post("/tasks/review", asyncHandler(reviewTasks));
router.use("/vehicles", listVehiclesRouter);
router.route("/payments/reserve").post(asyncHandler(reservePayments));
router.use("/receipts", unlockReceiptsRouter);
router.route("/portfolios/pin").post(asyncHandler(pinPortfolios));
router.route("/stores/approve").post(asyncHandler(approveStores));
router.use("/articles", reassignArticlesRouter);
router.route("/categories/list").post(asyncHandler(listCategories));
router.use("/payments", planPaymentsRouter);
router.route("/clinics/reassign").post(asyncHandler(reassignClinics));
router.post("/timesheets/reassign", asyncHandler(reassignTimesheetsModule.reassignTimesheets));
router.post("/fulfillments/review", asyncHandler(reviewFulfillments));
router.use("/leases", listLeasesRouter);
router.use("/pledges", cancelPledgesRouter);
router.post("/trips/close", asyncHandler(closeTripsModule.closeTrips));
router.route("/seasons/list").post(asyncHandler(listSeasons));
router.route("/wishlists/confirm").post(asyncHandler(confirmWishlists));
router.post("/tickets/batch", asyncHandler(batchTickets));
router.post("/kits/cancel", asyncHandler(cancelKitsModule.cancelKits));
router.post("/milestones/reconcile", asyncHandler(reconcileMilestonesModule.reconcileMilestones));
router.post("/locations/settle", asyncHandler(settleLocationsModule.settleLocations));
router.post("/donations/merge", asyncHandler(mergeDonations));
router.post("/leads/assign", asyncHandler(assignLeads));
router.route("/purchases/transfer").post(asyncHandler(transferPurchases));
router.post("/collections/track", asyncHandler(trackCollectionsModule.trackCollections));
router.use("/shipments", holdShipmentsRouter);
router.route("/prescriptions/cancel").post(asyncHandler(cancelPrescriptions));
router.post("/lessons/unlock", asyncHandler(unlockLessonsModule.unlockLessons));
router.post("/benefits/lock", asyncHandler(lockBenefits));
router.route("/lots/price").post(asyncHandler(priceLots));
router.post("/products/merge", asyncHandler(mergeProductsModule.mergeProducts));
router.route("/shifts/estimate").post(asyncHandler(estimateShifts));
router.route("/periods/extend").post(asyncHandler(extendPeriods));
router.route("/reservations/reassign").post(asyncHandler(reassignReservations));
router.post("/projects/duplicate", asyncHandler(duplicateProjects));
router.use("/donations", pauseDonationsRouter);
router.post("/jobs/restore", asyncHandler(restoreJobs));
router.route("/allocations/update").post(asyncHandler(updateAllocations));
router.post("/categories/merge", asyncHandler(mergeCategoriesModule.mergeCategories));
router.use("/discounts", showDiscountsRouter);
router.post("/programs/update", asyncHandler(updateProgramsModule.updatePrograms));
router.route("/invoices/archive").post(asyncHandler(archiveInvoices));
router.use("/orders", resumeOrdersRouter);
router.use("/locations", estimateLocationsRouter);
router.use("/installments", batchInstallmentsRouter);
router.use("/drivers", reconcileDriversRouter);
router.use("/pickups", ratePickupsRouter);
router.use("/donations", splitDonationsRouter);
router.post("/installments/pause", asyncHandler(pauseInstallmentsModule.pauseInstallments));
router.route("/rosters/hold").post(asyncHandler(holdRosters));
router.route("/jobs/resume").post(asyncHandler(resumeJobs));
router.post("/programs/schedule", asyncHandler(scheduleProgramsModule.schedulePrograms));
router.post("/registrations/notify", asyncHandler(notifyRegistrations));
router.route("/articles/split").post(asyncHandler(splitArticles));
router.use("/surveys", updateSurveysRouter);
router.post("/parcels/update", asyncHandler(updateParcelsModule.updateParcels));
router.post("/parcels/update/draft", asyncHandler(updateParcelsModule.storeUpdateParcels));
router.post("/tenants/prioritize", asyncHandler(prioritizeTenantsModule.prioritizeTenants));
router.route("/devices/close/:id").post(asyncHandler(closeDevices));
router.route("/courses/track").post(asyncHandler(trackCourses));
router.post("/fulfillments/schedule", asyncHandler(scheduleFulfillmentsModule.scheduleFulfillments));
router.route("/transfers/merge").post(asyncHandler(mergeTransfers));
router.use("/quotes", pinQuotesRouter);
router.use("/campaigns", holdCampaignsRouter);
router.route("/credits/price").post(asyncHandler(priceCredits));
router.use("/rewards", cancelRewardsRouter);
router.use("/products", confirmProductsRouter);
router.post("/trainings/unlock", asyncHandler(unlockTrainingsModule.unlockTrainings));
router.post("/addresses/prioritize", asyncHandler(prioritizeAddressesModule.prioritizeAddresses));
router.route("/fleets/plan").post(asyncHandler(planFleets));
router.post("/customers/pin", asyncHandler(pinCustomersModule.pinCustomers));
router.route("/menus/plan").post(asyncHandler(planMenus));
router.post("/donations/duplicate", asyncHandler(duplicateDonations));
router.post("/surveys/rate", asyncHandler(rateSurveys));
router.use("/reviews", reassignReviewsRouter);
router.use("/suppliers", prioritizeSuppliersRouter);
router.route("/benefits/show").post(asyncHandler(showBenefits));
router.use("/prescriptions", pausePrescriptionsRouter);
router.post("/fleets/assign", asyncHandler(assignFleetsModule.assignFleets));
router.use("/deliveries", duplicateDeliveriesRouter);
router.post("/accounts/archive", asyncHandler(archiveAccounts));
router.route("/tickets/rank").post(asyncHandler(rankTickets));
router.route("/budgets/tally").post(asyncHandler(tallyBudgets));
router.post("/balances/archive", asyncHandler(archiveBalances));
router.use("/portfolios", notifyPortfoliosRouter);
router.use("/balances", finalizeBalancesRouter);
router.post("/forecasts/price", asyncHandler(priceForecasts));
router.route("/pledges/pin").post(asyncHandler(pinPledges));
router.post("/wishlists/detail", asyncHandler(detailWishlists));
router.route("/wishlists/finalize").post(asyncHandler(finalizeWishlists));
router.post("/ratings/settle", asyncHandler(settleRatingsModule.settleRatings));
router.post("/allocations/archive", asyncHandler(archiveAllocations));
router.route("/programs/activate").post(asyncHandler(activatePrograms));
router.use("/lessons", planLessonsRouter);
router.use("/transfers", prioritizeTransfersRouter);
router.use("/contacts", reconcileContactsRouter);
router.post("/guests/close", asyncHandler(closeGuests));
router.post("/milestones/publish", asyncHandler(publishMilestones));
router.use("/tasks", showTasksRouter);
router.post("/vendors/reserve", asyncHandler(reserveVendors));
router.route("/claims/show").post(asyncHandler(showClaims));
router.post("/tickets/publish/:id", asyncHandler(publishTicketsModule.publishTickets));
router.post("/channels/rate", asyncHandler(rateChannelsModule.rateChannels));
router.post("/appointments/finalize", asyncHandler(finalizeAppointments));
router.route("/addresses/publish").post(asyncHandler(publishAddresses));
router.post("/surveys/reassign", asyncHandler(reassignSurveys));
router.post("/products/reschedule/:id", asyncHandler(rescheduleProductsModule.rescheduleProducts));
router.route("/carriers/suspend").post(asyncHandler(suspendCarriers));
router.post("/reviews/archive", asyncHandler(archiveReviewsModule.archiveReviews));
router.route("/events/resume").post(asyncHandler(resumeEvents));
router.use("/periods", summarizePeriodsRouter);
router.route("/courses/show").post(asyncHandler(showCourses));
router.post("/prices/extend", asyncHandler(extendPricesModule.extendPrices));
router.post("/campaigns/show", asyncHandler(showCampaignsModule.showCampaigns));
router.post("/donations/confirm", asyncHandler(confirmDonationsModule.confirmDonations));
router.post("/portfolios/list", asyncHandler(listPortfoliosModule.listPortfolios));
router.post("/refunds/reserve", asyncHandler(reserveRefundsModule.reserveRefunds));
router.use("/listings", reassignListingsRouter);
router.post("/memberships/estimate", asyncHandler(estimateMemberships));
router.post("/reservations/summarize", asyncHandler(summarizeReservationsModule.summarizeReservations));
router.post("/reviews/reschedule", asyncHandler(rescheduleReviewsModule.rescheduleReviews));
router.post("/reviews/reschedule/draft", asyncHandler(rescheduleReviewsModule.storeRescheduleReviews));
router.post("/ratings/create", asyncHandler(createRatingsModule.createRatings));
router.post("/enrollments/publish/:id", asyncHandler(publishEnrollmentsModule.publishEnrollments));
router.post("/promotions/tally", asyncHandler(tallyPromotionsModule.tallyPromotions));
router.use("/customers", finalizeCustomersRouter);
router.use("/wishlists", extendWishlistsRouter);
router.route("/coupons/approve").post(asyncHandler(approveCoupons));
router.use("/contacts", duplicateContactsRouter);
router.route("/assets/tally/:id").post(asyncHandler(tallyAssets));
router.use("/stores", restoreStoresRouter);
router.use("/patients", assignPatientsRouter);
router.post("/subscriptions/reopen", asyncHandler(reopenSubscriptions));
router.use("/workorders", rescheduleWorkordersRouter);
router.route("/drivers/settle").post(asyncHandler(settleDrivers));
router.post("/channels/plan", asyncHandler(planChannels));
router.route("/tasks/estimate").post(asyncHandler(estimateTasks));
router.route("/deposits/rank").post(asyncHandler(rankDeposits));
router.route("/teams/list").post(asyncHandler(listTeams));
router.route("/drivers/publish").post(asyncHandler(publishDrivers));
router.route("/drivers/publish/draft").post(asyncHandler(storePublishDrivers));
router.use("/lots", suspendLotsRouter);
router.use("/grants", closeGrantsRouter);
router.use("/payments", cancelPaymentsRouter);
router.route("/lots/plan").post(asyncHandler(planLots));
router.use("/pickups", summarizePickupsRouter);
router.route("/rentals/schedule").post(asyncHandler(scheduleRentals));
router.post("/programs/summarize", asyncHandler(summarizePrograms));
router.use("/rentals", listRentalsRouter);
router.post("/prices/close", asyncHandler(closePricesModule.closePrices));
router.post("/credits/finalize", asyncHandler(finalizeCreditsModule.finalizeCredits));
router.post("/vendors/review", asyncHandler(reviewVendorsModule.reviewVendors));
router.post("/visits/schedule", asyncHandler(scheduleVisitsModule.scheduleVisits));
router.post("/claims/assign", asyncHandler(assignClaimsModule.assignClaims));
router.post("/lots/unlock", asyncHandler(unlockLots));
router.post("/menus/split", asyncHandler(splitMenusModule.splitMenus));
router.post("/facilities/create", asyncHandler(createFacilities));
router.post("/menus/create", asyncHandler(createMenus));
router.route("/registrations/prioritize").post(asyncHandler(prioritizeRegistrations));
router.use("/fulfillments", unlockFulfillmentsRouter);
router.use("/programs", rateProgramsRouter);
router.post("/prices/track", asyncHandler(trackPrices));
router.use("/stores", planStoresRouter);
router.use("/terms", activateTermsRouter);
router.use("/rewards", suspendRewardsRouter);
router.post("/receipts/detail", asyncHandler(detailReceiptsModule.detailReceipts));
router.use("/shipments", notifyShipmentsRouter);
router.post("/projects/extend", asyncHandler(extendProjects));
router.route("/vendors/notify/:id").post(asyncHandler(notifyVendors));
router.use("/listings", detailListingsRouter);
router.post("/listings/tally", asyncHandler(tallyListings));
router.route("/facilities/hold").post(asyncHandler(holdFacilities));
router.use("/discounts", planDiscountsRouter);
router.use("/plans", activatePlansRouter);
router.post("/positions/reopen", asyncHandler(reopenPositionsModule.reopenPositions));
router.use("/receipts", archiveReceiptsRouter);
router.route("/warranties/show").post(asyncHandler(showWarranties));
router.post("/clinics/tally", asyncHandler(tallyClinicsModule.tallyClinics));
router.post("/proposals/cancel", asyncHandler(cancelProposals));
router.use("/shifts", tallyShiftsRouter);
router.use("/locations", holdLocationsRouter);
router.use("/menus", approveMenusRouter);
router.route("/portfolios/review").post(asyncHandler(reviewPortfolios));
router.use("/stores", publishStoresRouter);
router.use("/jobs", activateJobsRouter);
router.use("/registrations", createRegistrationsRouter);
router.route("/visits/split/:id").post(asyncHandler(splitVisits));
router.post("/expenses/estimate", asyncHandler(estimateExpensesModule.estimateExpenses));
router.use("/leases", planLeasesRouter);
router.use("/packages", prioritizePackagesRouter);
router.post("/collections/rank", asyncHandler(rankCollectionsModule.rankCollections));
router.post("/donations/update", asyncHandler(updateDonationsModule.updateDonations));
router.post("/departments/extend", asyncHandler(extendDepartments));
router.post("/articles/publish", asyncHandler(publishArticlesModule.publishArticles));
router.post("/ratings/summarize", asyncHandler(summarizeRatingsModule.summarizeRatings));
router.post("/proposals/settle", asyncHandler(settleProposals));
router.route("/agreements/batch/:id").post(asyncHandler(batchAgreements));
router.route("/grants/tally").post(asyncHandler(tallyGrants));
router.route("/pledges/suspend").post(asyncHandler(suspendPledges));
router.route("/badges/plan").post(asyncHandler(planBadges));
router.post("/payments/settle", asyncHandler(settlePayments));
router.post("/accounts/schedule", asyncHandler(scheduleAccountsModule.scheduleAccounts));
router.use("/inspections", activateInspectionsRouter);
router.use("/seasons", archiveSeasonsRouter);
router.use("/projects", restoreProjectsRouter);
router.route("/customers/review/:id").post(asyncHandler(reviewCustomers));
router.post("/wishlists/reassign", asyncHandler(reassignWishlists));
router.route("/loans/price").post(asyncHandler(priceLoans));
router.route("/loans/price/draft").post(asyncHandler(storePriceLoans));
router.route("/menus/tally").post(asyncHandler(tallyMenus));
router.use("/tours", rankToursRouter);
router.use("/rosters", rateRostersRouter);
router.route("/facilities/settle").post(asyncHandler(settleFacilities));
router.route("/packages/confirm").post(asyncHandler(confirmPackages));
router.route("/venues/review").post(asyncHandler(reviewVenues));
router.post("/reviews/close", asyncHandler(closeReviewsModule.closeReviews));
router.route("/deliveries/price").post(asyncHandler(priceDeliveries));
router.post("/locations/price", asyncHandler(priceLocationsModule.priceLocations));
router.route("/kits/transfer").post(asyncHandler(transferKits));
router.post("/prices/review/:id", asyncHandler(reviewPricesModule.reviewPrices));
router.post("/rosters/submit", asyncHandler(submitRostersModule.submitRosters));
router.post("/carriers/unlock", asyncHandler(unlockCarriers));
router.post("/devices/reschedule", asyncHandler(rescheduleDevicesModule.rescheduleDevices));
router.post("/partners/transfer", asyncHandler(transferPartnersModule.transferPartners));
router.post("/jobs/notify", asyncHandler(notifyJobsModule.notifyJobs));
router.route("/partners/pause/:id").post(asyncHandler(pausePartners));
router.route("/ratings/activate").post(asyncHandler(activateRatings));
router.use("/locations", notifyLocationsRouter);
router.route("/locations/list/:id").post(asyncHandler(listLocations));
router.route("/deliveries/pin/:id").post(asyncHandler(pinDeliveries));
router.post("/claims/extend", asyncHandler(extendClaimsModule.extendClaims));
router.post("/contracts/lock", asyncHandler(lockContractsModule.lockContracts));
router.use("/surveys", trackSurveysRouter);
router.use("/pickups", publishPickupsRouter);
router.route("/reservations/suspend").post(asyncHandler(suspendReservations));
router.use("/ratings", pinRatingsRouter);
router.route("/rentals/merge").post(asyncHandler(mergeRentals));
router.post("/visits/finalize", asyncHandler(finalizeVisitsModule.finalizeVisits));
router.route("/parcels/notify").post(asyncHandler(notifyParcels));
router.post("/products/split", asyncHandler(splitProducts));
router.use("/registrations", assignRegistrationsRouter);
router.use("/warranties", updateWarrantiesRouter);
router.post("/addresses/reopen", asyncHandler(reopenAddressesModule.reopenAddresses));
router.route("/customers/confirm/:id").post(asyncHandler(confirmCustomers));
router.route("/deliveries/extend").post(asyncHandler(extendDeliveries));
router.use("/donations", closeDonationsRouter);
router.post("/drivers/price", asyncHandler(priceDrivers));
router.route("/deposits/notify").post(asyncHandler(notifyDeposits));
router.route("/benefits/suspend").post(asyncHandler(suspendBenefits));
router.post("/receipts/schedule", asyncHandler(scheduleReceiptsModule.scheduleReceipts));
router.use("/contracts", closeContractsRouter);
router.post("/leases/prioritize", asyncHandler(prioritizeLeasesModule.prioritizeLeases));
router.use("/orders", estimateOrdersRouter);
router.route("/coupons/list").post(asyncHandler(listCoupons));
router.use("/memberships", summarizeMembershipsRouter);
router.post("/itineraries/merge", asyncHandler(mergeItinerariesModule.mergeItineraries));
router.route("/purchases/review").post(asyncHandler(reviewPurchases));
router.post("/benefits/reschedule", asyncHandler(rescheduleBenefits));
router.use("/registrations", restoreRegistrationsRouter);
router.post("/subscriptions/estimate", asyncHandler(estimateSubscriptions));
router.use("/lessons", reopenLessonsRouter);
router.post("/warehouses/assign", asyncHandler(assignWarehouses));
router.route("/returns/summarize").post(asyncHandler(summarizeReturns));
router.post("/refunds/extend", asyncHandler(extendRefundsModule.extendRefunds));
router.use("/credits", splitCreditsRouter);
router.post("/batches/batch", asyncHandler(batchBatchesModule.batchBatches));
router.route("/guests/rank").post(asyncHandler(rankGuests));
router.route("/terms/settle").post(asyncHandler(settleTerms));
router.post("/leases/summarize", asyncHandler(summarizeLeasesModule.summarizeLeases));
router.route("/drivers/reserve").post(asyncHandler(reserveDrivers));
router.use("/bids", notifyBidsRouter);
router.use("/warranties", reserveWarrantiesRouter);
router.use("/deliveries", createDeliveriesRouter);
router.route("/products/duplicate").post(asyncHandler(duplicateProducts));
router.post("/positions/pin", asyncHandler(pinPositionsModule.pinPositions));
router.route("/tasks/detail").post(asyncHandler(detailTasks));
router.route("/venues/show").post(asyncHandler(showVenues));
router.post("/projects/pin", asyncHandler(pinProjectsModule.pinProjects));
router.use("/tours", reserveToursRouter);
router.post("/trainings/submit", asyncHandler(submitTrainingsModule.submitTrainings));
router.use("/proposals", rateProposalsRouter);
router.use("/estimates", confirmEstimatesRouter);
router.route("/registrations/lock").post(asyncHandler(lockRegistrations));
router.post("/payments/create", asyncHandler(createPaymentsModule.createPayments));
router.route("/discounts/approve").post(asyncHandler(approveDiscounts));
router.route("/partners/duplicate").post(asyncHandler(duplicatePartners));
router.route("/orders/pin").post(asyncHandler(pinOrders));
router.use("/units", transferUnitsRouter);
router.use("/batches", mergeBatchesRouter);
router.post("/programs/publish", asyncHandler(publishPrograms));
router.use("/leads", activateLeadsRouter);
router.use("/reviews", duplicateReviewsRouter);
router.post("/shifts/plan", asyncHandler(planShiftsModule.planShifts));
router.route("/workorders/cancel").post(asyncHandler(cancelWorkorders));
router.route("/articles/duplicate").post(asyncHandler(duplicateArticles));
router.post("/expenses/close", asyncHandler(closeExpensesModule.closeExpenses));
router.use("/menus", batchMenusRouter);
router.use("/teams", cancelTeamsRouter);
router.post("/memberships/restore", asyncHandler(restoreMembershipsModule.restoreMemberships));
router.use("/vouchers", finalizeVouchersRouter);
router.route("/memberships/approve").post(asyncHandler(approveMemberships));
router.use("/warehouses", suspendWarehousesRouter);
router.use("/menus", estimateMenusRouter);
router.use("/payouts", reassignPayoutsRouter);
router.post("/suppliers/assign", asyncHandler(assignSuppliers));
router.post("/inspections/list", asyncHandler(listInspectionsModule.listInspections));
router.use("/leases", trackLeasesRouter);
router.post("/quotes/resume", asyncHandler(resumeQuotes));
router.use("/listings", pinListingsRouter);
router.route("/accounts/reschedule").post(asyncHandler(rescheduleAccounts));
router.post("/jobs/detail", asyncHandler(detailJobs));
router.post("/programs/split", asyncHandler(splitProgramsModule.splitPrograms));
router.post("/deposits/review", asyncHandler(reviewDeposits));
router.route("/portfolios/activate").post(asyncHandler(activatePortfolios));
router.post("/contracts/schedule", asyncHandler(scheduleContracts));
router.route("/contracts/suspend").post(asyncHandler(suspendContracts));
router.post("/lots/rate", asyncHandler(rateLotsModule.rateLots));
router.route("/discounts/price").post(asyncHandler(priceDiscounts));
router.route("/workorders/approve").post(asyncHandler(approveWorkorders));
router.route("/carriers/duplicate").post(asyncHandler(duplicateCarriers));
router.post("/portfolios/transfer", asyncHandler(transferPortfoliosModule.transferPortfolios));
router.post("/appointments/notify", asyncHandler(notifyAppointments));
router.route("/suppliers/resume").post(asyncHandler(resumeSuppliers));
router.route("/itineraries/pause").post(asyncHandler(pauseItineraries));
router.use("/pickups", confirmPickupsRouter);
router.route("/leases/create").post(asyncHandler(createLeases));
router.post("/inspections/reassign", asyncHandler(reassignInspectionsModule.reassignInspections));
router.post("/badges/reconcile", asyncHandler(reconcileBadges));
router.post("/devices/confirm", asyncHandler(confirmDevices));
router.route("/jobs/approve").post(asyncHandler(approveJobs));
router.post("/shipments/pause", asyncHandler(pauseShipments));
router.use("/warehouses", tallyWarehousesRouter);
router.post("/trainings/lock", asyncHandler(lockTrainingsModule.lockTrainings));
router.route("/tours/rate").post(asyncHandler(rateTours));
router.route("/donations/archive").post(asyncHandler(archiveDonations));
router.route("/rosters/show").post(asyncHandler(showRosters));
router.use("/products", scheduleProductsRouter);
router.route("/teams/archive").post(asyncHandler(archiveTeams));
router.route("/clinics/update").post(asyncHandler(updateClinics));
router.route("/inspections/settle").post(asyncHandler(settleInspections));
router.use("/ratings", updateRatingsRouter);
router.post("/itineraries/duplicate", asyncHandler(duplicateItinerariesModule.duplicateItineraries));
router.route("/departments/summarize").post(asyncHandler(summarizeDepartments));
router.use("/deliveries", listDeliveriesRouter);
router.post("/positions/close", asyncHandler(closePositionsModule.closePositions));
router.use("/invoices", scheduleInvoicesRouter);
router.post("/tenants/plan", asyncHandler(planTenants));
router.post("/departments/approve", asyncHandler(approveDepartmentsModule.approveDepartments));
router.post("/contacts/suspend", asyncHandler(suspendContactsModule.suspendContacts));
router.route("/trainings/schedule").post(asyncHandler(scheduleTrainings));
router.post("/estimates/finalize", asyncHandler(finalizeEstimates));
router.route("/batches/track").post(asyncHandler(trackBatches));
router.route("/parcels/duplicate").post(asyncHandler(duplicateParcels));
router.post("/warranties/finalize", asyncHandler(finalizeWarrantiesModule.finalizeWarranties));
router.use("/benefits", reviewBenefitsRouter);
router.route("/kits/price/:id").post(asyncHandler(priceKits));
router.post("/ratings/reserve", asyncHandler(reserveRatingsModule.reserveRatings));
router.route("/returns/activate").post(asyncHandler(activateReturns));
router.route("/units/update").post(asyncHandler(updateUnits));
router.post("/seasons/finalize", asyncHandler(finalizeSeasons));
router.post("/lessons/assign", asyncHandler(assignLessons));
router.use("/collections", restoreCollectionsRouter);
router.use("/badges", publishBadgesRouter);
router.route("/vouchers/lock").post(asyncHandler(lockVouchers));
router.route("/articles/hold").post(asyncHandler(holdArticles));
router.route("/articles/hold/draft").post(asyncHandler(storeHoldArticles));
router.use("/leads", rateLeadsRouter);
router.use("/workorders", priceWorkordersRouter);
router.post("/events/settle", asyncHandler(settleEventsModule.settleEvents));
router.post("/partners/approve", asyncHandler(approvePartners));
router.route("/deliveries/pause").post(asyncHandler(pauseDeliveries));
router.route("/installments/tally").post(asyncHandler(tallyInstallments));
router.post("/shipments/restore", asyncHandler(restoreShipmentsModule.restoreShipments));
router.post("/campaigns/batch", asyncHandler(batchCampaignsModule.batchCampaigns));
router.use("/registrations", archiveRegistrationsRouter);
router.post("/patients/prioritize", asyncHandler(prioritizePatientsModule.prioritizePatients));
router.post("/events/tally", asyncHandler(tallyEventsModule.tallyEvents));
router.post("/lessons/transfer", asyncHandler(transferLessonsModule.transferLessons));
router.route("/donations/publish").post(asyncHandler(publishDonations));
router.post("/batches/finalize", asyncHandler(finalizeBatchesModule.finalizeBatches));
router.use("/rosters", trackRostersRouter);
router.route("/benefits/publish").post(asyncHandler(publishBenefits));
router.use("/vouchers", transferVouchersRouter);
router.route("/rosters/create").post(asyncHandler(createRosters));
router.use("/purchases", notifyPurchasesRouter);
router.post("/leases/submit", asyncHandler(submitLeasesModule.submitLeases));
router.route("/inspections/merge/:id").post(asyncHandler(mergeInspections));
router.post("/addresses/close", asyncHandler(closeAddressesModule.closeAddresses));
router.use("/channels", transferChannelsRouter);
router.post("/suppliers/pause", asyncHandler(pauseSuppliersModule.pauseSuppliers));
router.post("/promotions/lock", asyncHandler(lockPromotionsModule.lockPromotions));
router.post("/appointments/submit", asyncHandler(submitAppointments));
router.route("/trips/detail").post(asyncHandler(detailTrips));
router.route("/kits/assign").post(asyncHandler(assignKits));
router.route("/teams/reserve/:id").post(asyncHandler(reserveTeams));
router.post("/dispatches/create", asyncHandler(createDispatches));
router.post("/articles/submit", asyncHandler(submitArticlesModule.submitArticles));
router.use("/leads", mergeLeadsRouter);
router.use("/prices", settlePricesRouter);
router.post("/shifts/duplicate", asyncHandler(duplicateShifts));
router.post("/products/reserve", asyncHandler(reserveProductsModule.reserveProducts));
router.post("/vendors/hold", asyncHandler(holdVendorsModule.holdVendors));
router.post("/collections/pause", asyncHandler(pauseCollectionsModule.pauseCollections));
router.use("/articles", planArticlesRouter);
router.use("/fleets", lockFleetsRouter);
router.route("/teams/confirm").post(asyncHandler(confirmTeams));
router.route("/ratings/batch").post(asyncHandler(batchRatings));
router.route("/branches/rank").post(asyncHandler(rankBranches));
router.use("/vehicles", splitVehiclesRouter);
router.post("/courses/extend", asyncHandler(extendCoursesModule.extendCourses));
router.post("/courses/extend/draft", asyncHandler(extendCoursesModule.storeExtendCourses));
router.post("/itineraries/rate", asyncHandler(rateItinerariesModule.rateItineraries));
router.post("/inspections/submit", asyncHandler(submitInspectionsModule.submitInspections));
router.route("/trainings/merge").post(asyncHandler(mergeTrainings));
router.use("/units", lockUnitsRouter);
router.route("/campaigns/rank").post(asyncHandler(rankCampaigns));
router.post("/returns/archive", asyncHandler(archiveReturnsModule.archiveReturns));
router.use("/batches", reopenBatchesRouter);
router.post("/categories/suspend/:id", asyncHandler(suspendCategories));
router.use("/budgets", extendBudgetsRouter);
router.route("/memberships/create").post(asyncHandler(createMemberships));
router.use("/contacts", detailContactsRouter);
router.use("/carriers", estimateCarriersRouter);
router.route("/terms/unlock").post(asyncHandler(unlockTerms));
router.use("/teams", lockTeamsRouter);
router.post("/badges/show", asyncHandler(showBadgesModule.showBadges));
router.post("/pickups/submit", asyncHandler(submitPickupsModule.submitPickups));
router.use("/tours", tallyToursRouter);
router.post("/events/detail", asyncHandler(detailEventsModule.detailEvents));
router.post("/payments/detail", asyncHandler(detailPaymentsModule.detailPayments));
router.use("/kits", reconcileKitsRouter);
router.post("/reviews/list", asyncHandler(listReviews));
router.route("/terms/price").post(asyncHandler(priceTerms));
router.route("/addresses/merge").post(asyncHandler(mergeAddresses));
router.use("/deposits", publishDepositsRouter);
router.post("/invoices/reopen", asyncHandler(reopenInvoicesModule.reopenInvoices));
router.use("/lots", duplicateLotsRouter);
router.use("/estimates", reserveEstimatesRouter);
router.post("/fleets/reassign", asyncHandler(reassignFleetsModule.reassignFleets));
router.use("/facilities", approveFacilitiesRouter);
router.use("/vendors", confirmVendorsRouter);
router.post("/milestones/finalize", asyncHandler(finalizeMilestones));
router.post("/clinics/review", asyncHandler(reviewClinicsModule.reviewClinics));
router.post("/loans/merge", asyncHandler(mergeLoansModule.mergeLoans));
router.use("/trips", updateTripsRouter);
router.use("/lots", rankLotsRouter);
router.use("/positions", tallyPositionsRouter);
router.post("/benefits/notify", asyncHandler(notifyBenefitsModule.notifyBenefits));
router.post("/venues/schedule/:id", asyncHandler(scheduleVenuesModule.scheduleVenues));
router.use("/loans", publishLoansRouter);
router.use("/jobs", lockJobsRouter);
router.route("/menus/reopen").post(asyncHandler(reopenMenus));
router.post("/prices/activate", asyncHandler(activatePrices));
router.use("/carts", rescheduleCartsRouter);
router.post("/invoices/track", asyncHandler(trackInvoices));
router.post("/invoices/track/draft", asyncHandler(storeTrackInvoices));
router.use("/partners", reconcilePartnersRouter);
router.route("/branches/close").post(asyncHandler(closeBranches));
router.use("/vendors", pauseVendorsRouter);
router.post("/loans/estimate", asyncHandler(estimateLoans));
router.use("/vouchers", reserveVouchersRouter);
router.use("/timesheets", summarizeTimesheetsRouter);
router.route("/units/settle").post(asyncHandler(settleUnits));
router.route("/workorders/suspend").post(asyncHandler(suspendWorkorders));
router.post("/invoices/notify", asyncHandler(notifyInvoicesModule.notifyInvoices));
router.route("/guests/resume").post(asyncHandler(resumeGuests));
router.route("/deliveries/rank").post(asyncHandler(rankDeliveries));
router.post("/carriers/finalize", asyncHandler(finalizeCarriersModule.finalizeCarriers));
router.post("/departments/prioritize", asyncHandler(prioritizeDepartments));
router.post("/menus/restore", asyncHandler(restoreMenusModule.restoreMenus));
router.post("/balances/activate/:id", asyncHandler(activateBalancesModule.activateBalances));
router.use("/terms", submitTermsRouter);
router.post("/leads/batch", asyncHandler(batchLeads));
router.post("/expenses/hold", asyncHandler(holdExpenses));
router.route("/projects/summarize").post(asyncHandler(summarizeProjects));
router.use("/warranties", batchWarrantiesRouter);
router.post("/facilities/plan", asyncHandler(planFacilities));
router.use("/fulfillments", trackFulfillmentsRouter);
router.post("/dispatches/estimate", asyncHandler(estimateDispatches));
router.post("/dispatches/estimate/draft", asyncHandler(storeEstimateDispatches));
router.post("/customers/list", asyncHandler(listCustomersModule.listCustomers));
router.post("/campaigns/reopen", asyncHandler(reopenCampaignsModule.reopenCampaigns));
router.post("/campaigns/reopen/draft", asyncHandler(reopenCampaignsModule.storeReopenCampaigns));
router.use("/benefits", summarizeBenefitsRouter);
router.route("/quotes/hold").post(asyncHandler(holdQuotes));
router.use("/listings", restoreListingsRouter);
router.use("/facilities", lockFacilitiesRouter);
router.use("/prescriptions", restorePrescriptionsRouter);
router.use("/purchases", tallyPurchasesRouter);
router.route("/agreements/unlock").post(asyncHandler(unlockAgreements));
router.use("/allocations", pauseAllocationsRouter);
router.use("/venues", batchVenuesRouter);
router.post("/products/rate/:id", asyncHandler(rateProductsModule.rateProducts));
router.use("/visits", mergeVisitsRouter);
router.use("/estimates", settleEstimatesRouter);
router.use("/categories", rescheduleCategoriesRouter);
router.route("/balances/track").post(asyncHandler(trackBalances));
router.route("/deposits/list").post(asyncHandler(listDeposits));
router.use("/accounts", trackAccountsRouter);
router.post("/clinics/plan", asyncHandler(planClinics));
router.use("/customers", duplicateCustomersRouter);
router.route("/kits/suspend").post(asyncHandler(suspendKits));
router.route("/warehouses/publish").post(asyncHandler(publishWarehouses));
router.use("/tickets", rateTicketsRouter);
router.post("/reviews/notify", asyncHandler(notifyReviews));
router.post("/packages/suspend", asyncHandler(suspendPackages));
router.use("/assets", reassignAssetsRouter);
router.use("/events", rankEventsRouter);
router.route("/partners/split").post(asyncHandler(splitPartners));
router.route("/subscriptions/unlock").post(asyncHandler(unlockSubscriptions));
router.post("/proposals/split", asyncHandler(splitProposalsModule.splitProposals));
const routeTable = [
  { path: "/donations/finalize", handler: finalizeDonationsModule.finalizeDonations },
  { path: "/expenses/approve", handler: approveExpensesModule.approveExpenses },
  { path: "/devices/reserve", handler: reserveDevicesModule.reserveDevices },
  { path: "/orders/reschedule", handler: rescheduleOrdersModule.rescheduleOrders },
  { path: "/suppliers/reschedule", handler: rescheduleSuppliersModule.rescheduleSuppliers },
  { path: "/fulfillments/detail", handler: detailFulfillmentsModule.detailFulfillments },
  { path: "/trips/list", handler: listTripsModule.listTrips },
  { path: "/tickets/settle", handler: settleTicketsModule.settleTickets },
  { path: "/leads/transfer", handler: transferLeadsModule.transferLeads },
  { path: "/leases/merge", handler: mergeLeasesModule.mergeLeases },
  { path: "/assets/reconcile", handler: reconcileAssetsModule.reconcileAssets },
  { path: "/visits/track", handler: trackVisitsModule.trackVisits },
  { path: "/addresses/reschedule", handler: rescheduleAddressesModule.rescheduleAddresses },
  { path: "/courses/activate", handler: activateCoursesModule.activateCourses },
  { path: "/refunds/submit", handler: submitRefundsModule.submitRefunds },
  { path: "/fleets/notify", handler: notifyFleetsModule.notifyFleets },
  { path: "/fleets/notify/draft", handler: notifyFleetsModule.storeNotifyFleets },
  { path: "/fulfillments/pause/:id", handler: pauseFulfillmentsModule.pauseFulfillments },
  { path: "/dispatches/pause", handler: pauseDispatchesModule.pauseDispatches },
  { path: "/units/tally", handler: tallyUnitsModule.tallyUnits },
  { path: "/units/tally/draft", handler: tallyUnitsModule.storeTallyUnits },
  { path: "/workorders/confirm", handler: confirmWorkordersModule.confirmWorkorders },
  { path: "/pickups/assign", handler: assignPickupsModule.assignPickups },
  { path: "/packages/tally", handler: tallyPackagesModule.tallyPackages },
  { path: "/parcels/hold", handler: holdParcelsModule.holdParcels },
  { path: "/locations/track", handler: trackLocationsModule.trackLocations },
  { path: "/packages/settle", handler: settlePackagesModule.settlePackages },
  { path: "/assets/pause", handler: pauseAssetsModule.pauseAssets },
  { path: "/plans/duplicate", handler: duplicatePlansModule.duplicatePlans },
  { path: "/venues/archive", handler: archiveVenuesModule.archiveVenues },
  { path: "/parcels/list", handler: listParcelsModule.listParcels },
  { path: "/refunds/reopen", handler: reopenRefundsModule.reopenRefunds },
  { path: "/badges/estimate", handler: estimateBadgesModule.estimateBadges },
  { path: "/stores/reopen", handler: reopenStoresModule.reopenStores },
  { path: "/enrollments/finalize", handler: finalizeEnrollmentsModule.finalizeEnrollments },
  { path: "/programs/estimate", handler: estimateProgramsModule.estimatePrograms },
  { path: "/guests/archive", handler: archiveGuestsModule.archiveGuests },
  { path: "/lessons/submit", handler: submitLessonsModule.submitLessons },
  { path: "/parcels/pin", handler: pinParcelsModule.pinParcels },
  { path: "/shifts/reassign", handler: reassignShiftsModule.reassignShifts },
  { path: "/tickets/hold", handler: holdTicketsModule.holdTickets },
  { path: "/carts/assign", handler: assignCartsModule.assignCarts },
  { path: "/memberships/submit", handler: submitMembershipsModule.submitMemberships },
  { path: "/shifts/publish", handler: publishShiftsModule.publishShifts },
  { path: "/rentals/reserve", handler: reserveRentalsModule.reserveRentals },
  { path: "/carts/create", handler: createCartsModule.createCarts },
  { path: "/vehicles/submit", handler: submitVehiclesModule.submitVehicles },
  { path: "/vehicles/submit/draft", handler: submitVehiclesModule.storeSubmitVehicles },
  { path: "/subscriptions/transfer", handler: transferSubscriptionsModule.transferSubscriptions },
  { path: "/discounts/track", handler: trackDiscountsModule.trackDiscounts },
  { path: "/shipments/detail", handler: detailShipmentsModule.detailShipments },
  { path: "/pickups/cancel", handler: cancelPickupsModule.cancelPickups },
  { path: "/categories/transfer", handler: transferCategoriesModule.transferCategories },
  { path: "/shifts/detail", handler: detailShiftsModule.detailShifts },
  { path: "/payments/summarize", handler: summarizePaymentsModule.summarizePayments },
  { path: "/tickets/reconcile", handler: reconcileTicketsModule.reconcileTickets },
  { path: "/parcels/settle", handler: settleParcelsModule.settleParcels },
  { path: "/events/create", handler: createEventsModule.createEvents },
  { path: "/menus/activate", handler: activateMenusModule.activateMenus },
  { path: "/memberships/resume", handler: resumeMembershipsModule.resumeMemberships },
  { path: "/proposals/reassign", handler: reassignProposalsModule.reassignProposals },
  { path: "/positions/restore", handler: restorePositionsModule.restorePositions },
  { path: "/courses/unlock", handler: unlockCoursesModule.unlockCourses },
  { path: "/orders/submit", handler: submitOrdersModule.submitOrders },
  { path: "/lessons/notify", handler: notifyLessonsModule.notifyLessons },
  { path: "/teams/create", handler: createTeamsModule.createTeams },
  { path: "/transfers/schedule", handler: scheduleTransfersModule.scheduleTransfers },
  { path: "/guests/activate/:id", handler: activateGuestsModule.activateGuests },
  { path: "/locations/split", handler: splitLocationsModule.splitLocations },
  { path: "/prescriptions/estimate", handler: estimatePrescriptionsModule.estimatePrescriptions },
  { path: "/enrollments/assign/:id", handler: assignEnrollmentsModule.assignEnrollments },
  { path: "/segments/batch", handler: batchSegmentsModule.batchSegments },
  { path: "/prescriptions/reconcile", handler: reconcilePrescriptionsModule.reconcilePrescriptions },
  { path: "/forecasts/extend", handler: extendForecastsModule.extendForecasts },
  { path: "/events/transfer", handler: transferEventsModule.transferEvents },
  { path: "/enrollments/archive", handler: archiveEnrollmentsModule.archiveEnrollments },
  { path: "/programs/list", handler: listProgramsModule.listPrograms },
  { path: "/carts/duplicate", handler: duplicateCartsModule.duplicateCarts },
  { path: "/carts/duplicate/draft", handler: duplicateCartsModule.storeDuplicateCarts },
  { path: "/projects/assign", handler: assignProjectsModule.assignProjects },
  { path: "/courses/pause", handler: pauseCoursesModule.pauseCourses },
  { path: "/pledges/settle", handler: settlePledgesModule.settlePledges },
  { path: "/grants/split", handler: splitGrantsModule.splitGrants },
  { path: "/proposals/track", handler: trackProposalsModule.trackProposals },
  { path: "/proposals/track/draft", handler: trackProposalsModule.storeTrackProposals },
  { path: "/bookings/extend", handler: extendBookingsModule.extendBookings },
  { path: "/stores/transfer", handler: transferStoresModule.transferStores },
  { path: "/contacts/merge", handler: mergeContactsModule.mergeContacts },
  { path: "/allocations/reopen", handler: reopenAllocationsModule.reopenAllocations },
  { path: "/vendors/track", handler: trackVendorsModule.trackVendors },
  { path: "/carts/reserve", handler: reserveCartsModule.reserveCarts },
  { path: "/visits/activate", handler: activateVisitsModule.activateVisits },
  { path: "/coupons/assign", handler: assignCouponsModule.assignCoupons },
  { path: "/articles/pin", handler: pinArticlesModule.pinArticles },
  { path: "/drivers/transfer", handler: transferDriversModule.transferDrivers },
  { path: "/milestones/approve", handler: approveMilestonesModule.approveMilestones },
  { path: "/products/close", handler: closeProductsModule.closeProducts },
  { path: "/projects/prioritize", handler: prioritizeProjectsModule.prioritizeProjects },
  { path: "/contracts/settle", handler: settleContractsModule.settleContracts },
  { path: "/bids/create", handler: createBidsModule.createBids },
  { path: "/periods/rank", handler: rankPeriodsModule.rankPeriods },
  { path: "/events/finalize", handler: finalizeEventsModule.finalizeEvents },
  { path: "/products/extend", handler: extendProductsModule.extendProducts },
  { path: "/packages/reassign", handler: reassignPackagesModule.reassignPackages },
  { path: "/expenses/suspend", handler: suspendExpensesModule.suspendExpenses },
  { path: "/plans/pause", handler: pausePlansModule.pausePlans },
  { path: "/reviews/hold", handler: holdReviewsModule.holdReviews },
  { path: "/visits/estimate", handler: estimateVisitsModule.estimateVisits },
  { path: "/tenants/batch", handler: batchTenantsModule.batchTenants },
  { path: "/tenants/batch/draft", handler: batchTenantsModule.storeBatchTenants },
  { path: "/articles/list", handler: listArticlesModule.listArticles },
  { path: "/listings/reopen", handler: reopenListingsModule.reopenListings },
  { path: "/pickups/reassign", handler: reassignPickupsModule.reassignPickups },
  { path: "/tasks/settle", handler: settleTasksModule.settleTasks },
  { path: "/vendors/activate", handler: activateVendorsModule.activateVendors },
  { path: "/proposals/update", handler: updateProposalsModule.updateProposals },
  { path: "/packages/reserve", handler: reservePackagesModule.reservePackages },
  { path: "/orders/activate", handler: activateOrdersModule.activateOrders },
  { path: "/pickups/tally", handler: tallyPickupsModule.tallyPickups },
  { path: "/donations/plan", handler: planDonationsModule.planDonations },
  { path: "/packages/detail", handler: detailPackagesModule.detailPackages },
  { path: "/packages/detail/draft", handler: detailPackagesModule.storeDetailPackages },
  { path: "/grants/unlock", handler: unlockGrantsModule.unlockGrants },
  { path: "/transfers/restore", handler: restoreTransfersModule.restoreTransfers },
  { path: "/vehicles/prioritize", handler: prioritizeVehiclesModule.prioritizeVehicles },
  { path: "/shipments/split", handler: splitShipmentsModule.splitShipments },
  { path: "/carriers/prioritize", handler: prioritizeCarriersModule.prioritizeCarriers },
  { path: "/enrollments/close", handler: closeEnrollmentsModule.closeEnrollments },
  { path: "/plans/reopen", handler: reopenPlansModule.reopenPlans },
  { path: "/tours/update", handler: updateToursModule.updateTours },
  { path: "/teams/suspend", handler: suspendTeamsModule.suspendTeams },
  { path: "/invoices/plan", handler: planInvoicesModule.planInvoices },
  { path: "/tenants/assign", handler: assignTenantsModule.assignTenants },
  { path: "/deposits/restore", handler: restoreDepositsModule.restoreDeposits },
  { path: "/customers/update", handler: updateCustomersModule.updateCustomers },
  { path: "/contacts/archive", handler: archiveContactsModule.archiveContacts },
  { path: "/reservations/submit", handler: submitReservationsModule.submitReservations },
  { path: "/reservations/submit/draft", handler: submitReservationsModule.storeSubmitReservations },
  { path: "/grants/merge/:id", handler: mergeGrantsModule.mergeGrants },
  { path: "/tenants/estimate", handler: estimateTenantsModule.estimateTenants },
  { path: "/surveys/reserve", handler: reserveSurveysModule.reserveSurveys },
  { path: "/surveys/reserve/draft", handler: reserveSurveysModule.storeReserveSurveys },
  { path: "/courses/approve", handler: approveCoursesModule.approveCourses },
  { path: "/prices/suspend", handler: suspendPricesModule.suspendPrices },
  { path: "/kits/split", handler: splitKitsModule.splitKits },
  { path: "/vendors/settle", handler: settleVendorsModule.settleVendors },
  { path: "/teams/review", handler: reviewTeamsModule.reviewTeams },
  { path: "/devices/summarize", handler: summarizeDevicesModule.summarizeDevices },
  { path: "/devices/summarize/draft", handler: summarizeDevicesModule.storeSummarizeDevices },
  { path: "/benefits/pause", handler: pauseBenefitsModule.pauseBenefits },
  { path: "/loans/reconcile", handler: reconcileLoansModule.reconcileLoans },
  { path: "/enrollments/plan/:id", handler: planEnrollmentsModule.planEnrollments },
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
