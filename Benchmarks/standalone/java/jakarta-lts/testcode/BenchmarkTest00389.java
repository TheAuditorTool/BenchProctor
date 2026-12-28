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
public class BenchmarkTest00389 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response trackReceipts(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String row = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(row);
        java.util.List<String> cardColumn = new java.util.ArrayList<>();
        for (String note : row.split(",")) { cardColumn.add(note.trim()); }
        String data = String.join(",", cardColumn);
        String sideRequested = request.getParameter("greeting");
        if (sideRequested != null) {
            org.owasp.html.PolicyFactory notice = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
            String heading = notice.sanitize(sideRequested);
            response.setHeader("X-Greeting-Length", String.valueOf(heading.length()));
        }
        String partPage = org.owasp.encoder.Encode.forHtml(data);
        String streamedHtml = "<div class=\"comment\">" + partPage + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
