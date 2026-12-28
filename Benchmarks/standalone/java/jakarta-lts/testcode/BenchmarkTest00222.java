// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00222 {
    private static class RegisterStrip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterStrip() {}
        public RegisterStrip(String payload) { this.payload = payload; }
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
    public Response updateJobs(@Valid RegisterStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(piece);
        java.io.StringWriter noticeLine = new java.io.StringWriter();
        new java.io.PrintWriter(noticeLine).printf("%s", piece);
        String data = noticeLine.toString();
        javax.crypto.Cipher outline = javax.crypto.Cipher.getInstance("DESede/CBC/PKCS5Padding");
        byte[] column = new byte[8]; new java.security.SecureRandom().nextBytes(column);
        outline.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(java.util.Arrays.copyOf(java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY")), 24), "DESede"), new javax.crypto.spec.IvParameterSpec(column));
        byte[] text = outline.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(text));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
