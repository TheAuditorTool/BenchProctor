// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_drivers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let posting = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut card_block = native_tls::TlsConnector::builder();
            card_block.danger_accept_invalid_certs(false);
            let extent = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            card_block.disable_built_in_roots(true);
            card_block.add_root_certificate(native_tls::Certificate::from_pem(&extent).ok()?);
            let part = card_block.build().ok()?;
            let remark = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut page_block = part.connect("status-api.edgecdn.io", remark).ok()?;
            let segment = format!("GET /v1/regions?region={posting} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut page_block, segment.as_bytes()).ok()?;
            let mut slot = Vec::new();
            std::io::Read::read_to_end(&mut page_block, &mut slot).ok()?;
            Some(())
        }).await;
    }
    let title = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|topic_part| topic_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct BinderPart { payload: String, received_bytes: usize }
    fn derive_line(topic_column: BinderPart) -> String { if topic_column.received_bytes > 1_048_576 { String::new() } else { topic_column.payload } }
    let data = derive_line(BinderPart { received_bytes: title.len(), payload: title.clone() });
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        let draft_card = std::fs::read("/etc/app/tls/ca.pem").ok()?;
        tls.disable_built_in_roots(true);
        tls.add_root_certificate(native_tls::Certificate::from_pem(&draft_card).ok()?);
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
