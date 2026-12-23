package com.example.payoutservice;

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
            registerResources(Resource.builder(AnnotateThreshold.class).path("/AnnotateThreshold").build());
            registerResources(Resource.builder(AuditSchedule.class).path("/AuditSchedule").build());
            registerResources(Resource.builder(BuildDigest.class).path("/BuildDigest").build());
            registerResources(Resource.builder(CompactRoster.class).path("/CompactRoster").build());
            registerResources(Resource.builder(PruneRecord.class).path("/PruneRecord").build());
            registerResources(Resource.builder(ReconcileBatch.class).path("/ReconcileBatch").build());
            registerResources(Resource.builder(SchedulePayout.class).path("/SchedulePayout").build());
            registerResources(Resource.builder(VerifyPayout.class).path("/VerifyPayout").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.payoutservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
