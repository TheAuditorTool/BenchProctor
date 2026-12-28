// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn close_trips(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut strip_slip = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(panel) = _field.content_disposition().and_then(|sample| sample.get_filename()) { strip_slip = panel.to_string(); break; }
        }
        strip_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let mut data = item.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let row_strip = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", row_strip)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
