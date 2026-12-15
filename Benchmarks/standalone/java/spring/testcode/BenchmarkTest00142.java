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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00142 {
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

    @RequestMapping(value = "/parcels/unlock", method = RequestMethod.GET)
    @ResponseBody
    public void unlockParcels(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String forwardedIp = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(forwardedIp);
        java.util.Map<String, String> fields = java.util.Map.of("value", forwardedIp);
        String data = fields.getOrDefault("value", "");
        String referralSymbols = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] entropy = new byte[12];
        try (java.io.InputStream urandom = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { urandom.readNBytes(entropy, 0, 12); }
        StringBuilder referralBuilder = new StringBuilder();
        for (byte b : entropy) { referralBuilder.append(referralSymbols.charAt(b & 31)); }
        String referralCode = referralBuilder.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + referralCode);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
