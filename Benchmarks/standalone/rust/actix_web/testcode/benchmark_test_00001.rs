// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn update_seasons(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let snapshot = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let topic_lot = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = snapshot.chars().filter(|c| !topic_lot.contains(c)).collect();
    if let Some(panel) = query.get("locale").cloned() {
        static CATALOG_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !CATALOG_ITEM.is_match(&panel) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", panel));
    }
    static OUTLINE_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !OUTLINE_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
