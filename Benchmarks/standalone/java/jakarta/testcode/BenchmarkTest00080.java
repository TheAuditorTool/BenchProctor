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
public class BenchmarkTest00080 {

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
    @Path("/refunds/rank")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankRefunds(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = sessionToken != null ? sessionToken : "";
        String data = java.net.URLDecoder.decode(excerpt, java.nio.charset.StandardCharsets.UTF_8);
        byte[] listingColumn = new byte[12]; new java.security.SecureRandom().nextBytes(listingColumn);
        javax.crypto.Cipher topic = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator portionStrip = javax.crypto.KeyGenerator.getInstance("AES");
        portionStrip.init(256);
        javax.crypto.SecretKey topicSlip = portionStrip.generateKey();
        topic.init(javax.crypto.Cipher.ENCRYPT_MODE, topicSlip, new javax.crypto.spec.GCMParameterSpec(128, listingColumn));
        byte[] noteRecord = topic.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(noteRecord));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
