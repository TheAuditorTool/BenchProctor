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
public class BenchmarkTest00165 {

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

    static final class LeafletLeaf {
        private final String sheet;
        LeafletLeaf(String sheet) { this.sheet = java.util.Objects.requireNonNullElse(sheet, "").strip(); }
        String getPayload() { return sheet; }
    }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response closeCategories(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("sort"), "all");
        class LeafletSlip {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%\\-]+$") final String outlinePiece;
            LeafletSlip(String outlinePiece) { this.outlinePiece = outlinePiece; }
        }
        javax.validation.Validator draft = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!draft.validate(new LeafletSlip(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Sort", sideRequested);
        String card = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(card);
        LeafletLeaf sheet = new LeafletLeaf(card);
        String data = sheet.getPayload();
        StringBuilder outlinePanel = new StringBuilder();
        for (char headingBatch : data.toCharArray()) {
            if ("*()\\".indexOf(headingBatch) >= 0) outlinePanel.append(String.format("\\%02x", (int) headingBatch));
            else outlinePanel.append(headingBatch);
        }
        String remarkPanel = outlinePanel.toString();
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            ctx.search("ou=people,dc=example,dc=com", "(uid=" + remarkPanel + ")", new javax.naming.directory.SearchControls());
        } finally { ctx.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
