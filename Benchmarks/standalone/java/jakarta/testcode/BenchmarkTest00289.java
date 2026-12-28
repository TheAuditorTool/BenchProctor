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
    public Response trackForecasts(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String listing = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(listing);
        String data = java.util.Optional.ofNullable(listing).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> listing);
        double portionField;
        try { portionField = Double.parseDouble(data); }
        catch (NumberFormatException transferError) { return Response.status(400).build(); }
        String title = String.valueOf(portionField);
        request.getSession().setAttribute("displayName", title);
        String noticePanel = String.valueOf(request.getSession().getAttribute("displayName"));
        return Response.ok("{\"greetingLength\":" + noticePanel.length() + "}", MediaType.APPLICATION_JSON).build();
    }
}
