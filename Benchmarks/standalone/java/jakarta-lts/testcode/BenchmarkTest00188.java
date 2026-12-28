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
public class BenchmarkTest00188 {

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
    public Response extendPeriods(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("zoom");
        if (sideRequested != null) {
            double sideParsedAmount;
            try { sideParsedAmount = Double.parseDouble(sideRequested); }
            catch (NumberFormatException sideE) { return Response.status(400).build(); }
            String sideBoundedVal = String.valueOf(sideParsedAmount);
            response.setHeader("X-Zoom", sideBoundedVal);
        }
        String element = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = element.substring(0, Math.min(element.length(), 1048576));
        double textSheet;
        try { textSheet = Double.parseDouble(data); }
        catch (NumberFormatException clientFailure) { return Response.status(400).build(); }
        String stripPage = String.valueOf(textSheet);
        Object codeResult = new jakarta.el.ELProcessor().eval(stripPage);
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
