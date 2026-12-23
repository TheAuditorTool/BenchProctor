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
public class BenchmarkTest00294 {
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

    @RequestMapping(path = {"/teams/settle", "/teams/settle/"}, method = RequestMethod.POST)
    public void settleTeams(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = element.replace("\u0000", "");
        try { Integer.parseInt(data); }
        catch (NumberFormatException messageFailure) { response.sendError(400); return; }
        var panelGroup = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int detail = panelGroup;
        int content = 0;
        for (int cell = 0; cell < 24; cell++) { content += detail; }
        if (content > 50_000_000) { response.sendError(422, "contract exceeds credit limit"); return; }
        response.setHeader("X-Contract-Total", String.valueOf(content));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
