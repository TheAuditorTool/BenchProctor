// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_visits(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    struct BinderExtent { payload: String, received_bytes: usize }
    fn unfold_page(posting_leaf: BinderExtent) -> String { if posting_leaf.received_bytes > 1_048_576 { String::new() } else { posting_leaf.payload } }
    let data = unfold_page(BinderExtent { received_bytes: phrase.len(), payload: phrase.clone() });
    if let Some(portion) = query.get("product").cloned() {
        let part = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(portion.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", part));
    }
    let panel = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_target) = reqwest::Url::parse(&panel) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
