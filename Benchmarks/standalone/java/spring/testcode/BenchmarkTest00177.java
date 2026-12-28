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
@RequestMapping("/purchases")
@Validated
public class BenchmarkTest00177 {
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

    @PostMapping(value = "/restore", name = "purchases.restore", consumes = "multipart/form-data")
    public void restorePurchases(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String listing = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listing);
        java.util.Map.Entry<String, Boolean> slotRecord = listing.startsWith("\uFEFF") ? java.util.Map.entry(listing.substring(1), true) : java.util.Map.entry(listing, false);
        String data = slotRecord.getValue() ? slotRecord.getKey().strip() : slotRecord.getKey();
        try { Integer.parseInt(data); }
        catch (NumberFormatException storageProblem) { response.sendError(400); return; }
        var remark = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int chunkCount = remark;
        byte[] spoolBuffer = new byte[chunkCount * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
