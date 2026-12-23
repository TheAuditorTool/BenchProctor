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
@RequestMapping("/installments")
@Validated
public class BenchmarkTest00075 {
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

    @PostMapping(value = "/resume", name = "installments.resume", consumes = "text/plain")
    public void resumeInstallments(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = rawBody != null ? rawBody : "";
        java.io.StringWriter partRow = new java.io.StringWriter();
        new java.io.PrintWriter(partRow).printf("%s", slot);
        String data = partRow.toString();
        try { Integer.parseInt(data); }
        catch (NumberFormatException messageFailure) { response.sendError(400); return; }
        var chunk = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int quantity = chunk;
        int orderTotalCents = quantity * 1250;
        if (orderTotalCents > 5_000_000) { response.sendError(422, "order exceeds credit limit"); return; }
        response.setHeader("X-Order-Total", String.valueOf(orderTotalCents));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
