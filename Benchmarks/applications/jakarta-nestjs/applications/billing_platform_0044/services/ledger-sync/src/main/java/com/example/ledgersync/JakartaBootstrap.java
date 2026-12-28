package com.example.ledgersync;

public class JakartaBootstrap {

    @jakarta.ws.rs.Path("/health")
    public static class HealthResource {
        @jakarta.ws.rs.GET
        public jakarta.ws.rs.core.Response health() {
            return jakarta.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put(
            "jersey.config.server.provider.classnames",
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.ledgersync.JakartaBootstrap$HealthResource,com.example.ledgersync.EnrichHeader,com.example.ledgersync.EnrichSummary,com.example.ledgersync.NormalizeReport,com.example.ledgersync.NormalizeSnapshot,com.example.ledgersync.PostLedgerEntry,com.example.ledgersync.PublishSnapshot,com.example.ledgersync.RenderSchedule,com.example.ledgersync.SummarizeRecord,org.glassfish.jersey.media.multipart.MultiPartFeature");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
