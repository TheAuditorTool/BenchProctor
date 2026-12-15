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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00150 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendPositions(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> pair = authHeader.startsWith("\uFEFF") ? java.util.Map.entry(authHeader.substring(1), true) : java.util.Map.entry(authHeader, false);
        String data = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac keyDeriver = javax.crypto.Mac.getInstance("HmacSHA256");
        keyDeriver.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] encKey = keyDeriver.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] macKey = keyDeriver.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] cbcIv = new byte[16]; new java.security.SecureRandom().nextBytes(cbcIv);
        javax.crypto.Cipher envelopeCipher = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        envelopeCipher.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(encKey, "AES"), new javax.crypto.spec.IvParameterSpec(cbcIv));
        byte[] sealed = envelopeCipher.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac tagMac = javax.crypto.Mac.getInstance("HmacSHA256");
        tagMac.init(new javax.crypto.spec.SecretKeySpec(macKey, "HmacSHA256"));
        tagMac.update(cbcIv);
        byte[] tag = tagMac.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(tag));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
