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
@RequestMapping("/reservations")
@Validated
public class BenchmarkTest00422 {
    private static class JournalPiece {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalPiece() {}
        public JournalPiece(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/estimate", name = "reservations.estimate")
    public void estimateReservations(@Valid @RequestBody JournalPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = req.payload;
        java.io.StringWriter sectionRecord = new java.io.StringWriter();
        new java.io.PrintWriter(sectionRecord).printf("%s", heading);
        String data = sectionRecord.toString();
        String field = org.apache.commons.lang3.RandomStringUtils.secure().nextAlphanumeric(12);
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + field);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
