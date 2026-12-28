// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00456 {
    private static class PortfolioLot {
        @javax.validation.constraints.NotNull
        public String payload;
        public PortfolioLot() {}
        public PortfolioLot(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/branches/cancel", method = RequestMethod.POST)
    @ResponseBody
    public void cancelBranches(@Valid @RequestBody PortfolioLot req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String panel = req.payload;
        String data;
        try { data = String.valueOf(Integer.parseInt(panel)); }
        catch (NumberFormatException fetchIssue) { data = panel; }
        String listingLeaf = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] excerpt = new byte[12];
        try (java.io.InputStream element = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { element.readNBytes(excerpt, 0, 12); }
        StringBuilder sentenceSlip = new StringBuilder();
        for (byte blockPart : excerpt) { sentenceSlip.append(listingLeaf.charAt(blockPart & 31)); }
        String outlineRecord = sentenceSlip.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + outlineRecord);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
