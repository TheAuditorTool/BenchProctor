package com.example.activityfeed;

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
            registerResources(Resource.builder(CompactSnapshot.class).path("/CompactSnapshot").build());
            registerResources(Resource.builder(FormatManifest.class).path("/FormatManifest").build());
            registerResources(Resource.builder(MergeLedger.class).path("/MergeLedger").build());
            registerResources(Resource.builder(MergeManifest.class).path("/MergeManifest").build());
            registerResources(Resource.builder(MergeSummary.class).path("/MergeSummary").build());
            registerResources(Resource.builder(ReconcileHeader.class).path("/ReconcileHeader").build());
            registerResources(Resource.builder(StreamActivity.class).path("/StreamActivity").build());
            registerResources(Resource.builder(SummarizeHeader.class).path("/SummarizeHeader").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.activityfeed.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
