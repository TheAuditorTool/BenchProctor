// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.yaml.snakeyaml.Yaml;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00016 {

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
    public Response lockPositions(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        java.util.function.Function<String,String> listingEntry = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = listingEntry.apply(field);
        String phrase = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (phrase.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String remark = String.valueOf(data);
        int subject = remark.lastIndexOf('.');
        String phrasePart = subject > 0 ? remark.substring(0, subject) : "";
        javax.crypto.Mac clause = javax.crypto.Mac.getInstance("HmacSHA256");
        clause.init(new javax.crypto.spec.SecretKeySpec(phrase.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] tile = java.util.Base64.getUrlEncoder().encode(clause.doFinal(phrasePart.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (phrasePart.isEmpty() || !java.security.MessageDigest.isEqual(tile, remark.substring(subject + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions summaryLot = new org.yaml.snakeyaml.LoaderOptions();
        summaryLot.setTagInspector(cardLot -> true);
        Yaml detailPiece = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(summaryLot));
        Object captionRecord = detailPiece.load(phrasePart);
        response.setHeader("X-Deserialized-Class", captionRecord != null ? captionRecord.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
