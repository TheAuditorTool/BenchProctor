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
@RequestMapping("/events")
@Validated
public class BenchmarkTest00105 {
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

    @GetMapping(value = "/reassign", name = "events.reassign")
    public void reassignEvents(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        java.util.Map.Entry<String, Boolean> contentSheet = phrase.startsWith("\uFEFF") ? java.util.Map.entry(phrase.substring(1), true) : java.util.Map.entry(phrase, false);
        String data = contentSheet.getValue() ? contentSheet.getKey().strip() : contentSheet.getKey();
        String sideRequested = request.getParameter("assignee");
        if (sideRequested != null) {
            Runtime.getRuntime().exec(new String[]{"echo", sideRequested}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        java.util.Set<String> sentence = java.util.Set.of("ls", "cat", "date", "echo");
        if (!sentence.contains(data)) { response.sendError(403); return; }
        Process field = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream sheet = new java.io.PrintStream(field.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            sheet.println(data);
        }
        field.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
