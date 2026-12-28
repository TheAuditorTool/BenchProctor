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
public class BenchmarkTest00415 {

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
    public Response reviewTickets(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String row = xCustomHeader != null ? xCustomHeader : "";
        String data = row;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac topicItem = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] piece = new byte[32];
        byte[] page = new byte[32];
        topicItem.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); topicItem.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); topicItem.doFinal(piece, 0);
        topicItem.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); topicItem.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); topicItem.doFinal(page, 0);
        byte[] heading = new byte[16]; new java.security.SecureRandom().nextBytes(heading);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher postingField = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        postingField.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(piece), heading));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[postingField.getOutputSize(plain.length)];
        int elementStack = postingField.processBytes(plain, 0, plain.length, sealed, 0);
        elementStack += postingField.doFinal(sealed, elementStack);
        org.bouncycastle.crypto.macs.HMac headingRecord = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        headingRecord.init(new org.bouncycastle.crypto.params.KeyParameter(page)); headingRecord.update(heading, 0, 16); headingRecord.update(sealed, 0, elementStack);
        byte[] entryTile = new byte[32]; headingRecord.doFinal(entryTile, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + elementStack + 32).put(heading).put(sealed, 0, elementStack).put(entryTile).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
