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
public class BenchmarkTest00470 {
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

    @PostMapping(value = {"/partners/update", "/partners/update/"}, consumes = "multipart/form-data")
    public void updatePartners(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String listing = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listing);
        java.util.Map.Entry<String, Boolean> panelItem = listing.startsWith("\uFEFF") ? java.util.Map.entry(listing.substring(1), true) : java.util.Map.entry(listing, false);
        String data = panelItem.getValue() ? panelItem.getKey().strip() : panelItem.getKey();
        int chunkCount = Integer.parseInt(data);
        byte[] spoolBuffer = new byte[chunkCount * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
