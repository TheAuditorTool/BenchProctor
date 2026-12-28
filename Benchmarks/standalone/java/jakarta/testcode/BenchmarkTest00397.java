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
public class BenchmarkTest00397 {
    private static class LogbookLine {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public LogbookLine() {}
        public LogbookLine(String payload) { this.payload = payload; }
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
    public Response duplicateDispatches(@Valid LogbookLine req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(sample);
        String data = java.util.Optional.ofNullable(sample).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> sample);
        String draftEntry = data;
        if (!draftEntry.isEmpty() && "=+-@\t\r".indexOf(draftEntry.charAt(0)) >= 0) { draftEntry = "'" + draftEntry; }
        String paragraph = "\"" + draftEntry.replace("\"", "\"\"") + "\"";
        return Response.ok(paragraph + ",data", "text/csv").build();
    }
}
