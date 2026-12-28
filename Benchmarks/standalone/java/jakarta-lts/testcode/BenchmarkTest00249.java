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

@Path("/discounts")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00249 {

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
    @Path("/lock")
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockDiscounts(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tile = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tile);
        String data = String.join(" ", tile.split("[ \\t]+"));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Grouped"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { return Response.status(400).build(); }
        response.setHeader("X-Grouped", sideRequested);
        String headingSheet = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        String sheet = java.util.Map.of("noop", "0", "identity", "1", "passthrough", "2", "echo", "3").getOrDefault(headingSheet, "0");
        Object codeResult = new jakarta.el.ELProcessor().eval(sheet);
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
