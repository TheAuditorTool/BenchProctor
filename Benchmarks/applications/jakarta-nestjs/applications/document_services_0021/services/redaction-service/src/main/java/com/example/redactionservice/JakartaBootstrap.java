package com.example.redactionservice;

import org.glassfish.jersey.server.model.Resource;

public class JakartaBootstrap {

    @javax.ws.rs.Path("/health")
    public static class HealthResource {
        @javax.ws.rs.GET
        public javax.ws.rs.core.Response health() {
            return javax.ws.rs.core.Response.ok("ok").build();
        }
    }

    public static class ServiceResources extends org.glassfish.jersey.server.ResourceConfig {
        public ServiceResources() {
            register(org.glassfish.jersey.server.filter.RolesAllowedDynamicFeature.class);
            register(org.glassfish.jersey.jackson.JacksonFeature.class);
            register(HealthResource.class);
            register(org.glassfish.jersey.media.multipart.MultiPartFeature.class);
            mountAt("/ApplyRedaction", ApplyRedaction.class);
            mountAt("/ExportPolicy", ExportPolicy.class);
            mountAt("/FetchDigest", FetchDigest.class);
            mountAt("/PruneRedaction", PruneRedaction.class);
            mountAt("/ResolveThreshold", ResolveThreshold.class);
            mountAt("/RotateCheckpoint", RotateCheckpoint.class);
            mountAt("/RotateThreshold", RotateThreshold.class);
            mountAt("/VerifyManifest", VerifyManifest.class);
        }

        private void mountAt(String path, Class<?> resource) {
            registerResources(Resource.builder(resource).path(path).build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.redactionservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
