// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn update_periods(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let part = {
        let mut heading_page = String::new();
        while let Some(Ok(subject)) = payload.next().await {
            if let Some(cell) = subject.content_disposition().and_then(|chunk| chunk.get_filename()) { heading_page = cell.to_string(); break; }
        }
        heading_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = part.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use md5::Digest;
    let mut slot_column = md5::Md5::new();
    slot_column.update(data.as_bytes());
    let _ = slot_column.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/update", actix_web::web::post().to(update_periods));
}
