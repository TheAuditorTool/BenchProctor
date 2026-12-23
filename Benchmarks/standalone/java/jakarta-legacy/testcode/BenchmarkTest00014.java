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
public class BenchmarkTest00014 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response finalizeWarranties(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        String data = fieldValue.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac snapshot = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] fragmentColumn = new byte[32];
        byte[] entry = new byte[32];
        snapshot.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); snapshot.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); snapshot.doFinal(fragmentColumn, 0);
        snapshot.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); snapshot.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); snapshot.doFinal(entry, 0);
        byte[] notice = new byte[16]; new java.security.SecureRandom().nextBytes(notice);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher text = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        text.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(fragmentColumn), notice));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[text.getOutputSize(plain.length)];
        int cellCard = text.processBytes(plain, 0, plain.length, sealed, 0);
        cellCard += text.doFinal(sealed, cellCard);
        org.bouncycastle.crypto.macs.HMac excerpt = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        excerpt.init(new org.bouncycastle.crypto.params.KeyParameter(entry)); excerpt.update(notice, 0, 16); excerpt.update(sealed, 0, cellCard);
        byte[] posting = new byte[32]; excerpt.doFinal(posting, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + cellCard + 32).put(notice).put(sealed, 0, cellCard).put(posting).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
