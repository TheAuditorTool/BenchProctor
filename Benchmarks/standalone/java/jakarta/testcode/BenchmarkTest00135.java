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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00135 {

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
    public Response priceLoans(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = pathId;
        java.util.Map.Entry<String, Boolean> passageRow = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String data = passageRow.getValue() ? passageRow.getKey().strip() : passageRow.getKey();
        java.util.List<String> detail = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(detail, java.security.SecureRandom.getInstance("DRBG"));
        String subject = String.join("", detail.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + subject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
