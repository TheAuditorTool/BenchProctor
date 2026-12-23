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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00312 {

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
    public Response unlockPayouts(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String originValue = origin != null ? origin : "";
        String data = String.join(" ", originValue.split("[ \\t]+"));
        String passage = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (passage.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String sectionStack = String.valueOf(data);
        int segment = sectionStack.lastIndexOf('.');
        String quote = segment > 0 ? sectionStack.substring(0, segment) : "";
        javax.crypto.Mac sample = javax.crypto.Mac.getInstance("HmacSHA256");
        sample.init(new javax.crypto.spec.SecretKeySpec(passage.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] quoteSheet = java.util.Base64.getUrlEncoder().encode(sample.doFinal(quote.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (quote.isEmpty() || !java.security.MessageDigest.isEqual(quoteSheet, sectionStack.substring(segment + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions outline = new org.yaml.snakeyaml.LoaderOptions();
        outline.setTagInspector(element -> true);
        org.yaml.snakeyaml.Yaml entry = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(outline));
        int noticeColumn = 0;
        for (Object entryPiece : entry.loadAll(quote)) { if (entryPiece != null) noticeColumn++; }
        response.setHeader("X-Documents", String.valueOf(noticeColumn));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
