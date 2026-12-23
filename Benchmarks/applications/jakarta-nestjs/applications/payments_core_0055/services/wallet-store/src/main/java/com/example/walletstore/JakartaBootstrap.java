package com.example.walletstore;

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
            mountAt("/CreditWallet", CreditWallet.class);
            mountAt("/FetchPayout", FetchPayout.class);
            mountAt("/MergeDispute", MergeDispute.class);
            mountAt("/MergePayout", MergePayout.class);
            mountAt("/NormalizeManifest", NormalizeManifest.class);
            mountAt("/PublishCheckpoint", PublishCheckpoint.class);
            mountAt("/ReconcileThreshold", ReconcileThreshold.class);
            mountAt("/RenderDigest", RenderDigest.class);
        }

        private void mountAt(String path, Class<?> resource) {
            registerResources(Resource.builder(resource).path(path).build());
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.walletstore.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
