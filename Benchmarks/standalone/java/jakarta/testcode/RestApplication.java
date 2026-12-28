import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00005.class,
        BenchmarkTest00008.class,
        BenchmarkTest00013.class,
        BenchmarkTest00024.class,
        BenchmarkTest00028.class,
        BenchmarkTest00029.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00035.class,
        BenchmarkTest00036.class,
        BenchmarkTest00040.class,
        BenchmarkTest00041.class,
        BenchmarkTest00050.class,
        BenchmarkTest00055.class,
        BenchmarkTest00056.class,
        BenchmarkTest00058.class,
        BenchmarkTest00064.class,
        BenchmarkTest00065.class,
        BenchmarkTest00069.class,
        BenchmarkTest00075.class,
        BenchmarkTest00080.class,
        BenchmarkTest00084.class,
        BenchmarkTest00086.class,
        BenchmarkTest00088.class,
        BenchmarkTest00094.class,
        BenchmarkTest00095.class,
        BenchmarkTest00096.class,
        BenchmarkTest00102.class,
        BenchmarkTest00110.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00121.class,
        BenchmarkTest00122.class,
        BenchmarkTest00123.class,
        BenchmarkTest00124.class,
        BenchmarkTest00127.class,
        BenchmarkTest00133.class,
        BenchmarkTest00139.class,
        BenchmarkTest00143.class,
        BenchmarkTest00144.class,
        BenchmarkTest00145.class,
        BenchmarkTest00146.class,
        BenchmarkTest00147.class,
        BenchmarkTest00150.class,
        BenchmarkTest00152.class,
        BenchmarkTest00153.class,
        BenchmarkTest00154.class,
        BenchmarkTest00158.class,
        BenchmarkTest00160.class,
        BenchmarkTest00162.class,
        BenchmarkTest00164.class,
        BenchmarkTest00175.class,
        BenchmarkTest00176.class,
        BenchmarkTest00179.class,
        BenchmarkTest00182.class,
        BenchmarkTest00183.class,
        BenchmarkTest00184.class,
        BenchmarkTest00187.class,
        BenchmarkTest00189.class,
        BenchmarkTest00190.class,
        BenchmarkTest00195.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00201.class,
        BenchmarkTest00207.class,
        BenchmarkTest00208.class,
        BenchmarkTest00212.class,
        BenchmarkTest00217.class,
        BenchmarkTest00221.class,
        BenchmarkTest00223.class,
        BenchmarkTest00224.class,
        BenchmarkTest00225.class,
        BenchmarkTest00228.class,
        BenchmarkTest00231.class,
        BenchmarkTest00234.class,
        BenchmarkTest00235.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00240.class,
        BenchmarkTest00246.class,
        BenchmarkTest00252.class,
        BenchmarkTest00253.class,
        BenchmarkTest00257.class,
        BenchmarkTest00259.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00264.class,
        BenchmarkTest00265.class,
        BenchmarkTest00266.class,
        BenchmarkTest00268.class,
        BenchmarkTest00276.class,
        BenchmarkTest00277.class,
        BenchmarkTest00281.class,
        BenchmarkTest00287.class,
        BenchmarkTest00288.class,
        BenchmarkTest00291.class,
        BenchmarkTest00294.class,
        BenchmarkTest00296.class,
        BenchmarkTest00300.class,
        BenchmarkTest00306.class,
        BenchmarkTest00315.class,
        BenchmarkTest00318.class,
        BenchmarkTest00319.class,
        BenchmarkTest00328.class,
        BenchmarkTest00329.class,
        BenchmarkTest00333.class,
        BenchmarkTest00336.class,
        BenchmarkTest00338.class,
        BenchmarkTest00340.class,
        BenchmarkTest00341.class,
        BenchmarkTest00346.class,
        BenchmarkTest00353.class,
        BenchmarkTest00358.class,
        BenchmarkTest00362.class,
        BenchmarkTest00367.class,
        BenchmarkTest00369.class,
        BenchmarkTest00374.class,
        BenchmarkTest00380.class,
        BenchmarkTest00389.class,
        BenchmarkTest00395.class,
        BenchmarkTest00396.class,
        BenchmarkTest00398.class,
        BenchmarkTest00400.class,
        BenchmarkTest00402.class,
        BenchmarkTest00411.class,
        BenchmarkTest00414.class,
        BenchmarkTest00420.class,
        BenchmarkTest00425.class,
        BenchmarkTest00427.class,
        BenchmarkTest00443.class,
        BenchmarkTest00444.class,
        BenchmarkTest00456.class,
        BenchmarkTest00461.class,
        BenchmarkTest00464.class,
        BenchmarkTest00465.class,
        BenchmarkTest00467.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00474.class,
        BenchmarkTest00475.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00480.class,
        BenchmarkTest00482.class,
        BenchmarkTest00485.class,
        BenchmarkTest00487.class,
        BenchmarkTest00488.class,
        BenchmarkTest00494.class,
        BenchmarkTest00498.class,
        BenchmarkTest00499.class,
        BenchmarkTest00500.class,
        BenchmarkTest00503.class,
        BenchmarkTest00504.class,
        BenchmarkTest00507.class,
        BenchmarkTest00508.class,
        BenchmarkTest00511.class,
        BenchmarkTest00513.class,
        BenchmarkTest00514.class,
        BenchmarkTest00518.class,
        BenchmarkTest00520.class,
        BenchmarkTest00521.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00526.class,
        BenchmarkTest00528.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00003.class,
        BenchmarkTest00004.class,
        BenchmarkTest00006.class,
        BenchmarkTest00007.class,
        BenchmarkTest00009.class,
        BenchmarkTest00010.class,
        BenchmarkTest00011.class,
        BenchmarkTest00012.class,
        BenchmarkTest00014.class,
        BenchmarkTest00016.class,
        BenchmarkTest00017.class,
        BenchmarkTest00018.class,
        BenchmarkTest00019.class,
        BenchmarkTest00020.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00025.class,
        BenchmarkTest00026.class,
        BenchmarkTest00030.class,
        BenchmarkTest00037.class,
        BenchmarkTest00039.class,
        BenchmarkTest00042.class,
        BenchmarkTest00043.class,
        BenchmarkTest00044.class,
        BenchmarkTest00045.class,
        BenchmarkTest00046.class,
        BenchmarkTest00047.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00054.class,
        BenchmarkTest00057.class,
        BenchmarkTest00059.class,
        BenchmarkTest00060.class,
        BenchmarkTest00062.class,
        BenchmarkTest00063.class,
        BenchmarkTest00066.class,
        BenchmarkTest00067.class,
        BenchmarkTest00068.class,
        BenchmarkTest00070.class,
        BenchmarkTest00071.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00074.class,
        BenchmarkTest00076.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00079.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00085.class,
        BenchmarkTest00087.class,
        BenchmarkTest00089.class,
        BenchmarkTest00090.class,
        BenchmarkTest00093.class,
        BenchmarkTest00097.class,
        BenchmarkTest00098.class,
        BenchmarkTest00100.class,
        BenchmarkTest00101.class,
        BenchmarkTest00105.class,
        BenchmarkTest00106.class,
        BenchmarkTest00107.class,
        BenchmarkTest00108.class,
        BenchmarkTest00111.class,
        BenchmarkTest00112.class,
        BenchmarkTest00116.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00125.class,
        BenchmarkTest00126.class,
        BenchmarkTest00128.class,
        BenchmarkTest00130.class,
        BenchmarkTest00131.class,
        BenchmarkTest00134.class,
        BenchmarkTest00135.class,
        BenchmarkTest00136.class,
        BenchmarkTest00137.class,
        BenchmarkTest00138.class,
        BenchmarkTest00140.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00151.class,
        BenchmarkTest00156.class,
        BenchmarkTest00159.class,
        BenchmarkTest00163.class,
        BenchmarkTest00165.class,
        BenchmarkTest00167.class,
        BenchmarkTest00168.class,
        BenchmarkTest00170.class,
        BenchmarkTest00171.class,
        BenchmarkTest00172.class,
        BenchmarkTest00173.class,
        BenchmarkTest00177.class,
        BenchmarkTest00178.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00185.class,
        BenchmarkTest00186.class,
        BenchmarkTest00188.class,
        BenchmarkTest00191.class,
        BenchmarkTest00192.class,
        BenchmarkTest00193.class,
        BenchmarkTest00196.class,
        BenchmarkTest00197.class,
        BenchmarkTest00202.class,
        BenchmarkTest00203.class,
        BenchmarkTest00205.class,
        BenchmarkTest00206.class,
        BenchmarkTest00209.class,
        BenchmarkTest00210.class,
        BenchmarkTest00211.class,
        BenchmarkTest00213.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00218.class,
        BenchmarkTest00227.class,
        BenchmarkTest00229.class,
        BenchmarkTest00232.class,
        BenchmarkTest00233.class,
        BenchmarkTest00239.class,
        BenchmarkTest00241.class,
        BenchmarkTest00242.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00247.class,
        BenchmarkTest00248.class,
        BenchmarkTest00249.class,
        BenchmarkTest00251.class,
        BenchmarkTest00254.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00258.class,
        BenchmarkTest00260.class,
        BenchmarkTest00263.class,
        BenchmarkTest00267.class,
        BenchmarkTest00270.class,
        BenchmarkTest00271.class,
        BenchmarkTest00272.class,
        BenchmarkTest00273.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00278.class,
        BenchmarkTest00279.class,
        BenchmarkTest00280.class,
        BenchmarkTest00282.class,
        BenchmarkTest00284.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00289.class,
        BenchmarkTest00290.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00295.class,
        BenchmarkTest00298.class,
        BenchmarkTest00299.class,
        BenchmarkTest00301.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00305.class,
        BenchmarkTest00307.class,
        BenchmarkTest00308.class,
        BenchmarkTest00309.class,
        BenchmarkTest00310.class,
        BenchmarkTest00312.class,
        BenchmarkTest00313.class,
        BenchmarkTest00314.class,
        BenchmarkTest00316.class,
        BenchmarkTest00317.class,
        BenchmarkTest00320.class,
        BenchmarkTest00322.class,
        BenchmarkTest00323.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00326.class,
        BenchmarkTest00327.class,
        BenchmarkTest00331.class,
        BenchmarkTest00332.class,
        BenchmarkTest00335.class,
        BenchmarkTest00337.class,
        BenchmarkTest00339.class,
        BenchmarkTest00342.class,
        BenchmarkTest00343.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00347.class,
        BenchmarkTest00348.class,
        BenchmarkTest00349.class,
        BenchmarkTest00351.class,
        BenchmarkTest00352.class,
        BenchmarkTest00354.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00361.class,
        BenchmarkTest00365.class,
        BenchmarkTest00366.class,
        BenchmarkTest00368.class,
        BenchmarkTest00370.class,
        BenchmarkTest00371.class,
        BenchmarkTest00372.class,
        BenchmarkTest00373.class,
        BenchmarkTest00375.class,
        BenchmarkTest00376.class,
        BenchmarkTest00378.class,
        BenchmarkTest00381.class,
        BenchmarkTest00382.class,
        BenchmarkTest00384.class,
        BenchmarkTest00385.class,
        BenchmarkTest00386.class,
        BenchmarkTest00387.class,
        BenchmarkTest00388.class,
        BenchmarkTest00390.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00394.class,
        BenchmarkTest00397.class,
        BenchmarkTest00399.class,
        BenchmarkTest00401.class,
        BenchmarkTest00403.class,
        BenchmarkTest00404.class,
        BenchmarkTest00405.class,
        BenchmarkTest00408.class,
        BenchmarkTest00409.class,
        BenchmarkTest00410.class,
        BenchmarkTest00412.class,
        BenchmarkTest00413.class,
        BenchmarkTest00415.class,
        BenchmarkTest00417.class,
        BenchmarkTest00418.class,
        BenchmarkTest00419.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00428.class,
        BenchmarkTest00429.class,
        BenchmarkTest00430.class,
        BenchmarkTest00432.class,
        BenchmarkTest00433.class,
        BenchmarkTest00434.class,
        BenchmarkTest00435.class,
        BenchmarkTest00438.class,
        BenchmarkTest00439.class,
        BenchmarkTest00440.class,
        BenchmarkTest00441.class,
        BenchmarkTest00442.class,
        BenchmarkTest00445.class,
        BenchmarkTest00448.class,
        BenchmarkTest00449.class,
        BenchmarkTest00452.class,
        BenchmarkTest00453.class,
        BenchmarkTest00455.class,
        BenchmarkTest00457.class,
        BenchmarkTest00458.class,
        BenchmarkTest00459.class,
        BenchmarkTest00460.class,
        BenchmarkTest00462.class,
        BenchmarkTest00463.class,
        BenchmarkTest00470.class,
        BenchmarkTest00479.class,
        BenchmarkTest00481.class,
        BenchmarkTest00489.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00492.class,
        BenchmarkTest00493.class,
        BenchmarkTest00495.class,
        BenchmarkTest00496.class,
        BenchmarkTest00497.class,
        BenchmarkTest00501.class,
        BenchmarkTest00506.class,
        BenchmarkTest00509.class,
        BenchmarkTest00510.class,
        BenchmarkTest00512.class,
        BenchmarkTest00516.class,
        BenchmarkTest00517.class,
        BenchmarkTest00519.class,
        BenchmarkTest00522.class,
        BenchmarkTest00525.class,
        BenchmarkTest00527.class,
    };

    public RestApplication() {
        register(MultiPartFeature.class);
        for (Class<?> resource : RESOURCES) {
            register(resource);
            for (Class<?> nested : resource.getDeclaredClasses()) {
                if (nested.isAnnotationPresent(Provider.class)) {
                    register(nested);
                }
            }
        }
        for (Class<?> host : PROVIDER_HOSTS) {
            registerNestedProviders(host);
        }
        registerResources(singleton("/appointments/restore", BenchmarkTest00343::new));
        registerResources(singleton("/appointments/summarize", BenchmarkTest00215::new));
        registerResources(singleton("/articles/reconcile", BenchmarkTest00004::new));
        registerResources(singleton("/badges/approve", BenchmarkTest00388::new));
        registerResources(singleton("/badges/finalize", BenchmarkTest00492::new));
        registerResources(singleton("/bookings/activate", BenchmarkTest00325::new));
        registerResources(singleton("/bookings/approve", BenchmarkTest00462::new));
        registerResources(singleton("/bookings/publish", BenchmarkTest00014::new));
        registerResources(singleton("/bookings/resume", BenchmarkTest00348::new));
        registerResources(singleton("/campaigns/detail", BenchmarkTest00232::new));
        registerResources(singleton("/campaigns/finalize", BenchmarkTest00149::new));
        registerResources(singleton("/campaigns/pause", BenchmarkTest00245::new));
        registerResources(singleton("/categories/cancel", BenchmarkTest00044::new));
        registerResources(singleton("/categories/pin", BenchmarkTest00243::new));
        registerResources(singleton("/channels/extend", BenchmarkTest00170::new));
        registerResources(singleton("/channels/finalize", BenchmarkTest00068::new));
        registerResources(singleton("/collections/resume", BenchmarkTest00391::new));
        registerResources(singleton("/contracts/reconcile", BenchmarkTest00079::new));
        registerResources(singleton("/coupons/duplicate", BenchmarkTest00239::new));
        registerResources(singleton("/devices/assign", BenchmarkTest00351::new));
        registerResources(singleton("/devices/estimate", BenchmarkTest00385::new));
        registerResources(singleton("/devices/rate", BenchmarkTest00434::new));
        registerResources(singleton("/discounts/detail", BenchmarkTest00378::new));
        registerResources(singleton("/dispatches/archive", BenchmarkTest00057::new));
        registerResources(singleton("/dispatches/rate", BenchmarkTest00202::new));
        registerResources(singleton("/donations/cancel", BenchmarkTest00026::new));
        registerResources(singleton("/drivers/approve", BenchmarkTest00078::new));
        registerResources(singleton("/estimates/resume", BenchmarkTest00077::new));
        registerResources(singleton("/events/reconcile", BenchmarkTest00263::new));
        registerResources(singleton("/events/schedule", BenchmarkTest00159::new));
        registerResources(singleton("/expenses/activate", BenchmarkTest00365::new));
        registerResources(singleton("/facilities/confirm", BenchmarkTest00375::new));
        registerResources(singleton("/forecasts/track", BenchmarkTest00289::new));
        registerResources(singleton("/itineraries/assign", BenchmarkTest00298::new));
        registerResources(singleton("/leads/batch", BenchmarkTest00290::new));
        registerResources(singleton("/leads/estimate", BenchmarkTest00422::new));
        registerResources(singleton("/leads/reassign", BenchmarkTest00390::new));
        registerResources(singleton("/leases/estimate", BenchmarkTest00100::new));
        registerResources(singleton("/leases/prioritize", BenchmarkTest00307::new));
        registerResources(singleton("/lessons/notify", BenchmarkTest00188::new));
        registerResources(singleton("/lessons/rank", BenchmarkTest00254::new));
        registerResources(singleton("/loans/settle", BenchmarkTest00409::new));
        registerResources(singleton("/menus/activate", BenchmarkTest00010::new));
        registerResources(singleton("/menus/settle", BenchmarkTest00332::new));
        registerResources(singleton("/milestones/duplicate", BenchmarkTest00271::new));
        registerResources(singleton("/orders/reopen", BenchmarkTest00435::new));
        registerResources(singleton("/packages/batch", BenchmarkTest00525::new));
        registerResources(singleton("/packages/summarize", BenchmarkTest00112::new));
        registerResources(singleton("/parcels/reassign", BenchmarkTest00519::new));
        registerResources(singleton("/parcels/review", BenchmarkTest00470::new));
        registerResources(singleton("/partners/reassign", BenchmarkTest00527::new));
        registerResources(singleton("/partners/submit", BenchmarkTest00048::new));
        registerResources(singleton("/payouts/duplicate", BenchmarkTest00370::new));
        registerResources(singleton("/payouts/split", BenchmarkTest00210::new));
        registerResources(singleton("/periods/approve", BenchmarkTest00404::new));
        registerResources(singleton("/periods/reconcile", BenchmarkTest00249::new));
        registerResources(singleton("/pickups/archive", BenchmarkTest00372::new));
        registerResources(singleton("/pickups/close", BenchmarkTest00043::new));
        registerResources(singleton("/pickups/rate", BenchmarkTest00327::new));
        registerResources(singleton("/pickups/reopen", BenchmarkTest00067::new));
        registerResources(singleton("/plans/assign", BenchmarkTest00417::new));
        registerResources(singleton("/pledges/assign", BenchmarkTest00011::new));
        registerResources(singleton("/pledges/reassign", BenchmarkTest00274::new));
        registerResources(singleton("/positions/restore", BenchmarkTest00105::new));
        registerResources(singleton("/positions/suspend", BenchmarkTest00090::new));
        registerResources(singleton("/prescriptions/rate", BenchmarkTest00135::new));
        registerResources(singleton("/prescriptions/review", BenchmarkTest00131::new));
        registerResources(singleton("/prices/resume", BenchmarkTest00142::new));
        registerResources(singleton("/programs/reconcile", BenchmarkTest00326::new));
        registerResources(singleton("/quotes/reconcile", BenchmarkTest00357::new));
        registerResources(singleton("/ratings/plan", BenchmarkTest00119::new));
        registerResources(singleton("/ratings/transfer", BenchmarkTest00453::new));
        registerResources(singleton("/receipts/estimate", BenchmarkTest00452::new));
        registerResources(singleton("/refunds/confirm", BenchmarkTest00060::new));
        registerResources(singleton("/refunds/list", BenchmarkTest00497::new));
        registerResources(singleton("/refunds/update", BenchmarkTest00039::new));
        registerResources(singleton("/registrations/confirm", BenchmarkTest00107::new));
        registerResources(singleton("/registrations/resume", BenchmarkTest00009::new));
        registerResources(singleton("/reservations/confirm", BenchmarkTest00017::new));
        registerResources(singleton("/reservations/list", BenchmarkTest00493::new));
        registerResources(singleton("/reservations/update", BenchmarkTest00455::new));
        registerResources(singleton("/reviews/batch", BenchmarkTest00098::new));
        registerResources(singleton("/rosters/summarize", BenchmarkTest00421::new));
        registerResources(singleton("/seasons/plan", BenchmarkTest00072::new));
        registerResources(singleton("/segments/archive", BenchmarkTest00059::new));
        registerResources(singleton("/segments/resume", BenchmarkTest00324::new));
        registerResources(singleton("/shipments/close", BenchmarkTest00314::new));
        registerResources(singleton("/shipments/suspend", BenchmarkTest00376::new));
        registerResources(singleton("/stores/rank", BenchmarkTest00403::new));
        registerResources(singleton("/subscriptions/list", BenchmarkTest00140::new));
        registerResources(singleton("/suppliers/approve", BenchmarkTest00168::new));
        registerResources(singleton("/surveys/publish", BenchmarkTest00260::new));
        registerResources(singleton("/terms/create", BenchmarkTest00191::new));
        registerResources(singleton("/tickets/lock", BenchmarkTest00087::new));
        registerResources(singleton("/tickets/rate", BenchmarkTest00517::new));
        registerResources(singleton("/timesheets/create", BenchmarkTest00007::new));
        registerResources(singleton("/timesheets/review", BenchmarkTest00323::new));
        registerResources(singleton("/tours/pause", BenchmarkTest00349::new));
        registerResources(singleton("/trainings/prioritize", BenchmarkTest00270::new));
        registerResources(singleton("/transfers/hold", BenchmarkTest00345::new));
        registerResources(singleton("/units/hold", BenchmarkTest00419::new));
        registerResources(singleton("/vendors/confirm", BenchmarkTest00116::new));
        registerResources(singleton("/vendors/reopen", BenchmarkTest00495::new));
        registerResources(singleton("/venues/restore", BenchmarkTest00295::new));
        registerResources(singleton("/vouchers/archive", BenchmarkTest00066::new));
        registerResources(singleton("/vouchers/merge", BenchmarkTest00071::new));
        registerResources(singleton("/warehouses/assign", BenchmarkTest00310::new));
        registerResources(singleton("/warranties/batch", BenchmarkTest00522::new));
        registerResources(singleton("/wishlists/reassign", BenchmarkTest00003::new));
        registerResources(singleton("/wishlists/split", BenchmarkTest00381::new));
        registerResources(locator("/allocations/pause", () -> BenchmarkTest00278.class));
        registerResources(locator("/batches/archive", () -> BenchmarkTest00384.class));
        registerResources(locator("/bids/settle", () -> BenchmarkTest00125.class));
        registerResources(locator("/bids/unlock", () -> BenchmarkTest00309.class));
        registerResources(locator("/carriers/estimate", () -> BenchmarkTest00394.class));
        registerResources(locator("/categories/plan", () -> BenchmarkTest00081.class));
        registerResources(locator("/channels/price", () -> BenchmarkTest00344.class));
        registerResources(locator("/channels/suspend", () -> BenchmarkTest00242.class));
        registerResources(locator("/collections/notify", () -> BenchmarkTest00093.class));
        registerResources(locator("/contacts/duplicate", () -> BenchmarkTest00457.class));
        registerResources(locator("/contacts/review", () -> BenchmarkTest00410.class));
        registerResources(locator("/contracts/split", () -> BenchmarkTest00292.class));
        registerResources(locator("/courses/track", () -> BenchmarkTest00197.class));
        registerResources(locator("/departments/pause", () -> BenchmarkTest00070.class));
        registerResources(locator("/donations/pause", () -> BenchmarkTest00399.class));
        registerResources(locator("/estimates/reschedule", () -> BenchmarkTest00180.class));
        registerResources(locator("/expenses/hold", () -> BenchmarkTest00386.class));
        registerResources(locator("/expenses/split", () -> BenchmarkTest00509.class));
        registerResources(locator("/expenses/submit", () -> BenchmarkTest00209.class));
        registerResources(locator("/forecasts/tally", () -> BenchmarkTest00481.class));
        registerResources(locator("/inspections/hold", () -> BenchmarkTest00046.class));
        registerResources(locator("/inspections/notify", () -> BenchmarkTest00335.class));
        registerResources(locator("/installments/show", () -> BenchmarkTest00387.class));
        registerResources(locator("/itineraries/reschedule", () -> BenchmarkTest00211.class));
        registerResources(locator("/jobs/publish", () -> BenchmarkTest00418.class));
        registerResources(locator("/kits/duplicate", () -> BenchmarkTest00441.class));
        registerResources(locator("/leads/approve", () -> BenchmarkTest00126.class));
        registerResources(locator("/leads/reopen", () -> BenchmarkTest00148.class));
        registerResources(locator("/listings/pin", () -> BenchmarkTest00415.class));
        registerResources(locator("/listings/plan", () -> BenchmarkTest00006.class));
        registerResources(locator("/loans/price", () -> BenchmarkTest00138.class));
        registerResources(locator("/lots/track", () -> BenchmarkTest00206.class));
        registerResources(locator("/milestones/track", () -> BenchmarkTest00401.class));
        registerResources(locator("/orders/create", () -> BenchmarkTest00408.class));
        registerResources(locator("/orders/extend", () -> BenchmarkTest00317.class));
        registerResources(locator("/orders/finalize", () -> BenchmarkTest00233.class));
        registerResources(locator("/orders/pause", () -> BenchmarkTest00463.class));
        registerResources(locator("/parcels/suspend", () -> BenchmarkTest00429.class));
        registerResources(locator("/partners/extend", () -> BenchmarkTest00177.class));
        registerResources(locator("/partners/reopen", () -> BenchmarkTest00101.class));
        registerResources(locator("/payments/detail", () -> BenchmarkTest00054.class));
        registerResources(locator("/periods/tally", () -> BenchmarkTest00012.class));
        registerResources(locator("/pledges/activate", () -> BenchmarkTest00280.class));
        registerResources(locator("/portfolios/assign", () -> BenchmarkTest00366.class));
        registerResources(locator("/portfolios/resume", () -> BenchmarkTest00227.class));
        registerResources(locator("/positions/cancel", () -> BenchmarkTest00120.class));
        registerResources(locator("/prices/create", () -> BenchmarkTest00244.class));
        registerResources(locator("/products/restore", () -> BenchmarkTest00136.class));
        registerResources(locator("/products/split", () -> BenchmarkTest00279.class));
        registerResources(locator("/products/update", () -> BenchmarkTest00193.class));
        registerResources(locator("/programs/merge", () -> BenchmarkTest00352.class));
        registerResources(locator("/programs/notify", () -> BenchmarkTest00141.class));
        registerResources(locator("/programs/update", () -> BenchmarkTest00512.class));
        registerResources(locator("/projects/detail", () -> BenchmarkTest00258.class));
        registerResources(locator("/promotions/assign", () -> BenchmarkTest00163.class));
        registerResources(locator("/promotions/estimate", () -> BenchmarkTest00442.class));
        registerResources(locator("/promotions/reopen", () -> BenchmarkTest00030.class));
        registerResources(locator("/promotions/settle", () -> BenchmarkTest00214.class));
        registerResources(locator("/proposals/list", () -> BenchmarkTest00022.class));
        registerResources(locator("/proposals/reassign", () -> BenchmarkTest00167.class));
        registerResources(locator("/quotes/pin", () -> BenchmarkTest00347.class));
        registerResources(locator("/quotes/price", () -> BenchmarkTest00506.class));
        registerResources(locator("/rentals/reopen", () -> BenchmarkTest00501.class));
        registerResources(locator("/reservations/archive", () -> BenchmarkTest00299.class));
        registerResources(locator("/returns/batch", () -> BenchmarkTest00076.class));
        registerResources(locator("/returns/prioritize", () -> BenchmarkTest00165.class));
        registerResources(locator("/reviews/reassign", () -> BenchmarkTest00459.class));
        registerResources(locator("/seasons/settle", () -> BenchmarkTest00449.class));
        registerResources(locator("/segments/reserve", () -> BenchmarkTest00267.class));
        registerResources(locator("/shipments/price", () -> BenchmarkTest00361.class));
        registerResources(locator("/stores/extend", () -> BenchmarkTest00423.class));
        registerResources(locator("/surveys/lock", () -> BenchmarkTest00489.class));
        registerResources(locator("/surveys/update", () -> BenchmarkTest00049.class));
        registerResources(locator("/tasks/list", () -> BenchmarkTest00355.class));
        registerResources(locator("/teams/rank", () -> BenchmarkTest00241.class));
        registerResources(locator("/tenants/hold", () -> BenchmarkTest00016.class));
        registerResources(locator("/terms/approve", () -> BenchmarkTest00196.class));
        registerResources(locator("/timesheets/activate", () -> BenchmarkTest00428.class));
        registerResources(locator("/timesheets/schedule", () -> BenchmarkTest00432.class));
        registerResources(locator("/tours/approve", () -> BenchmarkTest00218.class));
        registerResources(locator("/trainings/batch", () -> BenchmarkTest00130.class));
        registerResources(locator("/transfers/merge", () -> BenchmarkTest00412.class));
        registerResources(locator("/units/detail", () -> BenchmarkTest00368.class));
        registerResources(locator("/units/rate", () -> BenchmarkTest00337.class));
        registerResources(locator("/vehicles/confirm", () -> BenchmarkTest00111.class));
        registerResources(locator("/vouchers/settle", () -> BenchmarkTest00303.class));
        registerResources(locator("/warehouses/create", () -> BenchmarkTest00316.class));
        registerResources(locator("/warehouses/pin", () -> BenchmarkTest00172.class));
        mountAt("/allocations/archive", BenchmarkTest00450.class);
        mountAt("/allocations/reconcile", BenchmarkTest00334.class);
        mountAt("/appointments/unlock", BenchmarkTest00330.class);
        mountAt("/assets/estimate", BenchmarkTest00053.class);
        mountAt("/assets/unlock", BenchmarkTest00446.class);
        mountAt("/badges/prioritize", BenchmarkTest00302.class);
        mountAt("/balances/pin", BenchmarkTest00174.class);
        mountAt("/benefits/archive", BenchmarkTest00033.class);
        mountAt("/bookings/show", BenchmarkTest00015.class);
        mountAt("/budgets/plan", BenchmarkTest00194.class);
        mountAt("/campaigns/show", BenchmarkTest00157.class);
        mountAt("/campaigns/update", BenchmarkTest00454.class);
        mountAt("/carts/summarize", BenchmarkTest00360.class);
        mountAt("/categories/summarize", BenchmarkTest00103.class);
        mountAt("/claims/reassign", BenchmarkTest00220.class);
        mountAt("/claims/restore", BenchmarkTest00393.class);
        mountAt("/clinics/hold", BenchmarkTest00023.class);
        mountAt("/contacts/publish", BenchmarkTest00436.class);
        mountAt("/customers/finalize", BenchmarkTest00379.class);
        mountAt("/deliveries/finalize", BenchmarkTest00451.class);
        mountAt("/departments/review", BenchmarkTest00092.class);
        mountAt("/discounts/cancel", BenchmarkTest00502.class);
        mountAt("/donations/track", BenchmarkTest00166.class);
        mountAt("/drivers/pin", BenchmarkTest00222.class);
        mountAt("/facilities/rate", BenchmarkTest00027.class);
        mountAt("/fleets/batch", BenchmarkTest00321.class);
        mountAt("/forecasts/approve", BenchmarkTest00466.class);
        mountAt("/grants/unlock", BenchmarkTest00364.class);
        mountAt("/guests/cancel", BenchmarkTest00104.class);
        mountAt("/guests/list", BenchmarkTest00099.class);
        mountAt("/inspections/update", BenchmarkTest00483.class);
        mountAt("/installments/notify", BenchmarkTest00250.class);
        mountAt("/itineraries/detail", BenchmarkTest00350.class);
        mountAt("/itineraries/submit", BenchmarkTest00484.class);
        mountAt("/itineraries/unlock", BenchmarkTest00002.class);
        mountAt("/leads/price", BenchmarkTest00109.class);
        mountAt("/lessons/detail", BenchmarkTest00363.class);
        mountAt("/lessons/lock", BenchmarkTest00383.class);
        mountAt("/loans/extend", BenchmarkTest00169.class);
        mountAt("/loans/resume", BenchmarkTest00486.class);
        mountAt("/lots/reschedule", BenchmarkTest00051.class);
        mountAt("/memberships/duplicate", BenchmarkTest00406.class);
        mountAt("/memberships/tally", BenchmarkTest00155.class);
        mountAt("/menus/lock", BenchmarkTest00269.class);
        mountAt("/menus/rate", BenchmarkTest00230.class);
        mountAt("/milestones/unlock", BenchmarkTest00471.class);
        mountAt("/orders/tally", BenchmarkTest00424.class);
        mountAt("/packages/confirm", BenchmarkTest00034.class);
        mountAt("/parcels/lock", BenchmarkTest00216.class);
        mountAt("/parcels/track", BenchmarkTest00204.class);
        mountAt("/payouts/activate", BenchmarkTest00297.class);
        mountAt("/periods/archive", BenchmarkTest00038.class);
        mountAt("/periods/lock", BenchmarkTest00407.class);
        mountAt("/pickups/reschedule", BenchmarkTest00091.class);
        mountAt("/prescriptions/lock", BenchmarkTest00311.class);
        mountAt("/programs/extend", BenchmarkTest00515.class);
        mountAt("/promotions/confirm", BenchmarkTest00052.class);
        mountAt("/proposals/show", BenchmarkTest00226.class);
        mountAt("/rentals/activate", BenchmarkTest00219.class);
        mountAt("/returns/price", BenchmarkTest00198.class);
        mountAt("/stores/resume", BenchmarkTest00238.class);
        mountAt("/surveys/duplicate", BenchmarkTest00161.class);
        mountAt("/surveys/list", BenchmarkTest00416.class);
        mountAt("/surveys/track", BenchmarkTest00129.class);
        mountAt("/tasks/reassign", BenchmarkTest00283.class);
        mountAt("/teams/close", BenchmarkTest00117.class);
        mountAt("/teams/pause", BenchmarkTest00431.class);
        mountAt("/teams/restore", BenchmarkTest00377.class);
        mountAt("/tenants/reserve", BenchmarkTest00447.class);
        mountAt("/trainings/transfer", BenchmarkTest00505.class);
        mountAt("/venues/merge", BenchmarkTest00115.class);
        mountAt("/visits/show", BenchmarkTest00359.class);
        mountAt("/vouchers/duplicate", BenchmarkTest00061.class);
        mountAt("/vouchers/summarize", BenchmarkTest00426.class);
        mountAt("/warranties/unlock", BenchmarkTest00437.class);
        mountAt("/wishlists/rate", BenchmarkTest00132.class);
        registerResources(Resource.builder(BenchmarkTest00045.class).path("/allocations/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00192.class).path("/appointments/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00445.class).path("/appointments/plan").build());
        registerResources(Resource.builder(BenchmarkTest00405.class).path("/appointments/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00171.class).path("/articles/hold").build());
        registerResources(Resource.builder(BenchmarkTest00496.class).path("/balances/pause").build());
        registerResources(Resource.builder(BenchmarkTest00342.class).path("/benefits/plan").build());
        registerResources(Resource.builder(BenchmarkTest00313.class).path("/benefits/show").build());
        registerResources(Resource.builder(BenchmarkTest00448.class).path("/branches/batch").build());
        registerResources(Resource.builder(BenchmarkTest00305.class).path("/budgets/rate").build());
        registerResources(Resource.builder(BenchmarkTest00042.class).path("/carriers/detail").build());
        registerResources(Resource.builder(BenchmarkTest00516.class).path("/carts/show").build());
        registerResources(Resource.builder(BenchmarkTest00433.class).path("/carts/split").build());
        registerResources(Resource.builder(BenchmarkTest00203.class).path("/categories/review").build());
        registerResources(Resource.builder(BenchmarkTest00285.class).path("/channels/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00037.class).path("/channels/settle").build());
        registerResources(Resource.builder(BenchmarkTest00255.class).path("/collections/archive").build());
        registerResources(Resource.builder(BenchmarkTest00382.class).path("/contacts/archive").build());
        registerResources(Resource.builder(BenchmarkTest00460.class).path("/customers/merge").build());
        registerResources(Resource.builder(BenchmarkTest00256.class).path("/customers/submit").build());
        registerResources(Resource.builder(BenchmarkTest00397.class).path("/dispatches/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00019.class).path("/dispatches/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00185.class).path("/forecasts/price").build());
        registerResources(Resource.builder(BenchmarkTest00186.class).path("/fulfillments/review").build());
        registerResources(Resource.builder(BenchmarkTest00151.class).path("/fulfillments/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00085.class).path("/inspections/pause").build());
        registerResources(Resource.builder(BenchmarkTest00181.class).path("/inspections/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00128.class).path("/installments/split").build());
        registerResources(Resource.builder(BenchmarkTest00356.class).path("/invoices/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00272.class).path("/leads/merge").build());
        registerResources(Resource.builder(BenchmarkTest00018.class).path("/leads/pause").build());
        registerResources(Resource.builder(BenchmarkTest00438.class).path("/leases/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00108.class).path("/lessons/assign").build());
        registerResources(Resource.builder(BenchmarkTest00229.class).path("/lessons/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00020.class).path("/lessons/review").build());
        registerResources(Resource.builder(BenchmarkTest00205.class).path("/loans/plan").build());
        registerResources(Resource.builder(BenchmarkTest00089.class).path("/lots/submit").build());
        registerResources(Resource.builder(BenchmarkTest00320.class).path("/lots/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00312.class).path("/menus/show").build());
        registerResources(Resource.builder(BenchmarkTest00173.class).path("/packages/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00251.class).path("/parcels/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00134.class).path("/partners/create").build());
        registerResources(Resource.builder(BenchmarkTest00063.class).path("/partners/plan").build());
        registerResources(Resource.builder(BenchmarkTest00247.class).path("/partners/restore").build());
        registerResources(Resource.builder(BenchmarkTest00047.class).path("/patients/merge").build());
        registerResources(Resource.builder(BenchmarkTest00286.class).path("/patients/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00354.class).path("/patients/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00373.class).path("/payments/plan").build());
        registerResources(Resource.builder(BenchmarkTest00458.class).path("/payouts/update").build());
        registerResources(Resource.builder(BenchmarkTest00097.class).path("/pickups/activate").build());
        registerResources(Resource.builder(BenchmarkTest00021.class).path("/plans/track").build());
        registerResources(Resource.builder(BenchmarkTest00073.class).path("/positions/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00025.class).path("/prices/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00430.class).path("/prices/settle").build());
        registerResources(Resource.builder(BenchmarkTest00413.class).path("/products/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00440.class).path("/projects/close").build());
        registerResources(Resource.builder(BenchmarkTest00248.class).path("/projects/create").build());
        registerResources(Resource.builder(BenchmarkTest00322.class).path("/promotions/show").build());
        registerResources(Resource.builder(BenchmarkTest00293.class).path("/ratings/settle").build());
        registerResources(Resource.builder(BenchmarkTest00074.class).path("/receipts/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00273.class).path("/receipts/rank").build());
        registerResources(Resource.builder(BenchmarkTest00083.class).path("/refunds/submit").build());
        registerResources(Resource.builder(BenchmarkTest00331.class).path("/registrations/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00491.class).path("/rentals/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00308.class).path("/rentals/split").build());
        registerResources(Resource.builder(BenchmarkTest00284.class).path("/reservations/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00213.class).path("/reviews/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00137.class).path("/rewards/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00082.class).path("/rosters/plan").build());
        registerResources(Resource.builder(BenchmarkTest00510.class).path("/seasons/restore").build());
        registerResources(Resource.builder(BenchmarkTest00392.class).path("/segments/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00439.class).path("/shipments/extend").build());
        registerResources(Resource.builder(BenchmarkTest00118.class).path("/surveys/archive").build());
        registerResources(Resource.builder(BenchmarkTest00001.class).path("/tasks/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00156.class).path("/tasks/tally").build());
        registerResources(Resource.builder(BenchmarkTest00371.class).path("/tasks/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00106.class).path("/tenants/plan").build());
        registerResources(Resource.builder(BenchmarkTest00339.class).path("/trips/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00304.class).path("/units/notify").build());
        registerResources(Resource.builder(BenchmarkTest00282.class).path("/vendors/detail").build());
        registerResources(Resource.builder(BenchmarkTest00275.class).path("/visits/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00062.class).path("/warehouses/publish").build());
        registerResources(Resource.builder(BenchmarkTest00479.class).path("/warehouses/restore").build());
        registerResources(Resource.builder(BenchmarkTest00301.class).path("/warranties/assign").build());
        registerResources(Resource.builder(BenchmarkTest00490.class).path("/warranties/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00178.class).path("/workorders/merge").build());
    }

    private void registerNestedProviders(Class<?> host) {
        for (Class<?> nested : host.getDeclaredClasses()) {
            if (nested.isAnnotationPresent(Provider.class)) {
                register(nested);
            }
        }
    }

    private void mountAt(String path, Class<?> resource) {
        registerResources(Resource.builder(resource).path(path).build());
        registerNestedProviders(resource);
    }

    public static final class Locator {
        private final Supplier<?> target;

        Locator(Supplier<?> target) {
            this.target = target;
        }

        public Object locate() {
            return target.get();
        }
    }

    private static Resource locator(String path, Supplier<?> target) {
        Resource.Builder resource = Resource.builder(path);
        try {
            resource.addMethod().handledBy(new Locator(target), Locator.class.getMethod("locate"));
        } catch (NoSuchMethodException e) {
            throw new IllegalStateException(e);
        }
        return resource.build();
    }

    private static Resource singleton(String path, Supplier<?> factory) {
        Object instance = factory.get();
        return locator(path, () -> instance);
    }
}
