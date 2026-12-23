package com.example.taxonomyservice;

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
            registerResources(Resource.builder(BuildReceipt.class).path("/BuildReceipt").build());
            registerResources(Resource.builder(EnrichLedger.class).path("/EnrichLedger").build());
            registerResources(Resource.builder(ExportConfig.class).path("/ExportConfig").build());
            registerResources(Resource.builder(ExportSnapshot.class).path("/ExportSnapshot").build());
            registerResources(Resource.builder(FormatSummary.class).path("/FormatSummary").build());
            registerResources(Resource.builder(PublishRoster.class).path("/PublishRoster").build());
            registerResources(Resource.builder(SummarizeIndex.class).path("/SummarizeIndex").build());
            registerResources(Resource.builder(TagTaxonomy.class).path("/TagTaxonomy").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.taxonomyservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
