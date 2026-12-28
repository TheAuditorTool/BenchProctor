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
@RequestMapping("/rewards")
@Validated
public class BenchmarkTest00506 {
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

    @PostMapping(value = "/reassign", name = "rewards.reassign", consumes = "text/plain")
    public void reassignRewards(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("settings");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory summary = javax.xml.parsers.SAXParserFactory.newInstance();
            summary.setFeature("http://xml.org/sax/features/external-general-entities", false);
            summary.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            summary.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            org.xml.sax.XMLReader noteSlip = summary.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory topic = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer passage = topic.newTransformer();
            java.io.StringWriter segment = new java.io.StringWriter();
            passage.transform(new javax.xml.transform.sax.SAXSource(noteSlip, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(segment));
            response.setHeader("X-Settings-Length", String.valueOf(segment.getBuffer().length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        java.util.Map.Entry<String, Boolean> elementLot = rawData.startsWith("\uFEFF") ? java.util.Map.entry(rawData.substring(1), true) : java.util.Map.entry(rawData, false);
        String data = elementLot.getValue() ? elementLot.getKey().strip() : elementLot.getKey();
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(data)), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
