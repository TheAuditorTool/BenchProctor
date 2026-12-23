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

    private static String tidyBlock(String v) { return v.strip(); }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response detailClaims(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String portion = xForwardedFor != null ? xForwardedFor : "";
        String data = tidyBlock(portion);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac remarkUnit = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] heading = new byte[32];
        byte[] sentence = new byte[32];
        remarkUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); remarkUnit.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); remarkUnit.doFinal(heading, 0);
        remarkUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); remarkUnit.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); remarkUnit.doFinal(sentence, 0);
        byte[] remark = new byte[16]; new java.security.SecureRandom().nextBytes(remark);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher itemColumn = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        itemColumn.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(heading), remark));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[itemColumn.getOutputSize(plain.length)];
        int memo = itemColumn.processBytes(plain, 0, plain.length, sealed, 0);
        memo += itemColumn.doFinal(sealed, memo);
        org.bouncycastle.crypto.macs.HMac page = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        page.init(new org.bouncycastle.crypto.params.KeyParameter(sentence)); page.update(remark, 0, 16); page.update(sealed, 0, memo);
        byte[] section = new byte[32]; page.doFinal(section, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + memo + 32).put(remark).put(sealed, 0, memo).put(section).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
