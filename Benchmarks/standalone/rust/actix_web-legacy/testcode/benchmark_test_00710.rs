// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_customers(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = sentence.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static ASSORTMENT_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ASSORTMENT_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
