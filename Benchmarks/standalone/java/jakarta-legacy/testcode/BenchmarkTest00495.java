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
public class BenchmarkTest00495 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleFleets(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("headline");
        if (sideRequested != null) {
            String posting = sideRequested;
            if (!posting.isEmpty() && "=+-@\t\r".indexOf(posting.charAt(0)) >= 0) { posting = "'" + posting; }
            posting = "\"" + posting.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Headline-Length", String.valueOf(posting.length()));
        }
        String pathValue = pathId;
        String detailRow = pathValue.matches("^(public|internal|confidential|restricted)$") ? pathValue : "public";
        return Response.ok(detailRow + ",data\n", "text/csv").build();
    }
}
