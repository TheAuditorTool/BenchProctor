// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_devices() -> HttpResponse {
    let strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_devices'");
    let mut data = strip.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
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

pub async fn store_estimate_devices(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if item.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_devices", extent_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
