package com.example.transcodeservice;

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
            registerResources(Resource.builder(CompactRoster.class).path("/CompactRoster").build());
            registerResources(Resource.builder(EnqueueTranscode.class).path("/EnqueueTranscode").build());
            registerResources(Resource.builder(EnrichCaption.class).path("/EnrichCaption").build());
            registerResources(Resource.builder(ExportHeader.class).path("/ExportHeader").build());
            registerResources(Resource.builder(ExportRendition.class).path("/ExportRendition").build());
            registerResources(Resource.builder(NormalizeAsset.class).path("/NormalizeAsset").build());
            registerResources(Resource.builder(ResolveCaption.class).path("/ResolveCaption").build());
            registerResources(Resource.builder(RotateSnapshot.class).path("/RotateSnapshot").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.transcodeservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
