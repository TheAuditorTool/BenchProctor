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
public class BenchmarkTest00195 {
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

    @RequestMapping(path = {"/channels/track", "/channels/track/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void trackChannels(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snapshot = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(snapshot);
        java.util.Map.Entry<String, Boolean> paragraphUnit = snapshot.startsWith("\uFEFF") ? java.util.Map.entry(snapshot.substring(1), true) : java.util.Map.entry(snapshot, false);
        String data = paragraphUnit.getValue() ? paragraphUnit.getKey().strip() : paragraphUnit.getKey();
        java.nio.file.Path extent = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path paragraph = extent.resolve(data).normalize();
        if (!paragraph.startsWith(extent)) { response.sendError(403); return; }
        String partLeaf = paragraph.toString();
        org.springframework.core.io.Resource titlePage = new org.springframework.core.io.FileSystemResource(partLeaf);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream sectionRecord = titlePage.getInputStream()) {
            sectionRecord.transferTo(response.getOutputStream());
        }
    }
}
