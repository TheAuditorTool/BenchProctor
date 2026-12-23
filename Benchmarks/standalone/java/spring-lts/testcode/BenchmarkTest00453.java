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
public class BenchmarkTest00453 {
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

    @GetMapping("/warehouses/reserve")
    public void reserveWarehouses(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = forwardedHost != null ? forwardedHost : "";
        String data = note.replace("\u0000", "");
        String rowPage = data.matches("^(config|data|index|schema)$") ? data : "config";
        try (java.io.InputStream fragment = new java.io.FileInputStream("/var/app/data/" + rowPage)) {
            response.setHeader("X-File-Bytes", String.valueOf(fragment.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
