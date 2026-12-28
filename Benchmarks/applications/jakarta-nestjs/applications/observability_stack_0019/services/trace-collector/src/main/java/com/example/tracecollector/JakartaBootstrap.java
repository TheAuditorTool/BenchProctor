package com.example.tracecollector;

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
            registerResources(Resource.builder(AuditThreshold.class).path("/AuditThreshold").build());
            registerResources(Resource.builder(BuildBundle.class).path("/BuildBundle").build());
            registerResources(Resource.builder(CollectTrace.class).path("/CollectTrace").build());
            registerResources(Resource.builder(FormatSummary.class).path("/FormatSummary").build());
            registerResources(Resource.builder(LoadCheckpoint.class).path("/LoadCheckpoint").build());
            registerResources(Resource.builder(RenderSnapshot.class).path("/RenderSnapshot").build());
            registerResources(Resource.builder(ResolveManifest.class).path("/ResolveManifest").build());
            registerResources(Resource.builder(ValidateProfile.class).path("/ValidateProfile").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.tracecollector.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
