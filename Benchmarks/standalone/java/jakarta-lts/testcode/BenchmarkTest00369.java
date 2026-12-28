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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00369 {
    private static class NotebookPanel {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookPanel() {}
        public NotebookPanel(String payload) { this.payload = payload; }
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

    @POST
    @Path("/listings/reschedule")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleListings(@Valid NotebookPanel req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String element = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = String.join(" ", element.split("[ \\t]+"));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Support"), "home");
        java.util.Map<String, String> cellLot = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String listing = cellLot.get(sideRequested);
        if (listing == null) { return Response.status(400).entity("unknown destination").build(); }
        response.addHeader("Link", "<" + listing + ">; rel=\"license\"");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(tileCard -> tileCard <= ' ')) { return Response.status(400).entity("invalid redirect").build(); }
        String refreshTarget = data.replaceAll("[\r\n]", "");
        return Response.ok("<!doctype html><p>Signing you out</p>", MediaType.TEXT_HTML).header("Refresh", "0; url=" + refreshTarget).build();
    }
}
