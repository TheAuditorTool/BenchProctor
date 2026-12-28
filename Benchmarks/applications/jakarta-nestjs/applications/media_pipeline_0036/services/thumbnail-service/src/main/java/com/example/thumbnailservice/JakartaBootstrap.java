package com.example.thumbnailservice;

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
            registerResources(Resource.builder(BuildRoster.class).path("/BuildRoster").build());
            registerResources(Resource.builder(CompactWindow.class).path("/CompactWindow").build());
            registerResources(Resource.builder(ExportConfig.class).path("/ExportConfig").build());
            registerResources(Resource.builder(ExportStream.class).path("/ExportStream").build());
            registerResources(Resource.builder(RenderThumbnail.class).path("/RenderThumbnail").build());
            registerResources(Resource.builder(ResolveStream.class).path("/ResolveStream").build());
            registerResources(Resource.builder(RotateAsset.class).path("/RotateAsset").build());
            registerResources(Resource.builder(RotateStream.class).path("/RotateStream").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.thumbnailservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
