// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn batch_courses(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = element.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let page_extent = "/var/app/data";
    let note = tokio::fs::canonicalize(format!("{}/{}", page_extent, data)).await.unwrap_or_default();
    if !note.starts_with(page_extent) { return HttpResponse::Forbidden().finish(); }
    let snapshot = note.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&snapshot).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
