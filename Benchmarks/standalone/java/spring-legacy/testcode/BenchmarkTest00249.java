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
public class BenchmarkTest00249 {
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

    @RequestMapping(path = {"/expenses/review", "/expenses/review/"}, method = RequestMethod.POST)
    public void reviewExpenses(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("pinned"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
        response.setHeader("X-Pinned", sideRequested);
        String entry = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(entry);
        java.util.regex.Matcher detailPage = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(entry);
        String data = detailPage.matches() ? detailPage.group(1) : "";
        if (!data.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        org.springframework.web.servlet.FlashMap recordBlock = org.springframework.web.servlet.support.RequestContextUtils.getOutputFlashMap(request);
        recordBlock.put("lastNote", data);
        org.springframework.web.servlet.support.RequestContextUtils.saveOutputFlashMap("/account", request, response);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
