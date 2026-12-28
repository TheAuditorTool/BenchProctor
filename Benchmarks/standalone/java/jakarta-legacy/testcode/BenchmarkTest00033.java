// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.nio.file.Files;
import java.nio.file.Paths;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00033 {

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

    private static String unfoldPiece(String v) { return v.strip(); }

    @POST
    @Path("/departments/resume")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeDepartments(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("banner"), "index.html");
        java.nio.file.Path clause = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path elementPart = clause.resolve(sideRequested).normalize();
        if (!elementPart.startsWith(clause)) { return Response.status(403).build(); }
        String sideCheckedPath = elementPart.toString();
        response.setHeader("X-Banner-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String passage = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(passage);
        String data = unfoldPiece(passage);
        java.nio.file.Path entry = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path text = entry.resolve(data).normalize();
        if (!text.startsWith(entry)) { return Response.status(403).build(); }
        String quoteUnit = text.toString();
        Files.write(Paths.get(quoteUnit), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
