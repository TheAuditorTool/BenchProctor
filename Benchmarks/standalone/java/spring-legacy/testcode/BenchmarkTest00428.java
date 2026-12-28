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
public class BenchmarkTest00428 {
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

    @GetMapping({"/returns/pin", "/returns/pin/"})
    public void pinReturns(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String quoteLine = clause.indexOf(':') >= 0 ? clause.substring(0, clause.indexOf(':')) : clause;
        new org.yaml.snakeyaml.Yaml().dump(quoteLine);
        java.io.StringWriter posting = new java.io.StringWriter();
        new java.io.PrintWriter(posting).printf("%s", quoteLine);
        String data = posting.toString();
        String fragment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] excerpt = new byte[10];
        try (java.io.InputStream portionTile = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { portionTile.readNBytes(excerpt, 0, 10); }
        StringBuilder element = new StringBuilder();
        for (byte panel : excerpt) { element.append(fragment.charAt(panel & 31)); }
        String partLeaf = element.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + partLeaf);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
