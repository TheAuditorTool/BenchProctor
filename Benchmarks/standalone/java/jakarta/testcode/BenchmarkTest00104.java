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
public class BenchmarkTest00104 {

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
    public Response restoreInstallments(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        String data = java.util.Arrays.stream(heading.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory pageTile = javax.xml.stream.XMLInputFactory.newInstance();
            pageTile.setProperty(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
            javax.xml.stream.XMLStreamReader extent = pageTile.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (extent.hasNext()) { if (extent.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(extent.getText()); } }
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideXmlText.length()));
        }
        javax.xml.transform.Transformer normalizer = javax.xml.transform.TransformerFactory.newInstance().newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(data)), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
