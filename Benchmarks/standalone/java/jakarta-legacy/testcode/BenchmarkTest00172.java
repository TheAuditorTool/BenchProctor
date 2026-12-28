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
public class BenchmarkTest00172 {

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

    static final class FolioCard {
        private final String field;
        FolioCard(String field) { this.field = java.util.Objects.requireNonNullElse(field, "").strip(); }
        String getPayload() { return field; }
    }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response planFleets(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cookieValue = sessionToken != null ? sessionToken : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cookieValue);
        FolioCard field = new FolioCard(cookieValue);
        String data = field.getPayload();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("opacity"), "1");
        double extentPage;
        try { extentPage = Double.parseDouble(sideRequested); }
        catch (NumberFormatException storeFailure) { return Response.status(400).build(); }
        String captionStrip = String.valueOf(extentPage);
        response.setHeader("X-Opacity", captionStrip);
        double sentenceRecord;
        try { sentenceRecord = Double.parseDouble(data); }
        catch (NumberFormatException recordException) { return Response.status(400).build(); }
        String segmentField = String.valueOf(sentenceRecord);
        request.getServletContext().setAttribute("siteBanner", segmentField);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
