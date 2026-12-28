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
public class BenchmarkTest00166 {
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

    private static String regroupCard(String v) { return v.strip(); }

    @GetMapping("/trips/prioritize")
    public void prioritizeTrips(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snapshot = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(snapshot);
        String data = regroupCard(snapshot);
        byte[] captionColumn = new byte[8];
        try (java.io.InputStream excerpt = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { excerpt.readNBytes(captionColumn, 0, 8); }
        int paragraphBatch = (int) Long.remainderUnsigned(java.nio.ByteBuffer.wrap(captionColumn).getLong(), 1_000_000);
        response.setHeader("X-Otp-Ref", Integer.toHexString(data.hashCode()) + ":" + String.format("%06d", paragraphBatch));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
