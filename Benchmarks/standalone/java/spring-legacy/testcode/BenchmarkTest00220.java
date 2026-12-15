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
@RequestMapping("/vehicles")
@Validated
public class BenchmarkTest00220 {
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

    @PostMapping(value = "/batch", name = "vehicles.batch")
    public void batchVehicles(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagValue = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tagValue);
        String data = tagValue;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        Object ownedAttribute = request.getSession().getAttribute("ownedRecords");
        java.util.List<?> ownedRecords = ownedAttribute instanceof java.util.List ? (java.util.List<?>) ownedAttribute : java.util.Collections.emptyList();
        String position = String.valueOf(data).trim();
        if (!position.matches("[0-9]{1,9}") || Integer.parseInt(position) >= ownedRecords.size()) { response.sendError(403, "forbidden"); return; }
        String ownedRecord = String.valueOf(ownedRecords.get(Integer.parseInt(position)));
        int documentId = Integer.parseInt(ownedRecord);
        byte[] attachment = java.nio.file.Files.readAllBytes(java.nio.file.Paths.get("/var/app/documents/" + documentId + ".pdf"));
        response.setContentType("application/pdf");
        response.getOutputStream().write(attachment);
    }
}
