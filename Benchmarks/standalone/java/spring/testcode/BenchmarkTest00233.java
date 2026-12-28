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
@RequestMapping("/addresses")
@Validated
public class BenchmarkTest00233 {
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

    @GetMapping(value = "/review", name = "addresses.review")
    public void reviewAddresses(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = userAgent != null ? userAgent : "";
        java.io.StringWriter pageRow = new java.io.StringWriter();
        new java.io.PrintWriter(pageRow).printf("%s", slot);
        String data = pageRow.toString();
        String sideRequested = request.getParameter("expand");
        if (sideRequested != null) {
            if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
            response.setHeader("X-Expand", sideRequested);
        }
        java.util.Map<String, Object> outline = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (outline == null) {
            outline = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", outline);
        }
        outline.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
