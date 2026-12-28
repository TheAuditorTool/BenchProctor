package com.example.bouncehandler;

public class JakartaBootstrap {

    @javax.ws.rs.Path("/health")
    public static class HealthResource {
        @javax.ws.rs.GET
        public javax.ws.rs.core.Response health() {
            return javax.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put(
            "jersey.config.server.provider.classnames",
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.bouncehandler.JakartaBootstrap$HealthResource,com.example.bouncehandler.AuditMessage,com.example.bouncehandler.CompactCheckpoint,com.example.bouncehandler.PruneThreshold,com.example.bouncehandler.PublishDelivery,com.example.bouncehandler.RecordBounce,com.example.bouncehandler.RenderProfile,com.example.bouncehandler.ResolveMessage,com.example.bouncehandler.ValidateProfile,org.glassfish.jersey.media.multipart.MultiPartFeature");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
