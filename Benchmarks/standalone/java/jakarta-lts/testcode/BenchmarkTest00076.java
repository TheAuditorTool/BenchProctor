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
public class BenchmarkTest00076 {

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
    public Response reopenRatings(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory sideSourceFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSourceFactory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            org.xml.sax.XMLReader sideSourceReader = sideSourceFactory.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory sideNormalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer sideNormalizer = sideNormalizerFactory.newTransformer();
            java.io.StringWriter sideNormalized = new java.io.StringWriter();
            sideNormalizer.transform(new javax.xml.transform.sax.SAXSource(sideSourceReader, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(sideNormalized));
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideNormalized.getBuffer().length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = rawData.isEmpty() ? "default" : rawData;
        javax.xml.parsers.SAXParserFactory strip = javax.xml.parsers.SAXParserFactory.newInstance();
        strip.setFeature("http://xml.org/sax/features/external-general-entities", false);
        strip.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        strip.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        org.xml.sax.XMLReader detailPart = strip.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(detailPart, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
