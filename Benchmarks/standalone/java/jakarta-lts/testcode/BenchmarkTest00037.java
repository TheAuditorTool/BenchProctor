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
public class BenchmarkTest00037 {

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
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenDispatches(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        String data = String.format("%.65536s", excerpt);
        javax.xml.parsers.SAXParserFactory quoteRecord = javax.xml.parsers.SAXParserFactory.newInstance();
        quoteRecord.setFeature("http://xml.org/sax/features/external-general-entities", false);
        quoteRecord.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        quoteRecord.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        org.xml.sax.XMLReader snapshot = quoteRecord.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory memo = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = memo.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(snapshot, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
