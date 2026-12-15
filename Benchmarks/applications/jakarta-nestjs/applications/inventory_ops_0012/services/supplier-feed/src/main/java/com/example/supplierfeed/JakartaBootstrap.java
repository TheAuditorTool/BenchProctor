package com.example.supplierfeed;

public class JakartaBootstrap {

    @javax.ws.rs.Path("/health")
    public static class HealthResource {
        @javax.ws.rs.GET
        public javax.ws.rs.core.Response health() {
            return javax.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put(
            "jersey.config.server.provider.classnames",
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.supplierfeed.JakartaBootstrap$HealthResource,com.example.supplierfeed.AnnotateBatch,com.example.supplierfeed.AnnotateLedger,com.example.supplierfeed.LoadReservation,com.example.supplierfeed.NormalizeIndex,com.example.supplierfeed.PruneThreshold,com.example.supplierfeed.PullSupplierFeed,com.example.supplierfeed.SummarizeWindow,com.example.supplierfeed.ValidateStock");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
