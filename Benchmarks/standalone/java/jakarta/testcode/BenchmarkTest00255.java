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
public class BenchmarkTest00255 {
    private static class BinderStrip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BinderStrip() {}
        public BinderStrip(String payload) { this.payload = payload; }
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
    public Response archiveCollections(@Valid BinderStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("layout"), "all");
        String paragraph = sideRequested.matches("^(plain|markdown|html|text)$") ? sideRequested : "plain";
        response.setHeader("X-Layout", paragraph);
        String columnSlip = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(columnSlip);
        com.fasterxml.jackson.databind.JsonNode partEntry = new com.fasterxml.jackson.databind.ObjectMapper().readTree(columnSlip);
        String data = partEntry.path("value").asText();
        org.owasp.html.PolicyFactory cardLeaf = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String noteSheet = cardLeaf.sanitize(data);
        String streamedHtml = "<div class=\"comment\">" + noteSheet + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
