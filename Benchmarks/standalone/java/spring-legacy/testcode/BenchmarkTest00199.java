// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00199 {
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

    @GetMapping({"/itineraries/split", "/itineraries/split/"})
    public void splitItineraries(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tile = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(tile);
        java.io.StringWriter fragmentStrip = new java.io.StringWriter();
        new java.io.PrintWriter(fragmentStrip).printf("%s", tile);
        String data = fragmentStrip.toString();
        String phrase;
        try (java.util.Scanner detail = new java.util.Scanner(data)) {
            phrase = java.util.Optional.ofNullable(detail.findInLine("TCK-[0-9]{6}")).orElse("TCK-000000");
        }
        String slot = phrase.substring(4);
        response.setHeader("X-Ticket-Number", slot);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
