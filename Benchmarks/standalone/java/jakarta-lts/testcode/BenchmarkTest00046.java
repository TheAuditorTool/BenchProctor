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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00046 {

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
    @Path("/workorders/pause")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pauseWorkorders(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(title);
        String data = String.join(" ", title.split("[ \\t]+"));
        String sideRequested = request.getParameter("motto");
        if (sideRequested != null) {
            com.vladsch.flexmark.parser.Parser sentenceLeaf = com.vladsch.flexmark.parser.Parser.builder().build();
            com.vladsch.flexmark.html.HtmlRenderer phrase = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
            String entry = phrase.render(sentenceLeaf.parse(sideRequested));
            org.owasp.html.PolicyFactory detail = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
            String quoteGroup = detail.sanitize(entry);
            response.setHeader("X-Motto-Length", String.valueOf(quoteGroup.length()));
        }
        String outline = org.owasp.encoder.Encode.forHtml(data);
        String streamedHtml = "<div class=\"comment\">" + outline + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
