package com.example.ticketrouter;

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
            registerResources(Resource.builder(ArchiveReceipt.class).path("/ArchiveReceipt").build());
            registerResources(Resource.builder(AuditRoster.class).path("/AuditRoster").build());
            registerResources(Resource.builder(CompactCheckpoint.class).path("/CompactCheckpoint").build());
            registerResources(Resource.builder(MergeMacro.class).path("/MergeMacro").build());
            registerResources(Resource.builder(NormalizeConfig.class).path("/NormalizeConfig").build());
            registerResources(Resource.builder(ResolveRoster.class).path("/ResolveRoster").build());
            registerResources(Resource.builder(RouteTicket.class).path("/RouteTicket").build());
            registerResources(Resource.builder(SummarizeLedger.class).path("/SummarizeLedger").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.ticketrouter.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
