// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/partners/duplicate")]
pub async fn duplicate_partners(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    struct CompendiumLot { payload: String, received_bytes: usize }
    fn tidy_leaf(panel_page: CompendiumLot) -> String { if panel_page.received_bytes > 1_048_576 { String::new() } else { panel_page.payload } }
    let data = tidy_leaf(CompendiumLot { received_bytes: phrase.len(), payload: phrase.clone() });
    if let Some(topic) = query.get("product").cloned() {
        let part = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(topic.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", part));
    }
    if let Ok(_target) = reqwest::Url::parse(&data) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
