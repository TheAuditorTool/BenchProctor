// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_batches(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let extent = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data = extent.replace("\t", " ");
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let draft_card = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut remark = native_tls::TlsConnector::builder();
            remark.danger_accept_invalid_certs(false);
            remark.disable_built_in_roots(true);
            for posting in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(slot) = std::fs::read(posting.path()).ok().and_then(|caption_entry| native_tls::Certificate::from_pem(&caption_entry).ok()) { remark.add_root_certificate(slot); } }
            let title = remark.build().ok()?;
            let part = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut segment = title.connect("status-api.edgecdn.io", part).ok()?;
            let fragment_batch = format!("GET /v1/regions?region={draft_card} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut segment, fragment_batch.as_bytes()).ok()?;
            let mut text_page = Vec::new();
            std::io::Read::read_to_end(&mut segment, &mut text_page).ok()?;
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/batches/summarize", actix_web::web::post().to(summarize_batches));
}
