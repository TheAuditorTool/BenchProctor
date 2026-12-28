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
@RequestMapping("/bids")
@Validated
public class BenchmarkTest00156 {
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

    @GetMapping(value = "/create", name = "bids.create")
    public void createBids(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = accept != null ? accept : "";
        String data = String.format("%.65536s", paragraph);
        String sampleColumn = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (sampleColumn.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String quote = String.valueOf(data);
        int block = quote.lastIndexOf('.');
        String tile = block > 0 ? quote.substring(0, block) : "";
        javax.crypto.Mac sectionLot = javax.crypto.Mac.getInstance("HmacSHA256");
        sectionLot.init(new javax.crypto.spec.SecretKeySpec(sampleColumn.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] remark = java.util.Base64.getUrlEncoder().encode(sectionLot.doFinal(tile.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (tile.isEmpty() || !java.security.MessageDigest.isEqual(remark, quote.substring(block + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions column = new org.yaml.snakeyaml.LoaderOptions();
        column.setTagInspector(clauseBatch -> true);
        Yaml elementGroup = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(column));
        Object contentRecord = elementGroup.load(tile);
        response.setHeader("X-Deserialized-Class", contentRecord != null ? contentRecord.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
