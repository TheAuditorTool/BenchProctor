package com.example.metadataindex;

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
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.metadataindex.JakartaBootstrap$HealthResource,com.example.metadataindex.BuildWindow,com.example.metadataindex.CollectReceipt,com.example.metadataindex.IndexMetadata,com.example.metadataindex.PruneHeader,com.example.metadataindex.PruneReceipt,com.example.metadataindex.PublishCaption,com.example.metadataindex.PublishProfile,com.example.metadataindex.SummarizeProfile");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
