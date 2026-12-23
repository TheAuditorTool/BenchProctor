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
public class BenchmarkTest00218 {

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
    @Path("/")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitDevices(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tile = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        String data = tile.replace("\u0000", "");
        String sideRequested = request.getParameter("section");
        if (sideRequested != null) {
            String outlineBatch = sideRequested.matches("^(admin|user|guest|service)$") ? sideRequested : "admin";
            response.setHeader("X-Section", outlineBatch);
        }
        StringBuilder sheet = new StringBuilder();
        for (char block : data.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(block) >= 0) sheet.append(String.format("\\%02x", (int) block));
            else sheet.append(block);
        }
        String entryGroup = sheet.toString();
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
            ctx.modifyAttributes("uid=" + entryGroup + ",ou=people,dc=example,dc=com", reviewMark);
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
