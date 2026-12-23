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
public class BenchmarkTest00164 {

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
    public Response cancelPlans(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String element = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data;
        if (element.length() > 65536) { data = element.substring(0, 65536); }
        else { data = element; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("region"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Region", sideRequested);
        com.vladsch.flexmark.parser.Parser partUnit = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer outline = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String title = outline.render(partUnit.parse(data));
        org.owasp.html.PolicyFactory partTile = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String phrase = partTile.sanitize(title);
        return Response.ok("<div>" + phrase + "</div>", MediaType.TEXT_HTML).build();
    }
}
