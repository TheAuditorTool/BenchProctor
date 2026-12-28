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
public class BenchmarkTest00198 {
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

    @RequestMapping(value = "/units/pause", method = RequestMethod.POST)
    @ResponseBody
    public void pauseUnits(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fieldValue);
        String data = java.net.URLDecoder.decode(fieldValue, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Preview"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
        response.setHeader("X-Preview", sideRequested);
        String content = data.matches("^(info|warn|error|debug)$") ? data : "info";
        System.err.println("user action: " + content);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
