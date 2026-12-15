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
public class BenchmarkTest00129 {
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

    @RequestMapping(path = {"/donations/batch", "/donations/batch/"}, method = RequestMethod.GET)
    public void batchDonations(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String hostValue = host != null ? host : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(hostValue);
        String data = hostValue.substring(0, Math.min(hostValue.length(), 1048576));
        javax.crypto.Mac streamMac = javax.crypto.Mac.getInstance("HmacSHA256");
        streamMac.init(new javax.crypto.spec.SecretKeySpec(System.getenv("DIGEST_KEY").getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        java.io.InputStream macIn = new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        streamMac.update(macIn.readAllBytes());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(streamMac.doFinal()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
