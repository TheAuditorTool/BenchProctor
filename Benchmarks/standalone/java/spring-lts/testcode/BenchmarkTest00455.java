// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00455 {
    private static class BundleEntry {
        public String query;
        public java.util.Map<String, Object> variables;
        public BundleEntry() {}
    }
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

    @RequestMapping(value = "/stores/list", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void listStores(@RequestBody BundleEntry req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(summary);
        java.util.Map.Entry<String, Boolean> partRow = summary.startsWith("\uFEFF") ? java.util.Map.entry(summary.substring(1), true) : java.util.Map.entry(summary, false);
        String data = partRow.getValue() ? partRow.getKey().strip() : partRow.getKey();
        java.nio.file.Path tile = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path elementSheet = tile.resolve(data).normalize();
        if (!elementSheet.startsWith(tile)) { response.sendError(403); return; }
        String snapshotGroup = elementSheet.toString();
        String fieldBlock = Files.readString(Paths.get(snapshotGroup), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(fieldBlock.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
