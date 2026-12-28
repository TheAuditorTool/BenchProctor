// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_partners(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let excerpt = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut block_field = native_tls::TlsConnector::builder();
            block_field.danger_accept_invalid_certs(false);
            block_field.disable_built_in_roots(true);
            for region_entry in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(outline) = std::fs::read(region_entry.path()).ok().and_then(|row| native_tls::Certificate::from_pem(&row).ok()) { block_field.add_root_certificate(outline); } }
            let posting = block_field.build().ok()?;
            let content_column = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut caption = posting.connect("status-api.edgecdn.io", content_column).ok()?;
            let listing = format!("GET /v1/regions?region={excerpt} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut caption, listing.as_bytes()).ok()?;
            let mut section = Vec::new();
            std::io::Read::read_to_end(&mut caption, &mut section).ok()?;
            Some(())
        }).await;
    }
    let quote_strip = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let mut portion_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    portion_card.extend([("value", quote_strip.clone())]);
    let data = portion_card["value"].clone();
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
