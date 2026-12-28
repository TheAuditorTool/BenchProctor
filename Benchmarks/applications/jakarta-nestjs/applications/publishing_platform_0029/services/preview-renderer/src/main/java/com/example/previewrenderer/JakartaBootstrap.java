package com.example.previewrenderer;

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
            registerResources(Resource.builder(AnnotateSummary.class).path("/AnnotateSummary").build());
            registerResources(Resource.builder(BuildWindow.class).path("/BuildWindow").build());
            registerResources(Resource.builder(ExportSummary.class).path("/ExportSummary").build());
            registerResources(Resource.builder(FormatRecord.class).path("/FormatRecord").build());
            registerResources(Resource.builder(ReconcileSchedule.class).path("/ReconcileSchedule").build());
            registerResources(Resource.builder(RenderPreview.class).path("/RenderPreview").build());
            registerResources(Resource.builder(ResolveArticle.class).path("/ResolveArticle").build());
            registerResources(Resource.builder(RotateThreshold.class).path("/RotateThreshold").build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.previewrenderer.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
