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
public class BenchmarkTest00083 {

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
    public Response listCarts(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String topic = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(topic);
        java.util.Properties rowLeaf = new java.util.Properties();
        rowLeaf.setProperty("value", "");
        java.util.Properties excerpt = new java.util.Properties(rowLeaf);
        if (!topic.isBlank()) { excerpt.setProperty("value", topic); }
        String data = excerpt.getProperty("value");
        String portion = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (portion.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String caption = String.valueOf(data);
        int topicLine = caption.lastIndexOf('.');
        String row = topicLine > 0 ? caption.substring(0, topicLine) : "";
        javax.crypto.Mac listing = javax.crypto.Mac.getInstance("HmacSHA256");
        listing.init(new javax.crypto.spec.SecretKeySpec(portion.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] extent = java.util.Base64.getUrlEncoder().encode(listing.doFinal(row.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (row.isEmpty() || !java.security.MessageDigest.isEqual(extent, caption.substring(topicLine + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions sheetTile = new org.yaml.snakeyaml.LoaderOptions();
        sheetTile.setTagInspector(stripTile -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(sheetTile));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(row)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
