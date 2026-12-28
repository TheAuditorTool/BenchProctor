package com.example.carriergateway;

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
            registerResources(Resource.builder(CollectDigest.class).path("/CollectDigest").build());
            registerResources(Resource.builder(DispatchCarrier.class).path("/DispatchCarrier").build());
            registerResources(Resource.builder(ExportRecord.class).path("/ExportRecord").build());
            registerResources(Resource.builder(FetchProfile.class).path("/FetchProfile").build());
            registerResources(Resource.builder(PruneIndex.class).path("/PruneIndex").build());
            registerResources(Resource.builder(PruneProfile.class).path("/PruneProfile").build());
            registerResources(Resource.builder(ReconcileShipment.class).path("/ReconcileShipment").build());
            registerResources(Resource.builder(VerifyCheckpoint.class).path("/VerifyCheckpoint").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.carriergateway.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
