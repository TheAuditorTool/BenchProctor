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

@Path("/discounts")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00390 {
    private static class NotebookPiece {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookPiece() {}
        public NotebookPiece(String payload) { this.payload = payload; }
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
    @Path("/unlock")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response unlockDiscounts(@Valid NotebookPiece req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String column = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(column);
        java.io.StringWriter snapshotPart = new java.io.StringWriter();
        new java.io.PrintWriter(snapshotPart).printf("%s", column);
        String data = snapshotPart.toString();
        byte[] piece = new byte[12]; new java.security.SecureRandom().nextBytes(piece);
        javax.crypto.Cipher extentRecord = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator sentenceRow = javax.crypto.KeyGenerator.getInstance("AES");
        sentenceRow.init(256);
        javax.crypto.SecretKey passageLot = sentenceRow.generateKey();
        extentRecord.init(javax.crypto.Cipher.ENCRYPT_MODE, passageLot, new javax.crypto.spec.GCMParameterSpec(128, piece));
        byte[] noteUnit = extentRecord.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(noteUnit));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
