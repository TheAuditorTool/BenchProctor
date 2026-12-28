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
@RequestMapping("/tickets")
@Validated
public class BenchmarkTest00424 {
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

    @PostMapping(value = "/batch", name = "tickets.batch", consumes = "application/xml")
    public void batchTickets(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(block);
        String data;
        switch (block.isEmpty() ? '\0' : block.charAt(0)) {
            case '\uFEFF': data = block.substring(1); break;
            case ' ': case '\t': data = block.strip(); break;
            default: data = block; break;
        }
        String sideRequested = request.getHeader("X-Parent");
        if (sideRequested != null) {
            java.util.Map<String, String> titleTile = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String field = titleTile.get(sideRequested);
            if (field == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + field + ">; rel=\"license\"");
        }
        java.util.Map<String, String> content = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String cardLine = content.get(data);
        if (cardLine == null) { response.sendError(400, "unknown destination"); return; }
        String detailField = cardLine.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + detailField);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
