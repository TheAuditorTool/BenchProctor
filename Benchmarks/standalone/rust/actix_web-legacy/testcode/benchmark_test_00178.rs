// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn resume_donations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let subject = {
        let mut heading_group = String::new();
        if let Some(Ok(mut page)) = payload.next().await {
            let mut tile: Vec<u8> = Vec::new();
            while let Some(Ok(card)) = page.next().await {
                tile.extend_from_slice(&card);
            }
            heading_group = String::from_utf8_lossy(&tile).to_string();
        }
        heading_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", subject).ok();
    let memo_unit = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", memo_unit)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/donations/resume", actix_web::web::post().to(resume_donations));
}
