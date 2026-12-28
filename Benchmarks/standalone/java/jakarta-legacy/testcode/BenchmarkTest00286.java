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
public class BenchmarkTest00286 {
    private static class FolioColumn {
        public String query;
        public java.util.Map<String, Object> variables;
        public FolioColumn() {}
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
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response restoreKits(FolioColumn req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memoLine = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        class LeafletRow {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") final String value;
            LeafletRow(String value) { this.value = value; }
        }
        javax.validation.Validator detailExtent = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!detailExtent.validate(new LeafletRow(memoLine)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        System.err.println("user action: " + memoLine);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
