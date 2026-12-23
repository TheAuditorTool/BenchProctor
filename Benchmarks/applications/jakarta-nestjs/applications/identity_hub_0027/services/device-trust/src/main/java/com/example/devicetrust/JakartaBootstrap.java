package com.example.devicetrust;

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
            registerResources(Resource.builder(ArchiveReport.class).path("/ArchiveReport").build());
            registerResources(Resource.builder(CollectLedger.class).path("/CollectLedger").build());
            registerResources(Resource.builder(CompactSession.class).path("/CompactSession").build());
            registerResources(Resource.builder(EnrollDevice.class).path("/EnrollDevice").build());
            registerResources(Resource.builder(ExportSession.class).path("/ExportSession").build());
            registerResources(Resource.builder(PruneToken.class).path("/PruneToken").build());
            registerResources(Resource.builder(ResolveSession.class).path("/ResolveSession").build());
            registerResources(Resource.builder(SummarizeBundle.class).path("/SummarizeBundle").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.devicetrust.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
