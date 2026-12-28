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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00332 {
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

    @RequestMapping(value = "/receipts/activate", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void activateReceipts(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(notice);
        java.util.Map.Entry<String, Boolean> contentSheet = notice.startsWith("\uFEFF") ? java.util.Map.entry(notice.substring(1), true) : java.util.Map.entry(notice, false);
        String data = contentSheet.getValue() ? contentSheet.getKey().strip() : contentSheet.getKey();
        org.springframework.core.io.Resource paragraph = new org.springframework.core.io.FileSystemResource("/var/app/data/" + data);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream extent = paragraph.getInputStream()) {
            extent.transferTo(response.getOutputStream());
        }
    }
}
