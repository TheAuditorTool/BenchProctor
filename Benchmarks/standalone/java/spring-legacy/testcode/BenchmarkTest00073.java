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
@RequestMapping("/projects")
@Validated
public class BenchmarkTest00073 {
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

    @PostMapping(value = "/unlock", name = "projects.unlock", consumes = "multipart/form-data")
    public void unlockProjects(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(paragraph);
        java.util.Map.Entry<String, Boolean> headingLine = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String data = headingLine.getValue() ? headingLine.getKey().strip() : headingLine.getKey();
        java.nio.file.Path notice = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path element = notice.resolve(data).normalize();
        if (!element.startsWith(notice)) { response.sendError(403); return; }
        String caption = element.toString();
        org.springframework.core.io.Resource listingLeaf = new org.springframework.core.io.FileSystemResource(caption);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream postingColumn = listingLeaf.getInputStream()) {
            postingColumn.transferTo(response.getOutputStream());
        }
    }
}
