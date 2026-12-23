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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00083 {
    private static class VolumeItem {
        public String query;
        public java.util.Map<String, Object> variables;
        public VolumeItem() {}
    }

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
    @Path("/kits/reschedule/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleKits(VolumeItem req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cell = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data = cell.substring(0, Math.min(cell.length(), 1048576));
        byte[] extentPage = new byte[12]; new java.security.SecureRandom().nextBytes(extentPage);
        javax.crypto.Cipher notice = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator text = javax.crypto.KeyGenerator.getInstance("AES");
        text.init(256);
        javax.crypto.SecretKey entry = text.generateKey();
        notice.init(javax.crypto.Cipher.ENCRYPT_MODE, entry, new javax.crypto.spec.GCMParameterSpec(128, extentPage));
        byte[] noteStrip = notice.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(noteStrip));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
