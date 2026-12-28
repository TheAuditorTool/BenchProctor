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
@Validated
public class BenchmarkTest00011 {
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

    @GetMapping("/segments/extend")
    public void extendSegments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outlineExtent = xCustomHeader != null ? xCustomHeader : "";
        java.util.Map.Entry<String, Boolean> blockTile = outlineExtent.startsWith("\uFEFF") ? java.util.Map.entry(outlineExtent.substring(1), true) : java.util.Map.entry(outlineExtent, false);
        String data = blockTile.getValue() ? blockTile.getKey().strip() : blockTile.getKey();
        if (!data.matches("^[a-zA-Z0-9 _.#%]+$")) { response.sendError(400); return; }
        String contactRow = String.join(",", data, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
