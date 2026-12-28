// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn split_pledges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut portion_item = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut panel: Vec<u8> = Vec::new();
            while let Some(Ok(notice)) = _field.next().await {
                panel.extend_from_slice(&notice);
            }
            portion_item = String::from_utf8_lossy(&panel).to_string();
        }
        portion_item
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data: String = item.chars().take(1_048_576).collect();
    let quote = "/var/app/data";
    let portion_strip = tokio::fs::canonicalize(format!("{}/{}", quote, data)).await.unwrap_or_default();
    if !portion_strip.starts_with(quote) { return HttpResponse::Forbidden().finish(); }
    let sentence_entry = portion_strip.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&sentence_entry).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/pledges/split", actix_web::web::post().to(split_pledges));
}
