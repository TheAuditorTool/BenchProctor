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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00450 {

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
    @Path("/addresses/schedule")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response scheduleAddresses(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String text = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(text);
        String data = String.format("%.65536s", text);
        if (!data.matches("^[a-zA-Z0-9 _.#%]+$")) { return Response.status(400).build(); }
        String contactRow = String.join(",", data, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
        return Response.ok().build();
    }
}
