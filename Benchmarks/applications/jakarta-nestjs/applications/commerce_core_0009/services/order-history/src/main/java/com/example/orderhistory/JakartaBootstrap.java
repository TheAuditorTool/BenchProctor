package com.example.orderhistory;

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
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.orderhistory.JakartaBootstrap$HealthResource,com.example.orderhistory.BuildManifest,com.example.orderhistory.CollectConfig,com.example.orderhistory.FormatFulfillment,com.example.orderhistory.LoadReceipt,com.example.orderhistory.LookupOrder,com.example.orderhistory.MergeCart,com.example.orderhistory.ValidateManifest,com.example.orderhistory.VerifyBundle");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
