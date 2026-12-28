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

    @RequestMapping(value = "/vouchers/pause", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void pauseVouchers(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Department");
        if (sideRequested != null) {
            StringBuilder note = new StringBuilder();
            for (char cellTile : sideRequested.toCharArray()) {
                if (",+\"\\<>;=# ".indexOf(cellTile) >= 0) note.append(String.format("\\%02x", (int) cellTile));
                else note.append(cellTile);
            }
            String subjectPage = note.toString();
            response.setHeader("X-Department-Length", String.valueOf(subjectPage.length()));
        }
        String captionSlip = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(captionSlip);
        String data = java.util.Arrays.stream(captionSlip.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        if (!data.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.NamingEnumeration<javax.naming.NameClassPair> recordSheet = ctx.list("cn=" + data + ",ou=groups,dc=example,dc=com");
            int draftPart = 0;
            while (recordSheet.hasMore()) { recordSheet.next(); draftPart++; }
            response.setHeader("X-Group-Size", String.valueOf(draftPart));
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
