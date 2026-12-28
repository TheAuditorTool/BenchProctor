package com.example.paymentgateway;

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
            registerResources(Resource.builder(AnnotateBatch.class).path("/AnnotateBatch").build());
            registerResources(Resource.builder(CapturePayment.class).path("/CapturePayment").build());
            registerResources(Resource.builder(CollectManifest.class).path("/CollectManifest").build());
            registerResources(Resource.builder(CollectThreshold.class).path("/CollectThreshold").build());
            registerResources(Resource.builder(NormalizeReceipt.class).path("/NormalizeReceipt").build());
            registerResources(Resource.builder(NormalizeRoster.class).path("/NormalizeRoster").build());
            registerResources(Resource.builder(ReconcileDigest.class).path("/ReconcileDigest").build());
            registerResources(Resource.builder(RotateIndex.class).path("/RotateIndex").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.paymentgateway.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
