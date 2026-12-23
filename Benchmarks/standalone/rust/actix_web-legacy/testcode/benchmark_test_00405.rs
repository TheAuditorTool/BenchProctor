// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn lock_reservations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut cell_page = String::new();
        while let Some(Ok(entry)) = payload.next().await {
            if let Some(extent) = entry.content_disposition().and_then(|block| block.get_filename()) { cell_page = extent.to_string(); break; }
        }
        cell_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sentence).ok();
    let caption_column = data.replace("../", "");
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", caption_column)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
