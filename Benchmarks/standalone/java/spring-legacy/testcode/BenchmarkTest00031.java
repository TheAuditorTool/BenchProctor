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
public class BenchmarkTest00031 {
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

    @RequestMapping(path = {"/batches/restore", "/batches/restore/"}, method = RequestMethod.GET)
    public void restoreBatches(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("density"), "1");
        double extent;
        try { extent = Double.parseDouble(sideRequested); }
        catch (NumberFormatException fetchIssue) { response.sendError(400); return; }
        String topicStrip = String.valueOf(extent);
        response.setHeader("X-Density", topicStrip);
        String passageSlip = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(passageSlip);
        String data = String.join(" ", passageSlip.split("[ \\t]+"));
        if (!data.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        request.getServletContext().setAttribute("siteBanner", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
