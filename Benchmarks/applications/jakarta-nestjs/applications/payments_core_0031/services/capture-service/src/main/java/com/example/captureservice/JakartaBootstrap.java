package com.example.captureservice;

import org.glassfish.jersey.server.model.Resource;

public class JakartaBootstrap {

    @javax.ws.rs.Path("/health")
    public static class HealthResource {
        @javax.ws.rs.GET
        public javax.ws.rs.core.Response health() {
            return javax.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static class ServiceResources extends org.glassfish.jersey.server.ResourceConfig {
        public ServiceResources() {
            register(org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature.class);
            register(org.glassfish.jersey.jackson.JacksonFeature.class);
            register(HealthResource.class);
            registerResources(Resource.builder(BuildDispute.class).path("/BuildDispute").build());
            registerResources(Resource.builder(CollectReceipt.class).path("/CollectReceipt").build());
            registerResources(Resource.builder(CollectRecord.class).path("/CollectRecord").build());
            registerResources(Resource.builder(EnrichDispute.class).path("/EnrichDispute").build());
            registerResources(Resource.builder(ReconcileSchedule.class).path("/ReconcileSchedule").build());
            registerResources(Resource.builder(SettleCapture.class).path("/SettleCapture").build());
            registerResources(Resource.builder(SummarizeHeader.class).path("/SummarizeHeader").build());
            registerResources(Resource.builder(ValidateHeader.class).path("/ValidateHeader").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.captureservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
