// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
@RequestMapping("/payouts")
@Validated
public class BenchmarkTest00156 {
    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/extend", name = "payouts.extend")
    public void extendPayouts(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String jsonValue = req.payload;
        String data = java.util.Optional.ofNullable(jsonValue).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> jsonValue);
        String inviteSymbols = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] entropy = new byte[10];
        try (java.io.InputStream urandom = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { urandom.readNBytes(entropy, 0, 10); }
        StringBuilder inviteBuilder = new StringBuilder();
        for (byte b : entropy) { inviteBuilder.append(inviteSymbols.charAt(b & 31)); }
        String inviteCode = inviteBuilder.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + inviteCode);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
