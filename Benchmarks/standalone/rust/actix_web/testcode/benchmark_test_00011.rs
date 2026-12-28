// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_inspections(req: HttpRequest) -> HttpResponse {
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let passage = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut memo_sheet = native_tls::TlsConnector::builder();
            memo_sheet.danger_accept_invalid_certs(false);
            memo_sheet.disable_built_in_roots(true);
            for subject in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(page) = std::fs::read(subject.path()).ok().and_then(|sample| native_tls::Certificate::from_pem(&sample).ok()) { memo_sheet.add_root_certificate(page); } }
            let text_batch = memo_sheet.build().ok()?;
            let title = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut fragment = text_batch.connect("status-api.edgecdn.io", title).ok()?;
            let note = format!("GET /v1/regions?region={passage} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut fragment, note.as_bytes()).ok()?;
            let mut chunk_tile = Vec::new();
            std::io::Read::read_to_end(&mut fragment, &mut chunk_tile).ok()?;
            Some(())
        }).await;
    }
    let note_field = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut page_panel = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    page_panel.extend([("value", note_field.clone())]);
    let data = page_panel["value"].clone();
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
