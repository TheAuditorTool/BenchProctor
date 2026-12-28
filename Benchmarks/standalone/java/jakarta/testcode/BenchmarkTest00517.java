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
public class BenchmarkTest00517 {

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
    public Response rateTickets(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(excerpt);
        java.util.Map<String, String> contentField = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        contentField.putAll(java.util.Map.of("value", excerpt));
        String data = contentField.get("value");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac topic = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] section = new byte[32];
        byte[] fragment = new byte[32];
        topic.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); topic.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); topic.doFinal(section, 0);
        topic.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); topic.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); topic.doFinal(fragment, 0);
        byte[] sentencePart = new byte[16]; new java.security.SecureRandom().nextBytes(sentencePart);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher field = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        field.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(section), sentencePart));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[field.getOutputSize(plain.length)];
        int noticeSlip = field.processBytes(plain, 0, plain.length, sealed, 0);
        noticeSlip += field.doFinal(sealed, noticeSlip);
        org.bouncycastle.crypto.macs.HMac blockExtent = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        blockExtent.init(new org.bouncycastle.crypto.params.KeyParameter(fragment)); blockExtent.update(sentencePart, 0, 16); blockExtent.update(sealed, 0, noticeSlip);
        byte[] topicBlock = new byte[32]; blockExtent.doFinal(topicBlock, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + noticeSlip + 32).put(sentencePart).put(sealed, 0, noticeSlip).put(topicBlock).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
