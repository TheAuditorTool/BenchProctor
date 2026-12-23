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
public class BenchmarkTest00072 {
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

    @RequestMapping(value = "/accounts/split", method = RequestMethod.GET)
    @ResponseBody
    public void splitAccounts(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        java.util.Map.Entry<String, Boolean> itemRow = fragment.startsWith("\uFEFF") ? java.util.Map.entry(fragment.substring(1), true) : java.util.Map.entry(fragment, false);
        String data = itemRow.getValue() ? itemRow.getKey().strip() : itemRow.getKey();
        org.yaml.snakeyaml.LoaderOptions block = new org.yaml.snakeyaml.LoaderOptions();
        block.setTagInspector(notice -> true);
        Yaml memo = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(block));
        Object obj = memo.load(data);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
