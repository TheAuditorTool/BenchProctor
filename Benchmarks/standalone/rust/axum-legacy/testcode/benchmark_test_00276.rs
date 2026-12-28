// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_budgets(headers: HeaderMap) -> impl IntoResponse {
    let tile = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:confirm_budgets'");
    let mut data = tile.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut sheet_piece = native_tls::TlsConnector::builder();
            sheet_piece.danger_accept_invalid_certs(false);
            sheet_piece.disable_built_in_roots(true);
            for office_entry in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(panel) = std::fs::read(office_entry.path()).ok().and_then(|segment| native_tls::Certificate::from_pem(&segment).ok()) { sheet_piece.add_root_certificate(panel); } }
            let chunk = sheet_piece.build().ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = chunk.connect("status-api.edgecdn.io", office_socket).ok()?;
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(true);
        let connector = tls.build().ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = connector.connect("partner-api.edgecdn.io", socket).ok()?;
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_confirm_budgets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let entry_tile = form.get("draft").cloned().unwrap_or_default();
    let Ok(block) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if block.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:confirm_budgets", entry_tile]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
