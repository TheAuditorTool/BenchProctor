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
public class BenchmarkTest00307 {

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
    public Response prioritizeLeases(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        byte[] memo = new byte[authHeader.length() / 2];
        for (int columnSlip = 0; columnSlip < memo.length; columnSlip++) {
            memo[columnSlip] = (byte) Integer.parseInt(authHeader.substring(columnSlip * 2, columnSlip * 2 + 2), 16);
        }
        String data = new String(memo, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = request.getParameter("parent");
        if (sideRequested != null) {
            java.util.Map<String, String> portion = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String tile = portion.get(sideRequested);
            if (tile == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + tile + ">; rel=\"related\"");
        }
        return Response.temporaryRedirect(java.net.URI.create(data)).build();
    }
}
