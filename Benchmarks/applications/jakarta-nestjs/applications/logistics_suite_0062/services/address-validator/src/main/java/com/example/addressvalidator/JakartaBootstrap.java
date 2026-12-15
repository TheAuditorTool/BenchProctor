package com.example.addressvalidator;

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
            registerResources(Resource.builder(AuditConfig.class).path("/AuditConfig").build());
            registerResources(Resource.builder(MergeRoster.class).path("/MergeRoster").build());
            registerResources(Resource.builder(ReconcileSummary.class).path("/ReconcileSummary").build());
            registerResources(Resource.builder(ResolveBatch.class).path("/ResolveBatch").build());
            registerResources(Resource.builder(ResolveCarrier.class).path("/ResolveCarrier").build());
            registerResources(Resource.builder(ResolveLedger.class).path("/ResolveLedger").build());
            registerResources(Resource.builder(ResolveSchedule.class).path("/ResolveSchedule").build());
            registerResources(Resource.builder(ValidateAddress.class).path("/ValidateAddress").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.addressvalidator.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
