package com.example.trackingservice;

import java.util.function.Supplier;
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
            registerResources(singleton("/AnnotateRoster", AnnotateRoster::new));
            registerResources(singleton("/AuditDigest", AuditDigest::new));
            registerResources(singleton("/CompactSummary", CompactSummary::new));
            registerResources(singleton("/EnrichCarrier", EnrichCarrier::new));
            registerResources(singleton("/FormatLabel", FormatLabel::new));
            registerResources(singleton("/NormalizeLedger", NormalizeLedger::new));
            registerResources(singleton("/PollTracking", PollTracking::new));
            registerResources(singleton("/ResolveManifest", ResolveManifest::new));
        }

        public static final class Locator {
            private final Supplier<?> target;

            Locator(Supplier<?> target) {
                this.target = target;
            }

            public Object locate() {
                return target.get();
            }
        }

        private static Resource locator(String path, Supplier<?> target) {
            Resource.Builder resource = Resource.builder(path);
            try {
                resource.addMethod().handledBy(new Locator(target), Locator.class.getMethod("locate"));
            } catch (NoSuchMethodException e) {
                throw new IllegalStateException(e);
            }
            return resource.build();
        }

        private static Resource singleton(String path, Supplier<?> factory) {
            Object instance = factory.get();
            return locator(path, () -> instance);
        }
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("javax.ws.rs.Application", "com.example.trackingservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
