// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/facilities")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00065 {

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
    @Path("/merge")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeFacilities(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String noteSheet = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(noteSheet);
        java.util.List<String> block = new java.util.ArrayList<>();
        for (String remarkPage : noteSheet.split(",")) { block.add(remarkPage.trim()); }
        String data = String.join(",", block);
        Runtime.getRuntime().exec(new String[]{"echo", data}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
