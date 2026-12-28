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
public class BenchmarkTest00136 {
    private static class RegisterStack {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterStack() {}
        public RegisterStack(String payload) { this.payload = payload; }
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00136.class);

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response closeEnrollments(@Valid RegisterStack req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tile = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tile);
        java.util.function.Function<String,String> outlineStrip = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = outlineStrip.apply(tile);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("channel"), "all");
        record NotebookTile(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String sideValue) {}
        jakarta.validation.Validator column = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!column.validate(new NotebookTile(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Channel", sideRequested);
        record NotebookGroup(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String value) {}
        jakarta.validation.Validator itemCard = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!itemCard.validate(new NotebookGroup(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
