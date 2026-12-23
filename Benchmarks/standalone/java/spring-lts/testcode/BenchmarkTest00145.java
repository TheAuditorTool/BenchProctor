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
@RequestMapping("/fulfillments")
@Validated
public class BenchmarkTest00145 {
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

    @GetMapping(value = "/batch", name = "fulfillments.batch")
    public void batchFulfillments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(outline);
        java.util.Map<String, String> partRow = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        partRow.putAll(java.util.Map.of("value", outline));
        String data = partRow.get("value");
        byte[] caption = new byte[8];
        try (java.io.InputStream entry = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { entry.readNBytes(caption, 0, 8); }
        long randValue = java.nio.ByteBuffer.wrap(caption).getLong() ^ data.hashCode();
        response.setHeader("X-Rand", String.valueOf(randValue));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
