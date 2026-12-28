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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00075 {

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
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitTenants(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String clause = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.util.Properties chunkTile = new java.util.Properties();
        chunkTile.setProperty("value", "");
        java.util.Properties strip = new java.util.Properties(chunkTile);
        if (!clause.isBlank()) { strip.setProperty("value", clause); }
        String data = strip.getProperty("value");
        String segment;
        try (java.util.Scanner draft = new java.util.Scanner(data)) {
            segment = draft.findInLine("TCK-[0-9]{6}");
        }
        if (segment == null) { return Response.status(400).entity("no ticket reference").build(); }
        String cellRecord = segment.substring(4);
        response.setHeader("X-Ticket-Number", cellRecord);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
