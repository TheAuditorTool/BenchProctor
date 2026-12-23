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
@RequestMapping("/portfolios")
@Validated
public class BenchmarkTest00093 {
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

    @PostMapping(value = "/prioritize", name = "portfolios.prioritize", consumes = "text/plain")
    public void prioritizePortfolios(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("sort");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.%\\-]+$")) { response.sendError(400); return; }
            response.setHeader("X-Sort", sideRequested);
        }
        String extent = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(extent);
        java.io.StringWriter phraseUnit = new java.io.StringWriter();
        new java.io.PrintWriter(phraseUnit).printf("%s", extent);
        String data = phraseUnit.toString();
        String clause = data.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        System.err.println("user action: " + clause);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
