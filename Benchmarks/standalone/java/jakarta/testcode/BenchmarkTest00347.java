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
public class BenchmarkTest00347 {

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
    public Response duplicateCustomers(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(fieldValue);
        String data = java.util.Arrays.stream(fieldValue.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        javax.xml.parsers.SAXParserFactory sentence = javax.xml.parsers.SAXParserFactory.newInstance();
        sentence.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        org.xml.sax.XMLReader passageExtent = sentence.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory card = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = card.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(passageExtent, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
