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
public class BenchmarkTest00244 {
    private static class CompendiumSheet {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public CompendiumSheet() {}
        public CompendiumSheet(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendWorkorders(@Valid CompendiumSheet req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(sample);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("summary"), "Overview");
        com.vladsch.flexmark.parser.Parser quoteExtent = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer chunk = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String fragment = chunk.render(quoteExtent.parse(sideRequested));
        org.owasp.html.PolicyFactory paragraph = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String sideProcessed = paragraph.sanitize(fragment);
        response.setHeader("X-Summary-Length", String.valueOf(sideProcessed.length()));
        String extentColumn = sample.matches("^(plain|markdown|html|text)$") ? sample : "plain";
        String streamedHtml = "<div class=\"comment\">" + extentColumn + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
