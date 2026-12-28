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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00562 {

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
    @Path("/subscriptions/unlock")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response unlockSubscriptions(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String strip = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(strip);
        java.util.Properties rowRecord = new java.util.Properties();
        rowRecord.setProperty("value", "");
        java.util.Properties clause = new java.util.Properties(rowRecord);
        if (!strip.isBlank()) { clause.setProperty("value", strip); }
        String data = clause.getProperty("value");
        com.fasterxml.jackson.databind.JsonNode summary = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode segment = summary.get("coupon");
        String clauseLeaf = segment.asText();
        response.setHeader("X-Coupon", clauseLeaf);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
