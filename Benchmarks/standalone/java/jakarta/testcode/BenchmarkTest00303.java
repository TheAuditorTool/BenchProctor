// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00303 {
    private static class LogbookBlock {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public LogbookBlock() {}
        public LogbookBlock(String payload) { this.payload = payload; }
    }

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

    private static String layPiece(String v) { return v.strip(); }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response settleVouchers(@Valid LogbookBlock req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("previous");
        if (sideRequested != null) {
            java.net.URI quote = java.net.URI.create(sideRequested);
            int listingEntry = quote.getPort() != -1 ? quote.getPort() : "https".equalsIgnoreCase(quote.getScheme()) ? 443 : 80;
            String portion = (quote.getScheme() + "://" + quote.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + listingEntry;
            if (quote.getRawUserInfo() != null || !portion.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        }
        String memo = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(memo);
        String data = layPiece(memo);
        java.util.Map<String, String> snapshotPiece = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String tileEntry = snapshotPiece.get(data);
        if (tileEntry == null) { return Response.status(400).entity("unknown destination").build(); }
        String refreshTarget = tileEntry.replaceAll("[\r\n]", "");
        return Response.ok("<!doctype html><p>Signing you out</p>", MediaType.TEXT_HTML).header("Refresh", "0; url=" + refreshTarget).build();
    }
}
