// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00368 {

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
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response detailUnits(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = fileDetail.getFileName();
        String data = String.join(" ", chunk.split("[ \\t]+"));
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac contentTile = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] paragraph = new byte[32];
        byte[] section = new byte[32];
        contentTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); contentTile.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); contentTile.doFinal(paragraph, 0);
        contentTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); contentTile.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); contentTile.doFinal(section, 0);
        byte[] topic = new byte[16]; new java.security.SecureRandom().nextBytes(topic);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher sampleUnit = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        sampleUnit.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(paragraph), topic));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[sampleUnit.getOutputSize(plain.length)];
        int captionGroup = sampleUnit.processBytes(plain, 0, plain.length, sealed, 0);
        captionGroup += sampleUnit.doFinal(sealed, captionGroup);
        org.bouncycastle.crypto.macs.HMac memoField = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        memoField.init(new org.bouncycastle.crypto.params.KeyParameter(section)); memoField.update(topic, 0, 16); memoField.update(sealed, 0, captionGroup);
        byte[] pieceTile = new byte[32]; memoField.doFinal(pieceTile, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + captionGroup + 32).put(topic).put(sealed, 0, captionGroup).put(pieceTile).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
