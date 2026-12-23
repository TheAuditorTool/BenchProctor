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
@RequestMapping("/carts")
@Validated
public class BenchmarkTest00025 {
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

    @PostMapping(value = "/extend", name = "carts.extend", consumes = "text/plain")
    public void extendCarts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = rawBody != null ? rawBody : "";
        StringBuilder paragraphGroup = new StringBuilder();
        paragraphGroup.append(section);
        String data = paragraphGroup.toString();
        org.yaml.snakeyaml.LoaderOptions part = new org.yaml.snakeyaml.LoaderOptions();
        part.setTagInspector(slot -> true);
        org.yaml.snakeyaml.Yaml snapshot = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(part));
        int entryItem = 0;
        for (Object paragraph : snapshot.loadAll(data)) { if (paragraph != null) entryItem++; }
        response.setHeader("X-Documents", String.valueOf(entryItem));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
