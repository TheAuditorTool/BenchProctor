package com.example.channelservice;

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
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.channelservice.JakartaBootstrap$HealthResource,com.example.channelservice.AnnotateLedger,com.example.channelservice.EnrichHeader,com.example.channelservice.FetchBundle,com.example.channelservice.FetchSchedule,com.example.channelservice.ProvisionChannel,com.example.channelservice.RotateSnapshot,com.example.channelservice.SummarizeRecord,com.example.channelservice.SummarizeThreshold");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
