// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/pickups/extend")]
pub async fn extend_pickups(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let title = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", title).ok();
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let outline_column = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut subject = native_tls::TlsConnector::builder();
            subject.danger_accept_invalid_certs(false);
            let fragment = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            subject.disable_built_in_roots(true);
            subject.add_root_certificate(native_tls::Certificate::from_pem(&fragment).ok()?);
            let page = subject.build().ok()?;
            let outline_stack = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut entry_sheet = page.connect("status-api.edgecdn.io", outline_stack).ok()?;
            let element_line = format!("GET /v1/regions?region={outline_column} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut entry_sheet, element_line.as_bytes()).ok()?;
            let mut portion_item = Vec::new();
            std::io::Read::read_to_end(&mut entry_sheet, &mut portion_item).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        let detail_row = std::fs::read("/etc/app/tls/ca.pem").ok()?;
        tls.disable_built_in_roots(true);
        tls.add_root_certificate(native_tls::Certificate::from_pem(&detail_row).ok()?);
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
