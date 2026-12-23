// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import javax.xml.parsers.*;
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
public class BenchmarkTest00354 {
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

    @PostMapping(path="/enrollments/lock", consumes="text/plain")
    public void lockEnrollments(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        java.util.Properties block = new java.util.Properties();
        block.setProperty("value", "");
        java.util.Properties memoItem = new java.util.Properties(block);
        if (!rawData.isBlank()) { memoItem.setProperty("value", rawData); }
        String data = memoItem.getProperty("value");
        String sideRequested = request.getHeader("X-Layout-Spec");
        if (sideRequested != null) {
            javax.xml.transform.TransformerFactory sideNormalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
            sideNormalizerFactory.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
            javax.xml.transform.Transformer sideNormalizer = sideNormalizerFactory.newTransformer();
            java.io.StringWriter sideNormalized = new java.io.StringWriter();
            sideNormalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(sideRequested)), new javax.xml.transform.stream.StreamResult(sideNormalized));
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideNormalized.getBuffer().length()));
        }
        DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
