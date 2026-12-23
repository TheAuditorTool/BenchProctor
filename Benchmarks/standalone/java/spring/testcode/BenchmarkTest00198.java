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
public class BenchmarkTest00198 {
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

    @PostMapping(value = {"/dispatches/archive", "/dispatches/archive/"}, consumes = "application/xml")
    public void archiveDispatches(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(xmlValue);
        java.util.Properties sheet = new java.util.Properties();
        sheet.setProperty("value", "");
        java.util.Properties pageLine = new java.util.Properties(sheet);
        if (!xmlValue.isBlank()) { pageLine.setProperty("value", xmlValue); }
        String data = pageLine.getProperty("value");
        java.util.Date card = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        long note = card.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(note));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
