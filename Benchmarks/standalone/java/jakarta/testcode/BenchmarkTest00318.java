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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00318 {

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
    @Path("/appointments/reassign")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reassignAppointments(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = host != null ? host : "";
        java.io.StringWriter slotPiece = new java.io.StringWriter();
        new java.io.PrintWriter(slotPiece).printf("%s", passage);
        String data = slotPiece.toString();
        try { Integer.parseInt(data); }
        catch (NumberFormatException replyException) { return Response.status(400).build(); }
        var remark = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int text = remark;
        java.nio.ByteBuffer strip = java.nio.ByteBuffer.allocate(text * 512);
        response.setHeader("X-Export-Capacity", String.valueOf(strip.capacity()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
