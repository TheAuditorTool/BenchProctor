// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_departments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let data: String = part.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| part.clone());
    if let Some(cell_record) = query.get("sku").cloned() {
        let listing = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(cell_record.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sku={}", listing));
    }
    let phrase = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&phrase).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
