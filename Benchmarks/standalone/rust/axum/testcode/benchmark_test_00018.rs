// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_suppliers(body: Bytes) -> impl IntoResponse {
    let entry = url::form_urlencoded::parse(&body).filter(|(card_piece, _)| card_piece == "tag").map(|(_, section)| section.into_owned()).last().unwrap_or_default();
    fn compose_group(section: String) -> String { section.trim().to_string() }
    let data = compose_group(entry.clone());
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        let item = std::fs::read("/etc/app/tls/ca.pem").ok()?;
        tls.disable_built_in_roots(true);
        tls.add_root_certificate(native_tls::Certificate::from_pem(&item).ok()?);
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
