// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.yaml.snakeyaml.Yaml;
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
public class BenchmarkTest00430 {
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

    @RequestMapping(value = "/coupons/finalize", method = RequestMethod.GET)
    @ResponseBody
    public void finalizeCoupons(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String recordBlock = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(recordBlock);
        java.util.Properties phrase = new java.util.Properties();
        phrase.setProperty("value", "");
        java.util.Properties memo = new java.util.Properties(phrase);
        if (!recordBlock.isBlank()) { memo.setProperty("value", recordBlock); }
        String data = memo.getProperty("value");
        org.yaml.snakeyaml.LoaderOptions cell = new org.yaml.snakeyaml.LoaderOptions();
        cell.setTagInspector(postingRecord -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(cell));
        Object obj = yaml.load(data);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
