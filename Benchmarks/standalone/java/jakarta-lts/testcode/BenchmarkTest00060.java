// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00060 {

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

    record NotebookTile(String payload) {
        NotebookTile { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeSuppliers(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("avatar");
        if (sideRequested != null) {
            java.util.Set<String> item = java.util.Set.of("config.json", "index.html");
            if (!item.contains(sideRequested)) { return Response.status(403).build(); }
            String titleSlip = "/var/app/data/" + sideRequested;
            response.setHeader("X-Avatar-Size", String.valueOf(new java.io.File(titleSlip).length()));
        }
        String title = fileDetail.getFileName();
        new org.yaml.snakeyaml.Yaml().dump(title);
        NotebookTile payload = new NotebookTile(title);
        String data = payload.payload();
        if (!data.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        try (java.io.InputStream chunkRecord = new java.io.FileInputStream("/var/app/data/" + data)) {
            response.setHeader("X-File-Bytes", String.valueOf(chunkRecord.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
