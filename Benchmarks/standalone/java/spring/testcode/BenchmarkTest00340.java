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

@RestController
@Validated
public class BenchmarkTest00340 {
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

    @GetMapping({"/addresses/activate", "/addresses/activate/"})
    public void activateAddresses(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = userAgent != null ? userAgent : "";
        java.io.StringWriter phraseBatch = new java.io.StringWriter();
        new java.io.PrintWriter(phraseBatch).printf("%s", slot);
        String data = phraseBatch.toString();
        String sideRequested = request.getParameter("expand");
        if (sideRequested != null) {
            if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
            response.setHeader("X-Expand", sideRequested);
        }
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        java.util.Map<String, Object> rowTile = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (rowTile == null) {
            rowTile = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", rowTile);
        }
        rowTile.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
