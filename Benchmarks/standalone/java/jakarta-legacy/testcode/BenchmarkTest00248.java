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

@Path("/plans")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00248 {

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
    @Path("/publish")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishPlans(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        String data = java.util.Optional.ofNullable(authHeader).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> authHeader);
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
