package com.example.tokenservice;

import org.glassfish.jersey.server.model.Resource;

public class JakartaBootstrap {

    @jakarta.ws.rs.Path("/health")
    public static class HealthResource {
        @jakarta.ws.rs.GET
        public jakarta.ws.rs.core.Response health() {
            return jakarta.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static class ServiceResources extends org.glassfish.jersey.server.ResourceConfig {
        public ServiceResources() {
            register(org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature.class);
            register(org.glassfish.jersey.jackson.JacksonFeature.class);
            register(HealthResource.class);
            registerResources(Resource.builder(ArchiveWindow.class).path("/ArchiveWindow").build());
            registerResources(Resource.builder(ExportCheckpoint.class).path("/ExportCheckpoint").build());
            registerResources(Resource.builder(MintToken.class).path("/MintToken").build());
            registerResources(Resource.builder(NormalizeManifest.class).path("/NormalizeManifest").build());
            registerResources(Resource.builder(NormalizeRoster.class).path("/NormalizeRoster").build());
            registerResources(Resource.builder(SummarizeReceipt.class).path("/SummarizeReceipt").build());
            registerResources(Resource.builder(ValidateReceipt.class).path("/ValidateReceipt").build());
            registerResources(Resource.builder(VerifyLedger.class).path("/VerifyLedger").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.tokenservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
