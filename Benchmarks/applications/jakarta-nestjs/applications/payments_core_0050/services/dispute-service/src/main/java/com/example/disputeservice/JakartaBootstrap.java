package com.example.disputeservice;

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
            registerResources(Resource.builder(EnrichThreshold.class).path("/EnrichThreshold").build());
            registerResources(Resource.builder(EnrichWallet.class).path("/EnrichWallet").build());
            registerResources(Resource.builder(FormatProfile.class).path("/FormatProfile").build());
            registerResources(Resource.builder(LoadManifest.class).path("/LoadManifest").build());
            registerResources(Resource.builder(OpenDispute.class).path("/OpenDispute").build());
            registerResources(Resource.builder(ResolveReceipt.class).path("/ResolveReceipt").build());
            registerResources(Resource.builder(RotateHeader.class).path("/RotateHeader").build());
            registerResources(Resource.builder(RotateThreshold.class).path("/RotateThreshold").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.disputeservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
