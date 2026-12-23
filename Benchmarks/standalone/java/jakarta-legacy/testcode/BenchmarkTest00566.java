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
public class BenchmarkTest00566 {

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

    private static String recastLeaf(String v) { return v.strip(); }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response notifyFulfillments(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String part = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(part);
        String data = recastLeaf(part);
        String subjectGroup;
        try (java.util.Scanner column = new java.util.Scanner(data)) {
            subjectGroup = column.findInLine("TCK-[0-9]{6}");
        }
        if (subjectGroup != null) {
            String cell = subjectGroup.substring(4);
            response.setHeader("X-Ticket-Number", cell);
        } else { return Response.status(400).entity("no ticket reference").build(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
