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
public class BenchmarkTest00417 {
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

    @PostMapping(value = {"/deliveries/notify", "/deliveries/notify/"}, consumes = "text/plain")
    public void notifyDeliveries(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String page = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(page);
        String data = String.format("%.65536s", page);
        String subjectField;
        try (java.util.Scanner block = new java.util.Scanner(data)) {
            subjectField = block.findInLine("TCK-[0-9]{6}");
        }
        String fragment = subjectField.substring(4);
        response.setHeader("X-Ticket-Number", fragment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
