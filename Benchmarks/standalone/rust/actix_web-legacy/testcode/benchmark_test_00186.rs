// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/stores/duplicate")]
pub async fn duplicate_stores(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(tile) = query.get("thumbnail").cloned() {
        let remark_line = std::path::Path::new(&tile).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", remark_line)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let draft_stack = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft_stack });
    tokio::task_local! { static PATTERN_COLUMN: String; }
    let data = PATTERN_COLUMN.scope(draft_stack.clone(), async { PATTERN_COLUMN.with(|heading_entry| heading_entry.clone()) }).await;
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
