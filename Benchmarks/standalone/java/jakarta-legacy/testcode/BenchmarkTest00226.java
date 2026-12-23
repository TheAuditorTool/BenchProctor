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
public class BenchmarkTest00226 {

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
    public Response activateEnrollments(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String summaryBatch = summary.indexOf(':') >= 0 ? summary.substring(0, summary.indexOf(':')) : summary;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(summaryBatch);
        String data = java.util.stream.Stream.of(summaryBatch, "default").filter(entry -> !entry.isBlank()).findFirst().orElse("");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("scale"), "1");
        double sideParsedAmount;
        try { sideParsedAmount = Double.parseDouble(sideRequested); }
        catch (NumberFormatException sideE) { return Response.status(400).build(); }
        String sideBoundedVal = String.valueOf(sideParsedAmount);
        response.setHeader("X-Scale", sideBoundedVal);
        String segment = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        Object codeResult = new javax.el.ELProcessor().eval(segment);
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
