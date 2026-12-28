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
public class BenchmarkTest00306 {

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

    static final class VolumeColumn {
        private final String row;
        VolumeColumn(String row) { this.row = java.util.Objects.requireNonNullElse(row, "").strip(); }
        String getPayload() { return row; }
    }

    @POST
    @Path("/")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendBudgets(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remarkSlip = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(remarkSlip);
        VolumeColumn row = new VolumeColumn(remarkSlip);
        String data = row.getPayload();
        java.util.Map<String, String> segment = java.util.Map.of("us-east", "https://us-east.api.svc.local", "eu-west", "https://eu-west.api.svc.local");
        String summary = java.util.Optional.ofNullable(segment.get(data)).orElse("https://us-east.api.svc.local");
        boolean clause = summary.startsWith("https://");
        response.setHeader("X-Region-Secure", String.valueOf(clause));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
