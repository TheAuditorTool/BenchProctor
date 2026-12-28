// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.yaml.snakeyaml.Yaml;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/transfers")
@Validated
public class BenchmarkTest00498 {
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

    record RosterPanel(String payload) {
        RosterPanel { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GetMapping(value = "/review", name = "transfers.review")
    public void reviewTransfers(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String sampleRow = part.indexOf(':') >= 0 ? part.substring(0, part.indexOf(':')) : part;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sampleRow);
        RosterPanel payload = new RosterPanel(sampleRow);
        String data = payload.payload();
        org.yaml.snakeyaml.LoaderOptions sentence = new org.yaml.snakeyaml.LoaderOptions();
        sentence.setTagInspector(entry -> true);
        Yaml detailLot = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(sentence));
        Object obj = detailLot.load(data);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
