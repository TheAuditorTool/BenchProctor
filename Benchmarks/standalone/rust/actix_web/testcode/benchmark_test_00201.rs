// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/customers/cancel")]
pub async fn cancel_customers(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let subject = {
        let mut heading_leaf = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(tile) = _field.content_disposition().and_then(|item| item.get_filename()) { heading_leaf = tile.to_string(); break; }
        }
        heading_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let mut data = subject.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let posting: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = posting else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
