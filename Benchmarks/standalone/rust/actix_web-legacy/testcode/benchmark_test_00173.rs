// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reserve_discounts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    tokio::task_local! { static BLUEPRINT_PART: String; }
    let data = BLUEPRINT_PART.scope(block.clone(), async { BLUEPRINT_PART.with(|listing_block| listing_block.clone()) }).await;
    if let Some(title) = query.get("thumbnail").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&title.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", title)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
