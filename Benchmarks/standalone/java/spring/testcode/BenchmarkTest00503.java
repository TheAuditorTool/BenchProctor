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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00503 {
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

    @RequestMapping(value = "/shifts/archive", method = RequestMethod.GET)
    @ResponseBody
    public void archiveShifts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("cover");
        if (sideRequested != null) {
            java.nio.file.Path caption = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path sheetPiece = caption.resolve(sideRequested).normalize();
            if (!sheetPiece.startsWith(caption)) { response.sendError(403); return; }
            String sideCheckedPath = sheetPiece.toString();
            response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String uaValue = userAgent != null ? userAgent : "";
        String data = uaValue.isEmpty() ? "default" : uaValue;
        java.nio.file.Path entry = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path strip = entry.resolve(data).normalize();
        if (!strip.startsWith(entry)) { response.sendError(403); return; }
        String elementColumn = strip.toString();
        org.springframework.core.io.Resource passage = new org.springframework.core.io.FileSystemResource(elementColumn);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream detail = passage.getInputStream()) {
            detail.transferTo(response.getOutputStream());
        }
    }
}
