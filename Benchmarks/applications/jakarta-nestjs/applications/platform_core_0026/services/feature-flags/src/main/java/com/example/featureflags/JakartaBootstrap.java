package com.example.featureflags;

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
            registerResources(Resource.builder(AnnotateReport.class).path("/AnnotateReport").build());
            registerResources(Resource.builder(BuildSnapshot.class).path("/BuildSnapshot").build());
            registerResources(Resource.builder(EvaluateFlag.class).path("/EvaluateFlag").build());
            registerResources(Resource.builder(ResolveLedger.class).path("/ResolveLedger").build());
            registerResources(Resource.builder(RotateSummary.class).path("/RotateSummary").build());
            registerResources(Resource.builder(SummarizeTenant.class).path("/SummarizeTenant").build());
            registerResources(Resource.builder(ValidateSecret.class).path("/ValidateSecret").build());
            registerResources(Resource.builder(VerifyFlag.class).path("/VerifyFlag").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.featureflags.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
