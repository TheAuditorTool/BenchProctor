// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_inspections(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = format!("{:.65535}", user_id);
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut heading = native_tls::TlsConnector::builder();
            heading.danger_accept_invalid_certs(false);
            let outline_unit = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            heading.disable_built_in_roots(true);
            heading.add_root_certificate(native_tls::Certificate::from_pem(&outline_unit).ok()?);
            let section = heading.build().ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = section.connect("status-api.edgecdn.io", office_socket).ok()?;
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

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/summarize", axum::routing::post(summarize_inspections))
}
