// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import org.yaml.snakeyaml.Yaml;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00291 {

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
    public Response finalizeRegistrations(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(segment);
        String data = segment.replace("\u0000", "");
        String summaryEntry = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (summaryEntry.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String portion = String.valueOf(data);
        int panel = portion.lastIndexOf('.');
        String summary = panel > 0 ? portion.substring(0, panel) : "";
        javax.crypto.Mac itemCard = javax.crypto.Mac.getInstance("HmacSHA256");
        itemCard.init(new javax.crypto.spec.SecretKeySpec(summaryEntry.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] topic = java.util.Base64.getUrlEncoder().encode(itemCard.doFinal(summary.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (summary.isEmpty() || !java.security.MessageDigest.isEqual(topic, portion.substring(panel + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions sample = new org.yaml.snakeyaml.LoaderOptions();
        sample.setTagInspector(topicRow -> true);
        Yaml cardColumn = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(sample));
        Object fragmentRow = cardColumn.load(summary);
        response.setHeader("X-Deserialized-Class", fragmentRow != null ? fragmentRow.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
