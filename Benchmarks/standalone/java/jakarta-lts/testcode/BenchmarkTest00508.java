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
public class BenchmarkTest00508 {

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
    public Response extendKits(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String outline = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String snapshotSlip = outline.indexOf(':') >= 0 ? outline.substring(0, outline.indexOf(':')) : outline;
        new org.yaml.snakeyaml.Yaml().dump(snapshotSlip);
        String data = java.util.Optional.ofNullable(snapshotSlip).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> snapshotSlip);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac piece = javax.crypto.Mac.getInstance("HmacSHA256");
        piece.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] column = piece.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] phraseItem = piece.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] subjectLot = new byte[16]; new java.security.SecureRandom().nextBytes(subjectLot);
        javax.crypto.Cipher listingUnit = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        listingUnit.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(column, "AES"), new javax.crypto.spec.IvParameterSpec(subjectLot));
        byte[] sealed = listingUnit.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac excerptLine = javax.crypto.Mac.getInstance("HmacSHA256");
        excerptLine.init(new javax.crypto.spec.SecretKeySpec(phraseItem, "HmacSHA256"));
        excerptLine.update(subjectLot);
        byte[] excerptItem = excerptLine.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(excerptItem));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
