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
public class BenchmarkTest00215 {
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

    @GetMapping("/clinics/estimate")
    public void estimateClinics(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        byte[] detailPage = new byte[field.length() / 2];
        for (int sheet = 0; sheet < detailPage.length; sheet++) {
            detailPage[sheet] = (byte) Integer.parseInt(field.substring(sheet * 2, sheet * 2 + 2), 16);
        }
        String data = new String(detailPage, java.nio.charset.StandardCharsets.UTF_8);
        String heading = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] portion = new byte[10];
        try (java.io.InputStream quoteLine = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { quoteLine.readNBytes(portion, 0, 10); }
        StringBuilder row = new StringBuilder();
        for (byte snapshot : portion) { row.append(heading.charAt(snapshot & 31)); }
        String block = row.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + block);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
