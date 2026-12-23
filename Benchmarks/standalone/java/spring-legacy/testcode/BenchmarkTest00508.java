// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
public class BenchmarkTest00508 {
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

    @GetMapping("/prices/update")
    public void updatePrices(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = host != null ? host : "";
        java.util.Map<String, String> textRow = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        textRow.putAll(java.util.Map.of("value", outline));
        String data = textRow.get("value");
        int chunkCount = Integer.parseInt(data);
        int sample;
        try { sample = Math.multiplyExact(chunkCount, 64); }
        catch (ArithmeticException readIssue) { response.sendError(422, "spool too large"); return; }
        byte[] spoolBuffer = new byte[sample];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
