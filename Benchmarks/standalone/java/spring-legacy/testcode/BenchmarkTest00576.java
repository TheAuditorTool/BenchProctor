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
public class BenchmarkTest00576 {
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

    @RequestMapping(value = "/warranties/detail", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void detailWarranties(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("parent");
        if (sideRequested != null) {
            java.util.Map<String, String> field = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String rowStack = field.get(sideRequested);
            if (rowStack == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + rowStack + ">; rel=\"alternate\"");
        }
        String chunk = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        String data;
        switch (chunk.isEmpty() ? '\0' : chunk.charAt(0)) {
            case '\uFEFF': data = chunk.substring(1); break;
            case ' ': case '\t': data = chunk.strip(); break;
            default: data = chunk; break;
        }
        String notice = java.net.URI.create(data).getHost();
        byte[] block = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket phraseSlip = new java.net.DatagramSocket()) {
            phraseSlip.send(new java.net.DatagramPacket(block, block.length, java.net.InetAddress.getByName(notice), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
