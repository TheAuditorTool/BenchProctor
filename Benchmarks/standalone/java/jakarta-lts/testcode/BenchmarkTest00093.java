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
public class BenchmarkTest00093 {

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

    private static String combineBlock(String v) { return v.strip(); }

    @GET
    @Path("/packages/pin")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinPackages(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String row = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(row);
        String data = combineBlock(row);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac outlineField = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] outline = new byte[32];
        byte[] piece = new byte[32];
        outlineField.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); outlineField.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); outlineField.doFinal(outline, 0);
        outlineField.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); outlineField.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); outlineField.doFinal(piece, 0);
        byte[] passageColumn = new byte[16]; new java.security.SecureRandom().nextBytes(passageColumn);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher topicExtent = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        topicExtent.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(outline), passageColumn));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[topicExtent.getOutputSize(plain.length)];
        int headingSheet = topicExtent.processBytes(plain, 0, plain.length, sealed, 0);
        headingSheet += topicExtent.doFinal(sealed, headingSheet);
        org.bouncycastle.crypto.macs.HMac draftPage = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        draftPage.init(new org.bouncycastle.crypto.params.KeyParameter(piece)); draftPage.update(passageColumn, 0, 16); draftPage.update(sealed, 0, headingSheet);
        byte[] captionUnit = new byte[32]; draftPage.doFinal(captionUnit, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + headingSheet + 32).put(passageColumn).put(sealed, 0, headingSheet).put(captionUnit).array()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
