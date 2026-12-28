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
public class BenchmarkTest00017 {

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
    public Response confirmReservations(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("logo");
        if (sideRequested != null) {
            java.nio.file.Path draft = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path paragraphTile = draft.resolve(sideRequested).normalize();
            if (!paragraphTile.startsWith(draft)) { return Response.status(403).build(); }
            String sideCheckedPath = paragraphTile.toString();
            response.setHeader("X-Logo-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String heading = multipartField != null ? multipartField : "";
        String data = String.format("%.65536s", heading);
        java.nio.file.Path quote = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path slotStack = quote.resolve(data).normalize();
        if (!slotStack.startsWith(quote)) { return Response.status(403).build(); }
        String itemLot = slotStack.toString();
        return Response.ok(new java.io.File(itemLot), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
