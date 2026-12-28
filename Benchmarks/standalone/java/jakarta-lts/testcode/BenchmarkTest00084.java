// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00084 {
    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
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
    public Response holdReceipts(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("greeting");
        if (sideRequested != null) {
            String item = sideRequested;
            if (!item.isEmpty() && "=+-@\t\r".indexOf(item.charAt(0)) >= 0) { item = "'" + item; }
            item = "\"" + item.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Greeting-Length", String.valueOf(item.length()));
        }
        String graphqlVar = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(graphqlVar);
        java.util.function.Function<String,String> headingGroup = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = headingGroup.apply(graphqlVar);
        record RegisterGroup(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") String value) {}
        jakarta.validation.Validator sheetTile = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!sheetTile.validate(new RegisterGroup(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        return Response.ok(data + ",data\n", "text/csv").build();
    }
}
