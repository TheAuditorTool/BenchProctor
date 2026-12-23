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
public class BenchmarkTest00064 {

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
    public Response activateTransfers(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            java.net.URI draft = java.net.URI.create(sideRequested);
            int chunkBatch = draft.getPort() != -1 ? draft.getPort() : "https".equalsIgnoreCase(draft.getScheme()) ? 443 : 80;
            String portion = (draft.getScheme() + "://" + draft.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + chunkBatch;
            if (draft.getRawUserInfo() != null || !portion.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"license\"");
        }
        String tile = sessionToken != null ? sessionToken : "";
        String data;
        try { data = String.valueOf(Integer.parseInt(tile)); }
        catch (NumberFormatException e) { data = tile; }
        java.util.Map<String, String> note = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String sheetField = note.get(data);
        if (sheetField == null) { return Response.status(400).entity("unknown destination").build(); }
        String sentence = java.net.URI.create(sheetField).getHost();
        boolean paragraph = java.net.InetAddress.getByName(sentence).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(paragraph));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
