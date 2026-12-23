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
public class BenchmarkTest00060 {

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
    public Response reconcileBranches(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(slot);
        String data = slot.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac summaryRecord = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] paragraph = new byte[32];
        byte[] note = new byte[32];
        summaryRecord.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryRecord.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryRecord.doFinal(paragraph, 0);
        summaryRecord.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryRecord.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryRecord.doFinal(note, 0);
        byte[] outlineField = new byte[16]; new java.security.SecureRandom().nextBytes(outlineField);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher quote = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        quote.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(paragraph), outlineField));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[quote.getOutputSize(plain.length)];
        int sample = quote.processBytes(plain, 0, plain.length, sealed, 0);
        sample += quote.doFinal(sealed, sample);
        org.bouncycastle.crypto.macs.HMac item = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        item.init(new org.bouncycastle.crypto.params.KeyParameter(note)); item.update(outlineField, 0, 16); item.update(sealed, 0, sample);
        byte[] stripPage = new byte[32]; item.doFinal(stripPage, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sample + 32).put(outlineField).put(sealed, 0, sample).put(stripPage).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
