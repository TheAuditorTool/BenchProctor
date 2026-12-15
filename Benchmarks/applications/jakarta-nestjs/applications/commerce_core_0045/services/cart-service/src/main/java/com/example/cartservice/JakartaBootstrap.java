package com.example.cartservice;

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
            registerResources(Resource.builder(AuditBundle.class).path("/AuditBundle").build());
            registerResources(Resource.builder(CompactPolicy.class).path("/CompactPolicy").build());
            registerResources(Resource.builder(ExportFulfillment.class).path("/ExportFulfillment").build());
            registerResources(Resource.builder(NormalizeConfig.class).path("/NormalizeConfig").build());
            registerResources(Resource.builder(RenderConfig.class).path("/RenderConfig").build());
            registerResources(Resource.builder(ResolveLedger.class).path("/ResolveLedger").build());
            registerResources(Resource.builder(UpdateCart.class).path("/UpdateCart").build());
            registerResources(Resource.builder(ValidateManifest.class).path("/ValidateManifest").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.cartservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
