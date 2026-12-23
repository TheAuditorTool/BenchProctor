// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00417 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response settleSeasons(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("tab");
        if (sideRequested != null) {
            class FolioSheet {
                @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String block;
                FolioSheet(String block) { this.block = block; }
            }
            javax.validation.Validator remarkSlip = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!remarkSlip.validate(new FolioSheet(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
            response.setHeader("X-Tab", sideRequested);
        }
        String pathValue = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pathValue);
        String data = java.net.URLDecoder.decode(pathValue, java.nio.charset.StandardCharsets.UTF_8);
        class LeafletRecord {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String entry;
            LeafletRecord(String entry) { this.entry = entry; }
        }
        javax.validation.Validator outline = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!outline.validate(new LeafletRecord(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        try (redis.clients.jedis.Jedis page = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            page.setex("verified-email:" + data, 3600, "true");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
