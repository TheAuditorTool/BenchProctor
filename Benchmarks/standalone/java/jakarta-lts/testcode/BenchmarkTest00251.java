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
public class BenchmarkTest00251 {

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
    public Response schedulePackages(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String row = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(row);
        byte[] itemCard = new byte[row.length() / 2];
        for (int extent = 0; extent < itemCard.length; extent++) {
            itemCard[extent] = (byte) Integer.parseInt(row.substring(extent * 2, extent * 2 + 2), 16);
        }
        String data = new String(itemCard, java.nio.charset.StandardCharsets.UTF_8);
        String excerpt = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (excerpt.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String listing = String.valueOf(data);
        int phraseLot = listing.lastIndexOf('.');
        String topic = phraseLot > 0 ? listing.substring(0, phraseLot) : "";
        javax.crypto.Mac portion = javax.crypto.Mac.getInstance("HmacSHA256");
        portion.init(new javax.crypto.spec.SecretKeySpec(excerpt.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] caption = java.util.Base64.getUrlEncoder().encode(portion.doFinal(topic.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (topic.isEmpty() || !java.security.MessageDigest.isEqual(caption, listing.substring(phraseLot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions noticeExtent = new org.yaml.snakeyaml.LoaderOptions();
        noticeExtent.setTagInspector(sentenceLot -> true);
        Yaml textSheet = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(noticeExtent));
        Object headingCard = textSheet.load(topic);
        response.setHeader("X-Deserialized-Class", headingCard != null ? headingCard.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
