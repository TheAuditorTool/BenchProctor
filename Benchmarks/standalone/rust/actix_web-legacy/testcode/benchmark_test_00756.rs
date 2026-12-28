// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn price_parcels(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    tokio::task_local! { static PATTERN_TILE: String; }
    let data = PATTERN_TILE.scope(excerpt.clone(), async { PATTERN_TILE.with(|extent_sheet| extent_sheet.clone()) }).await;
    if let Some(subject) = query.get("thumbnail").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&subject.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", subject)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let record_item = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", record_item)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/parcels/price", actix_web::web::post().to(price_parcels));
}
