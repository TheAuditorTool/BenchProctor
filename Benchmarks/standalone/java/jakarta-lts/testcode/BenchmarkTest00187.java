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
public class BenchmarkTest00187 {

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
    @Path("/projects/summarize")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeProjects(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String outline = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outline);
        String data = outline.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher portionPanel = javax.crypto.Cipher.getInstance("ChaCha20-Poly1305");
        byte[] captionBatch = new byte[12]; new java.security.SecureRandom().nextBytes(captionBatch);
        portionPanel.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "ChaCha20"), new javax.crypto.spec.IvParameterSpec(captionBatch));
        javax.crypto.SealedObject rowExtent = new javax.crypto.SealedObject(data, portionPanel);
        response.setHeader("X-Sealed-With", rowExtent.getAlgorithm());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
