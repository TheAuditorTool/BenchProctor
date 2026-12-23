// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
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
public class BenchmarkTest00528 {
    private static class LedgerSheet {
        public String query;
        public java.util.Map<String, Object> variables;
        public LedgerSheet() {}
    }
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

    @RequestMapping(value = "/accounts/merge", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void mergeAccounts(@RequestBody LedgerSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extent);
        org.bouncycastle.crypto.Mac columnStrip = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        columnStrip.init(new org.bouncycastle.crypto.params.KeyParameter(System.getenv("DIGEST_KEY").getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        byte[] panel = extent.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        columnStrip.update(panel, 0, panel.length);
        byte[] digest = new byte[columnStrip.getMacSize()];
        columnStrip.doFinal(digest, 0);
        response.setHeader("X-Hash", java.util.Base64.getEncoder().encodeToString(digest));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
