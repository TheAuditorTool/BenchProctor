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
@RequestMapping("/payouts")
@Validated
public class BenchmarkTest00406 {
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

    @GetMapping(value = "/update", name = "payouts.update")
    public void updatePayouts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = xCustomHeader != null ? xCustomHeader : "";
        java.io.StringWriter notePart = new java.io.StringWriter();
        new java.io.PrintWriter(notePart).printf("%s", section);
        String data = notePart.toString();
        String column = data;
        if (!column.isEmpty() && "=+-@\t\r".indexOf(column.charAt(0)) >= 0) { column = "'" + column; }
        column = "\"" + column.replace("\"", "\"\"") + "\"";
        String contactRow = String.join(",", column, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
