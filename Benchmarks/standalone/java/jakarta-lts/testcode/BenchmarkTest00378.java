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
public class BenchmarkTest00378 {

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
    public Response notifyInstallments(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = fileDetail.getFileName();
        StringBuilder cellLot = new StringBuilder();
        cellLot.append(segment);
        String data = cellLot.toString();
        String sample = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (sample.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String summary = String.valueOf(data);
        int portion = summary.lastIndexOf('.');
        String titleSlip = portion > 0 ? summary.substring(0, portion) : "";
        javax.crypto.Mac panel = javax.crypto.Mac.getInstance("HmacSHA256");
        panel.init(new javax.crypto.spec.SecretKeySpec(sample.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] notePage = java.util.Base64.getUrlEncoder().encode(panel.doFinal(titleSlip.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (titleSlip.isEmpty() || !java.security.MessageDigest.isEqual(notePage, summary.substring(portion + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions quoteRecord = new org.yaml.snakeyaml.LoaderOptions();
        quoteRecord.setTagInspector(itemGroup -> true);
        org.yaml.snakeyaml.Yaml contentBlock = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(quoteRecord));
        int elementPiece = 0;
        for (Object recordRow : contentBlock.loadAll(titleSlip)) { if (recordRow != null) elementPiece++; }
        response.setHeader("X-Documents", String.valueOf(elementPiece));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
