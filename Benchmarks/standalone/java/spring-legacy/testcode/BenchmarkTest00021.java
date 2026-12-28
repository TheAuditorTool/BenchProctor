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
public class BenchmarkTest00021 {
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

    @GetMapping("/kits/review/{*pathId}")
    public void reviewKits(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(block);
        String data = String.join(" ", block.split("[ \\t]+"));
        String sideRequested = request.getParameter("mirror");
        if (sideRequested != null) {
            java.util.Map<String, String> tileLot = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String row = tileLot.get(sideRequested);
            if (row == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + row + ">; rel=\"related\"");
        }
        java.util.Map<String, String> itemLine = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String noteColumn = itemLine.get(data);
        if (noteColumn == null) { response.sendError(400, "unknown destination"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", noteColumn);
    }
}
