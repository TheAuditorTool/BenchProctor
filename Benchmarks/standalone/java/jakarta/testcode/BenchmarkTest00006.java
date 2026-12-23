// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00006 {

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

    private static String tidyPanel(String v) { return v.strip(); }

    @POST
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response listCampaigns(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("tab");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.\\-]+$")) { return Response.status(400).build(); }
            response.setHeader("X-Tab", sideRequested);
        }
        String element = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = tidyPanel(element);
        String quoteExtent = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        request.getServletContext().setAttribute("siteBanner", quoteExtent);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
