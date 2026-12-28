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
public class BenchmarkTest00224 {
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

    @GetMapping({"/forecasts/tally", "/forecasts/tally/"})
    public void tallyForecasts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
            response.setHeader("X-Layout", sideRequested);
        }
        String section = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data = java.net.URLDecoder.decode(section, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Set<String> captionStack = java.util.Set.of("ls", "cat", "date", "echo");
        if (!captionStack.contains(data)) { response.sendError(403); return; }
        ProcessBuilder sampleExtent = new ProcessBuilder().redirectErrorStream(true);
        sampleExtent.command(data);
        sampleExtent.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
