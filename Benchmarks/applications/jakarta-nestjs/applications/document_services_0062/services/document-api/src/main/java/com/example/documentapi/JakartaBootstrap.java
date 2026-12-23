package com.example.documentapi;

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
            register(org.glassfish.jersey.media.multipart.MultiPartFeature.class);
            registerResources(Resource.builder(ArchiveThreshold.class).path("/ArchiveThreshold").build());
            registerResources(Resource.builder(AuditThreshold.class).path("/AuditThreshold").build());
            registerResources(Resource.builder(BuildConfig.class).path("/BuildConfig").build());
            registerResources(Resource.builder(EnrichManifest.class).path("/EnrichManifest").build());
            registerResources(Resource.builder(ExportSnapshot.class).path("/ExportSnapshot").build());
            registerResources(Resource.builder(MergeAttachment.class).path("/MergeAttachment").build());
            registerResources(Resource.builder(PublishReport.class).path("/PublishReport").build());
            registerResources(Resource.builder(UploadDocument.class).path("/UploadDocument").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.documentapi.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
