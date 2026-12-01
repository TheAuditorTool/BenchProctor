package com.example.taxcalculator;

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
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.taxcalculator.JakartaBootstrap$HealthResource,com.example.taxcalculator.AuditHeader,com.example.taxcalculator.AuditManifest,com.example.taxcalculator.CompactDunning,com.example.taxcalculator.ComputeTax,com.example.taxcalculator.FormatBatch,com.example.taxcalculator.RenderCharge,com.example.taxcalculator.ValidateConfig,com.example.taxcalculator.VerifyConfig");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
