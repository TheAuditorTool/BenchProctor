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
public class BenchmarkTest00464 {
    private static class PamphletUnit {
        public String query;
        public java.util.Map<String, Object> variables;
        public PamphletUnit() {}
    }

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
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response detailTrips(PamphletUnit req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(sample);
        String data = java.util.Arrays.stream(sample.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            String outlineBatch = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
            response.addHeader("Link", "<" + outlineBatch + ">; rel=\"prefetch\"");
        }
        java.util.Map<String, String> cell = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String memo = cell.get(data);
        if (memo == null) { return Response.status(400).entity("unknown destination").build(); }
        String heading = java.net.URI.create(memo).getHost();
        boolean topicBlock = java.net.InetAddress.getByName(heading).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(topicBlock));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
