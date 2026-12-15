package com.example.partnerregistry;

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
            registerResources(Resource.builder(EnrichPartner.class).path("/EnrichPartner").build());
            registerResources(Resource.builder(EnrichSnapshot.class).path("/EnrichSnapshot").build());
            registerResources(Resource.builder(FormatWebhook.class).path("/FormatWebhook").build());
            registerResources(Resource.builder(MergeDigest.class).path("/MergeDigest").build());
            registerResources(Resource.builder(RegisterPartner.class).path("/RegisterPartner").build());
            registerResources(Resource.builder(ResolveWindow.class).path("/ResolveWindow").build());
            registerResources(Resource.builder(SummarizeManifest.class).path("/SummarizeManifest").build());
            registerResources(Resource.builder(SummarizeSchedule.class).path("/SummarizeSchedule").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.partnerregistry.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
