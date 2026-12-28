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
public class BenchmarkTest00232 {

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
    @Path("/milestones/schedule")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response scheduleMilestones(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(item);
        java.util.Properties listingField = new java.util.Properties();
        listingField.setProperty("value", "");
        java.util.Properties clause = new java.util.Properties(listingField);
        if (!item.isBlank()) { clause.setProperty("value", item); }
        String data = clause.getProperty("value");
        String summary;
        try (java.util.Scanner segment = new java.util.Scanner(data)) {
            summary = segment.findInLine("TCK-[0-9]{6}");
        }
        String sampleStack = summary.substring(4);
        response.setHeader("X-Ticket-Number", sampleStack);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
