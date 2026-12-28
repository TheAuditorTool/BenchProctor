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
public class BenchmarkTest00310 {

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
    public Response restorePrescriptions(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String strip = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(strip);
        java.util.regex.Matcher columnLine = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(strip);
        String data = columnLine.matches() ? columnLine.group(1) : "";
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("department"), "sales");
        StringBuilder block = new StringBuilder();
        for (char listing : sideRequested.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(listing) >= 0) block.append(String.format("\\%02x", (int) listing));
            else block.append(listing);
        }
        String itemRecord = block.toString();
        response.setHeader("X-Department-Length", String.valueOf(itemRecord.length()));
        StringBuilder noticePart = new StringBuilder();
        for (char remarkStrip : data.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(remarkStrip) >= 0) noticePart.append(String.format("\\%02x", (int) remarkStrip));
            else noticePart.append(remarkStrip);
        }
        String excerptItem = noticePart.toString();
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.NamingEnumeration<javax.naming.NameClassPair> groupEntries = ctx.list("cn=" + excerptItem + ",ou=groups,dc=example,dc=com");
            int groupSize = 0;
            while (groupEntries.hasMore()) { groupEntries.next(); groupSize++; }
            response.setHeader("X-Group-Size", String.valueOf(groupSize));
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
