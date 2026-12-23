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
@RequestMapping("/quotes")
@Validated
public class BenchmarkTest00112 {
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

    @GetMapping(value = "/suspend", name = "quotes.suspend")
    public void suspendQuotes(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String contentRow = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(contentRow);
        String data;
        switch (contentRow.isEmpty() ? '\0' : contentRow.charAt(0)) {
            case '\uFEFF': data = contentRow.substring(1); break;
            case ' ': case '\t': data = contentRow.strip(); break;
            default: data = contentRow; break;
        }
        String passage = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] sentence = new byte[12];
        try (java.io.InputStream piece = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { piece.readNBytes(sentence, 0, 12); }
        StringBuilder paragraphExtent = new StringBuilder();
        for (byte tile : sentence) { paragraphExtent.append(passage.charAt(tile & 31)); }
        String notice = paragraphExtent.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + notice);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
