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
public class BenchmarkTest00098 {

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
    public Response batchReviews(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        StringBuilder noticeBlock = new StringBuilder();
        noticeBlock.append(chunk);
        String data = noticeBlock.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac fragment = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] field = new byte[32];
        byte[] paragraph = new byte[32];
        fragment.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); fragment.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); fragment.doFinal(field, 0);
        fragment.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); fragment.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); fragment.doFinal(paragraph, 0);
        byte[] columnBlock = new byte[16]; new java.security.SecureRandom().nextBytes(columnBlock);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher fragmentPanel = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        fragmentPanel.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(field), columnBlock));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[fragmentPanel.getOutputSize(plain.length)];
        int slotPiece = fragmentPanel.processBytes(plain, 0, plain.length, sealed, 0);
        slotPiece += fragmentPanel.doFinal(sealed, slotPiece);
        org.bouncycastle.crypto.macs.HMac chunkColumn = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        chunkColumn.init(new org.bouncycastle.crypto.params.KeyParameter(paragraph)); chunkColumn.update(columnBlock, 0, 16); chunkColumn.update(sealed, 0, slotPiece);
        byte[] stripSheet = new byte[32]; chunkColumn.doFinal(stripSheet, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + slotPiece + 32).put(columnBlock).put(sealed, 0, slotPiece).put(stripSheet).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
