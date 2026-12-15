// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_terms() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:duplicate_terms'");
    let fields = std::collections::HashMap::from([("value", stored_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_duplicate_terms(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:duplicate_terms", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
