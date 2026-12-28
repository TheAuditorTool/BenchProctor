// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

pub async fn transfer_pledges(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = query.get("id").cloned().unwrap_or_default();
    static PROFILE_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_SHEET.captures(&excerpt).and_then(|paragraph_tile| paragraph_tile.get(1)).map(|element| element.as_str().to_string()).unwrap_or_default();
    let sentence = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if sentence.contains("://") { url::Url::parse(&sentence).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { sentence.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/pledges/transfer", actix_web::web::post().to(transfer_pledges));
}
