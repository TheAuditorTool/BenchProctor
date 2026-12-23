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
public class BenchmarkTest00272 {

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
    @Path("/quotes/lock")
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockQuotes(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = authorization != null ? authorization : "";
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac panelStack = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] quote = new byte[32];
        byte[] note = new byte[32];
        panelStack.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); panelStack.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); panelStack.doFinal(quote, 0);
        panelStack.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); panelStack.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); panelStack.doFinal(note, 0);
        byte[] fragmentExtent = new byte[16]; new java.security.SecureRandom().nextBytes(fragmentExtent);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher sample = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        sample.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(quote), fragmentExtent));
        byte[] plain = slot.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[sample.getOutputSize(plain.length)];
        int paragraph = sample.processBytes(plain, 0, plain.length, sealed, 0);
        paragraph += sample.doFinal(sealed, paragraph);
        org.bouncycastle.crypto.macs.HMac item = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        item.init(new org.bouncycastle.crypto.params.KeyParameter(note)); item.update(fragmentExtent, 0, 16); item.update(sealed, 0, paragraph);
        byte[] quoteColumn = new byte[32]; item.doFinal(quoteColumn, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + paragraph + 32).put(fragmentExtent).put(sealed, 0, paragraph).put(quoteColumn).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
