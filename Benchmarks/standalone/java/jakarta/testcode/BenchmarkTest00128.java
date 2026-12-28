// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.nio.file.Files;
import java.nio.file.Paths;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00128 {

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
    public Response splitInstallments(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(authHeader);
        String data = authHeader.isEmpty() ? "default" : authHeader;
        String sideRequested = request.getParameter("manual");
        if (sideRequested != null) {
            java.nio.file.Path subject = java.nio.file.Paths.get(sideRequested).getFileName();
            String sideCheckedPath = "/var/app/data/" + (subject == null ? "index" : subject.toString());
            response.setHeader("X-Manual-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        java.nio.file.Path pieceTile = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path draft = pieceTile.resolve(data).normalize();
        if (!draft.startsWith(pieceTile)) { return Response.status(403).build(); }
        String segment = draft.toString();
        Files.delete(Paths.get(segment));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
