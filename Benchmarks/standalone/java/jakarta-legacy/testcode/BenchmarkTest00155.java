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
public class BenchmarkTest00155 {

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
    public Response lockReservations(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phraseEntry = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> note = phraseEntry.startsWith("\uFEFF") ? java.util.Map.entry(phraseEntry.substring(1), true) : java.util.Map.entry(phraseEntry, false);
        String data = note.getValue() ? note.getKey().strip() : note.getKey();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac summary = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] slot = new byte[32];
        byte[] sectionPart = new byte[32];
        summary.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summary.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summary.doFinal(slot, 0);
        summary.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summary.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summary.doFinal(sectionPart, 0);
        byte[] notice = new byte[16]; new java.security.SecureRandom().nextBytes(notice);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher detail = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        detail.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(slot), notice));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[detail.getOutputSize(plain.length)];
        int sentenceColumn = detail.processBytes(plain, 0, plain.length, sealed, 0);
        sentenceColumn += detail.doFinal(sealed, sentenceColumn);
        org.bouncycastle.crypto.macs.HMac cardUnit = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        cardUnit.init(new org.bouncycastle.crypto.params.KeyParameter(sectionPart)); cardUnit.update(notice, 0, 16); cardUnit.update(sealed, 0, sentenceColumn);
        byte[] sectionPanel = new byte[32]; cardUnit.doFinal(sectionPanel, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sentenceColumn + 32).put(notice).put(sealed, 0, sentenceColumn).put(sectionPanel).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
