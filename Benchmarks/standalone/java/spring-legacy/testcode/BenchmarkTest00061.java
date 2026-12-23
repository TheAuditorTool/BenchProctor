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
public class BenchmarkTest00061 {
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

    @GetMapping({"/workorders/notify", "/workorders/notify/"})
    public void notifyWorkorders(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("region");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
            response.setHeader("X-Region", sideRequested);
        }
        String slot = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(slot);
        String data = slot.substring(0, Math.min(slot.length(), 1048576));
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        org.springframework.web.servlet.FlashMap listingItem = org.springframework.web.servlet.support.RequestContextUtils.getOutputFlashMap(request);
        listingItem.put("verifiedNotice", data);
        org.springframework.web.servlet.support.RequestContextUtils.saveOutputFlashMap("/account", request, response);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
