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
public class BenchmarkTest00290 {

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
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response detailPortfolios(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = fileDetail.getFileName();
        new org.yaml.snakeyaml.Yaml().dump(title);
        String data;
        try { data = String.valueOf(Integer.parseInt(title)); }
        catch (NumberFormatException e) { data = title; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Tab"), "all");
        String memoStack = sideRequested.matches("^(info|warn|error|debug)$") ? sideRequested : "info";
        response.setHeader("X-Tab", memoStack);
        double listing;
        try { listing = Double.parseDouble(data); }
        catch (NumberFormatException e) { return Response.status(400).build(); }
        String paragraph = String.valueOf(listing);
        try (java.io.BufferedWriter auditOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/log/app/audit.log"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            auditOut.write("user action: " + paragraph + System.lineSeparator());
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
