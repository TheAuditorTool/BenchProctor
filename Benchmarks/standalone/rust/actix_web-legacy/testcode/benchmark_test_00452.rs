// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/grants/suspend")]
pub async fn suspend_grants(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(slot) = query.get("section").cloned() {
        let sheet_page = match slot.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", sheet_page));
    }
    let chunk = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let posting = std::collections::HashMap::from([("value", chunk.clone())]);
    let data = posting.get("value").cloned().unwrap_or_default();
    let piece = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&piece).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
