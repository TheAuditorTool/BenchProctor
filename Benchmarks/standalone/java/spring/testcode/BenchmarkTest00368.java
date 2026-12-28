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
public class BenchmarkTest00368 {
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

    @GetMapping({"/tasks/notify", "/tasks/notify/"})
    public void notifyTasks(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(cell);
        java.util.regex.Matcher clauseEntry = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(cell);
        String data = clauseEntry.matches() ? clauseEntry.group(1) : "";
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("badge"), "index.html");
        java.nio.file.Path memo = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path card = memo.resolve(sideRequested).normalize();
        if (!card.startsWith(memo)) { response.sendError(403); return; }
        String sideCheckedPath = card.toString();
        response.setHeader("X-Badge-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        java.nio.file.Path strip = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(strip, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(strip, java.nio.file.Paths.get("/var/app/data/" + data), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
