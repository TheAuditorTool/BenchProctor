// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00004 {
    private static class NotebookStrip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookStrip() {}
        public NotebookStrip(String payload) { this.payload = payload; }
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00004.class);

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenDiscounts(@Valid NotebookStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(paragraph);
        java.util.function.Function<String,String> listingBatch = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = listingBatch.apply(paragraph);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("channel"), "all");
        record DocketUnit(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String sideValue) {}
        jakarta.validation.Validator cell = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!cell.validate(new DocketUnit(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Channel", sideRequested);
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
