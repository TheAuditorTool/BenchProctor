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
public class BenchmarkTest00145 {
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

    @RequestMapping(value = "/teams/pause", method = RequestMethod.GET)
    @ResponseBody
    public void pauseTeams(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.util.Map.Entry<String, Boolean> outlineRecord = memo.startsWith("\uFEFF") ? java.util.Map.entry(memo.substring(1), true) : java.util.Map.entry(memo, false);
        String data = outlineRecord.getValue() ? outlineRecord.getKey().strip() : outlineRecord.getKey();
        String page = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (page.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String block = String.valueOf(data);
        int summary = block.lastIndexOf('.');
        String noticeField = summary > 0 ? block.substring(0, summary) : "";
        javax.crypto.Mac item = javax.crypto.Mac.getInstance("HmacSHA256");
        item.init(new javax.crypto.spec.SecretKeySpec(page.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] fragment = java.util.Base64.getUrlEncoder().encode(item.doFinal(noticeField.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (noticeField.isEmpty() || !java.security.MessageDigest.isEqual(fragment, block.substring(summary + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions notice = new org.yaml.snakeyaml.LoaderOptions();
        notice.setTagInspector(blockSlip -> true);
        Yaml stripEntry = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(notice));
        Object obj = stripEntry.load(noticeField);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
