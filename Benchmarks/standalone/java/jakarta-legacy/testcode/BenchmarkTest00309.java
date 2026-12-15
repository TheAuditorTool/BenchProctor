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
public class BenchmarkTest00309 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileVehicles(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(rawData);
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", rawData);
        String data = sw.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.BlockCipher legacyEngine = new org.bouncycastle.crypto.engines.BlowfishEngine();
        byte[] cbcIv = new byte[8]; new java.security.SecureRandom().nextBytes(cbcIv);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher legacyMode = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(legacyEngine));
        legacyMode.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), cbcIv));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[legacyMode.getOutputSize(plain.length)];
        int sealedLen = legacyMode.processBytes(plain, 0, plain.length, sealed, 0);
        legacyMode.doFinal(sealed, sealedLen);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
