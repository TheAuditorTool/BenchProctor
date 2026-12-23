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
public class BenchmarkTest00392 {
    private static class RegisterSlip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterSlip() {}
        public RegisterSlip(String payload) { this.payload = payload; }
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
    public Response lockPackages(@Valid RegisterSlip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(caption);
        StringBuilder fragmentRow = new StringBuilder();
        fragmentRow.append(caption);
        String data = fragmentRow.toString();
        record RegisterLine(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String value) {}
        jakarta.validation.Validator paragraph = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!paragraph.validate(new RegisterLine(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        System.err.println("user action: " + data);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
