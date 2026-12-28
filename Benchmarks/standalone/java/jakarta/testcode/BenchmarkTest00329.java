// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import javax.xml.xpath.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00329 {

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
    @Path("/projects/pause")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pauseProjects(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("theme"), "all");
        String passage = sideRequested.matches("^(admin|operator|viewer|auditor)$") ? sideRequested : "admin";
        response.setHeader("X-Theme", passage);
        String cardLeaf = origin != null ? origin : "";
        String data;
        try { data = String.valueOf(Integer.parseInt(cardLeaf)); }
        catch (NumberFormatException runtimeException) { data = cardLeaf; }
        String sentencePart = data.matches("^(admin|operator|viewer|auditor)$") ? data : "admin";
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + sentencePart + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
