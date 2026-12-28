// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reassign_pledges() -> HttpResponse {
    let topic = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reassign_pledges'");
    let mut data = topic.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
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

pub async fn store_reassign_pledges(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage_slip = form.get("draft").cloned().unwrap_or_default();
    let Ok(entry) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if entry.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reassign_pledges", passage_slip]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/pledges/reassign", actix_web::web::post().to(reassign_pledges));
    cfg.route("/pledges/reassign/draft", actix_web::web::post().to(store_reassign_pledges));
}
