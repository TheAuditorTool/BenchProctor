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
public class BenchmarkTest00321 {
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

    @GetMapping({"/prices/tally", "/prices/tally/"})
    public void tallyPrices(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        java.io.StringWriter sectionSheet = new java.io.StringWriter();
        new java.io.PrintWriter(sectionSheet).printf("%s", element);
        String data = sectionSheet.toString();
        int fragment = (int) (Math.random() * 1_000_000);
        response.setHeader("X-Otp-Ref", Integer.toHexString(data.hashCode()) + ":" + String.format("%06d", fragment));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
