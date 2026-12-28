// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/assets/pause")]
pub async fn pause_assets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let content = String::from_utf8_lossy(&body).to_string();
    let extent_field = std::collections::HashMap::from([("value", content.clone())]);
    let data = extent_field.get("value").cloned().unwrap_or_default();
    if let Some(remark) = query.get("target").cloned() {
        let strip = match remark.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("target set to {}", strip);
    }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&data).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
