// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn lock_leads(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let segment = {
        let mut summary_page = String::new();
        while let Some(Ok(row)) = payload.next().await {
            if let Some(record) = row.content_disposition().and_then(|passage| passage.get_filename()) { summary_page = record.to_string(); break; }
        }
        summary_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data = segment.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let phrase_line: Option<String> = std::env::var(data.as_str()).ok();
    let value = phrase_line.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
