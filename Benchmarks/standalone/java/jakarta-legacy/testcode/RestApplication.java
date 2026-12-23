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
        BenchmarkTest00009.class,
        BenchmarkTest00013.class,
        BenchmarkTest00016.class,
        BenchmarkTest00018.class,
        BenchmarkTest00025.class,
        BenchmarkTest00028.class,
        BenchmarkTest00033.class,
        BenchmarkTest00043.class,
        BenchmarkTest00044.class,
        BenchmarkTest00047.class,
        BenchmarkTest00049.class,
        BenchmarkTest00055.class,
        BenchmarkTest00059.class,
        BenchmarkTest00063.class,
        BenchmarkTest00065.class,
        BenchmarkTest00066.class,
        BenchmarkTest00068.class,
        BenchmarkTest00073.class,
        BenchmarkTest00074.class,
        BenchmarkTest00077.class,
        BenchmarkTest00078.class,
        BenchmarkTest00079.class,
        BenchmarkTest00083.class,
        BenchmarkTest00087.class,
        BenchmarkTest00094.class,
        BenchmarkTest00097.class,
        BenchmarkTest00108.class,
        BenchmarkTest00112.class,
        BenchmarkTest00115.class,
        BenchmarkTest00120.class,
        BenchmarkTest00121.class,
        BenchmarkTest00123.class,
        BenchmarkTest00134.class,
        BenchmarkTest00136.class,
        BenchmarkTest00141.class,
        BenchmarkTest00144.class,
        BenchmarkTest00148.class,
        BenchmarkTest00151.class,
        BenchmarkTest00155.class,
        BenchmarkTest00159.class,
        BenchmarkTest00164.class,
        BenchmarkTest00167.class,
        BenchmarkTest00173.class,
        BenchmarkTest00183.class,
        BenchmarkTest00184.class,
        BenchmarkTest00191.class,
        BenchmarkTest00196.class,
        BenchmarkTest00198.class,
        BenchmarkTest00200.class,
        BenchmarkTest00203.class,
        BenchmarkTest00209.class,
        BenchmarkTest00210.class,
        BenchmarkTest00221.class,
        BenchmarkTest00222.class,
        BenchmarkTest00227.class,
        BenchmarkTest00229.class,
        BenchmarkTest00238.class,
        BenchmarkTest00245.class,
        BenchmarkTest00247.class,
        BenchmarkTest00249.class,
        BenchmarkTest00253.class,
        BenchmarkTest00261.class,
        BenchmarkTest00265.class,
        BenchmarkTest00267.class,
        BenchmarkTest00272.class,
        BenchmarkTest00274.class,
        BenchmarkTest00275.class,
        BenchmarkTest00277.class,
        BenchmarkTest00278.class,
        BenchmarkTest00280.class,
        BenchmarkTest00283.class,
        BenchmarkTest00284.class,
        BenchmarkTest00290.class,
        BenchmarkTest00291.class,
        BenchmarkTest00298.class,
        BenchmarkTest00299.class,
        BenchmarkTest00306.class,
        BenchmarkTest00311.class,
        BenchmarkTest00318.class,
        BenchmarkTest00327.class,
        BenchmarkTest00329.class,
        BenchmarkTest00330.class,
        BenchmarkTest00333.class,
        BenchmarkTest00335.class,
        BenchmarkTest00339.class,
        BenchmarkTest00346.class,
        BenchmarkTest00350.class,
        BenchmarkTest00352.class,
        BenchmarkTest00353.class,
        BenchmarkTest00359.class,
        BenchmarkTest00360.class,
        BenchmarkTest00362.class,
        BenchmarkTest00364.class,
        BenchmarkTest00365.class,
        BenchmarkTest00367.class,
        BenchmarkTest00368.class,
        BenchmarkTest00373.class,
        BenchmarkTest00383.class,
        BenchmarkTest00385.class,
        BenchmarkTest00387.class,
        BenchmarkTest00389.class,
        BenchmarkTest00391.class,
        BenchmarkTest00392.class,
        BenchmarkTest00397.class,
        BenchmarkTest00403.class,
        BenchmarkTest00404.class,
        BenchmarkTest00405.class,
        BenchmarkTest00406.class,
        BenchmarkTest00409.class,
        BenchmarkTest00410.class,
        BenchmarkTest00421.class,
        BenchmarkTest00424.class,
        BenchmarkTest00425.class,
        BenchmarkTest00429.class,
        BenchmarkTest00436.class,
        BenchmarkTest00443.class,
        BenchmarkTest00446.class,
        BenchmarkTest00453.class,
        BenchmarkTest00454.class,
        BenchmarkTest00463.class,
        BenchmarkTest00464.class,
        BenchmarkTest00469.class,
        BenchmarkTest00470.class,
        BenchmarkTest00474.class,
        BenchmarkTest00481.class,
        BenchmarkTest00482.class,
        BenchmarkTest00485.class,
        BenchmarkTest00489.class,
        BenchmarkTest00492.class,
        BenchmarkTest00495.class,
        BenchmarkTest00501.class,
        BenchmarkTest00503.class,
        BenchmarkTest00519.class,
        BenchmarkTest00522.class,
        BenchmarkTest00527.class,
        BenchmarkTest00530.class,
        BenchmarkTest00532.class,
        BenchmarkTest00535.class,
        BenchmarkTest00540.class,
        BenchmarkTest00542.class,
        BenchmarkTest00551.class,
        BenchmarkTest00557.class,
        BenchmarkTest00560.class,
        BenchmarkTest00565.class,
        BenchmarkTest00567.class,
        BenchmarkTest00568.class,
        BenchmarkTest00571.class,
        BenchmarkTest00572.class,
        BenchmarkTest00575.class,
    };

    private static final Class<?>[] PROVIDER_HOSTS = {
        BenchmarkTest00001.class,
        BenchmarkTest00002.class,
        BenchmarkTest00005.class,
        BenchmarkTest00006.class,
        BenchmarkTest00007.class,
        BenchmarkTest00010.class,
        BenchmarkTest00011.class,
        BenchmarkTest00012.class,
        BenchmarkTest00014.class,
        BenchmarkTest00015.class,
        BenchmarkTest00017.class,
        BenchmarkTest00019.class,
        BenchmarkTest00022.class,
        BenchmarkTest00024.class,
        BenchmarkTest00026.class,
        BenchmarkTest00027.class,
        BenchmarkTest00029.class,
        BenchmarkTest00030.class,
        BenchmarkTest00035.class,
        BenchmarkTest00036.class,
        BenchmarkTest00038.class,
        BenchmarkTest00039.class,
        BenchmarkTest00041.class,
        BenchmarkTest00045.class,
        BenchmarkTest00046.class,
        BenchmarkTest00048.class,
        BenchmarkTest00050.class,
        BenchmarkTest00051.class,
        BenchmarkTest00052.class,
        BenchmarkTest00054.class,
        BenchmarkTest00058.class,
        BenchmarkTest00060.class,
        BenchmarkTest00061.class,
        BenchmarkTest00062.class,
        BenchmarkTest00064.class,
        BenchmarkTest00069.class,
        BenchmarkTest00070.class,
        BenchmarkTest00071.class,
        BenchmarkTest00075.class,
        BenchmarkTest00076.class,
        BenchmarkTest00082.class,
        BenchmarkTest00084.class,
        BenchmarkTest00086.class,
        BenchmarkTest00088.class,
        BenchmarkTest00090.class,
        BenchmarkTest00092.class,
        BenchmarkTest00093.class,
        BenchmarkTest00095.class,
        BenchmarkTest00096.class,
        BenchmarkTest00101.class,
        BenchmarkTest00102.class,
        BenchmarkTest00106.class,
        BenchmarkTest00107.class,
        BenchmarkTest00109.class,
        BenchmarkTest00111.class,
        BenchmarkTest00113.class,
        BenchmarkTest00114.class,
        BenchmarkTest00116.class,
        BenchmarkTest00117.class,
        BenchmarkTest00118.class,
        BenchmarkTest00119.class,
        BenchmarkTest00122.class,
        BenchmarkTest00124.class,
        BenchmarkTest00126.class,
        BenchmarkTest00127.class,
        BenchmarkTest00128.class,
        BenchmarkTest00129.class,
        BenchmarkTest00131.class,
        BenchmarkTest00132.class,
        BenchmarkTest00133.class,
        BenchmarkTest00135.class,
        BenchmarkTest00137.class,
        BenchmarkTest00138.class,
        BenchmarkTest00139.class,
        BenchmarkTest00142.class,
        BenchmarkTest00143.class,
        BenchmarkTest00145.class,
        BenchmarkTest00146.class,
        BenchmarkTest00147.class,
        BenchmarkTest00149.class,
        BenchmarkTest00152.class,
        BenchmarkTest00153.class,
        BenchmarkTest00154.class,
        BenchmarkTest00156.class,
        BenchmarkTest00157.class,
        BenchmarkTest00161.class,
        BenchmarkTest00162.class,
        BenchmarkTest00163.class,
        BenchmarkTest00165.class,
        BenchmarkTest00166.class,
        BenchmarkTest00168.class,
        BenchmarkTest00169.class,
        BenchmarkTest00170.class,
        BenchmarkTest00171.class,
        BenchmarkTest00172.class,
        BenchmarkTest00174.class,
        BenchmarkTest00175.class,
        BenchmarkTest00176.class,
        BenchmarkTest00177.class,
        BenchmarkTest00178.class,
        BenchmarkTest00179.class,
        BenchmarkTest00180.class,
        BenchmarkTest00181.class,
        BenchmarkTest00185.class,
        BenchmarkTest00186.class,
        BenchmarkTest00187.class,
        BenchmarkTest00188.class,
        BenchmarkTest00189.class,
        BenchmarkTest00190.class,
        BenchmarkTest00193.class,
        BenchmarkTest00197.class,
        BenchmarkTest00199.class,
        BenchmarkTest00201.class,
        BenchmarkTest00202.class,
        BenchmarkTest00204.class,
        BenchmarkTest00205.class,
        BenchmarkTest00207.class,
        BenchmarkTest00212.class,
        BenchmarkTest00213.class,
        BenchmarkTest00214.class,
        BenchmarkTest00215.class,
        BenchmarkTest00216.class,
        BenchmarkTest00217.class,
        BenchmarkTest00218.class,
        BenchmarkTest00220.class,
        BenchmarkTest00223.class,
        BenchmarkTest00225.class,
        BenchmarkTest00226.class,
        BenchmarkTest00228.class,
        BenchmarkTest00230.class,
        BenchmarkTest00231.class,
        BenchmarkTest00232.class,
        BenchmarkTest00234.class,
        BenchmarkTest00235.class,
        BenchmarkTest00236.class,
        BenchmarkTest00237.class,
        BenchmarkTest00239.class,
        BenchmarkTest00240.class,
        BenchmarkTest00241.class,
        BenchmarkTest00242.class,
        BenchmarkTest00243.class,
        BenchmarkTest00244.class,
        BenchmarkTest00246.class,
        BenchmarkTest00248.class,
        BenchmarkTest00250.class,
        BenchmarkTest00251.class,
        BenchmarkTest00252.class,
        BenchmarkTest00255.class,
        BenchmarkTest00256.class,
        BenchmarkTest00257.class,
        BenchmarkTest00258.class,
        BenchmarkTest00259.class,
        BenchmarkTest00260.class,
        BenchmarkTest00264.class,
        BenchmarkTest00268.class,
        BenchmarkTest00269.class,
        BenchmarkTest00271.class,
        BenchmarkTest00273.class,
        BenchmarkTest00279.class,
        BenchmarkTest00281.class,
        BenchmarkTest00285.class,
        BenchmarkTest00286.class,
        BenchmarkTest00288.class,
        BenchmarkTest00292.class,
        BenchmarkTest00293.class,
        BenchmarkTest00294.class,
        BenchmarkTest00296.class,
        BenchmarkTest00297.class,
        BenchmarkTest00300.class,
        BenchmarkTest00301.class,
        BenchmarkTest00302.class,
        BenchmarkTest00303.class,
        BenchmarkTest00305.class,
        BenchmarkTest00307.class,
        BenchmarkTest00309.class,
        BenchmarkTest00310.class,
        BenchmarkTest00313.class,
        BenchmarkTest00315.class,
        BenchmarkTest00317.class,
        BenchmarkTest00319.class,
        BenchmarkTest00320.class,
        BenchmarkTest00321.class,
        BenchmarkTest00322.class,
        BenchmarkTest00323.class,
        BenchmarkTest00324.class,
        BenchmarkTest00325.class,
        BenchmarkTest00326.class,
        BenchmarkTest00328.class,
        BenchmarkTest00331.class,
        BenchmarkTest00332.class,
        BenchmarkTest00334.class,
        BenchmarkTest00336.class,
        BenchmarkTest00337.class,
        BenchmarkTest00338.class,
        BenchmarkTest00340.class,
        BenchmarkTest00341.class,
        BenchmarkTest00342.class,
        BenchmarkTest00344.class,
        BenchmarkTest00345.class,
        BenchmarkTest00347.class,
        BenchmarkTest00348.class,
        BenchmarkTest00351.class,
        BenchmarkTest00354.class,
        BenchmarkTest00355.class,
        BenchmarkTest00356.class,
        BenchmarkTest00357.class,
        BenchmarkTest00358.class,
        BenchmarkTest00361.class,
        BenchmarkTest00363.class,
        BenchmarkTest00366.class,
        BenchmarkTest00370.class,
        BenchmarkTest00371.class,
        BenchmarkTest00372.class,
        BenchmarkTest00376.class,
        BenchmarkTest00380.class,
        BenchmarkTest00382.class,
        BenchmarkTest00384.class,
        BenchmarkTest00386.class,
        BenchmarkTest00390.class,
        BenchmarkTest00393.class,
        BenchmarkTest00394.class,
        BenchmarkTest00396.class,
        BenchmarkTest00398.class,
        BenchmarkTest00399.class,
        BenchmarkTest00400.class,
        BenchmarkTest00401.class,
        BenchmarkTest00407.class,
        BenchmarkTest00408.class,
        BenchmarkTest00411.class,
        BenchmarkTest00412.class,
        BenchmarkTest00413.class,
        BenchmarkTest00414.class,
        BenchmarkTest00415.class,
        BenchmarkTest00416.class,
        BenchmarkTest00417.class,
        BenchmarkTest00418.class,
        BenchmarkTest00422.class,
        BenchmarkTest00423.class,
        BenchmarkTest00426.class,
        BenchmarkTest00427.class,
        BenchmarkTest00428.class,
        BenchmarkTest00432.class,
        BenchmarkTest00433.class,
        BenchmarkTest00435.class,
        BenchmarkTest00437.class,
        BenchmarkTest00438.class,
        BenchmarkTest00440.class,
        BenchmarkTest00442.class,
        BenchmarkTest00444.class,
        BenchmarkTest00447.class,
        BenchmarkTest00448.class,
        BenchmarkTest00449.class,
        BenchmarkTest00450.class,
        BenchmarkTest00451.class,
        BenchmarkTest00452.class,
        BenchmarkTest00458.class,
        BenchmarkTest00460.class,
        BenchmarkTest00462.class,
        BenchmarkTest00466.class,
        BenchmarkTest00467.class,
        BenchmarkTest00468.class,
        BenchmarkTest00471.class,
        BenchmarkTest00472.class,
        BenchmarkTest00473.class,
        BenchmarkTest00475.class,
        BenchmarkTest00476.class,
        BenchmarkTest00477.class,
        BenchmarkTest00478.class,
        BenchmarkTest00479.class,
        BenchmarkTest00480.class,
        BenchmarkTest00483.class,
        BenchmarkTest00484.class,
        BenchmarkTest00487.class,
        BenchmarkTest00488.class,
        BenchmarkTest00490.class,
        BenchmarkTest00491.class,
        BenchmarkTest00493.class,
        BenchmarkTest00497.class,
        BenchmarkTest00498.class,
        BenchmarkTest00502.class,
        BenchmarkTest00504.class,
        BenchmarkTest00505.class,
        BenchmarkTest00506.class,
        BenchmarkTest00507.class,
        BenchmarkTest00508.class,
        BenchmarkTest00509.class,
        BenchmarkTest00510.class,
        BenchmarkTest00511.class,
        BenchmarkTest00512.class,
        BenchmarkTest00513.class,
        BenchmarkTest00514.class,
        BenchmarkTest00515.class,
        BenchmarkTest00516.class,
        BenchmarkTest00517.class,
        BenchmarkTest00520.class,
        BenchmarkTest00521.class,
        BenchmarkTest00523.class,
        BenchmarkTest00524.class,
        BenchmarkTest00525.class,
        BenchmarkTest00526.class,
        BenchmarkTest00528.class,
        BenchmarkTest00529.class,
        BenchmarkTest00533.class,
        BenchmarkTest00534.class,
        BenchmarkTest00537.class,
        BenchmarkTest00539.class,
        BenchmarkTest00543.class,
        BenchmarkTest00544.class,
        BenchmarkTest00545.class,
        BenchmarkTest00546.class,
        BenchmarkTest00547.class,
        BenchmarkTest00548.class,
        BenchmarkTest00549.class,
        BenchmarkTest00550.class,
        BenchmarkTest00552.class,
        BenchmarkTest00553.class,
        BenchmarkTest00554.class,
        BenchmarkTest00556.class,
        BenchmarkTest00558.class,
        BenchmarkTest00559.class,
        BenchmarkTest00561.class,
        BenchmarkTest00563.class,
        BenchmarkTest00564.class,
        BenchmarkTest00566.class,
        BenchmarkTest00569.class,
        BenchmarkTest00570.class,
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
        registerResources(singleton("/addresses/restore", BenchmarkTest00186::new));
        registerResources(singleton("/agreements/lock", BenchmarkTest00228::new));
        registerResources(singleton("/agreements/resume", BenchmarkTest00166::new));
        registerResources(singleton("/articles/notify", BenchmarkTest00255::new));
        registerResources(singleton("/articles/update", BenchmarkTest00024::new));
        registerResources(singleton("/badges/detail", BenchmarkTest00239::new));
        registerResources(singleton("/badges/track", BenchmarkTest00131::new));
        registerResources(singleton("/benefits/pause", BenchmarkTest00442::new));
        registerResources(singleton("/bids/merge", BenchmarkTest00498::new));
        registerResources(singleton("/branches/publish", BenchmarkTest00102::new));
        registerResources(singleton("/carriers/rank", BenchmarkTest00069::new));
        registerResources(singleton("/carts/split", BenchmarkTest00564::new));
        registerResources(singleton("/categories/track", BenchmarkTest00307::new));
        registerResources(singleton("/claims/tally", BenchmarkTest00342::new));
        registerResources(singleton("/collections/duplicate", BenchmarkTest00412::new));
        registerResources(singleton("/contacts/extend", BenchmarkTest00095::new));
        registerResources(singleton("/coupons/review", BenchmarkTest00533::new));
        registerResources(singleton("/customers/publish", BenchmarkTest00345::new));
        registerResources(singleton("/departments/price", BenchmarkTest00015::new));
        registerResources(singleton("/devices/batch", BenchmarkTest00017::new));
        registerResources(singleton("/devices/estimate", BenchmarkTest00288::new));
        registerResources(singleton("/devices/resume", BenchmarkTest00214::new));
        registerResources(singleton("/discounts/extend", BenchmarkTest00509::new));
        registerResources(singleton("/donations/unlock", BenchmarkTest00524::new));
        registerResources(singleton("/drivers/settle", BenchmarkTest00569::new));
        registerResources(singleton("/estimates/lock", BenchmarkTest00232::new));
        registerResources(singleton("/estimates/update", BenchmarkTest00502::new));
        registerResources(singleton("/events/detail", BenchmarkTest00478::new));
        registerResources(singleton("/facilities/pause", BenchmarkTest00550::new));
        registerResources(singleton("/facilities/price", BenchmarkTest00358::new));
        registerResources(singleton("/fleets/rank", BenchmarkTest00433::new));
        registerResources(singleton("/grants/confirm", BenchmarkTest00449::new));
        registerResources(singleton("/grants/extend", BenchmarkTest00414::new));
        registerResources(singleton("/guests/suspend", BenchmarkTest00332::new));
        registerResources(singleton("/guests/update", BenchmarkTest00114::new));
        registerResources(singleton("/inspections/activate", BenchmarkTest00174::new));
        registerResources(singleton("/inspections/reconcile", BenchmarkTest00058::new));
        registerResources(singleton("/inspections/resume", BenchmarkTest00285::new));
        registerResources(singleton("/invoices/rank", BenchmarkTest00484::new));
        registerResources(singleton("/invoices/unlock", BenchmarkTest00525::new));
        registerResources(singleton("/jobs/lock", BenchmarkTest00529::new));
        registerResources(singleton("/kits/suspend", BenchmarkTest00411::new));
        registerResources(singleton("/leases/price", BenchmarkTest00178::new));
        registerResources(singleton("/leases/publish", BenchmarkTest00309::new));
        registerResources(singleton("/listings/cancel", BenchmarkTest00528::new));
        registerResources(singleton("/listings/schedule", BenchmarkTest00220::new));
        registerResources(singleton("/listings/split", BenchmarkTest00084::new));
        registerResources(singleton("/locations/review", BenchmarkTest00384::new));
        registerResources(singleton("/memberships/settle", BenchmarkTest00354::new));
        registerResources(singleton("/menus/reconcile", BenchmarkTest00556::new));
        registerResources(singleton("/milestones/approve", BenchmarkTest00515::new));
        registerResources(singleton("/milestones/suspend", BenchmarkTest00157::new));
        registerResources(singleton("/parcels/prioritize", BenchmarkTest00294::new));
        registerResources(singleton("/partners/list", BenchmarkTest00386::new));
        registerResources(singleton("/payouts/review", BenchmarkTest00054::new));
        registerResources(singleton("/periods/track", BenchmarkTest00471::new));
        registerResources(singleton("/plans/publish", BenchmarkTest00216::new));
        registerResources(singleton("/pledges/summarize", BenchmarkTest00045::new));
        registerResources(singleton("/portfolios/close", BenchmarkTest00293::new));
        registerResources(singleton("/positions/pin", BenchmarkTest00347::new));
        registerResources(singleton("/positions/transfer", BenchmarkTest00264::new));
        registerResources(singleton("/prescriptions/settle", BenchmarkTest00517::new));
        registerResources(singleton("/prescriptions/submit", BenchmarkTest00514::new));
        registerResources(singleton("/prices/submit", BenchmarkTest00426::new));
        registerResources(singleton("/prices/transfer", BenchmarkTest00448::new));
        registerResources(singleton("/projects/publish", BenchmarkTest00185::new));
        registerResources(singleton("/projects/submit", BenchmarkTest00071::new));
        registerResources(singleton("/promotions/batch", BenchmarkTest00281::new));
        registerResources(singleton("/promotions/reconcile", BenchmarkTest00252::new));
        registerResources(singleton("/purchases/lock", BenchmarkTest00458::new));
        registerResources(singleton("/purchases/unlock", BenchmarkTest00124::new));
        registerResources(singleton("/quotes/plan", BenchmarkTest00355::new));
        registerResources(singleton("/quotes/prioritize", BenchmarkTest00493::new));
        registerResources(singleton("/quotes/rate", BenchmarkTest00423::new));
        registerResources(singleton("/receipts/list", BenchmarkTest00340::new));
        registerResources(singleton("/receipts/pin", BenchmarkTest00154::new));
        registerResources(singleton("/refunds/transfer", BenchmarkTest00027::new));
        registerResources(singleton("/registrations/merge", BenchmarkTest00001::new));
        registerResources(singleton("/rentals/track", BenchmarkTest00117::new));
        registerResources(singleton("/returns/rank", BenchmarkTest00462::new));
        registerResources(singleton("/seasons/prioritize", BenchmarkTest00472::new));
        registerResources(singleton("/seasons/settle", BenchmarkTest00417::new));
        registerResources(singleton("/segments/submit", BenchmarkTest00334::new));
        registerResources(singleton("/stores/estimate", BenchmarkTest00361::new));
        registerResources(singleton("/tasks/review", BenchmarkTest00126::new));
        registerResources(singleton("/teams/track", BenchmarkTest00092::new));
        registerResources(singleton("/tenants/duplicate", BenchmarkTest00447::new));
        registerResources(singleton("/tickets/price", BenchmarkTest00215::new));
        registerResources(singleton("/timesheets/activate", BenchmarkTest00297::new));
        registerResources(singleton("/transfers/activate", BenchmarkTest00064::new));
        registerResources(singleton("/trips/summarize", BenchmarkTest00052::new));
        registerResources(singleton("/units/estimate", BenchmarkTest00483::new));
        registerResources(singleton("/visits/pin", BenchmarkTest00320::new));
        registerResources(singleton("/visits/summarize", BenchmarkTest00370::new));
        registerResources(singleton("/warranties/finalize", BenchmarkTest00014::new));
        registerResources(singleton("/warranties/pause", BenchmarkTest00127::new));
        registerResources(singleton("/workorders/pin", BenchmarkTest00096::new));
        registerResources(singleton("/workorders/unlock", BenchmarkTest00062::new));
        registerResources(locator("/accounts/confirm", () -> BenchmarkTest00337.class));
        registerResources(locator("/accounts/reconcile", () -> BenchmarkTest00539.class));
        registerResources(locator("/allocations/hold", () -> BenchmarkTest00257.class));
        registerResources(locator("/allocations/show", () -> BenchmarkTest00301.class));
        registerResources(locator("/appointments/settle", () -> BenchmarkTest00376.class));
        registerResources(locator("/appointments/split", () -> BenchmarkTest00400.class));
        registerResources(locator("/articles/publish", () -> BenchmarkTest00559.class));
        registerResources(locator("/articles/reconcile", () -> BenchmarkTest00181.class));
        registerResources(locator("/assets/list", () -> BenchmarkTest00225.class));
        registerResources(locator("/badges/notify", () -> BenchmarkTest00326.class));
        registerResources(locator("/batches/duplicate", () -> BenchmarkTest00547.class));
        registerResources(locator("/batches/prioritize", () -> BenchmarkTest00325.class));
        registerResources(locator("/budgets/extend", () -> BenchmarkTest00357.class));
        registerResources(locator("/campaigns/finalize", () -> BenchmarkTest00201.class));
        registerResources(locator("/categories/approve", () -> BenchmarkTest00213.class));
        registerResources(locator("/channels/lock", () -> BenchmarkTest00172.class));
        registerResources(locator("/channels/split", () -> BenchmarkTest00393.class));
        registerResources(locator("/collections/rate", () -> BenchmarkTest00170.class));
        registerResources(locator("/contracts/duplicate", () -> BenchmarkTest00113.class));
        registerResources(locator("/contracts/lock", () -> BenchmarkTest00323.class));
        registerResources(locator("/contracts/suspend", () -> BenchmarkTest00427.class));
        registerResources(locator("/contracts/tally", () -> BenchmarkTest00036.class));
        registerResources(locator("/coupons/plan", () -> BenchmarkTest00259.class));
        registerResources(locator("/coupons/tally", () -> BenchmarkTest00336.class));
        registerResources(locator("/courses/reserve", () -> BenchmarkTest00394.class));
        registerResources(locator("/courses/settle", () -> BenchmarkTest00076.class));
        registerResources(locator("/customers/estimate", () -> BenchmarkTest00002.class));
        registerResources(locator("/deliveries/review", () -> BenchmarkTest00070.class));
        registerResources(locator("/deliveries/settle", () -> BenchmarkTest00341.class));
        registerResources(locator("/departments/summarize", () -> BenchmarkTest00133.class));
        registerResources(locator("/deposits/pin", () -> BenchmarkTest00269.class));
        registerResources(locator("/devices/unlock", () -> BenchmarkTest00418.class));
        registerResources(locator("/discounts/hold", () -> BenchmarkTest00544.class));
        registerResources(locator("/discounts/publish", () -> BenchmarkTest00199.class));
        registerResources(locator("/discounts/restore", () -> BenchmarkTest00116.class));
        registerResources(locator("/discounts/review", () -> BenchmarkTest00010.class));
        registerResources(locator("/dispatches/confirm", () -> BenchmarkTest00468.class));
        registerResources(locator("/donations/archive", () -> BenchmarkTest00246.class));
        registerResources(locator("/donations/lock", () -> BenchmarkTest00118.class));
        registerResources(locator("/drivers/cancel", () -> BenchmarkTest00537.class));
        registerResources(locator("/enrollments/activate", () -> BenchmarkTest00226.class));
        registerResources(locator("/enrollments/pause", () -> BenchmarkTest00520.class));
        registerResources(locator("/estimates/finalize", () -> BenchmarkTest00075.class));
        registerResources(locator("/estimates/summarize", () -> BenchmarkTest00048.class));
        registerResources(locator("/events/publish", () -> BenchmarkTest00163.class));
        registerResources(locator("/events/rate", () -> BenchmarkTest00137.class));
        registerResources(locator("/events/update", () -> BenchmarkTest00534.class));
        registerResources(locator("/expenses/confirm", () -> BenchmarkTest00026.class));
        registerResources(locator("/expenses/summarize", () -> BenchmarkTest00473.class));
        registerResources(locator("/facilities/unlock", () -> BenchmarkTest00153.class));
        registerResources(locator("/fleets/reschedule", () -> BenchmarkTest00401.class));
        registerResources(locator("/fleets/summarize", () -> BenchmarkTest00142.class));
        registerResources(locator("/forecasts/restore", () -> BenchmarkTest00460.class));
        registerResources(locator("/fulfillments/notify", () -> BenchmarkTest00566.class));
        registerResources(locator("/grants/prioritize", () -> BenchmarkTest00223.class));
        registerResources(locator("/grants/unlock", () -> BenchmarkTest00190.class));
        registerResources(locator("/guests/finalize", () -> BenchmarkTest00268.class));
        registerResources(locator("/guests/publish", () -> BenchmarkTest00319.class));
        registerResources(locator("/guests/summarize", () -> BenchmarkTest00296.class));
        registerResources(locator("/inspections/archive", () -> BenchmarkTest00479.class));
        registerResources(locator("/invoices/assign", () -> BenchmarkTest00549.class));
        registerResources(locator("/invoices/batch", () -> BenchmarkTest00039.class));
        registerResources(locator("/invoices/notify", () -> BenchmarkTest00168.class));
        registerResources(locator("/leads/plan", () -> BenchmarkTest00061.class));
        registerResources(locator("/leases/unlock", () -> BenchmarkTest00165.class));
        registerResources(locator("/lessons/confirm", () -> BenchmarkTest00242.class));
        registerResources(locator("/listings/merge", () -> BenchmarkTest00193.class));
        registerResources(locator("/loans/create", () -> BenchmarkTest00286.class));
        registerResources(locator("/locations/resume", () -> BenchmarkTest00505.class));
        registerResources(locator("/milestones/price", () -> BenchmarkTest00202.class));
        registerResources(locator("/partners/unlock", () -> BenchmarkTest00428.class));
        registerResources(locator("/payments/approve", () -> BenchmarkTest00237.class));
        registerResources(locator("/payouts/assign", () -> BenchmarkTest00179.class));
        registerResources(locator("/periods/approve", () -> BenchmarkTest00497.class));
        registerResources(locator("/periods/reopen", () -> BenchmarkTest00545.class));
        registerResources(locator("/periods/reschedule", () -> BenchmarkTest00187.class));
        registerResources(locator("/plans/rate", () -> BenchmarkTest00466.class));
        registerResources(locator("/plans/settle", () -> BenchmarkTest00317.class));
        registerResources(locator("/positions/confirm", () -> BenchmarkTest00305.class));
        registerResources(locator("/positions/finalize", () -> BenchmarkTest00451.class));
        registerResources(locator("/positions/price", () -> BenchmarkTest00452.class));
        registerResources(locator("/positions/summarize", () -> BenchmarkTest00171.class));
        registerResources(locator("/prescriptions/reconcile", () -> BenchmarkTest00475.class));
        registerResources(locator("/prescriptions/suspend", () -> BenchmarkTest00231.class));
        registerResources(locator("/prices/create", () -> BenchmarkTest00558.class));
        registerResources(locator("/prices/extend", () -> BenchmarkTest00258.class));
        registerResources(locator("/prices/merge", () -> BenchmarkTest00300.class));
        registerResources(locator("/prices/plan", () -> BenchmarkTest00554.class));
        registerResources(locator("/prices/reassign", () -> BenchmarkTest00035.class));
        registerResources(locator("/purchases/batch", () -> BenchmarkTest00273.class));
        registerResources(locator("/quotes/cancel", () -> BenchmarkTest00106.class));
        registerResources(locator("/refunds/detail", () -> BenchmarkTest00563.class));
        registerResources(locator("/refunds/price", () -> BenchmarkTest00038.class));
        registerResources(locator("/registrations/reserve", () -> BenchmarkTest00111.class));
        registerResources(locator("/reservations/confirm", () -> BenchmarkTest00235.class));
        registerResources(locator("/returns/submit", () -> BenchmarkTest00415.class));
        registerResources(locator("/reviews/batch", () -> BenchmarkTest00356.class));
        registerResources(locator("/reviews/track", () -> BenchmarkTest00177.class));
        registerResources(locator("/rewards/reschedule", () -> BenchmarkTest00331.class));
        registerResources(locator("/rosters/rate", () -> BenchmarkTest00371.class));
        registerResources(locator("/shifts/cancel", () -> BenchmarkTest00526.class));
        registerResources(locator("/shifts/suspend", () -> BenchmarkTest00162.class));
        registerResources(locator("/shipments/approve", () -> BenchmarkTest00576.class));
        registerResources(locator("/shipments/duplicate", () -> BenchmarkTest00197.class));
        registerResources(locator("/stores/extend", () -> BenchmarkTest00176.class));
        registerResources(locator("/subscriptions/price", () -> BenchmarkTest00122.class));
        registerResources(locator("/subscriptions/reconcile", () -> BenchmarkTest00256.class));
        registerResources(locator("/surveys/reschedule", () -> BenchmarkTest00169.class));
        registerResources(locator("/tasks/lock", () -> BenchmarkTest00363.class));
        registerResources(locator("/tasks/reschedule", () -> BenchmarkTest00119.class));
        registerResources(locator("/teams/unlock", () -> BenchmarkTest00218.class));
        registerResources(locator("/terms/confirm", () -> BenchmarkTest00440.class));
        registerResources(locator("/terms/merge", () -> BenchmarkTest00046.class));
        registerResources(locator("/terms/price", () -> BenchmarkTest00260.class));
        registerResources(locator("/tickets/reschedule", () -> BenchmarkTest00090.class));
        registerResources(locator("/timesheets/tally", () -> BenchmarkTest00005.class));
        registerResources(locator("/tours/suspend", () -> BenchmarkTest00030.class));
        registerResources(locator("/transfers/tally", () -> BenchmarkTest00313.class));
        registerResources(locator("/vehicles/list", () -> BenchmarkTest00248.class));
        registerResources(locator("/venues/approve", () -> BenchmarkTest00407.class));
        registerResources(locator("/venues/cancel", () -> BenchmarkTest00382.class));
        registerResources(locator("/venues/duplicate", () -> BenchmarkTest00019.class));
        registerResources(locator("/visits/suspend", () -> BenchmarkTest00205.class));
        registerResources(locator("/visits/transfer", () -> BenchmarkTest00512.class));
        registerResources(locator("/vouchers/plan", () -> BenchmarkTest00328.class));
        registerResources(locator("/vouchers/publish", () -> BenchmarkTest00491.class));
        registerResources(locator("/warehouses/batch", () -> BenchmarkTest00007.class));
        registerResources(locator("/warranties/merge", () -> BenchmarkTest00244.class));
        registerResources(locator("/warranties/unlock", () -> BenchmarkTest00207.class));
        registerResources(locator("/wishlists/extend", () -> BenchmarkTest00060.class));
        registerResources(locator("/wishlists/rate", () -> BenchmarkTest00082.class));
        registerResources(locator("/wishlists/track", () -> BenchmarkTest00135.class));
        registerResources(locator("/workorders/extend", () -> BenchmarkTest00507.class));
        registerResources(locator("/workorders/reassign", () -> BenchmarkTest00366.class));
        mountAt("/accounts/notify", BenchmarkTest00081.class);
        mountAt("/agreements/unlock", BenchmarkTest00314.class);
        mountAt("/articles/reschedule", BenchmarkTest00369.class);
        mountAt("/articles/split", BenchmarkTest00456.class);
        mountAt("/assets/hold", BenchmarkTest00536.class);
        mountAt("/balances/batch", BenchmarkTest00099.class);
        mountAt("/balances/pin", BenchmarkTest00194.class);
        mountAt("/benefits/update", BenchmarkTest00420.class);
        mountAt("/bids/lock", BenchmarkTest00431.class);
        mountAt("/bookings/review", BenchmarkTest00254.class);
        mountAt("/branches/lock", BenchmarkTest00276.class);
        mountAt("/branches/suspend", BenchmarkTest00461.class);
        mountAt("/branches/tally", BenchmarkTest00140.class);
        mountAt("/budgets/activate", BenchmarkTest00004.class);
        mountAt("/budgets/pause", BenchmarkTest00003.class);
        mountAt("/campaigns/review", BenchmarkTest00381.class);
        mountAt("/collections/summarize", BenchmarkTest00130.class);
        mountAt("/contacts/reopen", BenchmarkTest00262.class);
        mountAt("/contacts/reschedule", BenchmarkTest00125.class);
        mountAt("/contracts/reopen", BenchmarkTest00104.class);
        mountAt("/coupons/hold", BenchmarkTest00374.class);
        mountAt("/deliveries/archive", BenchmarkTest00282.class);
        mountAt("/deliveries/schedule", BenchmarkTest00289.class);
        mountAt("/deposits/suspend", BenchmarkTest00439.class);
        mountAt("/dispatches/duplicate", BenchmarkTest00042.class);
        mountAt("/enrollments/pin", BenchmarkTest00266.class);
        mountAt("/enrollments/settle", BenchmarkTest00195.class);
        mountAt("/events/rank", BenchmarkTest00192.class);
        mountAt("/forecasts/tally", BenchmarkTest00270.class);
        mountAt("/fulfillments/reserve", BenchmarkTest00158.class);
        mountAt("/fulfillments/update", BenchmarkTest00037.class);
        mountAt("/grants/reschedule", BenchmarkTest00496.class);
        mountAt("/guests/duplicate", BenchmarkTest00020.class);
        mountAt("/guests/reschedule", BenchmarkTest00057.class);
        mountAt("/invoices/lock", BenchmarkTest00457.class);
        mountAt("/invoices/reassign", BenchmarkTest00091.class);
        mountAt("/itineraries/reschedule", BenchmarkTest00455.class);
        mountAt("/jobs/finalize", BenchmarkTest00378.class);
        mountAt("/kits/unlock", BenchmarkTest00053.class);
        mountAt("/leads/resume", BenchmarkTest00219.class);
        mountAt("/lessons/submit", BenchmarkTest00445.class);
        mountAt("/lessons/unlock", BenchmarkTest00465.class);
        mountAt("/lots/summarize", BenchmarkTest00224.class);
        mountAt("/memberships/reconcile", BenchmarkTest00555.class);
        mountAt("/milestones/merge", BenchmarkTest00263.class);
        mountAt("/milestones/tally", BenchmarkTest00067.class);
        mountAt("/orders/summarize", BenchmarkTest00538.class);
        mountAt("/partners/duplicate", BenchmarkTest00211.class);
        mountAt("/patients/restore", BenchmarkTest00072.class);
        mountAt("/payouts/approve", BenchmarkTest00375.class);
        mountAt("/payouts/submit", BenchmarkTest00402.class);
        mountAt("/payouts/tally", BenchmarkTest00304.class);
        mountAt("/payouts/unlock", BenchmarkTest00312.class);
        mountAt("/plans/review", BenchmarkTest00494.class);
        mountAt("/pledges/assign", BenchmarkTest00182.class);
        mountAt("/positions/assign", BenchmarkTest00040.class);
        mountAt("/prescriptions/pin", BenchmarkTest00150.class);
        mountAt("/programs/list", BenchmarkTest00110.class);
        mountAt("/programs/plan", BenchmarkTest00032.class);
        mountAt("/programs/submit", BenchmarkTest00233.class);
        mountAt("/projects/create", BenchmarkTest00089.class);
        mountAt("/projects/rank", BenchmarkTest00023.class);
        mountAt("/projects/transfer", BenchmarkTest00395.class);
        mountAt("/proposals/transfer", BenchmarkTest00377.class);
        mountAt("/purchases/reschedule", BenchmarkTest00160.class);
        mountAt("/purchases/review", BenchmarkTest00085.class);
        mountAt("/ratings/plan", BenchmarkTest00103.class);
        mountAt("/receipts/cancel", BenchmarkTest00098.class);
        mountAt("/receipts/publish", BenchmarkTest00100.class);
        mountAt("/refunds/pin", BenchmarkTest00105.class);
        mountAt("/registrations/confirm", BenchmarkTest00056.class);
        mountAt("/registrations/extend", BenchmarkTest00388.class);
        mountAt("/rentals/rank", BenchmarkTest00308.class);
        mountAt("/reservations/tally", BenchmarkTest00430.class);
        mountAt("/reservations/transfer", BenchmarkTest00343.class);
        mountAt("/returns/settle", BenchmarkTest00500.class);
        mountAt("/reviews/assign", BenchmarkTest00499.class);
        mountAt("/reviews/resume", BenchmarkTest00541.class);
        mountAt("/reviews/settle", BenchmarkTest00034.class);
        mountAt("/rosters/finalize", BenchmarkTest00287.class);
        mountAt("/shifts/estimate", BenchmarkTest00459.class);
        mountAt("/shifts/rank", BenchmarkTest00434.class);
        mountAt("/subscriptions/estimate", BenchmarkTest00531.class);
        mountAt("/suppliers/pause", BenchmarkTest00208.class);
        mountAt("/surveys/archive", BenchmarkTest00573.class);
        mountAt("/tickets/batch", BenchmarkTest00206.class);
        mountAt("/tickets/reserve", BenchmarkTest00021.class);
        mountAt("/tours/detail", BenchmarkTest00441.class);
        mountAt("/trainings/reopen", BenchmarkTest00518.class);
        mountAt("/transfers/rate", BenchmarkTest00295.class);
        mountAt("/units/archive", BenchmarkTest00080.class);
        mountAt("/units/pin", BenchmarkTest00419.class);
        mountAt("/vendors/confirm", BenchmarkTest00379.class);
        mountAt("/visits/tally", BenchmarkTest00486.class);
        mountAt("/warehouses/restore", BenchmarkTest00562.class);
        mountAt("/wishlists/confirm", BenchmarkTest00031.class);
        mountAt("/workorders/estimate", BenchmarkTest00349.class);
        mountAt("/workorders/reschedule", BenchmarkTest00316.class);
        registerResources(Resource.builder(BenchmarkTest00344.class).path("/agreements/archive").build());
        registerResources(Resource.builder(BenchmarkTest00480.class).path("/agreements/close").build());
        registerResources(Resource.builder(BenchmarkTest00236.class).path("/agreements/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00051.class).path("/agreements/hold").build());
        registerResources(Resource.builder(BenchmarkTest00321.class).path("/appointments/activate").build());
        registerResources(Resource.builder(BenchmarkTest00348.class).path("/appointments/approve").build());
        registerResources(Resource.builder(BenchmarkTest00477.class).path("/badges/publish").build());
        registerResources(Resource.builder(BenchmarkTest00086.class).path("/bids/pin").build());
        registerResources(Resource.builder(BenchmarkTest00292.class).path("/branches/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00510.class).path("/carriers/update").build());
        registerResources(Resource.builder(BenchmarkTest00240.class).path("/categories/estimate").build());
        registerResources(Resource.builder(BenchmarkTest00156.class).path("/channels/prioritize").build());
        registerResources(Resource.builder(BenchmarkTest00521.class).path("/channels/rank").build());
        registerResources(Resource.builder(BenchmarkTest00476.class).path("/claims/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00508.class).path("/claims/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00372.class).path("/clinics/pin").build());
        registerResources(Resource.builder(BenchmarkTest00302.class).path("/clinics/plan").build());
        registerResources(Resource.builder(BenchmarkTest00189.class).path("/contracts/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00435.class).path("/coupons/settle").build());
        registerResources(Resource.builder(BenchmarkTest00050.class).path("/coupons/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00546.class).path("/courses/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00487.class).path("/customers/assign").build());
        registerResources(Resource.builder(BenchmarkTest00109.class).path("/customers/merge").build());
        registerResources(Resource.builder(BenchmarkTest00147.class).path("/departments/hold").build());
        registerResources(Resource.builder(BenchmarkTest00548.class).path("/departments/lock").build());
        registerResources(Resource.builder(BenchmarkTest00175.class).path("/deposits/review").build());
        registerResources(Resource.builder(BenchmarkTest00139.class).path("/deposits/submit").build());
        registerResources(Resource.builder(BenchmarkTest00145.class).path("/discounts/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00444.class).path("/discounts/split").build());
        registerResources(Resource.builder(BenchmarkTest00408.class).path("/donations/merge").build());
        registerResources(Resource.builder(BenchmarkTest00490.class).path("/drivers/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00088.class).path("/enrollments/update").build());
        registerResources(Resource.builder(BenchmarkTest00138.class).path("/facilities/resume").build());
        registerResources(Resource.builder(BenchmarkTest00217.class).path("/facilities/tally").build());
        registerResources(Resource.builder(BenchmarkTest00152.class).path("/fleets/list").build());
        registerResources(Resource.builder(BenchmarkTest00149.class).path("/forecasts/assign").build());
        registerResources(Resource.builder(BenchmarkTest00279.class).path("/invoices/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00513.class).path("/jobs/restore").build());
        registerResources(Resource.builder(BenchmarkTest00230.class).path("/kits/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00504.class).path("/loans/tally").build());
        registerResources(Resource.builder(BenchmarkTest00467.class).path("/locations/archive").build());
        registerResources(Resource.builder(BenchmarkTest00315.class).path("/locations/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00241.class).path("/milestones/rank").build());
        registerResources(Resource.builder(BenchmarkTest00438.class).path("/packages/lock").build());
        registerResources(Resource.builder(BenchmarkTest00396.class).path("/packages/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00523.class).path("/packages/split").build());
        registerResources(Resource.builder(BenchmarkTest00437.class).path("/parcels/activate").build());
        registerResources(Resource.builder(BenchmarkTest00212.class).path("/parcels/close").build());
        registerResources(Resource.builder(BenchmarkTest00543.class).path("/partners/close").build());
        registerResources(Resource.builder(BenchmarkTest00161.class).path("/patients/rank").build());
        registerResources(Resource.builder(BenchmarkTest00012.class).path("/payments/create").build());
        registerResources(Resource.builder(BenchmarkTest00552.class).path("/payments/list").build());
        registerResources(Resource.builder(BenchmarkTest00413.class).path("/payouts/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00022.class).path("/payouts/reserve").build());
        registerResources(Resource.builder(BenchmarkTest00506.class).path("/pickups/activate").build());
        registerResources(Resource.builder(BenchmarkTest00107.class).path("/pickups/assign").build());
        registerResources(Resource.builder(BenchmarkTest00271.class).path("/pickups/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00188.class).path("/pledges/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00006.class).path("/prescriptions/resume").build());
        registerResources(Resource.builder(BenchmarkTest00398.class).path("/products/submit").build());
        registerResources(Resource.builder(BenchmarkTest00129.class).path("/products/update").build());
        registerResources(Resource.builder(BenchmarkTest00303.class).path("/projects/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00250.class).path("/proposals/plan").build());
        registerResources(Resource.builder(BenchmarkTest00399.class).path("/purchases/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00432.class).path("/purchases/notify").build());
        registerResources(Resource.builder(BenchmarkTest00553.class).path("/ratings/pause").build());
        registerResources(Resource.builder(BenchmarkTest00143.class).path("/receipts/unlock").build());
        registerResources(Resource.builder(BenchmarkTest00516.class).path("/refunds/suspend").build());
        registerResources(Resource.builder(BenchmarkTest00029.class).path("/refunds/tally").build());
        registerResources(Resource.builder(BenchmarkTest00338.class).path("/rewards/close").build());
        registerResources(Resource.builder(BenchmarkTest00011.class).path("/rewards/restore").build());
        registerResources(Resource.builder(BenchmarkTest00322.class).path("/rosters/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00101.class).path("/rosters/schedule").build());
        registerResources(Resource.builder(BenchmarkTest00251.class).path("/seasons/create").build());
        registerResources(Resource.builder(BenchmarkTest00324.class).path("/segments/extend").build());
        registerResources(Resource.builder(BenchmarkTest00351.class).path("/shipments/reconcile").build());
        registerResources(Resource.builder(BenchmarkTest00180.class).path("/subscriptions/archive").build());
        registerResources(Resource.builder(BenchmarkTest00416.class).path("/surveys/reassign").build());
        registerResources(Resource.builder(BenchmarkTest00422.class).path("/teams/rate").build());
        registerResources(Resource.builder(BenchmarkTest00450.class).path("/teams/reopen").build());
        registerResources(Resource.builder(BenchmarkTest00380.class).path("/terms/finalize").build());
        registerResources(Resource.builder(BenchmarkTest00128.class).path("/terms/update").build());
        registerResources(Resource.builder(BenchmarkTest00041.class).path("/tickets/archive").build());
        registerResources(Resource.builder(BenchmarkTest00561.class).path("/timesheets/notify").build());
        registerResources(Resource.builder(BenchmarkTest00093.class).path("/timesheets/resume").build());
        registerResources(Resource.builder(BenchmarkTest00204.class).path("/tours/close").build());
        registerResources(Resource.builder(BenchmarkTest00574.class).path("/tours/review").build());
        registerResources(Resource.builder(BenchmarkTest00390.class).path("/trainings/pin").build());
        registerResources(Resource.builder(BenchmarkTest00234.class).path("/trips/activate").build());
        registerResources(Resource.builder(BenchmarkTest00511.class).path("/trips/duplicate").build());
        registerResources(Resource.builder(BenchmarkTest00310.class).path("/vendors/transfer").build());
        registerResources(Resource.builder(BenchmarkTest00243.class).path("/venues/price").build());
        registerResources(Resource.builder(BenchmarkTest00146.class).path("/venues/publish").build());
        registerResources(Resource.builder(BenchmarkTest00132.class).path("/vouchers/cancel").build());
        registerResources(Resource.builder(BenchmarkTest00570.class).path("/vouchers/reschedule").build());
        registerResources(Resource.builder(BenchmarkTest00488.class).path("/wishlists/resume").build());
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
