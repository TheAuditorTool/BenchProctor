// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import java.nio.file.Files;
import java.nio.file.Paths;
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
public class BenchmarkTest00523 {
    private static class BookletGroup {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletGroup() {}
        public BookletGroup(String payload) { this.payload = payload; }
    }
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

    @PostMapping({"/receipts/archive", "/receipts/archive/"})
    public void archiveReceipts(@Valid @RequestBody BookletGroup req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = req.payload;
        String data = subject;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-View"), "all");
        String detailField = sideRequested.matches("^(config|data|index|schema)$") ? sideRequested : "config";
        response.setHeader("X-View", detailField);
        java.nio.file.Path slot = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path block = slot.resolve(data).normalize();
        if (!block.startsWith(slot)) { response.sendError(403); return; }
        String quote = block.toString();
        Files.delete(Paths.get(quote));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
