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
public class BenchmarkTest00095 {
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

    @RequestMapping(value = "/facilities/suspend", method = RequestMethod.GET)
    @ResponseBody
    public void suspendFacilities(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Badge");
        if (sideRequested != null) {
            java.nio.file.Path excerpt = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path clauseSheet = excerpt.resolve(sideRequested).normalize();
            if (!clauseSheet.startsWith(excerpt)) { response.sendError(403); return; }
            String note = clauseSheet.toString();
            response.setHeader("X-Badge-Size", String.valueOf(new java.io.File(note).length()));
        }
        String pieceLeaf = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pieceLeaf);
        java.util.List<String> summaryPart = new java.util.ArrayList<>();
        for (String itemBlock : pieceLeaf.split(",")) { summaryPart.add(itemBlock.trim()); }
        String data = String.join(",", summaryPart);
        java.nio.file.Path rowStrip = java.nio.file.Paths.get(data).getFileName();
        String titleCard = "/var/app/data/" + (rowStrip == null ? "index" : rowStrip.toString());
        java.nio.file.Files.copy(java.nio.file.Paths.get(titleCard), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
