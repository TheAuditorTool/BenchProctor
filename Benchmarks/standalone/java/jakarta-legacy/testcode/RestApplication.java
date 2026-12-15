import javax.ws.rs.ApplicationPath;
import javax.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00008.class,
        BenchmarkTest00051.class,
        BenchmarkTest00064.class,
        BenchmarkTest00075.class,
        BenchmarkTest00081.class,
        BenchmarkTest00089.class,
        BenchmarkTest00095.class,
        BenchmarkTest00100.class,
        BenchmarkTest00105.class,
        BenchmarkTest00106.class,
        BenchmarkTest00110.class,
        BenchmarkTest00112.class,
        BenchmarkTest00114.class,
        BenchmarkTest00119.class,
        BenchmarkTest00127.class,
        BenchmarkTest00129.class,
        BenchmarkTest00131.class,
        BenchmarkTest00132.class,
        BenchmarkTest00137.class,
        BenchmarkTest00139.class,
        BenchmarkTest00143.class,
        BenchmarkTest00149.class,
        BenchmarkTest00153.class,
        BenchmarkTest00154.class,
        BenchmarkTest00155.class,
        BenchmarkTest00160.class,
        BenchmarkTest00163.class,
        BenchmarkTest00168.class,
        BenchmarkTest00171.class,
        BenchmarkTest00174.class,
        BenchmarkTest00175.class,
        BenchmarkTest00176.class,
        BenchmarkTest00178.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00183.class,
        BenchmarkTest00189.class,
        BenchmarkTest00193.class,
        BenchmarkTest00194.class,
        BenchmarkTest00201.class,
        BenchmarkTest00204.class,
        BenchmarkTest00206.class,
        BenchmarkTest00211.class,
        BenchmarkTest00215.class,
        BenchmarkTest00220.class,
        BenchmarkTest00223.class,
        BenchmarkTest00226.class,
        BenchmarkTest00228.class,
        BenchmarkTest00229.class,
        BenchmarkTest00230.class,
        BenchmarkTest00231.class,
        BenchmarkTest00232.class,
        BenchmarkTest00233.class,
        BenchmarkTest00234.class,
        BenchmarkTest00237.class,
        BenchmarkTest00239.class,
        BenchmarkTest00240.class,
        BenchmarkTest00242.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00246.class,
        BenchmarkTest00248.class,
        BenchmarkTest00249.class,
        BenchmarkTest00251.class,
        BenchmarkTest00252.class,
        BenchmarkTest00254.class,
        BenchmarkTest00256.class,
        BenchmarkTest00259.class,
        BenchmarkTest00260.class,
        BenchmarkTest00264.class,
        BenchmarkTest00268.class,
        BenchmarkTest00272.class,
        BenchmarkTest00273.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00276.class,
        BenchmarkTest00280.class,
        BenchmarkTest00281.class,
        BenchmarkTest00287.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00294.class,
        BenchmarkTest00295.class,
        BenchmarkTest00297.class,
        BenchmarkTest00298.class,
        BenchmarkTest00305.class,
        BenchmarkTest00307.class,
        BenchmarkTest00311.class,
        BenchmarkTest00315.class,
        BenchmarkTest00318.class,
        BenchmarkTest00321.class,
        BenchmarkTest00322.class,
        BenchmarkTest00329.class,
        BenchmarkTest00330.class,
        BenchmarkTest00332.class,
        BenchmarkTest00337.class,
        BenchmarkTest00341.class,
        BenchmarkTest00349.class,
        BenchmarkTest00351.class,
        BenchmarkTest00352.class,
        BenchmarkTest00353.class,
        BenchmarkTest00354.class,
        BenchmarkTest00358.class,
        BenchmarkTest00361.class,
        BenchmarkTest00362.class,
        BenchmarkTest00363.class,
        BenchmarkTest00369.class,
        BenchmarkTest00372.class,
        BenchmarkTest00376.class,
        BenchmarkTest00381.class,
        BenchmarkTest00384.class,
        BenchmarkTest00386.class,
        BenchmarkTest00390.class,
        BenchmarkTest00394.class,
        BenchmarkTest00397.class,
        BenchmarkTest00404.class,
        BenchmarkTest00415.class,
        BenchmarkTest00416.class,
        BenchmarkTest00419.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00425.class,
        BenchmarkTest00428.class,
        BenchmarkTest00432.class,
        BenchmarkTest00433.class,
        BenchmarkTest00440.class,
        BenchmarkTest00443.class,
        BenchmarkTest00446.class,
        BenchmarkTest00456.class,
        BenchmarkTest00466.class,
        BenchmarkTest00467.class,
        BenchmarkTest00472.class,
        BenchmarkTest00476.class,
        BenchmarkTest00485.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00493.class,
        BenchmarkTest00495.class,
        BenchmarkTest00504.class,
        BenchmarkTest00506.class,
        BenchmarkTest00513.class,
        BenchmarkTest00518.class,
        BenchmarkTest00519.class,
        BenchmarkTest00521.class,
        BenchmarkTest00529.class,
        BenchmarkTest00531.class,
        BenchmarkTest00540.class,
        BenchmarkTest00542.class,
        BenchmarkTest00546.class,
        BenchmarkTest00554.class,
        BenchmarkTest00556.class,
        BenchmarkTest00566.class,
        BenchmarkTest00571.class,
        BenchmarkTest00574.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00003.class,
        BenchmarkTest00004.class,
        BenchmarkTest00005.class,
        BenchmarkTest00006.class,
        BenchmarkTest00009.class,
        BenchmarkTest00010.class,
        BenchmarkTest00012.class,
        BenchmarkTest00013.class,
        BenchmarkTest00014.class,
        BenchmarkTest00015.class,
        BenchmarkTest00016.class,
        BenchmarkTest00017.class,
        BenchmarkTest00018.class,
        BenchmarkTest00019.class,
        BenchmarkTest00020.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00023.class,
        BenchmarkTest00026.class,
        BenchmarkTest00027.class,
        BenchmarkTest00030.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00033.class,
        BenchmarkTest00034.class,
        BenchmarkTest00036.class,
        BenchmarkTest00037.class,
        BenchmarkTest00038.class,
        BenchmarkTest00039.class,
        BenchmarkTest00040.class,
        BenchmarkTest00042.class,
        BenchmarkTest00044.class,
        BenchmarkTest00047.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00054.class,
        BenchmarkTest00057.class,
        BenchmarkTest00058.class,
        BenchmarkTest00059.class,
        BenchmarkTest00060.class,
        BenchmarkTest00061.class,
        BenchmarkTest00062.class,
        BenchmarkTest00063.class,
        BenchmarkTest00065.class,
        BenchmarkTest00070.class,
        BenchmarkTest00071.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00074.class,
        BenchmarkTest00076.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00079.class,
        BenchmarkTest00080.class,
        BenchmarkTest00083.class,
        BenchmarkTest00085.class,
        BenchmarkTest00086.class,
        BenchmarkTest00088.class,
        BenchmarkTest00091.class,
        BenchmarkTest00092.class,
        BenchmarkTest00093.class,
        BenchmarkTest00094.class,
        BenchmarkTest00096.class,
        BenchmarkTest00099.class,
        BenchmarkTest00101.class,
        BenchmarkTest00103.class,
        BenchmarkTest00104.class,
        BenchmarkTest00107.class,
        BenchmarkTest00108.class,
        BenchmarkTest00109.class,
        BenchmarkTest00113.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00120.class,
        BenchmarkTest00122.class,
        BenchmarkTest00123.class,
        BenchmarkTest00124.class,
        BenchmarkTest00125.class,
        BenchmarkTest00126.class,
        BenchmarkTest00128.class,
        BenchmarkTest00133.class,
        BenchmarkTest00136.class,
        BenchmarkTest00138.class,
        BenchmarkTest00140.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00144.class,
        BenchmarkTest00145.class,
        BenchmarkTest00146.class,
        BenchmarkTest00150.class,
        BenchmarkTest00151.class,
        BenchmarkTest00152.class,
        BenchmarkTest00156.class,
        BenchmarkTest00158.class,
        BenchmarkTest00159.class,
        BenchmarkTest00161.class,
        BenchmarkTest00162.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00169.class,
        BenchmarkTest00170.class,
        BenchmarkTest00173.class,
        BenchmarkTest00177.class,
        BenchmarkTest00179.class,
        BenchmarkTest00182.class,
        BenchmarkTest00184.class,
        BenchmarkTest00185.class,
        BenchmarkTest00186.class,
        BenchmarkTest00187.class,
        BenchmarkTest00188.class,
        BenchmarkTest00190.class,
        BenchmarkTest00191.class,
        BenchmarkTest00192.class,
        BenchmarkTest00195.class,
        BenchmarkTest00196.class,
        BenchmarkTest00198.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00203.class,
        BenchmarkTest00205.class,
        BenchmarkTest00208.class,
        BenchmarkTest00209.class,
        BenchmarkTest00213.class,
        BenchmarkTest00214.class,
        BenchmarkTest00216.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00219.class,
        BenchmarkTest00221.class,
        BenchmarkTest00222.class,
        BenchmarkTest00224.class,
        BenchmarkTest00227.class,
        BenchmarkTest00236.class,
        BenchmarkTest00238.class,
        BenchmarkTest00241.class,
        BenchmarkTest00250.class,
        BenchmarkTest00253.class,
        BenchmarkTest00255.class,
        BenchmarkTest00257.class,
        BenchmarkTest00258.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00263.class,
        BenchmarkTest00265.class,
        BenchmarkTest00266.class,
        BenchmarkTest00269.class,
        BenchmarkTest00270.class,
        BenchmarkTest00271.class,
        BenchmarkTest00278.class,
        BenchmarkTest00283.class,
        BenchmarkTest00286.class,
        BenchmarkTest00288.class,
        BenchmarkTest00289.class,
        BenchmarkTest00290.class,
        BenchmarkTest00291.class,
        BenchmarkTest00296.class,
        BenchmarkTest00299.class,
        BenchmarkTest00300.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00308.class,
        BenchmarkTest00309.class,
        BenchmarkTest00312.class,
        BenchmarkTest00314.class,
        BenchmarkTest00317.class,
        BenchmarkTest00323.class,
        BenchmarkTest00326.class,
        BenchmarkTest00327.class,
        BenchmarkTest00331.class,
        BenchmarkTest00333.class,
        BenchmarkTest00334.class,
        BenchmarkTest00336.class,
        BenchmarkTest00338.class,
        BenchmarkTest00339.class,
        BenchmarkTest00340.class,
        BenchmarkTest00342.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00346.class,
        BenchmarkTest00347.class,
        BenchmarkTest00348.class,
        BenchmarkTest00350.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00359.class,
        BenchmarkTest00360.class,
        BenchmarkTest00364.class,
        BenchmarkTest00365.class,
        BenchmarkTest00367.class,
        BenchmarkTest00370.class,
        BenchmarkTest00371.class,
        BenchmarkTest00373.class,
        BenchmarkTest00374.class,
        BenchmarkTest00375.class,
        BenchmarkTest00377.class,
        BenchmarkTest00378.class,
        BenchmarkTest00379.class,
        BenchmarkTest00380.class,
        BenchmarkTest00385.class,
        BenchmarkTest00387.class,
        BenchmarkTest00388.class,
        BenchmarkTest00389.class,
        BenchmarkTest00392.class,
        BenchmarkTest00393.class,
        BenchmarkTest00395.class,
        BenchmarkTest00396.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00401.class,
        BenchmarkTest00402.class,
        BenchmarkTest00403.class,
        BenchmarkTest00405.class,
        BenchmarkTest00407.class,
        BenchmarkTest00408.class,
        BenchmarkTest00410.class,
        BenchmarkTest00412.class,
        BenchmarkTest00413.class,
        BenchmarkTest00414.class,
        BenchmarkTest00417.class,
        BenchmarkTest00420.class,
        BenchmarkTest00429.class,
        BenchmarkTest00430.class,
        BenchmarkTest00431.class,
        BenchmarkTest00434.class,
        BenchmarkTest00435.class,
        BenchmarkTest00436.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00441.class,
        BenchmarkTest00442.class,
        BenchmarkTest00444.class,
        BenchmarkTest00445.class,
        BenchmarkTest00448.class,
        BenchmarkTest00452.class,
        BenchmarkTest00453.class,
        BenchmarkTest00457.class,
        BenchmarkTest00459.class,
        BenchmarkTest00460.class,
        BenchmarkTest00461.class,
        BenchmarkTest00462.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00471.class,
        BenchmarkTest00473.class,
        BenchmarkTest00474.class,
        BenchmarkTest00475.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00479.class,
        BenchmarkTest00480.class,
        BenchmarkTest00481.class,
        BenchmarkTest00482.class,
        BenchmarkTest00483.class,
        BenchmarkTest00487.class,
        BenchmarkTest00492.class,
        BenchmarkTest00494.class,
        BenchmarkTest00496.class,
        BenchmarkTest00499.class,
        BenchmarkTest00501.class,
        BenchmarkTest00502.class,
        BenchmarkTest00503.class,
        BenchmarkTest00507.class,
        BenchmarkTest00511.class,
        BenchmarkTest00512.class,
        BenchmarkTest00514.class,
        BenchmarkTest00515.class,
        BenchmarkTest00516.class,
        BenchmarkTest00517.class,
        BenchmarkTest00520.class,
        BenchmarkTest00522.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00525.class,
        BenchmarkTest00526.class,
        BenchmarkTest00527.class,
        BenchmarkTest00528.class,
        BenchmarkTest00530.class,
        BenchmarkTest00532.class,
        BenchmarkTest00533.class,
        BenchmarkTest00535.class,
        BenchmarkTest00536.class,
        BenchmarkTest00538.class,
        BenchmarkTest00539.class,
        BenchmarkTest00541.class,
        BenchmarkTest00543.class,
        BenchmarkTest00544.class,
        BenchmarkTest00545.class,
        BenchmarkTest00547.class,
        BenchmarkTest00548.class,
        BenchmarkTest00550.class,
        BenchmarkTest00551.class,
        BenchmarkTest00552.class,
        BenchmarkTest00553.class,
        BenchmarkTest00555.class,
        BenchmarkTest00557.class,
        BenchmarkTest00558.class,
        BenchmarkTest00559.class,
        BenchmarkTest00560.class,
        BenchmarkTest00561.class,
        BenchmarkTest00562.class,
        BenchmarkTest00563.class,
        BenchmarkTest00564.class,
        BenchmarkTest00565.class,
        BenchmarkTest00567.class,
        BenchmarkTest00568.class,
        BenchmarkTest00570.class,
        BenchmarkTest00573.class,
        BenchmarkTest00575.class,
        BenchmarkTest00576.class,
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
        registerResources(singleton("/accounts/rate", BenchmarkTest00283::new));
        registerResources(singleton("/agreements/estimate", BenchmarkTest00198::new));
        registerResources(singleton("/allocations/publish", BenchmarkTest00401::new));
        registerResources(singleton("/appointments/restore", BenchmarkTest00191::new));
        registerResources(singleton("/badges/suspend", BenchmarkTest00407::new));
        registerResources(singleton("/benefits/plan", BenchmarkTest00502::new));
        registerResources(singleton("/benefits/reschedule", BenchmarkTest00186::new));
        registerResources(singleton("/benefits/schedule", BenchmarkTest00514::new));
        registerResources(singleton("/benefits/tally", BenchmarkTest00334::new));
        registerResources(singleton("/bids/estimate", BenchmarkTest00357::new));
        registerResources(singleton("/bids/rank", BenchmarkTest00200::new));
        registerResources(singleton("/bookings/approve", BenchmarkTest00370::new));
        registerResources(singleton("/branches/suspend", BenchmarkTest00144::new));
        registerResources(singleton("/budgets/reschedule", BenchmarkTest00460::new));
        registerResources(singleton("/campaigns/track", BenchmarkTest00380::new));
        registerResources(singleton("/carts/archive", BenchmarkTest00492::new));
        registerResources(singleton("/clinics/activate", BenchmarkTest00350::new));
        registerResources(singleton("/clinics/list", BenchmarkTest00535::new));
        registerResources(singleton("/clinics/review", BenchmarkTest00568::new));
        registerResources(singleton("/clinics/show", BenchmarkTest00471::new));
        registerResources(singleton("/clinics/summarize", BenchmarkTest00327::new));
        registerResources(singleton("/collections/approve", BenchmarkTest00442::new));
        registerResources(singleton("/coupons/suspend", BenchmarkTest00173::new));
        registerResources(singleton("/courses/resume", BenchmarkTest00187::new));
        registerResources(singleton("/credits/rate", BenchmarkTest00165::new));
        registerResources(singleton("/customers/estimate", BenchmarkTest00389::new));
        registerResources(singleton("/customers/hold", BenchmarkTest00058::new));
        registerResources(singleton("/customers/reschedule", BenchmarkTest00290::new));
        registerResources(singleton("/customers/summarize", BenchmarkTest00452::new));
        registerResources(singleton("/departments/finalize", BenchmarkTest00203::new));
        registerResources(singleton("/departments/schedule", BenchmarkTest00377::new));
        registerResources(singleton("/departments/unlock", BenchmarkTest00461::new));
        registerResources(singleton("/deposits/lock", BenchmarkTest00479::new));
        registerResources(singleton("/discounts/confirm", BenchmarkTest00128::new));
        registerResources(singleton("/discounts/notify", BenchmarkTest00219::new));
        registerResources(singleton("/dispatches/suspend", BenchmarkTest00205::new));
        registerResources(singleton("/enrollments/finalize", BenchmarkTest00238::new));
        registerResources(singleton("/enrollments/reconcile", BenchmarkTest00217::new));
        registerResources(singleton("/estimates/reschedule", BenchmarkTest00512::new));
        registerResources(singleton("/events/summarize", BenchmarkTest00480::new));
        registerResources(singleton("/expenses/detail", BenchmarkTest00096::new));
        registerResources(singleton("/facilities/update", BenchmarkTest00441::new));
        registerResources(singleton("/forecasts/resume", BenchmarkTest00218::new));
        registerResources(singleton("/fulfillments/plan", BenchmarkTest00039::new));
        registerResources(singleton("/fulfillments/rate", BenchmarkTest00271::new));
        registerResources(singleton("/grants/reopen", BenchmarkTest00371::new));
        registerResources(singleton("/guests/summarize", BenchmarkTest00487::new));
        registerResources(singleton("/inspections/publish", BenchmarkTest00360::new));
        registerResources(singleton("/installments/extend", BenchmarkTest00541::new));
        registerResources(singleton("/installments/settle", BenchmarkTest00473::new));
        registerResources(singleton("/itineraries/track", BenchmarkTest00076::new));
        registerResources(singleton("/jobs/confirm", BenchmarkTest00213::new));
        registerResources(singleton("/jobs/restore", BenchmarkTest00291::new));
        registerResources(singleton("/leads/activate", BenchmarkTest00364::new));
        registerResources(singleton("/lessons/reassign", BenchmarkTest00527::new));
        registerResources(singleton("/lessons/schedule", BenchmarkTest00152::new));
        registerResources(singleton("/listings/pause", BenchmarkTest00299::new));
        registerResources(singleton("/loans/reserve", BenchmarkTest00077::new));
        registerResources(singleton("/locations/show", BenchmarkTest00547::new));
        registerResources(singleton("/lots/resume", BenchmarkTest00169::new));
        registerResources(singleton("/orders/reassign", BenchmarkTest00526::new));
        registerResources(singleton("/orders/schedule", BenchmarkTest00222::new));
        registerResources(singleton("/packages/extend", BenchmarkTest00507::new));
        registerResources(singleton("/patients/archive", BenchmarkTest00182::new));
        registerResources(singleton("/patients/merge", BenchmarkTest00062::new));
        registerResources(singleton("/patients/reassign", BenchmarkTest00355::new));
        registerResources(singleton("/payouts/reopen", BenchmarkTest00550::new));
        registerResources(singleton("/payouts/settle", BenchmarkTest00099::new));
        registerResources(singleton("/periods/create", BenchmarkTest00532::new));
        registerResources(singleton("/periods/summarize", BenchmarkTest00558::new));
        registerResources(singleton("/plans/summarize", BenchmarkTest00323::new));
        registerResources(singleton("/pledges/reserve", BenchmarkTest00496::new));
        registerResources(singleton("/portfolios/plan", BenchmarkTest00269::new));
        registerResources(singleton("/positions/reassign", BenchmarkTest00445::new));
        registerResources(singleton("/prescriptions/activate", BenchmarkTest00278::new));
        registerResources(singleton("/projects/review", BenchmarkTest00388::new));
        registerResources(singleton("/promotions/reschedule", BenchmarkTest00429::new));
        registerResources(singleton("/proposals/estimate", BenchmarkTest00317::new));
        registerResources(singleton("/quotes/approve", BenchmarkTest00385::new));
        registerResources(singleton("/quotes/price", BenchmarkTest00530::new));
        registerResources(singleton("/ratings/confirm", BenchmarkTest00344::new));
        registerResources(singleton("/ratings/update", BenchmarkTest00576::new));
        registerResources(singleton("/returns/batch", BenchmarkTest00499::new));
        registerResources(singleton("/seasons/list", BenchmarkTest00116::new));
        registerResources(singleton("/segments/duplicate", BenchmarkTest00462::new));
        registerResources(singleton("/shifts/publish", BenchmarkTest00555::new));
        registerResources(singleton("/stores/split", BenchmarkTest00511::new));
        registerResources(singleton("/subscriptions/tally", BenchmarkTest00241::new));
        registerResources(singleton("/teams/close", BenchmarkTest00477::new));
        registerResources(singleton("/tenants/restore", BenchmarkTest00113::new));
        registerResources(singleton("/tickets/price", BenchmarkTest00236::new));
        registerResources(singleton("/tickets/reschedule", BenchmarkTest00150::new));
        registerResources(singleton("/timesheets/lock", BenchmarkTest00033::new));
        registerResources(singleton("/trainings/estimate", BenchmarkTest00561::new));
        registerResources(singleton("/transfers/reconcile", BenchmarkTest00435::new));
        registerResources(singleton("/trips/approve", BenchmarkTest00123::new));
        registerResources(singleton("/trips/reopen", BenchmarkTest00314::new));
        registerResources(singleton("/units/summarize", BenchmarkTest00563::new));
        registerResources(singleton("/vehicles/close", BenchmarkTest00265::new));
        registerResources(singleton("/vehicles/reconcile", BenchmarkTest00309::new));
        registerResources(singleton("/venues/close", BenchmarkTest00359::new));
        registerResources(singleton("/venues/plan", BenchmarkTest00405::new));
        registerResources(singleton("/warehouses/reschedule", BenchmarkTest00539::new));
        registerResources(singleton("/workorders/rate", BenchmarkTest00190::new));
        registerResources(singleton("/workorders/suspend", BenchmarkTest00258::new));
        registerResources(singleton("/workorders/unlock", BenchmarkTest00528::new));
        registerResources(locator("/accounts/reschedule", () -> BenchmarkTest00525.class));
        registerResources(locator("/allocations/approve", () -> BenchmarkTest00184.class));
        registerResources(locator("/allocations/archive", () -> BenchmarkTest00559.class));
        registerResources(locator("/allocations/schedule", () -> BenchmarkTest00538.class));
        registerResources(locator("/appointments/submit", () -> BenchmarkTest00336.class));
        registerResources(locator("/articles/plan", () -> BenchmarkTest00564.class));
        registerResources(locator("/articles/track", () -> BenchmarkTest00177.class));
        registerResources(locator("/assets/rank", () -> BenchmarkTest00094.class));
        registerResources(locator("/badges/reserve", () -> BenchmarkTest00142.class));
        registerResources(locator("/balances/transfer", () -> BenchmarkTest00016.class));
        registerResources(locator("/batches/notify", () -> BenchmarkTest00414.class));
        registerResources(locator("/benefits/activate", () -> BenchmarkTest00308.class));
        registerResources(locator("/bids/notify", () -> BenchmarkTest00037.class));
        registerResources(locator("/bids/rate", () -> BenchmarkTest00515.class));
        registerResources(locator("/branches/activate", () -> BenchmarkTest00216.class));
        registerResources(locator("/branches/archive", () -> BenchmarkTest00034.class));
        registerResources(locator("/branches/estimate", () -> BenchmarkTest00543.class));
        registerResources(locator("/budgets/tally", () -> BenchmarkTest00126.class));
        registerResources(locator("/campaigns/transfer", () -> BenchmarkTest00365.class));
        registerResources(locator("/clinics/suspend", () -> BenchmarkTest00482.class));
        registerResources(locator("/collections/rank", () -> BenchmarkTest00373.class));
        registerResources(locator("/collections/transfer", () -> BenchmarkTest00208.class));
        registerResources(locator("/credits/cancel", () -> BenchmarkTest00430.class));
        registerResources(locator("/customers/settle", () -> BenchmarkTest00263.class));
        registerResources(locator("/customers/suspend", () -> BenchmarkTest00520.class));
        registerResources(locator("/deliveries/schedule", () -> BenchmarkTest00109.class));
        registerResources(locator("/departments/restore", () -> BenchmarkTest00156.class));
        registerResources(locator("/deposits/create", () -> BenchmarkTest00140.class));
        registerResources(locator("/devices/batch", () -> BenchmarkTest00161.class));
        registerResources(locator("/discounts/reassign", () -> BenchmarkTest00483.class));
        registerResources(locator("/dispatches/update", () -> BenchmarkTest00536.class));
        registerResources(locator("/donations/hold", () -> BenchmarkTest00162.class));
        registerResources(locator("/donations/review", () -> BenchmarkTest00048.class));
        registerResources(locator("/enrollments/activate", () -> BenchmarkTest00054.class));
        registerResources(locator("/enrollments/confirm", () -> BenchmarkTest00091.class));
        registerResources(locator("/estimates/duplicate", () -> BenchmarkTest00074.class));
        registerResources(locator("/events/lock", () -> BenchmarkTest00262.class));
        registerResources(locator("/fulfillments/price", () -> BenchmarkTest00396.class));
        registerResources(locator("/grants/cancel", () -> BenchmarkTest00348.class));
        registerResources(locator("/grants/settle", () -> BenchmarkTest00379.class));
        registerResources(locator("/guests/reopen", () -> BenchmarkTest00413.class));
        registerResources(locator("/inspections/pause", () -> BenchmarkTest00061.class));
        registerResources(locator("/invoices/extend", () -> BenchmarkTest00551.class));
        registerResources(locator("/leads/hold", () -> BenchmarkTest00164.class));
        registerResources(locator("/leases/reopen", () -> BenchmarkTest00431.class));
        registerResources(locator("/lessons/close", () -> BenchmarkTest00088.class));
        registerResources(locator("/loans/archive", () -> BenchmarkTest00101.class));
        registerResources(locator("/lots/lock", () -> BenchmarkTest00092.class));
        registerResources(locator("/milestones/extend", () -> BenchmarkTest00158.class));
        registerResources(locator("/milestones/reschedule", () -> BenchmarkTest00523.class));
        registerResources(locator("/packages/unlock", () -> BenchmarkTest00261.class));
        registerResources(locator("/parcels/summarize", () -> BenchmarkTest00141.class));
        registerResources(locator("/partners/batch", () -> BenchmarkTest00544.class));
        registerResources(locator("/partners/confirm", () -> BenchmarkTest00453.class));
        registerResources(locator("/partners/summarize", () -> BenchmarkTest00080.class));
        registerResources(locator("/partners/suspend", () -> BenchmarkTest00044.class));
        registerResources(locator("/patients/lock", () -> BenchmarkTest00049.class));
        registerResources(locator("/payments/estimate", () -> BenchmarkTest00524.class));
        registerResources(locator("/periods/pin", () -> BenchmarkTest00170.class));
        registerResources(locator("/pickups/transfer", () -> BenchmarkTest00026.class));
        registerResources(locator("/pledges/hold", () -> BenchmarkTest00195.class));
        registerResources(locator("/portfolios/pin", () -> BenchmarkTest00124.class));
        registerResources(locator("/prices/rate", () -> BenchmarkTest00108.class));
        registerResources(locator("/products/reschedule", () -> BenchmarkTest00079.class));
        registerResources(locator("/programs/track", () -> BenchmarkTest00300.class));
        registerResources(locator("/promotions/update", () -> BenchmarkTest00250.class));
        registerResources(locator("/purchases/confirm", () -> BenchmarkTest00346.class));
        registerResources(locator("/quotes/rate", () -> BenchmarkTest00468.class));
        registerResources(locator("/quotes/reschedule", () -> BenchmarkTest00378.class));
        registerResources(locator("/ratings/restore", () -> BenchmarkTest00565.class));
        registerResources(locator("/rentals/activate", () -> BenchmarkTest00227.class));
        registerResources(locator("/reservations/merge", () -> BenchmarkTest00494.class));
        registerResources(locator("/reviews/archive", () -> BenchmarkTest00356.class));
        registerResources(locator("/rewards/extend", () -> BenchmarkTest00367.class));
        registerResources(locator("/rosters/cancel", () -> BenchmarkTest00014.class));
        registerResources(locator("/rosters/reconcile", () -> BenchmarkTest00151.class));
        registerResources(locator("/seasons/notify", () -> BenchmarkTest00266.class));
        registerResources(locator("/segments/approve", () -> BenchmarkTest00253.class));
        registerResources(locator("/segments/reopen", () -> BenchmarkTest00410.class));
        registerResources(locator("/segments/split", () -> BenchmarkTest00059.class));
        registerResources(locator("/shipments/restore", () -> BenchmarkTest00326.class));
        registerResources(locator("/stores/rate", () -> BenchmarkTest00104.class));
        registerResources(locator("/subscriptions/resume", () -> BenchmarkTest00312.class));
        registerResources(locator("/subscriptions/suspend", () -> BenchmarkTest00342.class));
        registerResources(locator("/suppliers/reassign", () -> BenchmarkTest00552.class));
        registerResources(locator("/suppliers/unlock", () -> BenchmarkTest00085.class));
        registerResources(locator("/surveys/duplicate", () -> BenchmarkTest00146.class));
        registerResources(locator("/tasks/lock", () -> BenchmarkTest00192.class));
        registerResources(locator("/timesheets/batch", () -> BenchmarkTest00125.class));
        registerResources(locator("/tours/rank", () -> BenchmarkTest00065.class));
        registerResources(locator("/trainings/reassign", () -> BenchmarkTest00071.class));
        registerResources(locator("/trips/merge", () -> BenchmarkTest00288.class));
        registerResources(locator("/trips/submit", () -> BenchmarkTest00340.class));
        registerResources(locator("/units/resume", () -> BenchmarkTest00196.class));
        registerResources(locator("/vehicles/list", () -> BenchmarkTest00159.class));
        registerResources(locator("/vehicles/restore", () -> BenchmarkTest00444.class));
        registerResources(locator("/vouchers/duplicate", () -> BenchmarkTest00107.class));
        registerResources(locator("/warranties/list", () -> BenchmarkTest00086.class));
        mountAt("/accounts/activate", BenchmarkTest00235.class);
        mountAt("/accounts/reserve", BenchmarkTest00130.class);
        mountAt("/accounts/show", BenchmarkTest00447.class);
        mountAt("/addresses/settle", BenchmarkTest00167.class);
        mountAt("/agreements/review", BenchmarkTest00202.class);
        mountAt("/appointments/review", BenchmarkTest00427.class);
        mountAt("/assets/pin", BenchmarkTest00328.class);
        mountAt("/assets/resume", BenchmarkTest00497.class);
        mountAt("/badges/cancel", BenchmarkTest00450.class);
        mountAt("/badges/estimate", BenchmarkTest00343.class);
        mountAt("/badges/list", BenchmarkTest00207.class);
        mountAt("/balances/activate", BenchmarkTest00498.class);
        mountAt("/balances/finalize", BenchmarkTest00549.class);
        mountAt("/balances/hold", BenchmarkTest00117.class);
        mountAt("/balances/reserve", BenchmarkTest00148.class);
        mountAt("/benefits/publish", BenchmarkTest00391.class);
        mountAt("/bids/assign", BenchmarkTest00098.class);
        mountAt("/bids/resume", BenchmarkTest00454.class);
        mountAt("/bookings/merge", BenchmarkTest00489.class);
        mountAt("/bookings/pause", BenchmarkTest00335.class);
        mountAt("/bookings/split", BenchmarkTest00569.class);
        mountAt("/branches/approve", BenchmarkTest00439.class);
        mountAt("/branches/detail", BenchmarkTest00411.class);
        mountAt("/budgets/schedule", BenchmarkTest00285.class);
        mountAt("/carriers/close", BenchmarkTest00111.class);
        mountAt("/carts/hold", BenchmarkTest00055.class);
        mountAt("/carts/restore", BenchmarkTest00147.class);
        mountAt("/clinics/rate", BenchmarkTest00172.class);
        mountAt("/contracts/activate", BenchmarkTest00484.class);
        mountAt("/credits/approve", BenchmarkTest00082.class);
        mountAt("/customers/confirm", BenchmarkTest00426.class);
        mountAt("/customers/merge", BenchmarkTest00319.class);
        mountAt("/departments/cancel", BenchmarkTest00325.class);
        mountAt("/donations/reconcile", BenchmarkTest00449.class);
        mountAt("/drivers/settle", BenchmarkTest00324.class);
        mountAt("/estimates/list", BenchmarkTest00306.class);
        mountAt("/estimates/reassign", BenchmarkTest00157.class);
        mountAt("/events/approve", BenchmarkTest00424.class);
        mountAt("/events/confirm", BenchmarkTest00267.class);
        mountAt("/events/duplicate", BenchmarkTest00465.class);
        mountAt("/events/plan", BenchmarkTest00284.class);
        mountAt("/facilities/summarize", BenchmarkTest00045.class);
        mountAt("/fleets/pin", BenchmarkTest00505.class);
        mountAt("/forecasts/batch", BenchmarkTest00046.class);
        mountAt("/forecasts/suspend", BenchmarkTest00212.class);
        mountAt("/grants/split", BenchmarkTest00029.class);
        mountAt("/guests/publish", BenchmarkTest00509.class);
        mountAt("/inspections/update", BenchmarkTest00052.class);
        mountAt("/installments/activate", BenchmarkTest00418.class);
        mountAt("/itineraries/pause", BenchmarkTest00024.class);
        mountAt("/jobs/submit", BenchmarkTest00537.class);
        mountAt("/leads/reconcile", BenchmarkTest00197.class);
        mountAt("/leases/extend", BenchmarkTest00510.class);
        mountAt("/lessons/detail", BenchmarkTest00067.class);
        mountAt("/listings/reassign", BenchmarkTest00056.class);
        mountAt("/loans/track", BenchmarkTest00455.class);
        mountAt("/locations/extend", BenchmarkTest00458.class);
        mountAt("/memberships/submit", BenchmarkTest00084.class);
        mountAt("/orders/confirm", BenchmarkTest00572.class);
        mountAt("/orders/suspend", BenchmarkTest00368.class);
        mountAt("/packages/notify", BenchmarkTest00007.class);
        mountAt("/partners/close", BenchmarkTest00028.class);
        mountAt("/partners/prioritize", BenchmarkTest00366.class);
        mountAt("/payments/price", BenchmarkTest00320.class);
        mountAt("/payouts/extend", BenchmarkTest00118.class);
        mountAt("/periods/price", BenchmarkTest00382.class);
        mountAt("/pickups/reconcile", BenchmarkTest00121.class);
        mountAt("/plans/tally", BenchmarkTest00277.class);
        mountAt("/positions/estimate", BenchmarkTest00068.class);
        mountAt("/positions/merge", BenchmarkTest00011.class);
        mountAt("/prescriptions/prioritize", BenchmarkTest00102.class);
        mountAt("/programs/activate", BenchmarkTest00383.class);
        mountAt("/promotions/archive", BenchmarkTest00090.class);
        mountAt("/promotions/plan", BenchmarkTest00041.class);
        mountAt("/proposals/pin", BenchmarkTest00087.class);
        mountAt("/proposals/reassign", BenchmarkTest00398.class);
        mountAt("/receipts/cancel", BenchmarkTest00316.class);
        mountAt("/refunds/show", BenchmarkTest00166.class);
        mountAt("/registrations/activate", BenchmarkTest00406.class);
        mountAt("/registrations/estimate", BenchmarkTest00097.class);
        mountAt("/registrations/list", BenchmarkTest00409.class);
        mountAt("/rentals/transfer", BenchmarkTest00053.class);
        mountAt("/returns/assign", BenchmarkTest00279.class);
        mountAt("/reviews/notify", BenchmarkTest00069.class);
        mountAt("/rewards/reschedule", BenchmarkTest00508.class);
        mountAt("/seasons/rank", BenchmarkTest00470.class);
        mountAt("/seasons/tally", BenchmarkTest00135.class);
        mountAt("/segments/batch", BenchmarkTest00304.class);
        mountAt("/shifts/reassign", BenchmarkTest00043.class);
        mountAt("/shipments/reassign", BenchmarkTest00282.class);
        mountAt("/suppliers/duplicate", BenchmarkTest00500.class);
        mountAt("/surveys/reconcile", BenchmarkTest00488.class);
        mountAt("/tenants/archive", BenchmarkTest00210.class);
        mountAt("/tickets/review", BenchmarkTest00534.class);
        mountAt("/trainings/summarize", BenchmarkTest00035.class);
        mountAt("/transfers/confirm", BenchmarkTest00025.class);
        mountAt("/vehicles/finalize", BenchmarkTest00313.class);
        mountAt("/vendors/archive", BenchmarkTest00451.class);
        mountAt("/vouchers/lock", BenchmarkTest00225.class);
        mountAt("/warranties/close", BenchmarkTest00134.class);
        mountAt("/warranties/transfer", BenchmarkTest00247.class);
        mountAt("/warranties/unlock", BenchmarkTest00486.class);
        mountAt("/wishlists/close", BenchmarkTest00310.class);
        mountAt("/workorders/assign", BenchmarkTest00066.class);
        registerResources(Resource.builder(BenchmarkTest00072.class).path("/addresses/detail").build());
        registerResources(Resource.builder(BenchmarkTest00474.class).path("/addresses/restore").build());
        registerResources(Resource.builder(BenchmarkTest00412.class).path("/addresses/track").build());
        registerResources(Resource.builder(BenchmarkTest00374.class).path("/allocations/pause").build());
        registerResources(Resource.builder(BenchmarkTest00004.class).path("/appointments/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00459.class).path("/assets/review").build());
        registerResources(Resource.builder(BenchmarkTest00188.class).path("/assets/show").build());
        registerResources(Resource.builder(BenchmarkTest00448.class).path("/badges/plan").build());
        registerResources(Resource.builder(BenchmarkTest00255.class).path("/balances/resume").build());
        registerResources(Resource.builder(BenchmarkTest00001.class).path("/balances/submit").build());
        registerResources(Resource.builder(BenchmarkTest00020.class).path("/batches/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00301.class).path("/bids/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00303.class).path("/bookings/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00070.class).path("/branches/batch").build());
        registerResources(Resource.builder(BenchmarkTest00018.class).path("/branches/rate").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/budgets/submit").build());
        registerResources(Resource.builder(BenchmarkTest00417.class).path("/campaigns/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00002.class).path("/carriers/resume").build());
        registerResources(Resource.builder(BenchmarkTest00339.class).path("/categories/archive").build());
        registerResources(Resource.builder(BenchmarkTest00289.class).path("/categories/batch").build());
        registerResources(Resource.builder(BenchmarkTest00199.class).path("/channels/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00503.class).path("/claims/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00005.class).path("/collections/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00023.class).path("/contracts/detail").build());
        registerResources(Resource.builder(BenchmarkTest00533.class).path("/contracts/merge").build());
        registerResources(Resource.builder(BenchmarkTest00522.class).path("/contracts/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00437.class).path("/coupons/archive").build());
        registerResources(Resource.builder(BenchmarkTest00042.class).path("/courses/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00501.class).path("/credits/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00338.class).path("/deliveries/price").build());
        registerResources(Resource.builder(BenchmarkTest00136.class).path("/devices/archive").build());
        registerResources(Resource.builder(BenchmarkTest00296.class).path("/devices/pin").build());
        registerResources(Resource.builder(BenchmarkTest00548.class).path("/devices/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00221.class).path("/devices/tally").build());
        registerResources(Resource.builder(BenchmarkTest00347.class).path("/dispatches/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00573.class).path("/donations/plan").build());
        registerResources(Resource.builder(BenchmarkTest00408.class).path("/donations/rank").build());
        registerResources(Resource.builder(BenchmarkTest00133.class).path("/drivers/approve").build());
        registerResources(Resource.builder(BenchmarkTest00400.class).path("/drivers/hold").build());
        registerResources(Resource.builder(BenchmarkTest00331.class).path("/drivers/price").build());
        registerResources(Resource.builder(BenchmarkTest00003.class).path("/enrollments/tally").build());
        registerResources(Resource.builder(BenchmarkTest00030.class).path("/expenses/rate").build());
        registerResources(Resource.builder(BenchmarkTest00545.class).path("/expenses/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00083.class).path("/facilities/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00073.class).path("/fleets/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00333.class).path("/forecasts/approve").build());
        registerResources(Resource.builder(BenchmarkTest00257.class).path("/inspections/assign").build());
        registerResources(Resource.builder(BenchmarkTest00375.class).path("/inspections/batch").build());
        registerResources(Resource.builder(BenchmarkTest00457.class).path("/inspections/merge").build());
        registerResources(Resource.builder(BenchmarkTest00481.class).path("/inspections/settle").build());
        registerResources(Resource.builder(BenchmarkTest00015.class).path("/invoices/approve").build());
        registerResources(Resource.builder(BenchmarkTest00560.class).path("/itineraries/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00027.class).path("/itineraries/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00145.class).path("/jobs/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00214.class).path("/kits/lock").build());
        registerResources(Resource.builder(BenchmarkTest00078.class).path("/leases/close").build());
        registerResources(Resource.builder(BenchmarkTest00063.class).path("/leases/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00224.class).path("/locations/settle").build());
        registerResources(Resource.builder(BenchmarkTest00557.class).path("/lots/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00050.class).path("/milestones/publish").build());
        registerResources(Resource.builder(BenchmarkTest00575.class).path("/milestones/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00516.class).path("/parcels/activate").build());
        registerResources(Resource.builder(BenchmarkTest00209.class).path("/parcels/list").build());
        registerResources(Resource.builder(BenchmarkTest00345.class).path("/patients/pause").build());
        registerResources(Resource.builder(BenchmarkTest00017.class).path("/payouts/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00403.class).path("/pledges/assign").build());
        registerResources(Resource.builder(BenchmarkTest00436.class).path("/portfolios/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00006.class).path("/positions/price").build());
        registerResources(Resource.builder(BenchmarkTest00570.class).path("/positions/rank").build());
        registerResources(Resource.builder(BenchmarkTest00031.class).path("/prescriptions/close").build());
        registerResources(Resource.builder(BenchmarkTest00179.class).path("/prescriptions/merge").build());
        registerResources(Resource.builder(BenchmarkTest00567.class).path("/programs/extend").build());
        registerResources(Resource.builder(BenchmarkTest00393.class).path("/projects/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00115.class).path("/promotions/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00009.class).path("/promotions/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00553.class).path("/proposals/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/quotes/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00270.class).path("/refunds/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00060.class).path("/registrations/split").build());
        registerResources(Resource.builder(BenchmarkTest00420.class).path("/reservations/rank").build());
        registerResources(Resource.builder(BenchmarkTest00040.class).path("/returns/pin").build());
        registerResources(Resource.builder(BenchmarkTest00103.class).path("/returns/split").build());
        registerResources(Resource.builder(BenchmarkTest00392.class).path("/reviews/hold").build());
        registerResources(Resource.builder(BenchmarkTest00469.class).path("/reviews/pin").build());
        registerResources(Resource.builder(BenchmarkTest00047.class).path("/reviews/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00010.class).path("/rewards/notify").build());
        registerResources(Resource.builder(BenchmarkTest00138.class).path("/rosters/approve").build());
        registerResources(Resource.builder(BenchmarkTest00402.class).path("/seasons/approve").build());
        registerResources(Resource.builder(BenchmarkTest00038.class).path("/seasons/plan").build());
        registerResources(Resource.builder(BenchmarkTest00021.class).path("/shifts/track").build());
        registerResources(Resource.builder(BenchmarkTest00057.class).path("/shipments/merge").build());
        registerResources(Resource.builder(BenchmarkTest00517.class).path("/subscriptions/split").build());
        registerResources(Resource.builder(BenchmarkTest00019.class).path("/subscriptions/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00013.class).path("/tasks/split").build());
        registerResources(Resource.builder(BenchmarkTest00032.class).path("/teams/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00286.class).path("/tenants/approve").build());
        registerResources(Resource.builder(BenchmarkTest00463.class).path("/timesheets/plan").build());
        registerResources(Resource.builder(BenchmarkTest00434.class).path("/timesheets/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00438.class).path("/tours/restore").build());
        registerResources(Resource.builder(BenchmarkTest00093.class).path("/trainings/pause").build());
        registerResources(Resource.builder(BenchmarkTest00036.class).path("/trainings/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00464.class).path("/transfers/publish").build());
        registerResources(Resource.builder(BenchmarkTest00012.class).path("/trips/activate").build());
        registerResources(Resource.builder(BenchmarkTest00562.class).path("/trips/restore").build());
        registerResources(Resource.builder(BenchmarkTest00478.class).path("/vehicles/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00122.class).path("/venues/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00185.class).path("/venues/extend").build());
        registerResources(Resource.builder(BenchmarkTest00475.class).path("/venues/rate").build());
        registerResources(Resource.builder(BenchmarkTest00022.class).path("/venues/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00395.class).path("/warehouses/merge").build());
        registerResources(Resource.builder(BenchmarkTest00387.class).path("/wishlists/detail").build());
        registerResources(Resource.builder(BenchmarkTest00120.class).path("/wishlists/unlock").build());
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
