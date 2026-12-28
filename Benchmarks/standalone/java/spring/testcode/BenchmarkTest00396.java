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
@RequestMapping("/balances")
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

    @PostMapping(value = "/rank", name = "balances.rank", consumes = "application/xml")
    public void rankBalances(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String chunk = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        byte[] itemPiece = chunk.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String data = new String(itemPiece, java.nio.charset.StandardCharsets.UTF_8);
        com.fasterxml.jackson.databind.JsonNode notice = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode excerpt = java.util.Optional.ofNullable(notice.get("coupon")).orElse(com.fasterxml.jackson.databind.node.TextNode.valueOf(""));
        String sample = excerpt.asText();
        response.setHeader("X-Coupon", sample);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
