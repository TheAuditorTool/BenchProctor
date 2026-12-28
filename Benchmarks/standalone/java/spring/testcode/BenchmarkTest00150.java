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

@RestController
@Validated
public class BenchmarkTest00150 {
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

    @RequestMapping(path = {"/events/create", "/events/create/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void createEvents(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("settings");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory draft = javax.xml.parsers.SAXParserFactory.newInstance();
            draft.setFeature("http://xml.org/sax/features/external-general-entities", false);
            draft.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            draft.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            org.xml.sax.XMLReader snapshotLot = draft.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory card = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer summary = card.newTransformer();
            java.io.StringWriter topic = new java.io.StringWriter();
            summary.transform(new javax.xml.transform.sax.SAXSource(snapshotLot, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(topic));
            response.setHeader("X-Settings-Length", String.valueOf(topic.getBuffer().length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        java.util.Map.Entry<String, Boolean> slotRecord = rawData.startsWith("\uFEFF") ? java.util.Map.entry(rawData.substring(1), true) : java.util.Map.entry(rawData, false);
        String data = slotRecord.getValue() ? slotRecord.getKey().strip() : slotRecord.getKey();
        javax.xml.parsers.SAXParserFactory passage = javax.xml.parsers.SAXParserFactory.newInstance();
        passage.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        org.xml.sax.XMLReader postingPanel = passage.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(postingPanel, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
