package com.example.supplierfeed;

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
            register(org.glassfish.jersey.media.multipart.MultiPartFeature.class);
            registerResources(Resource.builder(CollectSupplier.class).path("/CollectSupplier").build());
            registerResources(Resource.builder(CollectThreshold.class).path("/CollectThreshold").build());
            registerResources(Resource.builder(EnrichBundle.class).path("/EnrichBundle").build());
            registerResources(Resource.builder(ExportRecord.class).path("/ExportRecord").build());
            registerResources(Resource.builder(FormatSupplier.class).path("/FormatSupplier").build());
            registerResources(Resource.builder(NormalizeRecord.class).path("/NormalizeRecord").build());
            registerResources(Resource.builder(PullSupplierFeed.class).path("/PullSupplierFeed").build());
            registerResources(Resource.builder(RotatePolicy.class).path("/RotatePolicy").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.supplierfeed.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
