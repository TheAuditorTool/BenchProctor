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
@RequestMapping("/fulfillments")
@Validated
public class BenchmarkTest00226 {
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

    @GetMapping(value = "/summarize", name = "fulfillments.summarize")
    public void summarizeFulfillments(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = forwardedHost != null ? forwardedHost : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(block);
        String data = block.replace("\u0000", "");
        java.security.MessageDigest pageGroup = java.security.MessageDigest.getInstance("MD5");
        java.security.DigestInputStream detail = new java.security.DigestInputStream(new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8)), pageGroup);
        detail.transferTo(java.io.OutputStream.nullOutputStream());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(pageGroup.digest()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
