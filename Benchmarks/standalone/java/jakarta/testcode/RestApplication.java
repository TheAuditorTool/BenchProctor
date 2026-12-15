import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00052.class,
        BenchmarkTest00071.class,
        BenchmarkTest00074.class,
        BenchmarkTest00079.class,
        BenchmarkTest00081.class,
        BenchmarkTest00085.class,
        BenchmarkTest00087.class,
        BenchmarkTest00109.class,
        BenchmarkTest00110.class,
        BenchmarkTest00113.class,
        BenchmarkTest00121.class,
        BenchmarkTest00124.class,
        BenchmarkTest00137.class,
        BenchmarkTest00139.class,
        BenchmarkTest00140.class,
        BenchmarkTest00151.class,
        BenchmarkTest00161.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00167.class,
        BenchmarkTest00168.class,
        BenchmarkTest00173.class,
        BenchmarkTest00177.class,
        BenchmarkTest00179.class,
        BenchmarkTest00183.class,
        BenchmarkTest00186.class,
        BenchmarkTest00188.class,
        BenchmarkTest00189.class,
        BenchmarkTest00193.class,
        BenchmarkTest00194.class,
        BenchmarkTest00195.class,
        BenchmarkTest00198.class,
        BenchmarkTest00200.class,
        BenchmarkTest00202.class,
        BenchmarkTest00205.class,
        BenchmarkTest00206.class,
        BenchmarkTest00207.class,
        BenchmarkTest00208.class,
        BenchmarkTest00211.class,
        BenchmarkTest00214.class,
        BenchmarkTest00217.class,
        BenchmarkTest00219.class,
        BenchmarkTest00220.class,
        BenchmarkTest00221.class,
        BenchmarkTest00228.class,
        BenchmarkTest00229.class,
        BenchmarkTest00230.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00247.class,
        BenchmarkTest00249.class,
        BenchmarkTest00250.class,
        BenchmarkTest00251.class,
        BenchmarkTest00254.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00260.class,
        BenchmarkTest00263.class,
        BenchmarkTest00265.class,
        BenchmarkTest00268.class,
        BenchmarkTest00271.class,
        BenchmarkTest00272.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00276.class,
        BenchmarkTest00278.class,
        BenchmarkTest00279.class,
        BenchmarkTest00282.class,
        BenchmarkTest00283.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00289.class,
        BenchmarkTest00292.class,
        BenchmarkTest00294.class,
        BenchmarkTest00296.class,
        BenchmarkTest00297.class,
        BenchmarkTest00298.class,
        BenchmarkTest00299.class,
        BenchmarkTest00300.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00308.class,
        BenchmarkTest00310.class,
        BenchmarkTest00311.class,
        BenchmarkTest00313.class,
        BenchmarkTest00316.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00333.class,
        BenchmarkTest00336.class,
        BenchmarkTest00337.class,
        BenchmarkTest00338.class,
        BenchmarkTest00339.class,
        BenchmarkTest00346.class,
        BenchmarkTest00352.class,
        BenchmarkTest00357.class,
        BenchmarkTest00358.class,
        BenchmarkTest00360.class,
        BenchmarkTest00372.class,
        BenchmarkTest00376.class,
        BenchmarkTest00379.class,
        BenchmarkTest00388.class,
        BenchmarkTest00390.class,
        BenchmarkTest00394.class,
        BenchmarkTest00396.class,
        BenchmarkTest00405.class,
        BenchmarkTest00406.class,
        BenchmarkTest00409.class,
        BenchmarkTest00412.class,
        BenchmarkTest00416.class,
        BenchmarkTest00417.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00424.class,
        BenchmarkTest00426.class,
        BenchmarkTest00430.class,
        BenchmarkTest00432.class,
        BenchmarkTest00440.class,
        BenchmarkTest00444.class,
        BenchmarkTest00446.class,
        BenchmarkTest00462.class,
        BenchmarkTest00469.class,
        BenchmarkTest00479.class,
        BenchmarkTest00480.class,
        BenchmarkTest00481.class,
        BenchmarkTest00483.class,
        BenchmarkTest00486.class,
        BenchmarkTest00494.class,
        BenchmarkTest00495.class,
        BenchmarkTest00497.class,
        BenchmarkTest00499.class,
        BenchmarkTest00503.class,
        BenchmarkTest00505.class,
        BenchmarkTest00510.class,
        BenchmarkTest00517.class,
        BenchmarkTest00527.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00004.class,
        BenchmarkTest00014.class,
        BenchmarkTest00015.class,
        BenchmarkTest00020.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00029.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00034.class,
        BenchmarkTest00036.class,
        BenchmarkTest00039.class,
        BenchmarkTest00040.class,
        BenchmarkTest00042.class,
        BenchmarkTest00043.class,
        BenchmarkTest00046.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00050.class,
        BenchmarkTest00051.class,
        BenchmarkTest00054.class,
        BenchmarkTest00055.class,
        BenchmarkTest00056.class,
        BenchmarkTest00057.class,
        BenchmarkTest00059.class,
        BenchmarkTest00061.class,
        BenchmarkTest00063.class,
        BenchmarkTest00065.class,
        BenchmarkTest00066.class,
        BenchmarkTest00067.class,
        BenchmarkTest00068.class,
        BenchmarkTest00069.class,
        BenchmarkTest00070.class,
        BenchmarkTest00072.class,
        BenchmarkTest00073.class,
        BenchmarkTest00075.class,
        BenchmarkTest00076.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00080.class,
        BenchmarkTest00082.class,
        BenchmarkTest00083.class,
        BenchmarkTest00084.class,
        BenchmarkTest00086.class,
        BenchmarkTest00088.class,
        BenchmarkTest00089.class,
        BenchmarkTest00090.class,
        BenchmarkTest00091.class,
        BenchmarkTest00092.class,
        BenchmarkTest00095.class,
        BenchmarkTest00096.class,
        BenchmarkTest00097.class,
        BenchmarkTest00098.class,
        BenchmarkTest00099.class,
        BenchmarkTest00100.class,
        BenchmarkTest00101.class,
        BenchmarkTest00102.class,
        BenchmarkTest00106.class,
        BenchmarkTest00107.class,
        BenchmarkTest00108.class,
        BenchmarkTest00111.class,
        BenchmarkTest00112.class,
        BenchmarkTest00114.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00119.class,
        BenchmarkTest00120.class,
        BenchmarkTest00122.class,
        BenchmarkTest00123.class,
        BenchmarkTest00125.class,
        BenchmarkTest00126.class,
        BenchmarkTest00127.class,
        BenchmarkTest00128.class,
        BenchmarkTest00129.class,
        BenchmarkTest00132.class,
        BenchmarkTest00133.class,
        BenchmarkTest00134.class,
        BenchmarkTest00135.class,
        BenchmarkTest00136.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00143.class,
        BenchmarkTest00144.class,
        BenchmarkTest00145.class,
        BenchmarkTest00146.class,
        BenchmarkTest00147.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00150.class,
        BenchmarkTest00152.class,
        BenchmarkTest00154.class,
        BenchmarkTest00155.class,
        BenchmarkTest00156.class,
        BenchmarkTest00159.class,
        BenchmarkTest00160.class,
        BenchmarkTest00162.class,
        BenchmarkTest00163.class,
        BenchmarkTest00166.class,
        BenchmarkTest00169.class,
        BenchmarkTest00170.class,
        BenchmarkTest00172.class,
        BenchmarkTest00174.class,
        BenchmarkTest00175.class,
        BenchmarkTest00176.class,
        BenchmarkTest00178.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00182.class,
        BenchmarkTest00184.class,
        BenchmarkTest00185.class,
        BenchmarkTest00187.class,
        BenchmarkTest00190.class,
        BenchmarkTest00191.class,
        BenchmarkTest00192.class,
        BenchmarkTest00196.class,
        BenchmarkTest00197.class,
        BenchmarkTest00199.class,
        BenchmarkTest00201.class,
        BenchmarkTest00203.class,
        BenchmarkTest00204.class,
        BenchmarkTest00209.class,
        BenchmarkTest00210.class,
        BenchmarkTest00212.class,
        BenchmarkTest00213.class,
        BenchmarkTest00215.class,
        BenchmarkTest00216.class,
        BenchmarkTest00222.class,
        BenchmarkTest00223.class,
        BenchmarkTest00224.class,
        BenchmarkTest00225.class,
        BenchmarkTest00227.class,
        BenchmarkTest00231.class,
        BenchmarkTest00232.class,
        BenchmarkTest00233.class,
        BenchmarkTest00234.class,
        BenchmarkTest00235.class,
        BenchmarkTest00238.class,
        BenchmarkTest00239.class,
        BenchmarkTest00240.class,
        BenchmarkTest00241.class,
        BenchmarkTest00242.class,
        BenchmarkTest00245.class,
        BenchmarkTest00246.class,
        BenchmarkTest00248.class,
        BenchmarkTest00253.class,
        BenchmarkTest00257.class,
        BenchmarkTest00258.class,
        BenchmarkTest00259.class,
        BenchmarkTest00261.class,
        BenchmarkTest00262.class,
        BenchmarkTest00264.class,
        BenchmarkTest00266.class,
        BenchmarkTest00267.class,
        BenchmarkTest00269.class,
        BenchmarkTest00270.class,
        BenchmarkTest00273.class,
        BenchmarkTest00277.class,
        BenchmarkTest00280.class,
        BenchmarkTest00281.class,
        BenchmarkTest00284.class,
        BenchmarkTest00287.class,
        BenchmarkTest00288.class,
        BenchmarkTest00290.class,
        BenchmarkTest00291.class,
        BenchmarkTest00293.class,
        BenchmarkTest00295.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00305.class,
        BenchmarkTest00306.class,
        BenchmarkTest00309.class,
        BenchmarkTest00312.class,
        BenchmarkTest00314.class,
        BenchmarkTest00315.class,
        BenchmarkTest00317.class,
        BenchmarkTest00319.class,
        BenchmarkTest00320.class,
        BenchmarkTest00322.class,
        BenchmarkTest00323.class,
        BenchmarkTest00327.class,
        BenchmarkTest00329.class,
        BenchmarkTest00330.class,
        BenchmarkTest00331.class,
        BenchmarkTest00332.class,
        BenchmarkTest00334.class,
        BenchmarkTest00335.class,
        BenchmarkTest00340.class,
        BenchmarkTest00341.class,
        BenchmarkTest00343.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00347.class,
        BenchmarkTest00348.class,
        BenchmarkTest00349.class,
        BenchmarkTest00350.class,
        BenchmarkTest00351.class,
        BenchmarkTest00353.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00361.class,
        BenchmarkTest00362.class,
        BenchmarkTest00363.class,
        BenchmarkTest00364.class,
        BenchmarkTest00365.class,
        BenchmarkTest00366.class,
        BenchmarkTest00368.class,
        BenchmarkTest00369.class,
        BenchmarkTest00370.class,
        BenchmarkTest00371.class,
        BenchmarkTest00375.class,
        BenchmarkTest00377.class,
        BenchmarkTest00378.class,
        BenchmarkTest00380.class,
        BenchmarkTest00381.class,
        BenchmarkTest00382.class,
        BenchmarkTest00384.class,
        BenchmarkTest00387.class,
        BenchmarkTest00389.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00393.class,
        BenchmarkTest00395.class,
        BenchmarkTest00397.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00401.class,
        BenchmarkTest00402.class,
        BenchmarkTest00403.class,
        BenchmarkTest00404.class,
        BenchmarkTest00407.class,
        BenchmarkTest00408.class,
        BenchmarkTest00410.class,
        BenchmarkTest00411.class,
        BenchmarkTest00413.class,
        BenchmarkTest00415.class,
        BenchmarkTest00419.class,
        BenchmarkTest00420.class,
        BenchmarkTest00421.class,
        BenchmarkTest00425.class,
        BenchmarkTest00427.class,
        BenchmarkTest00428.class,
        BenchmarkTest00429.class,
        BenchmarkTest00431.class,
        BenchmarkTest00433.class,
        BenchmarkTest00434.class,
        BenchmarkTest00435.class,
        BenchmarkTest00436.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00439.class,
        BenchmarkTest00441.class,
        BenchmarkTest00445.class,
        BenchmarkTest00447.class,
        BenchmarkTest00448.class,
        BenchmarkTest00449.class,
        BenchmarkTest00450.class,
        BenchmarkTest00451.class,
        BenchmarkTest00453.class,
        BenchmarkTest00454.class,
        BenchmarkTest00455.class,
        BenchmarkTest00456.class,
        BenchmarkTest00457.class,
        BenchmarkTest00458.class,
        BenchmarkTest00459.class,
        BenchmarkTest00460.class,
        BenchmarkTest00461.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00466.class,
        BenchmarkTest00468.class,
        BenchmarkTest00470.class,
        BenchmarkTest00471.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00474.class,
        BenchmarkTest00475.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00482.class,
        BenchmarkTest00484.class,
        BenchmarkTest00485.class,
        BenchmarkTest00487.class,
        BenchmarkTest00489.class,
        BenchmarkTest00490.class,
        BenchmarkTest00493.class,
        BenchmarkTest00496.class,
        BenchmarkTest00498.class,
        BenchmarkTest00500.class,
        BenchmarkTest00501.class,
        BenchmarkTest00502.class,
        BenchmarkTest00508.class,
        BenchmarkTest00511.class,
        BenchmarkTest00513.class,
        BenchmarkTest00515.class,
        BenchmarkTest00516.class,
        BenchmarkTest00518.class,
        BenchmarkTest00519.class,
        BenchmarkTest00520.class,
        BenchmarkTest00522.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00525.class,
        BenchmarkTest00526.class,
        BenchmarkTest00528.class,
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
        registerResources(singleton("/accounts/tally", BenchmarkTest00473::new));
        registerResources(singleton("/articles/create", BenchmarkTest00315::new));
        registerResources(singleton("/benefits/create", BenchmarkTest00241::new));
        registerResources(singleton("/bids/prioritize", BenchmarkTest00366::new));
        registerResources(singleton("/budgets/finalize", BenchmarkTest00262::new));
        registerResources(singleton("/carriers/rank", BenchmarkTest00213::new));
        registerResources(singleton("/carriers/unlock", BenchmarkTest00378::new));
        registerResources(singleton("/carts/approve", BenchmarkTest00210::new));
        registerResources(singleton("/categories/reschedule", BenchmarkTest00022::new));
        registerResources(singleton("/channels/hold", BenchmarkTest00146::new));
        registerResources(singleton("/channels/split", BenchmarkTest00284::new));
        registerResources(singleton("/channels/unlock", BenchmarkTest00069::new));
        registerResources(singleton("/claims/reassign", BenchmarkTest00356::new));
        registerResources(singleton("/clinics/prioritize", BenchmarkTest00258::new));
        registerResources(singleton("/collections/close", BenchmarkTest00190::new));
        registerResources(singleton("/contacts/extend", BenchmarkTest00397::new));
        registerResources(singleton("/coupons/review", BenchmarkTest00464::new));
        registerResources(singleton("/credits/publish", BenchmarkTest00458::new));
        registerResources(singleton("/customers/activate", BenchmarkTest00077::new));
        registerResources(singleton("/customers/plan", BenchmarkTest00169::new));
        registerResources(singleton("/departments/duplicate", BenchmarkTest00238::new));
        registerResources(singleton("/devices/assign", BenchmarkTest00273::new));
        registerResources(singleton("/devices/split", BenchmarkTest00434::new));
        registerResources(singleton("/devices/unlock", BenchmarkTest00232::new));
        registerResources(singleton("/discounts/lock", BenchmarkTest00191::new));
        registerResources(singleton("/dispatches/plan", BenchmarkTest00322::new));
        registerResources(singleton("/dispatches/suspend", BenchmarkTest00320::new));
        registerResources(singleton("/drivers/hold", BenchmarkTest00266::new));
        registerResources(singleton("/enrollments/archive", BenchmarkTest00382::new));
        registerResources(singleton("/enrollments/close", BenchmarkTest00433::new));
        registerResources(singleton("/enrollments/merge", BenchmarkTest00107::new));
        registerResources(singleton("/enrollments/price", BenchmarkTest00312::new));
        registerResources(singleton("/estimates/reopen", BenchmarkTest00450::new));
        registerResources(singleton("/estimates/restore", BenchmarkTest00212::new));
        registerResources(singleton("/events/price", BenchmarkTest00227::new));
        registerResources(singleton("/expenses/update", BenchmarkTest00331::new));
        registerResources(singleton("/facilities/reschedule", BenchmarkTest00411::new));
        registerResources(singleton("/fleets/prioritize", BenchmarkTest00377::new));
        registerResources(singleton("/forecasts/plan", BenchmarkTest00425::new));
        registerResources(singleton("/fulfillments/duplicate", BenchmarkTest00143::new));
        registerResources(singleton("/fulfillments/resume", BenchmarkTest00178::new));
        registerResources(singleton("/grants/reassign", BenchmarkTest00155::new));
        registerResources(singleton("/guests/close", BenchmarkTest00445::new));
        registerResources(singleton("/installments/submit", BenchmarkTest00277::new));
        registerResources(singleton("/invoices/close", BenchmarkTest00184::new));
        registerResources(singleton("/invoices/price", BenchmarkTest00323::new));
        registerResources(singleton("/invoices/reopen", BenchmarkTest00142::new));
        registerResources(singleton("/invoices/suspend", BenchmarkTest00471::new));
        registerResources(singleton("/itineraries/reconcile", BenchmarkTest00091::new));
        registerResources(singleton("/jobs/list", BenchmarkTest00345::new));
        registerResources(singleton("/leads/lock", BenchmarkTest00519::new));
        registerResources(singleton("/leases/estimate", BenchmarkTest00014::new));
        registerResources(singleton("/leases/reconcile", BenchmarkTest00364::new));
        registerResources(singleton("/leases/restore", BenchmarkTest00141::new));
        registerResources(singleton("/listings/update", BenchmarkTest00089::new));
        registerResources(singleton("/locations/close", BenchmarkTest00515::new));
        registerResources(singleton("/memberships/duplicate", BenchmarkTest00201::new));
        registerResources(singleton("/memberships/prioritize", BenchmarkTest00182::new));
        registerResources(singleton("/packages/close", BenchmarkTest00516::new));
        registerResources(singleton("/patients/lock", BenchmarkTest00070::new));
        registerResources(singleton("/patients/transfer", BenchmarkTest00508::new));
        registerResources(singleton("/payments/finalize", BenchmarkTest00437::new));
        registerResources(singleton("/payments/list", BenchmarkTest00101::new));
        registerResources(singleton("/payouts/transfer", BenchmarkTest00456::new));
        registerResources(singleton("/periods/detail", BenchmarkTest00369::new));
        registerResources(singleton("/plans/assign", BenchmarkTest00392::new));
        registerResources(singleton("/pledges/create", BenchmarkTest00098::new));
        registerResources(singleton("/positions/transfer", BenchmarkTest00329::new));
        registerResources(singleton("/prescriptions/archive", BenchmarkTest00305::new));
        registerResources(singleton("/prices/duplicate", BenchmarkTest00246::new));
        registerResources(singleton("/prices/submit", BenchmarkTest00234::new));
        registerResources(singleton("/products/notify", BenchmarkTest00361::new));
        registerResources(singleton("/programs/approve", BenchmarkTest00518::new));
        registerResources(singleton("/programs/detail", BenchmarkTest00393::new));
        registerResources(singleton("/programs/split", BenchmarkTest00477::new));
        registerResources(singleton("/programs/summarize", BenchmarkTest00522::new));
        registerResources(singleton("/projects/confirm", BenchmarkTest00235::new));
        registerResources(singleton("/projects/merge", BenchmarkTest00335::new));
        registerResources(singleton("/projects/update", BenchmarkTest00387::new));
        registerResources(singleton("/promotions/publish", BenchmarkTest00253::new));
        registerResources(singleton("/quotes/create", BenchmarkTest00203::new));
        registerResources(singleton("/quotes/update", BenchmarkTest00123::new));
        registerResources(singleton("/receipts/plan", BenchmarkTest00270::new));
        registerResources(singleton("/receipts/track", BenchmarkTest00163::new));
        registerResources(singleton("/registrations/pin", BenchmarkTest00257::new));
        registerResources(singleton("/rewards/rank", BenchmarkTest00451::new));
        registerResources(singleton("/rewards/resume", BenchmarkTest00269::new));
        registerResources(singleton("/rosters/split", BenchmarkTest00448::new));
        registerResources(singleton("/seasons/duplicate", BenchmarkTest00470::new));
        registerResources(singleton("/shifts/track", BenchmarkTest00175::new));
        registerResources(singleton("/shipments/reopen", BenchmarkTest00127::new));
        registerResources(singleton("/stores/cancel", BenchmarkTest00287::new));
        registerResources(singleton("/suppliers/reopen", BenchmarkTest00280::new));
        registerResources(singleton("/suppliers/reserve", BenchmarkTest00490::new));
        registerResources(singleton("/suppliers/summarize", BenchmarkTest00476::new));
        registerResources(singleton("/tasks/reconcile", BenchmarkTest00332::new));
        registerResources(singleton("/terms/finalize", BenchmarkTest00454::new));
        registerResources(singleton("/terms/price", BenchmarkTest00248::new));
        registerResources(singleton("/tickets/plan", BenchmarkTest00154::new));
        registerResources(singleton("/tickets/suspend", BenchmarkTest00459::new));
        registerResources(singleton("/timesheets/activate", BenchmarkTest00525::new));
        registerResources(singleton("/tours/close", BenchmarkTest00478::new));
        registerResources(singleton("/tours/pin", BenchmarkTest00403::new));
        registerResources(singleton("/tours/rank", BenchmarkTest00408::new));
        registerResources(singleton("/tours/review", BenchmarkTest00135::new));
        registerResources(singleton("/transfers/cancel", BenchmarkTest00240::new));
        registerResources(singleton("/trips/plan", BenchmarkTest00439::new));
        registerResources(singleton("/units/approve", BenchmarkTest00147::new));
        registerResources(singleton("/vehicles/schedule", BenchmarkTest00370::new));
        registerResources(singleton("/venues/pin", BenchmarkTest00447::new));
        registerResources(singleton("/vouchers/create", BenchmarkTest00347::new));
        registerResources(singleton("/vouchers/reassign", BenchmarkTest00293::new));
        registerResources(singleton("/warranties/activate", BenchmarkTest00428::new));
        registerResources(singleton("/wishlists/confirm", BenchmarkTest00122::new));
        registerResources(singleton("/wishlists/estimate", BenchmarkTest00420::new));
        registerResources(singleton("/workorders/detail", BenchmarkTest00076::new));
        registerResources(locator("/accounts/archive", () -> BenchmarkTest00111.class));
        registerResources(locator("/accounts/prioritize", () -> BenchmarkTest00086.class));
        registerResources(locator("/accounts/restore", () -> BenchmarkTest00381.class));
        registerResources(locator("/accounts/show", () -> BenchmarkTest00489.class));
        registerResources(locator("/addresses/estimate", () -> BenchmarkTest00281.class));
        registerResources(locator("/agreements/approve", () -> BenchmarkTest00421.class));
        registerResources(locator("/agreements/publish", () -> BenchmarkTest00399.class));
        registerResources(locator("/allocations/approve", () -> BenchmarkTest00092.class));
        registerResources(locator("/allocations/merge", () -> BenchmarkTest00410.class));
        registerResources(locator("/appointments/reopen", () -> BenchmarkTest00144.class));
        registerResources(locator("/articles/confirm", () -> BenchmarkTest00080.class));
        registerResources(locator("/articles/list", () -> BenchmarkTest00197.class));
        registerResources(locator("/articles/lock", () -> BenchmarkTest00341.class));
        registerResources(locator("/balances/reassign", () -> BenchmarkTest00145.class));
        registerResources(locator("/batches/approve", () -> BenchmarkTest00391.class));
        registerResources(locator("/batches/merge", () -> BenchmarkTest00099.class));
        registerResources(locator("/batches/reschedule", () -> BenchmarkTest00181.class));
        registerResources(locator("/benefits/pause", () -> BenchmarkTest00073.class));
        registerResources(locator("/bids/estimate", () -> BenchmarkTest00404.class));
        registerResources(locator("/bids/hold", () -> BenchmarkTest00043.class));
        registerResources(locator("/bookings/publish", () -> BenchmarkTest00239.class));
        registerResources(locator("/branches/estimate", () -> BenchmarkTest00524.class));
        registerResources(locator("/carriers/lock", () -> BenchmarkTest00224.class));
        registerResources(locator("/carts/archive", () -> BenchmarkTest00261.class));
        registerResources(locator("/categories/activate", () -> BenchmarkTest00245.class));
        registerResources(locator("/channels/pin", () -> BenchmarkTest00453.class));
        registerResources(locator("/channels/review", () -> BenchmarkTest00363.class));
        registerResources(locator("/claims/close", () -> BenchmarkTest00185.class));
        registerResources(locator("/claims/prioritize", () -> BenchmarkTest00114.class));
        registerResources(locator("/collections/update", () -> BenchmarkTest00302.class));
        registerResources(locator("/contracts/create", () -> BenchmarkTest00192.class));
        registerResources(locator("/courses/list", () -> BenchmarkTest00389.class));
        registerResources(locator("/credits/reserve", () -> BenchmarkTest00319.class));
        registerResources(locator("/customers/finalize", () -> BenchmarkTest00327.class));
        registerResources(locator("/deliveries/reserve", () -> BenchmarkTest00120.class));
        registerResources(locator("/deposits/reconcile", () -> BenchmarkTest00344.class));
        registerResources(locator("/deposits/tally", () -> BenchmarkTest00196.class));
        registerResources(locator("/devices/notify", () -> BenchmarkTest00216.class));
        registerResources(locator("/devices/update", () -> BenchmarkTest00159.class));
        registerResources(locator("/discounts/split", () -> BenchmarkTest00520.class));
        registerResources(locator("/drivers/merge", () -> BenchmarkTest00156.class));
        registerResources(locator("/drivers/suspend", () -> BenchmarkTest00415.class));
        registerResources(locator("/enrollments/pin", () -> BenchmarkTest00375.class));
        registerResources(locator("/forecasts/detail", () -> BenchmarkTest00475.class));
        registerResources(locator("/guests/merge", () -> BenchmarkTest00215.class));
        registerResources(locator("/inspections/reassign", () -> BenchmarkTest00199.class));
        registerResources(locator("/installments/approve", () -> BenchmarkTest00288.class));
        registerResources(locator("/jobs/cancel", () -> BenchmarkTest00463.class));
        registerResources(locator("/kits/pause", () -> BenchmarkTest00149.class));
        registerResources(locator("/leads/hold", () -> BenchmarkTest00330.class));
        registerResources(locator("/leases/cancel", () -> BenchmarkTest00072.class));
        registerResources(locator("/leases/show", () -> BenchmarkTest00482.class));
        registerResources(locator("/listings/prioritize", () -> BenchmarkTest00291.class));
        registerResources(locator("/listings/submit", () -> BenchmarkTest00051.class));
        registerResources(locator("/loans/finalize", () -> BenchmarkTest00264.class));
        registerResources(locator("/loans/tally", () -> BenchmarkTest00152.class));
        registerResources(locator("/locations/reconcile", () -> BenchmarkTest00106.class));
        registerResources(locator("/memberships/activate", () -> BenchmarkTest00242.class));
        registerResources(locator("/memberships/archive", () -> BenchmarkTest00222.class));
        registerResources(locator("/memberships/track", () -> BenchmarkTest00301.class));
        registerResources(locator("/milestones/confirm", () -> BenchmarkTest00435.class));
        registerResources(locator("/milestones/merge", () -> BenchmarkTest00066.class));
        registerResources(locator("/milestones/plan", () -> BenchmarkTest00231.class));
        registerResources(locator("/orders/cancel", () -> BenchmarkTest00162.class));
        registerResources(locator("/packages/publish", () -> BenchmarkTest00065.class));
        registerResources(locator("/parcels/finalize", () -> BenchmarkTest00075.class));
        registerResources(locator("/parcels/rate", () -> BenchmarkTest00306.class));
        registerResources(locator("/periods/activate", () -> BenchmarkTest00267.class));
        registerResources(locator("/periods/reconcile", () -> BenchmarkTest00371.class));
        registerResources(locator("/periods/resume", () -> BenchmarkTest00097.class));
        registerResources(locator("/pickups/summarize", () -> BenchmarkTest00502.class));
        registerResources(locator("/plans/plan", () -> BenchmarkTest00349.class));
        registerResources(locator("/pledges/lock", () -> BenchmarkTest00225.class));
        registerResources(locator("/portfolios/confirm", () -> BenchmarkTest00461.class));
        registerResources(locator("/portfolios/pause", () -> BenchmarkTest00407.class));
        registerResources(locator("/positions/archive", () -> BenchmarkTest00048.class));
        registerResources(locator("/prescriptions/extend", () -> BenchmarkTest00015.class));
        registerResources(locator("/programs/extend", () -> BenchmarkTest00350.class));
        registerResources(locator("/projects/assign", () -> BenchmarkTest00487.class));
        registerResources(locator("/promotions/approve", () -> BenchmarkTest00088.class));
        registerResources(locator("/promotions/reopen", () -> BenchmarkTest00034.class));
        registerResources(locator("/proposals/merge", () -> BenchmarkTest00485.class));
        registerResources(locator("/purchases/close", () -> BenchmarkTest00042.class));
        registerResources(locator("/purchases/reassign", () -> BenchmarkTest00468.class));
        registerResources(locator("/quotes/activate", () -> BenchmarkTest00063.class));
        registerResources(locator("/ratings/assign", () -> BenchmarkTest00102.class));
        registerResources(locator("/ratings/finalize", () -> BenchmarkTest00187.class));
        registerResources(locator("/ratings/resume", () -> BenchmarkTest00233.class));
        registerResources(locator("/receipts/hold", () -> BenchmarkTest00314.class));
        registerResources(locator("/refunds/resume", () -> BenchmarkTest00368.class));
        registerResources(locator("/registrations/batch", () -> BenchmarkTest00176.class));
        registerResources(locator("/rentals/duplicate", () -> BenchmarkTest00402.class));
        registerResources(locator("/reservations/submit", () -> BenchmarkTest00457.class));
        registerResources(locator("/returns/transfer", () -> BenchmarkTest00501.class));
        registerResources(locator("/reviews/approve", () -> BenchmarkTest00436.class));
        registerResources(locator("/tasks/batch", () -> BenchmarkTest00498.class));
        registerResources(locator("/tasks/submit", () -> BenchmarkTest00474.class));
        registerResources(locator("/teams/pause", () -> BenchmarkTest00500.class));
        registerResources(locator("/tenants/update", () -> BenchmarkTest00365.class));
        registerResources(locator("/terms/estimate", () -> BenchmarkTest00078.class));
        registerResources(locator("/tickets/transfer", () -> BenchmarkTest00160.class));
        registerResources(locator("/timesheets/confirm", () -> BenchmarkTest00128.class));
        registerResources(locator("/tours/detail", () -> BenchmarkTest00523.class));
        registerResources(locator("/trainings/cancel", () -> BenchmarkTest00438.class));
        registerResources(locator("/trainings/reschedule", () -> BenchmarkTest00353.class));
        registerResources(locator("/trainings/tally", () -> BenchmarkTest00419.class));
        registerResources(locator("/trainings/transfer", () -> BenchmarkTest00493.class));
        registerResources(locator("/trips/detail", () -> BenchmarkTest00309.class));
        registerResources(locator("/units/schedule", () -> BenchmarkTest00441.class));
        registerResources(locator("/vendors/close", () -> BenchmarkTest00455.class));
        registerResources(locator("/vouchers/show", () -> BenchmarkTest00526.class));
        registerResources(locator("/warehouses/assign", () -> BenchmarkTest00174.class));
        registerResources(locator("/warranties/summarize", () -> BenchmarkTest00290.class));
        registerResources(locator("/workorders/activate", () -> BenchmarkTest00166.class));
        mountAt("/accounts/reconcile", BenchmarkTest00030.class);
        mountAt("/addresses/review", BenchmarkTest00019.class);
        mountAt("/agreements/update", BenchmarkTest00027.class);
        mountAt("/allocations/reopen", BenchmarkTest00009.class);
        mountAt("/allocations/restore", BenchmarkTest00506.class);
        mountAt("/appointments/finalize", BenchmarkTest00016.class);
        mountAt("/assets/rank", BenchmarkTest00367.class);
        mountAt("/batches/close", BenchmarkTest00171.class);
        mountAt("/benefits/lock", BenchmarkTest00002.class);
        mountAt("/budgets/create", BenchmarkTest00060.class);
        mountAt("/budgets/hold", BenchmarkTest00025.class);
        mountAt("/campaigns/price", BenchmarkTest00398.class);
        mountAt("/campaigns/tally", BenchmarkTest00492.class);
        mountAt("/carriers/settle", BenchmarkTest00491.class);
        mountAt("/categories/resume", BenchmarkTest00504.class);
        mountAt("/channels/finalize", BenchmarkTest00418.class);
        mountAt("/channels/rate", BenchmarkTest00041.class);
        mountAt("/collections/publish", BenchmarkTest00342.class);
        mountAt("/contacts/transfer", BenchmarkTest00383.class);
        mountAt("/contracts/batch", BenchmarkTest00010.class);
        mountAt("/contracts/reassign", BenchmarkTest00026.class);
        mountAt("/coupons/lock", BenchmarkTest00218.class);
        mountAt("/coupons/restore", BenchmarkTest00013.class);
        mountAt("/courses/reassign", BenchmarkTest00130.class);
        mountAt("/credits/review", BenchmarkTest00044.class);
        mountAt("/departments/reschedule", BenchmarkTest00252.class);
        mountAt("/deposits/price", BenchmarkTest00093.class);
        mountAt("/deposits/unlock", BenchmarkTest00035.class);
        mountAt("/dispatches/notify", BenchmarkTest00374.class);
        mountAt("/donations/lock", BenchmarkTest00064.class);
        mountAt("/donations/notify", BenchmarkTest00018.class);
        mountAt("/drivers/split", BenchmarkTest00001.class);
        mountAt("/enrollments/unlock", BenchmarkTest00024.class);
        mountAt("/expenses/confirm", BenchmarkTest00443.class);
        mountAt("/fleets/restore", BenchmarkTest00452.class);
        mountAt("/fleets/tally", BenchmarkTest00326.class);
        mountAt("/forecasts/reassign", BenchmarkTest00011.class);
        mountAt("/guests/assign", BenchmarkTest00012.class);
        mountAt("/inspections/lock", BenchmarkTest00359.class);
        mountAt("/installments/confirm", BenchmarkTest00467.class);
        mountAt("/installments/hold", BenchmarkTest00138.class);
        mountAt("/jobs/unlock", BenchmarkTest00509.class);
        mountAt("/leases/reassign", BenchmarkTest00017.class);
        mountAt("/lessons/rate", BenchmarkTest00488.class);
        mountAt("/lessons/reserve", BenchmarkTest00062.class);
        mountAt("/lots/detail", BenchmarkTest00321.class);
        mountAt("/packages/approve", BenchmarkTest00005.class);
        mountAt("/packages/list", BenchmarkTest00047.class);
        mountAt("/patients/approve", BenchmarkTest00038.class);
        mountAt("/payouts/submit", BenchmarkTest00033.class);
        mountAt("/pickups/hold", BenchmarkTest00103.class);
        mountAt("/plans/submit", BenchmarkTest00153.class);
        mountAt("/positions/create", BenchmarkTest00131.class);
        mountAt("/prescriptions/approve", BenchmarkTest00442.class);
        mountAt("/prescriptions/list", BenchmarkTest00157.class);
        mountAt("/prescriptions/prioritize", BenchmarkTest00318.class);
        mountAt("/prices/reconcile", BenchmarkTest00007.class);
        mountAt("/prices/split", BenchmarkTest00521.class);
        mountAt("/products/batch", BenchmarkTest00386.class);
        mountAt("/projects/suspend", BenchmarkTest00414.class);
        mountAt("/proposals/create", BenchmarkTest00158.class);
        mountAt("/purchases/extend", BenchmarkTest00006.class);
        mountAt("/rentals/notify", BenchmarkTest00118.class);
        mountAt("/returns/close", BenchmarkTest00512.class);
        mountAt("/reviews/activate", BenchmarkTest00354.class);
        mountAt("/rewards/review", BenchmarkTest00328.class);
        mountAt("/seasons/detail", BenchmarkTest00514.class);
        mountAt("/seasons/hold", BenchmarkTest00003.class);
        mountAt("/seasons/notify", BenchmarkTest00037.class);
        mountAt("/shifts/schedule", BenchmarkTest00373.class);
        mountAt("/shipments/close", BenchmarkTest00094.class);
        mountAt("/shipments/price", BenchmarkTest00385.class);
        mountAt("/stores/list", BenchmarkTest00023.class);
        mountAt("/stores/prioritize", BenchmarkTest00058.class);
        mountAt("/surveys/reconcile", BenchmarkTest00465.class);
        mountAt("/tours/pause", BenchmarkTest00045.class);
        mountAt("/transfers/reserve", BenchmarkTest00008.class);
        mountAt("/trips/finalize", BenchmarkTest00053.class);
        mountAt("/trips/reserve", BenchmarkTest00307.class);
        mountAt("/vendors/prioritize", BenchmarkTest00105.class);
        mountAt("/venues/unlock", BenchmarkTest00226.class);
        mountAt("/visits/prioritize", BenchmarkTest00507.class);
        mountAt("/vouchers/review", BenchmarkTest00104.class);
        mountAt("/warehouses/create", BenchmarkTest00028.class);
        registerResources(Resource.builder(BenchmarkTest00004.class).path("/accounts/track").build());
        registerResources(Resource.builder(BenchmarkTest00059.class).path("/addresses/notify").build());
        registerResources(Resource.builder(BenchmarkTest00049.class).path("/allocations/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00129.class).path("/allocations/plan").build());
        registerResources(Resource.builder(BenchmarkTest00472.class).path("/allocations/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00429.class).path("/bids/activate").build());
        registerResources(Resource.builder(BenchmarkTest00528.class).path("/bids/merge").build());
        registerResources(Resource.builder(BenchmarkTest00084.class).path("/branches/list").build());
        registerResources(Resource.builder(BenchmarkTest00380.class).path("/budgets/activate").build());
        registerResources(Resource.builder(BenchmarkTest00148.class).path("/campaigns/extend").build());
        registerResources(Resource.builder(BenchmarkTest00413.class).path("/campaigns/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00119.class).path("/carriers/approve").build());
        registerResources(Resource.builder(BenchmarkTest00204.class).path("/carriers/close").build());
        registerResources(Resource.builder(BenchmarkTest00032.class).path("/carts/assign").build());
        registerResources(Resource.builder(BenchmarkTest00355.class).path("/carts/show").build());
        registerResources(Resource.builder(BenchmarkTest00116.class).path("/carts/tally").build());
        registerResources(Resource.builder(BenchmarkTest00511.class).path("/channels/restore").build());
        registerResources(Resource.builder(BenchmarkTest00054.class).path("/contracts/merge").build());
        registerResources(Resource.builder(BenchmarkTest00057.class).path("/courses/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00449.class).path("/credits/tally").build());
        registerResources(Resource.builder(BenchmarkTest00384.class).path("/customers/resume").build());
        registerResources(Resource.builder(BenchmarkTest00484.class).path("/departments/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00046.class).path("/discounts/submit").build());
        registerResources(Resource.builder(BenchmarkTest00496.class).path("/donations/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00209.class).path("/expenses/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00040.class).path("/facilities/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00400.class).path("/grants/pin").build());
        registerResources(Resource.builder(BenchmarkTest00340.class).path("/grants/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00090.class).path("/inspections/show").build());
        registerResources(Resource.builder(BenchmarkTest00460.class).path("/jobs/plan").build());
        registerResources(Resource.builder(BenchmarkTest00401.class).path("/leads/extend").build());
        registerResources(Resource.builder(BenchmarkTest00126.class).path("/leads/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00100.class).path("/leads/review").build());
        registerResources(Resource.builder(BenchmarkTest00021.class).path("/leads/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00020.class).path("/leases/tally").build());
        registerResources(Resource.builder(BenchmarkTest00108.class).path("/listings/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00132.class).path("/listings/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00083.class).path("/loans/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00172.class).path("/loans/list").build());
        registerResources(Resource.builder(BenchmarkTest00067.class).path("/lots/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00112.class).path("/lots/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00395.class).path("/menus/review").build());
        registerResources(Resource.builder(BenchmarkTest00055.class).path("/orders/lock").build());
        registerResources(Resource.builder(BenchmarkTest00133.class).path("/packages/show").build());
        registerResources(Resource.builder(BenchmarkTest00050.class).path("/parcels/hold").build());
        registerResources(Resource.builder(BenchmarkTest00317.class).path("/patients/publish").build());
        registerResources(Resource.builder(BenchmarkTest00061.class).path("/patients/update").build());
        registerResources(Resource.builder(BenchmarkTest00039.class).path("/payments/create").build());
        registerResources(Resource.builder(BenchmarkTest00125.class).path("/pledges/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00082.class).path("/pledges/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00150.class).path("/positions/extend").build());
        registerResources(Resource.builder(BenchmarkTest00343.class).path("/prescriptions/price").build());
        registerResources(Resource.builder(BenchmarkTest00513.class).path("/prescriptions/track").build());
        registerResources(Resource.builder(BenchmarkTest00036.class).path("/products/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00056.class).path("/products/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00466.class).path("/promotions/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00223.class).path("/promotions/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00348.class).path("/proposals/publish").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/refunds/split").build());
        registerResources(Resource.builder(BenchmarkTest00259.class).path("/rentals/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00431.class).path("/reservations/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00136.class).path("/reviews/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00117.class).path("/rewards/archive").build());
        registerResources(Resource.builder(BenchmarkTest00068.class).path("/rewards/create").build());
        registerResources(Resource.builder(BenchmarkTest00096.class).path("/shifts/create").build());
        registerResources(Resource.builder(BenchmarkTest00427.class).path("/stores/extend").build());
        registerResources(Resource.builder(BenchmarkTest00170.class).path("/suppliers/lock").build());
        registerResources(Resource.builder(BenchmarkTest00351.class).path("/surveys/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00095.class).path("/tasks/archive").build());
        registerResources(Resource.builder(BenchmarkTest00362.class).path("/tasks/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00334.class).path("/tenants/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00134.class).path("/terms/pin").build());
        registerResources(Resource.builder(BenchmarkTest00295.class).path("/tours/rate").build());
        registerResources(Resource.builder(BenchmarkTest00031.class).path("/transfers/pause").build());
        registerResources(Resource.builder(BenchmarkTest00180.class).path("/trips/track").build());
        registerResources(Resource.builder(BenchmarkTest00115.class).path("/warehouses/split").build());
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
