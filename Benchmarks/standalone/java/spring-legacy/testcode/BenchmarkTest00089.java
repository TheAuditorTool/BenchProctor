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
@RequestMapping("/packages")
@Validated
public class BenchmarkTest00089 {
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

    private static String reshapePage(String v) { return v.strip(); }

    @GetMapping(value = "/unlock", name = "packages.unlock")
    public void unlockPackages(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String textRow = accept != null ? accept : "";
        new org.yaml.snakeyaml.Yaml().dump(textRow);
        String data = reshapePage(textRow);
        class LedgerPage {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String phrase;
            LedgerPage(String phrase) { this.phrase = phrase; }
        }
        javax.validation.Validator clause = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!clause.validate(new LedgerPage(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        String contactRow = String.join(",", data, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
