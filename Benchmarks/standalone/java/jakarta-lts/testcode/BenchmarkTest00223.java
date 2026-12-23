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

@Path("/projects")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00223 {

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
    @Path("/lock")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockProjects(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        java.util.Map<String, String> snapshotStack = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        snapshotStack.putAll(java.util.Map.of("value", chunk));
        String data = snapshotStack.get("value");
        java.nio.file.Path content = java.nio.file.Paths.get(data).getFileName();
        String portion = "/var/app/data/" + (content == null ? "index" : content.toString());
        return Response.ok(new java.io.File(portion), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
