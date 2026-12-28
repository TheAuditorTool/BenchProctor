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
public class BenchmarkTest00384 {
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

    @GetMapping({"/parcels/activate", "/parcels/activate/"})
    public void activateParcels(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(subject);
        String data = java.util.stream.Stream.of(subject, "default").filter(fragmentBatch -> !fragmentBatch.isBlank()).findFirst().orElse("");
        String fragment;
        try (java.util.Scanner sentence = new java.util.Scanner(data)) {
            fragment = sentence.findInLine("TCK-[0-9]{6}");
        }
        String caption = fragment.substring(4);
        response.setHeader("X-Ticket-Number", caption);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
