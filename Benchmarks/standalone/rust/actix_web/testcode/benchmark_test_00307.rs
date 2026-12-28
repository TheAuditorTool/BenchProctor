// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn update_terms(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let row = {
        let mut caption_row = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(segment) = _field.content_disposition().and_then(|panel| panel.get_filename()) { caption_row = segment.to_string(); break; }
        }
        caption_row
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let mut data = row.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let quote = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", quote)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
