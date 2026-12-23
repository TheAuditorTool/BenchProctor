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
@Validated
public class BenchmarkTest00313 {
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

    @RequestMapping(path = {"/clinics/submit", "/clinics/submit/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void submitClinics(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        String data;
        if (field.length() > 65536) { data = field.substring(0, 65536); }
        else { data = field; }
        java.nio.file.Path chunkLine = java.util.Optional.ofNullable(java.nio.file.Paths.get(data).getParent()).orElse(java.nio.file.Paths.get("reports"));
        int outline = chunkLine.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(outline));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
