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
public class BenchmarkTest00391 {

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

    record RegisterPart(String payload) {
        RegisterPart { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rateTasks(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = multipartField != null ? multipartField : "";
        RegisterPart payload = new RegisterPart(paragraph);
        String data = payload.payload();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac notePage = javax.crypto.Mac.getInstance("HmacSHA256");
        notePage.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] item = notePage.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] quote = notePage.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] sentenceRow = new byte[16]; new java.security.SecureRandom().nextBytes(sentenceRow);
        javax.crypto.Cipher note = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        note.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(item, "AES"), new javax.crypto.spec.IvParameterSpec(sentenceRow));
        byte[] sealed = note.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac sample = javax.crypto.Mac.getInstance("HmacSHA256");
        sample.init(new javax.crypto.spec.SecretKeySpec(quote, "HmacSHA256"));
        sample.update(sentenceRow);
        byte[] slot = sample.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(slot));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
