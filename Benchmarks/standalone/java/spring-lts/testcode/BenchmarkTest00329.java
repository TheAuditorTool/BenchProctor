// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00329 {
    @InitBinder
    public void restrictBinding(WebDataBinder binder) {
        binder.setDisallowedFields("id");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleFailure(Exception ex) throws Exception {
        if (ex instanceof ServletException || ex instanceof ResponseStatusException || ex instanceof HttpMessageNotReadableException
                || ex instanceof TypeMismatchException || ex instanceof MethodArgumentNotValidException) {
            throw ex;
        }
        return ResponseEntity.status(500).body("request failed");
    }

    @RequestMapping(value = "/campaigns/split", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void splitCampaigns(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        java.util.Map<String, String> strip = java.util.Map.of("value", rawData);
        String data = strip.getOrDefault("value", "");
        String sideRequested = request.getParameter("filter_spec");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory sideSaxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-general-entities", false);
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            sideSaxFactory.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            javax.xml.parsers.SAXParser sideSaxParser = sideSaxFactory.newSAXParser();
            sideSaxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] sideCh, int sideStart, int sideLength) { sideXmlText.append(sideCh, sideStart, sideLength); } });
            response.setHeader("X-Filter-Spec-Length", String.valueOf(sideXmlText.length()));
        }
        javax.xml.parsers.SAXParserFactory textPanel = javax.xml.parsers.SAXParserFactory.newInstance();
        textPanel.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        org.xml.sax.XMLReader chunk = textPanel.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory fragment = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = fragment.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(chunk, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
