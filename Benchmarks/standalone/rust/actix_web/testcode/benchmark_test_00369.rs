// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/balances/reassign")]
pub async fn reassign_balances(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let topic = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let data = if topic.len() <= 65_536 { topic.clone() } else { topic.chars().take(65_536).collect() };
    if let Some(subject_extent) = query.get("section").cloned() {
        let listing = match subject_extent.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("section set to {}", listing);
    }
    let field = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&field).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
