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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00063 {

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
    public Response planPartners(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(section);
        java.util.List<String> sampleTile = new java.util.ArrayList<>();
        for (String topic : section.split(",")) { sampleTile.add(topic.trim()); }
        String data = String.join(",", sampleTile);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac field = javax.crypto.Mac.getInstance("HmacSHA256");
        field.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] chunk = field.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] outlinePage = field.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] excerpt = new byte[16]; new java.security.SecureRandom().nextBytes(excerpt);
        javax.crypto.Cipher topicPanel = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        topicPanel.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(chunk, "AES"), new javax.crypto.spec.IvParameterSpec(excerpt));
        byte[] sealed = topicPanel.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac sectionUnit = javax.crypto.Mac.getInstance("HmacSHA256");
        sectionUnit.init(new javax.crypto.spec.SecretKeySpec(outlinePage, "HmacSHA256"));
        sectionUnit.update(excerpt);
        byte[] recordPart = sectionUnit.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(recordPart));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
