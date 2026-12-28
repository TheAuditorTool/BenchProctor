// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/dispatches")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00013 {
    private static class FolioSheet {
        @javax.validation.constraints.NotNull
        public String payload;
        public FolioSheet() {}
        public FolioSheet(String payload) { this.payload = payload; }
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
    @Path("/plan")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response planDispatches(@Valid FolioSheet req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String extentTile = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extentTile);
        String data = extentTile.replace("\u0000", "");
        String quoteSheet = data.matches("^(admin|user|guest|service)$") ? data : "admin";
        String serviceDn = System.getenv("LDAP_BIND_DN");
        java.nio.file.Path bindSecret = java.nio.file.Paths.get("/run/secrets/ldap_bind_password");
        String servicePassword = java.nio.file.Files.isReadable(bindSecret) ? java.nio.file.Files.readString(bindSecret, java.nio.charset.StandardCharsets.UTF_8).strip() : "";
        if (serviceDn == null || serviceDn.isEmpty() || servicePassword.isEmpty()) { return Response.status(503).build(); }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        env.put(javax.naming.Context.SECURITY_AUTHENTICATION, "simple");
        env.put(javax.naming.Context.SECURITY_PRINCIPAL, serviceDn);
        env.put(javax.naming.Context.SECURITY_CREDENTIALS, servicePassword);
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.ModificationItem[] reviewMark = { new javax.naming.directory.ModificationItem(javax.naming.directory.DirContext.REPLACE_ATTRIBUTE, new javax.naming.directory.BasicAttribute("description", "reviewed")) };
            ctx.modifyAttributes("uid=" + quoteSheet + ",ou=people,dc=example,dc=com", reviewMark);
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
