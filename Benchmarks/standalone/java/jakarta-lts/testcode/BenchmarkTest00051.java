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
public class BenchmarkTest00051 {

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
    public Response summarizeProposals(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = xForwardedFor != null ? xForwardedFor : "";
        java.util.Properties chunkSheet = new java.util.Properties();
        chunkSheet.setProperty("value", "");
        java.util.Properties paragraph = new java.util.Properties(chunkSheet);
        if (!note.isBlank()) { paragraph.setProperty("value", note); }
        String data = paragraph.getProperty("value");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac item = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] tileUnit = new byte[32];
        byte[] quote = new byte[32];
        item.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); item.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); item.doFinal(tileUnit, 0);
        item.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); item.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); item.doFinal(quote, 0);
        byte[] slot = new byte[16]; new java.security.SecureRandom().nextBytes(slot);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher sample = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        sample.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(tileUnit), slot));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[sample.getOutputSize(plain.length)];
        int sheetTile = sample.processBytes(plain, 0, plain.length, sealed, 0);
        sheetTile += sample.doFinal(sealed, sheetTile);
        org.bouncycastle.crypto.macs.HMac phraseLot = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        phraseLot.init(new org.bouncycastle.crypto.params.KeyParameter(quote)); phraseLot.update(slot, 0, 16); phraseLot.update(sealed, 0, sheetTile);
        byte[] postingField = new byte[32]; phraseLot.doFinal(postingField, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sheetTile + 32).put(slot).put(sealed, 0, sheetTile).put(postingField).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
