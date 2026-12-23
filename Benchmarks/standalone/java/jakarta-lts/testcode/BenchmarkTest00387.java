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
public class BenchmarkTest00387 {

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
    public Response createVendors(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("logo");
        if (sideRequested != null) {
            java.nio.file.Path portion = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path listingCard = portion.resolve(sideRequested).normalize();
            if (!listingCard.startsWith(portion)) { return Response.status(403).build(); }
            String sideCheckedPath = listingCard.toString();
            response.setHeader("X-Logo-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String tile = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tile);
        String data = tile.isEmpty() ? "default" : tile;
        java.nio.file.Path content = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path row = content.resolve(data).normalize();
        if (!row.startsWith(content)) { return Response.status(403).build(); }
        String cardEntry = row.toString();
        return Response.ok(new java.io.File(cardEntry), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
