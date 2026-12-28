// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.io.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00550 {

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
    public Response extendClaims(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String contentPart = origin != null ? origin : "";
        java.util.regex.Matcher sentenceEntry = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(contentPart);
        String data = sentenceEntry.matches() ? sentenceEntry.group(1) : "";
        String entryStrip = data;
        if (!entryStrip.isEmpty() && "=+-@\t\r".indexOf(entryStrip.charAt(0)) >= 0) { entryStrip = "'" + entryStrip; }
        String rowCard = "\"" + entryStrip.replace("\"", "\"\"") + "\"";
        return Response.ok(rowCard + ",data", "text/csv").build();
    }
}
