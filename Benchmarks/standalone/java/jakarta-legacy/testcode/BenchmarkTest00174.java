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
public class BenchmarkTest00174 {
    private static class LeafletStack {
        public String query;
        public java.util.Map<String, Object> variables;
        public LeafletStack() {}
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
    public Response activateInspections(LeafletStack req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String draft = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(draft);
        String data = java.util.Optional.ofNullable(draft).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> draft);
        String topicLeaf = java.net.URI.create(data).getHost();
        boolean note = java.net.InetAddress.getByName(topicLeaf).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(note));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
