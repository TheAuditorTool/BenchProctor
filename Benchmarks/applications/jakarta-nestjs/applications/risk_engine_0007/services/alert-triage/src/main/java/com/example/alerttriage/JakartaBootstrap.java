package com.example.alerttriage;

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
            "org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature,org.glassfish.jersey.jackson.JacksonFeature,com.example.alerttriage.JakartaBootstrap$HealthResource,com.example.alerttriage.ArchiveSnapshot,com.example.alerttriage.ArchiveThreshold,com.example.alerttriage.BuildDigest,com.example.alerttriage.BuildManifest,com.example.alerttriage.ExportSchedule,com.example.alerttriage.RenderDigest,com.example.alerttriage.TriageAlert,com.example.alerttriage.ValidateBundle");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
