// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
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
public class BenchmarkTest00400 {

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
    public Response pauseRosters(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cookieValue = sessionToken != null ? sessionToken : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cookieValue);
        String data;
        switch (cookieValue.isEmpty() ? '\0' : cookieValue.charAt(0)) {
            case '\uFEFF': data = cookieValue.substring(1); break;
            case ' ': case '\t': data = cookieValue.strip(); break;
            default: data = cookieValue; break;
        }
        record RegisterRow(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") String heading) {}
        jakarta.validation.Validator outlineField = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!outlineField.validate(new RegisterRow(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        return Response.ok(data + ",data\n", "text/csv").build();
    }
}
