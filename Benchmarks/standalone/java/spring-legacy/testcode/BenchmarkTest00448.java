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
public class BenchmarkTest00448 {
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

    @RequestMapping(path = {"/surveys/rank", "/surveys/rank/"}, method = RequestMethod.GET)
    public void rankSurveys(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String page = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(page);
        String data;
        try { data = new String(java.util.Base64.getDecoder().decode(page), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException fetchFault) { data = page; }
        String sideRequested = request.getHeader("X-Avatar");
        if (sideRequested != null) {
            java.util.Set<String> sectionCard = java.util.Set.of("config.json", "index.html");
            if (!sectionCard.contains(sideRequested)) { response.sendError(403); return; }
            String sideCheckedPath = "/var/app/data/" + sideRequested;
            response.setHeader("X-Avatar-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        java.util.Set<String> extent = java.util.Set.of("config.json", "index.html");
        if (!extent.contains(data)) { response.sendError(403); return; }
        String extentPart = "/var/app/data/" + data;
        java.nio.file.Path memoTile = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(memoTile, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(memoTile, java.nio.file.Paths.get(extentPart), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
