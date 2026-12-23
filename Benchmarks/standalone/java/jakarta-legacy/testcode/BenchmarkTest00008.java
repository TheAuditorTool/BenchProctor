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

@Path("/carriers")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00008 {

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
    @Path("/tally")
    @Produces(MediaType.APPLICATION_JSON)
    public Response tallyCarriers(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            java.net.URI note = java.net.URI.create(sideRequested);
            int cellCard = note.getPort() != -1 ? note.getPort() : "https".equalsIgnoreCase(note.getScheme()) ? 443 : 80;
            String sentence = (note.getScheme() + "://" + note.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + cellCard;
            if (note.getRawUserInfo() != null || !sentence.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"license\"");
        }
        String portion = sessionToken != null ? sessionToken : "";
        String data;
        try { data = String.valueOf(Integer.parseInt(portion)); }
        catch (NumberFormatException e) { data = portion; }
        String tile = java.net.URI.create(data).getHost();
        boolean fragmentColumn = java.net.InetAddress.getByName(tile).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(fragmentColumn));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
