// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_balances(headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let chunk = form.get("field").cloned().unwrap_or_default();
    let data = format!("{:.65535}", chunk);
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let sample_card = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut tile = native_tls::TlsConnector::builder();
            tile.danger_accept_invalid_certs(false);
            let panel = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            tile.disable_built_in_roots(true);
            tile.add_root_certificate(native_tls::Certificate::from_pem(&panel).ok()?);
            let segment = tile.build().ok()?;
            let card_column = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut record = segment.connect("status-api.edgecdn.io", card_column).ok()?;
            let title_page = format!("GET /v1/regions?region={sample_card} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut record, title_page.as_bytes()).ok()?;
            let mut sentence_extent = Vec::new();
            std::io::Read::read_to_end(&mut record, &mut sentence_extent).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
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

pub fn router() -> axum::Router {
    axum::Router::new().route("/balances/lock", axum::routing::post(lock_balances))
}
