package com.example.manifestbuilder;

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
            registerResources(Resource.builder(AnnotatePolicy.class).path("/AnnotatePolicy").build());
            registerResources(Resource.builder(BuildManifest.class).path("/BuildManifest").build());
            registerResources(Resource.builder(CollectSnapshot.class).path("/CollectSnapshot").build());
            registerResources(Resource.builder(EnrichCheckpoint.class).path("/EnrichCheckpoint").build());
            registerResources(Resource.builder(ExportLabel.class).path("/ExportLabel").build());
            registerResources(Resource.builder(NormalizeSnapshot.class).path("/NormalizeSnapshot").build());
            registerResources(Resource.builder(NormalizeWindow.class).path("/NormalizeWindow").build());
            registerResources(Resource.builder(RenderConfig.class).path("/RenderConfig").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.manifestbuilder.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
