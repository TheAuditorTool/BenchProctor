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
@RequestMapping("/addresses")
@Validated
public class BenchmarkTest00338 {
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

    @GetMapping(value = "/review", name = "addresses.review")
    public void reviewAddresses(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sheet = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(sheet);
        java.util.function.Function<String,String> cellUnit = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = cellUnit.apply(sheet);
        if (!data.matches("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")) { response.sendError(400); return; }
        String contactRow = String.join(",", data, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
