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
public class BenchmarkTest00095 {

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

    static final class FolioCard {
        private final String remark;
        FolioCard(String remark) { this.remark = java.util.Objects.requireNonNullElse(remark, "").strip(); }
        String getPayload() { return remark; }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendContacts(@javax.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("section");
        if (sideRequested != null) {
            class GazetteBatch {
                @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%\\-]+$") final String excerptLot;
                GazetteBatch(String excerptLot) { this.excerptLot = excerptLot; }
            }
            javax.validation.Validator outline = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!outline.validate(new GazetteBatch(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
            response.setHeader("X-Section", sideRequested);
        }
        String extent = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        FolioCard remark = new FolioCard(extent);
        String data = remark.getPayload();
        StringBuilder portion = new StringBuilder();
        for (char chunkUnit : data.toCharArray()) {
            if ("*()\\".indexOf(chunkUnit) >= 0) portion.append(String.format("\\%02x", (int) chunkUnit));
            else portion.append(chunkUnit);
        }
        String cell = portion.toString();
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            ctx.search("ou=people,dc=example,dc=com", "(uid=" + cell + ")", new javax.naming.directory.SearchControls());
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
