// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.xml.parsers.*;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00168 {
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

    @RequestMapping(value = "/prescriptions/finalize", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void finalizePrescriptions(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        java.util.Map<String, String> section = java.util.Map.of("value", rawData);
        String data = section.getOrDefault("value", "");
        DocumentBuilderFactory itemExtent = DocumentBuilderFactory.newInstance();
        itemExtent.setFeature("http://xml.org/sax/features/external-general-entities", false);
        itemExtent.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        itemExtent.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        itemExtent.setXIncludeAware(false);
        itemExtent.setExpandEntityReferences(false);
        itemExtent.newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
