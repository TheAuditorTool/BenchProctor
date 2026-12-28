package com.example.refundservice;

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
            registerResources(Resource.builder(AnnotateBatch.class).path("/AnnotateBatch").build());
            registerResources(Resource.builder(EnrichStatement.class).path("/EnrichStatement").build());
            registerResources(Resource.builder(FormatRoster.class).path("/FormatRoster").build());
            registerResources(Resource.builder(IssueRefund.class).path("/IssueRefund").build());
            registerResources(Resource.builder(PruneInvoice.class).path("/PruneInvoice").build());
            registerResources(Resource.builder(PrunePolicy.class).path("/PrunePolicy").build());
            registerResources(Resource.builder(ReconcileStatement.class).path("/ReconcileStatement").build());
            registerResources(Resource.builder(VerifyProfile.class).path("/VerifyProfile").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.refundservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
