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
public class BenchmarkTest00114 {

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
    @Path("/contracts/schedule")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response scheduleContracts(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        class GazetteRecord {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String textBatch;
            GazetteRecord(String textBatch) { this.textBatch = textBatch; }
        }
        javax.validation.Validator excerpt = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!excerpt.validate(new GazetteRecord(phrase)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        javax.xml.xpath.XPathExpression roleQuery = xpath.compile("/users/user[@name='" + phrase + "']/@role");
        String userRole = roleQuery.evaluate(new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Role", userRole);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
