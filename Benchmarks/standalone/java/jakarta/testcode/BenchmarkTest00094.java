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

@Path("/memberships")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00094 {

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
    @Path("/submit")
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitMemberships(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        byte[] tile = new byte[authHeader.length() / 2];
        for (int cardItem = 0; cardItem < tile.length; cardItem++) {
            tile[cardItem] = (byte) Integer.parseInt(authHeader.substring(cardItem * 2, cardItem * 2 + 2), 16);
        }
        String data = new String(tile, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = request.getParameter("parent");
        if (sideRequested != null) {
            java.util.Map<String, String> memo = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String notice = memo.get(sideRequested);
            if (notice == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + notice + ">; rel=\"related\"");
        }
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        return Response.temporaryRedirect(java.net.URI.create(data)).build();
    }
}
