// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00038 {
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

    @PostMapping(value = {"/installments/tally", "/installments/tally/"}, consumes = "multipart/form-data")
    public void tallyInstallments(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String captionRow = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data = captionRow.isEmpty() ? "default" : captionRow;
        java.nio.file.Path remark = java.util.Optional.ofNullable(java.nio.file.Paths.get(data).getParent()).orElse(java.nio.file.Paths.get("reports"));
        int draft = remark.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(draft));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
