// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_patients(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let cell = {
        let mut item_extent = String::new();
        while let Some(Ok(extent)) = payload.next().await {
            if let Some(note) = extent.content_disposition().and_then(|draft| draft.get_filename()) { item_extent = note.to_string(); break; }
        }
        item_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", cell).ok();
    let summary_line: Option<String> = std::env::var(data.as_str()).ok();
    let value = summary_line.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
