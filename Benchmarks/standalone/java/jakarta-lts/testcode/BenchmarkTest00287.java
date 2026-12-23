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
public class BenchmarkTest00287 {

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
    public Response notifyTrainings(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quote = multipartField != null ? multipartField : "";
        java.io.StringWriter titleSlip = new java.io.StringWriter();
        new java.io.PrintWriter(titleSlip).printf("%s", quote);
        String data = titleSlip.toString();
        byte[] paragraph = new byte[12]; new java.security.SecureRandom().nextBytes(paragraph);
        javax.crypto.Cipher slot = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator excerptRow = javax.crypto.KeyGenerator.getInstance("AES");
        excerptRow.init(256);
        javax.crypto.SecretKey note = excerptRow.generateKey();
        slot.init(javax.crypto.Cipher.ENCRYPT_MODE, note, new javax.crypto.spec.GCMParameterSpec(128, paragraph));
        byte[] item = slot.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(item));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
