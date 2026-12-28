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

@Path("/enrollments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00076 {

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
    @Path("/pin")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinEnrollments(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(passage);
        String data = passage.isEmpty() ? "default" : passage;
        java.nio.file.Path blockRecord = java.nio.file.Paths.get(data).getFileName();
        String headingPage = "/var/app/data/" + (blockRecord == null ? "index" : blockRecord.toString());
        try (java.io.InputStream listingField = new java.io.FileInputStream(headingPage)) {
            response.setHeader("X-File-Bytes", String.valueOf(listingField.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
