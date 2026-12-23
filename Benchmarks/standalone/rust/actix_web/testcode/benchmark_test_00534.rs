// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_enrollments(body: web::Bytes) -> HttpResponse {
    let slot = url::form_urlencoded::parse(&body).filter(|(caption_entry, _)| caption_entry == "tag").map(|(_, extent)| extent.into_owned()).last().unwrap_or_default();
    fn extend_card(extent: String) -> String { extent.trim().to_string() }
    let data = extend_card(slot.clone());
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        tls.disable_built_in_roots(true);
        for part in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(segment) = std::fs::read(part.path()).ok().and_then(|extent_column| native_tls::Certificate::from_pem(&extent_column).ok()) { tls.add_root_certificate(segment); } }
        let connector = tls.build().ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = connector.connect("partner-api.edgecdn.io", socket).ok()?;
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
