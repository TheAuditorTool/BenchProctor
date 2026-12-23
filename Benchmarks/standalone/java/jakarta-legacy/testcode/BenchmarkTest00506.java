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
public class BenchmarkTest00506 {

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
    public Response activatePickups(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(posting);
        java.util.Map.Entry<String, Boolean> sheetField = posting.startsWith("\uFEFF") ? java.util.Map.entry(posting.substring(1), true) : java.util.Map.entry(posting, false);
        String data = sheetField.getValue() ? sheetField.getKey().strip() : sheetField.getKey();
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            String sideProcessed = sideRequested.matches("^(plain|markdown|html|text)$") ? sideRequested : "plain";
            response.setHeader("X-Locale", sideProcessed);
        }
        return Response.ok("<div>" + data + "</div>", MediaType.TEXT_HTML).build();
    }
}
