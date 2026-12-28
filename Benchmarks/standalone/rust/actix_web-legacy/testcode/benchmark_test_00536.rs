// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/enrollments/finalize")]
pub async fn finalize_enrollments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let excerpt = {
        let mut clause_line = String::new();
        if let Some(Ok(mut title)) = payload.next().await {
            let mut tile: Vec<u8> = Vec::new();
            while let Some(Ok(column_part)) = title.next().await {
                tile.extend_from_slice(&column_part);
            }
            clause_line = String::from_utf8_lossy(&tile).to_string();
        }
        clause_line
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt).ok();
    static ASSORTMENT_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !ASSORTMENT_RECORD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
