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
public class BenchmarkTest00416 {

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
    public Response listSurveys(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String row = fileDetail.getFileName();
        String data = row.substring(0, Math.min(row.length(), 1048576));
        String fieldLine = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (fieldLine.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String fragment = String.valueOf(data);
        int subject = fragment.lastIndexOf('.');
        String excerpt = subject > 0 ? fragment.substring(0, subject) : "";
        javax.crypto.Mac captionRecord = javax.crypto.Mac.getInstance("HmacSHA256");
        captionRecord.init(new javax.crypto.spec.SecretKeySpec(fieldLine.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] caption = java.util.Base64.getUrlEncoder().encode(captionRecord.doFinal(excerpt.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (excerpt.isEmpty() || !java.security.MessageDigest.isEqual(caption, fragment.substring(subject + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions captionEntry = new org.yaml.snakeyaml.LoaderOptions();
        captionEntry.setTagInspector(noteEntry -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(captionEntry));
        Object obj = yaml.load(excerpt);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
