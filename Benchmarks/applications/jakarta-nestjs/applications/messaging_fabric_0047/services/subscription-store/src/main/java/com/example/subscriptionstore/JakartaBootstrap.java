package com.example.subscriptionstore;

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
            registerResources(Resource.builder(BuildBundle.class).path("/BuildBundle").build());
            registerResources(Resource.builder(CompactProfile.class).path("/CompactProfile").build());
            registerResources(Resource.builder(EnrichDelivery.class).path("/EnrichDelivery").build());
            registerResources(Resource.builder(ManageSubscription.class).path("/ManageSubscription").build());
            registerResources(Resource.builder(NormalizeReceipt.class).path("/NormalizeReceipt").build());
            registerResources(Resource.builder(ReconcileSubscription.class).path("/ReconcileSubscription").build());
            registerResources(Resource.builder(SummarizeDigest.class).path("/SummarizeDigest").build());
            registerResources(Resource.builder(VerifyDigest.class).path("/VerifyDigest").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.subscriptionstore.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
