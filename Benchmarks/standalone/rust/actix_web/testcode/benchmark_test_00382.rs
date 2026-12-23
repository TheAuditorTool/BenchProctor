// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn track_badges(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let portion = {
        let mut note_strip = String::new();
        while let Some(Ok(listing)) = payload.next().await {
            if let Some(field) = listing.content_disposition().and_then(|phrase| phrase.get_filename()) { note_strip = field.to_string(); break; }
        }
        note_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data = portion.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(outline_piece) = query.get("target").cloned() {
        let topic = match outline_piece.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("target set to {}", topic);
    }
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
