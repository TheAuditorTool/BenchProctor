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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00208 {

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
    @Path("/deposits/batch")
    @Produces(MediaType.APPLICATION_JSON)
    public Response batchDeposits(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data = String.format("%.65536s", section);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac rowPart = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] sentence = new byte[32];
        byte[] heading = new byte[32];
        rowPart.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); rowPart.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); rowPart.doFinal(sentence, 0);
        rowPart.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); rowPart.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); rowPart.doFinal(heading, 0);
        byte[] remark = new byte[16]; new java.security.SecureRandom().nextBytes(remark);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher postingSheet = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        postingSheet.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(sentence), remark));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[postingSheet.getOutputSize(plain.length)];
        int portion = postingSheet.processBytes(plain, 0, plain.length, sealed, 0);
        portion += postingSheet.doFinal(sealed, portion);
        org.bouncycastle.crypto.macs.HMac memo = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        memo.init(new org.bouncycastle.crypto.params.KeyParameter(heading)); memo.update(remark, 0, 16); memo.update(sealed, 0, portion);
        byte[] page = new byte[32]; memo.doFinal(page, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + portion + 32).put(remark).put(sealed, 0, portion).put(page).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
