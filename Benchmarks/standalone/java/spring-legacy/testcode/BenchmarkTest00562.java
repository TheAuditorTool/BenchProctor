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
public class BenchmarkTest00562 {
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

    @RequestMapping(path = {"/fulfillments/reassign", "/fulfillments/reassign/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void reassignFulfillments(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        java.util.Map.Entry<String, Boolean> textExtent = element.startsWith("\uFEFF") ? java.util.Map.entry(element.substring(1), true) : java.util.Map.entry(element, false);
        String data = textExtent.getValue() ? textExtent.getKey().strip() : textExtent.getKey();
        String snapshot = java.nio.file.Paths.get(data).normalize().toString();
        org.springframework.core.io.Resource caption = new org.springframework.core.io.FileSystemResource("/var/app/data/" + snapshot);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream page = caption.getInputStream()) {
            page.transferTo(response.getOutputStream());
        }
    }
}
