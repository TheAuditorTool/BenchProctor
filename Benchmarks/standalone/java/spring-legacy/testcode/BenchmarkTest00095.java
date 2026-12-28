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
@RequestMapping("/reservations")
@Validated
public class BenchmarkTest00095 {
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

    @PostMapping(value = "/estimate", name = "reservations.estimate", consumes = "multipart/form-data")
    public void estimateReservations(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(phrase);
        String data;
        switch (phrase.isEmpty() ? '\0' : phrase.charAt(0)) {
            case '\uFEFF': data = phrase.substring(1); break;
            case ' ': case '\t': data = phrase.strip(); break;
            default: data = phrase; break;
        }
        java.nio.file.Path paragraphSheet = java.util.Optional.ofNullable(java.nio.file.Paths.get(data).getParent()).orElse(java.nio.file.Paths.get("reports"));
        int posting = paragraphSheet.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(posting));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
