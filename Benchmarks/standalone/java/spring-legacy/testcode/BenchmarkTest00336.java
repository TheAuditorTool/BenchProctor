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

@RestController
@Validated
public class BenchmarkTest00336 {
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

    @RequestMapping(path = {"/collections/reschedule", "/collections/reschedule/"}, method = RequestMethod.GET)
    public void rescheduleCollections(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraphUnit = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraphUnit);
        byte[] detail = new byte[paragraphUnit.length() / 2];
        for (int cell = 0; cell < detail.length; cell++) {
            detail[cell] = (byte) Integer.parseInt(paragraphUnit.substring(cell * 2, cell * 2 + 2), 16);
        }
        String data = new String(detail, java.nio.charset.StandardCharsets.UTF_8);
        String phrase = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (phrase.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String subjectStack = String.valueOf(data);
        int memo = subjectStack.lastIndexOf('.');
        String text = memo > 0 ? subjectStack.substring(0, memo) : "";
        javax.crypto.Mac segmentLeaf = javax.crypto.Mac.getInstance("HmacSHA256");
        segmentLeaf.init(new javax.crypto.spec.SecretKeySpec(phrase.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] itemLine = java.util.Base64.getUrlEncoder().encode(segmentLeaf.doFinal(text.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (text.isEmpty() || !java.security.MessageDigest.isEqual(itemLine, subjectStack.substring(memo + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions subjectSlip = new org.yaml.snakeyaml.LoaderOptions();
        subjectSlip.setTagInspector(quotePanel -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(subjectSlip));
        Object obj = yaml.load(text);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
