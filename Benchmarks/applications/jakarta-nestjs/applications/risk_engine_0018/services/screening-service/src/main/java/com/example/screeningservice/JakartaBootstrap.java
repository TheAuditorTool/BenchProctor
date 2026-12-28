package com.example.screeningservice;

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
            registerResources(Resource.builder(CompactDecision.class).path("/CompactDecision").build());
            registerResources(Resource.builder(FormatThreshold.class).path("/FormatThreshold").build());
            registerResources(Resource.builder(PruneManifest.class).path("/PruneManifest").build());
            registerResources(Resource.builder(ResolveDigest.class).path("/ResolveDigest").build());
            registerResources(Resource.builder(ResolveRoster.class).path("/ResolveRoster").build());
            registerResources(Resource.builder(RotateRule.class).path("/RotateRule").build());
            registerResources(Resource.builder(RunScreening.class).path("/RunScreening").build());
            registerResources(Resource.builder(SummarizeBatch.class).path("/SummarizeBatch").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.screeningservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
