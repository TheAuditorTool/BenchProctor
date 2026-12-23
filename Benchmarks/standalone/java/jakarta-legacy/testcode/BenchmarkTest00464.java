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

@Path("/budgets")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00464 {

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
    @Path("/price")
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceBudgets(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(excerpt);
        java.io.StringWriter remarkPart = new java.io.StringWriter();
        new java.io.PrintWriter(remarkPart).printf("%s", excerpt);
        String data = remarkPart.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher cell = javax.crypto.Cipher.getInstance("ChaCha20-Poly1305");
        byte[] entry = new byte[12]; new java.security.SecureRandom().nextBytes(entry);
        cell.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "ChaCha20"), new javax.crypto.spec.IvParameterSpec(entry));
        javax.crypto.SealedObject posting = new javax.crypto.SealedObject(data, cell);
        response.setHeader("X-Sealed-With", posting.getAlgorithm());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
