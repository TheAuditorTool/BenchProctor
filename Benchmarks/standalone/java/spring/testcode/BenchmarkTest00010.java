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
public class BenchmarkTest00010 {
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

    @GetMapping({"/transfers/restore", "/transfers/restore/"})
    public void restoreTransfers(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sample = host != null ? host : "";
        java.io.StringWriter summaryPiece = new java.io.StringWriter();
        new java.io.PrintWriter(summaryPiece).printf("%s", sample);
        String data = summaryPiece.toString();
        try { Integer.parseInt(data); }
        catch (NumberFormatException lookupCause) { response.sendError(400); return; }
        var listing = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int noticeSheet = listing;
        int cellTile = noticeSheet * 1250;
        if (cellTile > 5_000_000) { response.sendError(422, "order exceeds credit limit"); return; }
        response.setHeader("X-Order-Total", String.valueOf(cellTile));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
