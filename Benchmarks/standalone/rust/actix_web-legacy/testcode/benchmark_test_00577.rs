// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/trips/update")]
pub async fn update_trips(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let paragraph_strip = std::collections::HashMap::from([("value", subject.clone())]);
    let data = paragraph_strip.get("value").cloned().unwrap_or_default();
    let excerpt = "/var/app/data";
    let text_row = tokio::fs::canonicalize(format!("{}/{}", excerpt, data)).await.unwrap_or_default();
    if !text_row.starts_with(excerpt) { return HttpResponse::Forbidden().finish(); }
    let quote_part = text_row.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&quote_part).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
