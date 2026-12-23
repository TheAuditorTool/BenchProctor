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

@Path("/payments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00019 {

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
    @Path("/rank")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankPayments(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(paragraph);
        java.util.function.Function<String,String> topicExtent = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = topicExtent.apply(paragraph);
        byte[] item = new byte[12]; new java.security.SecureRandom().nextBytes(item);
        javax.crypto.Cipher sample = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator quote = javax.crypto.KeyGenerator.getInstance("AES");
        quote.init(256);
        javax.crypto.SecretKey cardEntry = quote.generateKey();
        sample.init(javax.crypto.Cipher.ENCRYPT_MODE, cardEntry, new javax.crypto.spec.GCMParameterSpec(128, item));
        byte[] note = sample.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(note));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
