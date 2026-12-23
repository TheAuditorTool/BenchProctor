// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_installments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    fn reshape_entry(value: String) -> String { value.trim().to_string() }
    let data = reshape_entry(cookie_value.clone());
    if let Some(chunk) = query.get("product").cloned() {
        let posting_page = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(chunk.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", posting_page));
    }
    let sample = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    if let Ok(_target) = reqwest::Url::parse(&sample) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
