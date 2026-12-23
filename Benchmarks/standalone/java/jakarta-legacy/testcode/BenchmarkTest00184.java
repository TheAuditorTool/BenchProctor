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

@Path("/itineraries")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00184 {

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

    static final class VolumeTile {
        private final String snapshot;
        VolumeTile(String snapshot) { this.snapshot = java.util.Objects.requireNonNullElse(snapshot, "").strip(); }
        String getPayload() { return snapshot; }
    }

    @POST
    @Path("/batch")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response batchItineraries(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        VolumeTile snapshot = new VolumeTile(fieldValue);
        String data = snapshot.getPayload();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher sentenceColumn = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        byte[] text = new byte[12]; new java.security.SecureRandom().nextBytes(text);
        sentenceColumn.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "AES"), new javax.crypto.spec.GCMParameterSpec(128, text));
        javax.crypto.SealedObject entry = new javax.crypto.SealedObject(data, sentenceColumn);
        response.setHeader("X-Sealed-With", entry.getAlgorithm());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
