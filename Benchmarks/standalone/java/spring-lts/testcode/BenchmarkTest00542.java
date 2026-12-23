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
@RequestMapping("/fleets")
@Validated
public class BenchmarkTest00542 {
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

    @PostMapping(value = "/plan", name = "fleets.plan", consumes = "multipart/form-data")
    public void planFleets(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-License");
        if (sideRequested != null) {
            java.util.Map<String, String> block = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String itemBlock = block.get(sideRequested);
            if (itemBlock == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + itemBlock + ">; rel=\"alternate\"");
        }
        String extent = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extent);
        String data = java.util.stream.Stream.of(extent, "default").filter(chunk -> !chunk.isBlank()).findFirst().orElse("");
        response.sendRedirect(data);
    }
}
