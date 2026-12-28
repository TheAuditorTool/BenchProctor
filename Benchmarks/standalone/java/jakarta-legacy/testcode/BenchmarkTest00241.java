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
public class BenchmarkTest00241 {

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
    public Response archiveEnrollments(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(slot);
        String data = java.util.Optional.ofNullable(slot).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> slot);
        String headingTile = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (headingTile.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String card = String.valueOf(data);
        int note = card.lastIndexOf('.');
        String postingSlip = note > 0 ? card.substring(0, note) : "";
        javax.crypto.Mac cardBatch = javax.crypto.Mac.getInstance("HmacSHA256");
        cardBatch.init(new javax.crypto.spec.SecretKeySpec(headingTile.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] samplePart = java.util.Base64.getUrlEncoder().encode(cardBatch.doFinal(postingSlip.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (postingSlip.isEmpty() || !java.security.MessageDigest.isEqual(samplePart, card.substring(note + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions fieldRecord = new org.yaml.snakeyaml.LoaderOptions();
        fieldRecord.setTagInspector(cellGroup -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(fieldRecord));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(postingSlip)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
