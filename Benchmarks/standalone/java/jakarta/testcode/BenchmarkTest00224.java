// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00224 {
    private static class LogbookLeaf {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public LogbookLeaf() {}
        public LogbookLeaf(String payload) { this.payload = payload; }
    }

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
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveCoupons(@Valid LogbookLeaf req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sheetEntry = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(sheetEntry);
        String data = String.join(" ", sheetEntry.split("[ \\t]+"));
        String memo = data;
        if (!memo.isEmpty() && "=+-@\t\r".indexOf(memo.charAt(0)) >= 0) { memo = "'" + memo; }
        String listing = "\"" + memo.replace("\"", "\"\"") + "\"";
        return Response.ok(listing + ",data", "text/csv").build();
    }
}
