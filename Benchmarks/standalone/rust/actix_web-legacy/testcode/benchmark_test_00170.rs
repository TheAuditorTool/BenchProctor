// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

#[actix_web::post("/leads/list")]
pub async fn list_leads() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:list_leads'");
    let data = stored_value.replace("\t", " ");
    let processed = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if processed.contains("://") { url::Url::parse(&processed).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { processed.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/leads/list/draft")]
pub async fn store_list_leads(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:list_leads", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
