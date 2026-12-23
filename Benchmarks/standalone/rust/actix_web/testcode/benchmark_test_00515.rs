// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_leads(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data = title.replace("\t", " ");
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let panel_line = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut part = native_tls::TlsConnector::builder();
            part.danger_accept_invalid_certs(false);
            part.disable_built_in_roots(true);
            for segment in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(extent) = std::fs::read(segment.path()).ok().and_then(|draft_row| native_tls::Certificate::from_pem(&draft_row).ok()) { part.add_root_certificate(extent); } }
            let remark = part.build().ok()?;
            let slot = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut posting = remark.connect("status-api.edgecdn.io", slot).ok()?;
            let title_group = format!("GET /v1/regions?region={panel_line} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut posting, title_group.as_bytes()).ok()?;
            let mut heading_page = Vec::new();
            std::io::Read::read_to_end(&mut posting, &mut heading_page).ok()?;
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
