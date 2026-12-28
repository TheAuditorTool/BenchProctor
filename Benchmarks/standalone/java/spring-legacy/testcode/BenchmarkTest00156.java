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
public class BenchmarkTest00156 {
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

    @PostMapping({"/visits/update", "/visits/update/"})
    public void updateVisits(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("view");
        if (sideRequested != null) {
            java.util.Set<String> excerpt = java.util.Set.of("ls", "cat", "date", "echo");
            if (!excerpt.contains(sideRequested)) { response.sendError(403); return; }
            response.setHeader("X-View", sideRequested);
        }
        String textRow = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(textRow);
        java.util.Map.Entry<String, Boolean> phrase = textRow.startsWith("\uFEFF") ? java.util.Map.entry(textRow.substring(1), true) : java.util.Map.entry(textRow, false);
        String data = phrase.getValue() ? phrase.getKey().strip() : phrase.getKey();
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + data);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
