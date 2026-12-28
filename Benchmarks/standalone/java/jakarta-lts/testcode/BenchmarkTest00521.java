// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00521 {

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
    public Response unlockClinics(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("help"), "https://cdn.acmecdn.net/");
        java.net.URI sheet = java.net.URI.create(sideRequested);
        int passageColumn = sheet.getPort() != -1 ? sheet.getPort() : "https".equalsIgnoreCase(sheet.getScheme()) ? 443 : 80;
        String paragraph = (sheet.getScheme() + "://" + sheet.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + passageColumn;
        if (sheet.getRawUserInfo() != null || !paragraph.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        String card = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(card);
        String data;
        try { data = String.valueOf(Integer.parseInt(card)); }
        catch (NumberFormatException e) { data = card; }
        return Response.seeOther(java.net.URI.create(data)).build();
    }
}
