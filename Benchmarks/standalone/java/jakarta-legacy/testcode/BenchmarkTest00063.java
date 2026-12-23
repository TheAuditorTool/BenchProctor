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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00063 {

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
    @Path("/visits/confirm")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response confirmVisits(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("motto"), "Overview");
        String sideProcessed = org.owasp.encoder.Encode.forHtml(sideRequested);
        response.setHeader("X-Motto-Length", String.valueOf(sideProcessed.length()));
        String posting = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(posting);
        String data;
        try { data = new String(java.util.Base64.getDecoder().decode(posting), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException requestCause) { data = posting; }
        String cellSheet = data.matches("^(plain|markdown|html|text)$") ? data : "plain";
        String streamedHtml = "<div class=\"comment\">" + cellSheet + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
