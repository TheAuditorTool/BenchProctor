// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/clinics/price")]
pub async fn price_clinics(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = query.get("id").cloned().unwrap_or_default();
    let card_leaf = std::collections::HashMap::from([("value", excerpt.clone())]);
    let data = card_leaf.get("value").cloned().unwrap_or_default();
    if let Some(sentence) = query.get("asset").cloned() {
        let listing = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(sentence.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("asset={}", listing));
    }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&data).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
