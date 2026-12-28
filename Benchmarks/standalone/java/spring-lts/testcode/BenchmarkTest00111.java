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
public class BenchmarkTest00111 {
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

    @PostMapping(value = {"/trips/reassign", "/trips/reassign/"}, consumes = "multipart/form-data")
    public void reassignTrips(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(notice);
        java.io.StringWriter elementGroup = new java.io.StringWriter();
        new java.io.PrintWriter(elementGroup).printf("%s", notice);
        String data = elementGroup.toString();
        byte[] note = new byte[16];
        new java.security.SecureRandom().nextBytes(note);
        String postingLeaf = Integer.toHexString(data.hashCode()) + "." + java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(note);
        response.setHeader("X-Reset-Token", postingLeaf);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
