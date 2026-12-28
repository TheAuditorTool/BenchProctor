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
public class BenchmarkTest00045 {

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
    public Response reopenAllocations(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String noteRecord = item.indexOf(':') >= 0 ? item.substring(0, item.indexOf(':')) : item;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(noteRecord);
        String data;
        if (noteRecord.length() > 65536) { data = noteRecord.substring(0, 65536); }
        else { data = noteRecord; }
        String sideRequested = request.getParameter("density");
        if (sideRequested != null) {
            double sideParsedAmount;
            try { sideParsedAmount = Double.parseDouble(sideRequested); }
            catch (NumberFormatException sideE) { return Response.status(400).build(); }
            String sideBoundedVal = String.valueOf(sideParsedAmount);
            response.setHeader("X-Density", sideBoundedVal);
        }
        double phrase;
        try { phrase = Double.parseDouble(data); }
        catch (NumberFormatException runtimeFault) { return Response.status(400).build(); }
        String sampleUnit = String.valueOf(phrase);
        Object codeResult = new jakarta.el.ELProcessor().eval(sampleUnit);
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
