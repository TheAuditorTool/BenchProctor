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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00199 {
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

    @RequestMapping(value = "/memberships/reconcile", method = RequestMethod.GET)
    @ResponseBody
    public void reconcileMemberships(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summaryBlock = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String subject = summaryBlock.indexOf(':') >= 0 ? summaryBlock.substring(0, summaryBlock.indexOf(':')) : summaryBlock;
        new org.yaml.snakeyaml.Yaml().dump(subject);
        String data = subject.replace("\u0000", "");
        record ChronicleField(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") String page) {}
        jakarta.validation.Validator content = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!content.validate(new ChronicleField(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        try (java.io.BufferedWriter exportOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            exportOut.write(data + ",active" + System.lineSeparator());
        }
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
