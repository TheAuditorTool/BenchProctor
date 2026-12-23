package com.example.registryservice;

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
            registerResources(Resource.builder(ArchiveThreshold.class).path("/ArchiveThreshold").build());
            registerResources(Resource.builder(BuildBatch.class).path("/BuildBatch").build());
            registerResources(Resource.builder(FetchReceipt.class).path("/FetchReceipt").build());
            registerResources(Resource.builder(FormatIndex.class).path("/FormatIndex").build());
            registerResources(Resource.builder(PruneConfig.class).path("/PruneConfig").build());
            registerResources(Resource.builder(PruneHeader.class).path("/PruneHeader").build());
            registerResources(Resource.builder(RegisterService.class).path("/RegisterService").build());
            registerResources(Resource.builder(ValidateRoster.class).path("/ValidateRoster").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.registryservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
