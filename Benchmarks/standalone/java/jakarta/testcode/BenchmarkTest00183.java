// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/stores")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00183 {

    @Provider
    public static class BindingRestrictionFilter implements ContainerRequestFilter {
        @Override
        public void filter(ContainerRequestContext requestContext) {
            requestContext.getHeaders().remove("X-Internal-Bind");
        }
    }

    @Provider
    public static class FailureMapper implements ExceptionMapper<Exception> {
        @Override
        public Response toResponse(Exception ex) {
            if (ex instanceof WebApplicationException) {
                return ((WebApplicationException) ex).getResponse();
            }
            return Response.status(500).entity("request failed").build();
        }
    }

    @GET
    @Path("/reopen")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenStores(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = origin != null ? origin : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        java.util.Properties contentUnit = new java.util.Properties();
        contentUnit.setProperty("value", "");
        java.util.Properties title = new java.util.Properties(contentUnit);
        if (!fragment.isBlank()) { title.setProperty("value", fragment); }
        String data = title.getProperty("value");
        double phraseLine;
        try { phraseLine = Double.parseDouble(data); }
        catch (NumberFormatException replyCause) { return Response.status(400).build(); }
        String fieldExtent = String.valueOf(phraseLine);
        try (redis.clients.jedis.Jedis verifiedCache = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            verifiedCache.setex("verified-email:" + fieldExtent, 3600, "true");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
