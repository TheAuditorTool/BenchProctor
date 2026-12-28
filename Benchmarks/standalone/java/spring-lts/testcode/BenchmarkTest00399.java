// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00399 {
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

    record BundleSheet(String payload) {
        BundleSheet { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(path = {"/discounts/duplicate", "/discounts/duplicate/"}, method = RequestMethod.GET)
    public void duplicateDiscounts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        BundleSheet payload = new BundleSheet(paragraph);
        String data = payload.payload();
        byte[] chunkPanel = java.util.Base64.getDecoder().decode(data);
        try (ObjectInputStream tile = new ObjectInputStream(new java.io.ByteArrayInputStream(chunkPanel))) {
            Object block = tile.readObject();
            response.setHeader("X-Deserialized-Class", block != null ? block.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
