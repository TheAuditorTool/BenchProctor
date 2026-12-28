// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_bookings(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(phrase) = query.get("product").cloned() {
        let cell_sheet = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(phrase.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", cell_sheet));
    }
    let clause = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = clause.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Ok(sentence) = reqwest::Url::parse(&data) {
        let element = reqwest::Request::new(reqwest::Method::GET, sentence);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(element).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
