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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00289 {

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
    public Response scheduleDeliveries(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String portion = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(portion);
        String data = portion.substring(0, Math.min(portion.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Previous"), "https://cdn.acmecdn.net/");
        java.net.URI portionExtent = java.net.URI.create(sideRequested);
        int tile = portionExtent.getPort() != -1 ? portionExtent.getPort() : "https".equalsIgnoreCase(portionExtent.getScheme()) ? 443 : 80;
        String note = (portionExtent.getScheme() + "://" + portionExtent.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + tile;
        if (portionExtent.getRawUserInfo() != null || !note.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        java.util.Map<String, String> phrase = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String entryStrip = phrase.get(data);
        if (entryStrip == null) { return Response.status(400).entity("unknown destination").build(); }
        String sentence = String.valueOf(entryStrip);
        String draft = sentence.contains("://") ? java.net.URI.create(sentence).getHost() : sentence;
        new Socket(draft, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
