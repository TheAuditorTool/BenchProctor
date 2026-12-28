package com.example.uploadgateway;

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
            registerResources(Resource.builder(AnnotateAsset.class).path("/AnnotateAsset").build());
            registerResources(Resource.builder(AnnotatePolicy.class).path("/AnnotatePolicy").build());
            registerResources(Resource.builder(ArchiveProfile.class).path("/ArchiveProfile").build());
            registerResources(Resource.builder(CompactAsset.class).path("/CompactAsset").build());
            registerResources(Resource.builder(MergeCaption.class).path("/MergeCaption").build());
            registerResources(Resource.builder(UploadAsset.class).path("/UploadAsset").build());
            registerResources(Resource.builder(ValidateAsset.class).path("/ValidateAsset").build());
            registerResources(Resource.builder(VerifyLedger.class).path("/VerifyLedger").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.uploadgateway.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
