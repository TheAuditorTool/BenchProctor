import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00003.class,
        BenchmarkTest00005.class,
        BenchmarkTest00010.class,
        BenchmarkTest00015.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00024.class,
        BenchmarkTest00030.class,
        BenchmarkTest00033.class,
        BenchmarkTest00036.class,
        BenchmarkTest00039.class,
        BenchmarkTest00040.class,
        BenchmarkTest00041.class,
        BenchmarkTest00043.class,
        BenchmarkTest00045.class,
        BenchmarkTest00046.class,
        BenchmarkTest00056.class,
        BenchmarkTest00057.class,
        BenchmarkTest00060.class,
        BenchmarkTest00063.class,
        BenchmarkTest00064.class,
        BenchmarkTest00065.class,
        BenchmarkTest00068.class,
        BenchmarkTest00069.class,
        BenchmarkTest00086.class,
        BenchmarkTest00087.class,
        BenchmarkTest00093.class,
        BenchmarkTest00095.class,
        BenchmarkTest00098.class,
        BenchmarkTest00103.class,
        BenchmarkTest00106.class,
        BenchmarkTest00111.class,
        BenchmarkTest00112.class,
        BenchmarkTest00121.class,
        BenchmarkTest00123.class,
        BenchmarkTest00127.class,
        BenchmarkTest00132.class,
        BenchmarkTest00133.class,
        BenchmarkTest00138.class,
        BenchmarkTest00139.class,
        BenchmarkTest00142.class,
        BenchmarkTest00146.class,
        BenchmarkTest00147.class,
        BenchmarkTest00149.class,
        BenchmarkTest00151.class,
        BenchmarkTest00153.class,
        BenchmarkTest00156.class,
        BenchmarkTest00157.class,
        BenchmarkTest00158.class,
        BenchmarkTest00159.class,
        BenchmarkTest00161.class,
        BenchmarkTest00164.class,
        BenchmarkTest00168.class,
        BenchmarkTest00171.class,
        BenchmarkTest00172.class,
        BenchmarkTest00173.class,
        BenchmarkTest00174.class,
        BenchmarkTest00176.class,
        BenchmarkTest00183.class,
        BenchmarkTest00186.class,
        BenchmarkTest00187.class,
        BenchmarkTest00194.class,
        BenchmarkTest00199.class,
        BenchmarkTest00202.class,
        BenchmarkTest00208.class,
        BenchmarkTest00210.class,
        BenchmarkTest00213.class,
        BenchmarkTest00219.class,
        BenchmarkTest00227.class,
        BenchmarkTest00229.class,
        BenchmarkTest00232.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00240.class,
        BenchmarkTest00241.class,
        BenchmarkTest00258.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00270.class,
        BenchmarkTest00273.class,
        BenchmarkTest00276.class,
        BenchmarkTest00278.class,
        BenchmarkTest00280.class,
        BenchmarkTest00283.class,
        BenchmarkTest00294.class,
        BenchmarkTest00296.class,
        BenchmarkTest00297.class,
        BenchmarkTest00299.class,
        BenchmarkTest00300.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00305.class,
        BenchmarkTest00306.class,
        BenchmarkTest00308.class,
        BenchmarkTest00310.class,
        BenchmarkTest00313.class,
        BenchmarkTest00318.class,
        BenchmarkTest00323.class,
        BenchmarkTest00327.class,
        BenchmarkTest00330.class,
        BenchmarkTest00334.class,
        BenchmarkTest00360.class,
        BenchmarkTest00364.class,
        BenchmarkTest00366.class,
        BenchmarkTest00367.class,
        BenchmarkTest00372.class,
        BenchmarkTest00381.class,
        BenchmarkTest00382.class,
        BenchmarkTest00385.class,
        BenchmarkTest00387.class,
        BenchmarkTest00402.class,
        BenchmarkTest00403.class,
        BenchmarkTest00407.class,
        BenchmarkTest00415.class,
        BenchmarkTest00417.class,
        BenchmarkTest00423.class,
        BenchmarkTest00432.class,
        BenchmarkTest00440.class,
        BenchmarkTest00445.class,
        BenchmarkTest00449.class,
        BenchmarkTest00459.class,
        BenchmarkTest00461.class,
        BenchmarkTest00471.class,
        BenchmarkTest00478.class,
        BenchmarkTest00479.class,
        BenchmarkTest00481.class,
        BenchmarkTest00482.class,
        BenchmarkTest00483.class,
        BenchmarkTest00489.class,
        BenchmarkTest00495.class,
        BenchmarkTest00497.class,
        BenchmarkTest00498.class,
        BenchmarkTest00501.class,
        BenchmarkTest00511.class,
        BenchmarkTest00513.class,
        BenchmarkTest00516.class,
        BenchmarkTest00521.class,
        BenchmarkTest00528.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00006.class,
        BenchmarkTest00008.class,
        BenchmarkTest00013.class,
        BenchmarkTest00014.class,
        BenchmarkTest00016.class,
        BenchmarkTest00017.class,
        BenchmarkTest00018.class,
        BenchmarkTest00019.class,
        BenchmarkTest00020.class,
        BenchmarkTest00023.class,
        BenchmarkTest00025.class,
        BenchmarkTest00026.class,
        BenchmarkTest00027.class,
        BenchmarkTest00028.class,
        BenchmarkTest00029.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00034.class,
        BenchmarkTest00037.class,
        BenchmarkTest00038.class,
        BenchmarkTest00042.class,
        BenchmarkTest00044.class,
        BenchmarkTest00047.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00051.class,
        BenchmarkTest00052.class,
        BenchmarkTest00053.class,
        BenchmarkTest00054.class,
        BenchmarkTest00055.class,
        BenchmarkTest00059.class,
        BenchmarkTest00062.class,
        BenchmarkTest00066.class,
        BenchmarkTest00070.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00076.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00080.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00088.class,
        BenchmarkTest00089.class,
        BenchmarkTest00090.class,
        BenchmarkTest00091.class,
        BenchmarkTest00092.class,
        BenchmarkTest00094.class,
        BenchmarkTest00096.class,
        BenchmarkTest00097.class,
        BenchmarkTest00099.class,
        BenchmarkTest00107.class,
        BenchmarkTest00109.class,
        BenchmarkTest00110.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00125.class,
        BenchmarkTest00126.class,
        BenchmarkTest00129.class,
        BenchmarkTest00130.class,
        BenchmarkTest00131.class,
        BenchmarkTest00135.class,
        BenchmarkTest00136.class,
        BenchmarkTest00140.class,
        BenchmarkTest00141.class,
        BenchmarkTest00143.class,
        BenchmarkTest00144.class,
        BenchmarkTest00148.class,
        BenchmarkTest00150.class,
        BenchmarkTest00152.class,
        BenchmarkTest00154.class,
        BenchmarkTest00155.class,
        BenchmarkTest00160.class,
        BenchmarkTest00162.class,
        BenchmarkTest00165.class,
        BenchmarkTest00166.class,
        BenchmarkTest00169.class,
        BenchmarkTest00170.class,
        BenchmarkTest00175.class,
        BenchmarkTest00177.class,
        BenchmarkTest00178.class,
        BenchmarkTest00179.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00182.class,
        BenchmarkTest00184.class,
        BenchmarkTest00185.class,
        BenchmarkTest00188.class,
        BenchmarkTest00189.class,
        BenchmarkTest00190.class,
        BenchmarkTest00191.class,
        BenchmarkTest00193.class,
        BenchmarkTest00195.class,
        BenchmarkTest00196.class,
        BenchmarkTest00200.class,
        BenchmarkTest00201.class,
        BenchmarkTest00203.class,
        BenchmarkTest00204.class,
        BenchmarkTest00205.class,
        BenchmarkTest00206.class,
        BenchmarkTest00207.class,
        BenchmarkTest00209.class,
        BenchmarkTest00211.class,
        BenchmarkTest00212.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00216.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00220.class,
        BenchmarkTest00221.class,
        BenchmarkTest00222.class,
        BenchmarkTest00223.class,
        BenchmarkTest00224.class,
        BenchmarkTest00225.class,
        BenchmarkTest00226.class,
        BenchmarkTest00228.class,
        BenchmarkTest00230.class,
        BenchmarkTest00231.class,
        BenchmarkTest00235.class,
        BenchmarkTest00238.class,
        BenchmarkTest00239.class,
        BenchmarkTest00245.class,
        BenchmarkTest00247.class,
        BenchmarkTest00248.class,
        BenchmarkTest00249.class,
        BenchmarkTest00250.class,
        BenchmarkTest00252.class,
        BenchmarkTest00253.class,
        BenchmarkTest00254.class,
        BenchmarkTest00255.class,
        BenchmarkTest00257.class,
        BenchmarkTest00259.class,
        BenchmarkTest00263.class,
        BenchmarkTest00264.class,
        BenchmarkTest00265.class,
        BenchmarkTest00266.class,
        BenchmarkTest00267.class,
        BenchmarkTest00271.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00279.class,
        BenchmarkTest00281.class,
        BenchmarkTest00282.class,
        BenchmarkTest00284.class,
        BenchmarkTest00285.class,
        BenchmarkTest00289.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00295.class,
        BenchmarkTest00298.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00307.class,
        BenchmarkTest00309.class,
        BenchmarkTest00311.class,
        BenchmarkTest00312.class,
        BenchmarkTest00315.class,
        BenchmarkTest00316.class,
        BenchmarkTest00319.class,
        BenchmarkTest00321.class,
        BenchmarkTest00322.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00326.class,
        BenchmarkTest00328.class,
        BenchmarkTest00333.class,
        BenchmarkTest00335.class,
        BenchmarkTest00336.class,
        BenchmarkTest00337.class,
        BenchmarkTest00340.class,
        BenchmarkTest00341.class,
        BenchmarkTest00343.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00346.class,
        BenchmarkTest00347.class,
        BenchmarkTest00349.class,
        BenchmarkTest00350.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00358.class,
        BenchmarkTest00363.class,
        BenchmarkTest00365.class,
        BenchmarkTest00368.class,
        BenchmarkTest00369.class,
        BenchmarkTest00370.class,
        BenchmarkTest00371.class,
        BenchmarkTest00373.class,
        BenchmarkTest00374.class,
        BenchmarkTest00375.class,
        BenchmarkTest00376.class,
        BenchmarkTest00377.class,
        BenchmarkTest00379.class,
        BenchmarkTest00380.class,
        BenchmarkTest00383.class,
        BenchmarkTest00384.class,
        BenchmarkTest00386.class,
        BenchmarkTest00388.class,
        BenchmarkTest00389.class,
        BenchmarkTest00390.class,
        BenchmarkTest00394.class,
        BenchmarkTest00395.class,
        BenchmarkTest00397.class,
        BenchmarkTest00398.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00405.class,
        BenchmarkTest00408.class,
        BenchmarkTest00409.class,
        BenchmarkTest00410.class,
        BenchmarkTest00411.class,
        BenchmarkTest00412.class,
        BenchmarkTest00413.class,
        BenchmarkTest00414.class,
        BenchmarkTest00416.class,
        BenchmarkTest00418.class,
        BenchmarkTest00419.class,
        BenchmarkTest00420.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00425.class,
        BenchmarkTest00426.class,
        BenchmarkTest00427.class,
        BenchmarkTest00428.class,
        BenchmarkTest00429.class,
        BenchmarkTest00430.class,
        BenchmarkTest00431.class,
        BenchmarkTest00433.class,
        BenchmarkTest00434.class,
        BenchmarkTest00435.class,
        BenchmarkTest00436.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00439.class,
        BenchmarkTest00441.class,
        BenchmarkTest00442.class,
        BenchmarkTest00443.class,
        BenchmarkTest00444.class,
        BenchmarkTest00446.class,
        BenchmarkTest00448.class,
        BenchmarkTest00450.class,
        BenchmarkTest00451.class,
        BenchmarkTest00452.class,
        BenchmarkTest00453.class,
        BenchmarkTest00454.class,
        BenchmarkTest00455.class,
        BenchmarkTest00458.class,
        BenchmarkTest00460.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00465.class,
        BenchmarkTest00466.class,
        BenchmarkTest00467.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00473.class,
        BenchmarkTest00474.class,
        BenchmarkTest00475.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00484.class,
        BenchmarkTest00485.class,
        BenchmarkTest00486.class,
        BenchmarkTest00487.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00492.class,
        BenchmarkTest00493.class,
        BenchmarkTest00494.class,
        BenchmarkTest00496.class,
        BenchmarkTest00499.class,
        BenchmarkTest00500.class,
        BenchmarkTest00502.class,
        BenchmarkTest00503.class,
        BenchmarkTest00504.class,
        BenchmarkTest00506.class,
        BenchmarkTest00508.class,
        BenchmarkTest00509.class,
        BenchmarkTest00510.class,
        BenchmarkTest00512.class,
        BenchmarkTest00514.class,
        BenchmarkTest00515.class,
        BenchmarkTest00518.class,
        BenchmarkTest00519.class,
        BenchmarkTest00520.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00525.class,
        BenchmarkTest00526.class,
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
        registerResources(singleton("/addresses/confirm", BenchmarkTest00307::new));
        registerResources(singleton("/addresses/submit", BenchmarkTest00355::new));
        registerResources(singleton("/agreements/price", BenchmarkTest00386::new));
        registerResources(singleton("/allocations/pin", BenchmarkTest00405::new));
        registerResources(singleton("/allocations/submit", BenchmarkTest00252::new));
        registerResources(singleton("/balances/price", BenchmarkTest00254::new));
        registerResources(singleton("/batches/extend", BenchmarkTest00247::new));
        registerResources(singleton("/batches/pin", BenchmarkTest00340::new));
        registerResources(singleton("/benefits/merge", BenchmarkTest00365::new));
        registerResources(singleton("/benefits/review", BenchmarkTest00394::new));
        registerResources(singleton("/bids/prioritize", BenchmarkTest00081::new));
        registerResources(singleton("/bookings/publish", BenchmarkTest00455::new));
        registerResources(singleton("/branches/schedule", BenchmarkTest00274::new));
        registerResources(singleton("/branches/show", BenchmarkTest00066::new));
        registerResources(singleton("/campaigns/approve", BenchmarkTest00027::new));
        registerResources(singleton("/campaigns/reopen", BenchmarkTest00380::new));
        registerResources(singleton("/categories/cancel", BenchmarkTest00023::new));
        registerResources(singleton("/claims/detail", BenchmarkTest00051::new));
        registerResources(singleton("/claims/merge", BenchmarkTest00131::new));
        registerResources(singleton("/clinics/hold", BenchmarkTest00096::new));
        registerResources(singleton("/collections/approve", BenchmarkTest00474::new));
        registerResources(singleton("/coupons/activate", BenchmarkTest00094::new));
        registerResources(singleton("/coupons/plan", BenchmarkTest00428::new));
        registerResources(singleton("/courses/rate", BenchmarkTest00383::new));
        registerResources(singleton("/customers/review", BenchmarkTest00337::new));
        registerResources(singleton("/deliveries/confirm", BenchmarkTest00284::new));
        registerResources(singleton("/departments/restore", BenchmarkTest00527::new));
        registerResources(singleton("/deposits/cancel", BenchmarkTest00453::new));
        registerResources(singleton("/deposits/reschedule", BenchmarkTest00315::new));
        registerResources(singleton("/deposits/track", BenchmarkTest00180::new));
        registerResources(singleton("/deposits/transfer", BenchmarkTest00037::new));
        registerResources(singleton("/devices/hold", BenchmarkTest00418::new));
        registerResources(singleton("/discounts/plan", BenchmarkTest00431::new));
        registerResources(singleton("/enrollments/pause", BenchmarkTest00336::new));
        registerResources(singleton("/estimates/confirm", BenchmarkTest00409::new));
        registerResources(singleton("/forecasts/pin", BenchmarkTest00182::new));
        registerResources(singleton("/fulfillments/merge", BenchmarkTest00454::new));
        registerResources(singleton("/fulfillments/schedule", BenchmarkTest00155::new));
        registerResources(singleton("/fulfillments/summarize", BenchmarkTest00125::new));
        registerResources(singleton("/grants/batch", BenchmarkTest00047::new));
        registerResources(singleton("/grants/close", BenchmarkTest00369::new));
        registerResources(singleton("/grants/reassign", BenchmarkTest00350::new));
        registerResources(singleton("/inspections/settle", BenchmarkTest00504::new));
        registerResources(singleton("/installments/finalize", BenchmarkTest00373::new));
        registerResources(singleton("/installments/hold", BenchmarkTest00196::new));
        registerResources(singleton("/jobs/duplicate", BenchmarkTest00510::new));
        registerResources(singleton("/leads/close", BenchmarkTest00466::new));
        registerResources(singleton("/leases/split", BenchmarkTest00441::new));
        registerResources(singleton("/listings/reconcile", BenchmarkTest00008::new));
        registerResources(singleton("/loans/price", BenchmarkTest00135::new));
        registerResources(singleton("/loans/resume", BenchmarkTest00225::new));
        registerResources(singleton("/locations/track", BenchmarkTest00458::new));
        registerResources(singleton("/lots/lock", BenchmarkTest00390::new));
        registerResources(singleton("/orders/notify", BenchmarkTest00506::new));
        registerResources(singleton("/partners/publish", BenchmarkTest00434::new));
        registerResources(singleton("/patients/batch", BenchmarkTest00469::new));
        registerResources(singleton("/patients/duplicate", BenchmarkTest00343::new));
        registerResources(singleton("/patients/reassign", BenchmarkTest00508::new));
        registerResources(singleton("/payments/price", BenchmarkTest00114::new));
        registerResources(singleton("/periods/merge", BenchmarkTest00370::new));
        registerResources(singleton("/pickups/unlock", BenchmarkTest00073::new));
        registerResources(singleton("/plans/archive", BenchmarkTest00055::new));
        registerResources(singleton("/plans/close", BenchmarkTest00038::new));
        registerResources(singleton("/portfolios/review", BenchmarkTest00089::new));
        registerResources(singleton("/positions/pin", BenchmarkTest00375::new));
        registerResources(singleton("/prescriptions/update", BenchmarkTest00420::new));
        registerResources(singleton("/programs/activate", BenchmarkTest00514::new));
        registerResources(singleton("/purchases/publish", BenchmarkTest00526::new));
        registerResources(singleton("/purchases/rate", BenchmarkTest00250::new));
        registerResources(singleton("/ratings/suspend", BenchmarkTest00193::new));
        registerResources(singleton("/receipts/list", BenchmarkTest00195::new));
        registerResources(singleton("/receipts/reschedule", BenchmarkTest00092::new));
        registerResources(singleton("/returns/submit", BenchmarkTest00130::new));
        registerResources(singleton("/returns/unlock", BenchmarkTest00473::new));
        registerResources(singleton("/reviews/schedule", BenchmarkTest00266::new));
        registerResources(singleton("/rosters/rank", BenchmarkTest00190::new));
        registerResources(singleton("/segments/prioritize", BenchmarkTest00160::new));
        registerResources(singleton("/stores/submit", BenchmarkTest00170::new));
        registerResources(singleton("/subscriptions/archive", BenchmarkTest00188::new));
        registerResources(singleton("/subscriptions/pause", BenchmarkTest00136::new));
        registerResources(singleton("/suppliers/notify", BenchmarkTest00499::new));
        registerResources(singleton("/suppliers/show", BenchmarkTest00206::new));
        registerResources(singleton("/teams/reassign", BenchmarkTest00200::new));
        registerResources(singleton("/teams/unlock", BenchmarkTest00265::new));
        registerResources(singleton("/tenants/list", BenchmarkTest00191::new));
        registerResources(singleton("/tickets/reassign", BenchmarkTest00515::new));
        registerResources(singleton("/tours/activate", BenchmarkTest00097::new));
        registerResources(singleton("/tours/restore", BenchmarkTest00519::new));
        registerResources(singleton("/tours/submit", BenchmarkTest00253::new));
        registerResources(singleton("/transfers/merge", BenchmarkTest00216::new));
        registerResources(singleton("/trips/archive", BenchmarkTest00328::new));
        registerResources(singleton("/trips/plan", BenchmarkTest00054::new));
        registerResources(singleton("/units/price", BenchmarkTest00512::new));
        registerResources(singleton("/vehicles/close", BenchmarkTest00500::new));
        registerResources(singleton("/vehicles/rank", BenchmarkTest00503::new));
        registerResources(singleton("/vendors/submit", BenchmarkTest00388::new));
        registerResources(singleton("/venues/reassign", BenchmarkTest00452::new));
        registerResources(singleton("/venues/reconcile", BenchmarkTest00107::new));
        registerResources(singleton("/visits/tally", BenchmarkTest00090::new));
        registerResources(singleton("/warehouses/batch", BenchmarkTest00026::new));
        registerResources(singleton("/warranties/price", BenchmarkTest00271::new));
        registerResources(singleton("/workorders/detail", BenchmarkTest00427::new));
        registerResources(locator("/allocations/batch", () -> BenchmarkTest00493.class));
        registerResources(locator("/appointments/estimate", () -> BenchmarkTest00119.class));
        registerResources(locator("/assets/reconcile", () -> BenchmarkTest00476.class));
        registerResources(locator("/badges/confirm", () -> BenchmarkTest00425.class));
        registerResources(locator("/bids/notify", () -> BenchmarkTest00044.class));
        registerResources(locator("/campaigns/assign", () -> BenchmarkTest00416.class));
        registerResources(locator("/campaigns/list", () -> BenchmarkTest00006.class));
        registerResources(locator("/carriers/notify", () -> BenchmarkTest00077.class));
        registerResources(locator("/categories/reserve", () -> BenchmarkTest00377.class));
        registerResources(locator("/claims/reserve", () -> BenchmarkTest00226.class));
        registerResources(locator("/collections/notify", () -> BenchmarkTest00410.class));
        registerResources(locator("/credits/show", () -> BenchmarkTest00148.class));
        registerResources(locator("/customers/duplicate", () -> BenchmarkTest00347.class));
        registerResources(locator("/deliveries/finalize", () -> BenchmarkTest00214.class));
        registerResources(locator("/departments/cancel", () -> BenchmarkTest00175.class));
        registerResources(locator("/departments/reschedule", () -> BenchmarkTest00279.class));
        registerResources(locator("/devices/summarize", () -> BenchmarkTest00496.class));
        registerResources(locator("/discounts/notify", () -> BenchmarkTest00412.class));
        registerResources(locator("/dispatches/batch", () -> BenchmarkTest00419.class));
        registerResources(locator("/dispatches/hold", () -> BenchmarkTest00238.class));
        registerResources(locator("/drivers/rank", () -> BenchmarkTest00486.class));
        registerResources(locator("/drivers/reassign", () -> BenchmarkTest00341.class));
        registerResources(locator("/enrollments/lock", () -> BenchmarkTest00408.class));
        registerResources(locator("/events/notify", () -> BenchmarkTest00448.class));
        registerResources(locator("/facilities/settle", () -> BenchmarkTest00368.class));
        registerResources(locator("/fleets/restore", () -> BenchmarkTest00082.class));
        registerResources(locator("/guests/resume", () -> BenchmarkTest00397.class));
        registerResources(locator("/inspections/schedule", () -> BenchmarkTest00422.class));
        registerResources(locator("/inspections/tally", () -> BenchmarkTest00398.class));
        registerResources(locator("/installments/estimate", () -> BenchmarkTest00484.class));
        registerResources(locator("/invoices/hold", () -> BenchmarkTest00395.class));
        registerResources(locator("/itineraries/update", () -> BenchmarkTest00078.class));
        registerResources(locator("/jobs/pin", () -> BenchmarkTest00264.class));
        registerResources(locator("/leads/track", () -> BenchmarkTest00166.class));
        registerResources(locator("/lessons/rate", () -> BenchmarkTest00239.class));
        registerResources(locator("/milestones/batch", () -> BenchmarkTest00468.class));
        registerResources(locator("/milestones/reassign", () -> BenchmarkTest00120.class));
        registerResources(locator("/orders/duplicate", () -> BenchmarkTest00426.class));
        registerResources(locator("/orders/review", () -> BenchmarkTest00113.class));
        registerResources(locator("/packages/batch", () -> BenchmarkTest00215.class));
        registerResources(locator("/packages/reschedule", () -> BenchmarkTest00220.class));
        registerResources(locator("/packages/reserve", () -> BenchmarkTest00248.class));
        registerResources(locator("/parcels/assign", () -> BenchmarkTest00267.class));
        registerResources(locator("/pledges/reconcile", () -> BenchmarkTest00129.class));
        registerResources(locator("/positions/estimate", () -> BenchmarkTest00465.class));
        registerResources(locator("/positions/split", () -> BenchmarkTest00204.class));
        registerResources(locator("/prices/duplicate", () -> BenchmarkTest00178.class));
        registerResources(locator("/projects/update", () -> BenchmarkTest00179.class));
        registerResources(locator("/quotes/batch", () -> BenchmarkTest00433.class));
        registerResources(locator("/ratings/finalize", () -> BenchmarkTest00034.class));
        registerResources(locator("/ratings/reconcile", () -> BenchmarkTest00181.class));
        registerResources(locator("/registrations/transfer", () -> BenchmarkTest00109.class));
        registerResources(locator("/rentals/archive", () -> BenchmarkTest00356.class));
        registerResources(locator("/rentals/rank", () -> BenchmarkTest00169.class));
        registerResources(locator("/returns/merge", () -> BenchmarkTest00309.class));
        registerResources(locator("/returns/prioritize", () -> BenchmarkTest00411.class));
        registerResources(locator("/rosters/reserve", () -> BenchmarkTest00363.class));
        registerResources(locator("/segments/notify", () -> BenchmarkTest00494.class));
        registerResources(locator("/stores/approve", () -> BenchmarkTest00413.class));
        registerResources(locator("/stores/prioritize", () -> BenchmarkTest00446.class));
        registerResources(locator("/subscriptions/merge", () -> BenchmarkTest00451.class));
        registerResources(locator("/surveys/archive", () -> BenchmarkTest00013.class));
        registerResources(locator("/tasks/confirm", () -> BenchmarkTest00490.class));
        registerResources(locator("/teams/confirm", () -> BenchmarkTest00281.class));
        registerResources(locator("/tenants/hold", () -> BenchmarkTest00349.class));
        registerResources(locator("/trainings/suspend", () -> BenchmarkTest00477.class));
        registerResources(locator("/transfers/create", () -> BenchmarkTest00374.class));
        registerResources(locator("/transfers/lock", () -> BenchmarkTest00460.class));
        registerResources(locator("/trips/detail", () -> BenchmarkTest00464.class));
        registerResources(locator("/units/list", () -> BenchmarkTest00442.class));
        registerResources(locator("/vouchers/split", () -> BenchmarkTest00053.class));
        registerResources(locator("/warehouses/archive", () -> BenchmarkTest00162.class));
        registerResources(locator("/wishlists/close", () -> BenchmarkTest00443.class));
        registerResources(locator("/wishlists/settle", () -> BenchmarkTest00020.class));
        mountAt("/addresses/reconcile", BenchmarkTest00352.class);
        mountAt("/assets/approve", BenchmarkTest00320.class);
        mountAt("/assets/detail", BenchmarkTest00108.class);
        mountAt("/assets/reassign", BenchmarkTest00234.class);
        mountAt("/badges/estimate", BenchmarkTest00084.class);
        mountAt("/balances/merge", BenchmarkTest00342.class);
        mountAt("/batches/reopen", BenchmarkTest00251.class);
        mountAt("/benefits/list", BenchmarkTest00331.class);
        mountAt("/benefits/suspend", BenchmarkTest00272.class);
        mountAt("/bookings/pause", BenchmarkTest00256.class);
        mountAt("/budgets/cancel", BenchmarkTest00048.class);
        mountAt("/budgets/rate", BenchmarkTest00011.class);
        mountAt("/carriers/show", BenchmarkTest00101.class);
        mountAt("/categories/lock", BenchmarkTest00505.class);
        mountAt("/claims/duplicate", BenchmarkTest00061.class);
        mountAt("/clinics/pin", BenchmarkTest00122.class);
        mountAt("/clinics/reconcile", BenchmarkTest00058.class);
        mountAt("/clinics/update", BenchmarkTest00246.class);
        mountAt("/collections/pin", BenchmarkTest00134.class);
        mountAt("/contracts/cancel", BenchmarkTest00105.class);
        mountAt("/courses/hold", BenchmarkTest00067.class);
        mountAt("/credits/archive", BenchmarkTest00517.class);
        mountAt("/credits/reschedule", BenchmarkTest00392.class);
        mountAt("/customers/cancel", BenchmarkTest00332.class);
        mountAt("/deposits/merge", BenchmarkTest00233.class);
        mountAt("/devices/batch", BenchmarkTest00456.class);
        mountAt("/devices/unlock", BenchmarkTest00075.class);
        mountAt("/dispatches/submit", BenchmarkTest00406.class);
        mountAt("/donations/transfer", BenchmarkTest00339.class);
        mountAt("/drivers/finalize", BenchmarkTest00137.class);
        mountAt("/estimates/list", BenchmarkTest00197.class);
        mountAt("/expenses/create", BenchmarkTest00198.class);
        mountAt("/facilities/activate", BenchmarkTest00286.class);
        mountAt("/facilities/estimate", BenchmarkTest00290.class);
        mountAt("/facilities/prioritize", BenchmarkTest00035.class);
        mountAt("/facilities/reassign", BenchmarkTest00522.class);
        mountAt("/guests/confirm", BenchmarkTest00507.class);
        mountAt("/guests/pause", BenchmarkTest00314.class);
        mountAt("/guests/tally", BenchmarkTest00192.class);
        mountAt("/installments/restore", BenchmarkTest00104.class);
        mountAt("/invoices/cancel", BenchmarkTest00351.class);
        mountAt("/leads/rank", BenchmarkTest00404.class);
        mountAt("/leases/close", BenchmarkTest00480.class);
        mountAt("/lessons/settle", BenchmarkTest00393.class);
        mountAt("/lots/close", BenchmarkTest00100.class);
        mountAt("/menus/close", BenchmarkTest00378.class);
        mountAt("/milestones/reopen", BenchmarkTest00447.class);
        mountAt("/orders/transfer", BenchmarkTest00071.class);
        mountAt("/packages/lock", BenchmarkTest00085.class);
        mountAt("/parcels/duplicate", BenchmarkTest00424.class);
        mountAt("/partners/pause", BenchmarkTest00362.class);
        mountAt("/pickups/activate", BenchmarkTest00118.class);
        mountAt("/pickups/pin", BenchmarkTest00317.class);
        mountAt("/plans/approve", BenchmarkTest00287.class);
        mountAt("/plans/batch", BenchmarkTest00396.class);
        mountAt("/portfolios/lock", BenchmarkTest00359.class);
        mountAt("/prices/list", BenchmarkTest00124.class);
        mountAt("/products/show", BenchmarkTest00277.class);
        mountAt("/programs/close", BenchmarkTest00269.class);
        mountAt("/promotions/create", BenchmarkTest00163.class);
        mountAt("/purchases/close", BenchmarkTest00128.class);
        mountAt("/purchases/extend", BenchmarkTest00457.class);
        mountAt("/quotes/tally", BenchmarkTest00004.class);
        mountAt("/ratings/notify", BenchmarkTest00488.class);
        mountAt("/refunds/reserve", BenchmarkTest00462.class);
        mountAt("/registrations/lock", BenchmarkTest00145.class);
        mountAt("/returns/reschedule", BenchmarkTest00291.class);
        mountAt("/reviews/resume", BenchmarkTest00260.class);
        mountAt("/reviews/suspend", BenchmarkTest00079.class);
        mountAt("/rewards/finalize", BenchmarkTest00401.class);
        mountAt("/seasons/duplicate", BenchmarkTest00102.class);
        mountAt("/segments/activate", BenchmarkTest00007.class);
        mountAt("/shifts/extend", BenchmarkTest00361.class);
        mountAt("/stores/create", BenchmarkTest00012.class);
        mountAt("/stores/rank", BenchmarkTest00354.class);
        mountAt("/subscriptions/price", BenchmarkTest00009.class);
        mountAt("/subscriptions/submit", BenchmarkTest00167.class);
        mountAt("/teams/summarize", BenchmarkTest00391.class);
        mountAt("/tickets/schedule", BenchmarkTest00329.class);
        mountAt("/tickets/split", BenchmarkTest00348.class);
        mountAt("/timesheets/publish", BenchmarkTest00472.class);
        mountAt("/timesheets/review", BenchmarkTest00117.class);
        mountAt("/transfers/summarize", BenchmarkTest00268.class);
        mountAt("/vehicles/batch", BenchmarkTest00074.class);
        mountAt("/visits/create", BenchmarkTest00242.class);
        mountAt("/visits/price", BenchmarkTest00338.class);
        mountAt("/vouchers/reconcile", BenchmarkTest00353.class);
        mountAt("/warranties/rank", BenchmarkTest00288.class);
        mountAt("/workorders/rank", BenchmarkTest00243.class);
        mountAt("/workorders/suspend", BenchmarkTest00244.class);
        registerResources(Resource.builder(BenchmarkTest00525.class).path("/agreements/show").build());
        registerResources(Resource.builder(BenchmarkTest00203.class).path("/appointments/split").build());
        registerResources(Resource.builder(BenchmarkTest00524.class).path("/balances/pin").build());
        registerResources(Resource.builder(BenchmarkTest00263.class).path("/balances/rank").build());
        registerResources(Resource.builder(BenchmarkTest00358.class).path("/balances/split").build());
        registerResources(Resource.builder(BenchmarkTest00438.class).path("/batches/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00209.class).path("/batches/detail").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/batches/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00088.class).path("/batches/split").build());
        registerResources(Resource.builder(BenchmarkTest00249.class).path("/benefits/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00322.class).path("/bids/submit").build());
        registerResources(Resource.builder(BenchmarkTest00072.class).path("/bookings/archive").build());
        registerResources(Resource.builder(BenchmarkTest00185.class).path("/branches/batch").build());
        registerResources(Resource.builder(BenchmarkTest00223.class).path("/branches/rate").build());
        registerResources(Resource.builder(BenchmarkTest00231.class).path("/budgets/publish").build());
        registerResources(Resource.builder(BenchmarkTest00177.class).path("/carriers/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00319.class).path("/categories/activate").build());
        registerResources(Resource.builder(BenchmarkTest00414.class).path("/channels/pause").build());
        registerResources(Resource.builder(BenchmarkTest00144.class).path("/channels/settle").build());
        registerResources(Resource.builder(BenchmarkTest00518.class).path("/clinics/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00325.class).path("/clinics/split").build());
        registerResources(Resource.builder(BenchmarkTest00059.class).path("/clinics/track").build());
        registerResources(Resource.builder(BenchmarkTest00492.class).path("/collections/extend").build());
        registerResources(Resource.builder(BenchmarkTest00463.class).path("/contacts/approve").build());
        registerResources(Resource.builder(BenchmarkTest00257.class).path("/contacts/extend").build());
        registerResources(Resource.builder(BenchmarkTest00224.class).path("/coupons/archive").build());
        registerResources(Resource.builder(BenchmarkTest00154.class).path("/courses/assign").build());
        registerResources(Resource.builder(BenchmarkTest00467.class).path("/courses/detail").build());
        registerResources(Resource.builder(BenchmarkTest00115.class).path("/credits/rate").build());
        registerResources(Resource.builder(BenchmarkTest00282.class).path("/customers/restore").build());
        registerResources(Resource.builder(BenchmarkTest00520.class).path("/deliveries/assign").build());
        registerResources(Resource.builder(BenchmarkTest00345.class).path("/departments/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00475.class).path("/devices/activate").build());
        registerResources(Resource.builder(BenchmarkTest00218.class).path("/devices/submit").build());
        registerResources(Resource.builder(BenchmarkTest00430.class).path("/discounts/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00152.class).path("/drivers/submit").build());
        registerResources(Resource.builder(BenchmarkTest00450.class).path("/drivers/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00110.class).path("/enrollments/merge").build());
        registerResources(Resource.builder(BenchmarkTest00050.class).path("/enrollments/track").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/expenses/lock").build());
        registerResources(Resource.builder(BenchmarkTest00189.class).path("/facilities/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/facilities/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00184.class).path("/fleets/show").build());
        registerResources(Resource.builder(BenchmarkTest00311.class).path("/forecasts/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00052.class).path("/forecasts/update").build());
        registerResources(Resource.builder(BenchmarkTest00324.class).path("/fulfillments/extend").build());
        registerResources(Resource.builder(BenchmarkTest00212.class).path("/fulfillments/publish").build());
        registerResources(Resource.builder(BenchmarkTest00221.class).path("/fulfillments/tally").build());
        registerResources(Resource.builder(BenchmarkTest00485.class).path("/fulfillments/update").build());
        registerResources(Resource.builder(BenchmarkTest00049.class).path("/inspections/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00289.class).path("/installments/publish").build());
        registerResources(Resource.builder(BenchmarkTest00312.class).path("/invoices/rank").build());
        registerResources(Resource.builder(BenchmarkTest00080.class).path("/kits/assign").build());
        registerResources(Resource.builder(BenchmarkTest00259.class).path("/kits/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00421.class).path("/leads/update").build());
        registerResources(Resource.builder(BenchmarkTest00025.class).path("/leases/assign").build());
        registerResources(Resource.builder(BenchmarkTest00028.class).path("/listings/merge").build());
        registerResources(Resource.builder(BenchmarkTest00435.class).path("/loans/create").build());
        registerResources(Resource.builder(BenchmarkTest00017.class).path("/locations/pin").build());
        registerResources(Resource.builder(BenchmarkTest00523.class).path("/lots/notify").build());
        registerResources(Resource.builder(BenchmarkTest00389.class).path("/memberships/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00295.class).path("/milestones/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00222.class).path("/milestones/plan").build());
        registerResources(Resource.builder(BenchmarkTest00031.class).path("/milestones/publish").build());
        registerResources(Resource.builder(BenchmarkTest00346.class).path("/orders/update").build());
        registerResources(Resource.builder(BenchmarkTest00444.class).path("/packages/plan").build());
        registerResources(Resource.builder(BenchmarkTest00126.class).path("/packages/show").build());
        registerResources(Resource.builder(BenchmarkTest00143.class).path("/partners/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00470.class).path("/patients/pin").build());
        registerResources(Resource.builder(BenchmarkTest00018.class).path("/patients/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00014.class).path("/periods/assign").build());
        registerResources(Resource.builder(BenchmarkTest00400.class).path("/periods/show").build());
        registerResources(Resource.builder(BenchmarkTest00230.class).path("/pledges/settle").build());
        registerResources(Resource.builder(BenchmarkTest00379.class).path("/portfolios/notify").build());
        registerResources(Resource.builder(BenchmarkTest00016.class).path("/positions/lock").build());
        registerResources(Resource.builder(BenchmarkTest00333.class).path("/prescriptions/assign").build());
        registerResources(Resource.builder(BenchmarkTest00032.class).path("/prices/close").build());
        registerResources(Resource.builder(BenchmarkTest00357.class).path("/products/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00436.class).path("/projects/approve").build());
        registerResources(Resource.builder(BenchmarkTest00141.class).path("/promotions/assign").build());
        registerResources(Resource.builder(BenchmarkTest00235.class).path("/proposals/rank").build());
        registerResources(Resource.builder(BenchmarkTest00150.class).path("/proposals/tally").build());
        registerResources(Resource.builder(BenchmarkTest00228.class).path("/purchases/archive").build());
        registerResources(Resource.builder(BenchmarkTest00099.class).path("/receipts/plan").build());
        registerResources(Resource.builder(BenchmarkTest00509.class).path("/refunds/publish").build());
        registerResources(Resource.builder(BenchmarkTest00301.class).path("/registrations/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00019.class).path("/returns/archive").build());
        registerResources(Resource.builder(BenchmarkTest00293.class).path("/returns/rank").build());
        registerResources(Resource.builder(BenchmarkTest00376.class).path("/reviews/publish").build());
        registerResources(Resource.builder(BenchmarkTest00211.class).path("/rewards/batch").build());
        registerResources(Resource.builder(BenchmarkTest00116.class).path("/rosters/resume").build());
        registerResources(Resource.builder(BenchmarkTest00275.class).path("/rosters/track").build());
        registerResources(Resource.builder(BenchmarkTest00502.class).path("/seasons/publish").build());
        registerResources(Resource.builder(BenchmarkTest00292.class).path("/segments/approve").build());
        registerResources(Resource.builder(BenchmarkTest00326.class).path("/shifts/archive").build());
        registerResources(Resource.builder(BenchmarkTest00371.class).path("/shipments/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00344.class).path("/shipments/notify").build());
        registerResources(Resource.builder(BenchmarkTest00491.class).path("/shipments/track").build());
        registerResources(Resource.builder(BenchmarkTest00076.class).path("/subscriptions/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00083.class).path("/subscriptions/restore").build());
        registerResources(Resource.builder(BenchmarkTest00245.class).path("/tasks/settle").build());
        registerResources(Resource.builder(BenchmarkTest00070.class).path("/tenants/approve").build());
        registerResources(Resource.builder(BenchmarkTest00429.class).path("/tenants/extend").build());
        registerResources(Resource.builder(BenchmarkTest00384.class).path("/tenants/pin").build());
        registerResources(Resource.builder(BenchmarkTest00437.class).path("/terms/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00205.class).path("/terms/notify").build());
        registerResources(Resource.builder(BenchmarkTest00140.class).path("/tickets/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00487.class).path("/tours/pause").build());
        registerResources(Resource.builder(BenchmarkTest00062.class).path("/tours/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00316.class).path("/transfers/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00321.class).path("/transfers/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00298.class).path("/trips/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00255.class).path("/vehicles/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00201.class).path("/vendors/hold").build());
        registerResources(Resource.builder(BenchmarkTest00042.class).path("/vendors/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00165.class).path("/venues/show").build());
        registerResources(Resource.builder(BenchmarkTest00217.class).path("/venues/submit").build());
        registerResources(Resource.builder(BenchmarkTest00335.class).path("/visits/merge").build());
        registerResources(Resource.builder(BenchmarkTest00285.class).path("/warranties/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00207.class).path("/warranties/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00439.class).path("/wishlists/assign").build());
        registerResources(Resource.builder(BenchmarkTest00091.class).path("/wishlists/price").build());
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
