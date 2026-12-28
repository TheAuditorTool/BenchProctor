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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00484 {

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
    public Response detailSuppliers(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        byte[] stripSlip = new byte[memo.length() / 2];
        for (int content = 0; content < stripSlip.length; content++) {
            stripSlip[content] = (byte) Integer.parseInt(memo.substring(content * 2, content * 2 + 2), 16);
        }
        String data = new String(stripSlip, java.nio.charset.StandardCharsets.UTF_8);
        String partField = data;
        if (!partField.isEmpty() && "=+-@\t\r".indexOf(partField.charAt(0)) >= 0) { partField = "'" + partField; }
        partField = "\"" + partField.replace("\"", "\"\"") + "\"";
        String contactRow = String.join(",", partField, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
        return Response.ok().build();
    }
}
