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
public class BenchmarkTest00499 {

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
    public Response notifySuppliers(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        java.util.Map<String, String> itemLot = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        itemLot.putAll(java.util.Map.of("value", paragraph));
        String data = itemLot.get("value");
        java.nio.file.Path text = java.nio.file.Paths.get(data).getParent();
        if (text == null) { return Response.status(400).entity("report path names no folder").build(); }
        int row = text.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(row));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
