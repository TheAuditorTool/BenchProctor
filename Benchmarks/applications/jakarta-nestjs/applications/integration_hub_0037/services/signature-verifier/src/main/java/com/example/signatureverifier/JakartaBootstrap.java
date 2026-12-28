package com.example.signatureverifier;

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
            register(org.glassfish.jersey.media.multipart.MultiPartFeature.class);
            registerResources(Resource.builder(CompactCheckpoint.class).path("/CompactCheckpoint").build());
            registerResources(Resource.builder(EnrichBundle.class).path("/EnrichBundle").build());
            registerResources(Resource.builder(ExportDigest.class).path("/ExportDigest").build());
            registerResources(Resource.builder(ExportPartner.class).path("/ExportPartner").build());
            registerResources(Resource.builder(FormatProfile.class).path("/FormatProfile").build());
            registerResources(Resource.builder(RenderRecord.class).path("/RenderRecord").build());
            registerResources(Resource.builder(ResolveWebhook.class).path("/ResolveWebhook").build());
            registerResources(Resource.builder(VerifySignature.class).path("/VerifySignature").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.signatureverifier.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
