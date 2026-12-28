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

@Path("/fulfillments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00442 {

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
    @Path("/estimate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateFulfillments(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blockGroup = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(blockGroup);
        String data = blockGroup.replace("\u0000", "");
        String sectionPart = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        System.setProperty("app.support.contact", sectionPart);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
