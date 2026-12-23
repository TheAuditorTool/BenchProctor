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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00199 {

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
    @Path("/departments/schedule")
    @Produces(MediaType.APPLICATION_JSON)
    public Response scheduleDepartments(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String part = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(part);
        String data = part.replace("\u0000", "");
        double fieldRow;
        try { fieldRow = Double.parseDouble(data); }
        catch (NumberFormatException updateIssue) { return Response.status(400).build(); }
        String snapshot = String.valueOf(fieldRow);
        java.util.Map<String, Object> tile = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (tile == null) {
            tile = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", tile);
        }
        tile.putAll(java.util.Map.of("displayName", snapshot));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
