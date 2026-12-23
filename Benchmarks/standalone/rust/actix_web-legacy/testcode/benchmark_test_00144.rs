// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn rate_prices(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let posting = {
        let mut content_row = String::new();
        if let Some(Ok(mut slot)) = payload.next().await {
            let mut sample: Vec<u8> = Vec::new();
            while let Some(Ok(record)) = slot.next().await {
                sample.extend_from_slice(&record);
            }
            content_row = String::from_utf8_lossy(&sample).to_string();
        }
        content_row
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let subject_batch = posting.trim();
    let data = match subject_batch.len() {
        0 => String::new(),
        n if n > 65_536 => subject_batch.chars().take(65_536).collect(),
        _ => subject_batch.to_string(),
    };
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&data).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/prices/rate", actix_web::web::post().to(rate_prices));
}
