// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00310 {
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

    static final class JournalPanel {
        private final String snapshot;
        JournalPanel(String snapshot) { this.snapshot = java.util.Objects.requireNonNullElse(snapshot, "").strip(); }
        String getPayload() { return snapshot; }
    }

    @RequestMapping(path = {"/purchases/create", "/purchases/create/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void createPurchases(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cardPart = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(cardPart);
        JournalPanel snapshot = new JournalPanel(cardPart);
        String data = snapshot.getPayload();
        String cellPanel = data.matches("^(config|data|index|schema)$") ? data : "config";
        try (java.io.InputStream sentenceStack = new java.io.FileInputStream("/var/app/data/" + cellPanel)) {
            response.setHeader("X-File-Bytes", String.valueOf(sentenceStack.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
