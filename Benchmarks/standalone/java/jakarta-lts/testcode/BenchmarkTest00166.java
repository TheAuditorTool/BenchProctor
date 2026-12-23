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

@Path("/units")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00166 {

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
    @Path("/reserve")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reserveUnits(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = sessionToken != null ? sessionToken : "";
        java.io.StringWriter itemGroup = new java.io.StringWriter();
        new java.io.PrintWriter(itemGroup).printf("%s", caption);
        String data = itemGroup.toString();
        long page = 0;
        int excerpt = Integer.parseInt(data);
        for (int heading = 0; heading < 24; heading++) { page += excerpt; }
        if (page < Integer.MIN_VALUE || page > Integer.MAX_VALUE) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        if (page > 50_000_000) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        response.setHeader("X-Contract-Total", String.valueOf(page));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
