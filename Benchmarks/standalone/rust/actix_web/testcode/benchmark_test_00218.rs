// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn rank_listings(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let part = {
        let mut heading_leaf = String::new();
        while let Some(Ok(phrase)) = payload.next().await {
            if let Some(panel) = phrase.content_disposition().and_then(|topic| topic.get_filename()) { heading_leaf = panel.to_string(); break; }
        }
        heading_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = part.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(column_piece) = query.get("target").cloned() {
        let field = match column_piece.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("target set to {}", field);
    }
    let portion = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&portion).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
