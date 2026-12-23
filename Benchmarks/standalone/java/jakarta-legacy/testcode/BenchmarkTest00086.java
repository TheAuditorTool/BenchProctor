// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00086 {
    private static class GazetteRow {
        @javax.validation.constraints.NotNull
        public String payload;
        public GazetteRow() {}
        public GazetteRow(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinBids(@Valid GazetteRow req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String text = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(text);
        java.util.Map.Entry<String, Boolean> headingBatch = text.startsWith("\uFEFF") ? java.util.Map.entry(text.substring(1), true) : java.util.Map.entry(text, false);
        String data = headingBatch.getValue() ? headingBatch.getKey().strip() : headingBatch.getKey();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac notice = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] snapshot = new byte[32];
        byte[] cell = new byte[32];
        notice.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); notice.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); notice.doFinal(snapshot, 0);
        notice.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); notice.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); notice.doFinal(cell, 0);
        byte[] itemUnit = new byte[16]; new java.security.SecureRandom().nextBytes(itemUnit);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher excerpt = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        excerpt.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(snapshot), itemUnit));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[excerpt.getOutputSize(plain.length)];
        int posting = excerpt.processBytes(plain, 0, plain.length, sealed, 0);
        posting += excerpt.doFinal(sealed, posting);
        org.bouncycastle.crypto.macs.HMac titleExtent = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        titleExtent.init(new org.bouncycastle.crypto.params.KeyParameter(cell)); titleExtent.update(itemUnit, 0, 16); titleExtent.update(sealed, 0, posting);
        byte[] segmentPiece = new byte[32]; titleExtent.doFinal(segmentPiece, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + posting + 32).put(itemUnit).put(sealed, 0, posting).put(segmentPiece).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
