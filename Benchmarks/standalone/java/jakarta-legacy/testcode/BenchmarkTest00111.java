// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.xml.xpath.*;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/inspections")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00111 {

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

    static final class VolumeBlock {
        private final String excerpt;
        VolumeBlock(String excerpt) { this.excerpt = java.util.Objects.requireNonNullElse(excerpt, "").strip(); }
        String getPayload() { return excerpt; }
    }

    @POST
    @Path("/extend")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendInspections(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String pieceBlock = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pieceBlock);
        VolumeBlock excerpt = new VolumeBlock(pieceBlock);
        String data = excerpt.getPayload();
        if (!data.matches("^[a-zA-Z0-9 _.%~\\-]+$")) { return Response.status(400).build(); }
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + data + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
