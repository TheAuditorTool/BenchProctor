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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00183 {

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
    @Path("/milestones/review")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewMilestones(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String extent = authorization != null ? authorization : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extent);
        String data = extent.substring(0, Math.min(extent.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("format"), "all");
        String slotLeaf = sideRequested.matches("^(admin|user|guest|service)$") ? sideRequested : "admin";
        response.setHeader("X-Format", slotLeaf);
        class GazetteLeaf {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%\\-]+$") final String sentence;
            GazetteLeaf(String sentence) { this.sentence = sentence; }
        }
        javax.validation.Validator remark = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!remark.validate(new GazetteLeaf(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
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
            ctx.modifyAttributes("uid=" + data + ",ou=people,dc=example,dc=com", reviewMark);
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
