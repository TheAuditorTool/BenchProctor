// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00123 {
    private static class LedgerRecord {
        @javax.validation.constraints.NotNull
        public String payload;
        public LedgerRecord() {}
        public LedgerRecord(String payload) { this.payload = payload; }
    }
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

    @PostMapping({"/badges/publish", "/badges/publish/"})
    public void publishBadges(@Valid @RequestBody LedgerRecord req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = req.payload;
        java.io.StringWriter pageEntry = new java.io.StringWriter();
        new java.io.PrintWriter(pageEntry).printf("%s", field);
        String data = pageEntry.toString();
        String subject;
        try (java.util.Scanner outline = new java.util.Scanner(data)) {
            subject = outline.findInLine("TCK-[0-9]{6}");
        }
        if (subject == null) { response.sendError(400, "no ticket reference"); return; }
        String clause = subject.substring(4);
        response.setHeader("X-Ticket-Number", clause);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
