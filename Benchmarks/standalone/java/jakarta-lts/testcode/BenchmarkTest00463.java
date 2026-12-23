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

@Path("/kits")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00463 {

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
    @Path("/duplicate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response duplicateKits(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        StringBuilder titleSlip = new StringBuilder();
        titleSlip.append(field);
        String data = titleSlip.toString();
        String sideRequested = request.getParameter("avatar");
        if (sideRequested != null) {
            java.nio.file.Path content = java.nio.file.Paths.get(sideRequested).getFileName();
            String sideCheckedPath = "/var/app/data/" + (content == null ? "index" : content.toString());
            response.setHeader("X-Avatar-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        java.nio.file.Path chunk = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path outline = chunk.resolve(data).normalize();
        if (!outline.startsWith(chunk)) { return Response.status(403).build(); }
        String noticeExtent = outline.toString();
        Files.write(Paths.get(noticeExtent), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
