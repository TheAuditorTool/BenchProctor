package com.example.orderhistory;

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
            registerResources(Resource.builder(AnnotatePromotion.class).path("/AnnotatePromotion").build());
            registerResources(Resource.builder(AuditDigest.class).path("/AuditDigest").build());
            registerResources(Resource.builder(ExportProfile.class).path("/ExportProfile").build());
            registerResources(Resource.builder(LoadRecord.class).path("/LoadRecord").build());
            registerResources(Resource.builder(LookupOrder.class).path("/LookupOrder").build());
            registerResources(Resource.builder(MergeManifest.class).path("/MergeManifest").build());
            registerResources(Resource.builder(RotateReceipt.class).path("/RotateReceipt").build());
            registerResources(Resource.builder(SummarizeProfile.class).path("/SummarizeProfile").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.orderhistory.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
