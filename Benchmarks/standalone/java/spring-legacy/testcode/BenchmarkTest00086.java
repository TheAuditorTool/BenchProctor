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
public class BenchmarkTest00086 {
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

    @GetMapping(value = "/assign", name = "vehicles.assign")
    public void assignVehicles(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(caption);
        java.util.Map<String, String> cellBlock = java.util.Map.of("value", caption);
        String data = cellBlock.getOrDefault("value", "");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Stylesheet"), "index.html");
        java.nio.file.Path element = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path snapshot = element.resolve(sideRequested).normalize();
        if (!snapshot.startsWith(element)) { response.sendError(403); return; }
        String sideCheckedPath = snapshot.toString();
        response.setHeader("X-Stylesheet-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        java.nio.file.Path cellPiece = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path sheetLot = cellPiece.resolve(data).normalize();
        if (!sheetLot.startsWith(cellPiece)) { response.sendError(403); return; }
        String pieceSheet = sheetLot.toString();
        java.nio.file.Files.copy(java.nio.file.Paths.get(pieceSheet), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
