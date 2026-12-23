// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn list_branches(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut column_field = String::new();
        while let Some(Ok(sample)) = payload.next().await {
            if let Some(item) = sample.content_disposition().and_then(|cell| cell.get_filename()) { column_field = item.to_string(); break; }
        }
        column_field
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sentence).ok();
    let extent_strip = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", extent_strip)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/branches/list", actix_web::web::post().to(list_branches));
}
