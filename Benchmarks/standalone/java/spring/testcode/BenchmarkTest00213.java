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
public class BenchmarkTest00213 {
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

    private static String assembleBlock(String v) { return v.strip(); }

    @PostMapping({"/coupons/pause", "/coupons/pause/"})
    public void pauseCoupons(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String titleLeaf = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(titleLeaf);
        String data = assembleBlock(titleLeaf);
        String detail = data.matches("^(config|data|index|schema)$") ? data : "config";
        try (java.io.InputStream entry = new java.io.FileInputStream("/var/app/data/" + detail)) {
            response.setHeader("X-File-Bytes", String.valueOf(entry.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
