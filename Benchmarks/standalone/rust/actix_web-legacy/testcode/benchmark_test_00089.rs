// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/stores/batch")]
pub async fn batch_stores(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    fn resolve_leaf(value: String) -> String { value.trim().to_string() }
    let data = resolve_leaf(cookie_value.clone());
    if let Some(piece) = query.get("product").cloned() {
        let panel_slip = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(piece.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", panel_slip));
    }
    if let Ok(_target) = reqwest::Url::parse(&data) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
