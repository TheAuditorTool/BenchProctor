// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/payments/assign")]
pub async fn assign_payments(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let part = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut item_stack = native_tls::TlsConnector::builder();
            item_stack.danger_accept_invalid_certs(false);
            let posting = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            item_stack.disable_built_in_roots(true);
            item_stack.add_root_certificate(native_tls::Certificate::from_pem(&posting).ok()?);
            let title = item_stack.build().ok()?;
            let segment = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut page_leaf = title.connect("status-api.edgecdn.io", segment).ok()?;
            let extent = format!("GET /v1/regions?region={part} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut page_leaf, extent.as_bytes()).ok()?;
            let mut remark = Vec::new();
            std::io::Read::read_to_end(&mut page_leaf, &mut remark).ok()?;
            Some(())
        }).await;
    }
    let slot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|memo_part| memo_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct ScrollEntry { payload: String, received_bytes: usize }
    fn arrange_page(piece_leaf: ScrollEntry) -> String { if piece_leaf.received_bytes > 1_048_576 { String::new() } else { piece_leaf.payload } }
    let data = arrange_page(ScrollEntry { received_bytes: slot.len(), payload: slot.clone() });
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
