// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/positions/update")]
pub async fn update_positions(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut strip_record = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(element) = _field.content_disposition().and_then(|content| content.get_filename()) { strip_record = element.to_string(); break; }
        }
        strip_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let mut outline = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    outline.extend([("value", sample.clone())]);
    let data = outline["value"].clone();
    let heading_line: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = heading_line else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
