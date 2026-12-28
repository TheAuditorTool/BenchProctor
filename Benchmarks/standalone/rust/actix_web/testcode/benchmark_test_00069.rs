// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn suspend_benefits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let subject = {
        let mut extent_stack = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(tile) = _field.content_disposition().and_then(|element| element.get_filename()) { extent_stack = tile.to_string(); break; }
        }
        extent_stack
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let data = match subject.chars().next() { Some(_) => subject.clone(), None => "default".to_string() };
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
