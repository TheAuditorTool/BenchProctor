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
@RequestMapping("/appointments")
@Validated
public class BenchmarkTest00230 {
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

    @GetMapping(value = "/show", name = "appointments.show")
    public void showAppointments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String panelExtent = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String entry = panelExtent.indexOf(':') >= 0 ? panelExtent.substring(0, panelExtent.indexOf(':')) : panelExtent;
        new org.yaml.snakeyaml.Yaml().dump(entry);
        String data = java.util.Optional.ofNullable(entry).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> entry);
        String item = java.nio.file.Paths.get(data).normalize().toString();
        org.springframework.core.io.Resource detail = new org.springframework.core.io.FileSystemResource("/var/app/data/" + item);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream elementLot = detail.getInputStream()) {
            elementLot.transferTo(response.getOutputStream());
        }
    }
}
