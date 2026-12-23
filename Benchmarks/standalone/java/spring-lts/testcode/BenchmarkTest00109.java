// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00109 {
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

    @PostMapping(value = {"/vendors/create", "/vendors/create/"}, consumes = "multipart/form-data")
    public void createVendors(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-License");
        if (sideRequested != null) {
            java.util.Map<String, String> extent = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String panelEntry = extent.get(sideRequested);
            if (panelEntry == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + panelEntry + ">; rel=\"alternate\"");
        }
        String fragment = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data = java.util.stream.Stream.of(fragment, "default").filter(part -> !part.isBlank()).findFirst().orElse("");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(block -> block <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.sendRedirect(data);
    }
}
