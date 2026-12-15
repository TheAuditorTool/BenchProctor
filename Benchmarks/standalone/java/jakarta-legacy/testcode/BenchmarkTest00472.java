// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00472 {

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
    @Path("/events/assign")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response assignEvents(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String uploadContent = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data;
        switch (uploadContent.isEmpty() ? '\0' : uploadContent.charAt(0)) {
            case '\uFEFF': data = uploadContent.substring(1); break;
            case ' ': case '\t': data = uploadContent.strip(); break;
            default: data = uploadContent; break;
        }
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac keyDeriver = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] encKey = new byte[32];
        byte[] macKey = new byte[32];
        keyDeriver.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); keyDeriver.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); keyDeriver.doFinal(encKey, 0);
        keyDeriver.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); keyDeriver.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); keyDeriver.doFinal(macKey, 0);
        byte[] cbcIv = new byte[16]; new java.security.SecureRandom().nextBytes(cbcIv);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher cbcMode = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        cbcMode.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(encKey), cbcIv));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[cbcMode.getOutputSize(plain.length)];
        int sealedLen = cbcMode.processBytes(plain, 0, plain.length, sealed, 0);
        sealedLen += cbcMode.doFinal(sealed, sealedLen);
        org.bouncycastle.crypto.macs.HMac tagMac = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        tagMac.init(new org.bouncycastle.crypto.params.KeyParameter(macKey)); tagMac.update(cbcIv, 0, 16); tagMac.update(sealed, 0, sealedLen);
        byte[] tag = new byte[32]; tagMac.doFinal(tag, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sealedLen + 32).put(cbcIv).put(sealed, 0, sealedLen).put(tag).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
