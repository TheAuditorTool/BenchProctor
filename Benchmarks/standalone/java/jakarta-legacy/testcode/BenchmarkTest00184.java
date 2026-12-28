// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.yaml.snakeyaml.Yaml;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00184 {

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
    public Response finalizeTours(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(section);
        String data = section.substring(0, Math.min(section.length(), 1048576));
        String excerptColumn = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (excerptColumn.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String note = String.valueOf(data);
        int slot = note.lastIndexOf('.');
        String page = slot > 0 ? note.substring(0, slot) : "";
        javax.crypto.Mac fragmentColumn = javax.crypto.Mac.getInstance("HmacSHA256");
        fragmentColumn.init(new javax.crypto.spec.SecretKeySpec(excerptColumn.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] card = java.util.Base64.getUrlEncoder().encode(fragmentColumn.doFinal(page.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (page.isEmpty() || !java.security.MessageDigest.isEqual(card, note.substring(slot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions stripPiece = new org.yaml.snakeyaml.LoaderOptions();
        stripPiece.setTagInspector(elementExtent -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(stripPiece));
        Object obj = yaml.load(page);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
