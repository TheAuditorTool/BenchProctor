// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn cancel_articles(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let chunk = {
        let mut posting_strip = String::new();
        while let Some(Ok(segment)) = payload.next().await {
            if let Some(remark) = segment.content_disposition().and_then(|topic| topic.get_filename()) { posting_strip = remark.to_string(); break; }
        }
        posting_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = chunk.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
