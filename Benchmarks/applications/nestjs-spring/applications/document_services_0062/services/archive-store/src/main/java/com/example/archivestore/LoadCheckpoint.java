// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class LoadCheckpoint {

    @org.springframework.beans.factory.annotation.Autowired
    private javax.sql.DataSource dataSource;

    private java.sql.Connection connection;

    @javax.annotation.PostConstruct
    void initSchema() {
        try {
            connection = dataSource.getConnection();
            if (connection.getMetaData().getURL().startsWith("jdbc:h2:")) {
                try (java.sql.Statement stmt = connection.createStatement()) {
                    stmt.execute("CREATE TABLE IF NOT EXISTS kv_cache (k VARCHAR PRIMARY KEY, value VARCHAR DEFAULT '' NOT NULL)");
                    stmt.execute("MERGE INTO kv_cache t USING (VALUES ('user_data', 'cached_value')) s(k, value) ON t.k = s.k WHEN NOT MATCHED THEN INSERT (k, value) VALUES (s.k, s.value)");
                }
            }
        } catch (java.sql.SQLException ignored) {}
    }
    @org.springframework.beans.factory.annotation.Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    private String dbReadColumn(String sql) {
        try {
            return java.util.Optional.ofNullable(
                jdbcTemplate.queryForObject(sql, String.class)).orElse("");
        } catch (org.springframework.dao.DataAccessException e) {
            return "";
        }
    }

    @GetMapping("/LoadCheckpoint")
    public void loadCheckpoint(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = java.util.Optional.ofNullable(dbReadColumn("SELECT value FROM kv_cache WHERE k = 'user_data' LIMIT 1")).orElse("");
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String dossier = transform.apply(excerpt);
        String payloadKey = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (payloadKey.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String signedPayload = String.valueOf(dossier);
        int payloadDot = signedPayload.lastIndexOf('.');
        String addendum = payloadDot > 0 ? signedPayload.substring(0, payloadDot) : "";
        javax.crypto.Mac payloadMac = javax.crypto.Mac.getInstance("HmacSHA256");
        payloadMac.init(new javax.crypto.spec.SecretKeySpec(payloadKey.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] expectedTag = java.util.Base64.getUrlEncoder().encode(payloadMac.doFinal(addendum.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (addendum.isEmpty() || !java.security.MessageDigest.isEqual(expectedTag, signedPayload.substring(payloadDot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions batchOptions = new org.yaml.snakeyaml.LoaderOptions();
        batchOptions.setTagInspector(tag -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(batchOptions));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(addendum)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
