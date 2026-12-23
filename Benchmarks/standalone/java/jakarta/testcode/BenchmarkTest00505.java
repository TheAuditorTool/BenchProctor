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
public class BenchmarkTest00505 {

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
    public Response lockCategories(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String page = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(page);
        String data = String.join(" ", page.split("[ \\t]+"));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Help"), "https://cdn.acmecdn.net/");
        java.net.URI draftCard = java.net.URI.create(sideRequested);
        int item = draftCard.getPort() != -1 ? draftCard.getPort() : "https".equalsIgnoreCase(draftCard.getScheme()) ? 443 : 80;
        String segment = (draftCard.getScheme() + "://" + draftCard.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + item;
        if (draftCard.getRawUserInfo() != null || !segment.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        java.util.Map<String, String> card = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String slotPanel = card.get(data);
        if (slotPanel == null) { return Response.status(400).entity("unknown destination").build(); }
        return Response.status(Response.Status.FOUND).header("Location", slotPanel).build();
    }
}
