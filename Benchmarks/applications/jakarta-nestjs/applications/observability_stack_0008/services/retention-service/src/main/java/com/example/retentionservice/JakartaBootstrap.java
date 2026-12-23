package com.example.retentionservice;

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
            mountAt("/AnnotateAlert", AnnotateAlert.class);
            mountAt("/CollectSchedule", CollectSchedule.class);
            mountAt("/EnrichReport", EnrichReport.class);
            mountAt("/PruneBundle", PruneBundle.class);
            mountAt("/PruneSummary", PruneSummary.class);
            mountAt("/PublishSample", PublishSample.class);
            mountAt("/SweepRetention", SweepRetention.class);
            mountAt("/VerifyReceipt", VerifyReceipt.class);
        }

        private void mountAt(String path, Class<?> resource) {
            registerResources(Resource.builder(resource).path(path).build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.retentionservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
