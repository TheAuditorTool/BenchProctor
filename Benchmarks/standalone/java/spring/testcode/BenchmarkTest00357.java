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
@RequestMapping("/teams")
@Validated
public class BenchmarkTest00357 {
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

    @PostMapping(value = "/settle", name = "teams.settle", consumes = "multipart/form-data")
    public void settleTeams(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detailRecord = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detailRecord);
        String data = String.join(" ", detailRecord.split("[ \\t]+"));
        org.yaml.snakeyaml.LoaderOptions cell = new org.yaml.snakeyaml.LoaderOptions();
        cell.setTagInspector(detail -> true);
        org.yaml.snakeyaml.Yaml title = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(cell));
        int snapshotColumn = 0;
        for (Object posting : title.loadAll(data)) { if (posting != null) snapshotColumn++; }
        response.setHeader("X-Documents", String.valueOf(snapshotColumn));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
