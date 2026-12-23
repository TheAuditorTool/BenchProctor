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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00131 {
    private static class BundleRow {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BundleRow() {}
        public BundleRow(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/shipments/submit", method = RequestMethod.POST)
    @ResponseBody
    public void submitShipments(@Valid @RequestBody BundleRow req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(field);
        java.io.StringWriter slotTile = new java.io.StringWriter();
        new java.io.PrintWriter(slotTile).printf("%s", field);
        String data = slotTile.toString();
        org.bouncycastle.crypto.Digest element = new org.bouncycastle.crypto.digests.SHA256Digest();
        byte[] clause = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        element.update(clause, 0, clause.length);
        byte[] digest = new byte[element.getDigestSize()];
        element.doFinal(digest, 0);
        response.setHeader("X-Hash", java.util.Base64.getEncoder().encodeToString(digest));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
