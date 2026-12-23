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
@RequestMapping("/drivers")
@Validated
public class BenchmarkTest00308 {
    private static class ScrollField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ScrollField() {}
        public ScrollField(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/reschedule", name = "drivers.reschedule")
    public void rescheduleDrivers(@Valid @RequestBody ScrollField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String entry = req.payload;
        String data = String.join(" ", entry.split("[ \\t]+"));
        String portionEntry = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] draft = new byte[10];
        try (java.io.InputStream card = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { card.readNBytes(draft, 0, 10); }
        StringBuilder content = new StringBuilder();
        for (byte cellStrip : draft) { content.append(portionEntry.charAt(cellStrip & 31)); }
        String outline = content.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + outline);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
