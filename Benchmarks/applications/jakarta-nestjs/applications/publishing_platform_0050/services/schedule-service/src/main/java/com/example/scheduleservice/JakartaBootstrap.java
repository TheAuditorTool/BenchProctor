package com.example.scheduleservice;

import java.util.function.Supplier;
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
            registerResources(locator("/ExportArticle", () -> ExportArticle.class));
            registerResources(locator("/MergeHeader", () -> MergeHeader.class));
            registerResources(locator("/PruneBatch", () -> PruneBatch.class));
            registerResources(locator("/PublishArticle", () -> PublishArticle.class));
            registerResources(locator("/PublishConfig", () -> PublishConfig.class));
            registerResources(locator("/PublishDigest", () -> PublishDigest.class));
            registerResources(locator("/SchedulePublication", () -> SchedulePublication.class));
            registerResources(locator("/VerifyReport", () -> VerifyReport.class));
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
    }

    public static void main(String[] args) throws Exception {
        java.util.Map<String, String> initParams = new java.util.HashMap<>();
        initParams.put("jakarta.ws.rs.Application", "com.example.scheduleservice.JakartaBootstrap$ServiceResources");
        org.glassfish.grizzly.http.server.HttpServer server =
            org.glassfish.jersey.grizzly2.servlet.GrizzlyWebContainerFactory.create(
                java.net.URI.create("http://0.0.0.0:8080/"), initParams);
        server.start();
        Thread.currentThread().join();
    }
}
