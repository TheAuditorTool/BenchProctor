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
public class BenchmarkTest00534 {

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

    @POST
    @Path("/")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergePayouts(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(segment);
        java.util.Properties phraseEntry = new java.util.Properties();
        phraseEntry.setProperty("value", "");
        java.util.Properties item = new java.util.Properties(phraseEntry);
        if (!segment.isBlank()) { item.setProperty("value", segment); }
        String data = item.getProperty("value");
        com.fasterxml.jackson.databind.JsonNode draft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode summary = draft.get("coupon");
        if (summary != null) {
            String snapshotExtent = summary.asText();
            response.setHeader("X-Coupon", snapshotExtent);
        } else { return Response.status(400).entity("order names no coupon").build(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
