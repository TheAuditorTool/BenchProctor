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
public class BenchmarkTest00324 {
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

    @PostMapping(value = {"/forecasts/pause", "/forecasts/pause/"}, consumes = "application/xml")
    public void pauseForecasts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(xmlValue);
        java.util.Properties note = new java.util.Properties();
        note.setProperty("value", "");
        java.util.Properties textBlock = new java.util.Properties(note);
        if (!xmlValue.isBlank()) { textBlock.setProperty("value", xmlValue); }
        String data = textBlock.getProperty("value");
        java.util.Date slot = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        if (slot != null) {
            long entry = slot.getTime();
            response.setHeader("X-Delivery-Epoch", String.valueOf(entry));
        } else { response.sendError(400, "unreadable delivery date"); return; }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
