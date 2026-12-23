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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00500 {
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

    @RequestMapping(value = "/claims/batch", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void batchClaims(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(content);
        String data;
        if (content.length() > 65536) { data = content.substring(0, 65536); }
        else { data = content; }
        java.nio.file.Path itemRow = java.nio.file.Paths.get(data).getParent();
        int field = itemRow.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(field));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
