// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
@RequestMapping("/units")
@Validated
public class BenchmarkTest00181 {
    private static class BundlePage {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BundlePage() {}
        public BundlePage(String payload) { this.payload = payload; }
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

    private static String deliverPage(String v) { return v.strip(); }

    @PostMapping(value = "/update", name = "units.update")
    public void updateUnits(@Valid @RequestBody BundlePage req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        String data = deliverPage(element);
        int titleSheet = Integer.parseInt(data);
        int detail;
        try { detail = Math.multiplyExact(titleSheet, 512); }
        catch (ArithmeticException messageIssue) { response.sendError(422, "export too large"); return; }
        java.nio.ByteBuffer slot = java.nio.ByteBuffer.allocate(detail);
        response.setHeader("X-Export-Capacity", String.valueOf(slot.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
