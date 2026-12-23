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

@Path("/parcels")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00229 {
    private static class VolumePart {
        @javax.validation.constraints.NotNull
        public String payload;
        public VolumePart() {}
        public VolumePart(String payload) { this.payload = payload; }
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
    @Path("/reconcile")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileParcels(@Valid VolumePart req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.io.StringWriter portionLine = new java.io.StringWriter();
        new java.io.PrintWriter(portionLine).printf("%s", memo);
        String data = portionLine.toString();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Format"), "all");
        class FolioSlip {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String sideValue;
            FolioSlip(String sideValue) { this.sideValue = sideValue; }
        }
        javax.validation.Validator subject = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!subject.validate(new FolioSlip(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Format", sideRequested);
        if (!("true".equals(data) || "false".equals(data))) { return Response.status(400).build(); }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        Double matchingUsers = xpath.evaluateExpression("count(/users/user[@name='" + data + "'])", new org.xml.sax.InputSource("/var/app/data/users.xml"), Double.class);
        response.setHeader("X-User-Count", String.valueOf(matchingUsers));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
