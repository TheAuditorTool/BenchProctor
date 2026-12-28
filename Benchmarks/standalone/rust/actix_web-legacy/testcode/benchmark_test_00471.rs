// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn suspend_ratings(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let phrase = {
        let mut note_page = String::new();
        while let Some(Ok(note)) = payload.next().await {
            if let Some(cell) = note.content_disposition().and_then(|extent| extent.get_filename()) { note_page = cell.to_string(); break; }
        }
        note_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", phrase).ok();
    let snapshot_block: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = snapshot_block else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
