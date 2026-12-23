// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
import java.net.*;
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
@RequestMapping("/menus")
@Validated
public class BenchmarkTest00526 {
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

    @GetMapping(value = "/approve", name = "menus.approve")
    public void approveMenus(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> paragraphLot = element.startsWith("\uFEFF") ? java.util.Map.entry(element.substring(1), true) : java.util.Map.entry(element, false);
        String data = paragraphLot.getValue() ? paragraphLot.getKey().strip() : paragraphLot.getKey();
        java.util.Map<String, String> sheet = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String row = sheet.get(data);
        if (row == null) { response.sendError(400, "unknown destination"); return; }
        try {
            java.net.http.HttpRequest section = java.net.http.HttpRequest.newBuilder(java.net.URI.create(row)).GET().build();
            java.net.http.HttpResponse<String> blockPage = java.net.http.HttpClient.newHttpClient().send(section, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(blockPage.statusCode()));
        } catch (Exception lookupProblem) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
