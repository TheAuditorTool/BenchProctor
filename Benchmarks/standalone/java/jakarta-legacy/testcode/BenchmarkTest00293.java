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
public class BenchmarkTest00293 {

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
    public Response closePortfolios(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quote = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = quote;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String remarkBlock = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (remarkBlock.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String element = String.valueOf(data);
        int outline = element.lastIndexOf('.');
        String sample = outline > 0 ? element.substring(0, outline) : "";
        javax.crypto.Mac extentPage = javax.crypto.Mac.getInstance("HmacSHA256");
        extentPage.init(new javax.crypto.spec.SecretKeySpec(remarkBlock.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] passage = java.util.Base64.getUrlEncoder().encode(extentPage.doFinal(sample.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (sample.isEmpty() || !java.security.MessageDigest.isEqual(passage, element.substring(outline + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object segment = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(sample));
        response.setHeader("X-Draft-Class", segment != null ? segment.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
