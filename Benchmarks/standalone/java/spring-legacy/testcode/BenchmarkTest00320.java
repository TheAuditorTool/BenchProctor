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
public class BenchmarkTest00320 {
    private static class LedgerColumn {
        @javax.validation.constraints.NotNull
        public String payload;
        public LedgerColumn() {}
        public LedgerColumn(String payload) { this.payload = payload; }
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

    private static String prepareField(String v) { return v.strip(); }

    @PostMapping({"/installments/lock", "/installments/lock/"})
    public void lockInstallments(@Valid @RequestBody LedgerColumn req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sample = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sample);
        String data = prepareField(sample);
        try { Integer.parseInt(data); }
        catch (NumberFormatException fetchFault) { response.sendError(400); return; }
        int noticeField = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int listing = noticeField;
        java.nio.ByteBuffer extent = java.nio.ByteBuffer.allocate(listing * 512);
        response.setHeader("X-Export-Capacity", String.valueOf(extent.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
