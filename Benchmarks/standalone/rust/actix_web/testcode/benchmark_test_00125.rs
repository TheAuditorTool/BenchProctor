// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn price_installments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = query.get("id").cloned().unwrap_or_default();
    let data = urlencoding::decode(&remark).unwrap_or_default().to_string();
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let segment_group = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut extent = native_tls::TlsConnector::builder();
            extent.danger_accept_invalid_certs(false);
            extent.disable_built_in_roots(true);
            for title in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(posting) = std::fs::read(title.path()).ok().and_then(|chunk_lot| native_tls::Certificate::from_pem(&chunk_lot).ok()) { extent.add_root_certificate(posting); } }
            let slot = extent.build().ok()?;
            let segment = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut part = slot.connect("status-api.edgecdn.io", segment).ok()?;
            let sentence_page = format!("GET /v1/regions?region={segment_group} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut part, sentence_page.as_bytes()).ok()?;
            let mut chunk_slip = Vec::new();
            std::io::Read::read_to_end(&mut part, &mut chunk_slip).ok()?;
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
