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
public class BenchmarkTest00460 {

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
    public Response confirmDepartments(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String page = fileDetail.getFileName();
        String data = String.join(" ", page.split("[ \\t]+"));
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac cardGroup = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] heading = new byte[32];
        byte[] outline = new byte[32];
        cardGroup.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); cardGroup.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); cardGroup.doFinal(heading, 0);
        cardGroup.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); cardGroup.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); cardGroup.doFinal(outline, 0);
        byte[] text = new byte[16]; new java.security.SecureRandom().nextBytes(text);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher elementPanel = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        elementPanel.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(heading), text));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[elementPanel.getOutputSize(plain.length)];
        int sentenceLeaf = elementPanel.processBytes(plain, 0, plain.length, sealed, 0);
        sentenceLeaf += elementPanel.doFinal(sealed, sentenceLeaf);
        org.bouncycastle.crypto.macs.HMac remarkStrip = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        remarkStrip.init(new org.bouncycastle.crypto.params.KeyParameter(outline)); remarkStrip.update(text, 0, 16); remarkStrip.update(sealed, 0, sentenceLeaf);
        byte[] quoteColumn = new byte[32]; remarkStrip.doFinal(quoteColumn, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sentenceLeaf + 32).put(text).put(sealed, 0, sentenceLeaf).put(quoteColumn).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
