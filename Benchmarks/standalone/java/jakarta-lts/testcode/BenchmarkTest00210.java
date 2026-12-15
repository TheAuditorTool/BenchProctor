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
public class BenchmarkTest00210 {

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
    public Response planPatients(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        String data = String.format("%.65536s", authHeader);
        Object ownedAttribute = request.getSession().getAttribute("ownedRecords");
        java.util.List<?> ownedRecords = ownedAttribute instanceof java.util.List ? (java.util.List<?>) ownedAttribute : java.util.Collections.emptyList();
        String position = String.valueOf(data).trim();
        if (!position.matches("[0-9]{1,9}") || Integer.parseInt(position) >= ownedRecords.size()) { return Response.status(403).entity("forbidden").build(); }
        String ownedRecord = String.valueOf(ownedRecords.get(Integer.parseInt(position)));
        int documentId = Integer.parseInt(ownedRecord);
        byte[] attachment = java.nio.file.Files.readAllBytes(java.nio.file.Paths.get("/var/app/documents/" + documentId + ".pdf"));
        return Response.ok(attachment, "application/pdf").build();
    }
}
