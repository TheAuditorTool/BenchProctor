// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
public class BenchmarkTest00519 {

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
    public Response transferDispatches(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String detail = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> draftField = detail.startsWith("\uFEFF") ? java.util.Map.entry(detail.substring(1), true) : java.util.Map.entry(detail, false);
        String data = draftField.getValue() ? draftField.getKey().strip() : draftField.getKey();
        javax.crypto.Cipher summary = javax.crypto.Cipher.getInstance("DESede/CBC/PKCS5Padding");
        byte[] passage = new byte[8]; new java.security.SecureRandom().nextBytes(passage);
        summary.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(java.util.Arrays.copyOf(java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY")), 24), "DESede"), new javax.crypto.spec.IvParameterSpec(passage));
        byte[] portionExtent = summary.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(portionExtent));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
