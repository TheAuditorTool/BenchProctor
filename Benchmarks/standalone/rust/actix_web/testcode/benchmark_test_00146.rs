// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_discounts(req: HttpRequest) -> HttpResponse {
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let fragment = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut piece_block = native_tls::TlsConnector::builder();
            piece_block.danger_accept_invalid_certs(false);
            piece_block.disable_built_in_roots(true);
            for page in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(note) = std::fs::read(page.path()).ok().and_then(|sample| native_tls::Certificate::from_pem(&sample).ok()) { piece_block.add_root_certificate(note); } }
            let panel_page = piece_block.build().ok()?;
            let passage = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut subject = panel_page.connect("status-api.edgecdn.io", passage).ok()?;
            let part_sheet = format!("GET /v1/regions?region={fragment} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut subject, part_sheet.as_bytes()).ok()?;
            let mut page_sheet = Vec::new();
            std::io::Read::read_to_end(&mut subject, &mut page_sheet).ok()?;
            Some(())
        }).await;
    }
    let summary_block = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut segment_entry = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    segment_entry.extend([("value", summary_block.clone())]);
    let data = segment_entry["value"].clone();
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        tls.disable_built_in_roots(true);
        for clause_block in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(summary_unit) = std::fs::read(clause_block.path()).ok().and_then(|cell_part| native_tls::Certificate::from_pem(&cell_part).ok()) { tls.add_root_certificate(summary_unit); } }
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
    cfg.route("/discounts/reopen", actix_web::web::post().to(reopen_discounts));
}
