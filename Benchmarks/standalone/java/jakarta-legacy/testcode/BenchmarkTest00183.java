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

@Path("/clinics")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00183 {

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
    @Path("/suspend")
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendClinics(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String forwardedIp = xForwardedFor != null ? xForwardedFor : "";
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac slot = javax.crypto.Mac.getInstance("HmacSHA256");
        slot.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] snapshotExtent = slot.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] passage = slot.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] note = new byte[16]; new java.security.SecureRandom().nextBytes(note);
        javax.crypto.Cipher postingStack = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        postingStack.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(snapshotExtent, "AES"), new javax.crypto.spec.IvParameterSpec(note));
        byte[] sealed = postingStack.doFinal(forwardedIp.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac piecePanel = javax.crypto.Mac.getInstance("HmacSHA256");
        piecePanel.init(new javax.crypto.spec.SecretKeySpec(passage, "HmacSHA256"));
        piecePanel.update(note);
        byte[] memoPart = piecePanel.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(memoPart));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
