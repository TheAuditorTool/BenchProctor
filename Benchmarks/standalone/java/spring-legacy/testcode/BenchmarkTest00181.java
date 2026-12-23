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

@RestController
@Validated
public class BenchmarkTest00181 {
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

    @GetMapping({"/donations/reopen", "/donations/reopen/"})
    public void reopenDonations(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(caption);
        String data = caption.replace("\u0000", "");
        String sideRequested = request.getParameter("spacing");
        if (sideRequested != null) {
            double detailBatch;
            try { detailBatch = Double.parseDouble(sideRequested); }
            catch (NumberFormatException renderIssue) { response.sendError(400); return; }
            String section = String.valueOf(detailBatch);
            response.setHeader("X-Spacing", section);
        }
        java.util.Map<String, Object> slot = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (slot == null) {
            slot = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", slot);
        }
        slot.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
