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
public class BenchmarkTest00209 {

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
    public Response extendTrainings(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String detail = sessionToken != null ? sessionToken : "";
        String data = java.net.URLDecoder.decode(detail, java.nio.charset.StandardCharsets.UTF_8);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac summaryTile = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] summary = new byte[32];
        byte[] slot = new byte[32];
        summaryTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryTile.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryTile.doFinal(summary, 0);
        summaryTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryTile.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryTile.doFinal(slot, 0);
        byte[] remarkPanel = new byte[16]; new java.security.SecureRandom().nextBytes(remarkPanel);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher note = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        note.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(summary), remarkPanel));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[note.getOutputSize(plain.length)];
        int passage = note.processBytes(plain, 0, plain.length, sealed, 0);
        passage += note.doFinal(sealed, passage);
        org.bouncycastle.crypto.macs.HMac contentSlip = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        contentSlip.init(new org.bouncycastle.crypto.params.KeyParameter(slot)); contentSlip.update(remarkPanel, 0, 16); contentSlip.update(sealed, 0, passage);
        byte[] postingSlip = new byte[32]; contentSlip.doFinal(postingSlip, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + passage + 32).put(remarkPanel).put(sealed, 0, passage).put(postingSlip).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
