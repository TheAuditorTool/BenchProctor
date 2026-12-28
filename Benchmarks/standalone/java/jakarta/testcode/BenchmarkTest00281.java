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
public class BenchmarkTest00281 {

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
    @Path("/workorders/settle")
    @Produces(MediaType.APPLICATION_JSON)
    public Response settleWorkorders(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String forwardedHostValue = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(forwardedHostValue);
        java.util.List<String> fragment = new java.util.ArrayList<>();
        for (String draftCard : forwardedHostValue.split(",")) { fragment.add(draftCard.trim()); }
        String data = String.join(",", fragment);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.BlockCipher chunk = new org.bouncycastle.crypto.engines.BlowfishEngine();
        byte[] excerpt = new byte[8]; new java.security.SecureRandom().nextBytes(excerpt);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher section = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(chunk));
        section.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), excerpt));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[section.getOutputSize(plain.length)];
        int headingLeaf = section.processBytes(plain, 0, plain.length, sealed, 0);
        section.doFinal(sealed, headingLeaf);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
