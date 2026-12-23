// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_dispatches(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct PortfolioPage { value: String }
    let PortfolioPage { value: data } = PortfolioPage { value: raw_body.clone() };
    let sentence = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", sentence)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
