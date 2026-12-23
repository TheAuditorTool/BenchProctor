// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn rate_categories(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut excerpt_line = String::new();
        if let Some(Ok(mut slot)) = payload.next().await {
            let mut record: Vec<u8> = Vec::new();
            while let Some(Ok(piece)) = slot.next().await {
                record.extend_from_slice(&piece);
            }
            excerpt_line = String::from_utf8_lossy(&record).to_string();
        }
        excerpt_line
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let tile_row = sample.trim();
    let data = match tile_row.len() {
        0 => String::new(),
        n if n > 65_536 => tile_row.chars().take(65_536).collect(),
        _ => tile_row.to_string(),
    };
    let posting = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&posting).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
