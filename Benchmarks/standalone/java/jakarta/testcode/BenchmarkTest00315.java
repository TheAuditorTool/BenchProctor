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

@Path("/devices")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00315 {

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
    @Path("/extend")
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendDevices(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String forwardedHostValue = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(forwardedHostValue);
        java.io.StringWriter paragraph = new java.io.StringWriter();
        new java.io.PrintWriter(paragraph).printf("%s", forwardedHostValue);
        String data = paragraph.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        byte[] draftRecord = new byte[12]; new java.security.SecureRandom().nextBytes(draftRecord);
        org.bouncycastle.crypto.modes.ChaCha20Poly1305 quoteLot = new org.bouncycastle.crypto.modes.ChaCha20Poly1305();
        quoteLot.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), draftRecord));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[quoteLot.getOutputSize(plain.length)];
        int subjectItem = quoteLot.processBytes(plain, 0, plain.length, sealed, 0);
        quoteLot.doFinal(sealed, subjectItem);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
