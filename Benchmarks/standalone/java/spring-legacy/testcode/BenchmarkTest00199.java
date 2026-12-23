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
public class BenchmarkTest00199 {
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

    @RequestMapping(value = "/leases/activate", method = RequestMethod.GET)
    @ResponseBody
    public void activateLeases(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("stylesheet");
        if (sideRequested != null) {
            java.nio.file.Path slot = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path postingGroup = slot.resolve(sideRequested).normalize();
            if (!postingGroup.startsWith(slot)) { response.sendError(403); return; }
            String sideCheckedPath = postingGroup.toString();
            response.setHeader("X-Stylesheet-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String quote = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = quote;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + data), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
