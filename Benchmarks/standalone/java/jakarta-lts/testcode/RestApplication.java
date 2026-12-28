import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.ext.Provider;
import java.util.function.Supplier;
import org.glassfish.jersey.media.multipart.MultiPartFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.server.model.Resource;

@ApplicationPath("/")
public class RestApplication extends ResourceConfig {
    private static final Class<?>[] RESOURCES = {
        BenchmarkTest00003.class,
        BenchmarkTest00006.class,
        BenchmarkTest00009.class,
        BenchmarkTest00013.class,
        BenchmarkTest00016.class,
        BenchmarkTest00019.class,
        BenchmarkTest00020.class,
        BenchmarkTest00024.class,
        BenchmarkTest00028.class,
        BenchmarkTest00031.class,
        BenchmarkTest00032.class,
        BenchmarkTest00033.class,
        BenchmarkTest00039.class,
        BenchmarkTest00045.class,
        BenchmarkTest00050.class,
        BenchmarkTest00052.class,
        BenchmarkTest00057.class,
        BenchmarkTest00065.class,
        BenchmarkTest00068.class,
        BenchmarkTest00071.class,
        BenchmarkTest00073.class,
        BenchmarkTest00078.class,
        BenchmarkTest00079.class,
        BenchmarkTest00083.class,
        BenchmarkTest00086.class,
        BenchmarkTest00089.class,
        BenchmarkTest00091.class,
        BenchmarkTest00092.class,
        BenchmarkTest00093.class,
        BenchmarkTest00103.class,
        BenchmarkTest00106.class,
        BenchmarkTest00108.class,
        BenchmarkTest00110.class,
        BenchmarkTest00120.class,
        BenchmarkTest00124.class,
        BenchmarkTest00127.class,
        BenchmarkTest00133.class,
        BenchmarkTest00135.class,
        BenchmarkTest00140.class,
        BenchmarkTest00143.class,
        BenchmarkTest00147.class,
        BenchmarkTest00150.class,
        BenchmarkTest00152.class,
        BenchmarkTest00153.class,
        BenchmarkTest00154.class,
        BenchmarkTest00159.class,
        BenchmarkTest00162.class,
        BenchmarkTest00166.class,
        BenchmarkTest00167.class,
        BenchmarkTest00169.class,
        BenchmarkTest00170.class,
        BenchmarkTest00172.class,
        BenchmarkTest00174.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00187.class,
        BenchmarkTest00190.class,
        BenchmarkTest00195.class,
        BenchmarkTest00201.class,
        BenchmarkTest00207.class,
        BenchmarkTest00210.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00216.class,
        BenchmarkTest00220.class,
        BenchmarkTest00228.class,
        BenchmarkTest00234.class,
        BenchmarkTest00236.class,
        BenchmarkTest00249.class,
        BenchmarkTest00250.class,
        BenchmarkTest00258.class,
        BenchmarkTest00261.class,
        BenchmarkTest00265.class,
        BenchmarkTest00271.class,
        BenchmarkTest00272.class,
        BenchmarkTest00278.class,
        BenchmarkTest00280.class,
        BenchmarkTest00281.class,
        BenchmarkTest00283.class,
        BenchmarkTest00288.class,
        BenchmarkTest00290.class,
        BenchmarkTest00295.class,
        BenchmarkTest00297.class,
        BenchmarkTest00298.class,
        BenchmarkTest00300.class,
        BenchmarkTest00313.class,
        BenchmarkTest00315.class,
        BenchmarkTest00323.class,
        BenchmarkTest00327.class,
        BenchmarkTest00329.class,
        BenchmarkTest00335.class,
        BenchmarkTest00337.class,
        BenchmarkTest00338.class,
        BenchmarkTest00340.class,
        BenchmarkTest00343.class,
        BenchmarkTest00349.class,
        BenchmarkTest00350.class,
        BenchmarkTest00353.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00361.class,
        BenchmarkTest00368.class,
        BenchmarkTest00369.class,
        BenchmarkTest00375.class,
        BenchmarkTest00384.class,
        BenchmarkTest00385.class,
        BenchmarkTest00390.class,
        BenchmarkTest00393.class,
        BenchmarkTest00397.class,
        BenchmarkTest00398.class,
        BenchmarkTest00403.class,
        BenchmarkTest00404.class,
        BenchmarkTest00405.class,
        BenchmarkTest00406.class,
        BenchmarkTest00407.class,
        BenchmarkTest00410.class,
        BenchmarkTest00411.class,
        BenchmarkTest00412.class,
        BenchmarkTest00414.class,
        BenchmarkTest00418.class,
        BenchmarkTest00421.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00429.class,
        BenchmarkTest00430.class,
        BenchmarkTest00432.class,
        BenchmarkTest00438.class,
        BenchmarkTest00440.class,
        BenchmarkTest00443.class,
        BenchmarkTest00446.class,
        BenchmarkTest00450.class,
        BenchmarkTest00451.class,
        BenchmarkTest00458.class,
        BenchmarkTest00459.class,
        BenchmarkTest00461.class,
        BenchmarkTest00464.class,
        BenchmarkTest00467.class,
        BenchmarkTest00471.class,
        BenchmarkTest00475.class,
        BenchmarkTest00479.class,
        BenchmarkTest00484.class,
        BenchmarkTest00485.class,
        BenchmarkTest00488.class,
        BenchmarkTest00491.class,
        BenchmarkTest00500.class,
        BenchmarkTest00501.class,
        BenchmarkTest00502.class,
        BenchmarkTest00506.class,
        BenchmarkTest00515.class,
        BenchmarkTest00516.class,
        BenchmarkTest00518.class,
        BenchmarkTest00525.class,
        BenchmarkTest00529.class,
        BenchmarkTest00530.class,
        BenchmarkTest00533.class,
        BenchmarkTest00534.class,
        BenchmarkTest00535.class,
        BenchmarkTest00543.class,
        BenchmarkTest00545.class,
        BenchmarkTest00549.class,
        BenchmarkTest00559.class,
        BenchmarkTest00566.class,
        BenchmarkTest00573.class,
        BenchmarkTest00575.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00004.class,
        BenchmarkTest00005.class,
        BenchmarkTest00008.class,
        BenchmarkTest00011.class,
        BenchmarkTest00012.class,
        BenchmarkTest00014.class,
        BenchmarkTest00015.class,
        BenchmarkTest00017.class,
        BenchmarkTest00018.class,
        BenchmarkTest00021.class,
        BenchmarkTest00022.class,
        BenchmarkTest00023.class,
        BenchmarkTest00025.class,
        BenchmarkTest00026.class,
        BenchmarkTest00029.class,
        BenchmarkTest00030.class,
        BenchmarkTest00034.class,
        BenchmarkTest00035.class,
        BenchmarkTest00037.class,
        BenchmarkTest00038.class,
        BenchmarkTest00042.class,
        BenchmarkTest00044.class,
        BenchmarkTest00046.class,
        BenchmarkTest00047.class,
        BenchmarkTest00048.class,
        BenchmarkTest00049.class,
        BenchmarkTest00051.class,
        BenchmarkTest00053.class,
        BenchmarkTest00055.class,
        BenchmarkTest00056.class,
        BenchmarkTest00058.class,
        BenchmarkTest00059.class,
        BenchmarkTest00061.class,
        BenchmarkTest00062.class,
        BenchmarkTest00063.class,
        BenchmarkTest00064.class,
        BenchmarkTest00066.class,
        BenchmarkTest00067.class,
        BenchmarkTest00069.class,
        BenchmarkTest00070.class,
        BenchmarkTest00074.class,
        BenchmarkTest00075.class,
        BenchmarkTest00076.class,
        BenchmarkTest00077.class,
        BenchmarkTest00080.class,
        BenchmarkTest00081.class,
        BenchmarkTest00082.class,
        BenchmarkTest00084.class,
        BenchmarkTest00085.class,
        BenchmarkTest00087.class,
        BenchmarkTest00090.class,
        BenchmarkTest00094.class,
        BenchmarkTest00095.class,
        BenchmarkTest00096.class,
        BenchmarkTest00098.class,
        BenchmarkTest00099.class,
        BenchmarkTest00100.class,
        BenchmarkTest00101.class,
        BenchmarkTest00104.class,
        BenchmarkTest00107.class,
        BenchmarkTest00111.class,
        BenchmarkTest00112.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00115.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00121.class,
        BenchmarkTest00122.class,
        BenchmarkTest00123.class,
        BenchmarkTest00125.class,
        BenchmarkTest00126.class,
        BenchmarkTest00128.class,
        BenchmarkTest00129.class,
        BenchmarkTest00130.class,
        BenchmarkTest00132.class,
        BenchmarkTest00134.class,
        BenchmarkTest00136.class,
        BenchmarkTest00138.class,
        BenchmarkTest00139.class,
        BenchmarkTest00141.class,
        BenchmarkTest00142.class,
        BenchmarkTest00145.class,
        BenchmarkTest00146.class,
        BenchmarkTest00148.class,
        BenchmarkTest00149.class,
        BenchmarkTest00151.class,
        BenchmarkTest00156.class,
        BenchmarkTest00157.class,
        BenchmarkTest00158.class,
        BenchmarkTest00160.class,
        BenchmarkTest00161.class,
        BenchmarkTest00164.class,
        BenchmarkTest00165.class,
        BenchmarkTest00168.class,
        BenchmarkTest00171.class,
        BenchmarkTest00176.class,
        BenchmarkTest00177.class,
        BenchmarkTest00178.class,
        BenchmarkTest00179.class,
        BenchmarkTest00182.class,
        BenchmarkTest00183.class,
        BenchmarkTest00184.class,
        BenchmarkTest00185.class,
        BenchmarkTest00186.class,
        BenchmarkTest00188.class,
        BenchmarkTest00192.class,
        BenchmarkTest00193.class,
        BenchmarkTest00194.class,
        BenchmarkTest00197.class,
        BenchmarkTest00199.class,
        BenchmarkTest00200.class,
        BenchmarkTest00203.class,
        BenchmarkTest00205.class,
        BenchmarkTest00206.class,
        BenchmarkTest00208.class,
        BenchmarkTest00211.class,
        BenchmarkTest00212.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00222.class,
        BenchmarkTest00223.class,
        BenchmarkTest00224.class,
        BenchmarkTest00225.class,
        BenchmarkTest00226.class,
        BenchmarkTest00227.class,
        BenchmarkTest00229.class,
        BenchmarkTest00230.class,
        BenchmarkTest00231.class,
        BenchmarkTest00232.class,
        BenchmarkTest00233.class,
        BenchmarkTest00235.class,
        BenchmarkTest00237.class,
        BenchmarkTest00238.class,
        BenchmarkTest00239.class,
        BenchmarkTest00241.class,
        BenchmarkTest00242.class,
        BenchmarkTest00244.class,
        BenchmarkTest00245.class,
        BenchmarkTest00246.class,
        BenchmarkTest00247.class,
        BenchmarkTest00248.class,
        BenchmarkTest00251.class,
        BenchmarkTest00252.class,
        BenchmarkTest00253.class,
        BenchmarkTest00254.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00257.class,
        BenchmarkTest00259.class,
        BenchmarkTest00260.class,
        BenchmarkTest00262.class,
        BenchmarkTest00266.class,
        BenchmarkTest00267.class,
        BenchmarkTest00268.class,
        BenchmarkTest00269.class,
        BenchmarkTest00273.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00276.class,
        BenchmarkTest00277.class,
        BenchmarkTest00279.class,
        BenchmarkTest00282.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00287.class,
        BenchmarkTest00289.class,
        BenchmarkTest00291.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00294.class,
        BenchmarkTest00296.class,
        BenchmarkTest00299.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00304.class,
        BenchmarkTest00305.class,
        BenchmarkTest00306.class,
        BenchmarkTest00308.class,
        BenchmarkTest00310.class,
        BenchmarkTest00311.class,
        BenchmarkTest00312.class,
        BenchmarkTest00314.class,
        BenchmarkTest00316.class,
        BenchmarkTest00317.class,
        BenchmarkTest00318.class,
        BenchmarkTest00320.class,
        BenchmarkTest00322.class,
        BenchmarkTest00325.class,
        BenchmarkTest00332.class,
        BenchmarkTest00333.class,
        BenchmarkTest00336.class,
        BenchmarkTest00339.class,
        BenchmarkTest00341.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00348.class,
        BenchmarkTest00352.class,
        BenchmarkTest00354.class,
        BenchmarkTest00357.class,
        BenchmarkTest00359.class,
        BenchmarkTest00360.class,
        BenchmarkTest00362.class,
        BenchmarkTest00363.class,
        BenchmarkTest00364.class,
        BenchmarkTest00366.class,
        BenchmarkTest00367.class,
        BenchmarkTest00372.class,
        BenchmarkTest00373.class,
        BenchmarkTest00374.class,
        BenchmarkTest00376.class,
        BenchmarkTest00377.class,
        BenchmarkTest00379.class,
        BenchmarkTest00380.class,
        BenchmarkTest00381.class,
        BenchmarkTest00382.class,
        BenchmarkTest00383.class,
        BenchmarkTest00387.class,
        BenchmarkTest00388.class,
        BenchmarkTest00389.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00394.class,
        BenchmarkTest00395.class,
        BenchmarkTest00396.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00401.class,
        BenchmarkTest00402.class,
        BenchmarkTest00413.class,
        BenchmarkTest00415.class,
        BenchmarkTest00416.class,
        BenchmarkTest00417.class,
        BenchmarkTest00424.class,
        BenchmarkTest00425.class,
        BenchmarkTest00426.class,
        BenchmarkTest00427.class,
        BenchmarkTest00428.class,
        BenchmarkTest00435.class,
        BenchmarkTest00436.class,
        BenchmarkTest00437.class,
        BenchmarkTest00439.class,
        BenchmarkTest00442.class,
        BenchmarkTest00447.class,
        BenchmarkTest00448.class,
        BenchmarkTest00453.class,
        BenchmarkTest00456.class,
        BenchmarkTest00457.class,
        BenchmarkTest00460.class,
        BenchmarkTest00462.class,
        BenchmarkTest00463.class,
        BenchmarkTest00465.class,
        BenchmarkTest00466.class,
        BenchmarkTest00468.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00480.class,
        BenchmarkTest00481.class,
        BenchmarkTest00482.class,
        BenchmarkTest00483.class,
        BenchmarkTest00486.class,
        BenchmarkTest00489.class,
        BenchmarkTest00492.class,
        BenchmarkTest00493.class,
        BenchmarkTest00494.class,
        BenchmarkTest00495.class,
        BenchmarkTest00496.class,
        BenchmarkTest00497.class,
        BenchmarkTest00498.class,
        BenchmarkTest00499.class,
        BenchmarkTest00503.class,
        BenchmarkTest00507.class,
        BenchmarkTest00508.class,
        BenchmarkTest00510.class,
        BenchmarkTest00511.class,
        BenchmarkTest00517.class,
        BenchmarkTest00519.class,
        BenchmarkTest00520.class,
        BenchmarkTest00522.class,
        BenchmarkTest00523.class,
        BenchmarkTest00526.class,
        BenchmarkTest00527.class,
        BenchmarkTest00531.class,
        BenchmarkTest00532.class,
        BenchmarkTest00537.class,
        BenchmarkTest00540.class,
        BenchmarkTest00541.class,
        BenchmarkTest00542.class,
        BenchmarkTest00544.class,
        BenchmarkTest00546.class,
        BenchmarkTest00550.class,
        BenchmarkTest00553.class,
        BenchmarkTest00555.class,
        BenchmarkTest00556.class,
        BenchmarkTest00561.class,
        BenchmarkTest00562.class,
        BenchmarkTest00564.class,
        BenchmarkTest00565.class,
        BenchmarkTest00567.class,
        BenchmarkTest00568.class,
        BenchmarkTest00570.class,
        BenchmarkTest00571.class,
        BenchmarkTest00572.class,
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
        registerResources(singleton("/accounts/activate", BenchmarkTest00400::new));
        registerResources(singleton("/addresses/pin", BenchmarkTest00070::new));
        registerResources(singleton("/agreements/reschedule", BenchmarkTest00401::new));
        registerResources(singleton("/agreements/reserve", BenchmarkTest00275::new));
        registerResources(singleton("/agreements/show", BenchmarkTest00126::new));
        registerResources(singleton("/agreements/track", BenchmarkTest00567::new));
        registerResources(singleton("/appointments/create", BenchmarkTest00396::new));
        registerResources(singleton("/appointments/submit", BenchmarkTest00527::new));
        registerResources(singleton("/articles/plan", BenchmarkTest00483::new));
        registerResources(singleton("/assets/rank", BenchmarkTest00381::new));
        registerResources(singleton("/assets/track", BenchmarkTest00477::new));
        registerResources(singleton("/badges/rank", BenchmarkTest00090::new));
        registerResources(singleton("/badges/split", BenchmarkTest00387::new));
        registerResources(singleton("/batches/merge", BenchmarkTest00122::new));
        registerResources(singleton("/benefits/create", BenchmarkTest00312::new));
        registerResources(singleton("/branches/finalize", BenchmarkTest00436::new));
        registerResources(singleton("/categories/duplicate", BenchmarkTest00148::new));
        registerResources(singleton("/clinics/prioritize", BenchmarkTest00333::new));
        registerResources(singleton("/contacts/track", BenchmarkTest00002::new));
        registerResources(singleton("/contracts/pause", BenchmarkTest00376::new));
        registerResources(singleton("/courses/suspend", BenchmarkTest00314::new));
        registerResources(singleton("/departments/confirm", BenchmarkTest00460::new));
        registerResources(singleton("/departments/tally", BenchmarkTest00457::new));
        registerResources(singleton("/deposits/reassign", BenchmarkTest00193::new));
        registerResources(singleton("/deposits/reschedule", BenchmarkTest00012::new));
        registerResources(singleton("/dispatches/rate", BenchmarkTest00034::new));
        registerResources(singleton("/enrollments/close", BenchmarkTest00136::new));
        registerResources(singleton("/enrollments/estimate", BenchmarkTest00380::new));
        registerResources(singleton("/enrollments/pin", BenchmarkTest00176::new));
        registerResources(singleton("/enrollments/reschedule", BenchmarkTest00132::new));
        registerResources(singleton("/events/assign", BenchmarkTest00248::new));
        registerResources(singleton("/expenses/assign", BenchmarkTest00498::new));
        registerResources(singleton("/expenses/lock", BenchmarkTest00294::new));
        registerResources(singleton("/forecasts/price", BenchmarkTest00555::new));
        registerResources(singleton("/fulfillments/split", BenchmarkTest00017::new));
        registerResources(singleton("/grants/review", BenchmarkTest00099::new));
        registerResources(singleton("/guests/publish", BenchmarkTest00217::new));
        registerResources(singleton("/inspections/create", BenchmarkTest00237::new));
        registerResources(singleton("/installments/suspend", BenchmarkTest00114::new));
        registerResources(singleton("/invoices/transfer", BenchmarkTest00212::new));
        registerResources(singleton("/itineraries/plan", BenchmarkTest00391::new));
        registerResources(singleton("/kits/extend", BenchmarkTest00508::new));
        registerResources(singleton("/leads/batch", BenchmarkTest00208::new));
        registerResources(singleton("/leases/pause", BenchmarkTest00157::new));
        registerResources(singleton("/lessons/resume", BenchmarkTest00439::new));
        registerResources(singleton("/listings/submit", BenchmarkTest00104::new));
        registerResources(singleton("/loans/reopen", BenchmarkTest00544::new));
        registerResources(singleton("/memberships/show", BenchmarkTest00095::new));
        registerResources(singleton("/menus/merge", BenchmarkTest00047::new));
        registerResources(singleton("/menus/pin", BenchmarkTest00570::new));
        registerResources(singleton("/menus/unlock", BenchmarkTest00377::new));
        registerResources(singleton("/orders/notify", BenchmarkTest00192::new));
        registerResources(singleton("/partners/hold", BenchmarkTest00141::new));
        registerResources(singleton("/patients/approve", BenchmarkTest00379::new));
        registerResources(singleton("/patients/confirm", BenchmarkTest00098::new));
        registerResources(singleton("/payouts/reassign", BenchmarkTest00257::new));
        registerResources(singleton("/pickups/estimate", BenchmarkTest00128::new));
        registerResources(singleton("/plans/duplicate", BenchmarkTest00203::new));
        registerResources(singleton("/pledges/update", BenchmarkTest00510::new));
        registerResources(singleton("/positions/reschedule", BenchmarkTest00482::new));
        registerResources(singleton("/prescriptions/list", BenchmarkTest00480::new));
        registerResources(singleton("/prescriptions/restore", BenchmarkTest00310::new));
        registerResources(singleton("/prices/reserve", BenchmarkTest00453::new));
        registerResources(singleton("/products/assign", BenchmarkTest00100::new));
        registerResources(singleton("/programs/price", BenchmarkTest00425::new));
        registerResources(singleton("/proposals/publish", BenchmarkTest00417::new));
        registerResources(singleton("/purchases/activate", BenchmarkTest00562::new));
        registerResources(singleton("/quotes/merge", BenchmarkTest00306::new));
        registerResources(singleton("/quotes/price", BenchmarkTest00151::new));
        registerResources(singleton("/quotes/update", BenchmarkTest00571::new));
        registerResources(singleton("/ratings/close", BenchmarkTest00348::new));
        registerResources(singleton("/ratings/schedule", BenchmarkTest00447::new));
        registerResources(singleton("/receipts/duplicate", BenchmarkTest00466::new));
        registerResources(singleton("/refunds/show", BenchmarkTest00062::new));
        registerResources(singleton("/registrations/detail", BenchmarkTest00556::new));
        registerResources(singleton("/rentals/tally", BenchmarkTest00282::new));
        registerResources(singleton("/reservations/cancel", BenchmarkTest00301::new));
        registerResources(singleton("/returns/summarize", BenchmarkTest00230::new));
        registerResources(singleton("/rewards/tally", BenchmarkTest00553::new));
        registerResources(singleton("/shifts/settle", BenchmarkTest00520::new));
        registerResources(singleton("/stores/extend", BenchmarkTest00067::new));
        registerResources(singleton("/subscriptions/archive", BenchmarkTest00130::new));
        registerResources(singleton("/surveys/transfer", BenchmarkTest00279::new));
        registerResources(singleton("/tasks/review", BenchmarkTest00232::new));
        registerResources(singleton("/teams/resume", BenchmarkTest00531::new));
        registerResources(singleton("/tours/approve", BenchmarkTest00394::new));
        registerResources(singleton("/tours/schedule", BenchmarkTest00121::new));
        registerResources(singleton("/trainings/close", BenchmarkTest00239::new));
        registerResources(singleton("/trips/prioritize", BenchmarkTest00268::new));
        registerResources(singleton("/units/submit", BenchmarkTest00080::new));
        registerResources(singleton("/vehicles/cancel", BenchmarkTest00168::new));
        registerResources(singleton("/vehicles/update", BenchmarkTest00022::new));
        registerResources(singleton("/vendors/pin", BenchmarkTest00111::new));
        registerResources(singleton("/venues/archive", BenchmarkTest00256::new));
        registerResources(singleton("/venues/pin", BenchmarkTest00344::new));
        registerResources(singleton("/venues/reserve", BenchmarkTest00184::new));
        registerResources(singleton("/warranties/detail", BenchmarkTest00081::new));
        registerResources(singleton("/workorders/reserve", BenchmarkTest00259::new));
        registerResources(locator("/addresses/split", () -> BenchmarkTest00352.class));
        registerResources(locator("/agreements/extend", () -> BenchmarkTest00025.class));
        registerResources(locator("/allocations/activate", () -> BenchmarkTest00179.class));
        registerResources(locator("/articles/archive", () -> BenchmarkTest00366.class));
        registerResources(locator("/assets/review", () -> BenchmarkTest00546.class));
        registerResources(locator("/badges/list", () -> BenchmarkTest00519.class));
        registerResources(locator("/balances/lock", () -> BenchmarkTest00224.class));
        registerResources(locator("/bids/list", () -> BenchmarkTest00014.class));
        registerResources(locator("/bookings/estimate", () -> BenchmarkTest00496.class));
        registerResources(locator("/carriers/price", () -> BenchmarkTest00037.class));
        registerResources(locator("/carriers/summarize", () -> BenchmarkTest00456.class));
        registerResources(locator("/carts/batch", () -> BenchmarkTest00164.class));
        registerResources(locator("/carts/finalize", () -> BenchmarkTest00233.class));
        registerResources(locator("/categories/extend", () -> BenchmarkTest00276.class));
        registerResources(locator("/claims/unlock", () -> BenchmarkTest00241.class));
        registerResources(locator("/contacts/show", () -> BenchmarkTest00402.class));
        registerResources(locator("/contracts/review", () -> BenchmarkTest00242.class));
        registerResources(locator("/coupons/notify", () -> BenchmarkTest00015.class));
        registerResources(locator("/coupons/prioritize", () -> BenchmarkTest00066.class));
        registerResources(locator("/courses/summarize", () -> BenchmarkTest00362.class));
        registerResources(locator("/credits/show", () -> BenchmarkTest00532.class));
        registerResources(locator("/devices/estimate", () -> BenchmarkTest00481.class));
        registerResources(locator("/discounts/reschedule", () -> BenchmarkTest00008.class));
        registerResources(locator("/discounts/reserve", () -> BenchmarkTest00055.class));
        registerResources(locator("/dispatches/duplicate", () -> BenchmarkTest00311.class));
        registerResources(locator("/donations/activate", () -> BenchmarkTest00139.class));
        registerResources(locator("/donations/archive", () -> BenchmarkTest00096.class));
        registerResources(locator("/donations/close", () -> BenchmarkTest00101.class));
        registerResources(locator("/donations/list", () -> BenchmarkTest00075.class));
        registerResources(locator("/fleets/activate", () -> BenchmarkTest00462.class));
        registerResources(locator("/fleets/estimate", () -> BenchmarkTest00492.class));
        registerResources(locator("/forecasts/reserve", () -> BenchmarkTest00292.class));
        registerResources(locator("/fulfillments/detail", () -> BenchmarkTest00226.class));
        registerResources(locator("/jobs/close", () -> BenchmarkTest00296.class));
        registerResources(locator("/jobs/list", () -> BenchmarkTest00262.class));
        registerResources(locator("/leads/settle", () -> BenchmarkTest00476.class));
        registerResources(locator("/lessons/reschedule", () -> BenchmarkTest00277.class));
        registerResources(locator("/lessons/unlock", () -> BenchmarkTest00142.class));
        registerResources(locator("/loans/merge", () -> BenchmarkTest00427.class));
        registerResources(locator("/locations/assign", () -> BenchmarkTest00542.class));
        registerResources(locator("/locations/prioritize", () -> BenchmarkTest00156.class));
        registerResources(locator("/lots/transfer", () -> BenchmarkTest00161.class));
        registerResources(locator("/memberships/rank", () -> BenchmarkTest00336.class));
        registerResources(locator("/menus/extend", () -> BenchmarkTest00354.class));
        registerResources(locator("/orders/merge", () -> BenchmarkTest00001.class));
        registerResources(locator("/packages/archive", () -> BenchmarkTest00200.class));
        registerResources(locator("/parcels/estimate", () -> BenchmarkTest00367.class));
        registerResources(locator("/parcels/unlock", () -> BenchmarkTest00245.class));
        registerResources(locator("/partners/estimate", () -> BenchmarkTest00077.class));
        registerResources(locator("/payments/finalize", () -> BenchmarkTest00235.class));
        registerResources(locator("/payouts/reschedule", () -> BenchmarkTest00478.class));
        registerResources(locator("/periods/notify", () -> BenchmarkTest00138.class));
        registerResources(locator("/periods/settle", () -> BenchmarkTest00035.class));
        registerResources(locator("/periods/split", () -> BenchmarkTest00317.class));
        registerResources(locator("/pickups/publish", () -> BenchmarkTest00134.class));
        registerResources(locator("/pledges/archive", () -> BenchmarkTest00360.class));
        registerResources(locator("/pledges/estimate", () -> BenchmarkTest00129.class));
        registerResources(locator("/pledges/settle", () -> BenchmarkTest00318.class));
        registerResources(locator("/pledges/suspend", () -> BenchmarkTest00112.class));
        registerResources(locator("/prescriptions/rank", () -> BenchmarkTest00182.class));
        registerResources(locator("/prices/suspend", () -> BenchmarkTest00118.class));
        registerResources(locator("/purchases/rank", () -> BenchmarkTest00059.class));
        registerResources(locator("/purchases/update", () -> BenchmarkTest00489.class));
        registerResources(locator("/ratings/reopen", () -> BenchmarkTest00076.class));
        registerResources(locator("/refunds/schedule", () -> BenchmarkTest00158.class));
        registerResources(locator("/registrations/batch", () -> BenchmarkTest00146.class));
        registerResources(locator("/registrations/finalize", () -> BenchmarkTest00291.class));
        registerResources(locator("/registrations/prioritize", () -> BenchmarkTest00227.class));
        registerResources(locator("/reservations/notify", () -> BenchmarkTest00395.class));
        registerResources(locator("/rewards/create", () -> BenchmarkTest00074.class));
        registerResources(locator("/rosters/show", () -> BenchmarkTest00541.class));
        registerResources(locator("/rosters/update", () -> BenchmarkTest00357.class));
        registerResources(locator("/seasons/pause", () -> BenchmarkTest00470.class));
        registerResources(locator("/seasons/restore", () -> BenchmarkTest00042.class));
        registerResources(locator("/segments/show", () -> BenchmarkTest00123.class));
        registerResources(locator("/shifts/submit", () -> BenchmarkTest00051.class));
        registerResources(locator("/stores/finalize", () -> BenchmarkTest00359.class));
        registerResources(locator("/stores/reassign", () -> BenchmarkTest00442.class));
        registerResources(locator("/stores/update", () -> BenchmarkTest00225.class));
        registerResources(locator("/subscriptions/activate", () -> BenchmarkTest00244.class));
        registerResources(locator("/subscriptions/extend", () -> BenchmarkTest00473.class));
        registerResources(locator("/surveys/list", () -> BenchmarkTest00186.class));
        registerResources(locator("/terms/duplicate", () -> BenchmarkTest00266.class));
        registerResources(locator("/tickets/activate", () -> BenchmarkTest00273.class));
        registerResources(locator("/tickets/review", () -> BenchmarkTest00415.class));
        registerResources(locator("/tickets/schedule", () -> BenchmarkTest00107.class));
        registerResources(locator("/tickets/update", () -> BenchmarkTest00305.class));
        registerResources(locator("/timesheets/list", () -> BenchmarkTest00205.class));
        registerResources(locator("/tours/close", () -> BenchmarkTest00087.class));
        registerResources(locator("/trainings/merge", () -> BenchmarkTest00117.class));
        registerResources(locator("/trips/reconcile", () -> BenchmarkTest00229.class));
        registerResources(locator("/trips/update", () -> BenchmarkTest00260.class));
        registerResources(locator("/units/notify", () -> BenchmarkTest00125.class));
        registerResources(locator("/venues/resume", () -> BenchmarkTest00316.class));
        registerResources(locator("/visits/merge", () -> BenchmarkTest00499.class));
        registerResources(locator("/warehouses/schedule", () -> BenchmarkTest00286.class));
        registerResources(locator("/warranties/batch", () -> BenchmarkTest00246.class));
        registerResources(locator("/warranties/reassign", () -> BenchmarkTest00463.class));
        mountAt("/accounts/batch", BenchmarkTest00109.class);
        mountAt("/addresses/update", BenchmarkTest00557.class);
        mountAt("/allocations/show", BenchmarkTest00504.class);
        mountAt("/appointments/archive", BenchmarkTest00175.class);
        mountAt("/appointments/update", BenchmarkTest00444.class);
        mountAt("/badges/resume", BenchmarkTest00431.class);
        mountAt("/balances/reserve", BenchmarkTest00490.class);
        mountAt("/balances/schedule", BenchmarkTest00547.class);
        mountAt("/batches/archive", BenchmarkTest00386.class);
        mountAt("/benefits/finalize", BenchmarkTest00036.class);
        mountAt("/benefits/price", BenchmarkTest00041.class);
        mountAt("/branches/summarize", BenchmarkTest00196.class);
        mountAt("/budgets/lock", BenchmarkTest00528.class);
        mountAt("/campaigns/hold", BenchmarkTest00419.class);
        mountAt("/channels/activate", BenchmarkTest00334.class);
        mountAt("/clinics/assign", BenchmarkTest00040.class);
        mountAt("/clinics/publish", BenchmarkTest00371.class);
        mountAt("/clinics/unlock", BenchmarkTest00521.class);
        mountAt("/coupons/assign", BenchmarkTest00346.class);
        mountAt("/coupons/reconcile", BenchmarkTest00558.class);
        mountAt("/credits/estimate", BenchmarkTest00548.class);
        mountAt("/credits/pause", BenchmarkTest00319.class);
        mountAt("/customers/update", BenchmarkTest00552.class);
        mountAt("/deliveries/list", BenchmarkTest00137.class);
        mountAt("/departments/rank", BenchmarkTest00524.class);
        mountAt("/deposits/approve", BenchmarkTest00307.class);
        mountAt("/devices/resume", BenchmarkTest00240.class);
        mountAt("/devices/review", BenchmarkTest00569.class);
        mountAt("/estimates/pause", BenchmarkTest00131.class);
        mountAt("/events/archive", BenchmarkTest00202.class);
        mountAt("/events/list", BenchmarkTest00454.class);
        mountAt("/events/summarize", BenchmarkTest00408.class);
        mountAt("/fulfillments/reserve", BenchmarkTest00514.class);
        mountAt("/guests/lock", BenchmarkTest00191.class);
        mountAt("/guests/reopen", BenchmarkTest00536.class);
        mountAt("/installments/lock", BenchmarkTest00449.class);
        mountAt("/installments/notify", BenchmarkTest00378.class);
        mountAt("/itineraries/restore", BenchmarkTest00513.class);
        mountAt("/jobs/archive", BenchmarkTest00105.class);
        mountAt("/jobs/suspend", BenchmarkTest00264.class);
        mountAt("/jobs/track", BenchmarkTest00072.class);
        mountAt("/kits/detail", BenchmarkTest00551.class);
        mountAt("/lots/approve", BenchmarkTest00560.class);
        mountAt("/lots/batch", BenchmarkTest00370.class);
        mountAt("/memberships/extend", BenchmarkTest00010.class);
        mountAt("/menus/track", BenchmarkTest00365.class);
        mountAt("/milestones/transfer", BenchmarkTest00342.class);
        mountAt("/orders/split", BenchmarkTest00434.class);
        mountAt("/packages/resume", BenchmarkTest00324.class);
        mountAt("/parcels/summarize", BenchmarkTest00173.class);
        mountAt("/partners/plan", BenchmarkTest00487.class);
        mountAt("/partners/submit", BenchmarkTest00563.class);
        mountAt("/payments/tally", BenchmarkTest00326.class);
        mountAt("/payments/update", BenchmarkTest00204.class);
        mountAt("/payouts/restore", BenchmarkTest00539.class);
        mountAt("/payouts/split", BenchmarkTest00144.class);
        mountAt("/pickups/activate", BenchmarkTest00163.class);
        mountAt("/plans/extend", BenchmarkTest00358.class);
        mountAt("/plans/list", BenchmarkTest00213.class);
        mountAt("/portfolios/duplicate", BenchmarkTest00284.class);
        mountAt("/portfolios/reschedule", BenchmarkTest00328.class);
        mountAt("/positions/transfer", BenchmarkTest00433.class);
        mountAt("/proposals/activate", BenchmarkTest00043.class);
        mountAt("/proposals/batch", BenchmarkTest00243.class);
        mountAt("/proposals/settle", BenchmarkTest00455.class);
        mountAt("/quotes/rate", BenchmarkTest00474.class);
        mountAt("/ratings/price", BenchmarkTest00351.class);
        mountAt("/receipts/activate", BenchmarkTest00155.class);
        mountAt("/refunds/track", BenchmarkTest00347.class);
        mountAt("/registrations/rank", BenchmarkTest00538.class);
        mountAt("/rentals/create", BenchmarkTest00409.class);
        mountAt("/rentals/update", BenchmarkTest00088.class);
        mountAt("/reservations/submit", BenchmarkTest00189.class);
        mountAt("/reviews/estimate", BenchmarkTest00452.class);
        mountAt("/rewards/pin", BenchmarkTest00445.class);
        mountAt("/seasons/list", BenchmarkTest00309.class);
        mountAt("/segments/list", BenchmarkTest00221.class);
        mountAt("/segments/resume", BenchmarkTest00505.class);
        mountAt("/shifts/lock", BenchmarkTest00198.class);
        mountAt("/shipments/extend", BenchmarkTest00574.class);
        mountAt("/shipments/publish", BenchmarkTest00441.class);
        mountAt("/stores/cancel", BenchmarkTest00097.class);
        mountAt("/stores/reconcile", BenchmarkTest00263.class);
        mountAt("/stores/reschedule", BenchmarkTest00102.class);
        mountAt("/suppliers/resume", BenchmarkTest00060.class);
        mountAt("/surveys/archive", BenchmarkTest00054.class);
        mountAt("/tenants/approve", BenchmarkTest00027.class);
        mountAt("/terms/hold", BenchmarkTest00209.class);
        mountAt("/tickets/rank", BenchmarkTest00219.class);
        mountAt("/transfers/transfer", BenchmarkTest00007.class);
        mountAt("/trips/archive", BenchmarkTest00321.class);
        mountAt("/vehicles/activate", BenchmarkTest00420.class);
        mountAt("/vehicles/list", BenchmarkTest00331.class);
        mountAt("/visits/cancel", BenchmarkTest00330.class);
        mountAt("/warehouses/track", BenchmarkTest00554.class);
        mountAt("/wishlists/extend", BenchmarkTest00509.class);
        mountAt("/wishlists/lock", BenchmarkTest00270.class);
        mountAt("/wishlists/notify", BenchmarkTest00512.class);
        registerResources(Resource.builder(BenchmarkTest00048.class).path("/accounts/detail").build());
        registerResources(Resource.builder(BenchmarkTest00165.class).path("/accounts/list").build());
        registerResources(Resource.builder(BenchmarkTest00269.class).path("/addresses/review").build());
        registerResources(Resource.builder(BenchmarkTest00005.class).path("/allocations/plan").build());
        registerResources(Resource.builder(BenchmarkTest00537.class).path("/allocations/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00345.class).path("/appointments/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00085.class).path("/articles/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00113.class).path("/badges/archive").build());
        registerResources(Resource.builder(BenchmarkTest00493.class).path("/batches/create").build());
        registerResources(Resource.builder(BenchmarkTest00522.class).path("/batches/review").build());
        registerResources(Resource.builder(BenchmarkTest00183.class).path("/benefits/track").build());
        registerResources(Resource.builder(BenchmarkTest00223.class).path("/budgets/update").build());
        registerResources(Resource.builder(BenchmarkTest00064.class).path("/carriers/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00177.class).path("/carriers/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/carriers/restore").build());
        registerResources(Resource.builder(BenchmarkTest00507.class).path("/carts/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00468.class).path("/categories/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00149.class).path("/categories/price").build());
        registerResources(Resource.builder(BenchmarkTest00465.class).path("/categories/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00374.class).path("/channels/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00293.class).path("/claims/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00576.class).path("/claims/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00285.class).path("/clinics/show").build());
        registerResources(Resource.builder(BenchmarkTest00171.class).path("/coupons/pin").build());
        registerResources(Resource.builder(BenchmarkTest00178.class).path("/coupons/publish").build());
        registerResources(Resource.builder(BenchmarkTest00267.class).path("/courses/list").build());
        registerResources(Resource.builder(BenchmarkTest00526.class).path("/credits/tally").build());
        registerResources(Resource.builder(BenchmarkTest00046.class).path("/customers/merge").build());
        registerResources(Resource.builder(BenchmarkTest00044.class).path("/customers/submit").build());
        registerResources(Resource.builder(BenchmarkTest00388.class).path("/deposits/batch").build());
        registerResources(Resource.builder(BenchmarkTest00231.class).path("/deposits/notify").build());
        registerResources(Resource.builder(BenchmarkTest00572.class).path("/deposits/split").build());
        registerResources(Resource.builder(BenchmarkTest00416.class).path("/devices/notify").build());
        registerResources(Resource.builder(BenchmarkTest00540.class).path("/discounts/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00004.class).path("/discounts/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00511.class).path("/dispatches/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00053.class).path("/donations/rank").build());
        registerResources(Resource.builder(BenchmarkTest00247.class).path("/donations/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00185.class).path("/estimates/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00472.class).path("/facilities/rank").build());
        registerResources(Resource.builder(BenchmarkTest00494.class).path("/fleets/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00372.class).path("/forecasts/submit").build());
        registerResources(Resource.builder(BenchmarkTest00383.class).path("/forecasts/tally").build());
        registerResources(Resource.builder(BenchmarkTest00218.class).path("/grants/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00289.class).path("/guests/archive").build());
        registerResources(Resource.builder(BenchmarkTest00119.class).path("/guests/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00038.class).path("/inspections/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00255.class).path("/invoices/resume").build());
        registerResources(Resource.builder(BenchmarkTest00437.class).path("/invoices/track").build());
        registerResources(Resource.builder(BenchmarkTest00274.class).path("/jobs/pin").build());
        registerResources(Resource.builder(BenchmarkTest00222.class).path("/jobs/update").build());
        registerResources(Resource.builder(BenchmarkTest00251.class).path("/kits/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00428.class).path("/leases/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00523.class).path("/listings/price").build());
        registerResources(Resource.builder(BenchmarkTest00304.class).path("/loans/hold").build());
        registerResources(Resource.builder(BenchmarkTest00325.class).path("/loans/settle").build());
        registerResources(Resource.builder(BenchmarkTest00021.class).path("/locations/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00145.class).path("/locations/pin").build());
        registerResources(Resource.builder(BenchmarkTest00303.class).path("/lots/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00206.class).path("/menus/batch").build());
        registerResources(Resource.builder(BenchmarkTest00469.class).path("/milestones/update").build());
        registerResources(Resource.builder(BenchmarkTest00254.class).path("/orders/price").build());
        registerResources(Resource.builder(BenchmarkTest00160.class).path("/packages/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00082.class).path("/parcels/approve").build());
        registerResources(Resource.builder(BenchmarkTest00565.class).path("/partners/approve").build());
        registerResources(Resource.builder(BenchmarkTest00495.class).path("/patients/pin").build());
        registerResources(Resource.builder(BenchmarkTest00115.class).path("/payments/detail").build());
        registerResources(Resource.builder(BenchmarkTest00188.class).path("/periods/extend").build());
        registerResources(Resource.builder(BenchmarkTest00253.class).path("/plans/plan").build());
        registerResources(Resource.builder(BenchmarkTest00023.class).path("/plans/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00069.class).path("/plans/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00497.class).path("/pledges/hold").build());
        registerResources(Resource.builder(BenchmarkTest00287.class).path("/pledges/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00435.class).path("/portfolios/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00363.class).path("/portfolios/notify").build());
        registerResources(Resource.builder(BenchmarkTest00211.class).path("/positions/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00194.class).path("/positions/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00308.class).path("/prices/approve").build());
        registerResources(Resource.builder(BenchmarkTest00426.class).path("/prices/batch").build());
        registerResources(Resource.builder(BenchmarkTest00561.class).path("/prices/extend").build());
        registerResources(Resource.builder(BenchmarkTest00026.class).path("/products/price").build());
        registerResources(Resource.builder(BenchmarkTest00392.class).path("/products/resume").build());
        registerResources(Resource.builder(BenchmarkTest00564.class).path("/programs/tally").build());
        registerResources(Resource.builder(BenchmarkTest00238.class).path("/projects/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00061.class).path("/proposals/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00550.class).path("/quotes/activate").build());
        registerResources(Resource.builder(BenchmarkTest00084.class).path("/receipts/hold").build());
        registerResources(Resource.builder(BenchmarkTest00389.class).path("/receipts/track").build());
        registerResources(Resource.builder(BenchmarkTest00197.class).path("/refunds/assign").build());
        registerResources(Resource.builder(BenchmarkTest00049.class).path("/registrations/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/registrations/track").build());
        registerResources(Resource.builder(BenchmarkTest00252.class).path("/rentals/archive").build());
        registerResources(Resource.builder(BenchmarkTest00063.class).path("/rentals/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00373.class).path("/rentals/split").build());
        registerResources(Resource.builder(BenchmarkTest00058.class).path("/reviews/archive").build());
        registerResources(Resource.builder(BenchmarkTest00030.class).path("/reviews/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00486.class).path("/reviews/split").build());
        registerResources(Resource.builder(BenchmarkTest00413.class).path("/rosters/split").build());
        registerResources(Resource.builder(BenchmarkTest00299.class).path("/seasons/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00364.class).path("/subscriptions/notify").build());
        registerResources(Resource.builder(BenchmarkTest00011.class).path("/subscriptions/show").build());
        registerResources(Resource.builder(BenchmarkTest00322.class).path("/tasks/pin").build());
        registerResources(Resource.builder(BenchmarkTest00018.class).path("/tasks/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00199.class).path("/teams/pause").build());
        registerResources(Resource.builder(BenchmarkTest00339.class).path("/tenants/rate").build());
        registerResources(Resource.builder(BenchmarkTest00448.class).path("/tickets/summarize").build());
        registerResources(Resource.builder(BenchmarkTest00503.class).path("/timesheets/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00517.class).path("/transfers/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00382.class).path("/transfers/settle").build());
        registerResources(Resource.builder(BenchmarkTest00116.class).path("/units/assign").build());
        registerResources(Resource.builder(BenchmarkTest00424.class).path("/units/split").build());
        registerResources(Resource.builder(BenchmarkTest00056.class).path("/units/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00094.class).path("/venues/confirm").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/venues/publish").build());
        registerResources(Resource.builder(BenchmarkTest00341.class).path("/venues/rate").build());
        registerResources(Resource.builder(BenchmarkTest00568.class).path("/visits/show").build());
        registerResources(Resource.builder(BenchmarkTest00332.class).path("/warehouses/submit").build());
        registerResources(Resource.builder(BenchmarkTest00320.class).path("/wishlists/track").build());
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
