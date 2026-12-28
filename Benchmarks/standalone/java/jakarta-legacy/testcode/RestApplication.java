import javax.ws.rs.ApplicationPath;
import javax.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00006.class,
        BenchmarkTest00012.class,
        BenchmarkTest00013.class,
        BenchmarkTest00017.class,
        BenchmarkTest00024.class,
        BenchmarkTest00026.class,
        BenchmarkTest00033.class,
        BenchmarkTest00035.class,
        BenchmarkTest00036.class,
        BenchmarkTest00039.class,
        BenchmarkTest00040.class,
        BenchmarkTest00048.class,
        BenchmarkTest00051.class,
        BenchmarkTest00056.class,
        BenchmarkTest00061.class,
        BenchmarkTest00067.class,
        BenchmarkTest00076.class,
        BenchmarkTest00080.class,
        BenchmarkTest00085.class,
        BenchmarkTest00087.class,
        BenchmarkTest00095.class,
        BenchmarkTest00108.class,
        BenchmarkTest00109.class,
        BenchmarkTest00110.class,
        BenchmarkTest00111.class,
        BenchmarkTest00114.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00123.class,
        BenchmarkTest00126.class,
        BenchmarkTest00129.class,
        BenchmarkTest00138.class,
        BenchmarkTest00139.class,
        BenchmarkTest00141.class,
        BenchmarkTest00143.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00151.class,
        BenchmarkTest00152.class,
        BenchmarkTest00154.class,
        BenchmarkTest00159.class,
        BenchmarkTest00167.class,
        BenchmarkTest00174.class,
        BenchmarkTest00177.class,
        BenchmarkTest00179.class,
        BenchmarkTest00183.class,
        BenchmarkTest00185.class,
        BenchmarkTest00186.class,
        BenchmarkTest00189.class,
        BenchmarkTest00191.class,
        BenchmarkTest00193.class,
        BenchmarkTest00195.class,
        BenchmarkTest00197.class,
        BenchmarkTest00201.class,
        BenchmarkTest00202.class,
        BenchmarkTest00207.class,
        BenchmarkTest00208.class,
        BenchmarkTest00210.class,
        BenchmarkTest00222.class,
        BenchmarkTest00225.class,
        BenchmarkTest00226.class,
        BenchmarkTest00228.class,
        BenchmarkTest00231.class,
        BenchmarkTest00232.class,
        BenchmarkTest00233.class,
        BenchmarkTest00234.class,
        BenchmarkTest00239.class,
        BenchmarkTest00246.class,
        BenchmarkTest00247.class,
        BenchmarkTest00259.class,
        BenchmarkTest00263.class,
        BenchmarkTest00264.class,
        BenchmarkTest00266.class,
        BenchmarkTest00270.class,
        BenchmarkTest00272.class,
        BenchmarkTest00273.class,
        BenchmarkTest00275.class,
        BenchmarkTest00278.class,
        BenchmarkTest00279.class,
        BenchmarkTest00281.class,
        BenchmarkTest00283.class,
        BenchmarkTest00294.class,
        BenchmarkTest00295.class,
        BenchmarkTest00296.class,
        BenchmarkTest00308.class,
        BenchmarkTest00311.class,
        BenchmarkTest00313.class,
        BenchmarkTest00317.class,
        BenchmarkTest00322.class,
        BenchmarkTest00324.class,
        BenchmarkTest00330.class,
        BenchmarkTest00331.class,
        BenchmarkTest00333.class,
        BenchmarkTest00335.class,
        BenchmarkTest00338.class,
        BenchmarkTest00339.class,
        BenchmarkTest00347.class,
        BenchmarkTest00348.class,
        BenchmarkTest00353.class,
        BenchmarkTest00358.class,
        BenchmarkTest00360.class,
        BenchmarkTest00364.class,
        BenchmarkTest00369.class,
        BenchmarkTest00372.class,
        BenchmarkTest00373.class,
        BenchmarkTest00378.class,
        BenchmarkTest00379.class,
        BenchmarkTest00385.class,
        BenchmarkTest00387.class,
        BenchmarkTest00390.class,
        BenchmarkTest00391.class,
        BenchmarkTest00395.class,
        BenchmarkTest00397.class,
        BenchmarkTest00402.class,
        BenchmarkTest00403.class,
        BenchmarkTest00405.class,
        BenchmarkTest00410.class,
        BenchmarkTest00412.class,
        BenchmarkTest00413.class,
        BenchmarkTest00418.class,
        BenchmarkTest00425.class,
        BenchmarkTest00426.class,
        BenchmarkTest00428.class,
        BenchmarkTest00430.class,
        BenchmarkTest00433.class,
        BenchmarkTest00437.class,
        BenchmarkTest00440.class,
        BenchmarkTest00442.class,
        BenchmarkTest00449.class,
        BenchmarkTest00460.class,
        BenchmarkTest00462.class,
        BenchmarkTest00468.class,
        BenchmarkTest00473.class,
        BenchmarkTest00475.class,
        BenchmarkTest00478.class,
        BenchmarkTest00488.class,
        BenchmarkTest00493.class,
        BenchmarkTest00496.class,
        BenchmarkTest00497.class,
        BenchmarkTest00501.class,
        BenchmarkTest00511.class,
        BenchmarkTest00514.class,
        BenchmarkTest00521.class,
        BenchmarkTest00522.class,
        BenchmarkTest00523.class,
        BenchmarkTest00529.class,
        BenchmarkTest00530.class,
        BenchmarkTest00532.class,
        BenchmarkTest00537.class,
        BenchmarkTest00539.class,
        BenchmarkTest00542.class,
        BenchmarkTest00549.class,
        BenchmarkTest00552.class,
        BenchmarkTest00554.class,
        BenchmarkTest00560.class,
        BenchmarkTest00562.class,
        BenchmarkTest00563.class,
        BenchmarkTest00571.class,
        BenchmarkTest00573.class,
        BenchmarkTest00574.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00003.class,
        BenchmarkTest00004.class,
        BenchmarkTest00005.class,
        BenchmarkTest00007.class,
        BenchmarkTest00009.class,
        BenchmarkTest00010.class,
        BenchmarkTest00014.class,
        BenchmarkTest00016.class,
        BenchmarkTest00018.class,
        BenchmarkTest00019.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00023.class,
        BenchmarkTest00025.class,
        BenchmarkTest00027.class,
        BenchmarkTest00028.class,
        BenchmarkTest00029.class,
        BenchmarkTest00030.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00037.class,
        BenchmarkTest00038.class,
        BenchmarkTest00041.class,
        BenchmarkTest00042.class,
        BenchmarkTest00044.class,
        BenchmarkTest00045.class,
        BenchmarkTest00046.class,
        BenchmarkTest00047.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00053.class,
        BenchmarkTest00054.class,
        BenchmarkTest00055.class,
        BenchmarkTest00058.class,
        BenchmarkTest00059.class,
        BenchmarkTest00060.class,
        BenchmarkTest00063.class,
        BenchmarkTest00064.class,
        BenchmarkTest00065.class,
        BenchmarkTest00066.class,
        BenchmarkTest00068.class,
        BenchmarkTest00069.class,
        BenchmarkTest00070.class,
        BenchmarkTest00071.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00074.class,
        BenchmarkTest00075.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00079.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00088.class,
        BenchmarkTest00089.class,
        BenchmarkTest00090.class,
        BenchmarkTest00091.class,
        BenchmarkTest00092.class,
        BenchmarkTest00093.class,
        BenchmarkTest00094.class,
        BenchmarkTest00098.class,
        BenchmarkTest00100.class,
        BenchmarkTest00101.class,
        BenchmarkTest00102.class,
        BenchmarkTest00103.class,
        BenchmarkTest00104.class,
        BenchmarkTest00105.class,
        BenchmarkTest00107.class,
        BenchmarkTest00112.class,
        BenchmarkTest00113.class,
        BenchmarkTest00115.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00121.class,
        BenchmarkTest00122.class,
        BenchmarkTest00124.class,
        BenchmarkTest00125.class,
        BenchmarkTest00131.class,
        BenchmarkTest00134.class,
        BenchmarkTest00136.class,
        BenchmarkTest00137.class,
        BenchmarkTest00140.class,
        BenchmarkTest00145.class,
        BenchmarkTest00147.class,
        BenchmarkTest00150.class,
        BenchmarkTest00155.class,
        BenchmarkTest00156.class,
        BenchmarkTest00157.class,
        BenchmarkTest00158.class,
        BenchmarkTest00162.class,
        BenchmarkTest00163.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00166.class,
        BenchmarkTest00168.class,
        BenchmarkTest00169.class,
        BenchmarkTest00171.class,
        BenchmarkTest00173.class,
        BenchmarkTest00175.class,
        BenchmarkTest00178.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00187.class,
        BenchmarkTest00188.class,
        BenchmarkTest00190.class,
        BenchmarkTest00192.class,
        BenchmarkTest00196.class,
        BenchmarkTest00198.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00203.class,
        BenchmarkTest00204.class,
        BenchmarkTest00205.class,
        BenchmarkTest00206.class,
        BenchmarkTest00211.class,
        BenchmarkTest00212.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00221.class,
        BenchmarkTest00223.class,
        BenchmarkTest00227.class,
        BenchmarkTest00229.class,
        BenchmarkTest00230.class,
        BenchmarkTest00235.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00240.class,
        BenchmarkTest00242.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00248.class,
        BenchmarkTest00249.class,
        BenchmarkTest00250.class,
        BenchmarkTest00252.class,
        BenchmarkTest00253.class,
        BenchmarkTest00254.class,
        BenchmarkTest00255.class,
        BenchmarkTest00257.class,
        BenchmarkTest00258.class,
        BenchmarkTest00260.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00267.class,
        BenchmarkTest00268.class,
        BenchmarkTest00269.class,
        BenchmarkTest00271.class,
        BenchmarkTest00277.class,
        BenchmarkTest00284.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00287.class,
        BenchmarkTest00288.class,
        BenchmarkTest00290.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00298.class,
        BenchmarkTest00299.class,
        BenchmarkTest00300.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00305.class,
        BenchmarkTest00307.class,
        BenchmarkTest00309.class,
        BenchmarkTest00310.class,
        BenchmarkTest00312.class,
        BenchmarkTest00314.class,
        BenchmarkTest00315.class,
        BenchmarkTest00318.class,
        BenchmarkTest00319.class,
        BenchmarkTest00320.class,
        BenchmarkTest00321.class,
        BenchmarkTest00323.class,
        BenchmarkTest00325.class,
        BenchmarkTest00326.class,
        BenchmarkTest00327.class,
        BenchmarkTest00328.class,
        BenchmarkTest00329.class,
        BenchmarkTest00332.class,
        BenchmarkTest00334.class,
        BenchmarkTest00337.class,
        BenchmarkTest00340.class,
        BenchmarkTest00341.class,
        BenchmarkTest00342.class,
        BenchmarkTest00343.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00346.class,
        BenchmarkTest00350.class,
        BenchmarkTest00352.class,
        BenchmarkTest00354.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00359.class,
        BenchmarkTest00361.class,
        BenchmarkTest00362.class,
        BenchmarkTest00365.class,
        BenchmarkTest00366.class,
        BenchmarkTest00367.class,
        BenchmarkTest00368.class,
        BenchmarkTest00370.class,
        BenchmarkTest00374.class,
        BenchmarkTest00376.class,
        BenchmarkTest00377.class,
        BenchmarkTest00380.class,
        BenchmarkTest00382.class,
        BenchmarkTest00383.class,
        BenchmarkTest00384.class,
        BenchmarkTest00386.class,
        BenchmarkTest00389.class,
        BenchmarkTest00392.class,
        BenchmarkTest00393.class,
        BenchmarkTest00394.class,
        BenchmarkTest00398.class,
        BenchmarkTest00399.class,
        BenchmarkTest00401.class,
        BenchmarkTest00404.class,
        BenchmarkTest00406.class,
        BenchmarkTest00408.class,
        BenchmarkTest00409.class,
        BenchmarkTest00411.class,
        BenchmarkTest00416.class,
        BenchmarkTest00417.class,
        BenchmarkTest00419.class,
        BenchmarkTest00420.class,
        BenchmarkTest00421.class,
        BenchmarkTest00423.class,
        BenchmarkTest00424.class,
        BenchmarkTest00427.class,
        BenchmarkTest00429.class,
        BenchmarkTest00431.class,
        BenchmarkTest00434.class,
        BenchmarkTest00435.class,
        BenchmarkTest00438.class,
        BenchmarkTest00441.class,
        BenchmarkTest00443.class,
        BenchmarkTest00444.class,
        BenchmarkTest00446.class,
        BenchmarkTest00447.class,
        BenchmarkTest00450.class,
        BenchmarkTest00453.class,
        BenchmarkTest00454.class,
        BenchmarkTest00456.class,
        BenchmarkTest00457.class,
        BenchmarkTest00458.class,
        BenchmarkTest00459.class,
        BenchmarkTest00461.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00465.class,
        BenchmarkTest00466.class,
        BenchmarkTest00467.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00471.class,
        BenchmarkTest00472.class,
        BenchmarkTest00474.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00481.class,
        BenchmarkTest00483.class,
        BenchmarkTest00484.class,
        BenchmarkTest00485.class,
        BenchmarkTest00486.class,
        BenchmarkTest00487.class,
        BenchmarkTest00489.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00492.class,
        BenchmarkTest00494.class,
        BenchmarkTest00495.class,
        BenchmarkTest00498.class,
        BenchmarkTest00500.class,
        BenchmarkTest00502.class,
        BenchmarkTest00503.class,
        BenchmarkTest00504.class,
        BenchmarkTest00505.class,
        BenchmarkTest00507.class,
        BenchmarkTest00508.class,
        BenchmarkTest00509.class,
        BenchmarkTest00510.class,
        BenchmarkTest00512.class,
        BenchmarkTest00513.class,
        BenchmarkTest00515.class,
        BenchmarkTest00518.class,
        BenchmarkTest00520.class,
        BenchmarkTest00524.class,
        BenchmarkTest00525.class,
        BenchmarkTest00526.class,
        BenchmarkTest00528.class,
        BenchmarkTest00531.class,
        BenchmarkTest00533.class,
        BenchmarkTest00534.class,
        BenchmarkTest00535.class,
        BenchmarkTest00536.class,
        BenchmarkTest00538.class,
        BenchmarkTest00541.class,
        BenchmarkTest00543.class,
        BenchmarkTest00544.class,
        BenchmarkTest00547.class,
        BenchmarkTest00548.class,
        BenchmarkTest00551.class,
        BenchmarkTest00553.class,
        BenchmarkTest00555.class,
        BenchmarkTest00558.class,
        BenchmarkTest00559.class,
        BenchmarkTest00561.class,
        BenchmarkTest00564.class,
        BenchmarkTest00565.class,
        BenchmarkTest00566.class,
        BenchmarkTest00567.class,
        BenchmarkTest00569.class,
        BenchmarkTest00570.class,
        BenchmarkTest00572.class,
        BenchmarkTest00575.class,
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
        registerResources(singleton("/articles/rank", BenchmarkTest00509::new));
        registerResources(singleton("/balances/batch", BenchmarkTest00235::new));
        registerResources(singleton("/benefits/assign", BenchmarkTest00257::new));
        registerResources(singleton("/benefits/show", BenchmarkTest00081::new));
        registerResources(singleton("/benefits/update", BenchmarkTest00299::new));
        registerResources(singleton("/bids/schedule", BenchmarkTest00543::new));
        registerResources(singleton("/bids/track", BenchmarkTest00314::new));
        registerResources(singleton("/bookings/estimate", BenchmarkTest00082::new));
        registerResources(singleton("/branches/track", BenchmarkTest00505::new));
        registerResources(singleton("/budgets/pause", BenchmarkTest00508::new));
        registerResources(singleton("/campaigns/reconcile", BenchmarkTest00115::new));
        registerResources(singleton("/carriers/show", BenchmarkTest00380::new));
        registerResources(singleton("/carts/settle", BenchmarkTest00510::new));
        registerResources(singleton("/carts/summarize", BenchmarkTest00001::new));
        registerResources(singleton("/categories/close", BenchmarkTest00165::new));
        registerResources(singleton("/categories/pause", BenchmarkTest00334::new));
        registerResources(singleton("/clinics/prioritize", BenchmarkTest00023::new));
        registerResources(singleton("/collections/hold", BenchmarkTest00483::new));
        registerResources(singleton("/collections/reconcile", BenchmarkTest00121::new));
        registerResources(singleton("/collections/settle", BenchmarkTest00230::new));
        registerResources(singleton("/deliveries/rank", BenchmarkTest00320::new));
        registerResources(singleton("/devices/list", BenchmarkTest00310::new));
        registerResources(singleton("/devices/lock", BenchmarkTest00561::new));
        registerResources(singleton("/devices/submit", BenchmarkTest00214::new));
        registerResources(singleton("/donations/tally", BenchmarkTest00343::new));
        registerResources(singleton("/drivers/duplicate", BenchmarkTest00350::new));
        registerResources(singleton("/enrollments/pause", BenchmarkTest00243::new));
        registerResources(singleton("/enrollments/reconcile", BenchmarkTest00389::new));
        registerResources(singleton("/enrollments/reopen", BenchmarkTest00248::new));
        registerResources(singleton("/estimates/activate", BenchmarkTest00472::new));
        registerResources(singleton("/fleets/list", BenchmarkTest00284::new));
        registerResources(singleton("/fulfillments/show", BenchmarkTest00101::new));
        registerResources(singleton("/grants/prioritize", BenchmarkTest00411::new));
        registerResources(singleton("/grants/suspend", BenchmarkTest00446::new));
        registerResources(singleton("/guests/finalize", BenchmarkTest00512::new));
        registerResources(singleton("/invoices/approve", BenchmarkTest00392::new));
        registerResources(singleton("/kits/assign", BenchmarkTest00443::new));
        registerResources(singleton("/kits/restore", BenchmarkTest00286::new));
        registerResources(singleton("/leases/finalize", BenchmarkTest00229::new));
        registerResources(singleton("/lessons/settle", BenchmarkTest00009::new));
        registerResources(singleton("/listings/extend", BenchmarkTest00438::new));
        registerResources(singleton("/loans/reconcile", BenchmarkTest00408::new));
        registerResources(singleton("/loans/suspend", BenchmarkTest00203::new));
        registerResources(singleton("/locations/reconcile", BenchmarkTest00485::new));
        registerResources(singleton("/locations/summarize", BenchmarkTest00162::new));
        registerResources(singleton("/memberships/resume", BenchmarkTest00003::new));
        registerResources(singleton("/menus/prioritize", BenchmarkTest00535::new));
        registerResources(singleton("/menus/reopen", BenchmarkTest00292::new));
        registerResources(singleton("/milestones/rank", BenchmarkTest00164::new));
        registerResources(singleton("/milestones/suspend", BenchmarkTest00513::new));
        registerResources(singleton("/orders/cancel", BenchmarkTest00156::new));
        registerResources(singleton("/orders/price", BenchmarkTest00107::new));
        registerResources(singleton("/parcels/rank", BenchmarkTest00175::new));
        registerResources(singleton("/parcels/reassign", BenchmarkTest00463::new));
        registerResources(singleton("/partners/detail", BenchmarkTest00002::new));
        registerResources(singleton("/payments/rank", BenchmarkTest00269::new));
        registerResources(singleton("/payments/reconcile", BenchmarkTest00401::new));
        registerResources(singleton("/pickups/settle", BenchmarkTest00267::new));
        registerResources(singleton("/plans/extend", BenchmarkTest00014::new));
        registerResources(singleton("/pledges/prioritize", BenchmarkTest00049::new));
        registerResources(singleton("/portfolios/pause", BenchmarkTest00253::new));
        registerResources(singleton("/prices/submit", BenchmarkTest00377::new));
        registerResources(singleton("/products/list", BenchmarkTest00060::new));
        registerResources(singleton("/products/restore", BenchmarkTest00258::new));
        registerResources(singleton("/products/split", BenchmarkTest00204::new));
        registerResources(singleton("/projects/lock", BenchmarkTest00477::new));
        registerResources(singleton("/promotions/create", BenchmarkTest00016::new));
        registerResources(singleton("/promotions/merge", BenchmarkTest00221::new));
        registerResources(singleton("/promotions/pause", BenchmarkTest00531::new));
        registerResources(singleton("/proposals/assign", BenchmarkTest00538::new));
        registerResources(singleton("/purchases/split", BenchmarkTest00367::new));
        registerResources(singleton("/ratings/assign", BenchmarkTest00074::new));
        registerResources(singleton("/ratings/hold", BenchmarkTest00053::new));
        registerResources(singleton("/ratings/list", BenchmarkTest00487::new));
        registerResources(singleton("/receipts/merge", BenchmarkTest00441::new));
        registerResources(singleton("/refunds/duplicate", BenchmarkTest00079::new));
        registerResources(singleton("/refunds/reserve", BenchmarkTest00450::new));
        registerResources(singleton("/registrations/confirm", BenchmarkTest00288::new));
        registerResources(singleton("/registrations/list", BenchmarkTest00409::new));
        registerResources(singleton("/reservations/lock", BenchmarkTest00155::new));
        registerResources(singleton("/rewards/submit", BenchmarkTest00427::new));
        registerResources(singleton("/rosters/update", BenchmarkTest00342::new));
        registerResources(singleton("/seasons/approve", BenchmarkTest00525::new));
        registerResources(singleton("/segments/finalize", BenchmarkTest00461::new));
        registerResources(singleton("/shifts/rank", BenchmarkTest00119::new));
        registerResources(singleton("/shifts/show", BenchmarkTest00548::new));
        registerResources(singleton("/shipments/reassign", BenchmarkTest00044::new));
        registerResources(singleton("/shipments/submit", BenchmarkTest00178::new));
        registerResources(singleton("/stores/reconcile", BenchmarkTest00150::new));
        registerResources(singleton("/stores/track", BenchmarkTest00254::new));
        registerResources(singleton("/suppliers/detail", BenchmarkTest00484::new));
        registerResources(singleton("/surveys/show", BenchmarkTest00147::new));
        registerResources(singleton("/teams/schedule", BenchmarkTest00500::new));
        registerResources(singleton("/tenants/submit", BenchmarkTest00075::new));
        registerResources(singleton("/terms/pin", BenchmarkTest00337::new));
        registerResources(singleton("/tickets/reconcile", BenchmarkTest00022::new));
        registerResources(singleton("/tickets/show", BenchmarkTest00077::new));
        registerResources(singleton("/timesheets/activate", BenchmarkTest00059::new));
        registerResources(singleton("/timesheets/reserve", BenchmarkTest00421::new));
        registerResources(singleton("/trips/detail", BenchmarkTest00089::new));
        registerResources(singleton("/trips/suspend", BenchmarkTest00277::new));
        registerResources(singleton("/units/cancel", BenchmarkTest00533::new));
        registerResources(singleton("/units/confirm", BenchmarkTest00027::new));
        registerResources(singleton("/visits/pause", BenchmarkTest00125::new));
        registerResources(singleton("/visits/reschedule", BenchmarkTest00447::new));
        registerResources(singleton("/vouchers/create", BenchmarkTest00166::new));
        registerResources(singleton("/vouchers/duplicate", BenchmarkTest00205::new));
        registerResources(singleton("/vouchers/prioritize", BenchmarkTest00217::new));
        registerResources(singleton("/vouchers/publish", BenchmarkTest00200::new));
        registerResources(singleton("/vouchers/unlock", BenchmarkTest00050::new));
        registerResources(singleton("/warehouses/estimate", BenchmarkTest00236::new));
        registerResources(singleton("/warranties/activate", BenchmarkTest00025::new));
        registerResources(singleton("/warranties/assign", BenchmarkTest00271::new));
        registerResources(singleton("/wishlists/archive", BenchmarkTest00018::new));
        registerResources(singleton("/wishlists/pin", BenchmarkTest00180::new));
        registerResources(singleton("/workorders/extend", BenchmarkTest00559::new));
        registerResources(locator("/accounts/cancel", () -> BenchmarkTest00384.class));
        registerResources(locator("/accounts/restore", () -> BenchmarkTest00492.class));
        registerResources(locator("/articles/confirm", () -> BenchmarkTest00199.class));
        registerResources(locator("/badges/duplicate", () -> BenchmarkTest00321.class));
        registerResources(locator("/badges/notify", () -> BenchmarkTest00092.class));
        registerResources(locator("/batches/confirm", () -> BenchmarkTest00190.class));
        registerResources(locator("/batches/transfer", () -> BenchmarkTest00211.class));
        registerResources(locator("/bids/cancel", () -> BenchmarkTest00498.class));
        registerResources(locator("/bookings/resume", () -> BenchmarkTest00376.class));
        registerResources(locator("/branches/reserve", () -> BenchmarkTest00575.class));
        registerResources(locator("/branches/review", () -> BenchmarkTest00420.class));
        registerResources(locator("/campaigns/notify", () -> BenchmarkTest00544.class));
        registerResources(locator("/carts/transfer", () -> BenchmarkTest00361.class));
        registerResources(locator("/channels/rate", () -> BenchmarkTest00093.class));
        registerResources(locator("/claims/estimate", () -> BenchmarkTest00346.class));
        registerResources(locator("/claims/summarize", () -> BenchmarkTest00352.class));
        registerResources(locator("/clinics/close", () -> BenchmarkTest00120.class));
        registerResources(locator("/collections/extend", () -> BenchmarkTest00459.class));
        registerResources(locator("/collections/submit", () -> BenchmarkTest00063.class));
        registerResources(locator("/contacts/update", () -> BenchmarkTest00341.class));
        registerResources(locator("/contracts/tally", () -> BenchmarkTest00046.class));
        registerResources(locator("/courses/publish", () -> BenchmarkTest00168.class));
        registerResources(locator("/credits/update", () -> BenchmarkTest00169.class));
        registerResources(locator("/deposits/create", () -> BenchmarkTest00526.class));
        registerResources(locator("/devices/restore", () -> BenchmarkTest00113.class));
        registerResources(locator("/donations/rank", () -> BenchmarkTest00196.class));
        registerResources(locator("/drivers/publish", () -> BenchmarkTest00102.class));
        registerResources(locator("/estimates/transfer", () -> BenchmarkTest00393.class));
        registerResources(locator("/events/archive", () -> BenchmarkTest00356.class));
        registerResources(locator("/expenses/reschedule", () -> BenchmarkTest00055.class));
        registerResources(locator("/fulfillments/plan", () -> BenchmarkTest00031.class));
        registerResources(locator("/installments/track", () -> BenchmarkTest00470.class));
        registerResources(locator("/itineraries/transfer", () -> BenchmarkTest00066.class));
        registerResources(locator("/leads/review", () -> BenchmarkTest00047.class));
        registerResources(locator("/listings/show", () -> BenchmarkTest00030.class));
        registerResources(locator("/locations/price", () -> BenchmarkTest00524.class));
        registerResources(locator("/lots/update", () -> BenchmarkTest00181.class));
        registerResources(locator("/menus/summarize", () -> BenchmarkTest00370.class));
        registerResources(locator("/milestones/split", () -> BenchmarkTest00491.class));
        registerResources(locator("/packages/reassign", () -> BenchmarkTest00019.class));
        registerResources(locator("/packages/settle", () -> BenchmarkTest00518.class));
        registerResources(locator("/parcels/rate", () -> BenchmarkTest00323.class));
        registerResources(locator("/partners/confirm", () -> BenchmarkTest00255.class));
        registerResources(locator("/partners/transfer", () -> BenchmarkTest00328.class));
        registerResources(locator("/pledges/archive", () -> BenchmarkTest00429.class));
        registerResources(locator("/pledges/detail", () -> BenchmarkTest00471.class));
        registerResources(locator("/prescriptions/rank", () -> BenchmarkTest00290.class));
        registerResources(locator("/projects/estimate", () -> BenchmarkTest00073.class));
        registerResources(locator("/proposals/suspend", () -> BenchmarkTest00486.class));
        registerResources(locator("/purchases/price", () -> BenchmarkTest00565.class));
        registerResources(locator("/purchases/settle", () -> BenchmarkTest00262.class));
        registerResources(locator("/ratings/reserve", () -> BenchmarkTest00307.class));
        registerResources(locator("/refunds/estimate", () -> BenchmarkTest00354.class));
        registerResources(locator("/returns/activate", () -> BenchmarkTest00173.class));
        registerResources(locator("/returns/review", () -> BenchmarkTest00091.class));
        registerResources(locator("/returns/tally", () -> BenchmarkTest00054.class));
        registerResources(locator("/returns/unlock", () -> BenchmarkTest00515.class));
        registerResources(locator("/rosters/archive", () -> BenchmarkTest00245.class));
        registerResources(locator("/rosters/extend", () -> BenchmarkTest00163.class));
        registerResources(locator("/seasons/lock", () -> BenchmarkTest00541.class));
        registerResources(locator("/segments/approve", () -> BenchmarkTest00309.class));
        registerResources(locator("/segments/price", () -> BenchmarkTest00242.class));
        registerResources(locator("/segments/reserve", () -> BenchmarkTest00489.class));
        registerResources(locator("/shifts/reschedule", () -> BenchmarkTest00158.class));
        registerResources(locator("/stores/merge", () -> BenchmarkTest00112.class));
        registerResources(locator("/stores/resume", () -> BenchmarkTest00212.class));
        registerResources(locator("/subscriptions/plan", () -> BenchmarkTest00094.class));
        registerResources(locator("/subscriptions/review", () -> BenchmarkTest00502.class));
        registerResources(locator("/suppliers/schedule", () -> BenchmarkTest00042.class));
        registerResources(locator("/teams/reschedule", () -> BenchmarkTest00252.class));
        registerResources(locator("/tenants/approve", () -> BenchmarkTest00362.class));
        registerResources(locator("/tickets/prioritize", () -> BenchmarkTest00058.class));
        registerResources(locator("/timesheets/pin", () -> BenchmarkTest00045.class));
        registerResources(locator("/timesheets/settle", () -> BenchmarkTest00072.class));
        registerResources(locator("/tours/close", () -> BenchmarkTest00041.class));
        registerResources(locator("/tours/unlock", () -> BenchmarkTest00374.class));
        registerResources(locator("/trips/notify", () -> BenchmarkTest00131.class));
        registerResources(locator("/units/activate", () -> BenchmarkTest00312.class));
        registerResources(locator("/units/finalize", () -> BenchmarkTest00467.class));
        registerResources(locator("/vendors/estimate", () -> BenchmarkTest00038.class));
        registerResources(locator("/vendors/suspend", () -> BenchmarkTest00237.class));
        registerResources(locator("/vendors/unlock", () -> BenchmarkTest00325.class));
        registerResources(locator("/warranties/suspend", () -> BenchmarkTest00481.class));
        registerResources(locator("/warranties/tally", () -> BenchmarkTest00469.class));
        mountAt("/accounts/lock", BenchmarkTest00142.class);
        mountAt("/addresses/transfer", BenchmarkTest00220.class);
        mountAt("/agreements/batch", BenchmarkTest00517.class);
        mountAt("/assets/create", BenchmarkTest00480.class);
        mountAt("/batches/approve", BenchmarkTest00540.class);
        mountAt("/batches/summarize", BenchmarkTest00557.class);
        mountAt("/benefits/submit", BenchmarkTest00161.class);
        mountAt("/bookings/track", BenchmarkTest00355.class);
        mountAt("/branches/reconcile", BenchmarkTest00282.class);
        mountAt("/branches/schedule", BenchmarkTest00127.class);
        mountAt("/budgets/extend", BenchmarkTest00306.class);
        mountAt("/carriers/resume", BenchmarkTest00130.class);
        mountAt("/categories/activate", BenchmarkTest00407.class);
        mountAt("/channels/duplicate", BenchmarkTest00436.class);
        mountAt("/claims/extend", BenchmarkTest00550.class);
        mountAt("/claims/plan", BenchmarkTest00396.class);
        mountAt("/collections/prioritize", BenchmarkTest00011.class);
        mountAt("/contacts/restore", BenchmarkTest00445.class);
        mountAt("/contracts/archive", BenchmarkTest00432.class);
        mountAt("/contracts/extend", BenchmarkTest00251.class);
        mountAt("/contracts/list", BenchmarkTest00224.class);
        mountAt("/courses/reschedule", BenchmarkTest00516.class);
        mountAt("/deliveries/batch", BenchmarkTest00213.class);
        mountAt("/departments/activate", BenchmarkTest00452.class);
        mountAt("/departments/pause", BenchmarkTest00132.class);
        mountAt("/departments/unlock", BenchmarkTest00062.class);
        mountAt("/departments/update", BenchmarkTest00439.class);
        mountAt("/dispatches/archive", BenchmarkTest00265.class);
        mountAt("/dispatches/transfer", BenchmarkTest00519.class);
        mountAt("/drivers/archive", BenchmarkTest00448.class);
        mountAt("/drivers/reserve", BenchmarkTest00388.class);
        mountAt("/enrollments/archive", BenchmarkTest00241.class);
        mountAt("/enrollments/notify", BenchmarkTest00363.class);
        mountAt("/events/plan", BenchmarkTest00280.class);
        mountAt("/expenses/list", BenchmarkTest00527.class);
        mountAt("/expenses/split", BenchmarkTest00084.class);
        mountAt("/facilities/submit", BenchmarkTest00086.class);
        mountAt("/fleets/confirm", BenchmarkTest00106.class);
        mountAt("/fleets/plan", BenchmarkTest00172.class);
        mountAt("/fulfillments/archive", BenchmarkTest00546.class);
        mountAt("/fulfillments/create", BenchmarkTest00043.class);
        mountAt("/fulfillments/price", BenchmarkTest00146.class);
        mountAt("/fulfillments/schedule", BenchmarkTest00301.class);
        mountAt("/inspections/archive", BenchmarkTest00349.class);
        mountAt("/installments/prioritize", BenchmarkTest00316.class);
        mountAt("/invoices/archive", BenchmarkTest00096.class);
        mountAt("/invoices/cancel", BenchmarkTest00153.class);
        mountAt("/jobs/publish", BenchmarkTest00545.class);
        mountAt("/leads/summarize", BenchmarkTest00099.class);
        mountAt("/leases/plan", BenchmarkTest00144.class);
        mountAt("/leases/settle", BenchmarkTest00219.class);
        mountAt("/lessons/activate", BenchmarkTest00256.class);
        mountAt("/memberships/approve", BenchmarkTest00455.class);
        mountAt("/memberships/reschedule", BenchmarkTest00238.class);
        mountAt("/menus/create", BenchmarkTest00020.class);
        mountAt("/milestones/settle", BenchmarkTest00422.class);
        mountAt("/partners/schedule", BenchmarkTest00336.class);
        mountAt("/periods/duplicate", BenchmarkTest00375.class);
        mountAt("/pledges/hold", BenchmarkTest00568.class);
        mountAt("/pledges/reconcile", BenchmarkTest00057.class);
        mountAt("/portfolios/estimate", BenchmarkTest00351.class);
        mountAt("/prescriptions/reassign", BenchmarkTest00381.class);
        mountAt("/prices/estimate", BenchmarkTest00133.class);
        mountAt("/purchases/estimate", BenchmarkTest00400.class);
        mountAt("/quotes/estimate", BenchmarkTest00291.class);
        mountAt("/ratings/reschedule", BenchmarkTest00194.class);
        mountAt("/receipts/reopen", BenchmarkTest00576.class);
        mountAt("/refunds/update", BenchmarkTest00556.class);
        mountAt("/registrations/rank", BenchmarkTest00216.class);
        mountAt("/registrations/resume", BenchmarkTest00170.class);
        mountAt("/returns/close", BenchmarkTest00371.class);
        mountAt("/rosters/create", BenchmarkTest00451.class);
        mountAt("/segments/list", BenchmarkTest00034.class);
        mountAt("/shifts/track", BenchmarkTest00274.class);
        mountAt("/subscriptions/settle", BenchmarkTest00176.class);
        mountAt("/tasks/finalize", BenchmarkTest00506.class);
        mountAt("/teams/assign", BenchmarkTest00008.class);
        mountAt("/teams/pause", BenchmarkTest00499.class);
        mountAt("/terms/pause", BenchmarkTest00415.class);
        mountAt("/timesheets/price", BenchmarkTest00052.class);
        mountAt("/tours/finalize", BenchmarkTest00184.class);
        mountAt("/trainings/extend", BenchmarkTest00209.class);
        mountAt("/trips/approve", BenchmarkTest00128.class);
        mountAt("/units/schedule", BenchmarkTest00160.class);
        mountAt("/units/transfer", BenchmarkTest00276.class);
        mountAt("/vehicles/close", BenchmarkTest00482.class);
        mountAt("/vehicles/notify", BenchmarkTest00182.class);
        mountAt("/venues/estimate", BenchmarkTest00297.class);
        mountAt("/venues/notify", BenchmarkTest00289.class);
        mountAt("/venues/submit", BenchmarkTest00097.class);
        mountAt("/warehouses/transfer", BenchmarkTest00414.class);
        mountAt("/warranties/lock", BenchmarkTest00135.class);
        mountAt("/wishlists/price", BenchmarkTest00015.class);
        mountAt("/workorders/suspend", BenchmarkTest00479.class);
        registerResources(Resource.builder(BenchmarkTest00064.class).path("/agreements/list").build());
        registerResources(Resource.builder(BenchmarkTest00244.class).path("/allocations/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00285.class).path("/appointments/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00004.class).path("/articles/activate").build());
        registerResources(Resource.builder(BenchmarkTest00423.class).path("/articles/extend").build());
        registerResources(Resource.builder(BenchmarkTest00564.class).path("/articles/review").build());
        registerResources(Resource.builder(BenchmarkTest00315.class).path("/assets/extend").build());
        registerResources(Resource.builder(BenchmarkTest00083.class).path("/badges/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00250.class).path("/badges/tally").build());
        registerResources(Resource.builder(BenchmarkTest00137.class).path("/benefits/close").build());
        registerResources(Resource.builder(BenchmarkTest00187.class).path("/benefits/split").build());
        registerResources(Resource.builder(BenchmarkTest00569.class).path("/budgets/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00088.class).path("/budgets/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00383.class).path("/campaigns/price").build());
        registerResources(Resource.builder(BenchmarkTest00100.class).path("/carts/assign").build());
        registerResources(Resource.builder(BenchmarkTest00300.class).path("/categories/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00344.class).path("/categories/lock").build());
        registerResources(Resource.builder(BenchmarkTest00157.class).path("/categories/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00386.class).path("/channels/batch").build());
        registerResources(Resource.builder(BenchmarkTest00122.class).path("/channels/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00192.class).path("/channels/restore").build());
        registerResources(Resource.builder(BenchmarkTest00406.class).path("/claims/create").build());
        registerResources(Resource.builder(BenchmarkTest00558.class).path("/claims/pin").build());
        registerResources(Resource.builder(BenchmarkTest00454.class).path("/contacts/rank").build());
        registerResources(Resource.builder(BenchmarkTest00566.class).path("/coupons/close").build());
        registerResources(Resource.builder(BenchmarkTest00304.class).path("/coupons/rate").build());
        registerResources(Resource.builder(BenchmarkTest00555.class).path("/courses/detail").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/credits/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00037.class).path("/customers/lock").build());
        registerResources(Resource.builder(BenchmarkTest00287.class).path("/customers/update").build());
        registerResources(Resource.builder(BenchmarkTest00198.class).path("/deliveries/restore").build());
        registerResources(Resource.builder(BenchmarkTest00551.class).path("/devices/show").build());
        registerResources(Resource.builder(BenchmarkTest00260.class).path("/discounts/create").build());
        registerResources(Resource.builder(BenchmarkTest00327.class).path("/donations/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/drivers/track").build());
        registerResources(Resource.builder(BenchmarkTest00098.class).path("/drivers/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00134.class).path("/estimates/rate").build());
        registerResources(Resource.builder(BenchmarkTest00071.class).path("/events/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00570.class).path("/facilities/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00547.class).path("/facilities/rank").build());
        registerResources(Resource.builder(BenchmarkTest00507.class).path("/fleets/lock").build());
        registerResources(Resource.builder(BenchmarkTest00495.class).path("/fleets/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00359.class).path("/fleets/review").build());
        registerResources(Resource.builder(BenchmarkTest00105.class).path("/fleets/show").build());
        registerResources(Resource.builder(BenchmarkTest00070.class).path("/fulfillments/pin").build());
        registerResources(Resource.builder(BenchmarkTest00293.class).path("/installments/hold").build());
        registerResources(Resource.builder(BenchmarkTest00326.class).path("/installments/rate").build());
        registerResources(Resource.builder(BenchmarkTest00145.class).path("/installments/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00329.class).path("/invoices/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00431.class).path("/kits/notify").build());
        registerResources(Resource.builder(BenchmarkTest00103.class).path("/leases/publish").build());
        registerResources(Resource.builder(BenchmarkTest00005.class).path("/listings/lock").build());
        registerResources(Resource.builder(BenchmarkTest00520.class).path("/listings/pause").build());
        registerResources(Resource.builder(BenchmarkTest00318.class).path("/lots/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00503.class).path("/menus/assign").build());
        registerResources(Resource.builder(BenchmarkTest00118.class).path("/milestones/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00032.class).path("/milestones/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00434.class).path("/parcels/restore").build());
        registerResources(Resource.builder(BenchmarkTest00319.class).path("/partners/assign").build());
        registerResources(Resource.builder(BenchmarkTest00218.class).path("/payouts/assign").build());
        registerResources(Resource.builder(BenchmarkTest00534.class).path("/payouts/merge").build());
        registerResources(Resource.builder(BenchmarkTest00065.class).path("/periods/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00268.class).path("/periods/extend").build());
        registerResources(Resource.builder(BenchmarkTest00404.class).path("/periods/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00453.class).path("/periods/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00007.class).path("/plans/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00078.class).path("/plans/plan").build());
        registerResources(Resource.builder(BenchmarkTest00140.class).path("/plans/split").build());
        registerResources(Resource.builder(BenchmarkTest00090.class).path("/pledges/restore").build());
        registerResources(Resource.builder(BenchmarkTest00368.class).path("/positions/split").build());
        registerResources(Resource.builder(BenchmarkTest00456.class).path("/prescriptions/assign").build());
        registerResources(Resource.builder(BenchmarkTest00398.class).path("/prescriptions/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00424.class).path("/prices/lock").build());
        registerResources(Resource.builder(BenchmarkTest00457.class).path("/prices/merge").build());
        registerResources(Resource.builder(BenchmarkTest00458.class).path("/products/close").build());
        registerResources(Resource.builder(BenchmarkTest00345.class).path("/programs/lock").build());
        registerResources(Resource.builder(BenchmarkTest00528.class).path("/proposals/extend").build());
        registerResources(Resource.builder(BenchmarkTest00572.class).path("/purchases/close").build());
        registerResources(Resource.builder(BenchmarkTest00357.class).path("/purchases/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00206.class).path("/quotes/create").build());
        registerResources(Resource.builder(BenchmarkTest00340.class).path("/quotes/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00332.class).path("/ratings/approve").build());
        registerResources(Resource.builder(BenchmarkTest00365.class).path("/receipts/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00124.class).path("/receipts/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00366.class).path("/receipts/resume").build());
        registerResources(Resource.builder(BenchmarkTest00435.class).path("/receipts/tally").build());
        registerResources(Resource.builder(BenchmarkTest00188.class).path("/refunds/rate").build());
        registerResources(Resource.builder(BenchmarkTest00382.class).path("/registrations/archive").build());
        registerResources(Resource.builder(BenchmarkTest00249.class).path("/registrations/track").build());
        registerResources(Resource.builder(BenchmarkTest00416.class).path("/rentals/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00010.class).path("/rewards/split").build());
        registerResources(Resource.builder(BenchmarkTest00474.class).path("/rosters/close").build());
        registerResources(Resource.builder(BenchmarkTest00464.class).path("/rosters/detail").build());
        registerResources(Resource.builder(BenchmarkTest00215.class).path("/segments/split").build());
        registerResources(Resource.builder(BenchmarkTest00227.class).path("/shifts/notify").build());
        registerResources(Resource.builder(BenchmarkTest00068.class).path("/shifts/pin").build());
        registerResources(Resource.builder(BenchmarkTest00104.class).path("/shipments/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00303.class).path("/surveys/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00476.class).path("/surveys/rank").build());
        registerResources(Resource.builder(BenchmarkTest00567.class).path("/surveys/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00536.class).path("/surveys/split").build());
        registerResources(Resource.builder(BenchmarkTest00417.class).path("/surveys/update").build());
        registerResources(Resource.builder(BenchmarkTest00298.class).path("/teams/list").build());
        registerResources(Resource.builder(BenchmarkTest00465.class).path("/tenants/publish").build());
        registerResources(Resource.builder(BenchmarkTest00504.class).path("/tenants/review").build());
        registerResources(Resource.builder(BenchmarkTest00028.class).path("/tenants/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00261.class).path("/tickets/archive").build());
        registerResources(Resource.builder(BenchmarkTest00490.class).path("/tickets/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00444.class).path("/timesheets/list").build());
        registerResources(Resource.builder(BenchmarkTest00394.class).path("/timesheets/rank").build());
        registerResources(Resource.builder(BenchmarkTest00419.class).path("/trainings/batch").build());
        registerResources(Resource.builder(BenchmarkTest00466.class).path("/transfers/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00069.class).path("/transfers/extend").build());
        registerResources(Resource.builder(BenchmarkTest00171.class).path("/trips/batch").build());
        registerResources(Resource.builder(BenchmarkTest00553.class).path("/vehicles/publish").build());
        registerResources(Resource.builder(BenchmarkTest00136.class).path("/vendors/close").build());
        registerResources(Resource.builder(BenchmarkTest00240.class).path("/vendors/resume").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/visits/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00494.class).path("/visits/publish").build());
        registerResources(Resource.builder(BenchmarkTest00223.class).path("/vouchers/pause").build());
        registerResources(Resource.builder(BenchmarkTest00305.class).path("/warranties/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00021.class).path("/wishlists/rank").build());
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
