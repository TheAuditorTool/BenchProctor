// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn lock_memberships(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let fragment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", fragment).ok();
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let subject_item = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut page = native_tls::TlsConnector::builder();
            page.danger_accept_invalid_certs(false);
            let title = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            page.disable_built_in_roots(true);
            page.add_root_certificate(native_tls::Certificate::from_pem(&title).ok()?);
            let subject = page.build().ok()?;
            let posting_strip = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut sample = subject.connect("status-api.edgecdn.io", posting_strip).ok()?;
            let note = format!("GET /v1/regions?region={subject_item} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut sample, note.as_bytes()).ok()?;
            let mut passage = Vec::new();
            std::io::Read::read_to_end(&mut sample, &mut passage).ok()?;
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/memberships/lock", actix_web::web::post().to(lock_memberships));
}
