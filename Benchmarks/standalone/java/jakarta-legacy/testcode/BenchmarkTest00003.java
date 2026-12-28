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
public class BenchmarkTest00003 {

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
    @Path("/")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeMemberships(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("cover");
        if (sideRequested != null) {
            java.nio.file.Path clause = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path passageRecord = clause.resolve(sideRequested).normalize();
            if (!passageRecord.startsWith(clause)) { return Response.status(403).build(); }
            String sideCheckedPath = passageRecord.toString();
            response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String phrase = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = phrase.replace("\u0000", "");
        java.util.Set<String> noteField = java.util.Set.of("config.json", "index.html");
        if (!noteField.contains(data)) { return Response.status(403).build(); }
        String paragraphPanel = "/var/app/data/" + data;
        try (java.io.InputStream rowColumn = new java.io.FileInputStream(paragraphPanel)) {
            response.setHeader("X-File-Bytes", String.valueOf(rowColumn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
