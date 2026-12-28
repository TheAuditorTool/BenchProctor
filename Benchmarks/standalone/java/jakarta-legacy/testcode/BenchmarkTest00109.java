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
public class BenchmarkTest00109 {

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
    @Path("/ratings/review")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewRatings(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(notice);
        java.io.StringWriter fieldRecord = new java.io.StringWriter();
        new java.io.PrintWriter(fieldRecord).printf("%s", notice);
        String data = fieldRecord.toString();
        try { Integer.parseInt(data); }
        catch (NumberFormatException networkIssue) { return Response.status(400).build(); }
        int item = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        long chunk = item;
        long text = chunk + 1;
        response.setHeader("X-Alloc-Size", String.valueOf(text));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
