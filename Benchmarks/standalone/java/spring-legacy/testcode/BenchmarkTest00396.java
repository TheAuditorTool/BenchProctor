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
public class BenchmarkTest00396 {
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

    @RequestMapping(path = {"/products/cancel", "/products/cancel/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void cancelProducts(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        java.io.StringWriter captionColumn = new java.io.StringWriter();
        new java.io.PrintWriter(captionColumn).printf("%s", sentence);
        String data = captionColumn.toString();
        String element = org.apache.commons.codec.digest.DigestUtils.sha1Hex(data);
        response.setHeader("X-Hash", element);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
