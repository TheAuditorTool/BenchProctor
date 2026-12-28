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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00434 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rateDevices(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("density");
        if (sideRequested != null) {
            double title;
            try { title = Double.parseDouble(sideRequested); }
            catch (NumberFormatException updateCause) { return Response.status(400).build(); }
            String remarkPage = String.valueOf(title);
            response.setHeader("X-Density", remarkPage);
        }
        String listing = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listing);
        String data = java.util.Optional.ofNullable(listing).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> listing);
        try (redis.clients.jedis.Jedis verifiedCache = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            verifiedCache.setex("verified-email:" + data, 3600, "true");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
