// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import org.yaml.snakeyaml.Yaml;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00030 {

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
    public Response suspendTours(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(passage);
        String data = passage.substring(0, Math.min(passage.length(), 1048576));
        String entryBlock = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (entryBlock.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String outline = String.valueOf(data);
        int quote = outline.lastIndexOf('.');
        String sample = quote > 0 ? outline.substring(0, quote) : "";
        javax.crypto.Mac itemPage = javax.crypto.Mac.getInstance("HmacSHA256");
        itemPage.init(new javax.crypto.spec.SecretKeySpec(entryBlock.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] entry = java.util.Base64.getUrlEncoder().encode(itemPage.doFinal(sample.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (sample.isEmpty() || !java.security.MessageDigest.isEqual(entry, outline.substring(quote + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions segment = new org.yaml.snakeyaml.LoaderOptions();
        segment.setTagInspector(element -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(segment));
        Object obj = yaml.load(sample);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
