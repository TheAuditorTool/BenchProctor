import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00028.class,
        BenchmarkTest00029.class,
        BenchmarkTest00034.class,
        BenchmarkTest00064.class,
        BenchmarkTest00076.class,
        BenchmarkTest00079.class,
        BenchmarkTest00084.class,
        BenchmarkTest00086.class,
        BenchmarkTest00096.class,
        BenchmarkTest00099.class,
        BenchmarkTest00106.class,
        BenchmarkTest00124.class,
        BenchmarkTest00130.class,
        BenchmarkTest00137.class,
        BenchmarkTest00146.class,
        BenchmarkTest00151.class,
        BenchmarkTest00155.class,
        BenchmarkTest00157.class,
        BenchmarkTest00159.class,
        BenchmarkTest00168.class,
        BenchmarkTest00169.class,
        BenchmarkTest00173.class,
        BenchmarkTest00178.class,
        BenchmarkTest00182.class,
        BenchmarkTest00188.class,
        BenchmarkTest00189.class,
        BenchmarkTest00190.class,
        BenchmarkTest00192.class,
        BenchmarkTest00195.class,
        BenchmarkTest00197.class,
        BenchmarkTest00201.class,
        BenchmarkTest00204.class,
        BenchmarkTest00205.class,
        BenchmarkTest00208.class,
        BenchmarkTest00209.class,
        BenchmarkTest00212.class,
        BenchmarkTest00213.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00217.class,
        BenchmarkTest00221.class,
        BenchmarkTest00223.class,
        BenchmarkTest00224.class,
        BenchmarkTest00226.class,
        BenchmarkTest00227.class,
        BenchmarkTest00228.class,
        BenchmarkTest00230.class,
        BenchmarkTest00231.class,
        BenchmarkTest00236.class,
        BenchmarkTest00240.class,
        BenchmarkTest00241.class,
        BenchmarkTest00246.class,
        BenchmarkTest00249.class,
        BenchmarkTest00250.class,
        BenchmarkTest00252.class,
        BenchmarkTest00254.class,
        BenchmarkTest00258.class,
        BenchmarkTest00265.class,
        BenchmarkTest00268.class,
        BenchmarkTest00271.class,
        BenchmarkTest00277.class,
        BenchmarkTest00279.class,
        BenchmarkTest00281.class,
        BenchmarkTest00283.class,
        BenchmarkTest00287.class,
        BenchmarkTest00289.class,
        BenchmarkTest00290.class,
        BenchmarkTest00293.class,
        BenchmarkTest00294.class,
        BenchmarkTest00297.class,
        BenchmarkTest00298.class,
        BenchmarkTest00299.class,
        BenchmarkTest00301.class,
        BenchmarkTest00305.class,
        BenchmarkTest00306.class,
        BenchmarkTest00307.class,
        BenchmarkTest00308.class,
        BenchmarkTest00309.class,
        BenchmarkTest00310.class,
        BenchmarkTest00311.class,
        BenchmarkTest00314.class,
        BenchmarkTest00315.class,
        BenchmarkTest00316.class,
        BenchmarkTest00318.class,
        BenchmarkTest00319.class,
        BenchmarkTest00320.class,
        BenchmarkTest00322.class,
        BenchmarkTest00326.class,
        BenchmarkTest00328.class,
        BenchmarkTest00329.class,
        BenchmarkTest00334.class,
        BenchmarkTest00336.class,
        BenchmarkTest00343.class,
        BenchmarkTest00344.class,
        BenchmarkTest00348.class,
        BenchmarkTest00349.class,
        BenchmarkTest00350.class,
        BenchmarkTest00356.class,
        BenchmarkTest00363.class,
        BenchmarkTest00365.class,
        BenchmarkTest00368.class,
        BenchmarkTest00369.class,
        BenchmarkTest00370.class,
        BenchmarkTest00373.class,
        BenchmarkTest00376.class,
        BenchmarkTest00381.class,
        BenchmarkTest00383.class,
        BenchmarkTest00389.class,
        BenchmarkTest00397.class,
        BenchmarkTest00400.class,
        BenchmarkTest00402.class,
        BenchmarkTest00403.class,
        BenchmarkTest00413.class,
        BenchmarkTest00414.class,
        BenchmarkTest00427.class,
        BenchmarkTest00435.class,
        BenchmarkTest00439.class,
        BenchmarkTest00442.class,
        BenchmarkTest00445.class,
        BenchmarkTest00452.class,
        BenchmarkTest00475.class,
        BenchmarkTest00477.class,
        BenchmarkTest00483.class,
        BenchmarkTest00485.class,
        BenchmarkTest00499.class,
        BenchmarkTest00502.class,
        BenchmarkTest00511.class,
        BenchmarkTest00515.class,
        BenchmarkTest00518.class,
        BenchmarkTest00526.class,
        BenchmarkTest00528.class,
        BenchmarkTest00539.class,
        BenchmarkTest00548.class,
        BenchmarkTest00554.class,
        BenchmarkTest00558.class,
        BenchmarkTest00562.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00003.class,
        BenchmarkTest00006.class,
        BenchmarkTest00008.class,
        BenchmarkTest00009.class,
        BenchmarkTest00010.class,
        BenchmarkTest00011.class,
        BenchmarkTest00014.class,
        BenchmarkTest00016.class,
        BenchmarkTest00020.class,
        BenchmarkTest00023.class,
        BenchmarkTest00024.class,
        BenchmarkTest00025.class,
        BenchmarkTest00026.class,
        BenchmarkTest00027.class,
        BenchmarkTest00031.class,
        BenchmarkTest00038.class,
        BenchmarkTest00040.class,
        BenchmarkTest00043.class,
        BenchmarkTest00045.class,
        BenchmarkTest00047.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00052.class,
        BenchmarkTest00053.class,
        BenchmarkTest00054.class,
        BenchmarkTest00055.class,
        BenchmarkTest00057.class,
        BenchmarkTest00058.class,
        BenchmarkTest00060.class,
        BenchmarkTest00062.class,
        BenchmarkTest00063.class,
        BenchmarkTest00066.class,
        BenchmarkTest00068.class,
        BenchmarkTest00070.class,
        BenchmarkTest00071.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00074.class,
        BenchmarkTest00075.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00085.class,
        BenchmarkTest00087.class,
        BenchmarkTest00088.class,
        BenchmarkTest00090.class,
        BenchmarkTest00091.class,
        BenchmarkTest00094.class,
        BenchmarkTest00098.class,
        BenchmarkTest00101.class,
        BenchmarkTest00102.class,
        BenchmarkTest00103.class,
        BenchmarkTest00104.class,
        BenchmarkTest00105.class,
        BenchmarkTest00108.class,
        BenchmarkTest00109.class,
        BenchmarkTest00110.class,
        BenchmarkTest00111.class,
        BenchmarkTest00112.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00121.class,
        BenchmarkTest00122.class,
        BenchmarkTest00123.class,
        BenchmarkTest00127.class,
        BenchmarkTest00128.class,
        BenchmarkTest00129.class,
        BenchmarkTest00131.class,
        BenchmarkTest00132.class,
        BenchmarkTest00133.class,
        BenchmarkTest00134.class,
        BenchmarkTest00135.class,
        BenchmarkTest00136.class,
        BenchmarkTest00138.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00143.class,
        BenchmarkTest00144.class,
        BenchmarkTest00145.class,
        BenchmarkTest00147.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00150.class,
        BenchmarkTest00152.class,
        BenchmarkTest00153.class,
        BenchmarkTest00154.class,
        BenchmarkTest00156.class,
        BenchmarkTest00160.class,
        BenchmarkTest00162.class,
        BenchmarkTest00163.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00166.class,
        BenchmarkTest00167.class,
        BenchmarkTest00170.class,
        BenchmarkTest00172.class,
        BenchmarkTest00174.class,
        BenchmarkTest00175.class,
        BenchmarkTest00176.class,
        BenchmarkTest00177.class,
        BenchmarkTest00179.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00183.class,
        BenchmarkTest00185.class,
        BenchmarkTest00187.class,
        BenchmarkTest00191.class,
        BenchmarkTest00193.class,
        BenchmarkTest00196.class,
        BenchmarkTest00198.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00202.class,
        BenchmarkTest00203.class,
        BenchmarkTest00206.class,
        BenchmarkTest00210.class,
        BenchmarkTest00211.class,
        BenchmarkTest00216.class,
        BenchmarkTest00218.class,
        BenchmarkTest00219.class,
        BenchmarkTest00220.class,
        BenchmarkTest00222.class,
        BenchmarkTest00225.class,
        BenchmarkTest00229.class,
        BenchmarkTest00232.class,
        BenchmarkTest00235.class,
        BenchmarkTest00237.class,
        BenchmarkTest00238.class,
        BenchmarkTest00242.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00247.class,
        BenchmarkTest00248.class,
        BenchmarkTest00251.class,
        BenchmarkTest00253.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00257.class,
        BenchmarkTest00260.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00264.class,
        BenchmarkTest00266.class,
        BenchmarkTest00267.class,
        BenchmarkTest00269.class,
        BenchmarkTest00270.class,
        BenchmarkTest00272.class,
        BenchmarkTest00273.class,
        BenchmarkTest00275.class,
        BenchmarkTest00276.class,
        BenchmarkTest00278.class,
        BenchmarkTest00280.class,
        BenchmarkTest00282.class,
        BenchmarkTest00284.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00288.class,
        BenchmarkTest00291.class,
        BenchmarkTest00292.class,
        BenchmarkTest00300.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00312.class,
        BenchmarkTest00313.class,
        BenchmarkTest00317.class,
        BenchmarkTest00321.class,
        BenchmarkTest00323.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00332.class,
        BenchmarkTest00333.class,
        BenchmarkTest00339.class,
        BenchmarkTest00341.class,
        BenchmarkTest00342.class,
        BenchmarkTest00346.class,
        BenchmarkTest00347.class,
        BenchmarkTest00351.class,
        BenchmarkTest00353.class,
        BenchmarkTest00354.class,
        BenchmarkTest00355.class,
        BenchmarkTest00357.class,
        BenchmarkTest00358.class,
        BenchmarkTest00361.class,
        BenchmarkTest00362.class,
        BenchmarkTest00364.class,
        BenchmarkTest00367.class,
        BenchmarkTest00371.class,
        BenchmarkTest00374.class,
        BenchmarkTest00375.class,
        BenchmarkTest00378.class,
        BenchmarkTest00379.class,
        BenchmarkTest00387.class,
        BenchmarkTest00390.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00393.class,
        BenchmarkTest00394.class,
        BenchmarkTest00395.class,
        BenchmarkTest00396.class,
        BenchmarkTest00398.class,
        BenchmarkTest00399.class,
        BenchmarkTest00401.class,
        BenchmarkTest00404.class,
        BenchmarkTest00405.class,
        BenchmarkTest00409.class,
        BenchmarkTest00410.class,
        BenchmarkTest00411.class,
        BenchmarkTest00412.class,
        BenchmarkTest00415.class,
        BenchmarkTest00416.class,
        BenchmarkTest00417.class,
        BenchmarkTest00418.class,
        BenchmarkTest00419.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00426.class,
        BenchmarkTest00430.class,
        BenchmarkTest00431.class,
        BenchmarkTest00432.class,
        BenchmarkTest00433.class,
        BenchmarkTest00434.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00440.class,
        BenchmarkTest00441.class,
        BenchmarkTest00443.class,
        BenchmarkTest00446.class,
        BenchmarkTest00447.class,
        BenchmarkTest00448.class,
        BenchmarkTest00449.class,
        BenchmarkTest00450.class,
        BenchmarkTest00451.class,
        BenchmarkTest00453.class,
        BenchmarkTest00454.class,
        BenchmarkTest00455.class,
        BenchmarkTest00457.class,
        BenchmarkTest00458.class,
        BenchmarkTest00460.class,
        BenchmarkTest00461.class,
        BenchmarkTest00462.class,
        BenchmarkTest00463.class,
        BenchmarkTest00465.class,
        BenchmarkTest00466.class,
        BenchmarkTest00467.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00471.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00476.class,
        BenchmarkTest00480.class,
        BenchmarkTest00481.class,
        BenchmarkTest00482.class,
        BenchmarkTest00486.class,
        BenchmarkTest00488.class,
        BenchmarkTest00489.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00492.class,
        BenchmarkTest00493.class,
        BenchmarkTest00494.class,
        BenchmarkTest00495.class,
        BenchmarkTest00496.class,
        BenchmarkTest00497.class,
        BenchmarkTest00501.class,
        BenchmarkTest00504.class,
        BenchmarkTest00506.class,
        BenchmarkTest00507.class,
        BenchmarkTest00509.class,
        BenchmarkTest00510.class,
        BenchmarkTest00512.class,
        BenchmarkTest00513.class,
        BenchmarkTest00516.class,
        BenchmarkTest00517.class,
        BenchmarkTest00521.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00529.class,
        BenchmarkTest00531.class,
        BenchmarkTest00532.class,
        BenchmarkTest00533.class,
        BenchmarkTest00534.class,
        BenchmarkTest00535.class,
        BenchmarkTest00536.class,
        BenchmarkTest00537.class,
        BenchmarkTest00538.class,
        BenchmarkTest00541.class,
        BenchmarkTest00542.class,
        BenchmarkTest00543.class,
        BenchmarkTest00545.class,
        BenchmarkTest00547.class,
        BenchmarkTest00549.class,
        BenchmarkTest00550.class,
        BenchmarkTest00551.class,
        BenchmarkTest00552.class,
        BenchmarkTest00553.class,
        BenchmarkTest00555.class,
        BenchmarkTest00557.class,
        BenchmarkTest00559.class,
        BenchmarkTest00561.class,
        BenchmarkTest00563.class,
        BenchmarkTest00564.class,
        BenchmarkTest00565.class,
        BenchmarkTest00566.class,
        BenchmarkTest00568.class,
        BenchmarkTest00569.class,
        BenchmarkTest00570.class,
        BenchmarkTest00571.class,
        BenchmarkTest00572.class,
        BenchmarkTest00574.class,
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
        registerResources(singleton("/addresses/cancel", BenchmarkTest00114::new));
        registerResources(singleton("/addresses/reopen", BenchmarkTest00043::new));
        registerResources(singleton("/agreements/confirm", BenchmarkTest00047::new));
        registerResources(singleton("/agreements/notify", BenchmarkTest00493::new));
        registerResources(singleton("/agreements/pin", BenchmarkTest00440::new));
        registerResources(singleton("/agreements/track", BenchmarkTest00576::new));
        registerResources(singleton("/allocations/lock", BenchmarkTest00433::new));
        registerResources(singleton("/allocations/price", BenchmarkTest00261::new));
        registerResources(singleton("/allocations/submit", BenchmarkTest00534::new));
        registerResources(singleton("/appointments/close", BenchmarkTest00473::new));
        registerResources(singleton("/appointments/reschedule", BenchmarkTest00438::new));
        registerResources(singleton("/appointments/restore", BenchmarkTest00003::new));
        registerResources(singleton("/appointments/update", BenchmarkTest00110::new));
        registerResources(singleton("/articles/resume", BenchmarkTest00052::new));
        registerResources(singleton("/assets/plan", BenchmarkTest00524::new));
        registerResources(singleton("/assets/reserve", BenchmarkTest00461::new));
        registerResources(singleton("/balances/approve", BenchmarkTest00550::new));
        registerResources(singleton("/balances/merge", BenchmarkTest00398::new));
        registerResources(singleton("/batches/confirm", BenchmarkTest00321::new));
        registerResources(singleton("/batches/lock", BenchmarkTest00426::new));
        registerResources(singleton("/batches/pause", BenchmarkTest00538::new));
        registerResources(singleton("/benefits/activate", BenchmarkTest00109::new));
        registerResources(singleton("/bids/pause", BenchmarkTest00025::new));
        registerResources(singleton("/bookings/restore", BenchmarkTest00031::new));
        registerResources(singleton("/branches/hold", BenchmarkTest00179::new));
        registerResources(singleton("/branches/reserve", BenchmarkTest00399::new));
        registerResources(singleton("/campaigns/detail", BenchmarkTest00504::new));
        registerResources(singleton("/campaigns/publish", BenchmarkTest00273::new));
        registerResources(singleton("/carts/split", BenchmarkTest00174::new));
        registerResources(singleton("/collections/activate", BenchmarkTest00533::new));
        registerResources(singleton("/contracts/settle", BenchmarkTest00237::new));
        registerResources(singleton("/coupons/rate", BenchmarkTest00468::new));
        registerResources(singleton("/departments/list", BenchmarkTest00391::new));
        registerResources(singleton("/deposits/create", BenchmarkTest00091::new));
        registerResources(singleton("/discounts/archive", BenchmarkTest00262::new));
        registerResources(singleton("/dispatches/restore", BenchmarkTest00422::new));
        registerResources(singleton("/donations/cancel", BenchmarkTest00253::new));
        registerResources(singleton("/estimates/hold", BenchmarkTest00572::new));
        registerResources(singleton("/events/confirm", BenchmarkTest00152::new));
        registerResources(singleton("/expenses/create", BenchmarkTest00351::new));
        registerResources(singleton("/facilities/list", BenchmarkTest00272::new));
        registerResources(singleton("/fleets/review", BenchmarkTest00238::new));
        registerResources(singleton("/fulfillments/approve", BenchmarkTest00006::new));
        registerResources(singleton("/fulfillments/estimate", BenchmarkTest00463::new));
        registerResources(singleton("/inspections/submit", BenchmarkTest00057::new));
        registerResources(singleton("/installments/reassign", BenchmarkTest00073::new));
        registerResources(singleton("/installments/split", BenchmarkTest00070::new));
        registerResources(singleton("/kits/reopen", BenchmarkTest00087::new));
        registerResources(singleton("/leads/track", BenchmarkTest00116::new));
        registerResources(singleton("/listings/cancel", BenchmarkTest00557::new));
        registerResources(singleton("/loans/reconcile", BenchmarkTest00101::new));
        registerResources(singleton("/locations/publish", BenchmarkTest00450::new));
        registerResources(singleton("/lots/reopen", BenchmarkTest00072::new));
        registerResources(singleton("/lots/track", BenchmarkTest00421::new));
        registerResources(singleton("/memberships/pause", BenchmarkTest00457::new));
        registerResources(singleton("/memberships/rate", BenchmarkTest00119::new));
        registerResources(singleton("/menus/activate", BenchmarkTest00393::new));
        registerResources(singleton("/parcels/publish", BenchmarkTest00102::new));
        registerResources(singleton("/patients/rate", BenchmarkTest00513::new));
        registerResources(singleton("/patients/track", BenchmarkTest00416::new));
        registerResources(singleton("/payments/price", BenchmarkTest00529::new));
        registerResources(singleton("/payments/prioritize", BenchmarkTest00568::new));
        registerResources(singleton("/payments/split", BenchmarkTest00229::new));
        registerResources(singleton("/periods/extend", BenchmarkTest00083::new));
        registerResources(singleton("/pledges/hold", BenchmarkTest00060::new));
        registerResources(singleton("/portfolios/approve", BenchmarkTest00078::new));
        registerResources(singleton("/portfolios/reconcile", BenchmarkTest00302::new));
        registerResources(singleton("/portfolios/review", BenchmarkTest00411::new));
        registerResources(singleton("/portfolios/summarize", BenchmarkTest00565::new));
        registerResources(singleton("/prices/update", BenchmarkTest00045::new));
        registerResources(singleton("/products/pause", BenchmarkTest00088::new));
        registerResources(singleton("/products/reopen", BenchmarkTest00053::new));
        registerResources(singleton("/projects/notify", BenchmarkTest00117::new));
        registerResources(singleton("/promotions/suspend", BenchmarkTest00048::new));
        registerResources(singleton("/proposals/close", BenchmarkTest00313::new));
        registerResources(singleton("/proposals/split", BenchmarkTest00387::new));
        registerResources(singleton("/quotes/create", BenchmarkTest00419::new));
        registerResources(singleton("/ratings/close", BenchmarkTest00162::new));
        registerResources(singleton("/receipts/finalize", BenchmarkTest00375::new));
        registerResources(singleton("/receipts/hold", BenchmarkTest00001::new));
        registerResources(singleton("/receipts/show", BenchmarkTest00066::new));
        registerResources(singleton("/refunds/rank", BenchmarkTest00392::new));
        registerResources(singleton("/registrations/restore", BenchmarkTest00009::new));
        registerResources(singleton("/reservations/rate", BenchmarkTest00049::new));
        registerResources(singleton("/segments/detail", BenchmarkTest00347::new));
        registerResources(singleton("/segments/resume", BenchmarkTest00437::new));
        registerResources(singleton("/shifts/finalize", BenchmarkTest00002::new));
        registerResources(singleton("/shipments/activate", BenchmarkTest00016::new));
        registerResources(singleton("/shipments/merge", BenchmarkTest00545::new));
        registerResources(singleton("/stores/track", BenchmarkTest00531::new));
        registerResources(singleton("/suppliers/approve", BenchmarkTest00481::new));
        registerResources(singleton("/suppliers/summarize", BenchmarkTest00367::new));
        registerResources(singleton("/surveys/rate", BenchmarkTest00490::new));
        registerResources(singleton("/tasks/tally", BenchmarkTest00396::new));
        registerResources(singleton("/teams/detail", BenchmarkTest00131::new));
        registerResources(singleton("/terms/duplicate", BenchmarkTest00123::new));
        registerResources(singleton("/terms/hold", BenchmarkTest00216::new));
        registerResources(singleton("/terms/publish", BenchmarkTest00284::new));
        registerResources(singleton("/tickets/activate", BenchmarkTest00451::new));
        registerResources(singleton("/tickets/duplicate", BenchmarkTest00122::new));
        registerResources(singleton("/trainings/reserve", BenchmarkTest00138::new));
        registerResources(singleton("/transfers/reopen", BenchmarkTest00453::new));
        registerResources(singleton("/transfers/reserve", BenchmarkTest00040::new));
        registerResources(singleton("/transfers/update", BenchmarkTest00164::new));
        registerResources(singleton("/units/finalize", BenchmarkTest00561::new));
        registerResources(singleton("/vehicles/suspend", BenchmarkTest00074::new));
        registerResources(singleton("/warehouses/archive", BenchmarkTest00486::new));
        registerResources(singleton("/warehouses/list", BenchmarkTest00010::new));
        registerResources(singleton("/warehouses/submit", BenchmarkTest00150::new));
        registerResources(singleton("/warehouses/suspend", BenchmarkTest00448::new));
        registerResources(singleton("/warranties/submit", BenchmarkTest00282::new));
        registerResources(singleton("/wishlists/confirm", BenchmarkTest00020::new));
        registerResources(locator("/accounts/estimate", () -> BenchmarkTest00251.class));
        registerResources(locator("/accounts/reopen", () -> BenchmarkTest00145.class));
        registerResources(locator("/addresses/split", () -> BenchmarkTest00266.class));
        registerResources(locator("/agreements/tally", () -> BenchmarkTest00135.class));
        registerResources(locator("/appointments/rate", () -> BenchmarkTest00566.class));
        registerResources(locator("/articles/archive", () -> BenchmarkTest00255.class));
        registerResources(locator("/badges/pause", () -> BenchmarkTest00225.class));
        registerResources(locator("/badges/submit", () -> BenchmarkTest00374.class));
        registerResources(locator("/batches/merge", () -> BenchmarkTest00378.class));
        registerResources(locator("/batches/suspend", () -> BenchmarkTest00470.class));
        registerResources(locator("/benefits/archive", () -> BenchmarkTest00270.class));
        registerResources(locator("/benefits/review", () -> BenchmarkTest00133.class));
        registerResources(locator("/benefits/suspend", () -> BenchmarkTest00115.class));
        registerResources(locator("/bids/prioritize", () -> BenchmarkTest00512.class));
        registerResources(locator("/bids/split", () -> BenchmarkTest00346.class));
        registerResources(locator("/branches/rate", () -> BenchmarkTest00245.class));
        registerResources(locator("/budgets/batch", () -> BenchmarkTest00551.class));
        registerResources(locator("/campaigns/duplicate", () -> BenchmarkTest00312.class));
        registerResources(locator("/carts/close", () -> BenchmarkTest00354.class));
        registerResources(locator("/categories/activate", () -> BenchmarkTest00523.class));
        registerResources(locator("/categories/list", () -> BenchmarkTest00443.class));
        registerResources(locator("/channels/approve", () -> BenchmarkTest00415.class));
        registerResources(locator("/claims/reserve", () -> BenchmarkTest00462.class));
        registerResources(locator("/claims/transfer", () -> BenchmarkTest00547.class));
        registerResources(locator("/clinics/approve", () -> BenchmarkTest00172.class));
        registerResources(locator("/collections/rate", () -> BenchmarkTest00269.class));
        registerResources(locator("/contracts/transfer", () -> BenchmarkTest00404.class));
        registerResources(locator("/coupons/rank", () -> BenchmarkTest00510.class));
        registerResources(locator("/coupons/track", () -> BenchmarkTest00027.class));
        registerResources(locator("/courses/restore", () -> BenchmarkTest00303.class));
        registerResources(locator("/customers/restore", () -> BenchmarkTest00480.class));
        registerResources(locator("/deliveries/split", () -> BenchmarkTest00211.class));
        registerResources(locator("/departments/prioritize", () -> BenchmarkTest00085.class));
        registerResources(locator("/departments/publish", () -> BenchmarkTest00325.class));
        registerResources(locator("/devices/batch", () -> BenchmarkTest00332.class));
        registerResources(locator("/devices/show", () -> BenchmarkTest00465.class));
        registerResources(locator("/discounts/extend", () -> BenchmarkTest00541.class));
        registerResources(locator("/drivers/confirm", () -> BenchmarkTest00149.class));
        registerResources(locator("/events/cancel", () -> BenchmarkTest00278.class));
        registerResources(locator("/fleets/confirm", () -> BenchmarkTest00342.class));
        registerResources(locator("/fleets/settle", () -> BenchmarkTest00482.class));
        registerResources(locator("/forecasts/split", () -> BenchmarkTest00082.class));
        registerResources(locator("/guests/review", () -> BenchmarkTest00542.class));
        registerResources(locator("/inspections/settle", () -> BenchmarkTest00496.class));
        registerResources(locator("/itineraries/batch", () -> BenchmarkTest00112.class));
        registerResources(locator("/itineraries/list", () -> BenchmarkTest00248.class));
        registerResources(locator("/itineraries/lock", () -> BenchmarkTest00071.class));
        registerResources(locator("/jobs/merge", () -> BenchmarkTest00219.class));
        registerResources(locator("/kits/review", () -> BenchmarkTest00160.class));
        registerResources(locator("/leases/approve", () -> BenchmarkTest00118.class));
        registerResources(locator("/lessons/finalize", () -> BenchmarkTest00543.class));
        registerResources(locator("/listings/restore", () -> BenchmarkTest00180.class));
        registerResources(locator("/locations/extend", () -> BenchmarkTest00472.class));
        registerResources(locator("/locations/rank", () -> BenchmarkTest00333.class));
        registerResources(locator("/lots/batch", () -> BenchmarkTest00516.class));
        registerResources(locator("/menus/prioritize", () -> BenchmarkTest00206.class));
        registerResources(locator("/menus/reopen", () -> BenchmarkTest00276.class));
        registerResources(locator("/orders/price", () -> BenchmarkTest00559.class));
        registerResources(locator("/packages/rank", () -> BenchmarkTest00148.class));
        registerResources(locator("/parcels/confirm", () -> BenchmarkTest00243.class));
        registerResources(locator("/parcels/lock", () -> BenchmarkTest00432.class));
        registerResources(locator("/patients/reschedule", () -> BenchmarkTest00476.class));
        registerResources(locator("/payouts/list", () -> BenchmarkTest00220.class));
        registerResources(locator("/pickups/reopen", () -> BenchmarkTest00339.class));
        registerResources(locator("/plans/detail", () -> BenchmarkTest00166.class));
        registerResources(locator("/positions/transfer", () -> BenchmarkTest00467.class));
        registerResources(locator("/prices/review", () -> BenchmarkTest00134.class));
        registerResources(locator("/programs/settle", () -> BenchmarkTest00232.class));
        registerResources(locator("/projects/cancel", () -> BenchmarkTest00495.class));
        registerResources(locator("/purchases/update", () -> BenchmarkTest00494.class));
        registerResources(locator("/ratings/confirm", () -> BenchmarkTest00549.class));
        registerResources(locator("/ratings/create", () -> BenchmarkTest00153.class));
        registerResources(locator("/ratings/reassign", () -> BenchmarkTest00507.class));
        registerResources(locator("/receipts/create", () -> BenchmarkTest00517.class));
        registerResources(locator("/registrations/split", () -> BenchmarkTest00242.class));
        registerResources(locator("/rentals/rate", () -> BenchmarkTest00434.class));
        registerResources(locator("/reservations/publish", () -> BenchmarkTest00390.class));
        registerResources(locator("/returns/show", () -> BenchmarkTest00569.class));
        registerResources(locator("/rosters/publish", () -> BenchmarkTest00132.class));
        registerResources(locator("/rosters/suspend", () -> BenchmarkTest00185.class));
        registerResources(locator("/seasons/archive", () -> BenchmarkTest00394.class));
        registerResources(locator("/segments/plan", () -> BenchmarkTest00202.class));
        registerResources(locator("/segments/settle", () -> BenchmarkTest00167.class));
        registerResources(locator("/shifts/activate", () -> BenchmarkTest00177.class));
        registerResources(locator("/surveys/plan", () -> BenchmarkTest00193.class));
        registerResources(locator("/tasks/merge", () -> BenchmarkTest00191.class));
        registerResources(locator("/teams/show", () -> BenchmarkTest00142.class));
        registerResources(locator("/terms/track", () -> BenchmarkTest00264.class));
        registerResources(locator("/tickets/approve", () -> BenchmarkTest00267.class));
        registerResources(locator("/timesheets/cancel", () -> BenchmarkTest00300.class));
        registerResources(locator("/timesheets/finalize", () -> BenchmarkTest00280.class));
        registerResources(locator("/tours/archive", () -> BenchmarkTest00163.class));
        registerResources(locator("/tours/duplicate", () -> BenchmarkTest00154.class));
        registerResources(locator("/transfers/review", () -> BenchmarkTest00401.class));
        registerResources(locator("/units/price", () -> BenchmarkTest00203.class));
        registerResources(locator("/units/review", () -> BenchmarkTest00286.class));
        registerResources(locator("/vehicles/list", () -> BenchmarkTest00129.class));
        registerResources(locator("/vendors/reschedule", () -> BenchmarkTest00121.class));
        registerResources(locator("/venues/activate", () -> BenchmarkTest00247.class));
        registerResources(locator("/visits/confirm", () -> BenchmarkTest00291.class));
        registerResources(locator("/vouchers/schedule", () -> BenchmarkTest00521.class));
        registerResources(locator("/warehouses/review", () -> BenchmarkTest00488.class));
        registerResources(locator("/warranties/detail", () -> BenchmarkTest00285.class));
        registerResources(locator("/workorders/finalize", () -> BenchmarkTest00395.class));
        mountAt("/accounts/cancel", BenchmarkTest00030.class);
        mountAt("/accounts/list", BenchmarkTest00384.class);
        mountAt("/accounts/reconcile", BenchmarkTest00573.class);
        mountAt("/appointments/cancel", BenchmarkTest00359.class);
        mountAt("/articles/submit", BenchmarkTest00158.class);
        mountAt("/badges/reopen", BenchmarkTest00100.class);
        mountAt("/batches/unlock", BenchmarkTest00327.class);
        mountAt("/benefits/list", BenchmarkTest00007.class);
        mountAt("/bids/plan", BenchmarkTest00263.class);
        mountAt("/bookings/assign", BenchmarkTest00338.class);
        mountAt("/bookings/publish", BenchmarkTest00484.class);
        mountAt("/bookings/transfer", BenchmarkTest00420.class);
        mountAt("/branches/lock", BenchmarkTest00330.class);
        mountAt("/branches/restore", BenchmarkTest00366.class);
        mountAt("/budgets/activate", BenchmarkTest00560.class);
        mountAt("/budgets/rank", BenchmarkTest00097.class);
        mountAt("/campaigns/activate", BenchmarkTest00042.class);
        mountAt("/campaigns/reconcile", BenchmarkTest00444.class);
        mountAt("/channels/extend", BenchmarkTest00425.class);
        mountAt("/channels/hold", BenchmarkTest00015.class);
        mountAt("/channels/pin", BenchmarkTest00546.class);
        mountAt("/claims/merge", BenchmarkTest00126.class);
        mountAt("/contacts/duplicate", BenchmarkTest00080.class);
        mountAt("/contacts/pause", BenchmarkTest00022.class);
        mountAt("/contracts/archive", BenchmarkTest00408.class);
        mountAt("/coupons/resume", BenchmarkTest00527.class);
        mountAt("/courses/split", BenchmarkTest00234.class);
        mountAt("/customers/reserve", BenchmarkTest00331.class);
        mountAt("/customers/resume", BenchmarkTest00184.class);
        mountAt("/deliveries/duplicate", BenchmarkTest00065.class);
        mountAt("/devices/transfer", BenchmarkTest00424.class);
        mountAt("/discounts/hold", BenchmarkTest00296.class);
        mountAt("/dispatches/submit", BenchmarkTest00051.class);
        mountAt("/donations/rate", BenchmarkTest00274.class);
        mountAt("/enrollments/reserve", BenchmarkTest00567.class);
        mountAt("/estimates/pin", BenchmarkTest00464.class);
        mountAt("/events/submit", BenchmarkTest00352.class);
        mountAt("/events/update", BenchmarkTest00429.class);
        mountAt("/fulfillments/detail", BenchmarkTest00259.class);
        mountAt("/guests/reconcile", BenchmarkTest00107.class);
        mountAt("/inspections/extend", BenchmarkTest00295.class);
        mountAt("/invoices/reconcile", BenchmarkTest00069.class);
        mountAt("/itineraries/review", BenchmarkTest00032.class);
        mountAt("/jobs/rate", BenchmarkTest00056.class);
        mountAt("/kits/batch", BenchmarkTest00035.class);
        mountAt("/leases/cancel", BenchmarkTest00021.class);
        mountAt("/lessons/reopen", BenchmarkTest00406.class);
        mountAt("/loans/resume", BenchmarkTest00207.class);
        mountAt("/locations/lock", BenchmarkTest00525.class);
        mountAt("/locations/submit", BenchmarkTest00092.class);
        mountAt("/memberships/extend", BenchmarkTest00095.class);
        mountAt("/milestones/publish", BenchmarkTest00522.class);
        mountAt("/packages/transfer", BenchmarkTest00487.class);
        mountAt("/parcels/restore", BenchmarkTest00436.class);
        mountAt("/partners/confirm", BenchmarkTest00478.class);
        mountAt("/partners/estimate", BenchmarkTest00039.class);
        mountAt("/partners/price", BenchmarkTest00171.class);
        mountAt("/partners/unlock", BenchmarkTest00530.class);
        mountAt("/patients/reopen", BenchmarkTest00556.class);
        mountAt("/payments/summarize", BenchmarkTest00474.class);
        mountAt("/pickups/list", BenchmarkTest00456.class);
        mountAt("/plans/lock", BenchmarkTest00041.class);
        mountAt("/plans/update", BenchmarkTest00519.class);
        mountAt("/pledges/batch", BenchmarkTest00520.class);
        mountAt("/pledges/finalize", BenchmarkTest00407.class);
        mountAt("/pledges/suspend", BenchmarkTest00161.class);
        mountAt("/portfolios/split", BenchmarkTest00382.class);
        mountAt("/positions/reopen", BenchmarkTest00067.class);
        mountAt("/products/transfer", BenchmarkTest00335.class);
        mountAt("/projects/batch", BenchmarkTest00459.class);
        mountAt("/proposals/rate", BenchmarkTest00036.class);
        mountAt("/proposals/submit", BenchmarkTest00503.class);
        mountAt("/proposals/suspend", BenchmarkTest00139.class);
        mountAt("/proposals/track", BenchmarkTest00345.class);
        mountAt("/receipts/cancel", BenchmarkTest00508.class);
        mountAt("/refunds/activate", BenchmarkTest00233.class);
        mountAt("/refunds/notify", BenchmarkTest00479.class);
        mountAt("/registrations/publish", BenchmarkTest00093.class);
        mountAt("/reservations/rank", BenchmarkTest00194.class);
        mountAt("/reservations/update", BenchmarkTest00337.class);
        mountAt("/reviews/tally", BenchmarkTest00046.class);
        mountAt("/reviews/update", BenchmarkTest00428.class);
        mountAt("/rewards/create", BenchmarkTest00061.class);
        mountAt("/rewards/submit", BenchmarkTest00017.class);
        mountAt("/rosters/tally", BenchmarkTest00498.class);
        mountAt("/segments/reconcile", BenchmarkTest00239.class);
        mountAt("/stores/split", BenchmarkTest00544.class);
        mountAt("/suppliers/rank", BenchmarkTest00044.class);
        mountAt("/surveys/list", BenchmarkTest00012.class);
        mountAt("/surveys/review", BenchmarkTest00005.class);
        mountAt("/tasks/suspend", BenchmarkTest00340.class);
        mountAt("/tenants/reopen", BenchmarkTest00018.class);
        mountAt("/terms/pin", BenchmarkTest00089.class);
        mountAt("/tickets/finalize", BenchmarkTest00360.class);
        mountAt("/trainings/resume", BenchmarkTest00372.class);
        mountAt("/transfers/pause", BenchmarkTest00540.class);
        mountAt("/transfers/plan", BenchmarkTest00033.class);
        mountAt("/trips/approve", BenchmarkTest00500.class);
        mountAt("/trips/merge", BenchmarkTest00377.class);
        mountAt("/trips/schedule", BenchmarkTest00059.class);
        mountAt("/units/schedule", BenchmarkTest00004.class);
        mountAt("/units/unlock", BenchmarkTest00019.class);
        mountAt("/vehicles/reschedule", BenchmarkTest00514.class);
        mountAt("/vendors/prioritize", BenchmarkTest00385.class);
        mountAt("/venues/approve", BenchmarkTest00380.class);
        mountAt("/venues/create", BenchmarkTest00037.class);
        mountAt("/venues/review", BenchmarkTest00575.class);
        mountAt("/vouchers/update", BenchmarkTest00186.class);
        mountAt("/warehouses/rank", BenchmarkTest00125.class);
        mountAt("/warranties/reconcile", BenchmarkTest00386.class);
        mountAt("/wishlists/duplicate", BenchmarkTest00388.class);
        mountAt("/wishlists/hold", BenchmarkTest00140.class);
        mountAt("/wishlists/update", BenchmarkTest00505.class);
        mountAt("/workorders/notify", BenchmarkTest00013.class);
        registerResources(Resource.builder(BenchmarkTest00532.class).path("/accounts/batch").build());
        registerResources(Resource.builder(BenchmarkTest00222.class).path("/accounts/merge").build());
        registerResources(Resource.builder(BenchmarkTest00323.class).path("/assets/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00218.class).path("/assets/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00501.class).path("/badges/archive").build());
        registerResources(Resource.builder(BenchmarkTest00257.class).path("/badges/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00553.class).path("/balances/publish").build());
        registerResources(Resource.builder(BenchmarkTest00371.class).path("/batches/notify").build());
        registerResources(Resource.builder(BenchmarkTest00571.class).path("/batches/pin").build());
        registerResources(Resource.builder(BenchmarkTest00127.class).path("/batches/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00198.class).path("/batches/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00081.class).path("/batches/split").build());
        registerResources(Resource.builder(BenchmarkTest00361.class).path("/batches/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00288.class).path("/benefits/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00200.class).path("/benefits/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00304.class).path("/bids/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00111.class).path("/branches/submit").build());
        registerResources(Resource.builder(BenchmarkTest00063.class).path("/budgets/list").build());
        registerResources(Resource.builder(BenchmarkTest00024.class).path("/budgets/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00104.class).path("/budgets/tally").build());
        registerResources(Resource.builder(BenchmarkTest00098.class).path("/carriers/restore").build());
        registerResources(Resource.builder(BenchmarkTest00244.class).path("/carriers/split").build());
        registerResources(Resource.builder(BenchmarkTest00492.class).path("/categories/notify").build());
        registerResources(Resource.builder(BenchmarkTest00011.class).path("/channels/detail").build());
        registerResources(Resource.builder(BenchmarkTest00379.class).path("/channels/rank").build());
        registerResources(Resource.builder(BenchmarkTest00062.class).path("/collections/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00026.class).path("/contracts/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00014.class).path("/contracts/rank").build());
        registerResources(Resource.builder(BenchmarkTest00412.class).path("/coupons/plan").build());
        registerResources(Resource.builder(BenchmarkTest00364.class).path("/credits/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00555.class).path("/customers/lock").build());
        registerResources(Resource.builder(BenchmarkTest00055.class).path("/customers/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00143.class).path("/deliveries/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00113.class).path("/deliveries/review").build());
        registerResources(Resource.builder(BenchmarkTest00353.class).path("/devices/approve").build());
        registerResources(Resource.builder(BenchmarkTest00455.class).path("/devices/settle").build());
        registerResources(Resource.builder(BenchmarkTest00023.class).path("/discounts/create").build());
        registerResources(Resource.builder(BenchmarkTest00058.class).path("/discounts/pause").build());
        registerResources(Resource.builder(BenchmarkTest00570.class).path("/dispatches/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00552.class).path("/drivers/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00497.class).path("/enrollments/pause").build());
        registerResources(Resource.builder(BenchmarkTest00165.class).path("/estimates/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00008.class).path("/facilities/create").build());
        registerResources(Resource.builder(BenchmarkTest00458.class).path("/fulfillments/plan").build());
        registerResources(Resource.builder(BenchmarkTest00103.class).path("/fulfillments/update").build());
        registerResources(Resource.builder(BenchmarkTest00446.class).path("/guests/activate").build());
        registerResources(Resource.builder(BenchmarkTest00454.class).path("/installments/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00170.class).path("/installments/extend").build());
        registerResources(Resource.builder(BenchmarkTest00068.class).path("/installments/restore").build());
        registerResources(Resource.builder(BenchmarkTest00050.class).path("/itineraries/rate").build());
        registerResources(Resource.builder(BenchmarkTest00564.class).path("/itineraries/show").build());
        registerResources(Resource.builder(BenchmarkTest00075.class).path("/jobs/split").build());
        registerResources(Resource.builder(BenchmarkTest00187.class).path("/jobs/submit").build());
        registerResources(Resource.builder(BenchmarkTest00358.class).path("/lessons/track").build());
        registerResources(Resource.builder(BenchmarkTest00405.class).path("/loans/hold").build());
        registerResources(Resource.builder(BenchmarkTest00357.class).path("/loans/merge").build());
        registerResources(Resource.builder(BenchmarkTest00341.class).path("/menus/list").build());
        registerResources(Resource.builder(BenchmarkTest00128.class).path("/menus/pin").build());
        registerResources(Resource.builder(BenchmarkTest00536.class).path("/milestones/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00563.class).path("/milestones/settle").build());
        registerResources(Resource.builder(BenchmarkTest00176.class).path("/milestones/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00317.class).path("/packages/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00471.class).path("/parcels/extend").build());
        registerResources(Resource.builder(BenchmarkTest00460.class).path("/parcels/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00210.class).path("/patients/plan").build());
        registerResources(Resource.builder(BenchmarkTest00235.class).path("/payouts/submit").build());
        registerResources(Resource.builder(BenchmarkTest00141.class).path("/payouts/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00144.class).path("/pickups/plan").build());
        registerResources(Resource.builder(BenchmarkTest00430.class).path("/plans/plan").build());
        registerResources(Resource.builder(BenchmarkTest00260.class).path("/plans/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00418.class).path("/positions/activate").build());
        registerResources(Resource.builder(BenchmarkTest00355.class).path("/positions/pin").build());
        registerResources(Resource.builder(BenchmarkTest00441.class).path("/prices/merge").build());
        registerResources(Resource.builder(BenchmarkTest00054.class).path("/prices/notify").build());
        registerResources(Resource.builder(BenchmarkTest00362.class).path("/products/review").build());
        registerResources(Resource.builder(BenchmarkTest00108.class).path("/products/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00509.class).path("/proposals/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00324.class).path("/quotes/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00535.class).path("/quotes/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00196.class).path("/ratings/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00120.class).path("/ratings/pause").build());
        registerResources(Resource.builder(BenchmarkTest00175.class).path("/registrations/hold").build());
        registerResources(Resource.builder(BenchmarkTest00574.class).path("/registrations/track").build());
        registerResources(Resource.builder(BenchmarkTest00537.class).path("/rentals/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00431.class).path("/rentals/extend").build());
        registerResources(Resource.builder(BenchmarkTest00105.class).path("/rentals/update").build());
        registerResources(Resource.builder(BenchmarkTest00094.class).path("/returns/close").build());
        registerResources(Resource.builder(BenchmarkTest00489.class).path("/returns/notify").build());
        registerResources(Resource.builder(BenchmarkTest00256.class).path("/returns/submit").build());
        registerResources(Resource.builder(BenchmarkTest00417.class).path("/reviews/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00090.class).path("/reviews/pin").build());
        registerResources(Resource.builder(BenchmarkTest00292.class).path("/shifts/split").build());
        registerResources(Resource.builder(BenchmarkTest00275.class).path("/suppliers/archive").build());
        registerResources(Resource.builder(BenchmarkTest00038.class).path("/suppliers/detail").build());
        registerResources(Resource.builder(BenchmarkTest00183.class).path("/teams/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00491.class).path("/tenants/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00199.class).path("/terms/lock").build());
        registerResources(Resource.builder(BenchmarkTest00147.class).path("/tickets/submit").build());
        registerResources(Resource.builder(BenchmarkTest00409.class).path("/trips/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00449.class).path("/units/rate").build());
        registerResources(Resource.builder(BenchmarkTest00077.class).path("/units/update").build());
        registerResources(Resource.builder(BenchmarkTest00506.class).path("/vehicles/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00181.class).path("/vehicles/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00469.class).path("/vendors/publish").build());
        registerResources(Resource.builder(BenchmarkTest00466.class).path("/venues/hold").build());
        registerResources(Resource.builder(BenchmarkTest00423.class).path("/vouchers/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00410.class).path("/warehouses/pin").build());
        registerResources(Resource.builder(BenchmarkTest00136.class).path("/warranties/close").build());
        registerResources(Resource.builder(BenchmarkTest00156.class).path("/wishlists/list").build());
        registerResources(Resource.builder(BenchmarkTest00447.class).path("/workorders/review").build());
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
