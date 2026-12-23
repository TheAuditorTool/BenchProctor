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
public class BenchmarkTest00202 {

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
    public Response priceMilestones(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String text = pathId;
        java.util.function.Function<String,String> slotLeaf = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = slotLeaf.apply(text);
        byte[] posting = new byte[12]; new java.security.SecureRandom().nextBytes(posting);
        javax.crypto.Cipher entry = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator excerpt = javax.crypto.KeyGenerator.getInstance("AES");
        excerpt.init(256);
        javax.crypto.SecretKey elementRow = excerpt.generateKey();
        entry.init(javax.crypto.Cipher.ENCRYPT_MODE, elementRow, new javax.crypto.spec.GCMParameterSpec(128, posting));
        byte[] notice = entry.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(notice));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
