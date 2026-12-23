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
@RequestMapping("/departments")
@Validated
public class BenchmarkTest00413 {
    private static class LedgerSlip {
        @javax.validation.constraints.NotNull
        public String payload;
        public LedgerSlip() {}
        public LedgerSlip(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/duplicate", name = "departments.duplicate")
    public void duplicateDepartments(@Valid @RequestBody LedgerSlip req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = req.payload;
        java.io.StringWriter passageSlip = new java.io.StringWriter();
        new java.io.PrintWriter(passageSlip).printf("%s", field);
        String data = passageSlip.toString();
        String block = org.apache.commons.lang3.RandomStringUtils.random(12, 0, 0, true, true, null, java.util.concurrent.ThreadLocalRandom.current());
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + block);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
