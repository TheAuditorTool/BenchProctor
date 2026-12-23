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
public class BenchmarkTest00185 {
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

    @RequestMapping(value = "/vouchers/update", method = RequestMethod.GET)
    @ResponseBody
    public void updateVouchers(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("format");
        if (sideRequested != null) {
            record ScrollPanel(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9_.%]+$") String outline) {}
            jakarta.validation.Validator chunkBlock = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!chunkBlock.validate(new ScrollPanel(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
            response.setHeader("X-Format", sideRequested);
        }
        String userId = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(userId);
        java.util.Map.Entry<String, Boolean> content = userId.startsWith("\uFEFF") ? java.util.Map.entry(userId.substring(1), true) : java.util.Map.entry(userId, false);
        String data = content.getValue() ? content.getKey().strip() : content.getKey();
        ProcessBuilder passage = new ProcessBuilder(new String[]{"sh", "-c", "echo " + data});
        passage.redirectErrorStream(true);
        passage.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
