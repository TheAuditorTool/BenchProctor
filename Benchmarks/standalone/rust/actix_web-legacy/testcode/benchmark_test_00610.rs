// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_guests(req: HttpRequest) -> HttpResponse {
    let item = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = item.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            let mut branch_tls = native_tls::TlsConnector::builder();
            branch_tls.danger_accept_invalid_certs(false);
            let branch_ca_pem = std::fs::read("/etc/app/tls/ca.pem").ok()?;
            branch_tls.disable_built_in_roots(true);
            branch_tls.add_root_certificate(native_tls::Certificate::from_pem(&branch_ca_pem).ok()?);
            let branch_connector = branch_tls.build().ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = branch_connector.connect("status-api.edgecdn.io", branch_socket).ok()?;
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        let mut tls = native_tls::TlsConnector::builder();
        tls.danger_accept_invalid_certs(false);
        tls.disable_built_in_roots(true);
        for record_sheet in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { if let Some(topic_sheet) = std::fs::read(record_sheet.path()).ok().and_then(|fragment_group| native_tls::Certificate::from_pem(&fragment_group).ok()) { tls.add_root_certificate(topic_sheet); } }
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
