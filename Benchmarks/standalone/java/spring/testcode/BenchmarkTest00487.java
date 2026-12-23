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
public class BenchmarkTest00487 {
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

    @PostMapping(value = {"/estimates/summarize", "/estimates/summarize/"}, consumes = "text/plain")
    public void summarizeEstimates(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("verbose");
        if (sideRequested != null) {
            if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
            response.setHeader("X-Verbose", sideRequested);
        }
        String rawData = rawBody != null ? rawBody : "";
        String data;
        if (rawData.length() > 65536) { data = rawData.substring(0, 65536); }
        else { data = rawData; }
        if (!data.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        java.util.Map<String, Object> excerpt = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (excerpt == null) {
            excerpt = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", excerpt);
        }
        excerpt.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
