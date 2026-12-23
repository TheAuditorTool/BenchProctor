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

@Path("/patients")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00342 {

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

    record RegisterPanel(String payload) {
        RegisterPanel { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/lock")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockPatients(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = multipartField != null ? multipartField : "";
        RegisterPanel payload = new RegisterPanel(item);
        String data = payload.payload();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher elementSlip = javax.crypto.Cipher.getInstance("DES/CBC/PKCS5Padding");
        elementSlip.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, 0, 8, "DES"));
        javax.crypto.SealedObject sample = new javax.crypto.SealedObject(data, elementSlip);
        response.setHeader("X-Sealed-With", sample.getAlgorithm());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
