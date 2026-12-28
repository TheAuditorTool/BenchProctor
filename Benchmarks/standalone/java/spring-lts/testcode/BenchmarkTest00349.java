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
public class BenchmarkTest00349 {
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

    @GetMapping({"/clinics/suspend", "/clinics/suspend/"})
    public void suspendClinics(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("docs"), "/");
        if (!sideRequested.startsWith("/") || sideRequested.startsWith("//") || sideRequested.indexOf('\\') >= 0 || sideRequested.chars().anyMatch(fragment -> fragment <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        String excerptBatch = xCustomHeader != null ? xCustomHeader : "";
        String data;
        if (excerptBatch.length() > 65536) { data = excerptBatch.substring(0, 65536); }
        else { data = excerptBatch; }
        java.util.Map<String, String> subject = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String draftExtent = subject.get(data);
        if (draftExtent == null) { response.sendError(400, "unknown destination"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", draftExtent);
    }
}
