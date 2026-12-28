// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_courses(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = query.get("id").cloned().unwrap_or_default();
    let extent_lot = std::collections::HashMap::from([("value", slot.clone())]);
    let data = extent_lot.get("value").cloned().unwrap_or_default();
    if let Some(phrase) = query.get("asset").cloned() {
        let element = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(phrase.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("asset={}", element));
    }
    let listing = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&listing).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/courses/cancel", actix_web::web::post().to(cancel_courses));
}
