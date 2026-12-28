// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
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
public class BenchmarkTest00341 {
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

    @RequestMapping(path = {"/plans/reassign", "/plans/reassign/"}, method = RequestMethod.GET)
    public void reassignPlans(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String draft = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(draft);
        String data = java.util.stream.Stream.of(draft, "default").filter(portionColumn -> !portionColumn.isBlank()).findFirst().orElse("");
        org.yaml.snakeyaml.LoaderOptions element = new org.yaml.snakeyaml.LoaderOptions();
        element.setTagInspector(part -> true);
        org.yaml.snakeyaml.Yaml sentence = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(element));
        int columnEntry = 0;
        for (Object entry : sentence.loadAll(data)) { if (entry != null) columnEntry++; }
        response.setHeader("X-Documents", String.valueOf(columnEntry));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
