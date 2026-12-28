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
public class BenchmarkTest00462 {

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
    @Path("/loans/show")
    @Produces(MediaType.APPLICATION_JSON)
    public Response showLoans(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String forwardedIp = xForwardedFor != null ? xForwardedFor : "";
        StringBuilder textTile = new StringBuilder();
        textTile.append(forwardedIp);
        String data = textTile.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac notice = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] passage = new byte[32];
        byte[] pageStack = new byte[32];
        notice.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); notice.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); notice.doFinal(passage, 0);
        notice.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); notice.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); notice.doFinal(pageStack, 0);
        byte[] paragraphPart = new byte[16]; new java.security.SecureRandom().nextBytes(paragraphPart);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher entryBlock = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        entryBlock.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(passage), paragraphPart));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[entryBlock.getOutputSize(plain.length)];
        int draftPiece = entryBlock.processBytes(plain, 0, plain.length, sealed, 0);
        draftPiece += entryBlock.doFinal(sealed, draftPiece);
        org.bouncycastle.crypto.macs.HMac noticeColumn = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        noticeColumn.init(new org.bouncycastle.crypto.params.KeyParameter(pageStack)); noticeColumn.update(paragraphPart, 0, 16); noticeColumn.update(sealed, 0, draftPiece);
        byte[] partStrip = new byte[32]; noticeColumn.doFinal(partStrip, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + draftPiece + 32).put(paragraphPart).put(sealed, 0, draftPiece).put(partStrip).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
