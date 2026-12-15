package com.example.billingapi;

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
            registerResources(Resource.builder(AnnotateThreshold.class).path("/AnnotateThreshold").build());
            registerResources(Resource.builder(ArchiveReceipt.class).path("/ArchiveReceipt").build());
            registerResources(Resource.builder(CollectStatement.class).path("/CollectStatement").build());
            registerResources(Resource.builder(MergeConfig.class).path("/MergeConfig").build());
            registerResources(Resource.builder(RotateRecord.class).path("/RotateRecord").build());
            registerResources(Resource.builder(SubmitInvoice.class).path("/SubmitInvoice").build());
            registerResources(Resource.builder(SummarizeRoster.class).path("/SummarizeRoster").build());
            registerResources(Resource.builder(ValidateThreshold.class).path("/ValidateThreshold").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.billingapi.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
