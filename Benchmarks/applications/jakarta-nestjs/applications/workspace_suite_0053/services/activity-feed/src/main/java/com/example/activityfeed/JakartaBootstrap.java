package com.example.activityfeed;

public class JakartaBootstrap {

    @jakarta.ws.rs.Path("/health")
    public static class HealthResource {
        @jakarta.ws.rs.GET
        public jakarta.ws.rs.core.Response health() {
            return jakarta.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put(
            "jersey.config.server.provider.classnames",
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.activityfeed.JakartaBootstrap$HealthResource,com.example.activityfeed.AuditReport,com.example.activityfeed.CompactRecord,com.example.activityfeed.FormatMembership,com.example.activityfeed.LoadLedger,com.example.activityfeed.NormalizePolicy,com.example.activityfeed.ReconcileThreshold,com.example.activityfeed.RotateRecord,com.example.activityfeed.StreamActivity,org.glassfish.jersey.media.multipart.MultiPartFeature");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
