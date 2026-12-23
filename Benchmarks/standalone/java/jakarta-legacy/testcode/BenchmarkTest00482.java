// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.net.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00482 {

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
    @Path("/vendors/assign")
    @Produces(MediaType.APPLICATION_JSON)
    public Response assignVendors(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String portion = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(portion);
        String data = portion.substring(0, Math.min(portion.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Previous"), "https://cdn.acmecdn.net/");
        java.net.URI slotColumn = java.net.URI.create(sideRequested);
        int tile = slotColumn.getPort() != -1 ? slotColumn.getPort() : "https".equalsIgnoreCase(slotColumn.getScheme()) ? 443 : 80;
        String paragraph = (slotColumn.getScheme() + "://" + slotColumn.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + tile;
        if (slotColumn.getRawUserInfo() != null || !paragraph.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        String phrase = String.valueOf(data);
        String listingField = phrase.contains("://") ? java.net.URI.create(phrase).getHost() : phrase;
        new Socket(listingField, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
