package com.example.environmentregistry;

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
            registerResources(Resource.builder(ArchiveSnapshot.class).path("/ArchiveSnapshot").build());
            registerResources(Resource.builder(CompactSummary.class).path("/CompactSummary").build());
            registerResources(Resource.builder(LoadLedger.class).path("/LoadLedger").build());
            registerResources(Resource.builder(RegisterEnvironment.class).path("/RegisterEnvironment").build());
            registerResources(Resource.builder(RenderLedger.class).path("/RenderLedger").build());
            registerResources(Resource.builder(ResolveCheckpoint.class).path("/ResolveCheckpoint").build());
            registerResources(Resource.builder(SummarizeArtifact.class).path("/SummarizeArtifact").build());
            registerResources(Resource.builder(SummarizeManifest.class).path("/SummarizeManifest").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.environmentregistry.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
