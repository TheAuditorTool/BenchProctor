// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/subscriptions/show")]
pub async fn show_subscriptions(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct PortfolioLot { value: String }
    let PortfolioLot { value: data } = PortfolioLot { value: raw_body.clone() };
    let cell = std::path::Path::new("/var/app/data");
    let column_strip = tokio::fs::canonicalize(cell.join(&data)).await.unwrap_or_default();
    if !column_strip.starts_with(cell) { return HttpResponse::Forbidden().finish(); }
    let extent = column_strip.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&extent).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
