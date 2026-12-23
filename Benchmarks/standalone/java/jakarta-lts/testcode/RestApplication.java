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
        BenchmarkTest00005.class,
        BenchmarkTest00008.class,
        BenchmarkTest00019.class,
        BenchmarkTest00020.class,
        BenchmarkTest00023.class,
        BenchmarkTest00025.class,
        BenchmarkTest00027.class,
        BenchmarkTest00028.class,
        BenchmarkTest00031.class,
        BenchmarkTest00036.class,
        BenchmarkTest00038.class,
        BenchmarkTest00046.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00056.class,
        BenchmarkTest00059.class,
        BenchmarkTest00063.class,
        BenchmarkTest00064.class,
        BenchmarkTest00069.class,
        BenchmarkTest00070.class,
        BenchmarkTest00075.class,
        BenchmarkTest00076.class,
        BenchmarkTest00084.class,
        BenchmarkTest00085.class,
        BenchmarkTest00092.class,
        BenchmarkTest00093.class,
        BenchmarkTest00101.class,
        BenchmarkTest00106.class,
        BenchmarkTest00109.class,
        BenchmarkTest00112.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00122.class,
        BenchmarkTest00124.class,
        BenchmarkTest00131.class,
        BenchmarkTest00137.class,
        BenchmarkTest00143.class,
        BenchmarkTest00152.class,
        BenchmarkTest00154.class,
        BenchmarkTest00159.class,
        BenchmarkTest00160.class,
        BenchmarkTest00166.class,
        BenchmarkTest00168.class,
        BenchmarkTest00169.class,
        BenchmarkTest00171.class,
        BenchmarkTest00172.class,
        BenchmarkTest00173.class,
        BenchmarkTest00176.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00183.class,
        BenchmarkTest00188.class,
        BenchmarkTest00189.class,
        BenchmarkTest00193.class,
        BenchmarkTest00195.class,
        BenchmarkTest00202.class,
        BenchmarkTest00207.class,
        BenchmarkTest00221.class,
        BenchmarkTest00223.class,
        BenchmarkTest00227.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00246.class,
        BenchmarkTest00250.class,
        BenchmarkTest00253.class,
        BenchmarkTest00254.class,
        BenchmarkTest00259.class,
        BenchmarkTest00260.class,
        BenchmarkTest00264.class,
        BenchmarkTest00265.class,
        BenchmarkTest00272.class,
        BenchmarkTest00278.class,
        BenchmarkTest00279.class,
        BenchmarkTest00283.class,
        BenchmarkTest00288.class,
        BenchmarkTest00292.class,
        BenchmarkTest00294.class,
        BenchmarkTest00300.class,
        BenchmarkTest00304.class,
        BenchmarkTest00309.class,
        BenchmarkTest00315.class,
        BenchmarkTest00323.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00327.class,
        BenchmarkTest00328.class,
        BenchmarkTest00329.class,
        BenchmarkTest00341.class,
        BenchmarkTest00342.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00346.class,
        BenchmarkTest00348.class,
        BenchmarkTest00350.class,
        BenchmarkTest00351.class,
        BenchmarkTest00353.class,
        BenchmarkTest00358.class,
        BenchmarkTest00360.class,
        BenchmarkTest00363.class,
        BenchmarkTest00365.class,
        BenchmarkTest00370.class,
        BenchmarkTest00373.class,
        BenchmarkTest00374.class,
        BenchmarkTest00386.class,
        BenchmarkTest00388.class,
        BenchmarkTest00389.class,
        BenchmarkTest00394.class,
        BenchmarkTest00396.class,
        BenchmarkTest00401.class,
        BenchmarkTest00403.class,
        BenchmarkTest00407.class,
        BenchmarkTest00408.class,
        BenchmarkTest00410.class,
        BenchmarkTest00411.class,
        BenchmarkTest00413.class,
        BenchmarkTest00417.class,
        BenchmarkTest00435.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00439.class,
        BenchmarkTest00454.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00479.class,
        BenchmarkTest00481.class,
        BenchmarkTest00495.class,
        BenchmarkTest00497.class,
        BenchmarkTest00500.class,
        BenchmarkTest00503.class,
        BenchmarkTest00506.class,
        BenchmarkTest00510.class,
        BenchmarkTest00534.class,
        BenchmarkTest00537.class,
        BenchmarkTest00539.class,
        BenchmarkTest00540.class,
        BenchmarkTest00553.class,
        BenchmarkTest00556.class,
        BenchmarkTest00558.class,
        BenchmarkTest00565.class,
        BenchmarkTest00575.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00002.class,
        BenchmarkTest00003.class,
        BenchmarkTest00004.class,
        BenchmarkTest00006.class,
        BenchmarkTest00007.class,
        BenchmarkTest00010.class,
        BenchmarkTest00011.class,
        BenchmarkTest00012.class,
        BenchmarkTest00013.class,
        BenchmarkTest00014.class,
        BenchmarkTest00015.class,
        BenchmarkTest00016.class,
        BenchmarkTest00017.class,
        BenchmarkTest00018.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00024.class,
        BenchmarkTest00026.class,
        BenchmarkTest00029.class,
        BenchmarkTest00030.class,
        BenchmarkTest00032.class,
        BenchmarkTest00033.class,
        BenchmarkTest00034.class,
        BenchmarkTest00035.class,
        BenchmarkTest00037.class,
        BenchmarkTest00039.class,
        BenchmarkTest00041.class,
        BenchmarkTest00043.class,
        BenchmarkTest00044.class,
        BenchmarkTest00045.class,
        BenchmarkTest00052.class,
        BenchmarkTest00053.class,
        BenchmarkTest00055.class,
        BenchmarkTest00057.class,
        BenchmarkTest00058.class,
        BenchmarkTest00060.class,
        BenchmarkTest00062.class,
        BenchmarkTest00065.class,
        BenchmarkTest00066.class,
        BenchmarkTest00068.class,
        BenchmarkTest00071.class,
        BenchmarkTest00074.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00080.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00086.class,
        BenchmarkTest00087.class,
        BenchmarkTest00088.class,
        BenchmarkTest00089.class,
        BenchmarkTest00090.class,
        BenchmarkTest00091.class,
        BenchmarkTest00095.class,
        BenchmarkTest00096.class,
        BenchmarkTest00098.class,
        BenchmarkTest00100.class,
        BenchmarkTest00102.class,
        BenchmarkTest00107.class,
        BenchmarkTest00108.class,
        BenchmarkTest00110.class,
        BenchmarkTest00111.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00121.class,
        BenchmarkTest00123.class,
        BenchmarkTest00125.class,
        BenchmarkTest00127.class,
        BenchmarkTest00128.class,
        BenchmarkTest00129.class,
        BenchmarkTest00130.class,
        BenchmarkTest00132.class,
        BenchmarkTest00133.class,
        BenchmarkTest00134.class,
        BenchmarkTest00135.class,
        BenchmarkTest00139.class,
        BenchmarkTest00140.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00144.class,
        BenchmarkTest00145.class,
        BenchmarkTest00147.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00151.class,
        BenchmarkTest00153.class,
        BenchmarkTest00155.class,
        BenchmarkTest00156.class,
        BenchmarkTest00157.class,
        BenchmarkTest00158.class,
        BenchmarkTest00161.class,
        BenchmarkTest00162.class,
        BenchmarkTest00163.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00167.class,
        BenchmarkTest00174.class,
        BenchmarkTest00175.class,
        BenchmarkTest00178.class,
        BenchmarkTest00182.class,
        BenchmarkTest00184.class,
        BenchmarkTest00185.class,
        BenchmarkTest00187.class,
        BenchmarkTest00190.class,
        BenchmarkTest00192.class,
        BenchmarkTest00194.class,
        BenchmarkTest00196.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00201.class,
        BenchmarkTest00204.class,
        BenchmarkTest00205.class,
        BenchmarkTest00208.class,
        BenchmarkTest00209.class,
        BenchmarkTest00210.class,
        BenchmarkTest00211.class,
        BenchmarkTest00213.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00222.class,
        BenchmarkTest00224.class,
        BenchmarkTest00225.class,
        BenchmarkTest00226.class,
        BenchmarkTest00228.class,
        BenchmarkTest00229.class,
        BenchmarkTest00230.class,
        BenchmarkTest00232.class,
        BenchmarkTest00235.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00238.class,
        BenchmarkTest00240.class,
        BenchmarkTest00241.class,
        BenchmarkTest00242.class,
        BenchmarkTest00247.class,
        BenchmarkTest00248.class,
        BenchmarkTest00249.class,
        BenchmarkTest00251.class,
        BenchmarkTest00252.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00257.class,
        BenchmarkTest00258.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00266.class,
        BenchmarkTest00267.class,
        BenchmarkTest00268.class,
        BenchmarkTest00270.class,
        BenchmarkTest00273.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00276.class,
        BenchmarkTest00277.class,
        BenchmarkTest00280.class,
        BenchmarkTest00281.class,
        BenchmarkTest00282.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00287.class,
        BenchmarkTest00290.class,
        BenchmarkTest00291.class,
        BenchmarkTest00295.class,
        BenchmarkTest00296.class,
        BenchmarkTest00298.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00305.class,
        BenchmarkTest00306.class,
        BenchmarkTest00307.class,
        BenchmarkTest00308.class,
        BenchmarkTest00310.class,
        BenchmarkTest00311.class,
        BenchmarkTest00313.class,
        BenchmarkTest00316.class,
        BenchmarkTest00317.class,
        BenchmarkTest00319.class,
        BenchmarkTest00320.class,
        BenchmarkTest00321.class,
        BenchmarkTest00322.class,
        BenchmarkTest00326.class,
        BenchmarkTest00330.class,
        BenchmarkTest00331.class,
        BenchmarkTest00332.class,
        BenchmarkTest00333.class,
        BenchmarkTest00334.class,
        BenchmarkTest00335.class,
        BenchmarkTest00336.class,
        BenchmarkTest00337.class,
        BenchmarkTest00338.class,
        BenchmarkTest00339.class,
        BenchmarkTest00343.class,
        BenchmarkTest00347.class,
        BenchmarkTest00349.class,
        BenchmarkTest00352.class,
        BenchmarkTest00354.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00359.class,
        BenchmarkTest00361.class,
        BenchmarkTest00362.class,
        BenchmarkTest00364.class,
        BenchmarkTest00366.class,
        BenchmarkTest00367.class,
        BenchmarkTest00369.class,
        BenchmarkTest00371.class,
        BenchmarkTest00372.class,
        BenchmarkTest00375.class,
        BenchmarkTest00376.class,
        BenchmarkTest00377.class,
        BenchmarkTest00378.class,
        BenchmarkTest00379.class,
        BenchmarkTest00380.class,
        BenchmarkTest00381.class,
        BenchmarkTest00382.class,
        BenchmarkTest00383.class,
        BenchmarkTest00384.class,
        BenchmarkTest00385.class,
        BenchmarkTest00387.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00393.class,
        BenchmarkTest00395.class,
        BenchmarkTest00397.class,
        BenchmarkTest00398.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00402.class,
        BenchmarkTest00404.class,
        BenchmarkTest00405.class,
        BenchmarkTest00406.class,
        BenchmarkTest00416.class,
        BenchmarkTest00418.class,
        BenchmarkTest00419.class,
        BenchmarkTest00420.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00424.class,
        BenchmarkTest00425.class,
        BenchmarkTest00426.class,
        BenchmarkTest00427.class,
        BenchmarkTest00428.class,
        BenchmarkTest00430.class,
        BenchmarkTest00431.class,
        BenchmarkTest00432.class,
        BenchmarkTest00433.class,
        BenchmarkTest00436.class,
        BenchmarkTest00440.class,
        BenchmarkTest00441.class,
        BenchmarkTest00442.class,
        BenchmarkTest00443.class,
        BenchmarkTest00445.class,
        BenchmarkTest00446.class,
        BenchmarkTest00447.class,
        BenchmarkTest00448.class,
        BenchmarkTest00449.class,
        BenchmarkTest00451.class,
        BenchmarkTest00452.class,
        BenchmarkTest00453.class,
        BenchmarkTest00456.class,
        BenchmarkTest00457.class,
        BenchmarkTest00458.class,
        BenchmarkTest00459.class,
        BenchmarkTest00461.class,
        BenchmarkTest00462.class,
        BenchmarkTest00465.class,
        BenchmarkTest00467.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00474.class,
        BenchmarkTest00475.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00482.class,
        BenchmarkTest00483.class,
        BenchmarkTest00486.class,
        BenchmarkTest00487.class,
        BenchmarkTest00488.class,
        BenchmarkTest00489.class,
        BenchmarkTest00491.class,
        BenchmarkTest00492.class,
        BenchmarkTest00493.class,
        BenchmarkTest00494.class,
        BenchmarkTest00498.class,
        BenchmarkTest00499.class,
        BenchmarkTest00501.class,
        BenchmarkTest00502.class,
        BenchmarkTest00504.class,
        BenchmarkTest00505.class,
        BenchmarkTest00507.class,
        BenchmarkTest00508.class,
        BenchmarkTest00513.class,
        BenchmarkTest00514.class,
        BenchmarkTest00515.class,
        BenchmarkTest00516.class,
        BenchmarkTest00518.class,
        BenchmarkTest00519.class,
        BenchmarkTest00520.class,
        BenchmarkTest00522.class,
        BenchmarkTest00523.class,
        BenchmarkTest00527.class,
        BenchmarkTest00528.class,
        BenchmarkTest00529.class,
        BenchmarkTest00530.class,
        BenchmarkTest00531.class,
        BenchmarkTest00532.class,
        BenchmarkTest00533.class,
        BenchmarkTest00535.class,
        BenchmarkTest00536.class,
        BenchmarkTest00538.class,
        BenchmarkTest00541.class,
        BenchmarkTest00542.class,
        BenchmarkTest00543.class,
        BenchmarkTest00544.class,
        BenchmarkTest00546.class,
        BenchmarkTest00547.class,
        BenchmarkTest00548.class,
        BenchmarkTest00549.class,
        BenchmarkTest00550.class,
        BenchmarkTest00551.class,
        BenchmarkTest00554.class,
        BenchmarkTest00555.class,
        BenchmarkTest00559.class,
        BenchmarkTest00560.class,
        BenchmarkTest00562.class,
        BenchmarkTest00563.class,
        BenchmarkTest00566.class,
        BenchmarkTest00567.class,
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
        registerResources(singleton("/allocations/batch", BenchmarkTest00433::new));
        registerResources(singleton("/allocations/pause", BenchmarkTest00445::new));
        registerResources(singleton("/appointments/plan", BenchmarkTest00178::new));
        registerResources(singleton("/appointments/update", BenchmarkTest00475::new));
        registerResources(singleton("/articles/rate", BenchmarkTest00425::new));
        registerResources(singleton("/assets/approve", BenchmarkTest00406::new));
        registerResources(singleton("/assets/estimate", BenchmarkTest00033::new));
        registerResources(singleton("/batches/prioritize", BenchmarkTest00337::new));
        registerResources(singleton("/benefits/review", BenchmarkTest00030::new));
        registerResources(singleton("/bids/approve", BenchmarkTest00102::new));
        registerResources(singleton("/bids/unlock", BenchmarkTest00190::new));
        registerResources(singleton("/bookings/close", BenchmarkTest00214::new));
        registerResources(singleton("/bookings/show", BenchmarkTest00161::new));
        registerResources(singleton("/branches/close", BenchmarkTest00334::new));
        registerResources(singleton("/branches/lock", BenchmarkTest00310::new));
        registerResources(singleton("/branches/notify", BenchmarkTest00256::new));
        registerResources(singleton("/campaigns/track", BenchmarkTest00366::new));
        registerResources(singleton("/carriers/price", BenchmarkTest00262::new));
        registerResources(singleton("/carts/list", BenchmarkTest00083::new));
        registerResources(singleton("/carts/resume", BenchmarkTest00217::new));
        registerResources(singleton("/categories/hold", BenchmarkTest00338::new));
        registerResources(singleton("/claims/lock", BenchmarkTest00477::new));
        registerResources(singleton("/claims/notify", BenchmarkTest00523::new));
        registerResources(singleton("/clinics/rank", BenchmarkTest00026::new));
        registerResources(singleton("/clinics/transfer", BenchmarkTest00336::new));
        registerResources(singleton("/collections/review", BenchmarkTest00459::new));
        registerResources(singleton("/contacts/assign", BenchmarkTest00554::new));
        registerResources(singleton("/contacts/cancel", BenchmarkTest00213::new));
        registerResources(singleton("/contacts/track", BenchmarkTest00142::new));
        registerResources(singleton("/coupons/update", BenchmarkTest00303::new));
        registerResources(singleton("/courses/extend", BenchmarkTest00380::new));
        registerResources(singleton("/deliveries/price", BenchmarkTest00519::new));
        registerResources(singleton("/deliveries/review", BenchmarkTest00447::new));
        registerResources(singleton("/devices/tally", BenchmarkTest00301::new));
        registerResources(singleton("/dispatches/assign", BenchmarkTest00376::new));
        registerResources(singleton("/dispatches/close", BenchmarkTest00082::new));
        registerResources(singleton("/dispatches/merge", BenchmarkTest00151::new));
        registerResources(singleton("/dispatches/reopen", BenchmarkTest00037::new));
        registerResources(singleton("/drivers/reassign", BenchmarkTest00039::new));
        registerResources(singleton("/enrollments/update", BenchmarkTest00474::new));
        registerResources(singleton("/estimates/finalize", BenchmarkTest00499::new));
        registerResources(singleton("/estimates/reassign", BenchmarkTest00404::new));
        registerResources(singleton("/expenses/activate", BenchmarkTest00132::new));
        registerResources(singleton("/facilities/publish", BenchmarkTest00098::new));
        registerResources(singleton("/forecasts/rate", BenchmarkTest00074::new));
        registerResources(singleton("/forecasts/suspend", BenchmarkTest00313::new));
        registerResources(singleton("/fulfillments/estimate", BenchmarkTest00372::new));
        registerResources(singleton("/grants/restore", BenchmarkTest00528::new));
        registerResources(singleton("/guests/pause", BenchmarkTest00011::new));
        registerResources(singleton("/invoices/list", BenchmarkTest00550::new));
        registerResources(singleton("/invoices/suspend", BenchmarkTest00458::new));
        registerResources(singleton("/itineraries/price", BenchmarkTest00258::new));
        registerResources(singleton("/leases/reschedule", BenchmarkTest00364::new));
        registerResources(singleton("/lots/finalize", BenchmarkTest00339::new));
        registerResources(singleton("/lots/pin", BenchmarkTest00114::new));
        registerResources(singleton("/lots/unlock", BenchmarkTest00241::new));
        registerResources(singleton("/memberships/finalize", BenchmarkTest00542::new));
        registerResources(singleton("/menus/summarize", BenchmarkTest00018::new));
        registerResources(singleton("/orders/restore", BenchmarkTest00449::new));
        registerResources(singleton("/packages/lock", BenchmarkTest00392::new));
        registerResources(singleton("/packages/resume", BenchmarkTest00225::new));
        registerResources(singleton("/payments/reschedule", BenchmarkTest00441::new));
        registerResources(singleton("/payments/reserve", BenchmarkTest00430::new));
        registerResources(singleton("/payouts/archive", BenchmarkTest00089::new));
        registerResources(singleton("/payouts/confirm", BenchmarkTest00230::new));
        registerResources(singleton("/pickups/extend", BenchmarkTest00317::new));
        registerResources(singleton("/pickups/plan", BenchmarkTest00032::new));
        registerResources(singleton("/plans/hold", BenchmarkTest00238::new));
        registerResources(singleton("/pledges/duplicate", BenchmarkTest00118::new));
        registerResources(singleton("/portfolios/detail", BenchmarkTest00290::new));
        registerResources(singleton("/positions/cancel", BenchmarkTest00322::new));
        registerResources(singleton("/prices/settle", BenchmarkTest00362::new));
        registerResources(singleton("/programs/close", BenchmarkTest00513::new));
        registerResources(singleton("/projects/archive", BenchmarkTest00305::new));
        registerResources(singleton("/projects/restore", BenchmarkTest00062::new));
        registerResources(singleton("/purchases/assign", BenchmarkTest00224::new));
        registerResources(singleton("/quotes/track", BenchmarkTest00493::new));
        registerResources(singleton("/ratings/pin", BenchmarkTest00134::new));
        registerResources(singleton("/receipts/hold", BenchmarkTest00518::new));
        registerResources(singleton("/registrations/list", BenchmarkTest00431::new));
        registerResources(singleton("/reviews/publish", BenchmarkTest00560::new));
        registerResources(singleton("/rewards/publish", BenchmarkTest00211::new));
        registerResources(singleton("/rosters/publish", BenchmarkTest00007::new));
        registerResources(singleton("/seasons/detail", BenchmarkTest00422::new));
        registerResources(singleton("/seasons/notify", BenchmarkTest00141::new));
        registerResources(singleton("/shifts/activate", BenchmarkTest00016::new));
        registerResources(singleton("/shifts/estimate", BenchmarkTest00140::new));
        registerResources(singleton("/shipments/merge", BenchmarkTest00330::new));
        registerResources(singleton("/shipments/rank", BenchmarkTest00236::new));
        registerResources(singleton("/subscriptions/track", BenchmarkTest00100::new));
        registerResources(singleton("/suppliers/transfer", BenchmarkTest00492::new));
        registerResources(singleton("/tasks/prioritize", BenchmarkTest00516::new));
        registerResources(singleton("/tasks/rate", BenchmarkTest00391::new));
        registerResources(singleton("/teams/price", BenchmarkTest00572::new));
        registerResources(singleton("/tenants/rate", BenchmarkTest00280::new));
        registerResources(singleton("/terms/show", BenchmarkTest00291::new));
        registerResources(singleton("/tickets/hold", BenchmarkTest00544::new));
        registerResources(singleton("/timesheets/assign", BenchmarkTest00125::new));
        registerResources(singleton("/timesheets/transfer", BenchmarkTest00385::new));
        registerResources(singleton("/tours/reconcile", BenchmarkTest00489::new));
        registerResources(singleton("/trainings/notify", BenchmarkTest00287::new));
        registerResources(singleton("/trainings/submit", BenchmarkTest00551::new));
        registerResources(singleton("/trainings/track", BenchmarkTest00354::new));
        registerResources(singleton("/transfers/unlock", BenchmarkTest00017::new));
        registerResources(singleton("/trips/merge", BenchmarkTest00034::new));
        registerResources(singleton("/vendors/duplicate", BenchmarkTest00226::new));
        registerResources(singleton("/vendors/tally", BenchmarkTest00035::new));
        registerResources(singleton("/venues/assign", BenchmarkTest00482::new));
        registerResources(singleton("/warehouses/reserve", BenchmarkTest00349::new));
        registerResources(singleton("/warranties/batch", BenchmarkTest00162::new));
        registerResources(singleton("/warranties/create", BenchmarkTest00157::new));
        registerResources(singleton("/warranties/price", BenchmarkTest00541::new));
        registerResources(singleton("/warranties/publish", BenchmarkTest00015::new));
        registerResources(singleton("/wishlists/summarize", BenchmarkTest00163::new));
        registerResources(singleton("/wishlists/track", BenchmarkTest00044::new));
        registerResources(singleton("/workorders/create", BenchmarkTest00268::new));
        registerResources(locator("/accounts/rank", () -> BenchmarkTest00446.class));
        registerResources(locator("/addresses/reassign", () -> BenchmarkTest00453.class));
        registerResources(locator("/agreements/reschedule", () -> BenchmarkTest00428.class));
        registerResources(locator("/allocations/lock", () -> BenchmarkTest00379.class));
        registerResources(locator("/allocations/notify", () -> BenchmarkTest00384.class));
        registerResources(locator("/allocations/reschedule", () -> BenchmarkTest00418.class));
        registerResources(locator("/assets/extend", () -> BenchmarkTest00196.class));
        registerResources(locator("/badges/settle", () -> BenchmarkTest00012.class));
        registerResources(locator("/badges/transfer", () -> BenchmarkTest00175.class));
        registerResources(locator("/bids/resume", () -> BenchmarkTest00043.class));
        registerResources(locator("/branches/reconcile", () -> BenchmarkTest00060.class));
        registerResources(locator("/campaigns/update", () -> BenchmarkTest00165.class));
        registerResources(locator("/carts/finalize", () -> BenchmarkTest00252.class));
        registerResources(locator("/carts/plan", () -> BenchmarkTest00369.class));
        registerResources(locator("/categories/suspend", () -> BenchmarkTest00473.class));
        registerResources(locator("/categories/unlock", () -> BenchmarkTest00087.class));
        registerResources(locator("/channels/estimate", () -> BenchmarkTest00538.class));
        registerResources(locator("/claims/rate", () -> BenchmarkTest00261.class));
        registerResources(locator("/contracts/unlock", () -> BenchmarkTest00566.class));
        registerResources(locator("/courses/finalize", () -> BenchmarkTest00443.class));
        registerResources(locator("/courses/summarize", () -> BenchmarkTest00108.class));
        registerResources(locator("/customers/estimate", () -> BenchmarkTest00010.class));
        registerResources(locator("/customers/settle", () -> BenchmarkTest00448.class));
        registerResources(locator("/customers/track", () -> BenchmarkTest00013.class));
        registerResources(locator("/deliveries/reconcile", () -> BenchmarkTest00467.class));
        registerResources(locator("/deliveries/reschedule", () -> BenchmarkTest00205.class));
        registerResources(locator("/deliveries/resume", () -> BenchmarkTest00383.class));
        registerResources(locator("/deliveries/update", () -> BenchmarkTest00240.class));
        registerResources(locator("/departments/assign", () -> BenchmarkTest00194.class));
        registerResources(locator("/discounts/list", () -> BenchmarkTest00222.class));
        registerResources(locator("/discounts/publish", () -> BenchmarkTest00359.class));
        registerResources(locator("/dispatches/batch", () -> BenchmarkTest00204.class));
        registerResources(locator("/dispatches/reserve", () -> BenchmarkTest00285.class));
        registerResources(locator("/expenses/reopen", () -> BenchmarkTest00352.class));
        registerResources(locator("/expenses/summarize", () -> BenchmarkTest00375.class));
        registerResources(locator("/facilities/estimate", () -> BenchmarkTest00405.class));
        registerResources(locator("/forecasts/restore", () -> BenchmarkTest00332.class));
        registerResources(locator("/guests/schedule", () -> BenchmarkTest00021.class));
        registerResources(locator("/installments/reassign", () -> BenchmarkTest00274.class));
        registerResources(locator("/invoices/create", () -> BenchmarkTest00382.class));
        registerResources(locator("/invoices/reschedule", () -> BenchmarkTest00536.class));
        registerResources(locator("/kits/restore", () -> BenchmarkTest00371.class));
        registerResources(locator("/kits/submit", () -> BenchmarkTest00135.class));
        registerResources(locator("/leads/split", () -> BenchmarkTest00568.class));
        registerResources(locator("/leases/estimate", () -> BenchmarkTest00273.class));
        registerResources(locator("/leases/prioritize", () -> BenchmarkTest00232.class));
        registerResources(locator("/listings/create", () -> BenchmarkTest00465.class));
        registerResources(locator("/loans/reschedule", () -> BenchmarkTest00068.class));
        registerResources(locator("/locations/suspend", () -> BenchmarkTest00555.class));
        registerResources(locator("/lots/schedule", () -> BenchmarkTest00440.class));
        registerResources(locator("/menus/publish", () -> BenchmarkTest00077.class));
        registerResources(locator("/menus/rate", () -> BenchmarkTest00121.class));
        registerResources(locator("/milestones/activate", () -> BenchmarkTest00468.class));
        registerResources(locator("/milestones/schedule", () -> BenchmarkTest00139.class));
        registerResources(locator("/orders/submit", () -> BenchmarkTest00281.class));
        registerResources(locator("/packages/schedule", () -> BenchmarkTest00251.class));
        registerResources(locator("/parcels/publish", () -> BenchmarkTest00174.class));
        registerResources(locator("/patients/pin", () -> BenchmarkTest00530.class));
        registerResources(locator("/payouts/notify", () -> BenchmarkTest00416.class));
        registerResources(locator("/plans/approve", () -> BenchmarkTest00546.class));
        registerResources(locator("/plans/finalize", () -> BenchmarkTest00421.class));
        registerResources(locator("/plans/merge", () -> BenchmarkTest00081.class));
        registerResources(locator("/plans/tally", () -> BenchmarkTest00347.class));
        registerResources(locator("/pledges/rank", () -> BenchmarkTest00148.class));
        registerResources(locator("/prescriptions/track", () -> BenchmarkTest00356.class));
        registerResources(locator("/prices/confirm", () -> BenchmarkTest00377.class));
        registerResources(locator("/prices/duplicate", () -> BenchmarkTest00494.class));
        registerResources(locator("/prices/schedule", () -> BenchmarkTest00505.class));
        registerResources(locator("/products/plan", () -> BenchmarkTest00462.class));
        registerResources(locator("/products/reconcile", () -> BenchmarkTest00218.class));
        registerResources(locator("/programs/notify", () -> BenchmarkTest00423.class));
        registerResources(locator("/promotions/plan", () -> BenchmarkTest00295.class));
        registerResources(locator("/proposals/publish", () -> BenchmarkTest00393.class));
        registerResources(locator("/proposals/schedule", () -> BenchmarkTest00242.class));
        registerResources(locator("/purchases/reschedule", () -> BenchmarkTest00576.class));
        registerResources(locator("/quotes/schedule", () -> BenchmarkTest00270.class));
        registerResources(locator("/ratings/merge", () -> BenchmarkTest00498.class));
        registerResources(locator("/ratings/prioritize", () -> BenchmarkTest00184.class));
        registerResources(locator("/receipts/unlock", () -> BenchmarkTest00144.class));
        registerResources(locator("/refunds/plan", () -> BenchmarkTest00200.class));
        registerResources(locator("/registrations/approve", () -> BenchmarkTest00527.class));
        registerResources(locator("/registrations/close", () -> BenchmarkTest00130.class));
        registerResources(locator("/registrations/submit", () -> BenchmarkTest00277.class));
        registerResources(locator("/reservations/extend", () -> BenchmarkTest00156.class));
        registerResources(locator("/reservations/list", () -> BenchmarkTest00367.class));
        registerResources(locator("/reviews/extend", () -> BenchmarkTest00461.class));
        registerResources(locator("/rewards/reconcile", () -> BenchmarkTest00002.class));
        registerResources(locator("/rosters/settle", () -> BenchmarkTest00006.class));
        registerResources(locator("/seasons/rate", () -> BenchmarkTest00228.class));
        registerResources(locator("/seasons/settle", () -> BenchmarkTest00123.class));
        registerResources(locator("/seasons/show", () -> BenchmarkTest00149.class));
        registerResources(locator("/segments/activate", () -> BenchmarkTest00147.class));
        registerResources(locator("/segments/update", () -> BenchmarkTest00469.class));
        registerResources(locator("/shifts/duplicate", () -> BenchmarkTest00361.class));
        registerResources(locator("/shifts/rate", () -> BenchmarkTest00514.class));
        registerResources(locator("/surveys/split", () -> BenchmarkTest00201.class));
        registerResources(locator("/tasks/reopen", () -> BenchmarkTest00397.class));
        registerResources(locator("/tenants/resume", () -> BenchmarkTest00316.class));
        registerResources(locator("/terms/reschedule", () -> BenchmarkTest00308.class));
        registerResources(locator("/terms/settle", () -> BenchmarkTest00306.class));
        registerResources(locator("/tickets/confirm", () -> BenchmarkTest00155.class));
        registerResources(locator("/tickets/schedule", () -> BenchmarkTest00563.class));
        registerResources(locator("/timesheets/hold", () -> BenchmarkTest00286.class));
        registerResources(locator("/timesheets/merge", () -> BenchmarkTest00088.class));
        registerResources(locator("/timesheets/notify", () -> BenchmarkTest00488.class));
        registerResources(locator("/tours/unlock", () -> BenchmarkTest00333.class));
        registerResources(locator("/transfers/duplicate", () -> BenchmarkTest00187.class));
        registerResources(locator("/transfers/list", () -> BenchmarkTest00107.class));
        registerResources(locator("/transfers/rate", () -> BenchmarkTest00014.class));
        registerResources(locator("/units/hold", () -> BenchmarkTest00543.class));
        registerResources(locator("/units/reconcile", () -> BenchmarkTest00199.class));
        registerResources(locator("/vehicles/price", () -> BenchmarkTest00569.class));
        registerResources(locator("/vendors/submit", () -> BenchmarkTest00158.class));
        registerResources(locator("/visits/cancel", () -> BenchmarkTest00402.class));
        registerResources(locator("/vouchers/schedule", () -> BenchmarkTest00237.class));
        registerResources(locator("/warehouses/lock", () -> BenchmarkTest00549.class));
        registerResources(locator("/wishlists/tally", () -> BenchmarkTest00255.class));
        registerResources(locator("/workorders/detail", () -> BenchmarkTest00562.class));
        mountAt("/addresses/detail", BenchmarkTest00414.class);
        mountAt("/allocations/review", BenchmarkTest00293.class);
        mountAt("/appointments/unlock", BenchmarkTest00206.class);
        mountAt("/assets/pause", BenchmarkTest00138.class);
        mountAt("/batches/transfer", BenchmarkTest00263.class);
        mountAt("/benefits/cancel", BenchmarkTest00212.class);
        mountAt("/branches/publish", BenchmarkTest00042.class);
        mountAt("/budgets/split", BenchmarkTest00564.class);
        mountAt("/budgets/track", BenchmarkTest00203.class);
        mountAt("/categories/approve", BenchmarkTest00170.class);
        mountAt("/categories/resume", BenchmarkTest00073.class);
        mountAt("/claims/reschedule", BenchmarkTest00239.class);
        mountAt("/contracts/schedule", BenchmarkTest00219.class);
        mountAt("/credits/merge", BenchmarkTest00072.class);
        mountAt("/departments/finalize", BenchmarkTest00177.class);
        mountAt("/devices/submit", BenchmarkTest00299.class);
        mountAt("/discounts/restore", BenchmarkTest00233.class);
        mountAt("/donations/schedule", BenchmarkTest00450.class);
        mountAt("/drivers/suspend", BenchmarkTest00269.class);
        mountAt("/estimates/detail", BenchmarkTest00511.class);
        mountAt("/events/estimate", BenchmarkTest00390.class);
        mountAt("/events/publish", BenchmarkTest00485.class);
        mountAt("/fleets/track", BenchmarkTest00429.class);
        mountAt("/forecasts/estimate", BenchmarkTest00040.class);
        mountAt("/guests/split", BenchmarkTest00191.class);
        mountAt("/installments/approve", BenchmarkTest00552.class);
        mountAt("/installments/rate", BenchmarkTest00434.class);
        mountAt("/itineraries/list", BenchmarkTest00509.class);
        mountAt("/kits/review", BenchmarkTest00094.class);
        mountAt("/lessons/extend", BenchmarkTest00340.class);
        mountAt("/listings/settle", BenchmarkTest00216.class);
        mountAt("/loans/reconcile", BenchmarkTest00312.class);
        mountAt("/locations/rate", BenchmarkTest00490.class);
        mountAt("/locations/reschedule", BenchmarkTest00460.class);
        mountAt("/locations/summarize", BenchmarkTest00097.class);
        mountAt("/milestones/approve", BenchmarkTest00545.class);
        mountAt("/milestones/summarize", BenchmarkTest00314.class);
        mountAt("/orders/approve", BenchmarkTest00297.class);
        mountAt("/orders/review", BenchmarkTest00234.class);
        mountAt("/parcels/reopen", BenchmarkTest00496.class);
        mountAt("/payments/split", BenchmarkTest00517.class);
        mountAt("/periods/close", BenchmarkTest00067.class);
        mountAt("/prices/reserve", BenchmarkTest00284.class);
        mountAt("/prices/summarize", BenchmarkTest00198.class);
        mountAt("/prices/suspend", BenchmarkTest00318.class);
        mountAt("/promotions/batch", BenchmarkTest00561.class);
        mountAt("/proposals/price", BenchmarkTest00368.class);
        mountAt("/proposals/reschedule", BenchmarkTest00126.class);
        mountAt("/proposals/summarize", BenchmarkTest00051.class);
        mountAt("/purchases/update", BenchmarkTest00231.class);
        mountAt("/quotes/detail", BenchmarkTest00484.class);
        mountAt("/quotes/reserve", BenchmarkTest00480.class);
        mountAt("/reservations/rank", BenchmarkTest00526.class);
        mountAt("/returns/price", BenchmarkTest00466.class);
        mountAt("/reviews/rate", BenchmarkTest00471.class);
        mountAt("/reviews/split", BenchmarkTest00512.class);
        mountAt("/rewards/summarize", BenchmarkTest00412.class);
        mountAt("/rosters/pin", BenchmarkTest00197.class);
        mountAt("/seasons/reassign", BenchmarkTest00079.class);
        mountAt("/segments/pause", BenchmarkTest00444.class);
        mountAt("/shipments/update", BenchmarkTest00186.class);
        mountAt("/stores/lock", BenchmarkTest00220.class);
        mountAt("/subscriptions/update", BenchmarkTest00150.class);
        mountAt("/suppliers/price", BenchmarkTest00105.class);
        mountAt("/surveys/reassign", BenchmarkTest00289.class);
        mountAt("/teams/schedule", BenchmarkTest00099.class);
        mountAt("/tenants/reopen", BenchmarkTest00415.class);
        mountAt("/tenants/schedule", BenchmarkTest00271.class);
        mountAt("/tickets/detail", BenchmarkTest00524.class);
        mountAt("/tickets/resume", BenchmarkTest00455.class);
        mountAt("/timesheets/duplicate", BenchmarkTest00009.class);
        mountAt("/trainings/activate", BenchmarkTest00103.class);
        mountAt("/trainings/close", BenchmarkTest00557.class);
        mountAt("/trips/publish", BenchmarkTest00409.class);
        mountAt("/units/detail", BenchmarkTest00525.class);
        mountAt("/units/submit", BenchmarkTest00179.class);
        mountAt("/vehicles/list", BenchmarkTest00136.class);
        mountAt("/vendors/archive", BenchmarkTest00573.class);
        mountAt("/vendors/detail", BenchmarkTest00521.class);
        mountAt("/venues/archive", BenchmarkTest00061.class);
        mountAt("/venues/split", BenchmarkTest00054.class);
        mountAt("/vouchers/batch", BenchmarkTest00146.class);
        mountAt("/wishlists/archive", BenchmarkTest00047.class);
        mountAt("/workorders/settle", BenchmarkTest00104.class);
        registerResources(Resource.builder(BenchmarkTest00355.class).path("/accounts/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00041.class).path("/accounts/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00052.class).path("/addresses/extend").build());
        registerResources(Resource.builder(BenchmarkTest00335.class).path("/agreements/create").build());
        registerResources(Resource.builder(BenchmarkTest00381.class).path("/agreements/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00419.class).path("/allocations/merge").build());
        registerResources(Resource.builder(BenchmarkTest00267.class).path("/assets/resume").build());
        registerResources(Resource.builder(BenchmarkTest00504.class).path("/bids/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00053.class).path("/bookings/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00424.class).path("/branches/show").build());
        registerResources(Resource.builder(BenchmarkTest00296.class).path("/budgets/notify").build());
        registerResources(Resource.builder(BenchmarkTest00442.class).path("/campaigns/lock").build());
        registerResources(Resource.builder(BenchmarkTest00321.class).path("/campaigns/rate").build());
        registerResources(Resource.builder(BenchmarkTest00478.class).path("/carts/batch").build());
        registerResources(Resource.builder(BenchmarkTest00486.class).path("/carts/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00311.class).path("/claims/archive").build());
        registerResources(Resource.builder(BenchmarkTest00055.class).path("/claims/price").build());
        registerResources(Resource.builder(BenchmarkTest00427.class).path("/claims/track").build());
        registerResources(Resource.builder(BenchmarkTest00331.class).path("/clinics/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00395.class).path("/collections/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00547.class).path("/collections/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00319.class).path("/contracts/plan").build());
        registerResources(Resource.builder(BenchmarkTest00145.class).path("/courses/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00120.class).path("/credits/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00457.class).path("/customers/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00507.class).path("/departments/create").build());
        registerResources(Resource.builder(BenchmarkTest00282.class).path("/departments/pin").build());
        registerResources(Resource.builder(BenchmarkTest00090.class).path("/deposits/split").build());
        registerResources(Resource.builder(BenchmarkTest00501.class).path("/devices/merge").build());
        registerResources(Resource.builder(BenchmarkTest00133.class).path("/devices/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00508.class).path("/discounts/lock").build());
        registerResources(Resource.builder(BenchmarkTest00127.class).path("/discounts/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00057.class).path("/drivers/rate").build());
        registerResources(Resource.builder(BenchmarkTest00024.class).path("/drivers/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00276.class).path("/enrollments/pin").build());
        registerResources(Resource.builder(BenchmarkTest00129.class).path("/enrollments/resume").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/enrollments/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00185.class).path("/estimates/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00559.class).path("/estimates/resume").build());
        registerResources(Resource.builder(BenchmarkTest00522.class).path("/events/assign").build());
        registerResources(Resource.builder(BenchmarkTest00398.class).path("/events/merge").build());
        registerResources(Resource.builder(BenchmarkTest00472.class).path("/expenses/pin").build());
        registerResources(Resource.builder(BenchmarkTest00022.class).path("/guests/assign").build());
        registerResources(Resource.builder(BenchmarkTest00128.class).path("/installments/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00235.class).path("/invoices/pause").build());
        registerResources(Resource.builder(BenchmarkTest00456.class).path("/itineraries/approve").build());
        registerResources(Resource.builder(BenchmarkTest00210.class).path("/jobs/hold").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/jobs/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00451.class).path("/kits/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00080.class).path("/leads/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00470.class).path("/leases/price").build());
        registerResources(Resource.builder(BenchmarkTest00571.class).path("/leases/settle").build());
        registerResources(Resource.builder(BenchmarkTest00298.class).path("/lessons/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00432.class).path("/lessons/rate").build());
        registerResources(Resource.builder(BenchmarkTest00436.class).path("/lessons/review").build());
        registerResources(Resource.builder(BenchmarkTest00119.class).path("/lessons/settle").build());
        registerResources(Resource.builder(BenchmarkTest00096.class).path("/loans/restore").build());
        registerResources(Resource.builder(BenchmarkTest00167.class).path("/locations/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00071.class).path("/memberships/approve").build());
        registerResources(Resource.builder(BenchmarkTest00567.class).path("/memberships/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00307.class).path("/parcels/extend").build());
        registerResources(Resource.builder(BenchmarkTest00570.class).path("/payments/list").build());
        registerResources(Resource.builder(BenchmarkTest00192.class).path("/payments/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00182.class).path("/pickups/create").build());
        registerResources(Resource.builder(BenchmarkTest00249.class).path("/pickups/hold").build());
        registerResources(Resource.builder(BenchmarkTest00487.class).path("/pickups/merge").build());
        registerResources(Resource.builder(BenchmarkTest00164.class).path("/plans/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00208.class).path("/portfolios/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00574.class).path("/products/price").build());
        registerResources(Resource.builder(BenchmarkTest00378.class).path("/projects/approve").build());
        registerResources(Resource.builder(BenchmarkTest00532.class).path("/projects/extend").build());
        registerResources(Resource.builder(BenchmarkTest00091.class).path("/projects/rank").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/promotions/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00452.class).path("/promotions/lock").build());
        registerResources(Resource.builder(BenchmarkTest00247.class).path("/proposals/close").build());
        registerResources(Resource.builder(BenchmarkTest00095.class).path("/purchases/close").build());
        registerResources(Resource.builder(BenchmarkTest00535.class).path("/quotes/tally").build());
        registerResources(Resource.builder(BenchmarkTest00257.class).path("/ratings/settle").build());
        registerResources(Resource.builder(BenchmarkTest00320.class).path("/receipts/create").build());
        registerResources(Resource.builder(BenchmarkTest00275.class).path("/refunds/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00215.class).path("/registrations/activate").build());
        registerResources(Resource.builder(BenchmarkTest00483.class).path("/registrations/hold").build());
        registerResources(Resource.builder(BenchmarkTest00065.class).path("/registrations/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00066.class).path("/registrations/show").build());
        registerResources(Resource.builder(BenchmarkTest00209.class).path("/registrations/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00153.class).path("/reservations/detail").build());
        registerResources(Resource.builder(BenchmarkTest00476.class).path("/reviews/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00004.class).path("/rewards/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00400.class).path("/rosters/pause").build());
        registerResources(Resource.builder(BenchmarkTest00248.class).path("/rosters/restore").build());
        registerResources(Resource.builder(BenchmarkTest00229.class).path("/seasons/update").build());
        registerResources(Resource.builder(BenchmarkTest00548.class).path("/segments/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00003.class).path("/shifts/close").build());
        registerResources(Resource.builder(BenchmarkTest00533.class).path("/suppliers/detail").build());
        registerResources(Resource.builder(BenchmarkTest00357.class).path("/surveys/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00529.class).path("/teams/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00531.class).path("/tenants/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00426.class).path("/tickets/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00515.class).path("/timesheets/split").build());
        registerResources(Resource.builder(BenchmarkTest00491.class).path("/tours/rate").build());
        registerResources(Resource.builder(BenchmarkTest00343.class).path("/tours/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00326.class).path("/trainings/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00502.class).path("/transfers/pause").build());
        registerResources(Resource.builder(BenchmarkTest00111.class).path("/transfers/price").build());
        registerResources(Resource.builder(BenchmarkTest00110.class).path("/units/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00045.class).path("/vehicles/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00520.class).path("/vehicles/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00387.class).path("/vendors/create").build());
        registerResources(Resource.builder(BenchmarkTest00086.class).path("/vendors/track").build());
        registerResources(Resource.builder(BenchmarkTest00266.class).path("/venues/create").build());
        registerResources(Resource.builder(BenchmarkTest00113.class).path("/visits/pin").build());
        registerResources(Resource.builder(BenchmarkTest00420.class).path("/vouchers/notify").build());
        registerResources(Resource.builder(BenchmarkTest00078.class).path("/warehouses/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00058.class).path("/warranties/list").build());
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
