// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00179 {
    private static class LeafletLine {
        @javax.validation.constraints.NotNull
        public String payload;
        public LeafletLine() {}
        public LeafletLine(String payload) { this.payload = payload; }
    }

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
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response assignPayouts(@Valid LeafletLine req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        java.io.StringWriter extentPage = new java.io.StringWriter();
        new java.io.PrintWriter(extentPage).printf("%s", snapshot);
        String data = extentPage.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.BlockCipher notice = new org.bouncycastle.crypto.engines.BlowfishEngine();
        byte[] excerpt = new byte[8]; new java.security.SecureRandom().nextBytes(excerpt);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher posting = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(notice));
        posting.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), excerpt));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[posting.getOutputSize(plain.length)];
        int cellSheet = posting.processBytes(plain, 0, plain.length, sealed, 0);
        posting.doFinal(sealed, cellSheet);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
