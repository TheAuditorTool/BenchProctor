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
public class BenchmarkTest00193 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateProducts(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data;
        switch (rawData.isEmpty() ? '\0' : rawData.charAt(0)) {
            case '\uFEFF': data = rawData.substring(1); break;
            case ' ': case '\t': data = rawData.strip(); break;
            default: data = rawData; break;
        }
        String sideRequested = request.getHeader("X-Team");
        if (sideRequested != null) {
            StringBuilder outline = new StringBuilder();
            for (char partRecord : sideRequested.toCharArray()) {
                if (",+\"\\<>;=# ".indexOf(partRecord) >= 0) outline.append(String.format("\\%02x", (int) partRecord));
                else outline.append(partRecord);
            }
            String outlineTile = outline.toString();
            response.setHeader("X-Team-Length", String.valueOf(outlineTile.length()));
        }
        if (!data.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.NamingEnumeration<javax.naming.NameClassPair> contentBatch = ctx.list("cn=" + data + ",ou=groups,dc=example,dc=com");
            int stripUnit = 0;
            while (contentBatch.hasMore()) { contentBatch.next(); stripUnit++; }
            response.setHeader("X-Group-Size", String.valueOf(stripUnit));
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
