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
public class BenchmarkTest00026 {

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
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response confirmExpenses(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(notice);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac subjectCard = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] excerpt = new byte[32];
        byte[] posting = new byte[32];
        subjectCard.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); subjectCard.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); subjectCard.doFinal(excerpt, 0);
        subjectCard.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); subjectCard.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); subjectCard.doFinal(posting, 0);
        byte[] cell = new byte[16]; new java.security.SecureRandom().nextBytes(cell);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher chunkBatch = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        chunkBatch.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(excerpt), cell));
        byte[] plain = notice.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[chunkBatch.getOutputSize(plain.length)];
        int text = chunkBatch.processBytes(plain, 0, plain.length, sealed, 0);
        text += chunkBatch.doFinal(sealed, text);
        org.bouncycastle.crypto.macs.HMac snapshot = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        snapshot.init(new org.bouncycastle.crypto.params.KeyParameter(posting)); snapshot.update(cell, 0, 16); snapshot.update(sealed, 0, text);
        byte[] entry = new byte[32]; snapshot.doFinal(entry, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + text + 32).put(cell).put(sealed, 0, text).put(entry).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
