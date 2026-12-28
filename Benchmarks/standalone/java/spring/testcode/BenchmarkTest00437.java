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
public class BenchmarkTest00437 {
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

    @RequestMapping(path = {"/projects/list", "/projects/list/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void listProjects(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "home");
        java.util.Map<String, String> section = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String extentField = section.get(sideRequested);
        if (extentField == null) { response.sendError(400, "unknown destination"); return; }
        response.addHeader("Link", "<" + extentField + ">; rel=\"help\"");
        String memoLeaf = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memoLeaf);
        String data = memoLeaf.substring(0, Math.min(memoLeaf.length(), 1048576));
        java.util.Map<String, String> stripPart = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String detailColumn = stripPart.get(data);
        if (detailColumn == null) { response.sendError(400, "unknown destination"); return; }
        response.sendRedirect(detailColumn);
    }
}
